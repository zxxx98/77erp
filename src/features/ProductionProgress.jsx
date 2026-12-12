import { Disclosure } from '../ui/Disclosure.jsx';
import { productionFlowView } from '../../shared/production-flow.js';
import { useMemo, useState } from 'react';
import { Button, Badge } from '../components/common.jsx';
import { Input } from '../ui/controls.jsx';
import { outputRegistrationLocked, registrationTargets } from '../production-registration.js';
import { useLocale } from '../i18n/react.jsx';
import { t, getFormatLocale } from '../i18n/index.js';
import { addQuantity } from '../../shared/quantity.js';
import { pooledProductionStages } from '../../shared/production-pools.js';
import { stageVarianceItems } from '../../shared/production-stages.js';
import { exactAdd, exactCompare, exactQuantity, formatExactQuantity } from '../../shared/exact-quantity.js';
import { OperationPrice } from './OperationPrice.jsx';

const count = value => formatExactQuantity(value, getFormatLocale());

export function ProductionProgress({ order, busy, onRegister, onHistory, onOperations }) {
  order = productionFlowView(order);
  useLocale();
  const [search, setSearch] = useState('');
  const targets = useMemo(() => registrationTargets(order), [order]);
  const layers = [...(order.stage_workflow ? pooledProductionStages(order) : [{ ...order, path: '', name: order.product_name }]),
    ...targets.filter(target => target.postProcessing).map(target => ({ ...target.layer, postProcessing: true }))];
  const registerable = order.status === 'in_progress' || !order.material_workflow && order.status === 'draft';
  const matches = layers.filter(layer => `${layer.name} ${layer.customer_part_number || ''} ${layer.path} ${targets.filter(target => target.path === layer.path).map(target => target.name).join(' ')}`.toLocaleLowerCase().includes(search.trim().toLocaleLowerCase()));
  return <section className="panel bom-section production-progress-list">
    <h2>{t('production.productProgress')}</h2>
    {layers.length > 1 && <Input type="search" aria-label={t('production.searchProductionLevels')} placeholder={t('production.searchProgress')} value={search} onChange={event => setSearch(event.target.value)} />}
    {!matches.length && <p className="bom-hint">{t('production.noMatchingProductionLevels')}</p>}
    {matches.map(layer => {
      const rows = targets.filter(target => target.path === layer.path), routed = rows.some(target => target.node);
      const available = exactAdd(exactQuantity(layer, 'available_quantity'), exactQuantity(order.items?.find(item => item.product_id === layer.product_id), 'available_quantity'));
      const parent = layers.find(item => item.path === layer.parent_path);
      const reached = exactCompare(exactQuantity(layer, 'completed_quantity'), exactQuantity(layer, 'planned_quantity')) >= 0;
      const waitingForOutput = layer.postProcessing && !order.output_completed && reached;
      const badge = waitingForOutput ? (layer.planned_quantity ? 'production.postProcessingCaughtUp' : 'production.postProcessingWaiting')
        : reached ? (layer.postProcessing ? 'production.postProcessingComplete' : 'production.planReached')
          : layer.completed_quantity ? 'production.registered2' : 'production.notRegistered';
      return <article className="production-progress-item" key={layer.path}>
        <div className="production-list-title"><strong>{layer.name}</strong><Badge tone={reached && !waitingForOutput ? 'green' : layer.completed_quantity ? 'blue' : 'gray'}>{t(badge)}</Badge></div>
        {!layer.postProcessing && layer.customer_part_number && <small className="production-customer-part">{t('production.customerPartNumber')}：{layer.customer_part_number}</small>}
        {layer.postProcessing && <small>{t('production.postProcessing')} · {t(order.output_completed ? 'production.postProcessingFinal' : 'production.postProcessingAvailable')}</small>}
        {layer.pool_paths ? <small>{t('production.sharedSemiFinished')} · {t('production.suppliesProduct', { name: [...new Set(order.stages.filter(s => layer.pool_paths.includes(s.path)).map(s => order.stages.find(p => p.path === s.parent_path)?.name).filter(Boolean))].join('、') })}</small>
          : parent && <small>{t('production.suppliesProduct', { name: parent.name })} · {layer.path}</small>}
        <div className="production-progress-item-main"><span>{t('production.completed')} <strong>{count(exactQuantity(layer, 'completed_quantity'))}</strong> / {count(layer.planned_quantity)} {layer.unit}</span>
          <div className="bom-actions">
            {!routed && registerable && <Button disabled={busy || outputRegistrationLocked(order, rows[0])} onClick={() => onRegister(rows[0].id)} aria-label={t('production.register4', { v0: layer.name })}>{t('production.register')}</Button>}
            {!layer.postProcessing && <Button disabled={busy} onClick={() => onHistory(layer.path)} aria-label={t('production.viewBatches', { v0: layer.name })}>{t('production.batchRecords')}</Button>}
          </div>
        </div>
        {!!order.stage_workflow && layer.path && !layer.postProcessing && <p className="bom-hint">{t('production.availableInOrder')} {count(available)} {layer.unit} · {t('production.pendingReceipt')} {count(exactQuantity(layer, 'pending_receipt_quantity'))} {layer.unit} · {t('production.received')} {count(exactQuantity(layer, 'received_quantity'))} {layer.unit}</p>}
        {layer.pool_paths && <><p className="bom-hint">{t('production.poolHint')}</p>
          <p className="bom-hint">{t('production.availableInOrder')} <strong>{count(available)} {layer.unit}</strong> · {t('production.suppliedToParent')} {count(exactQuantity(layer, 'consumed_quantity'))} {layer.unit}</p>
          <Disclosure className="production-disclosure" label={t('production.poolUsage')}>
            {layer.pool_usages.length ? <div className="erp-table-wrap erp-table-mobile-stack">
              <table className="erp-table">
                <thead><tr><th scope="col">{t('production.levelCol')}</th><th scope="col" className="erp-col-num">{t('production.documentQtyCol')}</th></tr></thead>
                <tbody>{layer.pool_usages.map(usage => <tr key={usage.path}>
                  <td className="erp-cell-main"><div className="erp-cell-stack"><strong>{usage.name}</strong><small>{usage.path}</small></div></td>
                  <td className="erp-col-num" data-label={t('production.documentQtyCol')}>{count(exactQuantity(usage))} {layer.unit}</td>
                </tr>)}</tbody>
              </table>
            </div> : <p className="bom-hint">{t('production.poolUnused')}</p>}
          </Disclosure></>}
        {!!order.stage_workflow && !layer.postProcessing && <Disclosure className="production-disclosure" label={t('production.viewCumulativeInputVariance')}>
          {layer.path && <p className="bom-hint">{t('production.availableInOrder')} {count(available)} {layer.unit} · {t('production.suppliedToParent')} {count(exactQuantity(layer, 'consumed_quantity'))} {layer.unit}</p>}
          <div className="erp-table-wrap erp-table-mobile-stack">
            <table className="erp-table">
              <thead>
                <tr>
                  <th scope="col">{t('production.material2')}</th>
                  <th scope="col" className="erp-col-num">{t('production.cumulativeActual')}</th>
                  <th scope="col" className="erp-col-num">{t('production.cumulativeStandard')}</th>
                  <th scope="col" className="erp-col-num">{t('production.variance')}</th>
                </tr>
              </thead>
              <tbody>
                {stageVarianceItems(layer.items).map(item => <tr className="stage-cumulative-input" key={item.path}>
                  <td className="erp-cell-main"><strong>{item.name}</strong></td>
                  <td className="erp-col-num" data-label={t('production.cumulativeActual')}>{count(exactQuantity(item, 'actual_quantity'))} {item.unit}</td>
                  <td className="erp-col-num" data-label={t('production.cumulativeStandard')}>{item.standard_quantity == null ? '—' : `${count(item.standard_quantity)} ${item.unit}`}</td>
                  <td className="erp-col-num" data-label={t('production.variance')}>{item.standard_quantity != null ? `${count(addQuantity(item.actual_quantity, -item.standard_quantity))} ${item.unit}` : '—'}</td>
                </tr>)}
              </tbody>
            </table>
          </div>
        </Disclosure>}
        {routed && <section className="production-inline-section">
          <h3>{t('production.operationsAndRegistration', { count: rows.length })}</h3>
          <div className="production-inline-operations erp-table-wrap erp-table-mobile-stack">
            <table className="erp-table">
              <thead>
                <tr>
                  <th scope="col">{t('route.operations')}</th>
                  <th scope="col" className="erp-col-num">{t('route.completed')}</th>
                  <th scope="col" className="erp-col-num">{t('production.available')}</th>
                  {registerable && <th scope="col" className="erp-col-actions"><span className="bom-visually-hidden">{t('production.actionsCol')}</span></th>}
                </tr>
              </thead>
              <tbody>
                {rows.map(target => <tr className="production-inline-operation" key={target.id}>
                  <td className="erp-cell-main">
                    <div className="erp-cell-stack">
                      <strong>{target.name}</strong>
                      <OperationPrice node={target.node} unit={layer.unit} />
                    </div>
                  </td>
                  <td className="erp-col-num" data-label={t('production.completed')}>{count(exactQuantity(target.node, 'completed_quantity'))} {layer.unit}</td>
                  <td className="erp-col-num" data-label={t(target.postProcessing ? 'production.postProcessingRemaining' : 'route.available')}>
                    {target.node.available_quantity != null ? `${count(exactQuantity(target.node, 'available_quantity'))} ${layer.unit}` : '—'}
                  </td>
                  {registerable && <td className="erp-col-actions">
                    <Button disabled={busy || outputRegistrationLocked(order, target)} onClick={() => onRegister(target.id)} aria-label={t('production.register4', { v0: target.name })}>{t('production.register')}</Button>
                  </td>}
                </tr>)}
              </tbody>
            </table>
          </div>
          <Button disabled={busy} onClick={() => onOperations(layer.path)}>{t('production.operationHistory')}</Button>
        </section>}
      </article>;
    })}
  </section>;
}
