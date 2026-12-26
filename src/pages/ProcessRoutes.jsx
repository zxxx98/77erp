import { PAYROLL_CURRENCIES } from '../../shared/payroll.js';
import { productionTypes } from '../../shared/product-production-type.js';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Plus, ArrowLeft, GitBranch, LayoutGrid, Link2, Trash2 } from 'lucide-react';
import { Button, PageHeading, QueryStatus, Badge } from '../components/common.jsx';
import { Input } from '../ui/controls.jsx';
import { Select } from '../Dropdown.jsx';
import { SortHandle, useSortableList } from '../components/SortableList.jsx';
import { useQuery, queryPath } from '../queries.js';
import { api } from '../api.js';
import { useBusiness } from '../business-api.js';
import { t, translateText } from '../i18n/index.js';
import { useLocale } from '../i18n/react.jsx';
import { mobileDevice } from '../device.js';
import { priceTableLabel } from '../features/price-table-label.js';
import { DEFAULT_PRICE_TABLE, validateProcessGraph, arrangeProcessGraph, processPriceTables } from '../../shared/process-routes.js';
import { ProcessGraph, ProcessFlowStrip, orderProcessNodes } from '../features/ProcessGraph.jsx';
import { addProcessNode } from '../features/process-graph-editing.js';
import { PostProcessingMaterialEditor, postProcessingMaterialPayload } from '../features/PostProcessingMaterialEditor.jsx';
import { PostProcessingTables } from '../features/PostProcessingTables.jsx';
import './bom.css';

export function ProcessRoutes({ data }) {
  useLocale();
  const action = useBusiness();
  const [showPostTables, setShowPostTables] = useState(false);
  const [q, setQ] = useState(''), [productionType, setProductionType] = useState('成品'), [status, setStatus] = useState('all'), [sort, setSort] = useState('custom'), [offset, setOffset] = useState(0), [revision, setRevision] = useState(0);
  const [routeKind, setRouteKind] = useState('production');
  const [priceTableId, setPriceTableId] = useState(DEFAULT_PRICE_TABLE);
  const [editor, setEditor] = useState(null), [baseline, setBaseline] = useState(''), [selected, setSelected] = useState('');
  const [view, setView] = useState(mobileDevice ? 'list' : 'graph'), [connecting, setConnecting] = useState(null), [message, setMessage] = useState('');
  const queryData = useMemo(() => ({ ...data, routeRevision: revision }), [data, revision]);
  const templates = useQuery(editor ? '/process-routes/acceptance-templates' : null, data);
  const list = useQuery(queryPath('/process-routes', { q, route_kind: routeKind, production_type: routeKind === 'production' ? productionType : 'all', status, sort, offset }), queryData, 150);
  const sortable = useSortableList({
    items: list.result?.routes,
    enabled: sort === 'custom' && !action.busy,
    onReorder: async ids => {
      let saved = false;
      await action.run(async () => {
        await action.send('/process-routes/reorder', { ids }, { warehouseId: data.warehouse_id });
        saved = true;
      });
      return saved;
    },
  });
  const dirty = !!editor && JSON.stringify(editor) !== baseline;
  const guard = useRef({}); guard.current = { dirty, busy: action.busy };
  useEffect(() => {
    const before = event => { if (guard.current.busy || guard.current.dirty && !window.confirm(t('route.unsaved'))) event.preventDefault(); };
    const unload = event => { if (guard.current.dirty || guard.current.busy) { event.preventDefault(); event.returnValue = ''; } };
    window.addEventListener('erp:before-navigate', before); window.addEventListener('beforeunload', unload);
    return () => { window.removeEventListener('erp:before-navigate', before); window.removeEventListener('beforeunload', unload); };
  }, []);
  const apply = route => { setEditor(route); setBaseline(JSON.stringify(route)); setSelected(route.graph.nodes[0]?.id || ''); setPriceTableId(DEFAULT_PRICE_TABLE); setConnecting(null); action.setError(''); setMessage(''); };
  const open = (route, copy = false) => action.run(async () => {
    const result = await api(`/process-routes/${route.id}`, { warehouseId: data.warehouse_id });
    apply(copy ? { name: `${result.name} (${t('route.copy')})`.slice(0, 100), note: result.note, enabled: 1, route_kind: result.route_kind, graph: result.graph } : result);
  });
  const back = () => { if (!action.busy && (!dirty || window.confirm(t('route.unsaved')))) { setEditor(null); action.setError(''); } };
  const update = changes => { setEditor(previous => ({ ...previous, ...changes })); action.setError(''); };
  const select = nodeId => {
    if (connecting !== null) {
      if (!connecting) { setConnecting(nodeId); setSelected(nodeId); return; }
      const graph = { ...editor.graph, edges: [...editor.graph.edges, { from: connecting, to: nodeId }] };
      if (connecting === nodeId || graph.edges.filter(e => e.from === connecting && e.to === nodeId).length > 1) { setConnecting(null); return; }
      update({ graph }); setConnecting(null);
    }
    setSelected(nodeId);
  };
  const notices = <>{action.error && <p className="form-error" role="alert">{action.error}</p>}{message && <p className="bom-success" role="status">{message}</p>}</>;
  if (showPostTables) return <PostProcessingTables data={data} onBack={() => setShowPostTables(false)} />;
  if (!editor) return <div className="bom-page process-page"><PageHeading title={t('route.title')}><Button onClick={() => setShowPostTables(true)}>{t('production.postProcessingTables')}</Button><Button kind="primary" icon={Plus} onClick={() => apply({ name: '', note: '', enabled: 1, route_kind: routeKind === 'post_processing' ? routeKind : 'production', graph: { nodes: [{ id: crypto.randomUUID(), name: t('route.newNode'), note: '', x: 24, y: 24 }], edges: [] } })}>{t('route.new')}</Button></PageHeading>
    {notices}
    <section className="panel bom-section">
      <div className="bom-list-filters process-list-filters">
        <Input type="search" aria-label={t('route.search')} placeholder={t('route.searchPlaceholder')} value={q} onChange={event => { setQ(event.target.value); setOffset(0); }} />
        <div className="process-filter-right">
          <Select aria-label={t('route.kind')} value={routeKind} onChange={next => { setRouteKind(next); setOffset(0); }}>
            <option value="all">{t('route.allKinds')}</option>
            <option value="production">{t('route.productionKind')}</option>
            <option value="post_processing">{t('route.postProcessingKind')}</option>
          </Select>
          {routeKind === 'production' && <Select aria-label={t('route.productionType')} value={productionType} onChange={next => { setProductionType(next); setOffset(0); }}>
            <option value="all">{t('route.allProductionTypes')}</option>
            {productionTypes.map(type => <option key={type} value={type}>{translateText(type)}</option>)}
            <option value="unset">{t('route.unsetProductionType')}</option>
          </Select>}
          <Select aria-label={t('route.all')} value={status} onChange={next => { setStatus(next); setOffset(0); }}>
            <option value="all">{t('route.all')}</option>
            <option value="enabled">{t('route.enabled')}</option>
            <option value="disabled">{t('route.disabled')}</option>
          </Select>
          <Select aria-label={t('route.sortBy')} value={sort} onChange={next => { setSort(next); setOffset(0); }}>
            <option value="custom">{t('route.sortCustom')}</option>
            <option value="updated_desc">{t('route.sortUpdatedDesc')}</option>
            <option value="updated_asc">{t('route.sortUpdatedAsc')}</option>
            <option value="created_desc">{t('route.sortCreatedDesc')}</option>
            <option value="created_asc">{t('route.sortCreatedAsc')}</option>
            <option value="name_asc">{t('route.sortNameAsc')}</option>
            <option value="name_desc">{t('route.sortNameDesc')}</option>
          </Select>
        </div>
      </div>
      <QueryStatus query={list} />
      {!!list.result?.routes.length && <p className="bom-hint sort-hint">{t(sort === 'custom' ? 'route.dragSortHint' : 'route.dragSortDisabledHint')}</p>}
      <div className="process-route-list">
        {sortable.ordered.map(route => <article key={route.id} className="process-operation process-route-card" {...sortable.itemProps(route.id)}>
          <div className="process-route-card-top">
            <div className="process-route-card-title">
              {sort === 'custom' && <SortHandle sortable={sortable} id={route.id} label={t('route.dragToSort')} />}
              <h2>{route.name}</h2>
              <Badge tone={route.route_kind === 'post_processing' ? 'orange' : 'gray'}>{t(route.route_kind === 'post_processing' ? 'route.postProcessingKind' : 'route.productionKind')}</Badge>
              <Badge tone={route.enabled ? 'green' : 'gray'}>{t(route.enabled ? 'route.enabled' : 'route.disabled')}</Badge>
              <span className="process-meta-pill">{t('route.version', { version: route.version })}</span>
            </div>
            <div className="bom-actions process-route-card-actions">
              <Button onClick={() => open(route)}>{t('route.edit')}</Button>
              <Button onClick={() => open(route, true)}>{t('route.copy')}</Button>
              <Button disabled={action.busy} onClick={() => action.run(async () => { await action.send(`/process-routes/${route.id}/status`, { version: route.version, enabled: route.enabled ? 0 : 1 }, { warehouseId: data.warehouse_id }); setRevision(n => n + 1); })}>{t(route.enabled ? 'route.disabled' : 'route.enabled')}</Button>
              <Button kind="danger" icon={Trash2} disabled={action.busy} onClick={() => {
                if (!window.confirm(t('route.deleteConfirm', { name: route.name, id: route.id }))) return;
                action.run(async () => {
                  setMessage('');
                  await action.send(`/process-routes/${route.id}/delete`, { version: route.version }, { warehouseId: data.warehouse_id });
                  if (list.result.routes.length === 1 && offset > 0) setOffset(n => Math.max(0, n - 30));
                  setRevision(n => n + 1); setMessage(t('route.deleted'));
                });
              }}>{t('route.delete')}</Button>
            </div>
          </div>
          <ProcessFlowStrip graph={route.graph} />
          {route.note && <p className="process-route-note">{route.note}</p>}
          <div className="process-route-meta-row">
            <p className="bom-hint">{t('route.version', { version: route.version })} · {t('route.operations')} {route.graph.nodes.length} · {t('route.uses')} {route.product_count} / {route.bom_count}</p>
            {route.products?.length > 0 && <p className="bom-hint process-route-products">{t('route.outputProducts')}：{route.products.map(p => `#${p.id} ${p.name} (${p.barcode}${p.production_type ? ` · ${translateText(p.production_type)}` : ''})`).join('、')}</p>}
          </div>
        </article>)}
      </div>
      {list.result && !list.result.total && <div className="bom-empty process-empty-state"><p>{t('route.empty')}</p></div>}
      <div className="bom-actions bom-pagination process-pagination">
        <Button disabled={!offset || list.loading} onClick={() => setOffset(n => Math.max(0, n - 30))}>{t('route.previous')}</Button>
        {list.result && <span className="process-total-count">{t('route.total', { total: list.result.total })}</span>}
        <Button disabled={!list.result?.has_more || list.loading} onClick={() => setOffset(n => n + 30)}>{t('route.next')}</Button>
      </div>
    </section>
  </div>;
  const graph = editor.graph, orderedNodes = orderProcessNodes(graph), node = orderedNodes.find(n => n.id === selected) || graph.nodes.find(n => n.id === selected);
  const priceTables = processPriceTables(graph), priceTable = priceTables.find(table => table.id === priceTableId) || priceTables[0];
  const isDefaultTable = priceTable.id === DEFAULT_PRICE_TABLE;
  const renamePriceTable = name => {
    if (isDefaultTable) update({ graph: { ...graph, default_price_table_name: name } });
    else update({ graph: { ...graph, price_tables: graph.price_tables.map(table => table.id === priceTable.id ? { ...table, name } : table) } });
  };
  const patchPrice = (nodeId, changes) => {
    if (isDefaultTable) update({ graph: { ...graph, nodes: graph.nodes.map(row => row.id === nodeId ? { ...row, ...changes } : row) } });
    else update({ graph: { ...graph, price_tables: graph.price_tables.map(table => table.id === priceTable.id
      ? { ...table, prices: { ...table.prices, [nodeId]: { ...table.prices[nodeId], ...changes } } } : table) } });
  };
  const activePrice = node ? priceTable.prices[node.id] || {} : {};
  const patchNode = changes => update({ graph: { ...graph, nodes: graph.nodes.map(n => n.id === selected ? { ...n, ...changes } : n) } });
  const save = () => action.run(async () => {
    const nodes = graph.nodes.map(({ materials, ...row }) => editor.route_kind === 'post_processing'
      ? { ...row, materials: postProcessingMaterialPayload(materials) } : row);
    const payload = { ...graph, nodes };
    validateProcessGraph(payload);
    await action.send(editor.id ? `/process-routes/${editor.id}` : '/process-routes', {
      name: editor.name, note: editor.note, enabled: editor.enabled, route_kind: editor.route_kind, graph: payload,
      ...(editor.id ? { version: editor.version } : {}),
    }, { warehouseId: data.warehouse_id });
    setEditor(null); setRevision(n => n + 1); setMessage(t('route.saved'));
  });
  const createNode = ({ x, y, ...connection }) => {
    if (action.busy) return;
    try {
      const next = { id: crypto.randomUUID(), name: t('route.newNode'), note: '', x, y };
      const updated = addProcessNode(graph, next, connection);
      if (updated === graph) return;
      update({ graph: updated }); setSelected(next.id); setConnecting(null);
    } catch (error) { action.setError(t(error.message)); }
  };
  return <div className="bom-page process-page"><PageHeading title={t(editor.id ? 'route.edit' : 'route.new')} description={t('route.snapshotHint')}><Button icon={ArrowLeft} disabled={action.busy} onClick={back}>{t('route.back')}</Button></PageHeading>
    <section className="panel bom-section process-route-fields">
      <div className="process-route-fields-grid">
        <label>{t('route.name')}<Input aria-label={t('route.name')} maxLength={100} value={editor.name} disabled={action.busy} onChange={event => update({ name: event.target.value })} /></label>
        <label>{t('route.kind')}<Select aria-label={t('route.kind')} value={editor.route_kind || 'production'} disabled={action.busy || !!(editor.products?.length || editor.boms?.length)} onChange={route_kind => update({ route_kind })}>
          <option value="production">{t('route.productionKind')}</option>
          <option value="post_processing">{t('route.postProcessingKind')}</option>
        </Select></label>
        <label>{t('route.note')}<Input.TextArea rows={2} aria-label={t('route.note')} maxLength={1000} value={editor.note} disabled={action.busy} onChange={event => update({ note: event.target.value })} /></label>
      </div>
      {editor.id && (editor.products?.length > 0 || editor.boms?.length > 0) && <div className="process-uses-box">
        <strong>{t('route.uses')}</strong>
        <p>{[...(editor.products || []).map(row => `${row.name} (#${row.id})`), ...(editor.boms || []).map(row => `BOM ${row.name} (#${row.id})`)].join('、')}</p>
      </div>}
    </section>
    <section className="panel bom-section">
      <h2>{t('route.priceTables')}</h2>
      <p className="bom-hint">{t(editor.route_kind === 'post_processing' ? 'route.postPriceTablesHint' : 'route.priceTablesHint')}</p>
      <div className="process-price-tools">
        <label>{t('route.priceTable')}<Select aria-label={t('route.priceTable')} value={priceTable.id} disabled={action.busy} onChange={setPriceTableId}>
          {priceTables.map(table => <option key={table.id} value={table.id}>{priceTableLabel(table.id, table.name)}</option>)}
        </Select></label>
        <label>{t('route.priceTableName')}
          <Input aria-label={t('route.priceTableName')} maxLength={80} value={priceTable.name} disabled={action.busy}
            placeholder={isDefaultTable ? t('route.defaultPriceTable') : undefined} onChange={event => renamePriceTable(event.target.value)} />
        </label>
        <Button icon={Plus} disabled={action.busy || priceTables.length >= 30} onClick={() => {
          const id = crypto.randomUUID();
          let number = priceTables.length + 1, name = t('route.newPriceTable', { number });
          while (priceTables.some(table => table.name.trim() === name)) name = t('route.newPriceTable', { number: ++number });
          update({ graph: { ...graph, price_tables: [...(graph.price_tables || []), { id, name, prices: structuredClone(priceTable.prices) }] } });
          setPriceTableId(id);
        }}>{t('route.addPriceTable')}</Button>
        {!isDefaultTable && <Button kind="danger" icon={Trash2} disabled={action.busy} onClick={() => {
          if (!window.confirm(t('route.deletePriceTableConfirm', { name: priceTable.name }))) return;
          update({ graph: { ...graph, price_tables: graph.price_tables.filter(table => table.id !== priceTable.id) } }); setPriceTableId(DEFAULT_PRICE_TABLE);
        }}>{t('route.deletePriceTable')}</Button>}
      </div>
      <div className="process-price-rows erp-table-wrap erp-table-mobile-stack">
        <table className="erp-table process-price-table" aria-label={t('route.priceTables')}>
          <thead>
            <tr>
              <th scope="col">{t('route.operations')}</th>
              <th scope="col">{t('payroll.unitPrice')}</th>
              <th scope="col">{t('payroll.currency')}</th>
            </tr>
          </thead>
          <tbody>
            {orderedNodes.map(row => {
              const price = priceTable.prices[row.id] || {};
              return <tr className="process-price-row" key={row.id}>
                <td className="erp-cell-main"><strong>{row.step}. {row.name}</strong></td>
                <td className="erp-cell-full" data-label={t('payroll.unitPrice')}>
                  <Input aria-label={`${row.name} ${t('payroll.unitPrice')}`} type="number" min="0" max="99999999" step="0.0001" value={price.unit_price ?? ''} placeholder={t('payroll.unpriced')} disabled={action.busy} onChange={event => patchPrice(row.id, { unit_price: event.target.value === '' ? null : Number(event.target.value), currency: price.currency || 'CNY' })} />
                </td>
                <td className="erp-cell-full" data-label={t('payroll.currency')}>
                  <Select aria-label={`${row.name} ${t('payroll.currency')}`} value={price.currency || 'CNY'} disabled={action.busy} onChange={currency => patchPrice(row.id, { currency })}>{PAYROLL_CURRENCIES.map(code => <option key={code} value={code}>{code}</option>)}</Select>
                </td>
              </tr>;
            })}
          </tbody>
        </table>
      </div>
    </section>
    <section className="panel bom-section">
      <div className="process-editor-toolbar">
        <div className="process-view-segmented" role="group" aria-label={t('route.operations')}>
          <Button aria-pressed={view === 'graph'} onClick={() => setView('graph')}>{t('route.graph')}</Button>
          <Button aria-pressed={view === 'list'} onClick={() => setView('list')}>{t('route.list')}</Button>
        </div>
        <div className="bom-actions process-editor-tools">
          <Button icon={Plus} disabled={action.busy || graph.nodes.length >= 50} onClick={() => createNode({ x: 24, y: Math.min(9900, graph.nodes.length * 110 + 24) })}>{t('route.add')}</Button>
          <Button icon={LayoutGrid} disabled={action.busy} onClick={() => action.run(async () => update({ graph: arrangeProcessGraph(graph) }))}>{t('route.auto')}</Button>
          {view === 'graph' && <Button icon={Link2} disabled={action.busy} aria-pressed={connecting !== null} onClick={() => setConnecting(connecting === null ? '' : null)}>{t('route.connect')}</Button>}
        </div>
      </div>
      <div className={`process-hint-banner${connecting !== null ? ' is-connecting' : ''}`}>
        <p className="bom-hint">{t(connecting !== null ? 'route.connectHint' : 'route.dragHint')}</p>
        <p className="bom-hint">{t('route.topologyHint')}</p>
      </div>
      <div className="process-editor-layout">
        <div className="process-editor-stage">
          {view === 'graph' ? <ProcessGraph graph={graph} selected={selected} connectingSource={connecting || null} onSelect={select} onChange={next => update({ graph: next })} onCreate={createNode} disabled={action.busy} /> : <div className="process-step-list">{orderedNodes.map(n => <article className={`process-operation process-step-card${selected === n.id ? ' selected' : ''}`} key={n.id} onClick={() => !action.busy && setSelected(n.id)}>
            <div className="process-step-card-head">
              <div className="process-step-card-title">
                <span className="process-step-badge">#{n.step}</span>
                <Button className="process-step-select-btn" disabled={action.busy} aria-pressed={selected === n.id} onClick={() => setSelected(n.id)}>{n.name}</Button>
              </div>
              <Badge tone={n.isOutput ? 'blue' : n.isStart ? 'green' : 'gray'}>{t(n.isOutput ? 'route.output' : n.isStart ? 'route.start' : 'route.operations')}</Badge>
            </div>
            {n.note && <p className="process-step-note">{n.note}</p>}
            <p className="bom-hint">{t('route.predecessors')}: {graph.edges.filter(e => e.to === n.id).map(e => graph.nodes.find(parent => parent.id === e.from)?.name).join('、') || t('route.noPredecessors')}</p>
          </article>)}</div>}
        </div>
        {node && <aside className="process-properties">
          <div className="process-properties-header">
            <div>
              <span className="process-step-badge">#{node.step || 1}</span>
              <strong>{node.name}</strong>
            </div>
            <Badge tone={node.isOutput ? 'blue' : node.isStart ? 'green' : 'gray'}>{t(node.isOutput ? 'route.output' : node.isStart ? 'route.start' : 'route.operations')}</Badge>
          </div>
          <label>{t('route.nodeName')}<Input aria-label={t('route.nodeName')} value={node.name} maxLength={80} disabled={action.busy} onChange={event => patchNode({ name: event.target.value })} /></label>
          <label>{t('route.nodeNote')}<Input.TextArea rows={3} aria-label={t('route.nodeNote')} value={node.note} maxLength={500} disabled={action.busy} onChange={event => patchNode({ note: event.target.value })} /></label>
          <label>{t('route.multiplier')}<Input type="number" min="0.0001" max="99999999" step="0.0001" aria-label={t('route.multiplier')} value={node.multiplier ?? 1} disabled={action.busy} onChange={event => patchNode({ multiplier: event.target.value === '' ? '' : Number(event.target.value) })} /></label>
          <p className="bom-hint">{t('route.multiplierHint')}</p>
          <p className="bom-hint">{t('route.priceTable')} · {priceTableLabel(priceTable.id, priceTable.name)}</p>
          <label>{t('payroll.unitPrice')}<Input type="number" min="0" max="99999999" step="0.0001" aria-label={t('payroll.unitPrice')} value={activePrice.unit_price ?? ''} placeholder={t('payroll.unpriced')} disabled={action.busy} onChange={event => patchPrice(node.id, { unit_price: event.target.value === '' ? null : Number(event.target.value), currency: activePrice.currency || 'CNY' })} /></label>
          <label>{t('payroll.currency')}<Select aria-label={t('payroll.currency')} value={activePrice.currency || 'CNY'} disabled={action.busy} onChange={currency => patchPrice(node.id, { currency })}>{PAYROLL_CURRENCIES.map(code => <option key={code} value={code}>{code}</option>)}</Select></label>
          <p className="bom-hint">{t('payroll.priceHint')}</p>
          <label>{t('route.acceptanceTemplate')}<Select aria-label={t('route.acceptanceTemplate')} value={node.acceptance_template_id ?? ''} disabled={action.busy || templates.loading} onChange={value => patchNode({acceptance_template_id:value ? Number(value) : null})}>
            <option value="">{t('route.noAcceptance')}</option>
            {node.acceptance_template_id && !templates.result?.templates.some(row=>row.id===node.acceptance_template_id) && <option value={node.acceptance_template_id}>#{node.acceptance_template_id}</option>}
            {templates.result?.templates.map(row=><option key={row.id} value={row.id}>{row.name} · v{row.revision} (#{row.id})</option>)}
          </Select></label><QueryStatus query={templates}/>
          <p className="bom-hint">{t('route.acceptanceBindingHint')}</p>
          {editor.route_kind === 'post_processing' && <PostProcessingMaterialEditor key={node.id} data={data} materials={node.materials || []}
            onChange={materials => patchNode({ materials })} onError={action.setError} disabled={action.busy} />}
          {graph.nodes.length > 1 && <fieldset className="process-predecessors" disabled={action.busy}>
            <legend>{t('route.predecessors')}</legend>
            {graph.nodes.filter(n => n.id !== node.id).map(parent => {
              const checked = graph.edges.some(e => e.from === parent.id && e.to === node.id);
              return <label key={parent.id} className={checked ? 'is-checked' : undefined}>
                <input type="checkbox" checked={checked} onChange={event => update({ graph: { ...graph, edges: event.target.checked ? [...graph.edges, { from: parent.id, to: node.id }] : graph.edges.filter(e => e.from !== parent.id || e.to !== node.id) } })} />
                <span>{parent.name}</span>
              </label>;
            })}
          </fieldset>}
          <div className="process-properties-footer">
            <Button kind="danger" icon={Trash2} disabled={action.busy || graph.nodes.length <= 1} onClick={() => { if (!window.confirm(t('route.removeConfirm'))) return; update({ graph: { ...graph, nodes: graph.nodes.filter(n => n.id !== node.id), edges: graph.edges.filter(e => e.from !== node.id && e.to !== node.id), ...(graph.price_tables ? { price_tables: graph.price_tables.map(table => ({ ...table, prices: Object.fromEntries(Object.entries(table.prices).filter(([id]) => id !== node.id)) })) } : {}) } }); setSelected(graph.nodes.find(n => n.id !== node.id)?.id || ''); }}>{t('route.remove')}</Button>
          </div>
        </aside>}
      </div></section>{notices}<div className="bom-editor-actions"><Button disabled={action.busy} onClick={back}>{t('route.cancel')}</Button>{editor.id && <Button disabled={action.busy} onClick={() => { if (!dirty || window.confirm(t('route.reloading'))) open(editor); }}>{t('route.reload')}</Button>}<Button kind="primary" busy={action.busy} disabled={!editor.name.trim()} onClick={save}>{t('route.save')}</Button></div>
  </div>;
}
