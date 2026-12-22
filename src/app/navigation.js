import { t as translate, getFormatLocale } from '../i18n/index.js';
import { LayoutDashboard, Box, ArrowDownToLine, ArrowUpFromLine, Undo2, Warehouse, ScanLine, History, Megaphone, PackageCheck, Settings, ListTree, ClipboardList, Banknote } from 'lucide-react';

import { hasPermission, canViewProduction, canViewStock } from '../../shared/permissions.js';

export function canNavigate(user, key) {
  switch (key) {
    case 'supplier_return_view': return canViewStock(user, 'in') || hasPermission(user, 'supplier_return_submit') || hasPermission(user, 'corrections');
    case 'stock_in_view': return canViewStock(user, 'in');
    case 'stock_out_view': return canViewStock(user, 'out');
    case 'production_view': return canViewProduction(user);
    default: return hasPermission(user, key);
  }
}

export const navItems = [
  { id: 'todos', get name() { return translate('todos.title'); }, icon: ClipboardList, group: 'main', get mobile() { return translate('system.nav.tasks'); } },
  { id: 'overview', permission: 'basic_view', get name() { return translate("system.dashboard"); }, icon: LayoutDashboard, mode: 'warehouse', group: 'main', get mobile() { return translate("system.nav.overview"); } },
  { id: 'products', permission: 'basic_view', get name() { return translate("system.materials"); }, icon: Box, mode: 'warehouse', group: 'main', get mobile() { return translate("system.nav.materials"); } },
  { id: 'purchases', permission: 'stock_in_view', get name() { return translate("system.stock.in"); }, icon: ArrowDownToLine, mode: 'warehouse', group: 'main' },
  { id: 'sales', permission: 'stock_out_view', get name() { return translate("system.stock.out"); }, icon: ArrowUpFromLine, mode: 'warehouse', group: 'main' },
  { id: 'supplier-returns', permission: 'supplier_return_view', get name() { return translate('warehouse.returns.title'); }, icon: Undo2, mode: 'warehouse', group: 'main' },
  { id: 'inventory', permission: 'basic_view', get name() { return translate("system.inventory"); }, icon: Warehouse, mode: 'warehouse', group: 'main', get mobile() { return translate("system.stock"); } },
  { id: 'scanner', permission: 'basic_view', get name() { return translate("system.scanner"); }, icon: ScanLine, mode: 'warehouse', group: 'tools' },
  { id: 'history', permission: 'basic_view', get name() { return translate("system.activity.history"); }, icon: History, mode: 'warehouse', group: 'tools', get mobile() { return translate("system.nav.documents"); } },
  { id: 'quality', get name() { return translate("system.quality.management"); }, icon: PackageCheck, mode: 'production', group: 'main', get mobile() { return translate("system.quality"); }, permission: 'quality' },
  { id: 'process-routes', get name() { return translate('route.title'); }, icon: ListTree, mode: 'production', group: 'main', get mobile() { return translate('system.nav.routes'); }, permission: 'bom' },
  { id: 'bom', name: 'BOM', icon: ListTree, mode: 'production', group: 'main', mobile: 'BOM', permission: 'bom' },
  { id: 'payroll', get name() { return translate('payroll.title'); }, icon: Banknote, mode: 'production', group: 'main', permission: 'finance' },
  { id: 'production', get name() { return translate("system.production.orders"); }, icon: ClipboardList, mode: 'production', group: 'main', get mobile() { return translate("system.nav.production"); }, permission: 'production_view' },
  { id: 'announcements', permission: 'basic_view', get name() { return translate("system.announcements"); }, icon: Megaphone, group: 'tools' },
  { id: 'more', get name() { return translate("system.workspace"); }, icon: Settings, get mobile() { return translate("system.more"); } },
];
export const modeHome = mode => mode === 'production' ? 'quality' : 'overview';
export function routeMode(id, hash, fallback) {
  return navItems.find(item => item.id === id)?.mode || (new URLSearchParams(hash.split('?')[1]).get('mode') === 'production' ? 'production' : new URLSearchParams(hash.split('?')[1]).get('mode') === 'warehouse' ? 'warehouse' : fallback);
}
export function navigationHash(id, mode) {
  return `#${id}${navItems.find(item => item.id === id)?.mode ? '' : `?mode=${mode}`}`;
}
export function modeItems(mode, can) {
  return navItems.filter(item => (!item.mode || item.mode === mode) && (!item.permission || can(item.permission)));
}
