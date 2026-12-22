export const permissionOptions = [
  { key: 'basic_view', label: '查看基础页面', description: '查看仪表盘、物料、库存、出入库记录、扫码查询和公告；业务操作仍需对应权限' },
  { key: 'ai', label: 'AI 助手', description: '使用 AI 查询及生成操作预览，执行仍需对应业务权限' },
  { key: 'products', label: '物料管理', description: '物料档案、校验、启停、删除、分类、图片及跨仓库同步' },
  { key: 'purchase', label: '入库', description: '入库开单、扫码入库及提交审核' },
  { key: 'sale', label: '出库', description: '出库开单、扫码出库及提交审核' },
  { key: 'stock_approve', label: '出入库审核', description: '审核普通出入库、生产领补退料及成品入库' },
  { key: 'supplier_return_submit', label: '供应商退换货申请', description: '提交供应商退货、换货及补收申请，撤回本人待审核的申请' },
  { key: 'supplier_return_approve', label: '供应商退换货审核', description: '审核供应商退换货出库及换货补收入库' },
  { key: 'corrections', label: '单据纠正', description: '办理销售退货及单据作废。生产作废还需生产管理权限，回退已入库批次另需入库权限' },
  { key: 'transfer', label: '仓库调拨', description: '仓库间库存调拨、撤销调拨及调拨记录' },
  { key: 'stocktake', label: '库存盘点', description: '盘点记录、提交盘点、库存调整、减少库存、增加库存（退料）及多仓库盘点 CSV 导出' },
  { key: 'business', label: '业务资料管理', description: '往来单位、自己的模板及出入库二维码配置' },
  { key: 'quality', label: '品质管理', description: '桌面验收模板配置、验收单解析与物料绑定、品质图表及原始 Excel 下载' },
  { key: 'bom', label: 'BOM', description: 'BOM 与工艺路线的维护、启停、备料测算、废料产出规则及导出' },
  { key: 'production', label: '生产管理', description: '查看全部生产单、派单、生产草稿、领料补料退料申请、分批登记及结束生产' },
  { key: 'operation_accept', label: '工序验收', description: '填写绑定工序的验收单并确认放行，仍需相应生产单登记权限' },
  { key: 'production_register', label: '本组生产登记', description: '仅查看派给所属生产组或本人的生产单，并登记产量和耗料' },
  { key: 'production_registration_edit', label: '编辑员工登记信息', description: '在有权查看的生产单中调整待结算产出的用料和差异原因，或更正尚未验收或结算的后处理登记次数' },
  { key: 'finance', label: '财务管理', description: '收付款、欠款、库存成本及毛利报表' },
  { key: 'data_io', label: '数据导入导出', description: '物料批量导入及单据 CSV 导出' },
];
export const permissionKeys = permissionOptions.map(option => option.key);
export const legacyPermissions = ['products', 'purchase', 'sale', 'data_io'];
export const productionOnlyPermissions = ['production_register', 'operation_accept', 'production_registration_edit'];
// Grants are additive. Legacy grants retain their rules alongside standard positions.
export function combinePositionAuthorization(positions) {
  const grants = position => position.access_mode === 'production_only' ? position.permissions.filter(key => productionOnlyPermissions.includes(key)) : position.permissions;
  return {
    permissions: permissionKeys.filter(key => positions.some(position => grants(position).includes(key))),
    standard_permissions: permissionKeys.filter(key => positions.some(position => !position.legacy_permissions && grants(position).includes(key))),
    legacy_permissions: positions.some(position => !!position.legacy_permissions),
    access_mode: positions.length && positions.every(position => position.access_mode === 'production_only') ? 'production_only' : 'standard',
  };
}
export function hasPermission(user, key) {
  return user?.role === 'admin' || ((!isProductionOnly(user) || productionOnlyPermissions.includes(key)) && !!user?.permissions?.includes(key));
}
export function isProductionOnly(user) { return user?.role !== 'admin' && user?.access_mode === 'production_only'; }
export function canViewProduction(user) { return hasPermission(user, 'production') || hasPermission(user, 'production_register'); }
// Existing employees keep their former capabilities until an administrator saves a configuration.
export function canManage(user, key) {
  return hasPermission(user, key) && (!user?.legacy_permissions || user?.role === 'admin' || !!user?.standard_permissions?.includes(key));
}
export function canManageTemplates(user) {
  return hasPermission(user, 'business') || !!user?.legacy_permissions;
}

// Positions limited to group production use the isolated workspace.
export function usesProductionWorkspace(user) {
  return isProductionOnly(user) || (user?.role !== 'admin' && user?.permissions?.includes('production_register') && user.permissions.every(key => productionOnlyPermissions.includes(key)));
}

export function canViewStock(user, type) { return hasPermission(user,'basic_view') || hasPermission(user,'stock_approve') || hasPermission(user,'supplier_return_approve') || hasPermission(user,type === 'in' ? 'purchase' : 'sale'); }
