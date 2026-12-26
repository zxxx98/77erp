import { Disclosure } from '../ui/Disclosure.jsx';
import { productionFlowView } from '../../shared/production-flow.js';
import { ProductionAcceptanceRegistrations } from '../features/ProductionAcceptanceRegistrations.jsx';
import { ProductionStageReceipts } from '../features/ProductionStageReceipts.jsx';
import { useOperationAcceptance } from '../features/OperationAcceptance.jsx';
import { ProductPicker } from '../features/ProductPicker.jsx';
import { ProductionSupply } from '../features/ProductionSupply.jsx';
import { ProductionAssignments } from '../features/ProductionAssignments.jsx';
import { PostProcessingPlan, PostProcessingPlannedMaterials } from '../features/PostProcessingPlan.jsx';
import { PostProcessingTablePicker } from '../features/PostProcessingTables.jsx';
import { PostProcessingFinishNotice } from '../features/PostProcessingFinishNotice.jsx';
import { postProcessingFinishState } from '../production-registration.js';
import { productionAssignments, productionAssignmentNames } from '../../shared/production-assignment.js';
import { ProductionOperations, OperationWorkerSelect } from '../features/ProductionOperations.jsx';
import { ProductionProcessOverview } from '../features/ProcessOverview.jsx';
import { ProcessFlowStrip } from '../features/ProcessGraph.jsx';
import { productionMessage } from '../i18n/production-errors.js';
import { bomLossMethodLabels, bomLossMethodFormulas, productionStatusLabels } from '../i18n/production-display.js';
import { t as pt, getFormatLocale } from '../i18n/index.js';
import { useLocale } from '../i18n/react.jsx';
import { Form as AntForm } from 'antd';
import { Input as AntInput } from '../ui/controls.jsx';
import { FormField } from './../ui/FormField.jsx';

import { calculateBomNodes } from '../../shared/bom-expansion.js';
import { BomStructure } from '../features/BomStructure.jsx';
import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Check, ClipboardList, Plus, Save, Trash2, XCircle } from 'lucide-react';
import { api } from '../api.js';
import { useBusiness } from '../business-api.js';
import { useQuery, queryPath } from '../queries.js';
import { usePermissions } from '../permissions.jsx';
import { PageHeading, Button, Badge, QueryStatus, Modal } from '../components/common.jsx';
import { Dropdown, Select } from '../Dropdown.jsx';
import { parseQuantity, materialQuantity, validQuantity } from '../../shared/quantity.js';
import { parseExactQuantity, exactQuantity, exactCompare, exactMax, exactSubtract, formatExactQuantity, quantityInput } from '../../shared/exact-quantity.js';
import { bomShortage } from '../../shared/bom.js';
import { canEditProductionPlan, productionActualDefault, productionItemQuantity, validateProductionPlan, validateProductionCompletion, productionMaterialAnalysis, resolveCustomerPartNumber } from '../../shared/production.js';
import { scrapExpectedQuantity, validateScrapActuals } from '../../shared/scrap.js';
import { MaterialVariance } from '../features/MaterialVariance.jsx';
import { ScrapOutputs } from '../features/ScrapOutputs.jsx';
import { MaterialDocumentList } from '../features/ProductionMaterialDocuments.jsx';
import { ProductionReceiptList } from '../features/ProductionReceipts.jsx';
import { useProductionRegistration, ProductionRegistrationQr } from '../features/ProductionRegistration.jsx';
import { ProductionQuickRegistration } from '../features/ProductionQuickRegistration.jsx';
import { mobileDevice } from '../device.js';
import { ProductionStages } from '../features/ProductionStages.jsx';
import { downloadProductionPdf } from '../production-pdf.js';
import './bom.css';
import './production.css';
import { ProductionProgress } from '../features/ProductionProgress.jsx';
import { ProductionDetailTabs } from '../features/ProductionDetailTabs.jsx';
import { ProductionOperationPrices } from '../features/ProductionOperationPrices.jsx';
import { ProductionMaterialLedger } from '../features/ProductionMaterialLedger.jsx';
import { ProductionFinishPipeline } from '../features/ProductionFinishPipeline.jsx';
import { money as formatMoney, currencySymbol } from '../app/format.js';

const count = value => formatExactQuantity(value, getFormatLocale());
const amount = (row, key) => count(exactQuantity(row, key));
function pendingReceiptHint(order) {
  if (!order || order.status === 'void') return '';
  return [
    order.pending_receipt_quantity > 0 && pt('production.receiptPendingHint', { quantity: amount(order, 'pending_receipt_quantity'), unit: order.unit }),
    order.pending_stage_receipt_count > 0 && pt('production.stageReceiptsPending', { count: order.pending_stage_receipt_count }),
  ].filter(Boolean).join(' · ');
}
const money = value => `${currencySymbol()}${formatMoney(value / 100)}`;
const time = value => new Date(value).toLocaleString(getFormatLocale(), { hour12: false });
const statusBadge = status => <Badge tone={status === 'completed' ? 'green' : status === 'draft' ? 'blue' : 'orange'}>{productionStatusLabels[status]}</Badge>;
const batchReceived = batch => batch.receipt_status === 'confirmed' || !batch.receipt_required;

function BomPicker({ data, disabled, onSelect }) {
  useLocale();
  const [q, setQ] = useState(''), [offset, setOffset] = useState(0);
  const list = useQuery(queryPath('/production-orders/boms', { q, offset, limit: 10 }), data, 150);
  return <section className="panel bom-section"><h2>{pt("production.selectProductRecipe")}</h2>
    <AntInput type="search" aria-label={pt("production.searchProductionRecipes")} placeholder={pt("production.searchProductNameCodeOrRecipeName")} maxLength={100} value={q} disabled={disabled}
      onChange={e => { setQ(e.target.value); setOffset(0); }} />
    <QueryStatus query={list} />
    <div className="production-bom-options">{list.result?.boms.map(bom => <div className="bom-search-product" key={bom.id}>
      <div><strong>{bom.product_name}</strong><small>{bom.barcode} · {bom.name} #{bom.id} {pt("production.baseOutput2")} {count(bom.base_quantity)} {bom.base_unit}</small></div>
      <Button type="button" disabled={disabled || !bom.product_active} onClick={() => onSelect(bom)} aria-label={pt("production.selectRecipe", { v0: bom.product_name, v1: bom.name, v2: bom.id })}>{pt("production.select")}</Button>
    </div>)}</div>
    {list.result && !list.result.boms.length && <p className="bom-empty">{pt("production.noMatchingActiveRecipesConfigureABomFirst")}</p>}
    {(offset > 0 || list.result?.has_more) && <div className="bom-actions bom-pagination">
      <Button type="button" disabled={disabled || !offset || list.loading} onClick={() => setOffset(n => n - 10)}>{pt("production.previousRecipes")}</Button>
      <Button type="button" disabled={disabled || !list.result?.has_more || list.loading} onClick={() => setOffset(n => n + 10)}>{pt("production.nextRecipes")}</Button>
    </div>}
  </section>;
}

function Materials({ rows, complete, disabled, onQuantity, onReason, completedQuantity, baseQuantity, lossMethod, nodes, showActual, costs, issued, showNetPlan }) {
  useLocale();
  let standards;
  if (nodes && complete) {
    try { standards = new Map(calculateBomNodes(nodes, Number(completedQuantity)).rows.map(row => [row.product_id, row.required])); }
    catch { standards = new Map(); }
  }
  const hasStockCol = !showActual && rows.some(row => row.product && (issued || row.product.stock !== undefined));
  const hasVarianceRow = complete || showActual;
  const colSpan = 2 + (showNetPlan ? 1 : 0) + (complete || showActual ? 1 : 0) + (hasStockCol ? 1 : 0) + (costs && showActual ? 1 : 0);
  return <div className="production-materials erp-table-wrap erp-table-mobile-stack">
    <table className="erp-table production-material-table" aria-label={complete ? pt("production.verifyActualUsage") : pt("production.plannedMaterials")}>
      <thead>
        <tr>
          <th scope="col">{pt("production.material2")}</th>
          {showNetPlan && <th scope="col" className="erp-col-num">{pt("production.netPlannedRequirement")}</th>}
          <th scope="col" className="erp-col-num">{pt("production.plannedUsage")}</th>
          {(complete || showActual) && <th scope="col" className={complete ? undefined : "erp-col-num"}>{pt("production.actualUsageCol")}</th>}
          {hasStockCol && <th scope="col" className="erp-col-num">{issued ? pt("production.issuedBalance") : pt("production.bookStock")}</th>}
          {costs && showActual && <th scope="col" className="erp-col-num">{pt("production.materialCost")}</th>}
        </tr>
      </thead>
      {rows.map(row => {
        const raw = complete ? row.quantity : showActual ? row.actual_quantity : row.planned_quantity;
        const value = Number(raw), valid = raw !== '' && Number.isFinite(value) && value >= 0;
        const shortage = valid && row.product ? bomShortage(value, issued ? row.available_quantity : row.product.stock) : 0;
        let analysis = row;
        if (complete) {
          try { analysis = productionMaterialAnalysis(row, parseExactQuantity(completedQuantity, true), baseQuantity, parseExactQuantity(row.quantity), lossMethod, standards); }
          catch { analysis = { standard_quantity: null, variance_quantity: null, variance_rate: null, analysis_error: pt("production.enterValidAcceptedOutputAndActualMaterialUsage") }; }
        }
        return <tbody className="production-material" key={row.product_id}>
          <tr>
            <td className="erp-cell-main production-material-name">
              <div className="erp-cell-stack">
                <strong>{row.name}</strong>
                <small>{row.barcode}{row.specification && ` · ${row.specification}`}</small>
                {row.base_quantity === null ? <small>{pt("production.multiLevelRecipeSummarySeeStructureSourcesFor")}</small> : <small>{pt("production.baseNetUsage")} {row.base_quantity_fraction || count(row.base_quantity)} {row.unit} {pt("production.standardLossRate4")} {count(row.loss_rate ?? 0)}%</small>}
                {row.note && <small>{row.note}</small>}
                {row.product && row.unit !== row.product.unit && <p className="bom-warning">{pt("production.currentUnitChangedTo")} {row.product.unit}{pt("production.thisOrderRetains")} {row.unit}。</p>}
                {row.product && !row.product.active && <p className="bom-warning">{pt("production.materialDisabled")}</p>}
              </div>
            </td>
            {showNetPlan && <td className="erp-col-num" data-label={pt("production.netPlannedRequirement")}><span data-field="net_planned_quantity">{count(row.net_planned_quantity)} {row.unit}</span></td>}
            <td className="erp-col-num" data-label={pt("production.plannedUsage")}><span>{count(row.planned_quantity)} {row.unit}</span></td>
            {complete && <td className="erp-cell-full" data-label={`${pt("production.actualUsage")}${row.unit}）`}>
              <div className="erp-inline-field">
                <FormField value={row.quantity} required label={pt("production.actualUsage2", { v0: row.name })}>
                  <AntInput aria-label={pt("production.actualUsage2", { v0: row.name })} inputMode="text" disabled={disabled} value={row.quantity}
                    onChange={e => onQuantity(row.product_id, e.target.value)} />
                </FormField>
              </div>
            </td>}
            {!complete && showActual && <td className="erp-col-num" data-label={pt("production.actualUsage3")}><span>{amount(row, 'actual_quantity')} {row.unit}</span></td>}
            {hasStockCol && <td className="erp-col-num" data-label={issued ? pt("production.issuedBalance") : pt("production.bookStock")}>
              {row.product && (issued || row.product.stock !== undefined) ? <div className="erp-cell-stack">
                <span>{issued ? amount(row, 'available_quantity') : amount(row.product, 'stock')} {row.unit}</span>
                {shortage > 0 && <strong className="bom-shortage">{issued ? pt("production.supplementNeeded") : pt("production.shortage")} {count(shortage)} {row.unit}</strong>}
              </div> : '—'}
            </td>}
            {costs && showActual && <td className="erp-col-num" data-label={pt("production.materialCost")}><span>{money(row.cost_cents)}</span></td>}
          </tr>
          {hasVarianceRow && <tr className="erp-subrow">
            <td colSpan={colSpan}><MaterialVariance row={row} analysis={analysis} complete={complete} disabled={disabled} onReason={onReason} /></td>
          </tr>}
        </tbody>;
      })}
    </table>
  </div>;
}

function ProductionBatches({ order, costs, canVoid, canReceive, disabled, onVoid }) {
  useLocale();
  const [expanded, setExpanded] = useState(null);
  if (!order.batches?.length) return null;
  return <section className="panel bom-section production-batches" aria-label={pt("production.completionBatches")}>
    <h2>{pt("production.completionBatches")}</h2><p className="bom-hint">{pt("production.cumulativeOutputAndUsageIncludeValidBatchesOnly")}</p>
    {order.batches.map(batch => <article key={batch.id} className="production-batch">
      <div className="bom-section-heading"><strong>{pt("production.batch")} {batch.batch_number} {pt("production.batchSuffix")} {amount(batch, 'completed_quantity')} {order.unit}</strong><Badge tone={batch.status !== 'active' ? 'gray' : batchReceived(batch) ? 'green' : 'orange'}>{batch.status !== 'active' ? pt("production.batchVoided") : batchReceived(batch) ? (batch.receipt_required ? pt("production.received") : pt("production.receivedHistoricalBatch")) : pt("production.pendingReceipt")}</Badge></div>
      <small>{pt("production.registeredBy")}{batch.created_by_name || pt("production.history")} · {batch.production_group_name || pt("production.ungrouped")} · {time(batch.created_at)}{costs && pt("production.materialCost2", { v0: money(batch.total_cost_cents) })}</small>
      {batch.note && <p className="production-note">{batch.note}</p>}
      {batch.status === 'void' && <p className="bom-hint">{pt("production.voided")}{batch.voided_by_name} · {time(batch.voided_at)} · {batch.void_reason}</p>}
      <div className="bom-actions"><Button disabled={disabled} aria-expanded={expanded === batch.id} onClick={() => setExpanded(expanded === batch.id ? null : batch.id)}>{expanded === batch.id ? pt("production.collapse") : pt("production.view")}{pt("production.batch")} {batch.batch_number} {pt("production.batchDetails")}</Button>
        {batch.receipt_id && <Button disabled={disabled} onClick={() => {
          const receipt = document.getElementById(`production-receipt-${batch.receipt_id}`);
          receipt?.scrollIntoView({ block: 'start' });
          receipt?.focus({ preventScroll: true });
        }}>{pt("production.viewReceiptForBatch")} {batch.batch_number} {pt("production.receipt")}</Button>}
        {canVoid && (!batchReceived(batch) || canReceive) && batch.status === 'active' && order.status !== 'void' && <Button disabled={disabled} onClick={() => onVoid(batch)}>{pt("production.voidBatch")} {batch.batch_number} {pt("production.batch2")}</Button>}</div>
      {canVoid && !canReceive && batch.status === 'active' && batchReceived(batch) && <p className="bom-hint">{pt("production.voidingAReceivedBatchAlsoRequiresReceiptPermission")}</p>}
      {expanded === batch.id && <div className="production-batch-detail">
        {batch.items.length > 0 && <div className="erp-table-wrap erp-table-mobile-stack">
          <table className="erp-table production-batch-table">
            <thead>
              <tr>
                <th scope="col">{pt("production.material2")}</th>
                <th scope="col" className="erp-col-num">{pt("production.actualUsageCol")}</th>
                {costs && <th scope="col" className="erp-col-num">{pt("production.materialCost")}</th>}
              </tr>
            </thead>
            {batch.items.map(item => <tbody className="production-batch-material" key={item.product_id}>
              <tr>
                <td className="erp-cell-main"><strong>{item.name}</strong></td>
                <td className="erp-col-num" data-label={pt("production.actualUsage3")}><span>{amount(item, 'actual_quantity')} {item.unit}</span></td>
                {costs && <td className="erp-col-num" data-label={pt("production.materialCost")}><span>{money(item.cost_cents)}</span></td>}
              </tr>
              <tr className="erp-subrow">
                <td colSpan={costs ? 3 : 2}><MaterialVariance row={item} analysis={item} /></td>
              </tr>
            </tbody>)}
          </table>
        </div>}
        <ScrapOutputs rows={batch.scraps} materials={batch.items} completed showPlan={false} receiptStatus={batch.status === 'void' ? 'void' : batchReceived(batch) ? 'confirmed' : 'pending'} />
      </div>}
    </article>)}
  </section>;
}

export function Production({ data, initialBom, onChanged, onNavigate, onSwitchWarehouse }) {
  const { locale } = useLocale();
  const [outputLanguage, setOutputLanguage] = useState(null);
  const { can } = usePermissions();
  const management = can('production');
  const [q, setQ] = useState(''), [status, setStatus] = useState('all'), [offset, setOffset] = useState(0), [revision, setRevision] = useState(0);
  const [detail, setDetail] = useState(null), [editor, setEditor] = useState(null), [baseline, setBaseline] = useState(''), [message, setMessage] = useState('');
  const [stageActivity, setStageActivity] = useState(null);
  const [registrationDrawer, setRegistrationDrawer] = useState(null);
  const [registrationActivity, setRegistrationActivity] = useState(null);
  const [linkLoading, setLinkLoading] = useState(false);
  const [detailTab, setDetailTab] = useState('overview');
  const [moreOpen, setMoreOpen] = useState(false);
  const [finishPipelineOpen, setFinishPipelineOpen] = useState(false);
  useEffect(() => setFinishPipelineOpen(false), [detail?.id]);
  const [syncPriceConfirm, setSyncPriceConfirm] = useState(false);
  useEffect(() => setSyncPriceConfirm(false), [detail?.id]);
  const [processDiagramOpen, setProcessDiagramOpen] = useState(false);
  useEffect(() => setProcessDiagramOpen(false), [detail?.id]);
  const stageSession = useRef(0);
  const acceptance=useOperationAcceptance();
  const action = useBusiness();
  const send = async (path, body, options) => action.send(path, { schema_version: 2, stage_schema_version: 1, operation_schema_version: 1, ...await acceptance.enrich(path,body,options) }, options);
  const listData = useMemo(() => ({ ...data, productionRevision: revision }), [data, revision]);
  const [postTablePicker, setPostTablePicker] = useState(false);
  const list = useQuery(queryPath('/production-orders', { q, status, offset }), listData, 150);
  const assignmentOptions = useQuery(management && ['new', 'edit'].includes(editor?.kind) ? '/production-orders/assignment-options' : null, listData);
  const dirty = !!editor && JSON.stringify(editor) !== baseline;
  // A workspace refresh after warehouse approval must refresh an open detail too.
  // Leave edits untouched; their version is checked when submitted.
  const detailId = detail?.id, editing = !!editor || !!registrationDrawer;
  useEffect(() => {
    if (!detailId || editing || action.busy) return;
    const controller = new AbortController();
    api(`/production-orders/${detailId}`, { warehouseId: data.warehouse_id, signal: controller.signal })
      .then(order => { if (!controller.signal.aborted) setDetail(order); })
      .catch(error => { if (!controller.signal.aborted) action.setError(error.message); });
    return () => controller.abort();
  }, [data, detailId, editing, action.busy]);
  useEffect(() => { window.scrollTo({ top: 0 }); }, [detail?.id, editor?.kind]);
  const guard = useRef({}); guard.current = { dirty, busy: action.busy };
  useEffect(() => {
    const before = event => { if (guard.current.busy || guard.current.dirty && !window.confirm(pt("production.thisProductionOrderHasUnsavedChangesLeave"))) event.preventDefault(); };
    const unload = event => { if (guard.current.dirty || guard.current.busy) { event.preventDefault(); event.returnValue = ''; } };
    window.addEventListener('erp:before-navigate', before); window.addEventListener('beforeunload', unload);
    return () => { window.removeEventListener('erp:before-navigate', before); window.removeEventListener('beforeunload', unload); };
  }, []);
  const begin = value => { setMoreOpen(false); setFinishPipelineOpen(false); const next = ['stages', 'quick_registration'].includes(value.kind) ? { ...value, session: ++stageSession.current } : value; setEditor(next); setBaseline(JSON.stringify(next)); setMessage(''); action.setError(''); };
  const update = value => { setEditor(previous => ({ ...previous, ...value })); action.setError(''); };
  const chooseBom = async bom => {
    const plan = await api('/production-orders/prepare', { method: 'POST', warehouseId: data.warehouse_id,
      body: { bom_id: bom.id, schema_version: 2, bom_version: bom.version, planned_quantity: bom.planned_quantity || bom.base_quantity, supply_choices: [], post_processing_table_id: null } });
    setEditor(previous => ({ kind: 'new',
      order_number: previous?.order_number || '', customer_id: previous?.customer_id ?? null,
      customer_name: previous?.customer_name || '', delivery_date: previous?.delivery_date || '',
      note: previous?.note || '',
      planned_quantity: String(plan.production_quantity), supply_choices: [], plan, ...(bom.postTable ? { postTable: bom.postTable } : {}) }));
  };
  const supplyStale = editor?.kind === 'new' && editor.plan && (Number(editor.planned_quantity) !== editor.plan.production_quantity || JSON.stringify(editor.supply_choices) !== JSON.stringify(editor.plan.prepared_choices || []));
  const supplyRequest = (draft, signal) => {
    const choices = (draft.supply_choices || []).map(row => ({ ...row, ...(row.mode === 'partial' ? { stock_quantity: parseQuantity(row.stock_quantity, true) } : {}) }));
    return api('/production-orders/prepare', { method: 'POST', warehouseId: data.warehouse_id, signal,
      body: { schema_version: 2, bom_id: draft.plan.bom_id, bom_version: draft.plan.version,
        planned_quantity: parseQuantity(draft.planned_quantity, true), supply_choices: choices, post_processing_table_id: draft.postTable?.id ?? null } })
      .then(plan => ({ plan: { ...plan, prepared_choices: choices }, supply_choices: choices, planned_quantity: String(plan.production_quantity) }));
  };
  const recalculateSupply = () => action.run(async () => update(await supplyRequest(editor)));
  useEffect(() => {
    if (!supplyStale) return;
    // Wait for a complete input, then refresh all descendants together.
    try {
      parseQuantity(editor.planned_quantity, true);
      for (const choice of editor.supply_choices || []) {
        if (choice.mode === 'partial') parseQuantity(choice.stock_quantity, true);
        if (choice.mode !== 'stock' && !choice.child_bom_id) return;
      }
    } catch { return; }
    const controller = new AbortController();
    const timer = setTimeout(() => {
      supplyRequest(editor, controller.signal).then(next => {
        if (!controller.signal.aborted) update(next);
      }).catch(error => { if (!controller.signal.aborted) action.setError(error.message); });
    }, 400);
    return () => { clearTimeout(timer); controller.abort(); };
  }, [editor?.kind, editor?.plan, editor?.planned_quantity, editor?.supply_choices, data.warehouse_id]);
  const initial = useRef(false);
  useEffect(() => {
    if (!initialBom || initial.current) return;
    initial.current = true;
    begin({ kind: 'new', order_number: '', customer_id: null, customer_name: '', delivery_date: '', note: '', planned_quantity: '1', plan: null });
    action.run(() => chooseBom(initialBom));
  }, [initialBom]);
  const back = () => {
    setMoreOpen(false);
    if (action.busy || dirty && !window.confirm(pt("production.thisProductionOrderHasUnsavedChangesLeave"))) return;
    if (editor) setEditor(null);
    else {
      setDetail(null);
      if (new URLSearchParams(location.hash.split('?')[1]).has('order')) {
        if (onNavigate) onNavigate('production'); else location.hash = '#production';
      }
    }
    action.setError(''); setMessage('');
  };
  const open = id => action.run(async () => {
    setMoreOpen(false);
    const order = await api(`/production-orders/${id}`, { warehouseId: data.warehouse_id });
    if (detail?.id !== order.id) setDetailTab('overview');
    setDetail(order); setEditor(null); setMessage('');
  });
  // A payroll report links to the regular detail view, never to registration.
  useEffect(() => {
    let controller;
    const readLink = () => {
      controller?.abort();
      setLinkLoading(false);
      if (!location.hash.startsWith('#production?')) return;
      const id = new URLSearchParams(location.hash.split('?')[1]).get('order');
      if (!id || !/^[1-9]\d*$/.test(id) || !Number.isSafeInteger(Number(id)) || guard.current.dirty || guard.current.busy) return;
      controller = new AbortController();
      setLinkLoading(true);
      const signal = controller.signal;
      api(`/production-orders/${id}`, { warehouseId: data.warehouse_id, signal })
        .then(order => {
          if (signal.aborted) return;
          setDetail(order); setDetailTab('overview'); setEditor(null); setMessage(''); action.setError('');
        })
        .catch(error => { if (!signal.aborted) action.setError(error.message); })
        .finally(() => { if (!signal.aborted) setLinkLoading(false); });
    };
    readLink();
    window.addEventListener('hashchange', readLink);
    return () => { controller?.abort(); window.removeEventListener('hashchange', readLink); };
  }, [data.warehouse_id]);
  const saved = async (order, text) => {
    setMoreOpen(false);
    if (detail?.id !== order.id) setDetailTab('overview');
    setDetail(order); setEditor(null); setMessage(text); setRevision(n => n + 1);
    await onChanged?.();
  };
  const remove = order => {
    setMoreOpen(false);
    if (!window.confirm(pt("production.deleteVoidedProductionOrderThisCannotBeUndone", { v0: order.number }))) return;
    action.run(async () => {
      setMessage('');
      await send(`/production-orders/${order.id}/delete`, { version: order.version }, { warehouseId: data.warehouse_id });
      setDetail(null); setEditor(null);
      if (list.result?.orders.length === 1 && offset > 0) setOffset(n => Math.max(0, n - 30));
      setRevision(n => n + 1); setMessage(pt("production.productionOrderDeleted"));
      await onChanged?.();
    });
  };
  const batchDefaults = (quantity, order = detail) => {

    const items = order.items.filter(item => !item.is_post_processing_only).map(item => ({ product_id: item.product_id,
      quantity: quantityInput(productionActualDefault(item, quantity, order)), variance_reason: '' }));
    const scraps = (order.scraps || []).map(row => ({ product_id: row.product_id,
      quantity: quantityInput(scrapExpectedQuantity(row, quantity, order.base_quantity, items.map(item => ({ ...item, quantity: item.quantity })))), disposition: 'stock' }));
    return { items, scraps };
  };
  const beginCompletion = (targetId) => {
    const selection = { targetId: typeof targetId === 'string' ? targetId : undefined };
    if (mobileDevice) return begin({ kind: 'quick_registration', ...selection });
    setMoreOpen(false); setMessage(''); action.setError('');
    setRegistrationDrawer({ ...selection, session: ++stageSession.current });
  };
  const registration = useProductionRegistration({ data, onSwitchWarehouse, navigationState: registrationActivity || stageActivity || editor, navigationBusy: action.busy || !!registrationActivity?.busy || !!stageActivity?.busy, onError: action.setError, onOrder: order => {
    setRegistrationDrawer(null);
    setMoreOpen(false);
    if (detail?.id !== order.id) setDetailTab('overview');
    setDetail(order); setEditor(null); setMessage(''); action.setError('');
    if (order.status === 'in_progress' || !order.material_workflow && order.status === 'draft') {
      begin({ kind: 'quick_registration' });
    } else {
      setMessage(({ draft: pt("production.productionHasNotStartedAskTheSupervisorTo"), awaiting_materials: pt("production.waitingForWarehouseMaterialConfirmationBeforeRegistration"), completed: pt("production.productionHasEndedRegistrationIsClosed"), void: pt("production.thisOrderIsVoidedRegistrationIsUnavailable") })[order.status] || pt("production.registrationIsUnavailableInTheCurrentStatusCheck"));
    }
  } });
  const startProduction = () => begin({ kind: 'material_request', initial: true, type: 'out', note: '',
    items: detail.items.map(item => ({ product_id: item.product_id, quantity: String(item.total_planned_quantity ?? item.planned_quantity) })) });
  const requestMaterials = type => begin({ kind: 'material_request', type, note: '',
    items: detail.items.map(item => ({ ...item, quantity: type === 'in' ? quantityInput(exactQuantity(item, 'available_quantity')) : '0' })) });
  const cancelMaterialRequest = (doc, reason) => action.run(async () => {
    await send(`/production-material-documents/${doc.id}/cancel`, { version: doc.version, reason }, { warehouseId: data.warehouse_id });
    await saved(await api(`/production-orders/${detail.id}`, { warehouseId: data.warehouse_id }), doc.issues?.length ? pt("production.remainingRequestClosed", { number: doc.number }) : pt("production.materialRequestCancelledStockUnchanged"));
  });
  const finishState = postProcessingFinishState(detail ? productionFlowView(detail) : detail);
  finishState.blocked ||= detail?.flow_progress?.settlement_ready === false;
  const hasRecordedOutput = detail && (detail.batch_count > 0 || detail.flow_progress?.completed_quantity > 0);
  const hasPendingFinishWork = detail && (
    detail.pending_registration_count > 0
    || detail.material_documents?.some(doc => doc.status === 'pending')
    || detail.receipt_documents?.some(doc => doc.kind === 'stage' && doc.status === 'pending')
    || (detail.stage_workflow && detail.stages?.some(stage => stage.path !== '' && stage.available_quantity > 0))
  );
  const canOpenFinish = detail?.status === 'in_progress' && (hasRecordedOutput || hasPendingFinishWork);
  const hasPostMaterialUsage = detail?.items.some(item => item.post_processing_consumed_quantity > 0);
  const canConfirmOutput = detail?.status === 'in_progress' && detail.operation_routes?.some(route => route.product_coefficient != null)
    && (detail.output_completion_confirmed || !productionFlowView(detail).output_completed && exactCompare(exactQuantity(productionFlowView(detail), 'completed_quantity'), 0) > 0);
  const changeOutputCompletion = completed => action.run(async () => {
    if (!window.confirm(pt(completed ? 'production.confirmOutputCompletionPrompt' : 'production.revokeOutputCompletionPrompt'))) return;
    setMoreOpen(false);
    const updated = await send(`/production-orders/${detail.id}/output-completion`, { completed, version: detail.version }, { warehouseId: data.warehouse_id });
    await saved(updated, pt(completed ? 'production.outputCompletionConfirmed' : 'production.outputCompletionRevoked'));
  });
  const finishOrder = () => {
    setMoreOpen(false);
    action.setError('');
    setFinishPipelineOpen(true);
  };
  const submitter = useRef(null);
  const unchangedPlanQuantity = editor?.kind === 'edit' && editor.planned_quantity.trim() === String(detail.planned_quantity);
  const submit = () => {

    const finishOrder = management && submitter.current === 'finish';
    const continueSameOrder = editor.kind === 'new' && submitter.current === 'continue_order';
    action.run(async () => {
      const options = { warehouseId: data.warehouse_id };
      if (editor.kind === 'new' || editor.kind === 'edit') {
        const body = {
          planned_quantity: unchangedPlanQuantity ? detail.planned_quantity : parseQuantity(editor.planned_quantity, true),
          note: editor.note,
          order_number: editor.order_number ?? '',
          delivery_date: editor.delivery_date ?? '',
          customer_id: editor.customer_id ?? null,
        };
        validateProductionPlan(body, unchangedPlanQuantity);
        const path = editor.kind === 'new' ? '/production-orders' : `/production-orders/${detail.id}`;
        if (editor.kind === 'new') {
          let prepared = editor;
          if (supplyStale) {
            prepared = { ...editor, ...await supplyRequest(editor) };
            if (JSON.stringify(editor.supply_choices) !== JSON.stringify(editor.plan.prepared_choices || []) || editor.plan.supplies?.some(row => row.mode === 'partial')) {
              update(prepared); throw new Error(pt('production.supplyReviewBeforeSave'));
            }
            if (prepared.plan.structure_token !== editor.plan.structure_token) { update(prepared); throw new Error(pt('production.supplyReviewBeforeSave')); }
          }
          body.supply_choices = prepared.supply_choices || []; body.bom_id = prepared.plan.bom_id; body.bom_version = prepared.plan.version; body.structure_token = prepared.plan.structure_token;
          body.post_processing_table_id = prepared.postTable?.id ?? null;
          if (prepared.postTable) body.post_processing_table_token = prepared.postTable.token;
        }
        else body.version = detail.version;
        const created = await send(path, body, options);
        if (continueSameOrder) {
          const next = {
            kind: 'new',
            order_number: created.order_number || '',
            customer_id: created.customer_id ?? null,
            customer_name: created.customer_name || '',
            delivery_date: created.delivery_date || '',
            note: '',
            planned_quantity: '1',
            plan: null,
          };
          setEditor(next);
          setBaseline(JSON.stringify(next));
          setMessage(pt('production.savedContinueSameOrder', { number: created.number }));
          setRevision(n => n + 1);
          await onChanged?.();
          return;
        }
        await saved(created, pt("production.productionDraftSavedStockUnchanged"));
      } else if (editor.kind === 'complete') {
        if (detail.output_completion_confirmed || finishOrder && finishState.blocked) return;
        const body = { version: detail.version, ...(editor.operation_node_id ? { operation_node_id: editor.operation_node_id, worker_id: editor.worker_id } : {}), completed_quantity: parseExactQuantity(editor.completed_quantity, true), finish_order: finishOrder, note: editor.note,
          items: editor.items.map(row => ({ product_id: row.product_id, quantity: parseExactQuantity(row.quantity), variance_reason: row.variance_reason })),
          scraps: editor.scraps.map(row => ({ product_id: row.product_id, quantity: parseExactQuantity(row.quantity), disposition: row.disposition })) };
        validateProductionCompletion(body, detail.items.filter(item => !item.is_post_processing_only));
        validateScrapActuals(body.scraps, detail.scraps || []);
        if (!window.confirm(pt("production.registerThisBatchOfAndRecordScrapThen", { v0: count(body.completed_quantity), v1: detail.unit, v2: detail.product_name, v3: detail.material_workflow ? pt("production.recordUsageFromTheIssuedBalance") : pt("production.deductStockByThisBatchSActualUsage"), v4: finishOrder ? pt("production.endTheProductionOrder") : pt("production.continueProduction") }))) return;
        const result=await send(`/production-orders/${detail.id}/complete`, body, options);
        await saved(result, result.registration_status==='unsettled' ? pt('production.registration.unsettledSaved') : result.registration_status==='pending' ? pt('route.pendingSaved') : pt("production.batchRegisteredProductsAndReceivedScrapAwaitWarehouse", { v0: detail.material_workflow ? pt("production.actualUsageRecorded") : pt("production.actualUsageDeductedFromStock"), v1: finishOrder ? pt("production.productionEnded") : pt("production.productionOrderRemainsOpen") }));
      } else {
        if (!editor.reason.trim()) throw new Error(pt("production.enterAReasonForVoiding"));
        if (editor.kind === 'void_batch') {
          const batch = detail.batches.find(value => value.id === editor.batchId);
          if (!window.confirm(pt("production.voidThisBatchTheProductionOrderWillReopen", { v0: batchReceived(batch) ? pt("production.receivedProductsAndScrapInThisBatchWill") : pt("production.thePendingReceiptWillAlsoBeVoidedNo"), v1: detail.material_workflow ? pt("production.usageAndOriginalCostsReturnToThisOrder") : pt("production.materialsReturnAtThisBatchSOriginalQuantities") }))) return;
          await saved(await send(`/production-orders/${detail.id}/batches/${editor.batchId}/void`, { version: detail.version, reason: editor.reason }, options), pt("production.batchAndRelatedReceiptVoidedOriginalUsageAnd"));
          return;
        }
        if (!window.confirm(detail.material_workflow ? pt("production.voidThisProductionOrderFirstVoidAllRegistered") : detail.completed_at ? pt("production.voidThisProductionOrderPendingReceiptsWillBe") : pt("production.voidThisProductionDraft"))) return;
        await saved(await send(`/production-orders/${detail.id}/void`, { version: detail.version, reason: editor.reason }, options),
          detail.completed_at ? pt("production.productionOrderVoidedStockAndOriginalCostsReversed") : pt("production.productionDraftVoidedStockUnchanged"));
      }
    });
  };

  const heading = (title, description, label = pt("production.backToProductionOrders")) => <PageHeading title={title} description={description}>
    <Button icon={ArrowLeft} disabled={action.busy} onClick={back}>{label}</Button>
  </PageHeading>;
  const notices = <>{registration.scanner}{registration.busy && <p role="status">{pt("production.loadingProductionOrder")}</p>}{message && <p className="bom-success registration-feedback registration-feedback-success" role="status">{productionMessage(message)}</p>}{productionMessage(action.error) && !registration.scanner && <p className={`form-error${editor?.kind === 'complete' ? ' registration-feedback registration-feedback-error' : ''}`} role="alert">{productionMessage(action.error)}</p>}
    {registrationDrawer && <ProductionQuickRegistration key={`${detail.id}:${registrationDrawer.session}`} presentation="drawer" order={detail} data={listData}
      initialTargetId={registrationDrawer.targetId} onActivity={setRegistrationActivity} onBack={() => setRegistrationDrawer(null)}
      onSaved={async (order, notice) => {
        setDetail(order); setRevision(value => value + 1);
        if (notice) { setRegistrationDrawer(null); setMessage(notice); }
        await onChanged?.();
      }} />}
  </>;

  if (linkLoading) return <p role="status">{pt('production.loadingProductionOrder')}</p>;

  if (editor?.kind === 'quick_registration') return <div className="bom-page production-page">
    <ProductionQuickRegistration key={`${detail.id}:${editor.session}`} order={detail} data={listData} initialTargetId={editor.targetId} onActivity={setStageActivity} onBack={back}
      onSaved={async order => { setDetail(order); setRevision(value => value + 1); await onChanged?.(); }} />{notices}
  </div>;

  if (editor?.kind === 'operations') return <div className="bom-page production-page"><ProductionOperations order={detail} path={editor.path || ''} data={listData} canRegister={detail.status === 'in_progress'} onRegister={beginCompletion} onActivity={setStageActivity} onSaved={saved} onBack={back} />{notices}</div>;

  if (editor?.kind === 'stages') return <div className="bom-page production-page">
    <ProductionStages key={`${detail.id}:${editor.session}`} order={detail} data={listData} canRegister={detail.status === 'in_progress'} canVoid={management && can('corrections')} canReceive={can('purchase')} management={management}
      busy={action.busy} initialHistoryPath={editor.historyPath} onRegister={beginCompletion} onActivity={setStageActivity} onSaved={saved} onBack={back} />{notices}
  </div>;

  if (editor?.kind === 'material_request') {
    const returning = editor.type === 'in', label = returning ? pt("production.returnMaterials") : editor.initial ? pt("production.issueMaterials") : pt("production.supplementMaterials");
    const submitRequest = event => {
      event.preventDefault();
      action.run(async () => {
        const items = editor.items.map(row => ({ product_id: row.product_id,
          quantity: parseExactQuantity(row.quantity) })).filter(row => exactCompare(row.quantity, 0) > 0);
        if (!items.length) throw new Error(pt("production.enterAQuantityForAtLeastOneMaterial", { v0: label }));
        await saved(await send(`/production-orders/${detail.id}/${editor.initial ? 'start' : 'material-requests'}`, { version: detail.version, type: editor.type, items, note: editor.note }, { warehouseId: data.warehouse_id }), pt("production.requestSubmittedAwaitingWarehouseConfirmation", { v0: label, v1: returning ? pt("production.receipt2") : pt("production.issue") }));
      });
    };
    return <div className="bom-page production-page">{heading(pt("production.request", { v0: label }), `${detail.number} · ${detail.product_name}`, pt("production.backToOrderDetails"))}
      <form onSubmit={submitRequest}><section className="panel bom-section"><h2>{label}{pt("production.material")}</h2>
        <p className="bom-hint">{returning ? pt("production.enterUnusedMaterialsToReturnStockIncreasesOnly") : editor.initial ? pt("production.initialPartialRequestHint") : pt("production.unrestrictedSupplementHint")}{pt("production.enter0ForMaterialsNotRequested")}</p>
        {!returning && !editor.initial && <ProductPicker data={listData} material disabled={action.busy} onSelect={product => {
          if (editor.items.some(item => item.product_id === product.id)) return;
          update({ items: [...editor.items, { ...product, product_id: product.id, planned_quantity: 0, available_quantity: 0, quantity: '0' }] });
        }} />}
        <div className="erp-table-wrap erp-table-mobile-stack">
          <table className="erp-table production-request-table" aria-label={`${label}${pt("production.material")}`}>
            <thead>
              <tr>
                <th scope="col">{pt("production.material2")}</th>
                <th scope="col" className="erp-col-num">{pt("production.plannedRequirement")}</th>
                <th scope="col" className="erp-col-num">{pt("production.issuedBalance")}</th>
                <th scope="col">{label}{pt("production.quantity")}）</th>
              </tr>
            </thead>
            <tbody>
              {(editor.initial ? detail.items : editor.items).map(item => <tr className="production-material" key={item.product_id}>
                <td className="erp-cell-main production-material-name">
                  <div className="erp-cell-stack"><strong>{item.name}</strong><small>{item.barcode}</small></div>
                </td>
                <td className="erp-col-num" data-label={pt("production.plannedRequirement")}><span>{count(item.total_planned_quantity ?? item.planned_quantity)} {item.unit}</span></td>
                <td className="erp-col-num" data-label={pt("production.issuedBalance")}><span>{amount(item, 'available_quantity')} {item.unit}</span></td>
                <td className="erp-cell-full" data-label={`${label}${pt("production.quantity")}${item.unit}）`}>
                  <div className="erp-inline-field">
                    <AntInput aria-label={pt("production.quantity2", { v0: item.name, v1: label })} inputMode="text" value={editor.items.find(row => row.product_id === item.product_id).quantity} disabled={action.busy}
                      onChange={event => update({ items: editor.items.map(row => row.product_id === item.product_id ? { ...row, quantity: event.target.value } : row) })} />
                  </div>
                </td>
              </tr>)}
            </tbody>
          </table>
        </div>
        <label className="bom-note">{pt("production.requestNote")}<AntInput.TextArea aria-label={pt("production.materialRequestNote")} maxLength={500} rows={2} value={editor.note} disabled={action.busy} onChange={event => update({ note: event.target.value })} /></label>
      </section>{notices}<div className="bom-editor-actions"><Button disabled={action.busy} onClick={back}>{pt("production.cancel")}</Button><Button type="submit" kind="primary" busy={action.busy}>{pt("production.submit")}{label}{pt("production.request2")}</Button></div></form>
    </div>;
  }

  if (editor) {
    const planning = ['new', 'edit'].includes(editor.kind), source = editor.kind === 'new' ? editor.plan : detail;
    const postProcessingRows = editor.kind === 'new' ? editor.postTable?.operations || [] : editor.kind === 'edit'
      ? (source?.operation_routes || []).filter(route => route.product_coefficient != null).map(route => ({
        route_id: route.id, node_id: route.operations[0].id, route_name: route.route_name, name: route.operations[0].name,
        price_table_id: route.graph.price_table_id, price_table_name: route.graph.price_table_name,
        product_coefficient: route.product_coefficient,
        ...(route.graph.post_processing_materials_per_unit ? { usage_basis: 'material', materials: route.graph.post_processing_materials_per_unit, materials_per_run: route.post_processing_materials } : { materials: route.post_processing_materials }),
      })) : [];
    const correcting = ['void', 'void_batch'].includes(editor.kind);
    let rows = source?.items || source?.rows.map(row => ({ ...row, base_quantity: row.quantity, base_quantity_fraction: row.quantity_fraction, planned_quantity: row.required, product: { stock: row.stock, unit: row.unit, active: 1 } })) || [];
    let quantityError = '';
    let plannedQuantity = editor.planned_quantity;
    if (planning && source) {
      rows = rows.filter(row => !row.is_post_processing_only);
      try {
        plannedQuantity = unchangedPlanQuantity ? source.planned_quantity : parseQuantity(editor.planned_quantity, true);
        if (editor.kind === 'edit' && !unchangedPlanQuantity) plannedQuantity = materialQuantity(plannedQuantity, source);
        if (!unchangedPlanQuantity) {
          const standards = source.snapshot_format === 2 || source.multi_level ? new Map(calculateBomNodes(source.nodes, plannedQuantity, source.quantity_decimals ?? 4).rows.map(row => [row.product_id, row.required])) : null;
          rows = rows.map(row => ({ ...row, planned_quantity: productionItemQuantity(row, plannedQuantity, source, standards) }));
        }
      } catch (error) { quantityError = error.message; }
    }
    if (editor.kind === 'complete') rows = rows.filter(row => !row.is_post_processing_only).map(row => ({ ...row, ...editor.items.find(item => item.product_id === row.product_id) }));
    const scrapRows = (source?.scraps || []).map(row => {
      let planned_quantity = row.planned_quantity, expected_quantity = null;
      try {
        if (planning && !unchangedPlanQuantity && !quantityError) planned_quantity = scrapExpectedQuantity(row, plannedQuantity, source.base_quantity,
          rows.map(item => ({ product_id: item.product_id, quantity: item.planned_quantity })), source.quantity_decimals);
        if (editor.kind === 'complete') expected_quantity = scrapExpectedQuantity(row, parseExactQuantity(editor.completed_quantity, true), source.base_quantity,
          editor.items.map(item => ({ product_id: item.product_id, quantity: parseExactQuantity(item.quantity) })));
      } catch { planned_quantity = null; }
      const actual = editor.scraps?.find(item => item.product_id === row.product_id);
      return { ...row, planned_quantity, expected_quantity, actual: actual?.quantity, disposition: actual?.disposition };
    });
    const name = editor.kind === 'new' ? source?.product.name : detail.product_name, unit = editor.kind === 'new' ? source?.product.unit : detail.unit;
    const customerList = assignmentOptions.result?.customers || [];
    const customerOptions = [
      ...(editor.customer_id != null ? [{ value: '', label: pt("production.clearCustomer"), customer_name: '' }] : []),
      ...customerList.filter(c => c.active || c.id === editor.customer_id).map(c => ({
        value: c.id,
        label: `${c.name}${c.active ? '' : pt("production.customerDeactivatedSuffix")}`,
        searchText: [c.name, c.person, c.phone].filter(Boolean).join(' '),
        customer_name: c.name,
        disabled: !c.active,
      })),
    ];
    const rootCustomerPart = !source ? '' : editor.kind === 'new'
      ? resolveCustomerPartNumber(source.product.customer_part_numbers, editor.customer_id)
      : planning && editor.customer_id !== detail.customer_id
        ? resolveCustomerPartNumber(detail.product_customer_part_numbers, editor.customer_id)
        : (detail.customer_part_number || '');
    const structureNodes = !source?.nodes ? source?.nodes : planning
      ? source.nodes.map(node => ({
          ...node,
          customer_part_number: editor.kind === 'new'
            ? resolveCustomerPartNumber(node.customer_part_numbers, editor.customer_id)
            : editor.customer_id !== detail.customer_id
              ? resolveCustomerPartNumber(node.current_customer_part_numbers, editor.customer_id)
              : (node.customer_part_number || ''),
        }))
      : source.nodes;
    return <div className="bom-page production-page">{acceptance.dialog}
      {heading({ new: pt("production.newProductionOrder"), edit: pt("production.editProductionOrder"), complete: pt("production.productionRegistration"), void: pt("production.voidProductionOrder"), void_batch: pt("production.voidCompletionBatch") }[editor.kind], editor.kind === 'new' ? pt("production.selectARecipeAndPlannedOutputThenSave") : `${detail.number} · ${detail.product_name}`, detail ? pt("production.backToOrderDetails") : pt("production.backToProductionOrders"))}
      <AntForm noValidate layout="vertical" scrollToFirstError={{ focus: true }} onSubmitCapture={event => { submitter.current = event.nativeEvent.submitter?.value; }} onFinish={submit}>
        {planning && <section className="panel bom-section production-order-header-section" aria-label={pt("production.salesOrderInfo")}>
          <h2>{pt("production.salesOrderInfo")}</h2>
          <div className="bom-form-grid production-order-meta-grid">
            <label>{pt("production.orderNumber")}<AntInput aria-label={pt("production.orderNumber")} maxLength={100} placeholder={pt("production.orderNumberPlaceholder")} value={editor.order_number ?? ''} disabled={action.busy} onChange={e => update({ order_number: e.target.value })} /></label>
            <Dropdown label={pt("production.customerShortName")} searchable placeholder={pt("production.selectCustomer")} loading={assignmentOptions.loading} disabled={action.busy}
              value={editor.customer_id ?? ''} displayValue={editor.customer_id ? editor.customer_name : undefined}
              options={customerOptions}
              onSelect={option => update({ customer_id: option.value ? Number(option.value) : null, customer_name: option.customer_name || '' })} />
            <label>{pt("production.deliveryDate")}<AntInput type="date" aria-label={pt("production.deliveryDate")} value={editor.delivery_date ?? ''} disabled={action.busy} onChange={e => update({ delivery_date: e.target.value })} /></label>
          </div>
        </section>}
        {editor.kind === 'new' && <BomPicker data={listData} disabled={action.busy} onSelect={bom => action.run(() => chooseBom(bom))} />}
        {source && <section className="panel bom-section">
          <h2>{name}</h2><small>{editor.kind === 'new' ? source.product.barcode : detail.barcode} · {editor.kind === 'new' ? source.name : detail.bom_name} #{source.bom_id}</small>
          {(rootCustomerPart || planning && editor.customer_id != null) && <p className="production-customer-part-line"><span className={`production-customer-part${rootCustomerPart ? '' : ' is-unset'}`}>{pt("production.customerPartNumber")}：{rootCustomerPart || pt("production.customerPartNotConfigured")}</span></p>}
          <Disclosure className="production-disclosure" label={pt("production.calculationDetails")}><p className="bom-hint">{source.snapshot_format === 2 || source.multi_level ? pt("production.rootRecipeLossCalculation") : pt("production.standardLossCalculation")}：{bomLossMethodLabels[source.loss_method]}{pt("production.standardInput")}{bomLossMethodFormulas[source.loss_method]}。</p></Disclosure>
          {planning ? <>
            <div className="bom-form-grid production-fields"><label>{pt("production.plannedOutput")}{unit}）<FormField value={editor.planned_quantity} required label={pt("production.plannedOutput2")}><AntInput aria-label={pt("production.plannedOutput2")} inputMode="text"  value={editor.planned_quantity} disabled={action.busy} onChange={e => update({ planned_quantity: e.target.value })} /></FormField></label>
              <label>{pt("production.productionNote")}<AntInput.TextArea aria-label={pt("production.productionNote")} rows={2} maxLength={500} value={editor.note} disabled={action.busy} onChange={e => update({ note: e.target.value })} /></label></div>
            <p className="bom-hint">{pt("production.netUsageStandardLossRateAndMethodAre")}{editor.kind === 'new' || source.material_workflow ? pt("production.startingProductionRequestsMaterialsStockIsDeductedAfter") : pt("production.thisHistoricalOrderVerifiesActualUsageAndDeducts")}</p>
          </> : editor.kind === 'complete' ? <>
            <p className="bom-hint">{pt("production.plannedOutput2")} {count(detail.planned_quantity)} {unit}{pt("production.acceptedToDate")} {amount(detail, 'completed_quantity')} {unit}{pt("production.enterThisBatchOnlyActualUsageDefaultsFrom")}</p>
            <label className="production-output">{pt("production.acceptedProductQuantity")}{unit}）<FormField value={editor.completed_quantity} required label={pt("production.acceptedProductQuantity2")}><AntInput aria-label={pt("production.acceptedProductQuantity2")} inputMode="text"  disabled={action.busy} value={editor.completed_quantity}  onChange={e => update({ completed_quantity: e.target.value })} /></FormField></label>
            {editor.operation_node_id && <OperationWorkerSelect order={detail} warehouseId={data.warehouse_id} value={editor.worker_id} onChange={worker_id => setEditor(previous => ({ ...previous, worker_id }))} disabled={action.busy} />}
            <p className="bom-hint">{pt("production.registerAcceptedOutputToCreateAPendingReceipt")}</p>
            {detail.material_workflow === 1 && <p className="bom-hint">{pt("production.usageIsRecordedAgainstIssuedMaterialsWithoutDeducting")}</p>}
            <Button type="button" disabled={action.busy} onClick={() => action.run(async () => {
              const defaults = batchDefaults(parseExactQuantity(editor.completed_quantity, true));
              update({ items: defaults.items.map(item => ({ ...item, variance_reason: editor.items.find(row => row.product_id === item.product_id).variance_reason })) });
            })}>{pt("production.fillUsageFromThisBatchSOutput")}</Button>
            <label className="bom-note">{pt("production.batchNote")}<AntInput.TextArea aria-label={pt("production.batchNote")} rows={2} maxLength={500} disabled={action.busy} value={editor.note} onChange={e => update({ note: e.target.value })} /></label>
            <p className="bom-hint">{management ? pt("production.registerAndContinueKeepsTheOrderOpenRegister") : pt("production.productionContinuesAfterThisRegistrationAProductionManager")}</p>
          </> : <>
            <p className="bom-warning">{editor.kind === 'void_batch' ? pt("production.onlyBatchIsReversedOtherBatchesRetainTheir", { v0: detail.batches.find(batch => batch.id === editor.batchId).batch_number, v1: detail.material_workflow ? pt("production.materialsReturnToThisOrderSIssuedBalance") : '' }) : detail.material_workflow ? pt("production.beforeVoidingVoidEveryRegisteredBatchCancelPending") : detail.completed_at ? pt("production.pendingReceiptsWillBeVoidedReceivedProductsAnd") : pt("production.thisOrderHasNoValidCompletedStockProduction")}</p>
            <label>{pt("production.voidReason")}<FormField value={editor.reason} required maxLength={500} label={pt("production.voidReason")}><AntInput.TextArea aria-label={pt("production.voidReason")}  rows={3} maxLength={500} value={editor.reason} disabled={action.busy} onChange={e => update({ reason: e.target.value })} /></FormField></label>
          </>}
        </section>}
        {editor.kind === 'new' && source && <ProductionSupply supplies={source.supplies || []} choices={editor.supply_choices || []} customerId={editor.customer_id} onChange={supply_choices => update({ supply_choices })} onCalculate={recalculateSupply} stale={supplyStale} disabled={action.busy} />}
        {editor.kind === 'new' && source && <PostProcessingPlan rows={postProcessingRows} unit={unit}
          plannedQuantity={editor.planned_quantity} readOnly hint="production.postProcessingTableSnapshot">
          {source.legacy_post_processing && !editor.postTable && <p className="bom-hint">{pt('production.legacyPostProcessingNotInherited')}</p>}
          <div className="bom-actions">
            <strong>{editor.postTable?.name ?? pt('production.noPostProcessingTableSelected')}</strong>
            <Button type="button" disabled={action.busy} onClick={() => setPostTablePicker(true)}>{pt('production.choosePostProcessingTable')}</Button>
            {editor.postTable && <Button type="button" disabled={action.busy} onClick={() => update({ postTable: null })}>{pt('production.clearPostProcessingTable')}</Button>}
          </div>
          {postTablePicker && <PostProcessingTablePicker data={listData} onSelect={postTable => update({ postTable })} onClose={() => setPostTablePicker(false)} />}
        </PostProcessingPlan>}
        {editor.kind === 'edit' && postProcessingRows.length > 0 && <PostProcessingPlan
          rows={postProcessingRows} unit={unit} plannedQuantity={plannedQuantity} readOnly hint="production.postProcessingSavedSnapshot" />}
        {source && !correcting && <section className="panel bom-section"><div className="bom-section-heading"><h2>{editor.kind === 'complete' ? pt("production.verifyActualUsage") : pt("production.plannedMaterials")}</h2><span className="bom-hint">{planning && `${pt('production.bomPlannedRequirement')} · `}{pt("production.total")} {rows.length} {pt("production.materials2")}</span></div>
          {quantityError && <p className="form-error" role="alert">{productionMessage(quantityError)}</p>}
          {editor.kind === 'complete' && <p className="bom-hint">{pt("production.standardUsageIsCalculatedFromThisOrderS")}</p>}
          {(source.multi_level || source.snapshot_format === 2) && <Disclosure className="production-disclosure" label={pt("production.recipeStructure")}>
            <p className="bom-hint">{pt(editor.kind === 'new' ? "production.supplySnapshotHint" : "production.expandedByGrossRequirementsWithoutDeductingIntermediateStock")}</p>
            <BomStructure nodes={structureNodes} rootCustomerPart={rootCustomerPart} quantity={planning ? plannedQuantity : editor.completed_quantity || source.planned_quantity} isSnapshot={source.snapshot_format === 2} />
          </Disclosure>}
          <Materials rows={rows} issued={!!source.material_workflow && editor.kind === 'complete'} nodes={source.snapshot_format === 2 || source.multi_level ? source.nodes : undefined} completedQuantity={editor.completed_quantity} baseQuantity={source.base_quantity} lossMethod={source.loss_method}
            onReason={(id, variance_reason) => update({ items: editor.items.map(item => item.product_id === id ? { ...item, variance_reason } : item) })} complete={editor.kind === 'complete'} disabled={action.busy}
            onQuantity={(id, quantity) => update({ items: editor.items.map(item => item.product_id === id ? { ...item, quantity } : item) })} />
          {planning && <PostProcessingPlannedMaterials rows={postProcessingRows} plannedQuantity={plannedQuantity} />}
          <p className="bom-hint">{pt("production.quantitiesReadAt")} {time(source.captured_at)}{pt("production.revalidatedOnSubmission")}{source.material_workflow && editor.kind === 'complete' ? pt("production.availableIssuedBalance") : pt("production.stock")}。</p>
        </section>}
        {source && !correcting && scrapRows.length > 0 && <section className="panel bom-section"><ScrapOutputs rows={scrapRows} materials={rows} complete={editor.kind === 'complete'} disabled={action.busy}
          onChange={(id, patch) => update({ scraps: editor.scraps.map(row => row.product_id === id ? { ...row, ...patch } : row) })} />
          {scrapRows.length > 0 && editor.kind === 'complete' && <p className="bom-hint">{pt("production.changingOutputOrUsageRecalculatesEstimatesEnteredActual")}</p>}
          {!scrapRows.length && <p className="bom-hint">{pt("production.noScrapOutputConfiguredForThisOrder")}</p>}
        </section>}
        {notices}
        {management && editor.kind === 'complete' && <PostProcessingFinishNotice state={finishState} />}
        {editor.kind === 'complete' && detail.output_completion_confirmed && <p className="bom-hint">{pt('production.outputRegistrationLocked')}</p>}
        <div className="bom-editor-actions"><Button type="button" disabled={action.busy} onClick={back}>{pt("production.cancel")}</Button>
          {detail && <Button type="button" disabled={action.busy} onClick={() => { if (!dirty || window.confirm(pt("production.reloadingWillDiscardCurrentEntriesContinue"))) open(detail.id); }}>{pt("production.reloadProductionOrder")}</Button>}
          {editor.kind === 'new' && <Button type="submit" value="continue_order" disabled={action.busy || !source || !!quantityError}>{pt("production.saveAndContinueSameOrder")}</Button>}
          {management && editor.kind === 'complete' && <Button type="submit" value="finish" disabled={action.busy || finishState.blocked || detail.output_completion_confirmed}>{pt("production.registerBatchAndEndProduction")}</Button>}
          <Button type="submit" kind="primary" icon={planning ? Save : editor.kind === 'complete' ? Check : XCircle} busy={action.busy} disabled={!source || !!quantityError || editor.kind === 'complete' && detail.output_completion_confirmed}>
            {planning ? pt("production.saveProductionDraft") : editor.kind === 'complete' ? pt("production.registerBatchAndContinue") : pt("production.confirmVoid")}</Button>
        </div>
      </AntForm>
    </div>;
  }

  const receiptHint = pendingReceiptHint(detail);
  if (detail) return <div className="bom-page production-page production-detail-page">
    {heading(pt("production.productionOrderDetails"), detail.number)}{notices}
    <div className="production-detail-header">
      <div className="production-detail-identity">
        <div className="production-detail-title"><h2>{detail.product_name}</h2>{statusBadge(detail.status)}</div>
        {detail.specification && <small>{detail.specification}</small>}
        {detail.customer_part_number && <p className="production-customer-part-line"><span className="production-customer-part">{pt("production.customerPartNumber")}：{detail.customer_part_number}</span></p>}
      </div>
      <div className="bom-actions production-primary-actions">
        {management && detail.material_workflow === 1 && detail.status === 'draft' && <Button kind="primary" disabled={action.busy} onClick={startProduction}>{pt("production.startProduction")}</Button>}
        {management && canEditProductionPlan(detail) && <Button disabled={action.busy} onClick={() => begin({ kind: 'edit', order_number: detail.order_number || '', customer_id: detail.customer_id ?? null, customer_name: detail.customer_name || '', delivery_date: detail.delivery_date || '', planned_quantity: String(detail.planned_quantity), note: detail.note })}>{pt('production.editProductionOrder')}</Button>}
        {(detail.status === 'in_progress' || !detail.material_workflow && detail.status === 'draft') && <Button kind="primary" icon={Check} disabled={action.busy} onClick={() => beginCompletion()}>{pt("production.register")}</Button>}
        {detail.status === 'awaiting_materials' && <Button kind="primary" onClick={() => setDetailTab('materials')}>{pt('production.viewMaterialRequest')}</Button>}
        {detail.status === 'completed' && detail.pending_receipt_quantity > 0 && <Button kind="primary" onClick={() => setDetailTab('records')}>{pt('production.viewPendingReceipts')}</Button>}
        <Button disabled={action.busy} onClick={() => setMoreOpen(true)}>{pt('production.moreActions')}</Button>
      </div>
    </div>
    {moreOpen && <Modal title={pt('production.moreActions')} className="production-more-modal" onClose={() => { if (!action.busy) setMoreOpen(false); }}>
      <div className="form-body production-more-actions">
        <div className="production-more-controls">
          {management && detail.status === 'in_progress' && <>
            <Button disabled={action.busy || !canOpenFinish} onClick={finishOrder}>{pt("production.endProduction")}</Button>
            <PostProcessingFinishNotice state={finishState} />
            {!canOpenFinish && <p className="bom-hint">{pt('production.finishRequirements')}</p>}
          </>}
          {management && canConfirmOutput && <Button disabled={action.busy} onClick={() => changeOutputCompletion(!detail.output_completion_confirmed)}>
            {pt(detail.output_completion_confirmed ? 'production.revokeOutputCompletion' : 'production.confirmOutputCompletion')}
          </Button>}
          <Button disabled={action.busy} onClick={() => open(detail.id)}>{pt("production.refreshOrderAndStock")}</Button>
          {management && !!(detail.order_number || detail.customer_id || detail.delivery_date) && <Button disabled={action.busy} onClick={() => begin({ kind: 'new', order_number: detail.order_number || '', customer_id: detail.customer_id ?? null, customer_name: detail.customer_name || '', delivery_date: detail.delivery_date || '', note: '', planned_quantity: '1', plan: null })}>{pt("production.newOrderWithSameInfo")}</Button>}
          {can('bom') && detail.status !== 'void' && !!detail.operation_routes?.length && (
            <Button disabled={action.busy} onClick={() => { setMoreOpen(false); setSyncPriceConfirm(true); }}>
              {pt('production.syncOperationPrices')}
            </Button>
          )}
          <div className="production-detail-export"><Select aria-label={pt("production.outputLanguage")} value={outputLanguage || locale} onChange={setOutputLanguage}><option value="zh-CN">简体中文</option><option value="en">English</option><option value="vi">Tiếng Việt</option></Select><Button disabled={action.busy} onClick={() => action.run(() => downloadProductionPdf(detail, data.warehouse_id, outputLanguage || locale))}>{pt("production.exportPdf")}</Button></div>
          {management && detail.status !== 'void' && can('corrections') && <Button kind="danger" icon={XCircle} disabled={action.busy || !detail.material_workflow && detail.received_quantity > 0 && !can('purchase')} onClick={() => begin({ kind: 'void', reason: '' })}>{pt("production.voidProductionOrder")}</Button>}
          {management && detail.status === 'void' && can('corrections') && <Button kind="danger" icon={Trash2} disabled={action.busy} onClick={() => remove(detail)}>{pt("production.deleteProductionOrder")}</Button>}
        </div>
        <div className="production-more-qr">
          <ProductionRegistrationQr order={detail} data={data} />
          <p className="bom-hint">{pt("production.thePdfQrCodeUsesThisAddressThe")} {location.origin}{pt("production.andSignInWithAnAuthorizedAccountTo")}</p>
        </div>
      </div>
    </Modal>}
    {syncPriceConfirm && can('bom') && <Modal title={pt('production.syncOperationPrices')} subtitle={detail.number} onClose={() => { if (!action.busy) setSyncPriceConfirm(false); }}>
      <div className="form-body">
        <div className="production-warning-box" role="alert">
          <strong>{pt('production.syncOperationPricesWarningTitle')}</strong>
          <p>{pt('production.syncOperationPricesWarning')}</p>
        </div>
        <p className="bom-hint">{pt('production.syncOperationPricesHint')}</p>
        {action.error && <p className="form-error" role="alert">{action.error}</p>}
        <div className="bom-actions">
          <Button disabled={action.busy} onClick={() => setSyncPriceConfirm(false)}>{pt('production.cancel')}</Button>
          <Button kind="primary" busy={action.busy} onClick={() => action.run(async () => {
            const updated = await send(`/production-orders/${detail.id}/sync-operation-prices`, { version: detail.version }, { warehouseId: data.warehouse_id });
            setSyncPriceConfirm(false);
            await saved(updated, pt('production.syncOperationPricesSuccess'));
          })}>{pt('production.confirmSyncPrices')}</Button>
        </div>
      </div>
    </Modal>}
    {(detail.order_number || detail.customer_name || detail.delivery_date || detail.customer_part_number) && <section className="production-order-meta" aria-label={pt("production.salesOrderInfo")}>
      <div><small>{pt("production.orderNumber")}</small><strong>{detail.order_number || '—'}</strong></div>
      <div><small>{pt("production.customerShortName")}</small><strong>{detail.customer_name || '—'}</strong></div>
      <div><small>{pt("production.deliveryDate")}</small><strong className="production-tabular">{detail.delivery_date || '—'}</strong></div>
      <div><small>{pt("production.customerPartNumber")}</small><strong>{detail.customer_part_number || '—'}</strong></div>
    </section>}
    <section className="panel production-status-panel" aria-label={pt("production.productionReceiptProgress")}>
      <div className="production-summary">
        <div className="production-metric-main"><small>{pt("production.cumulativeOutput")}</small><strong>{amount(detail, 'completed_quantity')} <small>/ {count(detail.planned_quantity)} {detail.unit}</small></strong>{detail.status === 'completed' && <p>{pt('production.settledOutput')}: {amount(detail, 'settled_completed_quantity')} {detail.unit}</p>}</div>
        <div><small>{pt("production.pendingReceipt")}</small><strong>{amount(detail, 'pending_receipt_quantity')} {detail.unit}</strong></div>
        <div><small>{pt("production.received")}</small><strong>{amount(detail, 'received_quantity')} {detail.unit}</strong></div>
      </div>
      <progress className="production-progress-bar" aria-label={pt('production.outputProgress')} max={Number(detail.planned_quantity) || 1} value={Math.min(Number(detail.planned_quantity), Number(detail.completed_quantity || 0))} />
      <div className="production-progress-caption"><span>{pt('production.plannedOutput2')} {count(detail.planned_quantity)} {detail.unit}</span><span>{pt('production.remainingPlan')} {count(exactMax(0, exactSubtract(detail.planned_quantity, exactQuantity(detail, 'completed_quantity'))))} {detail.unit}</span></div>
      {detail.pending_registration_count>0&&<p className="bom-hint">{pt('production.registration.pendingCount',{count:detail.pending_registration_count})}</p>}
      {detail.output_completion_confirmed && <p className="bom-hint">{pt('production.outputRegistrationLocked')}</p>}
    </section>
    {!registrationDrawer && <ProductionAcceptanceRegistrations order={detail} data={listData} onSaved={saved}/>}
    {finishPipelineOpen && detail?.status === 'in_progress' && <ProductionFinishPipeline key={`finish-pipeline:${detail.id}`} order={detail} data={listData}
      onClose={() => setFinishPipelineOpen(false)}
      onUpdated={async updated => { setDetail(updated); setRevision(n => n + 1); await onChanged?.(); }}
      onFinished={async (finished, text) => { setFinishPipelineOpen(false); await saved(finished, text); }}
      onOpenRegistration={targetId => { setFinishPipelineOpen(false); beginCompletion(targetId); }}
      onOpenSupplement={() => { setFinishPipelineOpen(false); requestMaterials('out'); }} />}
    <ProductionDetailTabs key={detail.id} active={detailTab} onChange={setDetailTab} items={[
      { key: 'overview', label: pt('production.overviewTab'), children: <>
    <section className="panel bom-section production-next-steps" aria-label={pt('production.nextSteps')}>
      <h2>{pt('production.nextSteps')}</h2>
      <p className="production-state-hint">{pt(`production.next_${detail.status}`)}</p>
      {detail.status !== 'void' && detail.material_documents?.some(doc => doc.status === 'pending') && <div className="production-task"><span>{pt('production.materialRequestPending')}</span><Button onClick={() => setDetailTab('materials')}>{pt('production.viewMaterialRequest')}</Button></div>}
      {receiptHint && <div className="production-task"><span>{receiptHint}</span><Button onClick={() => setDetailTab('records')}>{pt('production.viewPendingReceipts')}</Button></div>}
      {detail.status === 'completed' && detail.material_workflow === 1 && detail.items.some(item => item.available_quantity > 0) && <div className="production-task"><span>{pt('production.unusedMaterialsRemainVerifyAndRequestAReturn')}</span><Button onClick={() => setDetailTab('materials')}>{pt('production.materialsTab')}</Button></div>}
      {management && detail.status === 'in_progress' && (finishState.blocked || canOpenFinish) && <>
        <div className="production-task"><span>{pt('production.finishWhenReady')}</span><Button disabled={action.busy || !canOpenFinish} onClick={finishOrder}>{pt('production.endProduction')}</Button></div>
        <PostProcessingFinishNotice state={finishState} />
      </>}
    </section>
    <section className="panel bom-section">
      <div className="production-assignment-panel">
        <div className="production-assignment-current">
          <p className="bom-hint">{pt("production.productionGroup")}{productionAssignments(detail).assigned_groups.map(group => group.name).join("、") || pt("production.ungrouped")}</p>
          {!!productionAssignments(detail).assigned_users.length && <p className="bom-hint">{pt('production.assignedUsers')}{productionAssignments(detail).assigned_users.map(user => user.name).join('、')}</p>}
        </div>
        {management && ['draft', 'awaiting_materials', 'in_progress'].includes(detail.status) && <ProductionAssignments key={`${detail.id}:${detail.version}`} order={detail} busy={action.busy}
          onSave={targets => action.run(async () => { await saved(await send(`/production-orders/${detail.id}/assign`, { ...targets, version: detail.version }, { warehouseId: data.warehouse_id }), pt('production.assignmentsUpdated')); })} />}
      </div>
      {detail.note && <p className="production-note">{detail.note}</p>}
      <Disclosure className="production-disclosure" label={pt('production.orderInformation')}>
      <p className="bom-hint">{detail.barcode}</p>
      {management && can('finance') && detail.completed_at && <p>{pt(hasPostMaterialUsage ? 'production.finishedOutputMaterialCost' : 'production.totalMaterialCost')} {money(detail.total_cost_cents)}</p>}
      {management && can('finance') && hasPostMaterialUsage && detail.post_processing_material_cost_cents != null && <>
        <p>{pt('production.postProcessingMaterialCost')} {money(detail.post_processing_material_cost_cents)}</p>
        <p>{pt('production.totalConsumedMaterialCost')} {money(detail.total_consumed_cost_cents)}</p>
      </>}
      <p className="bom-hint">{pt("production.recipe")}{detail.bom_name} #{detail.bom_id} {pt("production.baseOutput2")} {count(detail.base_quantity)} {detail.unit} {pt("production.recipeRetainedFromOrderCreation")}</p>
      <p className="bom-hint">{detail.snapshot_format === 2 ? pt("production.rootRecipeLossCalculation") : pt("production.standardLossCalculation")}：{bomLossMethodLabels[detail.loss_method]}{pt("production.standardInput")}{bomLossMethodFormulas[detail.loss_method]}。</p>
      <div className="production-audit"><p>{pt("production.created")}{detail.created_by_name} · {time(detail.created_at)}</p><p>{pt("production.updated")}{detail.updated_by_name} · {time(detail.updated_at)}</p>
        {detail.completed_at && <p>{pt("production.lastCompletion")}{detail.completed_by_name} · {time(detail.completed_at)}</p>}
        {detail.voided_at && <><p>{pt("production.voided")}{detail.voided_by_name} · {time(detail.voided_at)}</p><p>{pt("production.voidReason2")}{detail.void_reason}</p></>}
      </div>

      {management && detail.status !== 'void' && can('corrections') && !detail.material_workflow && detail.received_quantity > 0 && !can('purchase') && <p className="bom-hint">{pt("production.thisHistoricalOrderContainsReceivedProductsVoidingThe")}</p>}
      </Disclosure>
    </section>
      </> },
      { key: 'progress', label: pt('production.progressTab'), children: <>
    <ProductionProgress order={detail} busy={action.busy} onRegister={beginCompletion}
      onHistory={path => detail.stage_workflow ? begin({ kind: 'stages', historyPath: path }) : setDetailTab('records')}
      onOperations={path => begin({ kind: 'operations', path })} />
    {!!detail.stage_workflow && management && <ProductionStageReceipts key={detail.id} order={detail} data={listData} busy={action.busy} onSaved={saved} onApprove={onNavigate ? () => onNavigate('purchases', { approval: 'receipts', q: detail.number }) : undefined} />}
    {!!detail.stage_workflow && <Disclosure className="production-disclosure panel bom-section" open={processDiagramOpen} onOpenChange={setProcessDiagramOpen} label={pt('production.processDiagram')}>{processDiagramOpen && <ProductionProcessOverview key={`overview:${detail.id}`} order={detail} disabled={action.busy} onOpen={path => begin({ kind: 'operations', path })} />}</Disclosure>}
    {!detail.stage_workflow && detail.operation_routes?.some(route => route.path === '') && <Disclosure className="production-disclosure panel bom-section" label={pt('production.processDiagram')}><ProcessFlowStrip graph={detail.operation_routes.find(route => route.path === '').graph} operations={productionFlowView(detail).operation_routes.find(route => route.path === '').operations} /></Disclosure>}
    {!detail.stage_workflow && detail.snapshot_format === 2 && <section className="panel bom-section">
      <p className="bom-hint">{pt("production.thisOrderUsesWholeOrderRegistrationWithNo")}</p>
      {management && detail.material_workflow && detail.status === 'draft' && !detail.batches.length && !detail.material_documents.length && !detail.receipt_documents.length && <Button disabled={action.busy} onClick={() => action.run(async () => {
        if (!window.confirm(pt("production.enableLevelRegistrationUsingTheSavedRecipeRegister"))) return;
        await saved(await send(`/production-orders/${detail.id}/stages/enable`, { version: detail.version }, { warehouseId: data.warehouse_id }), pt("production.levelRegistrationEnabled"));
      })}>{pt("production.enableLevelRegistration")}</Button>}
    </section>}
      </> },
      ...(can('bom') ? [{ key: 'prices', label: pt('production.operationPricesTab'), children: <ProductionOperationPrices order={detail} warehouseId={data.warehouse_id} busy={action.busy} onRefresh={() => setSyncPriceConfirm(true)} /> }] : []),
      { key: 'materials', label: pt('production.materialsTab'), children: <>
    {detail.material_workflow === 1 && <section className="panel bom-section" aria-label={pt("production.productionMaterialIssuesAndReturns")}><h2>{pt("production.materialLedger")}</h2>
      {detail.status === 'awaiting_materials' && <p className="bom-warning">{pt("production.collectMaterialsFromTheWarehouseAfterIssueConfirmation")}</p>}
      {detail.status === 'completed' && detail.items.some(item => item.available_quantity > 0) && <p className="bom-warning">{pt("production.unusedMaterialsRemainVerifyAndRequestAReturn")}</p>}
      {detail.items.some(item => item.pending_issue_quantity > 0) && detail.status === 'in_progress' && <p className="bom-warning">{pt("production.partialIssueProductionHint")}</p>}
      <p className="bom-hint">{pt("production.issuedBalanceConfirmedIssuesValidRegisteredUsageConfirmed")}</p>
      <div className="bom-actions">
        {management && detail.status === 'in_progress' && <Button disabled={action.busy || detail.material_documents?.some(doc => doc.status === 'pending')} onClick={() => requestMaterials('out')}>{pt("production.requestSupplement")}</Button>}
        {management && ['in_progress', 'completed'].includes(detail.status) && <Button disabled={action.busy || detail.material_documents?.some(doc => doc.status === 'pending') || !detail.items.some(item => item.available_quantity > 0)} onClick={() => requestMaterials('in')}>{pt("production.requestReturn")}</Button>}
        {onNavigate && can('stock_approve') && <Button disabled={action.busy} onClick={() => onNavigate('sales', { approval: 'issues', q: detail.number })}>{pt("production.goToIssues")}</Button>}
        {onNavigate && can('stock_approve') && <Button disabled={action.busy} onClick={() => onNavigate('purchases', { approval: 'returns', q: detail.number })}>{pt("production.goToReceipts")}</Button>}
      </div>
      {detail.material_documents?.some(doc => doc.status === 'pending') && <p className="bom-hint">{pt("production.aMaterialRequestIsPendingHaveTheWarehouse")}</p>}
      <ProductionMaterialLedger key={detail.id} order={detail} costs={management && can('finance')} busy={action.busy} />
      {!detail.completed_at && <p className="bom-hint">{pt("production.stockReadAt2")} {time(detail.captured_at)}。{pt("production.draftsAndPendingIssueRequestsDoNotReserve")}</p>}
      {detail.status === 'void' && detail.completed_at && <p className="bom-hint">{pt("production.originalCompletionRecordsRetainedAboveThisOrderIs")}</p>}
      {!!detail.material_documents?.length && <div className="production-ledger-documents"><h3>{pt('production.materialDocumentHistory')}</h3>
        <MaterialDocumentList documents={detail.material_documents} busy={action.busy} onCancel={management && detail.status !== 'void' ? cancelMaterialRequest : undefined} />
      </div>}
    </section>}
    {!!detail.stage_workflow && management && can('finance') && <section className="panel bom-section"><h2>{pt("production.materialCostsByLevel")}</h2>
      <div className="material-balance"><div><small>{pt("production.rawMaterialCostInvestedInAllLevels")}</small><span>{money(detail.direct_material_cost_cents)}</span></div><div><small>{pt("production.remainingSemiFinishedCostInOrder")}</small><span>{money(detail.work_in_progress_cost_cents)}</span></div><div><small>{pt("production.stageReceiptCost")}</small><span>{money(detail.stage_receipt_cost_cents)}</span></div></div>
      <p className="bom-hint">{pt("production.productCostIncludesOnlyInputsTransferredIntoRoot")}</p>
    </section>}
    {!detail.material_workflow && <section className="panel bom-section"><h2>{detail.completed_at ? pt("production.usageRecords") : pt("production.plannedMaterials")}</h2>
      {!!detail.stage_workflow && <p className="bom-hint">{pt("production.actualUsageHereIsGroupedByFinalProduct")}</p>}
      {detail.completed_at && <p className="bom-hint">{pt("production.standardUsageUsesTheSavedNetUsageLoss")}</p>}
      <Materials rows={detail.items} showNetPlan issued={!!detail.material_workflow && ['in_progress', 'completed'].includes(detail.status)} showActual={!!detail.completed_at} costs={management && can('finance')} />
      {detail.status === 'void' && detail.completed_at && <p className="bom-hint">{pt("production.originalCompletionRecordsRetainedAboveThisOrderIs")}</p>}
      {!detail.completed_at && <p className="bom-hint">{pt("production.stockReadAt2")} {time(detail.captured_at)}。{detail.material_workflow ? pt("production.draftsAndPendingIssueRequestsDoNotReserve") : pt("production.thisHistoricalOrderVerifiesActualUsageAndDeducts")}</p>}
    </section>}
      </> },
      { key: 'records', label: pt('production.recordsTab'), children: <>
    <ProductionBatches key={detail.id} order={detail} costs={management && can('finance')} canVoid={management && can('corrections') && !detail.stage_workflow} canReceive={can('purchase')} disabled={action.busy}
      onVoid={batch => begin({ kind: 'void_batch', batchId: batch.id, reason: '' })} />
    {!!detail.receipt_documents?.length && <section className="panel bom-section" aria-label={pt("production.productionProductReceipts")}><h2>{pt("production.productionProductReceipts")}</h2>
      <p className="bom-hint">{pt("production.approveEachBatchSeparatelyPendingReceiptsDoNot")}</p>
      {onNavigate && can('stock_approve') && <Button className="production-receipt-action" disabled={action.busy} onClick={() => onNavigate('purchases', { approval: 'receipts', q: detail.number })}>{pt("production.goToReceiptApproval")}</Button>}
      <ProductionReceiptList documents={detail.receipt_documents} busy={action.busy} />
    </section>}
    {(detail.scraps || []).length > 0 && <section className="panel bom-section"><ScrapOutputs rows={detail.scraps} materials={detail.items} completed={!!detail.completed_at} receiptStatus={detail.status === 'void' ? 'void' : undefined} />
      {detail.completed_at && detail.status !== 'void' && <p className="bom-hint">{pt("production.registeredReceiptsIncludePendingAndReceivedScrapCheck")}</p>}
      {detail.status === 'void' && detail.completed_at && <p className="bom-hint">{pt("production.orderVoidedScrapRecordsRemainReceivedQuantitiesHave")}</p>}
    </section>}
    {!detail.batches?.length && !detail.receipt_documents?.length && !(detail.scraps || []).length && <section className="panel bom-section"><p className="bom-hint">{pt('production.noCompletionRecords')}</p></section>}
      </> },
      { key: 'recipe', label: pt('production.recipeStructure'), children: <>
    {detail.snapshot_format === 2 && <section className="panel bom-section"><h2>{pt("production.recipeStructureSnapshot")}</h2>
      <BomStructure nodes={detail.nodes} rootCustomerPart={detail.customer_part_number} quantity={detail.planned_quantity} isSnapshot horizontal active={detailTab === 'recipe'} />
    </section>}
    {detail.snapshot_format !== 2 && <section className="panel bom-section"><p className="bom-hint">{pt('production.noRecipeSnapshot')}</p></section>}
      </> },
    ]} />
  </div>;

  return <div className="bom-page production-page production-list-page">
    <PageHeading title={pt("production.productionOrders")}>
      <Button disabled={action.busy || registration.busy} onClick={registration.openScanner}>{pt("production.scanToRegister")}</Button>
      {management && <Button kind="primary" icon={Plus} disabled={action.busy} onClick={() => begin({ kind: 'new', order_number: '', customer_id: null, customer_name: '', delivery_date: '', note: '', planned_quantity: '1', plan: null })}>{pt("production.newProductionOrder")}</Button>}
    </PageHeading>{notices}
    <section className="panel bom-section">
      <div className="production-order-filters">
        <div className="production-list-shortcuts" role="group" aria-label={pt('production.quickFilters')}>
          {['all', 'draft', 'awaiting_materials', 'in_progress', 'pending_receipt', 'completed', 'void'].map(value => (
            <button type="button" key={value} aria-pressed={status === value} onClick={() => { setStatus(value); setOffset(0); }}>
              {value === 'all' ? pt('production.allStatuses') : value === 'pending_receipt' ? pt('production.pendingReceipt') : productionStatusLabels[value]}
            </button>
          ))}
        </div>
        <AntInput type="search" aria-label={pt("production.searchProductionOrders")} placeholder={pt("production.searchOrderNumberProductCodeOrRecipe")} maxLength={100} value={q} onChange={e => { setQ(e.target.value); setOffset(0); }} />
      </div>
      <QueryStatus query={list} />
      <div className="production-list">
        {!!list.result?.orders.length && <div className="erp-table-wrap erp-table-mobile-stack">
          <table className="erp-table production-orders-table" aria-label={pt("production.productionOrders")}>
            <thead>
              <tr>
                <th scope="col">{pt("payroll.orderCol")}</th>
                <th scope="col">{pt("production.statusCol")}</th>
                <th scope="col">{pt("production.groupAssignmentCol")}</th>
                <th scope="col" className="erp-col-num">{pt("payroll.outputProgressCol")}</th>
                <th scope="col">{pt("production.nextSteps")}</th>
                <th scope="col" className="erp-col-actions">{pt("production.actionsCol")}</th>
              </tr>
            </thead>
            <tbody>
              {list.result.orders.map(order => <tr className="bom-list-item production-order-row" key={order.id}>
                <td className="erp-cell-main">
                  <div className="erp-cell-stack">
                    <strong>{order.product_name}</strong>
                    <small>{order.number}</small>
                    {(order.order_number || order.customer_name || order.customer_part_number || order.delivery_date) && <small className="production-list-order-meta">{[
                      order.order_number && `${pt("production.orderNumber")} ${order.order_number}`,
                      order.customer_name,
                      order.customer_part_number && `${pt("production.customerPartNumber")} ${order.customer_part_number}`,
                      order.delivery_date && `${pt("production.deliveryDate")} ${order.delivery_date}`,
                    ].filter(Boolean).join(' · ')}</small>}
                  </div>
                </td>
                <td data-label={pt("production.statusCol")}>{statusBadge(order.status)}</td>
                <td data-label={pt("production.groupAssignmentCol")}>{productionAssignmentNames(order) || pt("production.ungrouped")}</td>
                <td className="erp-col-num" data-label={pt("production.cumulativeOutput")}>
                  <span className="production-list-output"><strong>{amount(order, 'completed_quantity')}</strong> / {count(order.planned_quantity)} {order.unit}</span>
                </td>
                <td data-label={pt("production.nextSteps")}>
                  <small className="production-list-next">{pendingReceiptHint(order) || pt(`production.next_${order.status}`)}</small>
                </td>
                <td className="erp-col-actions">
                  <div className="bom-actions">
                    <Button icon={ClipboardList} disabled={action.busy} onClick={() => open(order.id)} aria-label={pt("production.viewProductionOrder", { v0: order.number })}>{pt("production.viewDetails")}</Button>
                    {management && order.status === 'void' && can('corrections') && <Button kind="danger" icon={Trash2} disabled={action.busy} onClick={() => remove(order)}>{pt("production.deleteProductionOrder")}</Button>}
                  </div>
                </td>
              </tr>)}
            </tbody>
          </table>
        </div>}
      </div>
      {list.result && !list.result.orders.length && <p className="bom-empty">{management || q.trim() || status !== 'all' ? pt("production.noMatchingProductionOrders") : pt("production.noAssignedOrders")}</p>}
      {list.result && (offset > 0 || list.result.has_more) && <div className="bom-actions bom-pagination"><Button disabled={!offset} onClick={() => setOffset(n => n - 30)}>{pt("production.previous")}</Button><span>{pt("production.total")} {list.result.total} {pt("production.orders")}</span><Button disabled={!list.result.has_more} onClick={() => setOffset(n => n + 30)}>{pt("production.next")}</Button></div>}
    </section>
  </div>;
}
