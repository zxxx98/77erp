import { validateOperationPrice } from './payroll.js';
import { exactQuantity, exactSum, exactSubtract, exactMin, exactMax, quantityFields } from './exact-quantity.js';

export const DEFAULT_PRICE_TABLE = 'default';

// Node prices remain the default table for compatibility with existing clients.
// Additional tables share the topology, instructions, multiplier and acceptance rules.
export function processPriceTables(graph) {
  return [{ id: DEFAULT_PRICE_TABLE, name: graph.default_price_table_name ?? '', prices: Object.fromEntries(graph.nodes.map(node =>
    [node.id, { unit_price: node.unit_price ?? null, currency: node.currency ?? null }])) }, ...(graph.price_tables || [])];
}

export function validateProcessPriceTables(graph) {
  const defaultName = graph.default_price_table_name;
  if (defaultName !== undefined && (typeof defaultName !== 'string' || defaultName.length > 80))
    throw new Error('单价表编号、名称或工序价格配置无效，名称不能重复。');
  if (graph.price_tables === undefined) return;
  if (!Array.isArray(graph.price_tables) || graph.price_tables.length > 29) throw new Error('每条工艺路线最多配置 30 张单价表。');
  const ids = new Set([DEFAULT_PRICE_TABLE]), names = new Set(), nodes = new Set(graph.nodes.map(node => node.id));
  if (defaultName) names.add(defaultName.trim());
  for (const table of graph.price_tables) {
    if (!table || typeof table.id !== 'string' || !/^[a-zA-Z0-9_-]{1,64}$/.test(table.id) || ids.has(table.id) ||
        typeof table.name !== 'string' || !table.name.trim() || table.name.length > 80 || names.has(table.name.trim()) ||
        !table.prices || typeof table.prices !== 'object' || Array.isArray(table.prices))
      throw new Error('单价表编号、名称或工序价格配置无效，名称不能重复。');
    ids.add(table.id); names.add(table.name.trim());
    for (const [nodeId, price] of Object.entries(table.prices)) {
      if (!nodes.has(nodeId) || !price || typeof price !== 'object' || Array.isArray(price) ||
          Object.keys(price).some(key => !['unit_price', 'currency'].includes(key))) throw new Error('单价表包含无效工序或价格字段。');
      validateOperationPrice(price);
    }
  }
}

export function processGraphWithPrices(graph, tableId = null) {
  const table = processPriceTables(graph).find(table => table.id === (tableId ?? DEFAULT_PRICE_TABLE));
  if (!table) throw new Error('所选单价表不存在，请重新选择工艺路线单价表。');
  const { price_tables, default_price_table_name, price_table_id, price_table_name, ...base } = graph;
  if (table.id === DEFAULT_PRICE_TABLE) return table.name ? { ...base, price_table_name: table.name } : base;
  return { ...base, price_table_id: table.id, price_table_name: table.name,
    nodes: graph.nodes.map(({ unit_price, currency, ...node }) => ({ ...node, ...(table.prices[node.id] || {}) })) };
}
// A route describes operations on one production layer, in that layer's output unit.
// Cross-layer material ratios continue to be governed by the BOM.
export function validateProcessGraph(graph) {
  const fail = message => { throw new Error(message); };
  if (!graph || !Array.isArray(graph.nodes) || !Array.isArray(graph.edges) || !graph.nodes.length || graph.nodes.length > 50 || graph.edges.length > 200)
    fail('工艺路线需要 1 至 50 道工序，连线最多 200 条。');
  const ids = new Set();
  for (const node of graph.nodes) {
    if (!node || typeof node.id !== 'string' || !/^[a-zA-Z0-9_-]{1,64}$/.test(node.id) || ids.has(node.id) ||
        typeof node.name !== 'string' || !node.name.trim() || node.name.length > 80 ||
        typeof node.note !== 'string' || node.note.length > 500 ||
        ![node.x, node.y].every(value => Number.isFinite(value) && value >= 0 && value <= 10000))
      fail('工序编号、名称、作业说明或位置无效。');
    if (node.acceptance_template_id != null && (!Number.isSafeInteger(node.acceptance_template_id) || node.acceptance_template_id < 1)) fail('请选择有效验收模板。');
    if (node.acceptance_revision_id != null && (!node.acceptance_template_id || !Number.isSafeInteger(node.acceptance_revision_id) || node.acceptance_revision_id < 1)) fail('验收模板版本无效。');
    validateOperationPrice(node);
    ids.add(node.id);
  }
  const seen = new Set(), incoming = new Map(graph.nodes.map(n => [n.id, []])), outgoing = new Map(graph.nodes.map(n => [n.id, []]));
  for (const edge of graph.edges) {
    if (!edge || !ids.has(edge.from) || !ids.has(edge.to) || edge.from === edge.to || seen.has(`${edge.from}:${edge.to}`))
      fail('工序连线不能重复、自连或指向不存在的工序。');
    seen.add(`${edge.from}:${edge.to}`); incoming.get(edge.to).push(edge.from); outgoing.get(edge.from).push(edge.to);
  }
  const remaining = new Map([...incoming].map(([id, parents]) => [id, parents.length]));
  const queue = graph.nodes.filter(n => remaining.get(n.id) === 0).map(n => n.id), order = [];
  for (let i = 0; i < queue.length; i++) {
    const id = queue[i]; order.push(id);
    for (const child of outgoing.get(id)) { remaining.set(child, remaining.get(child) - 1); if (!remaining.get(child)) queue.push(child); }
  }
  if (order.length !== graph.nodes.length) fail('工艺路线存在循环，请检查前置工序。');
  const outputs = graph.nodes.filter(n => !outgoing.get(n.id).length);
  if (outputs.length !== 1) fail('工艺路线需要唯一的最终产出工序，请连接所有分支后汇合。');
  validateProcessPriceTables(graph);
  if (graph.price_table_id !== undefined && (typeof graph.price_table_id !== 'string' || !/^[a-zA-Z0-9_-]{1,64}$/.test(graph.price_table_id)))
    fail('生产工艺单价表快照无效。');
  if ((graph.price_table_id !== undefined || graph.price_table_name !== undefined) &&
      (typeof graph.price_table_name !== 'string' || !graph.price_table_name.trim() || graph.price_table_name.length > 80)) fail('生产工艺单价表快照无效。');
  return { incoming, outgoing, order, output: outputs[0].id };
}

export function arrangeProcessGraph(graph) {
  const { order, incoming } = validateProcessGraph(graph), depth = new Map(), rows = new Map();
  for (const id of order) depth.set(id, Math.max(-1, ...incoming.get(id).map(parent => depth.get(parent))) + 1);
  const maxDepth = Math.max(1, ...depth.values()), columnGap = Math.min(240, Math.floor((10000 - 24) / maxDepth));
  return { ...graph, nodes: graph.nodes.map(node => {
    const column = depth.get(node.id), row = rows.get(column) || 0; rows.set(column, row + 1);
    return { ...node, x: 24 + column * columnGap, y: 24 + row * 140 };
  }) };
}

export function processProgress(graph, reports) {
  const { incoming, output, order } = validateProcessGraph(graph);
  const quantity = id => exactSum(reports.filter(r => r.node_id === id && r.status === 'active'));
  return order.map(id => {
    const completed_quantity = quantity(id), parents = incoming.get(id);
    const available_quantity = parents.length ? exactMax(0, exactSubtract(parents.map(quantity).reduce(exactMin), completed_quantity)) : null;
    return { ...graph.nodes.find(n => n.id === id), ...quantityFields(completed_quantity, 'completed_quantity'), ...(available_quantity === null ? {available_quantity: null, available_quantity_fraction: ''} : quantityFields(available_quantity, 'available_quantity')), is_output: id === output, predecessors: parents };
  });
}

// Order-only operations have their own quantity and never register product output.
export function productionRouteProgress(route, reports) {
  const operations = processProgress(route.graph, reports);
  const limit = route.post_processing_limit;
  return limit == null ? operations : operations.map(node => ({ ...node,
    is_output: false, ...quantityFields(exactMax(0, exactSubtract(limit, exactQuantity(node, 'completed_quantity'))), 'available_quantity'),
  }));
}
