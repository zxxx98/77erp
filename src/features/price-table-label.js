import { DEFAULT_PRICE_TABLE } from '../../shared/process-routes.js';
import { t } from '../i18n/index.js';

export function priceTableLabel(id, name) {
  if (id != null && id !== DEFAULT_PRICE_TABLE) return name;
  return name?.trim() ? t('route.namedDefaultPriceTable', { name: name.trim() }) : t('route.defaultPriceTable');
}

export function selectedPriceTableLabel({ price_table_id, price_table_name }) {
  return priceTableLabel(price_table_id, price_table_name);
}
