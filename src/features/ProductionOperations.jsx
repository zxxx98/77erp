import { productionFlowView } from '../../shared/production-flow.js';
import { ProductionAcceptanceRegistrations } from './ProductionAcceptanceRegistrations.jsx';
import { WorkbookResults } from '../pages/quality-shared.jsx';
import { useOperationAcceptance } from './OperationAcceptance.jsx';
import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, RefreshCw } from 'lucide-react';
import { useBusiness } from '../business-api.js';
import { useQuery } from '../queries.js';
import { api } from '../api.js';
import { usePermissions } from '../permissions.jsx';
import { Button, Modal, PageHeading, QueryStatus, Badge } from '../components/common.jsx';
import { Input } from '../ui/controls.jsx';
import { Select } from '../Dropdown.jsx';
import { t, getFormatLocale } from '../i18n/index.js';
import { selectedPriceTableLabel } from './price-table-label.js';
import { useLocale } from '../i18n/react.jsx';
import { parseExactQuantity as parseQuantity, exactQuantity, formatExactQuantity, quantityInput } from '../../shared/exact-quantity.js';
import { ProcessGraph } from './ProcessGraph.jsx';
import { OperationPrice } from './OperationPrice.jsx';
import { mobileDevice } from '../device.js';
import { postProcessingUnit } from '../../shared/post-processing.js';
import { outputRegistrationLocked } from '../production-registration.js';
import { PostProcessingMaterialPreview } from './PostProcessingMaterialPreview.jsx';
import { currencySymbol, money } from '../app/format.js';
const count = value => typeof value === 'string' && value.includes('/') ? value : Number(value).toLocaleString(getFormatLocale(), { maximumFractionDigits: 4 });
const cost = cents => `${currencySymbol()}${money(cents / 100)}`;
function postRunCount(value) {
  try { return parseQuantity(value, true); } catch { return null; }
}

export function OperationWorkerSelect({ order, warehouseId, value, onChange, disabled }) {
  useLocale();
  const { user } = usePermissions();
  const data = useMemo(() => ({ warehouse_id: warehouseId }), [warehouseId]);
  const query = useQuery(`/production-orders/${order.id}/operation-workers`, data);
  const currentId = value ?? user.id;
  return <div className="process-picker process-worker-picker"><label>{t('route.worker')}<Select aria-label={t('route.worker')} value={currentId ?? ''} disabled={disabled || query.loading || !!query.error} onChange={next => onChange(Number(next))}>
    {!query.result?.workers.some(w => w.id === currentId) && <option value={currentId ?? ''}>{currentId === user.id ? (user.name || user.username || t('route.self')) : `#${currentId}`}</option>}
    {query.result?.workers.map(w => <option key={w.id} value={w.id}>{w.name}{w.id === user.id ? ` · ${t('route.self')}` : ''}</option>)}
  </Select></label><p className="bom-hint">{t('route.workerHint')}</p><QueryStatus query={query} /></div>;
}

export function ProductionOperations({ order, path = '', data, canRegister, onRegister, onOutput, onBack, onSaved, onActivity }) {
  order = productionFlowView(order);
  useLocale();
  const { can, user } = usePermissions(), action = useBusiness();
  const acceptance=useOperationAcceptance();
  const route = order.operation_routes.find(r => r.path === path), layer = order.stages?.find(s => s.path === path);
  const postProcessing = route.product_coefficient != null;
  const unit = postProcessing ? route.unit || postProcessingUnit : layer?.unit || order.unit;
  const availableLabel = postProcessing ? 'production.postProcessingRemaining' : 'route.available';
  const [workerId, setWorkerId] = useState(user.id), [form, setForm] = useState(null), [voiding, setVoiding] = useState(null), [selected, setSelected] = useState('');
  const [offset, setOffset] = useState(0), [acceptanceDetail,setAcceptanceDetail]=useState(null);
  const [syncPriceConfirm, setSyncPriceConfirm] = useState(false);
  const historyData = useMemo(() => ({ warehouse_id: data.warehouse_id, version: order.version }), [data.warehouse_id, order.version]);
  const historyQuery = useQuery(`/production-orders/${order.id}/operations/reports?${new URLSearchParams({ snapshot_id: String(route.id), offset: String(offset) })}`, historyData);
  const [view, setView] = useState(mobileDevice || postProcessing ? 'list' : 'graph');
  const dirty = !!form && (!!form.quantity || !!form.note) || !!voiding?.reason;
  const guard = useRef({}); guard.current = { dirty, busy: action.busy };
  useEffect(() => { onActivity?.({ form, voiding, busy: action.busy }); }, [form, voiding, action.busy, onActivity]);
  useEffect(() => () => onActivity?.(null), [onActivity]);
  useEffect(() => {
    const before = event => { if (guard.current.busy || guard.current.dirty && !window.confirm(t('route.unsaved'))) event.preventDefault(); };
    const unload = event => { if (guard.current.dirty || guard.current.busy) { event.preventDefault(); event.returnValue = ''; } };
    window.addEventListener('erp:before-navigate', before); window.addEventListener('beforeunload', unload);
    return () => { window.removeEventListener('erp:before-navigate', before); window.removeEventListener('beforeunload', unload); };
  }, []);
  const leave = fn => { if (!action.busy && (!dirty || window.confirm(t('route.unsaved')))) { action.setError(''); fn(); } };
  const send = async (suffix, body) => action.send(`/production-orders/${order.id}${suffix}`, { schema_version: 2, stage_schema_version: 1, operation_schema_version: 1, version: order.version, ...await acceptance.enrich(`/production-orders/${order.id}${suffix}`,body,{warehouseId:data.warehouse_id}) }, { warehouseId: data.warehouse_id });
  const back = () => leave(() => { if (form || voiding) { setForm(null); setVoiding(null); } else onBack(); });
  const activeNode = form ? route.operations.find(n => n.id === form.node_id) : null;
  return <div className="production-stages process-page">{acceptance.dialog}<ProductionAcceptanceRegistrations order={order} data={data} onSaved={onSaved} path={path}/>
    {syncPriceConfirm && can('bom') && <Modal title={t('route.syncPrices')} subtitle={order.number} onClose={() => { if (!action.busy) setSyncPriceConfirm(false); }}>
      <div className="form-body">
        <div className="production-warning-box" role="alert">
          <strong>{t('route.syncPricesWarningTitle')}</strong>
          <p>{t('route.syncPricesWarning')}</p>
        </div>
        <p className="bom-hint">{t('route.syncPricesHint')}</p>
        {action.error && <p className="form-error" role="alert">{action.error}</p>}
        <div className="bom-actions">
          <Button disabled={action.busy} onClick={() => setSyncPriceConfirm(false)}>{t('route.cancel')}</Button>
          <Button kind="primary" busy={action.busy} onClick={() => action.run(async () => {
            const updated = await send('/sync-operation-prices', {});
            setSyncPriceConfirm(false);
            await onSaved(updated, t('route.syncPricesSuccess'));
          })}>{t('route.confirmSyncPrices')}</Button>
        </div>
      </div>
    </Modal>}
    {acceptanceDetail&&<Modal title={t('route.acceptanceRecord')} subtitle={acceptanceDetail.number} wide presentation="drawer" drawerSize="wide" onClose={()=>setAcceptanceDetail(null)}><div className="form-body"><p>{acceptanceDetail.note}</p><p>{acceptanceDetail.created_by_name} · {new Date(acceptanceDetail.created_at).toLocaleString(getFormatLocale())}</p>{acceptanceDetail.reports.map(report=><p key={report.id}>{report.worker_name} · {count(exactQuantity(report))} {unit} · {t(report.status==='void'?'route.voided':'route.active')} {report.void_reason}</p>)}<WorkbookResults definition={acceptanceDetail.definition} preview={acceptanceDetail.result}/></div></Modal>}
    <PageHeading title={t('route.progress')} description={`${order.number} · ${layer?.name || order.product_name} · ${route.route_name}`}><Button icon={ArrowLeft} disabled={action.busy} onClick={back}>{t(form || voiding ? 'route.backOperations' : 'route.backOrder')}</Button></PageHeading>
    <section className="panel bom-section">
      <div className="process-progress-top">
        <div className="process-progress-intro">
          <div className="process-progress-badges">
            <strong>{route.route_name}</strong>
            <span className="process-meta-pill">{t('route.priceTable')} · {selectedPriceTableLabel(route.graph)}</span>
            <span className="process-meta-pill">{t('route.version', { version: route.route_version })}</span>
            <span className="process-meta-pill">{t('route.operations')} {route.operations.length}</span>
          </div>
          <p className="bom-hint">{t(postProcessing ? 'production.postProcessingReportHint' : 'route.reportHint')}</p>
          {route.post_processing_materials?.length > 0 && <ul className="post-processing-material-list">
            {route.post_processing_materials.map(row => <li key={row.product_id}>
              <strong>{row.name}</strong>
              <p className="bom-hint">{t('production.fixedMaterialPerRun', { quantity: count(row.quantity), unit: row.unit })} · {t('production.fixedMaterialPlanned', { quantity: count(row.planned_quantity), unit: row.unit })}
                {row.actual_quantity != null && <> · {t('production.actualUsageCol')} {formatExactQuantity(exactQuantity(row, 'actual_quantity'), getFormatLocale())} {row.unit}</>}
              </p>
            </li>)}
          </ul>}
        </div>
        {!onRegister && canRegister && <OperationWorkerSelect order={order} warehouseId={data.warehouse_id} value={workerId} onChange={setWorkerId} disabled={action.busy} />}
      </div>
      {!form && !voiding && <>
        {!postProcessing && <div className="process-editor-toolbar process-progress-toolbar">
          <div className="process-view-segmented" role="group" aria-label={t('route.operations')}>
            <Button aria-pressed={view === 'graph'} onClick={() => setView('graph')}>{t('route.graph')}</Button>
            <Button aria-pressed={view === 'list'} onClick={() => setView('list')}>{t('route.list')}</Button>
          </div>
          {view === 'graph' && selected && <Button onClick={() => setSelected('')}>{t('route.allNodes')}</Button>}
        </div>}
        {view === 'graph' && <ProcessGraph graph={route.graph} operations={route.operations} selected={selected} onSelect={setSelected} />}
        <div className="process-operations-list">
          {route.operations.filter(node => view === 'list' || !selected || selected === node.id).map((node) => {
            const stepIndex = route.operations.findIndex(item => item.id === node.id) + 1;
            const isStart = node.predecessors.length === 0;
            return <article key={node.id} className="process-operation process-operation-row">
              <div>
                <div className="process-operation-title-group">
                  <span className="process-operation-number">#{stepIndex}</span>
                  <h3>{node.name}</h3>
                  {postProcessing ? <small>{t('production.postProcessing')}</small> : node.is_output ? <small>{t('route.output')}</small> : isStart ? <small>{t('route.start')}</small> : null}
                </div>
                <OperationPrice node={node} unit={unit} />
                {node.acceptance_template_id && <Badge tone="orange">{t('route.acceptanceRequired')}</Badge>}
                {node.note && <p className="process-operation-note">{node.note}</p>}
                {postProcessing ? <p className="bom-hint">{route.graph.post_processing_materials_per_unit ? t('production.bomPostProcessingAutomatic') : `${t('production.productCoefficient')} ${count(route.product_coefficient)} ${order.unit}`} · {t(order.output_completed ? 'production.postProcessingFinal' : 'production.postProcessingAvailable')} {count(route.post_processing_limit)} {unit}</p>
                  : <p className="bom-hint">{`${t('route.predecessors')}: ${node.predecessors.map(parent => route.operations.find(n => n.id === parent)?.name).join('、') || t('route.noPredecessors')}`}</p>}
              </div>
              <dl className="process-operation-stats">
                <div className="process-stat-box"><dt>{t('route.completed')}</dt><dd>{count(exactQuantity(node, 'completed_quantity'))} {unit}</dd></div>
                {node.available_quantity !== null && <div className={`process-stat-box${node.available_quantity > 0 ? ' is-available' : ''}`}><dt>{t(availableLabel)}</dt><dd>{count(exactQuantity(node, 'available_quantity'))} {unit}</dd></div>}
              </dl>
              {canRegister && <div className="process-operation-action">
                <Button disabled={action.busy || outputRegistrationLocked(order, { path, output: node.is_output })} aria-label={`${t(node.is_output ? 'route.outputReport' : 'route.report')} ${node.name}`} onClick={() => { return onRegister ? onRegister(JSON.stringify([path, node.id])) : node.is_output ? onOutput(node, workerId) : setForm({ node_id: node.id, quantity: '', note: '' }); }}>{t(node.is_output ? 'route.outputReport' : 'route.report')}</Button>
              </div>}
            </article>;
          })}
        </div>
      </>}
      {form && <form className="process-report-form" onSubmit={event => { event.preventDefault(); action.run(async () => {
        const quantity = parseQuantity(form.quantity, true);
        if (postProcessing && !Number.isInteger(quantity)) throw new Error(t('production.postProcessingInteger'));
        if (!window.confirm(t('route.confirmReport'))) return;
        const result = await send('/operations/report', { path, operation_node_id: form.node_id, quantity, note: form.note, worker_id: workerId });
        setForm(null); await onSaved(result, t(result.registration_status==='pending'?'route.pendingSaved':'route.reported'));
      }); }}>
        <div className="process-report-context">
          <h2>{activeNode?.name}</h2>
          <OperationPrice node={activeNode} unit={unit} />
          {activeNode && <dl className="process-operation-stats">
            <div className="process-stat-box"><dt>{t('route.completed')}</dt><dd>{count(exactQuantity(activeNode, 'completed_quantity'))} {unit}</dd></div>
            {activeNode.available_quantity !== null && <div className="process-stat-box is-available"><dt>{t(availableLabel)}</dt><dd>{count(exactQuantity(activeNode, 'available_quantity'))} {unit}</dd></div>}
          </dl>}
        </div>
        <div className="process-report-quantity-row">
          <label>{t('route.quantity')}（{unit}）<Input autoFocus aria-label={t('route.quantity')} inputMode={postProcessing ? 'numeric' : 'text'} value={form.quantity} disabled={action.busy} onChange={event => { setForm({ ...form, quantity: event.target.value }); action.setError(''); }} /></label>
          {activeNode?.available_quantity > 0 && <Button disabled={action.busy} onClick={() => { setForm({ ...form, quantity: quantityInput(exactQuantity(activeNode, 'available_quantity')) }); action.setError(''); }}>{t('route.fillAvailable')} ({count(exactQuantity(activeNode, 'available_quantity'))})</Button>}
        </div>
        {postProcessing && <PostProcessingMaterialPreview materials={activeNode?.materials} items={order.items} runs={postRunCount(form.quantity)} />}
        <label>{t('route.batchNote')}<Input.TextArea rows={3} aria-label={t('route.batchNote')} maxLength={500} value={form.note} disabled={action.busy} onChange={event => setForm({ ...form, note: event.target.value })} /></label>
        <div className="bom-actions"><Button disabled={action.busy} onClick={back}>{t('route.cancel')}</Button><Button type="submit" kind="primary" busy={action.busy}>{t('route.report')}</Button></div>
      </form>}
      {voiding && <form className="process-report-form" onSubmit={event => { event.preventDefault(); action.run(async () => { const quantity = parseQuantity(voiding.quantity, true); if (postProcessing && !Number.isInteger(quantity)) throw new Error(t('production.postProcessingInteger')); if (!voiding.reason.trim()) throw new Error(t('route.reason')); if (!window.confirm(t('route.confirmVoid'))) return; const result = await send(`/operations/${voiding.id}/void`, { quantity, reason: voiding.reason }); setVoiding(null); await onSaved(result, t('route.voided')); }); }}><label>{t('route.voidQuantity')} ({unit})<Input aria-label={t('route.voidQuantity')} value={voiding.quantity} disabled={action.busy} onChange={event => setVoiding({ ...voiding, quantity: event.target.value })} /></label><p className="bom-hint">{t('route.voidQuantityHint')}</p><label>{t('route.reason')}<Input.TextArea rows={3} aria-label={t('route.reason')} maxLength={500} value={voiding.reason} disabled={action.busy} onChange={event => setVoiding({ ...voiding, reason: event.target.value })} /></label><div className="bom-actions"><Button onClick={back} disabled={action.busy}>{t('route.cancel')}</Button><Button type="submit" kind="danger" busy={action.busy}>{t('route.confirmVoid')}</Button></div></form>}
    </section>
    {action.error && <p className="form-error" role="alert">{action.error}</p>}
    <div className="bom-actions process-reload-bar">
      <Button icon={RefreshCw} disabled={action.busy} onClick={() => leave(() => action.run(async () => onSaved(await api(`/production-orders/${order.id}`, { warehouseId: data.warehouse_id }), t('route.reload'))))}>{t('route.reload')}</Button>
      {can('bom') && order.status !== 'void' && (
        <Button disabled={action.busy} onClick={() => setSyncPriceConfirm(true)}>{t('route.syncPrices')}</Button>
      )}
    </div>
    {!form && !voiding && <section className="panel bom-section">
      <div className="bom-section-heading">
        <h2>{t('route.history')}</h2>
        <span className="bom-hint">{t('route.latest')}</span>
      </div>
      <QueryStatus query={historyQuery} />
      {historyQuery.result?.total === 0 && <div className="bom-empty process-empty-state"><p>{t('route.noReports')}</p></div>}
      {historyQuery.result?.reports.length > 0 && <div className="process-history-list erp-table-wrap erp-table-mobile-stack">
        <table className="erp-table process-history-table" aria-label={t('route.history')}>
          <thead>
            <tr>
              <th scope="col">{t('route.operations')}</th>
              <th scope="col" className="erp-col-num">{t('production.reportQtyCol')}</th>
              <th scope="col" className="erp-col-num">{t('route.multiplier')}</th>
              <th scope="col">{t('payroll.timeAndPeopleCol')}</th>
              <th scope="col">{t('production.statusCol')}</th>
              <th scope="col" className="erp-col-actions">{t('production.actionsCol')}</th>
            </tr>
          </thead>
          {historyQuery.result.reports.map(report => {
            const node = route.operations.find(item => item.id === report.node_id);
            const hasExtra = !!(report.acceptance_id || report.note || report.post_processing_materials?.length || report.status === 'void' || report.output_kind);
            return <tbody className={`process-operation process-history-card${report.status === 'void' ? ' is-void' : ''}`} key={report.id}>
              <tr>
                <td className="erp-cell-main">
                  <div className="erp-cell-stack">
                    <strong>{node?.name}</strong>
                    <OperationPrice node={node} unit={unit} />
                  </div>
                </td>
                <td className="erp-col-num" data-label={t('production.reportQtyCol')}><strong>{count(exactQuantity(report))} {unit}</strong></td>
                <td className="erp-col-num" data-label={t('route.multiplier')}><span>× {count(report.multiplier)}</span></td>
                <td data-label={t('payroll.timeAndPeopleCol')}>
                  <div className="erp-cell-stack">
                    <span>{new Date(report.created_at).toLocaleString(getFormatLocale())}</span>
                    <small>{t('route.worker')}: {report.worker_name} · {t('route.recorder')}: {report.registered_by_name}</small>
                  </div>
                </td>
                <td data-label={t('production.statusCol')}>
                  <Badge tone={report.status === 'active' ? 'green' : 'gray'}>{t(report.status === 'active' ? 'route.active' : 'route.voided')}</Badge>
                </td>
                <td className="erp-col-actions">
                  {!report.output_kind && report.status === 'active' && order.status !== 'void' && can('production') && can('corrections') && <div className="bom-actions">
                    <Button disabled={action.busy} onClick={() => setVoiding({ id: report.id, quantity: quantityInput(exactQuantity(report)), reason: '' })}>{t('route.void')}</Button>
                  </div>}
                </td>
              </tr>
              {hasExtra && <tr className="erp-subrow">
                <td colSpan={6}>
                  <div className="process-history-extra">
                    {report.acceptance_id && <Button disabled={action.busy} onClick={() => action.run(async () => setAcceptanceDetail(await api(`/production-orders/${order.id}/operations/acceptances/${report.acceptance_id}`, { warehouseId: data.warehouse_id })))}>{t('route.acceptanceRecord')} #{report.acceptance_id}</Button>}
                    {report.note && <p className="process-history-note">{report.note}</p>}
                    {report.post_processing_materials?.length > 0 && <>
                      <p className="bom-hint">{t('production.postProcessingConsumed')}{can('finance') && report.post_processing_material_cost_cents != null && ` · ${t('production.postProcessingMaterialCost')} ${cost(report.post_processing_material_cost_cents)}`}</p>
                      <div className="erp-table-wrap erp-table-mobile-stack">
                        <table className="erp-table">
                          <thead><tr><th scope="col">{t('production.material2')}</th><th scope="col" className="erp-col-num">{t('production.documentQtyCol')}</th>{can('finance') && <th scope="col" className="erp-col-num">{t('production.materialCost')}</th>}</tr></thead>
                          <tbody>{report.post_processing_materials.map(row => <tr key={row.product_id}>
                            <td className="erp-cell-main"><strong>{row.name}</strong></td>
                            <td className="erp-col-num" data-label={t('production.documentQtyCol')}>{count(row.quantity)} {row.unit}</td>
                            {can('finance') && <td className="erp-col-num" data-label={t('production.materialCost')}>{row.cost_cents != null ? cost(row.cost_cents) : '—'}</td>}
                          </tr>)}</tbody>
                        </table>
                      </div>
                    </>}
                    {report.status === 'void' && <p className="process-history-void-reason">{t('route.reason')}: {report.void_reason}</p>}
                    {report.output_kind && <p className="bom-hint">{t('route.outputVoidHint')}</p>}
                  </div>
                </td>
              </tr>}
            </tbody>;
          })}
        </table>
      </div>}
      <div className="bom-actions bom-pagination process-pagination"><Button disabled={offset === 0 || historyQuery.loading} onClick={() => setOffset(n => Math.max(0, n - 20))}>{t('route.previous')}</Button><Button disabled={!historyQuery.result?.has_more || historyQuery.loading} onClick={() => setOffset(n => n + 20)}>{t('route.next')}</Button></div>
    </section>}
  </div>;
}
