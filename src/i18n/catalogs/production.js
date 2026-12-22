// System UI only. Stored template content, values and material identifiers are not translated.
export default {
  'production.registration.editRuns': ['调整本次登记次数', 'Adjust recorded runs', 'Điều chỉnh số lần đã ghi nhận'],
  'production.registration.runCount': ['本次登记次数', 'Recorded runs', 'Số lần ghi nhận'],
  'production.registration.saveRuns': ['保存次数', 'Save run count', 'Lưu số lần'],
  'production.registration.runsSaved': ['本次登记次数已更新。', 'Recorded run count updated.', 'Đã cập nhật số lần ghi nhận.'],
  'production.registration.runHistory': ['登记次数调整记录', 'Run count changes', 'Lịch sử điều chỉnh số lần ghi nhận'],
  'production.registration.editInputs': ['调整本次用料', 'Adjust recorded inputs', 'Điều chỉnh vật tư lần này'],
  'production.registration.saveInputs': ['保存用料', 'Save inputs', 'Lưu vật tư'],
  'production.registration.cancelInputs': ['取消修改', 'Cancel changes', 'Hủy chỉnh sửa'],
  'production.registration.inputQuantity': ['本次用量', 'Quantity used', 'Lượng dùng lần này'],
  'production.registration.inputReason': ['差异原因', 'Reason for change', 'Lý do chênh lệch'],
  'production.registration.warehouseBalance': ['仓库余量', 'Warehouse stock', 'Tồn kho'],
  'production.registration.selfProducedBalance': ['本单自制可用', 'In-house balance', 'Tự sản xuất còn lại'],
  'production.registration.issuedBalance': ['本单已领可用', 'Issued balance', 'Đã cấp còn lại'],
  'production.registration.sourceProduction': ['本单自制', 'Made on this order', 'Tự sản xuất trong lệnh'],
  'production.registration.sourceStock': ['仓库领用', 'Issued from warehouse', 'Đã cấp từ kho'],
  'production.registration.inputsHint': ['请按实际用量填写，数量支持最多 4 位小数或分数；调整数量须填写差异原因。保存后仍需核对结算，不会立即扣料。', 'Enter actual consumption as a decimal with up to 4 places or a fraction, and explain quantity changes. Saving does not settle or consume materials.', 'Nhập lượng thực tế với tối đa 4 chữ số thập phân hoặc phân số và lý do thay đổi. Lưu không tự quyết toán hoặc trừ vật tư.'],
  'production.registration.inputsSaved': ['用料已更新，请核对后结算。', 'Inputs updated; reconcile when ready.', 'Đã cập nhật vật tư; hãy đối soát khi sẵn sàng.'],
  'production.registration.inputHistory': ['用料调整记录', 'Input adjustment history', 'Lịch sử điều chỉnh vật tư'],
  'production.registration.inspected': ['已验收合格，材料结算独立处理。', 'Inspection passed; material settlement is handled separately.', 'Đã nghiệm thu đạt; quyết toán vật tư được xử lý riêng.'],
  'production.registration.recordedInputs': ['登记用料', 'Recorded inputs', 'Vật tư đã ghi nhận'],
  'production.registration.originalIssues': ['登记时问题', 'Issues when recorded', 'Vấn đề lúc ghi nhận'],
  'production.registration.pendingRecords': ['登记与待处理问题', 'Registrations and outstanding issues', 'Ghi nhận và vấn đề cần xử lý'],
  'production.registration.recordCounts': ['未核对/总数 {{pending}}/{{total}}', 'Unreviewed / total {{pending}}/{{total}}', 'Chưa đối soát / tổng {{pending}}/{{total}}'],
  'production.registration.recordsShown': ['显示 {{shown}} 条', '{{shown}} shown', 'Hiển thị {{shown}} bản ghi'],
  'production.registration.resolvedBy': ['处理人 {{name}}', 'Handled by {{name}}', 'Người xử lý {{name}}'],
  'production.registration.pendingHint': ['登记或验收合格后可继续生产流转，材料缺口持续记录。补齐后可核对结算，也可在结束生产单时统一结算；未结清或未验收不能结束生产或批准入库。流转数量不代表已结算产量、库存或成本。', 'Registered work and passed inspections can continue through production while material deficits remain tracked. Reconcile after replenishment or settle when finishing. Resolve all settlements and inspections before finishing or warehouse receipt approval. Flow quantities are separate from settled output, stock and costs.', 'Công việc đã ghi nhận hoặc nghiệm thu đạt được tiếp tục lưu chuyển, thiếu vật tư vẫn được theo dõi. Bổ sung rồi đối soát hoặc quyết toán khi kết thúc. Phải xử lý hết trước khi kết thúc hoặc duyệt nhập kho. Số lượng lưu chuyển tách biệt với sản lượng, tồn kho và chi phí đã quyết toán.'],
  'production.registration.unsettled': ['待结算', 'Awaiting settlement', 'Chờ quyết toán'],
  'production.registration.unsettledSaved': ['已登记，存在待处理问题；补齐后请核对结算。', 'Recorded with outstanding issues. Reconcile after replenishment.', 'Đã ghi nhận vấn đề cần xử lý. Đối soát sau khi bổ sung.'],
  'production.registration.reconcile': ['核对并结算', 'Reconcile and settle', 'Đối soát và quyết toán'],
  'production.registration.reconcileAll': ['统一核对并结算', 'Reconcile all pending records', 'Đối soát tất cả bản ghi chờ'],
  'production.registration.settled': ['已结算', 'Settled', 'Đã quyết toán'],
  'production.registration.stillPending': ['已核对，仍有待处理登记。', 'Reconciled; some records still need attention.', 'Đã đối soát, vẫn còn bản ghi cần xử lý.'],
  'production.registration.pendingCount': ['还有 {{count}} 条登记待结算或验收，处理完才能结束生产。', '{{count}} registrations await settlement or inspection before production can finish.', 'Còn {{count}} bản ghi chờ quyết toán hoặc nghiệm thu trước khi kết thúc.'],
  'production.registration.missing': ['还缺 {{quantity}} {{unit}}', 'Short by {{quantity}} {{unit}}', 'Còn thiếu {{quantity}} {{unit}}'],
  'production.registration.issue.material': ['材料不足', 'Material shortage', 'Thiếu vật tư'],
  'production.registration.issue.semi': ['半成品不足', 'Semi-finished shortage', 'Thiếu bán thành phẩm'],
  'production.registration.issue.predecessor': ['前序报工不足', 'Predecessor output shortage', 'Thiếu báo công trước'],
  'production.registration.issue.post_processing': ['后处理可登记次数不足', 'Insufficient post-processing allowance', 'Chưa đủ số lần hậu xử lý'],
  'production.operationPricesTab': ['工价列表', 'Operation Prices', 'Đơn giá công đoạn'],
  'production.refreshOperationPrices': ['刷新工价', 'Refresh Operation Prices', 'Làm mới đơn giá'],
  'production.operationPricesSnapshotHint': ['此处显示本生产单保存的工价，不会实时跟随单价表变动。刷新将按本单各工艺原绑定单价表的最新单价、币种及工序倍率更新，并重新核算本单历史报工工资。', 'These are the prices saved in this order; price table changes do not update them automatically. Refresh applies the latest prices, currencies and multipliers from each originally bound price table and recalculates historical wages for this order.', 'Đây là đơn giá đã lưu trong lệnh, không tự cập nhật khi bảng giá thay đổi. Làm mới áp dụng đơn giá, loại tiền và hệ số mới nhất từ từng bảng giá đã gắn ban đầu và tính lại lương ghi nhận trước đây của lệnh.'],
  'production.noOperationPrices': ['本生产单没有关联工序。', 'This order has no linked operations.', 'Lệnh này chưa liên kết công đoạn.'],
  'production.fixedMaterialPerRun': ['每次用量 {{quantity}} {{unit}}', 'Per run {{quantity}} {{unit}}', 'Mỗi lần {{quantity}} {{unit}}'],
  'production.fixedMaterialPlanned': ['预计用量 {{quantity}} {{unit}}', 'Planned use {{quantity}} {{unit}}', 'Lượng dự kiến {{quantity}} {{unit}}'],
  'production.fixedMaterialMaxRuns': ['按已领材料最多还可登记 {{count}} 次', 'Issued materials allow {{count}} more runs', 'Vật tư đã cấp cho phép thêm {{count}} lần'],
  'production.fixedMaterialPreview': ['本次固定耗料', 'Fixed consumption for this report', 'Vật tư cố định cho lần báo công này'],
  'production.fixedMaterialPreviewHint': ['提交后按次数自动扣减本单已领材料。', 'Submitting consumes the displayed quantities from materials already issued to this order.', 'Khi gửi, hệ thống trừ lượng hiển thị khỏi vật tư đã cấp cho lệnh này.'],
  'production.fixedMaterialBalance': ['已领余量 {{quantity}} {{unit}}', 'Issued balance {{quantity}} {{unit}}', 'Số dư đã cấp {{quantity}} {{unit}}'],
  'production.fixedMaterialThisRun': ['本次用量 {{quantity}} {{unit}}', 'This report uses {{quantity}} {{unit}}', 'Lần này dùng {{quantity}} {{unit}}'],
  'production.fixedMaterialShortage': ['缺料 {{quantity}} {{unit}}', 'Short by {{quantity}} {{unit}}', 'Thiếu {{quantity}} {{unit}}'],
  'production.fixedMaterialChanged': ['材料已停用，或单位、取整规则已变化。', 'The material is disabled or its unit or rounding rule has changed.', 'Vật tư đã bị tắt hoặc đã thay đổi đơn vị hay quy tắc làm tròn.'],
  'production.bomPlannedRequirement': ['配方需求', 'BOM requirement', 'Nhu cầu theo định mức'],
  'production.postProcessingPlannedRequirement': ['后处理需求', 'Post-processing requirement', 'Nhu cầu hậu xử lý'],
  'production.postProcessingConsumed': ['后处理耗料', 'Post-processing consumption', 'Vật tư đã dùng cho hậu xử lý'],
  'production.postProcessingMaterialCost': ['后处理材料成本', 'Post-processing material cost', 'Chi phí vật tư hậu xử lý'],
  'production.finishedOutputMaterialCost': ['成品批次材料成本', 'Finished batch material cost', 'Chi phí vật tư của các lô thành phẩm'],
  'production.totalConsumedMaterialCost': ['本单总耗料成本', 'Total material consumption cost', 'Tổng chi phí vật tư đã dùng của lệnh'],
  "production.stageReceiptCost": ["半成品入库及待入库成本", "Received and pending semi-finished cost", "Chi phí bán thành phẩm đã nhập và chờ nhập"],
  "production.stageReceiptErrorBalance": ["半成品入库数量超过本单可用余额。", "Receipt quantity exceeds the available semi-finished balance.", "Số lượng nhập vượt số dư bán thành phẩm khả dụng."],
  "production.stageReceiptErrorPending": ["仍有半成品待入库，请先由仓库批准或取消申请。", "Semi-finished receipts are pending. Have the warehouse approve them or cancel the requests first.", "Còn phiếu nhập bán thành phẩm chờ duyệt. Kho cần phê duyệt hoặc hủy yêu cầu trước."],
  "production.stageReceiptErrorSource": ["此批次有半成品入库申请，请先取消或作废入库单。", "This batch has semi-finished receipts. Cancel or void those receipts first.", "Lô này có phiếu nhập bán thành phẩm. Hãy hủy các phiếu trước."],
  "production.stageReceiptErrorChanged": ["半成品入库单已变化，请刷新后核对。", "The semi-finished receipt has changed. Refresh and review it.", "Phiếu nhập bán thành phẩm đã thay đổi. Hãy làm mới và kiểm tra."],
  "production.stageReceiptErrorPermissions": ["已入库半成品作废需要单据纠正和仓库入库权限。", "Voiding a received semi-finished receipt requires correction and warehouse receipt permissions.", "Hủy phiếu đã nhập cần quyền sửa chứng từ và nhập kho."],
  "production.stageReceiptErrorProduct": ["半成品已停用或单位、取整规则已变化。", "The semi-finished item is disabled or its unit or rounding rule has changed.", "Bán thành phẩm đã tắt hoặc đơn vị, quy tắc làm tròn đã thay đổi."],
  "production.stageReceiptErrorQuantity": ["半成品入库数量必须大于零。", "Semi-finished receipt quantity must be positive.", "Số lượng nhập bán thành phẩm phải lớn hơn không."],

  "production.stageReceiptTitle": ["剩余半成品入库", "Remaining semi-finished receipts", "Nhập kho bán thành phẩm còn lại"],
  "production.stageReceiptHint": ["本单生产的剩余半成品可申请入库。申请后暂占本单余额，仓库批准后数量和成本转入库存；按来源批次拆单。待入库单须先处理才能结束生产。", "Request warehouse receipt of remaining semi-finished output. Requests reserve the order balance; approval transfers quantity and cost to inventory. Each source batch creates a separate receipt. Resolve pending receipts before finishing production.", "Yêu cầu nhập kho bán thành phẩm còn lại. Yêu cầu giữ số dư của lệnh; phê duyệt chuyển số lượng và chi phí vào kho. Mỗi lô nguồn tạo một phiếu riêng. Xử lý phiếu chờ trước khi kết thúc sản xuất."],
  "production.stageReceiptProduct": ["入库半成品", "Semi-finished item to receive", "Bán thành phẩm nhập kho"],
  "production.stageReceiptSelect": ["请选择有余额的半成品", "Select a semi-finished item with a balance", "Chọn bán thành phẩm còn số dư"],
  "production.stageReceiptQuantity": ["半成品入库数量", "Semi-finished receipt quantity", "Số lượng bán thành phẩm nhập kho"],
  "production.stageReceiptAll": ["填入全部余额", "Use full balance", "Dùng toàn bộ số dư"],
  "production.stageReceiptSubmit": ["申请半成品入库", "Request semi-finished receipt", "Yêu cầu nhập kho bán thành phẩm"],
  "production.stageReceiptSubmitted": ["已申请半成品入库，请由仓库批准。", "Semi-finished receipt requested. Warehouse approval is required.", "Đã yêu cầu nhập kho bán thành phẩm. Cần kho phê duyệt."],
  "production.stageReceiptEmpty": ["没有可申请入库的半成品余额。", "No semi-finished balance available for receipt.", "Không có số dư bán thành phẩm để nhập kho."],
  "production.stageReceiptCancel": ["取消半成品入库申请", "Cancel semi-finished receipt request", "Hủy yêu cầu nhập kho bán thành phẩm"],
  "production.stageReceiptVoid": ["作废半成品入库", "Void semi-finished receipt", "Hủy phiếu nhập kho bán thành phẩm"],
  "production.stageReceiptVoidReason": ["半成品入库作废原因", "Reason for voiding semi-finished receipt", "Lý do hủy nhập kho bán thành phẩm"],
  "production.stageReceiptVoidSave": ["确认作废入库单", "Confirm receipt void", "Xác nhận hủy phiếu nhập"],
  "production.stageReceiptVoidConfirm": ["作废后将从仓库扣回原数量和成本，恢复本单半成品余额；已结束的生产单将重新打开。确认作废？", "Void this receipt? Original quantity and cost will leave inventory and return to this order. A finished production order will reopen.", "Hủy phiếu này? Số lượng và chi phí gốc sẽ được trừ kho và trả về lệnh. Lệnh đã kết thúc sẽ mở lại."],
  "production.stageReceiptCancelConfirm": ["取消申请并恢复本单半成品可用余额？", "Cancel the request and restore the available semi-finished balance?", "Hủy yêu cầu và khôi phục số dư bán thành phẩm khả dụng?"],
  "production.stageReceiptVoided": ["半成品入库单已作废，本单余额已恢复。", "Semi-finished receipt voided. Order balance restored.", "Đã hủy phiếu nhập bán thành phẩm và khôi phục số dư lệnh."],

  'production.fractionRegistrationHint': ['数量可填小数或分数（如 1.5/3）。分子最多 4 位小数，分母为 1–9999 的整数。过程中保留精确分数，整单完结时按物料规则统一向上取整。', 'Enter decimals or fractions (such as 1.5/3). Numerators support up to 4 decimal places; denominators must be integers from 1 to 9999. Quantities remain exact during production and round up once per material when the order finishes.', 'Nhập số thập phân hoặc phân số (ví dụ 1.5/3). Tử số có tối đa 4 chữ số thập phân; mẫu số là số nguyên từ 1 đến 9999. Giữ phân số chính xác trong sản xuất và làm tròn lên theo vật tư khi kết thúc lệnh.'],
  'production.settledOutput': ['完结结算产量', 'Settled output', 'Sản lượng quyết toán'],
  'production.roundingAdjustment': ['完结取整差额', 'Final rounding adjustment', 'Chênh lệch làm tròn cuối lệnh'],
  'production.postProcessing': ['后处理工序', 'Post-processing operations', 'Công đoạn hậu xử lý'],
  'production.postProcessingPlannedMaterials': ['后处理工序计划备料', 'Planned materials for post-processing', 'Vật tư kế hoạch cho công đoạn hậu xử lý'],
  'production.postProcessingTables': ['后处理工序表', 'Post-processing tables', 'Bảng công đoạn hậu xử lý'],
  'production.postProcessingTablesHint': ['可逐道添加工序，也可导入整条后处理工艺路线；建生产单时选用整张表。', 'Add individual operations or import an entire post-processing route. Select the entire table when creating a production order.', 'Thêm từng công đoạn hoặc nhập toàn bộ quy trình hậu xử lý. Khi tạo lệnh sản xuất, hãy chọn cả bảng.'],
  'production.newPostProcessingTable': ['新建后处理工序表', 'New post-processing table', 'Tạo bảng công đoạn hậu xử lý'],
  'production.postProcessingTableName': ['工序表名称', 'Table name', 'Tên bảng công đoạn'],
  'production.postProcessingTableNote': ['工序表备注', 'Table note', 'Ghi chú bảng công đoạn'],
  'production.savePostProcessingTable': ['保存工序表', 'Save table', 'Lưu bảng công đoạn'],
  'production.editPostProcessingTable': ['编辑工序表', 'Edit table', 'Sửa bảng công đoạn'],
  'production.removePostProcessingTable': ['删除工序表', 'Delete table', 'Xóa bảng công đoạn'],
  'production.searchPostProcessingTables': ['搜索后处理工序表', 'Search post-processing tables', 'Tìm bảng công đoạn hậu xử lý'],
  'production.choosePostProcessingTable': ['选择后处理工序表', 'Select post-processing table', 'Chọn bảng công đoạn hậu xử lý'],
  'production.skipPostProcessingTable': ['跳过后处理', 'Skip post-processing', 'Bỏ qua hậu xử lý'],
  'production.totalMaterialRequirement': ['总需求量（含后处理）', 'Total requirement (incl. post-processing)', 'Tổng nhu cầu (gồm hậu xử lý)'],
  'production.noPostProcessingTables': ['没有匹配的后处理工序表。请在工艺路线页面配置或启用工序表。', 'No matching post-processing tables. Configure or enable a table on the process routes page.', 'Không có bảng phù hợp. Hãy cấu hình hoặc bật bảng trên trang quy trình công nghệ.'],
  'production.noPostProcessingTableSelected': ['不使用后处理工序表', 'No post-processing table', 'Không dùng bảng công đoạn hậu xử lý'],
  'production.clearPostProcessingTable': ['取消选用工序表', 'Clear selected table', 'Bỏ chọn bảng công đoạn'],
  'production.postProcessingTableSnapshot': ['可选。保存后，工序、成品数量系数、单价和固定用料会作为本单快照保留。', 'Optional. Saving captures the operations, units per run, rates and fixed materials in this order.', 'Không bắt buộc. Khi lưu, lệnh giữ nguyên công đoạn, số lượng mỗi lần, đơn giá và vật tư cố định.'],
  'production.postProcessingSavedSnapshot': ['此处显示建单时保存的后处理工序，不随工序表变更。', 'These operations were captured when the order was created and do not change with the table.', 'Các công đoạn được lưu khi tạo lệnh và không thay đổi theo bảng.'],
  'production.legacyPostProcessingNotInherited': ['此 BOM 曾配置后处理，新建生产单不会自动沿用，请按需选择工序表。', 'This BOM has a legacy setup that new orders do not inherit. Select a table if needed.', 'BOM này có cấu hình cũ mà lệnh mới không kế thừa. Hãy chọn bảng nếu cần.'],
  'production.deletePostProcessingTable': ['删除工序表「{{name}}」？已创建的生产单不受影响。', 'Delete the table “{{name}}”? Existing production orders are not affected.', 'Xóa bảng “{{name}}”? Các lệnh sản xuất đã tạo không bị ảnh hưởng.'],
  'production.addPostProcessing': ['添加后处理工序', 'Add post-processing operation', 'Thêm công đoạn hậu xử lý'],
  'production.importPostProcessingRoute': ['导入整条工艺路线', 'Import entire process route', 'Nhập toàn bộ quy trình'],
  'production.postProcessingRouteAlreadyAdded': ['这条路线的工序已全部添加。', 'All operations in this route have already been added.', 'Tất cả công đoạn của quy trình này đã được thêm.'],
  'production.postProcessingRouteSkipAdded': ['导入时会跳过已添加的工序，保留原设置。', 'Import skips operations already added and keeps their settings.', 'Khi nhập, các công đoạn đã thêm sẽ được bỏ qua và giữ nguyên cấu hình.'],
  'production.postProcessingRouteLimit': ['整条导入会超过工序表上限（{{max}} 道），可改为逐道选择。', 'Importing the entire route would exceed the table limit of {{max}} operations. Select operations individually instead.', 'Nhập toàn bộ quy trình sẽ vượt quá giới hạn {{max}} công đoạn của bảng. Hãy chọn từng công đoạn.'],
  'production.removePostProcessing': ['移除后处理工序', 'Remove post-processing operation', 'Xóa công đoạn hậu xử lý'],
  'production.noPostProcessing': ['没有匹配的已启用后处理工艺。', 'No matching enabled post-processing routes.', 'Không có quy trình hậu xử lý đang bật phù hợp.'],
  'production.productCoefficient': ['每次处理成品数量', 'Finished units per run', 'Số thành phẩm mỗi lần xử lý'],
  'production.productCoefficientInvalid': ['每次处理成品数量须为正数，最多 4 位小数。', 'Enter a positive quantity with up to four decimal places.', 'Nhập số lượng dương với tối đa bốn chữ số thập phân.'],
  'production.bomPostProcessingHint': ['选择后处理工序后自动带入绑定材料，填写每单位成品所需用量，支持 1/100 等分数。系统根据工序每次用料自动计算领料数量和次数，无需填写成品系数；成品登记不扣这些材料。', 'Select operations to bring in their bound materials, then enter material use per finished unit, including fractions such as 1/100. Material use per run determines requirements and run limits automatically; finished output does not consume these materials.', 'Chọn công đoạn để tự điền vật tư liên kết và nhập lượng dùng cho mỗi đơn vị thành phẩm. Hỗ trợ phân số như 1/100; số lần và nhu cầu tự tính theo vật tư mỗi lần. Chỉ trừ vật tư khi báo công hậu xử lý.'],
  'production.bomPostProcessingInherited': ['后处理工序和材料用量已从 BOM 自动带入，保存生产单后固定为本单快照。', 'Operations and material use come from the BOM and are saved as this order’s snapshot.', 'Công đoạn và lượng vật tư tự lấy từ BOM và được lưu cố định theo lệnh này.'],
  'production.bomPostProcessingAutomatic': ['次数按材料用量自动计算', 'Runs calculated from material use', 'Số lần tự tính theo lượng vật tư'],
  'production.bomPostProcessingUnbound': ['工序未绑定材料', 'Operation has no bound materials', 'Công đoạn chưa liên kết vật tư'],
  'production.bomPostProcessingNoMaterials': ['该工序在「工艺路线」中未绑定材料。如需按材料用量（如每条电线 1/100 个纸箱）自动计算，请先在「工艺路线」中为该工序添加固定材料并设置每次用量（如 1 个），保存后再重新在此处添加工序。', 'This operation has no materials bound in Process Routes. To calculate runs from material use (e.g. 1/100 carton per wire), please add fixed materials (e.g. 1 carton per run) in Process Routes first, then re-add the operation here.', 'Công đoạn này chưa liên kết vật tư trong Quy trình. Để tự tính theo lượng vật tư (như 1/100 thùng/dây), vui lòng thêm vật tư cố định (như 1 thùng/lần) trong Quy trình trước rồi thêm lại công đoạn tại đây.'],
  'production.bomPostMaterialRate': ['每单位成品用量 {{quantity}} {{unit}}', 'Per finished unit {{quantity}} {{unit}}', 'Mỗi đơn vị thành phẩm {{quantity}} {{unit}}'],
  'production.bomPostProcessingUnit': ['每次对应 1 {{unit}} 成品', 'Each run handles 1 {{unit}} of finished goods', 'Mỗi lần xử lý 1 {{unit}} thành phẩm'],
  'production.bomPostMaterialQuantity': ['每单位成品用量', 'Material use per finished unit', 'Lượng vật tư mỗi đơn vị thành phẩm'],
  'production.postProcessingPlanHint': ['为每道工序填写每次处理的成品数量，以及每种固定材料的每次用量。材料从所选工艺带入，用量不设默认值。', 'Enter the finished units per run and the quantity per run for each fixed material. Materials come from the selected route; quantities have no default.', 'Nhập số thành phẩm mỗi lần và lượng mỗi lần của từng vật tư cố định. Vật tư lấy từ quy trình đã chọn; lượng dùng không có mặc định.'],
  'production.postProcessingMaterialPerRun': ['每次用量', 'Quantity per run', 'Lượng mỗi lần'],
  'production.postProcessingMaterialInvalid': ['请填写 {{name}} 的每次用量（须为正数，最多 4 位小数）。', 'Enter a positive quantity per run for {{name}} with up to 4 decimal places.', 'Nhập lượng mỗi lần dương cho {{name}}, tối đa 4 chữ số thập phân.'],
  'production.postProcessingMaterialWhole': ['{{name}} 的每次用量须为整数。', 'The quantity per run for {{name}} must be a whole number.', 'Lượng mỗi lần của {{name}} phải là số nguyên.'],
  'production.postProcessingEstimate': ['预计 {{count}} 次', 'Estimated {{count}} runs', 'Dự kiến {{count}} lần'],
  'production.postProcessingReportHint': ['次数按实际有效成品产量累计计算。成品生产中向下取整，成品生产完成后向上取整。', 'Run limits use total valid finished output. They round down during production and round up once finished output is complete.', 'Giới hạn số lần dựa trên tổng sản lượng thành phẩm hợp lệ. Làm tròn xuống khi sản xuất và làm tròn lên khi hoàn thành thành phẩm.'],
  'production.postProcessingInteger': ['后处理报工须填写正整数次数。', 'Enter a positive whole number of runs.', 'Nhập số lần thực hiện là số nguyên dương.'],
  'production.postProcessingGap': ['{{name}}还需 {{count}} 次', '{{name}} needs {{count}} more runs', '{{name}} còn cần {{count}} lần'],
  'production.postProcessingAvailable': ['当前可登记上限', 'Current reporting limit', 'Giới hạn ghi nhận hiện tại'],
  'production.postProcessingFinal': ['最终应完成次数', 'Final required runs', 'Số lần yêu cầu cuối cùng'],
  'production.postProcessingWaiting': ['等待成品产出', 'Waiting for finished output', 'Chờ sản lượng thành phẩm'],
  'production.postProcessingCaughtUp': ['当前可登记次数已完成', 'Current available runs completed', 'Đã hoàn thành số lần hiện có'],
  'production.postProcessingComplete': ['后处理已完成', 'Post-processing complete', 'Đã hoàn thành hậu xử lý'],
  'production.outputIncomplete': ['成品生产尚未完成。达到计划产量或确认成品生产完成后，才能结束生产。', 'Finish production after output reaches the plan or you confirm finished output is complete.', 'Kết thúc sản xuất sau khi đạt kế hoạch hoặc xác nhận hoàn thành thành phẩm.'],
  'production.confirmOutputCompletion': ['确认成品生产完成', 'Confirm finished output is complete', 'Xác nhận hoàn thành thành phẩm'],
  'production.revokeOutputCompletion': ['撤销成品生产完成确认', 'Revoke output completion confirmation', 'Hủy xác nhận hoàn thành thành phẩm'],
  'production.confirmOutputCompletionPrompt': ['当前产量未达到计划。确认后将按实际产量释放尾数的后处理次数，并停止新增成品产出。继续？', 'Output is below plan. Confirmation rounds up the post-processing limits using actual output and closes finished output reporting. Continue?', 'Sản lượng dưới kế hoạch. Xác nhận sẽ làm tròn lên giới hạn hậu xử lý theo sản lượng thực tế và đóng ghi nhận thành phẩm. Tiếp tục?'],
  'production.revokeOutputCompletionPrompt': ['撤销后可继续登记成品，后处理次数将按当前有效产量重新计算。继续？', 'Revocation reopens finished output reporting and recalculates post-processing limits using current valid output. Continue?', 'Hủy xác nhận sẽ mở lại ghi nhận thành phẩm và tính lại giới hạn hậu xử lý theo sản lượng hợp lệ hiện tại. Tiếp tục?'],
  'production.outputCompletionConfirmed': ['已确认成品生产完成', 'Finished output confirmed complete', 'Đã xác nhận hoàn thành thành phẩm'],
  'production.outputCompletionRevoked': ['已撤销成品生产完成确认', 'Output completion confirmation revoked', 'Đã hủy xác nhận hoàn thành thành phẩm'],
  'production.outputRegistrationLocked': ['成品生产已确认完成，请先撤销确认再登记成品。', 'Finished output was confirmed complete. Revoke the confirmation to report more output.', 'Đã xác nhận hoàn thành thành phẩm. Hủy xác nhận để ghi thêm thành phẩm.'],
  'production.postProcessingRemaining': ['剩余可登记', 'Remaining to report', 'Còn có thể ghi nhận'],
  'production.sharedSemiFinished': ['共用半成品', 'Shared semi-finished product', 'Bán thành phẩm dùng chung'],
  'production.poolHint': ['只登记本次实际产量和耗料，用途由后续生产实际领用时确定。共用余额仅限本生产单，不计入仓库库存。', 'Record actual output and inputs. Usage is determined when subsequent production consumes it. The shared balance belongs to this order, not warehouse stock.', 'Ghi sản lượng và tiêu hao thực tế. Xác định mục đích khi công đoạn sau sử dụng. Số dư dùng chung chỉ thuộc lệnh này, không phải tồn kho.'],
  'production.poolUsage': ['查看实际领用去向', 'View actual usage', 'Xem nơi sử dụng thực tế'],
  'production.poolUnused': ['尚未领用', 'Not yet consumed', 'Chưa sử dụng'],
  'production.poolBatchNote': ['线盘号／批次备注', 'Reel number / batch note', 'Số cuộn / ghi chú lô'],
  "production.supplyAllocation": ["库存领用 {{stock}} {{unit}} · 本单生产 {{produce}} {{unit}}", "From stock {{stock}} {{unit}} · Produce {{produce}} {{unit}}", "Lấy từ kho {{stock}} {{unit}} · Sản xuất {{produce}} {{unit}}"],
  "production.supplyReviewBeforeSave": ["已重新测算，请核对用料后再次保存。", "Recalculated. Review materials before saving again.", "Đã tính lại. Kiểm tra nguyên liệu rồi lưu lại."],
  "production.supplyTitle": ["本次半成品用料安排", "Subassembly supply for this order", "Cấp bán thành phẩm cho lệnh này"],
  "production.supplyHint": ["按本次生产选择现做、领用库存或部分领用库存。库存仅供参考，仓库确认发料后才扣减；有多份配方时请明确选择。", "Choose production, stock, or a combination. Stock is deducted only after warehouse issue confirmation. Select the recipe explicitly.", "Chọn sản xuất, dùng tồn kho hoặc kết hợp. Chỉ trừ kho khi xác nhận cấp. Chọn rõ công thức."],
  "production.supplyDemand": ["本层需求 {{required}} {{unit}} · 当前库存 {{stock}} {{unit}}", "Required {{required}} {{unit}} · Stock {{stock}} {{unit}}", "Cần {{required}} {{unit}} · Tồn {{stock}} {{unit}}"],
  "production.supplySource": ["用料来源", "Supply source", "Nguồn cấp"],
  "production.supplySourceLabel": ["{{name}}［{{path}}］用料来源", "{{name}} [{{path}}] supply source", "Nguồn cấp {{name}} [{{path}}]"],
  "production.supplyProduce": ["本单生产", "Produce in this order", "Sản xuất trong lệnh"],
  "production.supplyStock": ["使用库存", "Use stock", "Dùng tồn kho"],
  "production.supplyPartial": ["部分使用库存", "Use stock for part", "Dùng một phần tồn kho"],
  "production.supplyRecipe": ["本次生产配方", "Recipe for this order", "Công thức lệnh này"],
  "production.supplyRecipeLabel": ["{{name}}［{{path}}］本次生产配方", "{{name}} [{{path}}] recipe", "Công thức {{name}} [{{path}}]"],
  "production.supplyChooseRecipe": ["请选择下级配方", "Select child recipe", "Chọn công thức con"],
  "production.supplyStockQuantity": ["库存领用数量", "Quantity from stock", "Số lượng lấy từ kho"],
  "production.supplyStockQuantityLabel": ["{{name}}［{{path}}］库存领用数量", "{{name}} [{{path}}] stock quantity", "Số lượng tồn kho {{name}} [{{path}}]"],
  "production.supplyRecalculateHint": ["数量或用料安排已变化，请重新测算后保存。", "Quantity or supply changed. Recalculate before saving.", "Số lượng hoặc nguồn cấp đã đổi. Tính lại trước khi lưu."],
  "production.supplyRecalculate": ["重新测算用料", "Recalculate materials", "Tính lại nguyên liệu"],
  "production.supplySnapshotHint": ["按本次用料安排展开，库存领用与本单生产分别保存，后续配方修改不影响本单。", "Expanded using this order’s supply choices, saved independently of later recipe edits.", "Triển khai theo nguồn cấp của lệnh, không bị ảnh hưởng khi sửa công thức."],
  "production.supplyBomHint": ["下级配方关联（可选）", "Child recipe reference (optional)", "Liên kết công thức con (tùy chọn)"],
  "production.supplyBomDescription": ["BOM 只维护配方与下级配方关联；现做或领库存在创建生产单时选择。现有关联作为建单默认值。", "BOMs define ingredients and optional child recipes. Choose production or stock when creating an order. Existing references provide defaults.", "BOM định nghĩa thành phần và công thức con. Chọn sản xuất hoặc tồn kho khi tạo lệnh."],
  "production.supplyRemoveReference": ["取消下级配方关联", "Remove child recipe reference", "Bỏ liên kết công thức con"],

  "production.listHint": ["查看进度、处理待办与登记产量。", "Track progress, handle pending tasks and register output.", "Theo dõi tiến độ, xử lý việc chờ và ghi nhận sản lượng."],
  "production.changeFinishedProduct": ["更换成品", "Change finished product", "Đổi thành phẩm"],
  "production.calculationAndUsageHelp": ["计算与分数说明", "Calculation and fraction help", "Hướng dẫn tính hao hụt và phân số"],
  "production.bomsCount": ["份配方", " recipes", " công thức"],
  "production.shortageOnly": ["只看缺料", "Shortages only", "Chỉ xem thiếu"],
  "production.moreActions": ["更多操作", "More actions", "Thao tác khác"],
  "production.nextSteps": ["当前待办", "Next steps", "Việc cần làm"],
  "production.next_draft": ["确认计划和生产指派后，即可开始生产。", "Check the plan and assignments, then start production.", "Kiểm tra kế hoạch và phân công, sau đó bắt đầu sản xuất."],
  "production.next_awaiting_materials": ["等待仓库发料，确认领料后即可登记生产。", "Awaiting warehouse issue. Register production after materials are issued.", "Chờ kho cấp nguyên liệu. Ghi nhận sản xuất sau khi đã nhận nguyên liệu."],
  "production.next_in_progress": ["生产进行中，完成一批就登记一批。", "Production is in progress. Register each batch as it is completed.", "Đang sản xuất. Ghi nhận từng lô khi hoàn thành."],
  "production.next_completed": ["生产已结束，请核对入库和剩余材料。", "Production has ended. Check receipts and unused materials.", "Đã kết thúc sản xuất. Kiểm tra nhập kho và nguyên liệu còn lại."],
  "production.next_void": ["此单已作废，仅保留历史记录。", "This order is voided. Historical records remain available.", "Lệnh đã hủy. Vẫn có thể xem lịch sử."],
  "production.viewMaterialRequest": ["查看领退料", "View material requests", "Xem yêu cầu nguyên liệu"],
  "production.viewPendingReceipts": ["查看待入库", "View pending receipts", "Xem chờ nhập kho"],
  "production.materialRequestPending": ["有领退料申请等待仓库处理。", "Material requests await warehouse approval.", "Có yêu cầu nhận hoặc trả nguyên liệu chờ kho xử lý."],
  "production.receiptPendingHint": ["待仓库入库 {{quantity}} {{unit}}", "Awaiting receipt: {{quantity}} {{unit}}", "Chờ nhập kho: {{quantity}} {{unit}}"],
  "production.stageReceiptsPending": ["半成品待入库 {{count}} 单", "Pending semi-finished receipts: {{count}}", "Phiếu nhập bán thành phẩm chờ duyệt: {{count}}"],
  "production.unrequestedPlan": ["计划尚未申领", "Planned but not yet requested", "Chưa yêu cầu theo kế hoạch"],
  "production.finishWhenReady": ["全部生产任务结束后，可结束此单；已登记批次仍可办理入库。", "End this order when all production is done. Registered batches can still be received.", "Kết thúc lệnh khi hoàn tất sản xuất. Các lô đã ghi nhận vẫn có thể nhập kho."],
  "production.finishRequirements": ["至少登记一批成品，并处理完待审批的领退料申请后，才能结束生产。", "Register at least one finished batch and resolve pending material requests before ending production.", "Ghi nhận ít nhất một lô thành phẩm và xử lý yêu cầu nguyên liệu còn chờ trước khi kết thúc."],
  "production.orderInformation": ["单据资料与操作记录", "Order information and audit", "Thông tin lệnh và nhật ký"],
  "production.calculationDetails": ["查看用量计算规则", "Usage calculation rules", "Quy tắc tính tiêu hao"],
  "production.outputProgress": ["产量完成进度", "Output progress", "Tiến độ sản lượng"],
  "production.productProgress": ["产品与半成品进度", "Product and subassembly progress", "Tiến độ thành phẩm và bán thành phẩm"],
  "production.processDiagram": ["查看工艺关系图", "View process diagram", "Xem sơ đồ quy trình"],
  "production.quickFilters": ["生产单快捷筛选", "Quick order filters", "Lọc nhanh lệnh sản xuất"],
  "production.searchProgress": ["搜索产品、半成品或工序", "Search products, subassemblies or operations", "Tìm sản phẩm, bán thành phẩm hoặc công đoạn"],
  "production.suppliesProduct": ["用于 {{name}}", "Supplies {{name}}", "Dùng cho {{name}}"],
  "production.operationsAndRegistration": ["工序进度与登记（{{count}}）", "Operations and registration ({{count}})", "Công đoạn và ghi nhận ({{count}})"],
  "production.operationHistory": ["查看工序记录", "View operation records", "Xem lịch sử công đoạn"],

  "production.registrationPermissionDescription": ["仅查看派给所属生产组或本人的生产单，并登记产量和耗料", "View orders assigned to your group or you, and register output and material usage.", "Xem lệnh giao cho tổ hoặc cá nhân bạn và ghi nhận sản lượng, tiêu hao nguyên liệu."],
  "production.editRegistrationPermission": ["编辑员工登记信息", "Edit employee production registrations", "Chỉnh sửa ghi nhận sản xuất của nhân viên"],
  "production.editRegistrationPermissionDescription": ["在有权查看的生产单中调整待结算产出的用料和差异原因，或更正尚未验收或结算的后处理登记次数", "On orders you can access, edit material use and variance reasons for output awaiting settlement, or correct post-processing run counts before inspection or settlement.", "Trong các lệnh được quyền xem, điều chỉnh lượng vật tư và lý do chênh lệch của sản lượng chờ quyết toán, hoặc sửa số lần hậu xử lý trước khi nghiệm thu hoặc quyết toán."],
  "production.editRegistrationPermissionRequired": ["需要编辑员工登记信息权限。", "Permission to edit employee production registrations is required.", "Cần quyền chỉnh sửa ghi nhận sản xuất của nhân viên."],
  "production.manageAssignments": ["生产指派", "Production assignments", "Phân công sản xuất"],
  "production.assignProductionUsers": ["指派生产人员", "Assign people", "Phân công nhân viên"],
  "production.assignedUsers": ["指派人员：", "Assigned people: ", "Nhân viên được phân công: "],
  "production.assignmentsUpdated": ["生产指派已更新。", "Production assignments updated.", "Đã cập nhật phân công sản xuất."],
  "production.multipleAssignmentHint": ["可同时选择多个生产组和个人；个人需具有生产管理或生产登记权限。", "Select multiple groups and people. People need production management or registration permission.", "Chọn nhiều tổ và nhân viên. Nhân viên cần quyền quản lý hoặc ghi nhận sản xuất."],
  "production.appendAssignmentHint": ["生产已开始，可追加多个生产组或个人，已有指派将保留。", "Production has started. Add groups or people; existing assignments are retained.", "Đã bắt đầu sản xuất. Có thể thêm tổ hoặc nhân viên; giữ nguyên phân công hiện có."],
  "production.noAssignedOrders": ["暂无派给本组或本人的生产单。", "No orders assigned to your group or you.", "Chưa có lệnh giao cho tổ hoặc cá nhân bạn."],
  "production.invalidAssignedGroups": ["请选择有效且不重复的生产组。", "Select valid groups without duplicates.", "Chọn các tổ hợp lệ và không trùng lặp."],
  "production.invalidAssignedUsers": ["请选择有效且不重复的生产人员。", "Select valid people without duplicates.", "Chọn nhân viên hợp lệ và không trùng lặp."],
  "production.unavailableAssignee": ["生产人员不存在、已停用或没有生产权限。", "The person is unavailable or lacks production permission.", "Nhân viên không tồn tại, đã ngừng hoạt động hoặc thiếu quyền sản xuất."],
  "production.explicitAssignmentRequired": ["请选择生产组或生产人员，或明确取消派工。", "Select groups or people, or explicitly clear assignments.", "Chọn tổ hoặc nhân viên, hoặc xóa phân công một cách rõ ràng."],
  "production.assignOpenOrdersOnly": ["仅未结束的生产单可以派工。", "Only open orders can be assigned.", "Chỉ có thể phân công lệnh chưa kết thúc."],
  "production.appendOnlyAssignments": ["已开始的生产单仅支持追加指派，不能移除原有生产组或人员。", "Started orders only allow adding assignments. Existing groups and people must be retained.", "Lệnh đã bắt đầu chỉ cho phép thêm phân công. Phải giữ nguyên tổ và nhân viên hiện có."],
  "production.notAssigned": ["生产单不存在或未指派给当前用户。", "Order not found or not assigned to you.", "Không tìm thấy lệnh hoặc lệnh chưa được giao cho bạn."],
  "production.invalidOperationAssignee": ["仅可选择本人或本单已指派的有效员工。", "Select yourself or an active employee assigned to this order.", "Chọn chính bạn hoặc nhân viên đang hoạt động được giao lệnh này."],
  "production.materialLedger": ["生产物料台账", "Production material ledger", "Sổ nguyên liệu sản xuất"],
  "production.collapseLedgerDetails": ["收起详情 {{v0}}", "Collapse details {{v0}}", "Thu gọn chi tiết {{v0}}"],
  "production.materialDocumentHistory": ["领退料单据", "Material issue and return documents", "Chứng từ nhận và trả nguyên liệu"],
  "production.finalProductUsage": ["计入最终成品的耗料", "Usage attributed to finished products", "Tiêu hao tính vào thành phẩm"],
  "production.ledgerStageUsageHint": ["台账中的已用为各层实际消耗；下方差异按计入最终成品的耗料核算。", "Used in the ledger is actual consumption across all levels. Variances below use consumption attributed to finished products.", "Đã dùng trong sổ là tiêu hao thực tế ở mọi cấp. Chênh lệch bên dưới dựa trên tiêu hao tính vào thành phẩm."],
  "production.detailSections": ["生产单详情分区", "Production order sections", "Các phần lệnh sản xuất"],
  "production.overviewTab": ["概览", "Overview", "Tổng quan"],
  "production.progressTab": ["生产进度", "Production progress", "Tiến độ sản xuất"],
  "production.materialsTab": ["物料", "Materials", "Nguyên liệu"],
  "production.recordsTab": ["完工与入库", "Completion & receipts", "Hoàn thành và nhập kho"],
  "production.noCompletionRecords": ["暂无完工或入库记录。", "No completion or receipt records yet.", "Chưa có bản ghi hoàn thành hoặc nhập kho."],
  "production.noProcessProgress": ["此生产单使用整单登记，暂无工序进度。", "This order uses whole-order registration and has no operation progress.", "Lệnh này ghi nhận toàn bộ, chưa có tiến độ công đoạn."],
  "production.noRecipeSnapshot": ["此历史生产单未保存配方结构，请在物料页签查看用料。", "This historical order has no recipe structure snapshot. See the Materials tab for usage.", "Lệnh cũ này không lưu cấu trúc công thức. Xem nguyên liệu tại thẻ Nguyên liệu."],
  "production.horizontalTree": ["配方横向树状图", "Horizontal recipe tree", "Sơ đồ cây công thức ngang"],
  "production.horizontalTreeHint": ["从左到右查看成品、半成品与原料；可横向滚动，点击物料查看详情。", "Read products, subassemblies and materials from left to right. Scroll horizontally and select a material for details.", "Xem thành phẩm, bán thành phẩm và nguyên liệu từ trái sang phải. Cuộn ngang và chọn nguyên liệu để xem chi tiết."],
  "production.overIssued": ["超申请已发", "Issued above request", "Đã cấp vượt yêu cầu"],
  "production.overPlanIssued": ["超计划已领", "Issued above plan", "Đã nhận vượt kế hoạch"],
  "production.currentOverIssueHint": ["本次超出待发 {{quantity}} {{unit}}，未用材料可走退料。", "This issue exceeds the remaining request by {{quantity}} {{unit}}. Unused materials can be returned.", "Lần cấp này vượt phần chờ cấp {{quantity}} {{unit}}. Có thể trả lại nguyên liệu chưa dùng."],
  "production.confirmOverIssue": ["以下材料将超量发出：\n{{items}}\n请核对整袋出库数量，未用材料后续退料。", "The following materials exceed the remaining request:\n{{items}}\nCheck the full-bag quantities. Return unused materials later.", "Các nguyên liệu sau sẽ được cấp vượt yêu cầu:\n{{items}}\nKiểm tra số lượng xuất nguyên bao. Trả lại nguyên liệu chưa dùng sau."],
  "production.initialPartialRequestHint": ["按本次需要填写领料数量，支持整袋超计划申请；仓库可分次或超量发料，未用材料后续退料。", "Enter the quantities needed, including full bags above plan. The warehouse can issue in parts or above the request; return unused materials later.", "Nhập lượng cần nhận, có thể yêu cầu nguyên bao vượt kế hoạch. Kho có thể cấp từng phần hoặc vượt yêu cầu; trả lại phần chưa dùng sau."],
  "production.applicationQuantity": ["申请数量", "Requested quantity", "Số lượng yêu cầu"],
  "production.confirmCloseRemaining": ["确认关闭剩余待发", "Confirm closing remainder", "Xác nhận đóng phần còn lại"],
  "production.remainingRequestClosed": ["{{number}} 剩余待发已关闭，已发材料及库存记录保留。", "Remaining request {{number}} closed; issued materials and inventory records are retained.", "Đã đóng phần còn lại của {{number}}; giữ nguyên nguyên liệu đã cấp và lịch sử kho."],
  "production.partiallyIssued": ["部分已发", "Partially issued", "Đã cấp một phần"],
  "production.fullyIssued": ["全部已发", "Fully issued", "Đã cấp đủ"],
  "production.requestClosed": ["已关闭", "Closed", "Đã đóng"],
  "production.pendingIssue": ["待发数量", "Pending issue", "Số lượng chờ cấp"],
  "production.closedQuantity": ["已关闭数量", "Closed quantity", "Số lượng đã đóng"],
  "production.currentIssue": ["本次实发", "Issue this time", "Cấp lần này"],
  "production.currentIssueFor": ["{{name}}本次实发数量", "{{name}} quantity to issue", "Số lượng cấp lần này: {{name}}"],
  "production.issueHistory": ["发料记录", "Issue history", "Lịch sử cấp nguyên liệu"],
  "production.closeRemaining": ["关闭剩余待发", "Close remaining request", "Đóng phần chờ cấp"],
  "production.enterIssueQuantity": ["请至少填写一种材料的本次实发数量。", "Enter an issue quantity for at least one material.", "Nhập số lượng cấp cho ít nhất một nguyên liệu."],
  "production.confirmCurrentIssue": ["确认申请 {{number}} 的本次实发数量？仅扣减本次实际发出的材料库存，剩余数量可后续继续发料。", "Confirm this issue for {{number}}? Only the quantities issued now are deducted. Remaining materials can be issued later.", "Xác nhận cấp lần này cho {{number}}? Chỉ trừ kho số lượng thực cấp lần này. Phần còn lại có thể cấp sau."],
  "production.issueMaterials": ["领料", "Issue materials", "Nhận nguyên liệu"],
  "production.netPlannedRequirement": ["计划需求（不含损耗）", "Planned requirement (excluding loss)", "Nhu cầu kế hoạch (không hao hụt)"],
  "production.plannedRequirement": ["计划需求", "Planned requirement", "Nhu cầu kế hoạch"],
  "production.requestedQuantity": ["累计申请", "Total requested", "Tổng đã yêu cầu"],
  "production.partialIssueProductionHint": ["材料已部分领用，可按已领余额登记生产；剩余待发材料可继续前往仓库领取。", "Materials are partially issued. Register production within the issued balance and collect the remaining request from the warehouse.", "Đã nhận một phần nguyên liệu. Ghi nhận sản xuất trong số dư đã nhận và tiếp tục nhận phần còn lại tại kho."],
  "production.issuedMaterialMustBeWhole": ["本次实发数量须符合材料整单位规则。", "Issue quantities must follow the material whole-unit rule.", "Số lượng cấp phải tuân theo quy tắc đơn vị nguyên."],
  "production.standardLossRateSupportsAtMost6Decimal": [
    "标准损耗率最多 6 位小数。",
    "Standard loss rate supports at most 6 decimal places.",
    "Tỷ lệ hao hụt tiêu chuẩn có tối đa 6 chữ số thập phân."
  ],
  "production.approximately": [
    "折合约",
    "Approximately ",
    "Xấp xỉ "
  ],
  "production.calculatedUsingTheOriginalFraction": [
    "，按原分数测算。",
    ", calculated using the original fraction.",
    ", tính theo phân số gốc."
  ],
  "production.standardInputIncludingLoss": [
    "含损耗标准投入",
    "Standard input including loss",
    "Đầu vào tiêu chuẩn gồm hao hụt"
  ],
  "production.forTheBaseOutput": [
    "（对应基准产量）。",
    "(for the base output).",
    "(tương ứng sản lượng cơ sở)."
  ],
  "production.scrap": [
    "废料",
    "Scrap",
    "Phế liệu"
  ],
  "production.material": [
    "材料",
    "Material",
    "Nguyên liệu"
  ],
  "production.finishedProduct": [
    "成品",
    "Finished product",
    "Thành phẩm"
  ],
  "production.addScrap": [
    "添加废料",
    "Add scrap",
    "Thêm phế liệu"
  ],
  "production.addMaterial": [
    "添加材料",
    "Add material",
    "Thêm nguyên liệu"
  ],
  "production.selectFinishedProduct": [
    "选择成品",
    "Select finished product",
    "Chọn thành phẩm"
  ],
  "production.noMaterialFoundForThisCodeCreateIts": [
    "未找到该编码的物料，请先建立物料档案。",
    "No material found for this code. Create its record first.",
    "Không tìm thấy vật tư theo mã này. Vui lòng tạo hồ sơ trước."
  ],
  "production.thisMaterialIsDisabledSelectAnActiveMaterial": [
    "该物料已停用，请选择已启用物料。",
    "This material is disabled. Select an active material.",
    "Vật tư này đã bị tắt. Vui lòng chọn vật tư đang hoạt động."
  ],
  "production.search": [
    "搜索{{v0}}",
    "Search {{v0}}",
    "Tìm {{v0}}"
  ],
  "production.searchByNameCodeOrSpecification": [
    "搜索{{v0}}名称、编码或规格",
    "Search {{v0}} by name, code or specification",
    "Tìm {{v0}} theo tên, mã hoặc quy cách"
  ],
  "production.byBarcode": [
    "按条码",
    "By barcode",
    "Theo mã vạch"
  ],
  "production.add": [
    "添加",
    "Add",
    "Thêm"
  ],
  "production.select": [
    "选择",
    "Select",
    "Chọn"
  ],
  "production.scan": [
    "扫码{{v0}}",
    "Scan {{v0}}",
    "Quét {{v0}}"
  ],
  "production.scan2": [
    "扫码",
    "Scan",
    "Quét mã"
  ],
  "production.noSpecification": [
    "无规格",
    "No specification",
    "Không có quy cách"
  ],
  "production.noMatchingActiveMaterials": [
    "没有匹配的已启用物料。",
    "No matching active materials.",
    "Không có vật tư đang hoạt động phù hợp."
  ],
  "production.previousMaterials": [
    "上一页物料",
    "Previous materials",
    "Vật tư trước"
  ],
  "production.nextMaterials": [
    "下一页物料",
    "Next materials",
    "Vật tư tiếp theo"
  ],
  "production.materialPlanning": [
    "备料测算",
    "Material planning",
    "Tính nhu cầu nguyên liệu"
  ],
  "production.backToBom": [
    "返回BOM",
    "Back to BOM",
    "Trở về BOM"
  ],
  "production.productionQuantity": [
    "生产数量（",
    "Production quantity (",
    "Số lượng sản xuất ("
  ],
  "production.productionQuantity2": [
    "生产数量",
    "Production quantity",
    "Số lượng sản xuất"
  ],
  "production.recalculate": [
    "重新测算",
    "Recalculate",
    "Tính lại"
  ],
  "production.calculate": [
    "开始测算",
    "Calculate",
    "Bắt đầu tính"
  ],
  "production.baseOutput": [
    "基准产量",
    "Base output",
    "Sản lượng cơ sở"
  ],
  "production.standardLossUses": [
    "。标准损耗采用",
    ". Standard loss uses ",
    ". Hao hụt tiêu chuẩn dùng "
  ],
  "production.thenScalesByProductionQuantityBaseOutputRounded": [
    "，再按生产数量 ÷ 基准产量折算，最终向上保留 4 位小数。",
    ", then scales by production quantity ÷ base output, rounded up to 4 decimal places.",
    ", sau đó nhân với số lượng sản xuất ÷ sản lượng cơ sở, làm tròn lên 4 chữ số thập phân."
  ],
  "production.materialRequirements": [
    "备料结果",
    "Material requirements",
    "Kết quả tính nguyên liệu"
  ],
  "production.stockReadAt": [
    "· 库存读取于",
    "· Stock read at ",
    "· Tồn kho đọc lúc "
  ],
  "production.materialPlanCsv": [
    "备料表-{{v0}}-{{v1}}.csv",
    "Material-plan-{{v0}}-{{v1}}.csv",
    "Ke-hoach-nguyen-lieu-{{v0}}-{{v1}}.csv"
  ],
  "production.exportMaterialPlan": [
    "导出备料表",
    "Export material plan",
    "Xuất kế hoạch nguyên liệu"
  ],
  "production.bomStructureCsv": [
    "BOM结构-{{v0}}.csv",
    "BOM-structure-{{v0}}.csv",
    "Cau-truc-BOM-{{v0}}.csv"
  ],
  "production.exportStructureDetails": [
    "导出结构明细",
    "Export structure details",
    "Xuất chi tiết cấu trúc"
  ],
  "production.expandedByGrossRequirementsIntermediateStockIsNot": [
    "按毛需求展开；中间半成品库存未抵扣。最终领料按各层选定配方计算。",
    "Expanded by gross requirements; intermediate stock is not deducted. Issues use each level's selected recipe.",
    "Triển khai theo nhu cầu gộp; không trừ tồn kho bán thành phẩm trung gian. Cấp nguyên liệu theo công thức đã chọn ở mỗi cấp."
  ],
  "production.recipeOrMaterialInformationChangedRecalculateBeforeCreating": [
    "配方或物料信息已变化，请重新测算后创建生产单；当前结果与导出仍保留原快照。",
    "Recipe or material information changed. Recalculate before creating an order; this result and its export retain the original snapshot.",
    "Thông tin công thức hoặc vật tư đã thay đổi. Hãy tính lại trước khi tạo lệnh; kết quả và bản xuất hiện tại vẫn giữ ảnh chụp cũ."
  ],
  "production.createProductionOrderForThisQuantity": [
    "按本次数量新建生产单",
    "Create production order for this quantity",
    "Tạo lệnh sản xuất theo số lượng này"
  ],
  "production.total": [
    "共",
    "Total ",
    "Tổng "
  ],
  "production.materials": [
    "种材料，",
    " materials, ",
    " loại nguyên liệu, "
  ],
  "production.shortages": [
    "种缺料。",
    " shortages.",
    " loại thiếu."
  ],
  "production.baseNetUsage": [
    "基准净用量",
    "Base net usage",
    "Định mức sử dụng ròng"
  ],
  "production.requiredQuantityIncludingLoss": [
    "本次需求（含损耗）",
    "Required quantity (including loss)",
    "Nhu cầu lần này (gồm hao hụt)"
  ],
  "production.bookStock": [
    "账面库存",
    "Book stock",
    "Tồn kho sổ sách"
  ],
  "production.shortageQuantity": [
    "缺料数量",
    "Shortage quantity",
    "Số lượng thiếu"
  ],
  "production.note": [
    "备注",
    "Note",
    "Ghi chú"
  ],
  "production.view": [
    "查看",
    "View ",
    "Xem "
  ],
  "production.sources": [
    "条来源",
    " sources",
    " nguồn"
  ],
  "production.standardLossRate": [
    "标准损耗率",
    "Standard loss rate",
    "Tỷ lệ hao hụt tiêu chuẩn"
  ],
  "production.resultsAndExportsRetainTheStockReadFor": [
    "结果与导出保留本次读取的账面库存，未预留或扣减库存。库存变化后请重新测算。",
    "Results and exports retain the stock read for this calculation. Stock is neither reserved nor deducted. Recalculate after stock changes.",
    "Kết quả và bản xuất giữ tồn kho tại thời điểm tính, không giữ chỗ hoặc trừ kho. Hãy tính lại khi tồn kho thay đổi."
  ],
  "production.thisBomHasUnsavedChangesLeave": [
    "BOM尚未保存，确定离开？",
    "This BOM has unsaved changes. Leave?",
    "BOM chưa được lưu. Bạn có muốn rời đi?"
  ],
  "production.copy": [
    "{{v0}}副本",
    "{{v0}} copy",
    "Bản sao {{v0}}"
  ],
  "production.bomSaved": [
    "BOM已保存。",
    "BOM saved.",
    "Đã lưu BOM."
  ],
  "production.editBom": [
    "编辑BOM",
    "Edit BOM",
    "Sửa BOM"
  ],
  "production.newBom": [
    "新建BOM",
    "New BOM",
    "Tạo BOM"
  ],
  "production.setBaseOutputAndMaterialUsageThenSave": [
    "配置基准产量和材料用量，保存后可按生产数量测算备料。",
    "Set base output and material usage, then save to calculate material requirements for production.",
    "Thiết lập sản lượng cơ sở và định mức nguyên liệu, sau đó lưu để tính nhu cầu sản xuất."
  ],
  "production.finishedProductAndRecipe": [
    "成品与配方",
    "Finished product and recipe",
    "Thành phẩm và công thức"
  ],
  "production.bomName": [
    "BOM 名称",
    "BOM name",
    "Tên BOM"
  ],
  "production.finishedProduct2": [
    "成品：",
    "Finished product: ",
    "Thành phẩm: "
  ],
  "production.productUnitChangedFrom": [
    "成品单位已从",
    "Product unit changed from ",
    "Đơn vị thành phẩm đã đổi từ "
  ],
  "production.to": [
    "改为",
    " to ",
    " sang "
  ],
  "production.verifyBaseOutputBeforeSaving": [
    "，请核对基准产量后保存。",
    ". Verify base output before saving.",
    ". Kiểm tra sản lượng cơ sở trước khi lưu."
  ],
  "production.selectAFinishedOrSemiFinishedProductOne": [
    "请选择成品或半成品，同一物料可以创建多份不同名称的 BOM。",
    "Select a finished or semi-finished product. One material can have multiple BOMs with different names.",
    "Chọn thành phẩm hoặc bán thành phẩm. Một vật tư có thể có nhiều BOM với tên khác nhau."
  ],
  "production.theFinishedProductCannotAlsoBeAnInput": [
    "成品不能与投入材料或废料相同，请先移除对应物料。",
    "The finished product cannot also be an input material or scrap. Remove the corresponding material first.",
    "Thành phẩm không được trùng với nguyên liệu đầu vào hoặc phế liệu. Hãy xóa vật tư tương ứng trước."
  ],
  "production.enableThisBom": [
    "启用此 BOM",
    "Enable this BOM",
    "Bật BOM này"
  ],
  "production.materialUsage": [
    "材料用量",
    "Material usage",
    "Định mức nguyên liệu"
  ],
  "production.added": [
    "已添加",
    "Added ",
    "Đã thêm "
  ],
  "production.types": [
    "种",
    " types",
    " loại"
  ],
  "production.enterTheNetMaterialsNeededToProduce": [
    "填写生产",
    "Enter the net materials needed to produce ",
    "Nhập định mức nguyên liệu ròng để sản xuất "
  ],
  "production.unitsOfFinishedProduct": [
    "单位成品",
    " units of finished product",
    " đơn vị thành phẩm"
  ],
  "production.materialsMayBeIssuedDirectlyOrExpandedUsing": [
    "所需的材料净用量。材料可直接领用，或指定下级配方继续展开。",
    ". Materials may be issued directly or expanded using a child recipe.",
    ". Có thể cấp trực tiếp nguyên liệu hoặc triển khai theo công thức cấp dưới."
  ],
  "production.standardLossCalculation": [
    "标准损耗计算方式",
    "Standard loss calculation",
    "Cách tính hao hụt tiêu chuẩn"
  ],
  "production.allMaterialsInThisBomUse": [
    "本张 BOM 全部材料采用",
    "All materials in this BOM use ",
    "Tất cả nguyên liệu trong BOM này dùng "
  ],
  "production.standardInput": [
    "，标准投入＝",
    "; standard input = ",
    "; đầu vào tiêu chuẩn = "
  ],
  "production.lossIsBasedOnNetUsageNetUsage": [
    "损耗率按净用量计算；例如净用量 90、损耗率 10%，需投入 99。",
    "Loss is based on net usage: net usage 90 and loss rate 10% require input 99.",
    "Hao hụt tính trên lượng ròng: lượng ròng 90, tỷ lệ 10% cần đầu vào 99."
  ],
  "production.lossIsBasedOnInputNetUsage90": [
    "损耗率按投入量计算；例如净用量 90、损耗率 10%，需投入 100。",
    "Loss is based on input: net usage 90 and loss rate 10% require input 100.",
    "Hao hụt tính trên đầu vào: lượng ròng 90, tỷ lệ 10% cần đầu vào 100."
  ],
  "production.standardLossMustBeAtLeast0And": [
    "标准损耗率范围 0%（含）至 100%（不含）。用量已含损耗时，请先核对净用量，避免重复计算。废料另按规则计算，不再加到投入量上。",
    "Standard loss must be at least 0% and below 100%. Check net usage if quantities already include loss. Scrap is calculated separately and is not added to input.",
    "Hao hụt tiêu chuẩn từ 0% đến dưới 100%. Kiểm tra lượng ròng nếu định mức đã gồm hao hụt để tránh tính trùng. Phế liệu tính riêng, không cộng vào đầu vào."
  ],
  "production.usageSupportsDecimalsOrFractionsEG1": [
    "用量支持小数或分数，如 1/40 表示每 40 件成品分摊 1 份材料（基准产量为 1 时）。分子最多 4 位小数，分母为 1–9999 的整数，例如 1.5/40。分数按原比例测算，不自动按整箱取整；实际耗料在生产完工时核对。",
    "Usage supports decimals or fractions, e.g. 1/40 means one unit of material per 40 products when base output is 1. Numerators support up to 4 decimal places; denominators must be integers from 1 to 9999, e.g. 1.5/40. Fractions retain their ratio without rounding to full boxes. Verify actual usage on completion.",
    "Định mức hỗ trợ số thập phân hoặc phân số, ví dụ 1/40 là một phần nguyên liệu cho 40 thành phẩm khi sản lượng cơ sở là 1. Tử số có tối đa 4 chữ số thập phân; mẫu số là số nguyên từ 1 đến 9999, ví dụ 1.5/40. Phân số giữ nguyên tỷ lệ, không làm tròn theo thùng. Kiểm tra tiêu hao thực tế khi hoàn thành."
  ],
  "production.aProductCannotBeItsOwnMaterial": [
    "成品不能作为自身的材料。",
    "A product cannot be its own material.",
    "Thành phẩm không thể dùng chính nó làm nguyên liệu."
  ],
  "production.inputMaterialCannotAlsoBeScrap": [
    "投入材料不能与废料相同。",
    "Input material cannot also be scrap.",
    "Nguyên liệu đầu vào không được trùng phế liệu."
  ],
  "production.youCanAddAtMostMaterials": [
    "最多添加 {{v0}} 种材料。",
    "You can add at most {{v0}} materials.",
    "Có thể thêm tối đa {{v0}} loại nguyên liệu."
  ],
  "production.searchOrScanToAddMaterials": [
    "搜索或扫码添加材料。",
    "Search or scan to add materials.",
    "Tìm hoặc quét mã để thêm nguyên liệu."
  ],
  "production.disabled": [
    " · 已停用",
    " · Disabled",
    " · Đã tắt"
  ],
  "production.unitChangedFrom": [
    "单位已从",
    "Unit changed from ",
    "Đơn vị đã đổi từ "
  ],
  "production.verifyUsage": [
    "，请核对用量。",
    ". Verify usage.",
    ". Hãy kiểm tra định mức."
  ],
  "production.netUsage": [
    "净用量（",
    "Net usage (",
    "Định mức ròng ("
  ],
  "production.usage": [
    "{{v0}}用量",
    "{{v0}} usage",
    "Định mức {{v0}}"
  ],
  "production.eG0025Or140": [
    "如 0.025 或 1/40",
    "e.g. 0.025 or 1/40",
    "Ví dụ 0.025 hoặc 1/40"
  ],
  "production.standardLossRate2": [
    "标准损耗率（%）",
    "Standard loss rate (%)",
    "Tỷ lệ hao hụt tiêu chuẩn (%)"
  ],
  "production.standardLossRate3": [
    "{{v0}}标准损耗率",
    "{{v0}} standard loss rate",
    "Tỷ lệ hao hụt tiêu chuẩn {{v0}}"
  ],
  "production.materialSupplyMethod": [
    "用料方式",
    "Material supply method",
    "Cách cấp nguyên liệu"
  ],
  "production.supplyMethod": [
    "{{v0}}用料方式",
    "{{v0}} supply method",
    "Cách cấp {{v0}}"
  ],
  "production.issueThisMaterial": [
    "领用本物料",
    "Issue this material",
    "Cấp trực tiếp vật tư này"
  ],
  "production.expandChildBom": [
    "展开下级 BOM",
    "Expand child BOM",
    "Triển khai BOM cấp dưới"
  ],
  "production.materialNote": [
    "材料备注",
    "Material note",
    "Ghi chú nguyên liệu"
  ],
  "production.note2": [
    "{{v0}}备注",
    "{{v0}} note",
    "Ghi chú {{v0}}"
  ],
  "production.removeMaterial": [
    "移除材料 {{v0}}",
    "Remove material {{v0}}",
    "Xóa nguyên liệu {{v0}}"
  ],
  "production.remove": [
    "移除",
    "Remove",
    "Xóa"
  ],
  "production.scrapOutput": [
    "废料产出",
    "Scrap output",
    "Phế liệu phát sinh"
  ],
  "production.optional": [
    "可选 ·",
    "Optional · ",
    "Tùy chọn · "
  ],
  "production.label100Types": [
    "/ 100 种",
    "/ 100 types",
    "/ 100 loại"
  ],
  "production.selectExistingMaterialsAndConfigureRulesForEach": [
    "选择现有物料，每张 BOM 独立设置规则。按产量填写基准产量对应的废料量；按投入比例使用含标准损耗的计划投入，完工时按实际耗料计算，单位须一致。预计值在完工时核对，废料按零成本入库。",
    "Select existing materials and configure rules for each BOM. Output-based rules use scrap for the base output. Input-ratio rules use planned input including standard loss, and actual input on completion; units must match. Verify estimates on completion. Scrap is received at zero cost.",
    "Chọn vật tư có sẵn và thiết lập quy tắc cho từng BOM. Theo sản lượng: nhập lượng phế liệu tương ứng sản lượng cơ sở. Theo tỷ lệ đầu vào: dùng lượng dự kiến gồm hao hụt tiêu chuẩn, khi hoàn thành dùng tiêu hao thực tế; đơn vị phải giống nhau. Kiểm tra dự kiến khi hoàn thành. Phế liệu nhập kho với chi phí bằng 0."
  ],
  "production.scrapCannotBeTheFinishedProductOrAn": [
    "废料不能与成品或投入材料相同。",
    "Scrap cannot be the finished product or an input material.",
    "Phế liệu không được trùng thành phẩm hoặc nguyên liệu đầu vào."
  ],
  "production.thisScrapIsAlreadyAddedEditItsExisting": [
    "此废料已添加，请修改已有规则。",
    "This scrap is already added. Edit its existing rule.",
    "Phế liệu này đã được thêm. Hãy sửa quy tắc hiện có."
  ],
  "production.atMost100ScrapTypesAreAllowed": [
    "废料产出最多 100 种。",
    "At most 100 scrap types are allowed.",
    "Cho phép tối đa 100 loại phế liệu."
  ],
  "production.leaveEmptyIfThereIsNoScrap": [
    "没有废料时可留空。",
    "Leave empty if there is no scrap.",
    "Để trống nếu không có phế liệu."
  ],
  "production.unitChangedVerifyTheRuleBeforeSaving": [
    "单位已变化，请核对规则后保存。",
    "Unit changed. Verify the rule before saving.",
    "Đơn vị đã đổi. Kiểm tra quy tắc trước khi lưu."
  ],
  "production.calculationMethod": [
    "计算方式",
    "Calculation method",
    "Cách tính"
  ],
  "production.calculationMethod2": [
    "{{v0}}计算方式",
    "{{v0}} calculation method",
    "Cách tính {{v0}}"
  ],
  "production.byOutput": [
    "按产量",
    "By output",
    "Theo sản lượng"
  ],
  "production.byMaterialInputRatio": [
    "按材料投入比例",
    "By material input ratio",
    "Theo tỷ lệ nguyên liệu đầu vào"
  ],
  "production.sourceMaterial": [
    "来源材料",
    "Source material",
    "Nguyên liệu nguồn"
  ],
  "production.sourceMaterial2": [
    "{{v0}}来源材料",
    "{{v0}} source material",
    "Nguyên liệu nguồn {{v0}}"
  ],
  "production.selectMaterialWithTheSameUnit": [
    "请选择同单位材料",
    "Select material with the same unit",
    "Chọn nguyên liệu cùng đơn vị"
  ],
  "production.baseScrapQuantity": [
    "基准废料量（{{v0}}）",
    "Base scrap quantity ({{v0}})",
    "Lượng phế liệu cơ sở ({{v0}})"
  ],
  "production.scrapRatio": [
    "废料比例（%）",
    "Scrap ratio (%)",
    "Tỷ lệ phế liệu (%)"
  ],
  "production.baseScrapQuantity2": [
    "基准废料量",
    "Base scrap quantity",
    "Lượng phế liệu cơ sở"
  ],
  "production.scrapRatio2": [
    "废料比例",
    "Scrap ratio",
    "Tỷ lệ phế liệu"
  ],
  "production.scrapNote": [
    "废料备注",
    "Scrap note",
    "Ghi chú phế liệu"
  ],
  "production.scrapNote2": [
    "{{v0}}废料备注",
    "{{v0}} scrap note",
    "Ghi chú phế liệu {{v0}}"
  ],
  "production.removeScrap": [
    "移除废料 {{v0}}",
    "Remove scrap {{v0}}",
    "Xóa phế liệu {{v0}}"
  ],
  "production.cancel": [
    "取消",
    "Cancel",
    "Hủy"
  ],
  "production.reloadingWillDiscardUnsavedChangesContinue": [
    "重新读取会丢弃当前未保存内容，确定继续？",
    "Reloading will discard unsaved changes. Continue?",
    "Đọc lại sẽ bỏ các thay đổi chưa lưu. Tiếp tục?"
  ],
  "production.reloadSavedBom": [
    "重新读取已保存 BOM",
    "Reload saved BOM",
    "Đọc lại BOM đã lưu"
  ],
  "production.saveBom": [
    "保存BOM",
    "Save BOM",
    "Lưu BOM"
  ],
  "production.maintainProductRecipesAndCalculateRequirementsAndShortages": [
    "维护成品的材料组合，按生产数量测算需求和缺料。",
    "Maintain product recipes and calculate requirements and shortages by production quantity.",
    "Quản lý công thức thành phẩm, tính nhu cầu và thiếu hụt theo số lượng sản xuất."
  ],
  "production.showAllBoms": [
    "显示全部 BOM",
    "Show all BOMs",
    "Hiện tất cả BOM"
  ],
  "production.sortBy": [
    "排序方式",
    "Sort by",
    "Sắp xếp theo"
  ],
  "production.sortUpdatedDesc": [
    "最近更新优先",
    "Recently updated first",
    "Cập nhật gần nhất trước"
  ],
  "production.sortUpdatedAsc": [
    "最早更新优先",
    "Least recently updated first",
    "Cập nhật cũ nhất trước"
  ],
  "production.sortCreatedDesc": [
    "最新创建优先",
    "Newest created first",
    "Tạo mới nhất trước"
  ],
  "production.sortCreatedAsc": [
    "最早创建优先",
    "Oldest created first",
    "Tạo cũ nhất trước"
  ],
  "production.sortNameAsc": [
    "名称 A→Z",
    "Name A→Z",
    "Tên A→Z"
  ],
  "production.sortNameDesc": [
    "名称 Z→A",
    "Name Z→A",
    "Tên Z→A"
  ],
  "production.sortCustom": [
    "自定义排序",
    "Custom order",
    "Thứ tự tùy chỉnh"
  ],
  "production.dragSortHint": [
    "拖动左侧手柄可调整顺序，也可聚焦手柄后按上下方向键；顺序会自动保存。",
    "Drag the handle to reorder, or focus it and use the up/down arrow keys. The order is saved automatically.",
    "Kéo biểu tượng tay cầm để sắp xếp, hoặc chọn rồi dùng phím mũi tên lên/xuống. Thứ tự được lưu tự động."
  ],
  "production.dragSortDisabledHint": [
    "选择「自定义排序」后可拖动调整顺序。",
    "Choose “Custom order” to drag and reorder.",
    "Chọn “Thứ tự tùy chỉnh” để kéo sắp xếp."
  ],
  "production.dragToSort": [
    "拖动调整顺序",
    "Drag to reorder",
    "Kéo để sắp xếp"
  ],
  "production.searchBoms": [
    "搜索BOM",
    "Search BOMs",
    "Tìm BOM"
  ],
  "production.searchBomProductNameOrCode": [
    "搜索 BOM、成品名称或编码",
    "Search BOM, product name or code",
    "Tìm BOM, tên hoặc mã thành phẩm"
  ],
  "production.bomStatus": [
    "BOM 状态",
    "BOM status",
    "Trạng thái BOM"
  ],
  "production.allStatuses": [
    "全部状态",
    "All statuses",
    "Tất cả trạng thái"
  ],
  "production.enabled": [
    "已启用",
    "Enabled",
    "Đang bật"
  ],
  "production.disabled2": [
    "已停用",
    "Disabled",
    "Đã tắt"
  ],
  "production.revision": [
    "· 修订",
    "· Revision ",
    "· Phiên bản "
  ],
  "production.materialsUpdatedBy": [
    "种材料 · 更新人",
    " materials · Updated by ",
    " loại nguyên liệu · Người cập nhật "
  ],
  "production.productDisabled": [
    "成品已停用",
    "Product disabled",
    "Thành phẩm đã tắt"
  ],
  "production.planMaterials": [
    "测算备料",
    "Plan materials",
    "Tính nguyên liệu"
  ],
  "production.newProductionOrder": [
    "新建生产单",
    "New production order",
    "Tạo lệnh sản xuất"
  ],
  "production.edit": [
    "编辑",
    "Edit",
    "Sửa"
  ],
  "production.copy2": [
    "复制",
    "Copy",
    "Sao chép"
  ],
  "production.bomDisabled": [
    "BOM已停用。",
    "BOM disabled.",
    "Đã tắt BOM."
  ],
  "production.bomEnabled": [
    "BOM已启用。",
    "BOM enabled.",
    "Đã bật BOM."
  ],
  "production.disable": [
    "停用",
    "Disable",
    "Tắt"
  ],
  "production.enable": [
    "启用",
    "Enable",
    "Bật"
  ],
  "production.deleteBomThisCannotBeUndoneRecipesReferenced": [
    "确定删除「{{v0}}」（BOM #{{v1}}）？删除无法恢复；被上级BOM或生产单引用的配方不能删除，可改为停用。",
    "Delete “{{v0}}” (BOM #{{v1}})? This cannot be undone. Recipes referenced by a parent BOM or production order cannot be deleted; disable them instead.",
    "Xóa “{{v0}}” (BOM #{{v1}})? Không thể khôi phục. Công thức được BOM cấp trên hoặc lệnh sản xuất sử dụng không thể xóa; hãy tắt thay thế."
  ],
  "production.bomDeleted": [
    "BOM已删除。",
    "BOM deleted.",
    "Đã xóa BOM."
  ],
  "production.delete": [
    "删除",
    "Delete",
    "Xóa"
  ],
  "production.noMatchingBomsCreateAProductRecipeTo": [
    "暂无匹配的BOM，可以新建一份成品配方。",
    "No matching BOMs. Create a product recipe to begin.",
    "Không có BOM phù hợp. Hãy tạo công thức thành phẩm."
  ],
  "production.previous": [
    "上一页",
    "Previous",
    "Trang trước"
  ],
  "production.orders": [
    "张",
    " orders",
    " phiếu"
  ],
  "production.next": [
    "下一页",
    "Next",
    "Trang sau"
  ],
  "production.selectProductRecipe": [
    "选择成品配方",
    "Select product recipe",
    "Chọn công thức thành phẩm"
  ],
  "production.searchProductionRecipes": [
    "搜索生产配方",
    "Search production recipes",
    "Tìm công thức sản xuất"
  ],
  "production.searchProductNameCodeOrRecipeName": [
    "搜索成品名称、编码或清单名称",
    "Search product name, code or recipe name",
    "Tìm tên thành phẩm, mã hoặc tên công thức"
  ],
  "production.baseOutput2": [
    "· 基准产量",
    "· Base output ",
    "· Sản lượng cơ sở "
  ],
  "production.selectRecipe": [
    "选择配方 {{v0}} · {{v1}} #{{v2}}",
    "Select recipe {{v0}} · {{v1}} #{{v2}}",
    "Chọn công thức {{v0}} · {{v1}} #{{v2}}"
  ],
  "production.noMatchingActiveRecipesConfigureABomFirst": [
    "没有匹配的已启用配方，请先在BOM中配置。",
    "No matching active recipes. Configure a BOM first.",
    "Không có công thức đang bật phù hợp. Hãy thiết lập BOM trước."
  ],
  "production.previousRecipes": [
    "上一页配方",
    "Previous recipes",
    "Công thức trước"
  ],
  "production.nextRecipes": [
    "下一页配方",
    "Next recipes",
    "Công thức tiếp theo"
  ],
  "production.enterValidAcceptedOutputAndActualMaterialUsage": [
    "请先填写有效的合格成品数量和实际耗料。",
    "Enter valid accepted output and actual material usage first.",
    "Vui lòng nhập số thành phẩm đạt và tiêu hao thực tế hợp lệ trước."
  ],
  "production.multiLevelRecipeSummarySeeStructureSourcesFor": [
    "多层配方汇总，基准用量与损耗见结构来源。",
    "Multi-level recipe summary. See structure sources for base usage and loss.",
    "Tổng hợp công thức nhiều cấp. Xem nguồn cấu trúc để biết định mức cơ sở và hao hụt."
  ],
  "production.standardLossRate4": [
    "· 标准损耗率",
    "· Standard loss rate ",
    "· Tỷ lệ hao hụt tiêu chuẩn "
  ],
  "production.currentUnitChangedTo": [
    "当前单位已变为",
    "Current unit changed to ",
    "Đơn vị hiện tại đã đổi thành "
  ],
  "production.thisOrderRetains": [
    "，此单保留",
    "; this order retains ",
    "; lệnh này giữ "
  ],
  "production.materialDisabled": [
    "材料已停用",
    "Material disabled",
    "Nguyên liệu đã tắt"
  ],
  "production.plannedUsage": [
    "计划用量",
    "Planned usage",
    "Tiêu hao dự kiến"
  ],
  "production.actualUsage": [
    "实际耗料（",
    "Actual usage (",
    "Tiêu hao thực tế ("
  ],
  "production.actualUsage2": [
    "{{v0}}实际耗料",
    "{{v0}} actual usage",
    "Tiêu hao thực tế {{v0}}"
  ],
  "production.actualUsage3": [
    "实际耗料",
    "Actual usage",
    "Tiêu hao thực tế"
  ],
  "production.issuedBalance": [
    "已领可用",
    "Issued balance",
    "Số dư đã cấp"
  ],
  "production.supplementNeeded": [
    "需补料",
    "Supplement needed",
    "Cần cấp thêm"
  ],
  "production.shortage": [
    "缺料",
    "Shortage",
    "Thiếu"
  ],
  "production.materialCost": [
    "材料成本",
    "Material cost",
    "Chi phí nguyên liệu"
  ],
  "production.completionBatches": [
    "完工批次",
    "Completion batches",
    "Các lô hoàn thành"
  ],
  "production.cumulativeOutputAndUsageIncludeValidBatchesOnly": [
    "累计进度和耗料仅汇总有效批次。作废记录保留供追溯，整单作废后累计数为作废前的历史记录。",
    "Cumulative output and usage include valid batches only. Voided records remain traceable; a voided order retains its historical totals.",
    "Sản lượng và tiêu hao lũy kế chỉ tính lô hợp lệ. Hồ sơ hủy được giữ để truy xuất; lệnh đã hủy giữ tổng lịch sử trước khi hủy."
  ],
  "production.batch": [
    "第",
    "Batch ",
    "Lô "
  ],
  "production.batchSuffix": [
    "批 ·",
    " · ",
    " · "
  ],
  "production.batchVoided": [
    "本批已作废",
    "Batch voided",
    "Lô đã hủy"
  ],
  "production.received": [
    "已入库",
    "Received",
    "Đã nhập kho"
  ],
  "production.receivedHistoricalBatch": [
    "已入库（历史批次）",
    "Received (historical batch)",
    "Đã nhập kho (lô lịch sử)"
  ],
  "production.pendingReceipt": [
    "待入库",
    "Pending receipt",
    "Chờ nhập kho"
  ],
  "production.registeredBy": [
    "登记人：",
    "Registered by: ",
    "Người ghi nhận: "
  ],
  "production.history": [
    "历史记录",
    "History",
    "Lịch sử"
  ],
  "production.ungrouped": [
    "未分组",
    "Ungrouped",
    "Chưa phân nhóm"
  ],
  "production.materialCost2": [
    " · 材料成本 {{v0}}",
    " · Material cost {{v0}}",
    " · Chi phí nguyên liệu {{v0}}"
  ],
  "production.voided": [
    "作废：",
    "Voided: ",
    "Hủy: "
  ],
  "production.collapse": [
    "收起",
    "Collapse",
    "Thu gọn"
  ],
  "production.batchDetails": [
    "批明细",
    "Batch details",
    "Chi tiết lô"
  ],
  "production.viewReceiptForBatch": [
    "查看第",
    "View receipt for batch ",
    "Xem phiếu nhập lô "
  ],
  "production.receipt": [
    "批入库单",
    " receipt",
    " nhập kho"
  ],
  "production.voidBatch": [
    "作废第",
    "Void batch ",
    "Hủy lô "
  ],
  "production.batch2": [
    "批",
    " batch",
    " lô"
  ],
  "production.voidingAReceivedBatchAlsoRequiresReceiptPermission": [
    "作废已入库批次还需入库权限，请联系有权限的人员处理。",
    "Voiding a received batch also requires receipt permission. Contact an authorized user.",
    "Hủy lô đã nhập kho cũng cần quyền nhập kho. Hãy liên hệ người có quyền."
  ],
  "production.thisProductionOrderHasUnsavedChangesLeave": [
    "生产单尚未保存，确定离开？",
    "This production order has unsaved changes. Leave?",
    "Lệnh sản xuất chưa được lưu. Bạn có muốn rời đi?"
  ],
  "production.deleteVoidedProductionOrderThisCannotBeUndone": [
    "确定删除已作废生产单「{{v0}}」？删除无法恢复，耗料、废料、完工批次、配方快照及相关物料操作历史将一并清理，库存和成本保持作废后的结果。",
    "Delete voided production order “{{v0}}”? This cannot be undone. Usage, scrap, batches, recipe snapshots and related material history will be removed; stock and costs retain their post-void results.",
    "Xóa lệnh sản xuất đã hủy “{{v0}}”? Không thể khôi phục. Tiêu hao, phế liệu, lô hoàn thành, công thức lưu và lịch sử vật tư liên quan sẽ bị xóa; tồn kho và chi phí giữ kết quả sau hủy."
  ],
  "production.productionOrderDeleted": [
    "生产单已删除。",
    "Production order deleted.",
    "Đã xóa lệnh sản xuất."
  ],
  "production.productionHasNotStartedAskTheSupervisorTo": [
    "本单尚未开始生产，请联系生产主管开工，并由仓库确认领料。",
    "Production has not started. Ask the supervisor to start it and the warehouse to confirm material issue.",
    "Lệnh chưa bắt đầu. Hãy nhờ quản lý khởi động sản xuất và kho xác nhận cấp nguyên liệu."
  ],
  "production.waitingForWarehouseMaterialConfirmationBeforeRegistration": [
    "本单正在等待仓库确认领料，确认后才能登记。",
    "Waiting for warehouse material confirmation before registration.",
    "Đang chờ kho xác nhận cấp nguyên liệu trước khi ghi nhận."
  ],
  "production.productionHasEndedRegistrationIsClosed": [
    "本单已结束生产，不能继续登记。",
    "Production has ended. Registration is closed.",
    "Sản xuất đã kết thúc, không thể tiếp tục ghi nhận."
  ],
  "production.thisOrderIsVoidedRegistrationIsUnavailable": [
    "本单已作废，不能登记。",
    "This order is voided. Registration is unavailable.",
    "Lệnh đã hủy, không thể ghi nhận."
  ],
  "production.registrationIsUnavailableInTheCurrentStatusCheck": [
    "当前状态不能登记，请核对单据。",
    "Registration is unavailable in the current status. Check the order.",
    "Trạng thái hiện tại không cho phép ghi nhận. Hãy kiểm tra lệnh."
  ],
  "production.startProductionAMaterialIssueRequestWillBe": [
    "确认开始生产？将按本单计划用量生成待批准领料出库单，仓库确认出库后才能登记。",
    "Start production? A material issue request will be created from planned usage. Registration opens after warehouse confirmation.",
    "Bắt đầu sản xuất? Hệ thống tạo yêu cầu xuất nguyên liệu theo kế hoạch. Chỉ được ghi nhận sau khi kho xác nhận."
  ],
  "production.materialRequestCreatedCollectMaterialsFromTheWarehouse": [
    "领料申请已生成，请前往仓库领料。",
    "Material request created. Collect materials from the warehouse.",
    "Đã tạo yêu cầu nguyên liệu. Vui lòng đến kho nhận nguyên liệu."
  ],
  "production.materialRequestCancelledStockUnchanged": [
    "材料申请已取消，库存未变动。",
    "Material request cancelled. Stock unchanged.",
    "Đã hủy yêu cầu nguyên liệu. Tồn kho không đổi."
  ],
  "production.endThisProductionOrderPendingBatchesStillRequire": [
    "确认结束此生产单？待入库批次仍需仓库批准，结束后不能继续登记，作废批次后会重新开放。",
    "End this production order? Pending batches still require warehouse approval. Registration closes, and will reopen if a batch is voided.",
    "Kết thúc lệnh sản xuất? Lô chờ nhập vẫn cần kho duyệt. Sau khi kết thúc không thể ghi nhận thêm; hủy lô sẽ mở lại lệnh."
  ],
  "production.productionEndedPendingReceiptsStillRequireWarehouseApproval": [
    "生产已结束，待入库批次仍需仓库批准。",
    "Production ended. Pending receipts still require warehouse approval.",
    "Đã kết thúc sản xuất. Lô chờ nhập vẫn cần kho duyệt."
  ],
  "production.productionDraftSavedStockUnchanged": [
    "生产草稿已保存，库存未变动。",
    "Production draft saved. Stock unchanged.",
    "Đã lưu nháp sản xuất. Tồn kho không đổi."
  ],
  "production.registerThisBatchOfAndRecordScrapThen": [
    "确认登记本批 {{v0}} {{v1}}{{v2}}，{{v3}}并登记废料，随后{{v4}}？成品及入库废料须由仓库批准后才增加库存。",
    "Register this batch of {{v0}} {{v1}}{{v2}}, {{v3}} and record scrap, then {{v4}}? Product and received scrap stock increases only after warehouse approval.",
    "Ghi nhận lô {{v0}} {{v1}}{{v2}}, {{v3}} và phế liệu, sau đó {{v4}}? Tồn kho thành phẩm và phế liệu nhập chỉ tăng sau khi kho duyệt."
  ],
  "production.recordUsageFromTheIssuedBalance": [
    "从已领材料余额记录耗料",
    "record usage from the issued balance",
    "ghi nhận tiêu hao từ số dư đã cấp"
  ],
  "production.deductStockByThisBatchSActualUsage": [
    "按本批实际耗料扣库",
    "deduct stock by this batch's actual usage",
    "trừ kho theo tiêu hao thực tế của lô"
  ],
  "production.endTheProductionOrder": [
    "结束生产单",
    "end the production order",
    "kết thúc lệnh sản xuất"
  ],
  "production.continueProduction": [
    "继续生产",
    "continue production",
    "tiếp tục sản xuất"
  ],
  "production.batchRegisteredProductsAndReceivedScrapAwaitWarehouse": [
    "本批已登记，成品及入库废料待仓库批准入库。{{v0}}{{v1}}",
    "Batch registered. Products and received scrap await warehouse approval.{{v0}}{{v1}}",
    "Đã ghi nhận lô. Thành phẩm và phế liệu chờ kho duyệt nhập.{{v0}}{{v1}}"
  ],
  "production.actualUsageRecorded": [
    "实际耗料已登记。",
    "Actual usage recorded.",
    "Đã ghi nhận tiêu hao thực tế."
  ],
  "production.actualUsageDeductedFromStock": [
    "实际耗料已扣库。",
    "Actual usage deducted from stock.",
    "Đã trừ kho theo tiêu hao thực tế."
  ],
  "production.productionEnded": [
    "生产已结束。",
    "Production ended.",
    "Đã kết thúc sản xuất."
  ],
  "production.productionOrderRemainsOpen": [
    "生产单继续生产。",
    "Production order remains open.",
    "Lệnh sản xuất tiếp tục mở."
  ],
  "production.enterAReasonForVoiding": [
    "请填写作废原因。",
    "Enter a reason for voiding.",
    "Vui lòng nhập lý do hủy."
  ],
  "production.voidThisBatchTheProductionOrderWillReopen": [
    "确认作废此批次？{{v0}}{{v1}}生产单将重新开放。",
    "Void this batch? {{v0}}{{v1}}The production order will reopen.",
    "Hủy lô này? {{v0}}{{v1}}Lệnh sản xuất sẽ mở lại."
  ],
  "production.receivedProductsAndScrapInThisBatchWill": [
    "扣回本批已入库成品及废料。",
    "Received products and scrap in this batch will be reversed.",
    "Thành phẩm và phế liệu đã nhập của lô sẽ được thu hồi."
  ],
  "production.thePendingReceiptWillAlsoBeVoidedNo": [
    "同步作废待入库单，本批成品及废料尚未入库，无需扣回。",
    "The pending receipt will also be voided. No stock reversal is needed for unreceived products or scrap.",
    "Phiếu chờ nhập cũng sẽ bị hủy. Thành phẩm và phế liệu chưa nhập không cần thu hồi."
  ],
  "production.usageAndOriginalCostsReturnToThisOrder": [
    "耗料及原成本恢复至本单已领材料余额，实际退仓需另行申请退料。",
    "Usage and original costs return to this order's issued balance. Apply separately to return materials to the warehouse.",
    "Tiêu hao và chi phí gốc được hoàn vào số dư đã cấp của lệnh. Cần yêu cầu riêng để trả nguyên liệu về kho."
  ],
  "production.materialsReturnAtThisBatchSOriginalQuantities": [
    "按本批原数量和原成本退回材料。",
    "Materials return at this batch's original quantities and costs.",
    "Nguyên liệu được hoàn theo số lượng và chi phí gốc của lô."
  ],
  "production.batchAndRelatedReceiptVoidedOriginalUsageAnd": [
    "本批及关联入库单已作废，耗料与原成本已恢复，生产单已重新开放。",
    "Batch and related receipt voided. Original usage and costs restored; production order reopened.",
    "Đã hủy lô và phiếu nhập liên quan. Đã hoàn tiêu hao, chi phí gốc và mở lại lệnh sản xuất."
  ],
  "production.voidThisProductionOrderFirstVoidAllRegistered": [
    "确认作废此生产单？须已撤销全部登记批次、取消待批准申请，并由仓库确认退完材料。",
    "Void this production order? First void all registered batches, cancel pending requests and have the warehouse confirm all material returns.",
    "Hủy lệnh sản xuất? Trước tiên phải hủy tất cả lô, hủy yêu cầu chờ duyệt và được kho xác nhận trả hết nguyên liệu."
  ],
  "production.voidThisProductionOrderPendingReceiptsWillBe": [
    "确认作废此生产单？系统将作废待入库单，扣回已入库成品及废料，并按原数量和原成本退回材料。",
    "Void this production order? Pending receipts will be voided, received products and scrap reversed, and materials returned at original quantities and costs.",
    "Hủy lệnh sản xuất? Phiếu chờ nhập sẽ bị hủy, thu hồi thành phẩm và phế liệu đã nhập, hoàn nguyên liệu theo số lượng và chi phí gốc."
  ],
  "production.voidThisProductionDraft": [
    "确认作废此生产草稿？",
    "Void this production draft?",
    "Hủy bản nháp sản xuất này?"
  ],
  "production.productionOrderVoidedStockAndOriginalCostsReversed": [
    "生产单已作废，库存与原成本已回退。",
    "Production order voided. Stock and original costs reversed.",
    "Đã hủy lệnh sản xuất. Tồn kho và chi phí gốc đã hoàn lại."
  ],
  "production.productionDraftVoidedStockUnchanged": [
    "生产草稿已作废，库存未变动。",
    "Production draft voided. Stock unchanged.",
    "Đã hủy nháp sản xuất. Tồn kho không đổi."
  ],
  "production.backToProductionOrders": [
    "返回生产单",
    "Back to production orders",
    "Trở về lệnh sản xuất"
  ],
  "production.loadingProductionOrder": [
    "正在读取生产单…",
    "Loading production order…",
    "Đang tải lệnh sản xuất…"
  ],
  "production.returnMaterials": [
    "退料",
    "Return materials",
    "Trả nguyên liệu"
  ],
  "production.supplementalInput": ["补料投入", "Supplemental input", "Nguyên liệu bổ sung"],
  "production.unrestrictedSupplementHint": ["可添加当前仓库任意已启用物料，包括本单生产的半成品；补料不限计划数量，未耗用的余料可退回仓库。新增物料不改变配方，标准用量为 0。", "Add any active material in this warehouse, including semi-finished goods produced in this order. Supplements have no planned quantity limit; unused materials can be returned. Added materials do not change the recipe and have a standard quantity of 0.", "Có thể thêm mọi vật tư đang hoạt động trong kho, kể cả bán thành phẩm sản xuất trong lệnh. Không giới hạn theo kế hoạch; vật tư chưa dùng có thể trả kho. Vật tư thêm không đổi công thức và có định mức bằng 0."],
  "production.supplementMaterials": [
    "补料",
    "Supplement materials",
    "Cấp thêm nguyên liệu"
  ],
  "production.enterAQuantityForAtLeastOneMaterial": [
    "请填写至少一种材料的{{v0}}数量。",
    "Enter a {{v0}} quantity for at least one material.",
    "Nhập số lượng {{v0}} cho ít nhất một nguyên liệu."
  ],
  "production.requestSubmittedAwaitingWarehouseConfirmation": [
    "{{v0}}申请已提交，等待仓库确认{{v1}}。",
    "{{v0}} request submitted, awaiting warehouse {{v1}} confirmation.",
    "Đã gửi yêu cầu {{v0}}, chờ kho xác nhận {{v1}}."
  ],
  "production.receipt2": [
    "入库",
    "Receipt",
    "Nhập kho"
  ],
  "production.issue": [
    "出库",
    "Issue",
    "Xuất kho"
  ],
  "production.request": [
    "申请{{v0}}",
    "Request {{v0}}",
    "Yêu cầu {{v0}}"
  ],
  "production.backToOrderDetails": [
    "返回单据详情",
    "Back to order details",
    "Trở về chi tiết lệnh"
  ],
  "production.enterUnusedMaterialsToReturnStockIncreasesOnly": [
    "填写本次退回仓库的未用材料。仓库确认入库后才增加库存，确认前请保留实物并核对可退数量。",
    "Enter unused materials to return. Stock increases only after warehouse receipt confirmation. Retain the physical materials and verify returnable quantities before confirmation.",
    "Nhập nguyên liệu chưa dùng để trả kho. Tồn kho chỉ tăng sau khi kho xác nhận nhập. Giữ nguyên liệu thực tế và kiểm tra lượng có thể trả trước khi xác nhận."
  ],
  "production.enterExtraMaterialsNeededTheOrderSAvailable": [
    "填写额外需要领取的材料。仓库确认出库后才增加本单可用材料余额。",
    "Enter extra materials needed. The order's available balance increases after warehouse issue confirmation.",
    "Nhập nguyên liệu cần nhận thêm. Số dư khả dụng của lệnh chỉ tăng sau khi kho xác nhận xuất."
  ],
  "production.enter0ForMaterialsNotRequested": [
    "不申请的材料填 0。",
    "Enter 0 for materials not requested.",
    "Nhập 0 cho nguyên liệu không yêu cầu."
  ],
  "production.quantity": [
    "数量（",
    "Quantity (",
    "Số lượng ("
  ],
  "production.quantity2": [
    "{{v0}}{{v1}}数量",
    "{{v0}}{{v1}} quantity",
    "Số lượng {{v0}}{{v1}}"
  ],
  "production.requestNote": [
    "申请备注",
    "Request note",
    "Ghi chú yêu cầu"
  ],
  "production.materialRequestNote": [
    "材料申请备注",
    "Material request note",
    "Ghi chú yêu cầu nguyên liệu"
  ],
  "production.submit": [
    "提交",
    "Submit ",
    "Gửi "
  ],
  "production.request2": [
    "申请",
    " request",
    " yêu cầu"
  ],
  "production.editProductionOrder": [
    "编辑生产单",
    "Edit production order",
    "Chỉnh sửa lệnh sản xuất"
  ],
  "production.editProductionOrderUnavailable": [
    "仅未开工、未领料的待生产单可以编辑。",
    "Only production orders awaiting start and without issued materials can be edited.",
    "Chỉ có thể chỉnh sửa lệnh đang chờ sản xuất và chưa được cấp vật tư."
  ],
  "production.productionRegistration": [
    "生产登记",
    "Production registration",
    "Ghi nhận sản xuất"
  ],
  "production.voidProductionOrder": [
    "作废生产单",
    "Void production order",
    "Hủy lệnh sản xuất"
  ],
  "production.voidCompletionBatch": [
    "作废完工批次",
    "Void completion batch",
    "Hủy lô hoàn thành"
  ],
  "production.selectARecipeAndPlannedOutputThenSave": [
    "选择配方和计划产量，保存草稿后安排生产。",
    "Select a recipe and planned output, then save a draft to schedule production.",
    "Chọn công thức và sản lượng dự kiến, sau đó lưu nháp để sắp xếp sản xuất."
  ],
  "production.rootRecipeLossCalculation": [
    "根配方损耗计算方式",
    "Root recipe loss calculation",
    "Cách tính hao hụt công thức gốc"
  ],
  "production.plannedOutput": [
    "计划产量（",
    "Planned output (",
    "Sản lượng dự kiến ("
  ],
  "production.plannedOutput2": [
    "计划产量",
    "Planned output",
    "Sản lượng dự kiến"
  ],
  "production.productionNote": [
    "生产备注",
    "Production note",
    "Ghi chú sản xuất"
  ],
  "production.netUsageStandardLossRateAndMethodAre": [
    "净用量、标准损耗率与计算方式随生产单保存，计划用量已含标准损耗。草稿不预留、不扣减库存。",
    "Net usage, standard loss rate and method are saved with the order. Planned usage includes standard loss. Drafts neither reserve nor deduct stock.",
    "Định mức ròng, tỷ lệ và cách tính hao hụt được lưu cùng lệnh. Tiêu hao dự kiến gồm hao hụt tiêu chuẩn. Nháp không giữ chỗ hoặc trừ kho."
  ],
  "production.startingProductionRequestsMaterialsStockIsDeductedAfter": [
    "开始生产后申请领料，仓库确认出库才扣库存。",
    "Starting production requests materials. Stock is deducted after warehouse issue confirmation.",
    "Bắt đầu sản xuất sẽ yêu cầu cấp nguyên liệu. Chỉ trừ tồn kho sau khi kho xác nhận xuất."
  ],
  "production.thisHistoricalOrderVerifiesActualUsageAndDeducts": [
    "此历史单在登记时核对实际耗料并扣库存。",
    "This historical order verifies actual usage and deducts stock on registration.",
    "Lệnh lịch sử này kiểm tra tiêu hao thực tế và trừ kho khi ghi nhận."
  ],
  "production.acceptedToDate": [
    "，累计合格",
    "; accepted to date ",
    "; lũy kế đạt "
  ],
  "production.enterThisBatchOnlyActualUsageDefaultsFrom": [
    "。仅填写本批数量，实际耗料默认按剩余计划产量带出，请核对。",
    ". Enter this batch only. Actual usage defaults from remaining planned output; please verify.",
    ". Chỉ nhập số lượng lô này. Tiêu hao thực tế mặc định theo sản lượng dự kiến còn lại; hãy kiểm tra."
  ],
  "production.acceptedProductQuantity": [
    "合格成品数量（",
    "Accepted product quantity (",
    "Số thành phẩm đạt ("
  ],
  "production.acceptedProductQuantity2": [
    "合格成品数量",
    "Accepted product quantity",
    "Số thành phẩm đạt"
  ],
  "production.registerAcceptedOutputToCreateAPendingReceipt": [
    "登记本次合格成品，生成待入库单；仓库批准后才增加成品及入库废料库存。实际耗料包含生产损耗，未使用的材料填 0，至少一种材料需大于 0。",
    "Register accepted output to create a pending receipt. Product and received scrap stock increases only after warehouse approval. Actual usage includes production loss; enter 0 for unused materials, with at least one material above 0.",
    "Ghi nhận thành phẩm đạt để tạo phiếu chờ nhập. Tồn kho thành phẩm và phế liệu chỉ tăng khi kho duyệt. Tiêu hao thực tế gồm hao hụt sản xuất; nhập 0 cho nguyên liệu chưa dùng và ít nhất một nguyên liệu lớn hơn 0."
  ],
  "production.usageIsRecordedAgainstIssuedMaterialsWithoutDeducting": [
    "本次耗料从已领可用材料中登记，不再次扣仓库库存。超出余额须先补料，未用材料可申请退回仓库。",
    "Usage is recorded against issued materials without deducting warehouse stock again. Request a supplement if the balance is insufficient; unused materials may be returned.",
    "Tiêu hao ghi vào nguyên liệu đã cấp, không trừ kho lần nữa. Nếu thiếu số dư, hãy yêu cầu cấp thêm; nguyên liệu chưa dùng có thể trả kho."
  ],
  "production.fillUsageFromThisBatchSOutput": [
    "按本批产量带出耗料",
    "Fill usage from this batch's output",
    "Điền tiêu hao theo sản lượng lô"
  ],
  "production.batchNote": [
    "本批备注",
    "Batch note",
    "Ghi chú lô"
  ],
  "production.registerAndContinueKeepsTheOrderOpenRegister": [
    "「本批登记并继续生产」保持单据开放；「本批登记并结束生产」完成本单，待入库批次仍由仓库逐批批准。",
    "“Register and continue” keeps the order open. “Register and end” completes this order; pending receipts still need warehouse approval per batch.",
    "“Ghi nhận và tiếp tục” giữ lệnh mở. “Ghi nhận và kết thúc” hoàn thành lệnh; lô chờ nhập vẫn cần kho duyệt từng lô."
  ],
  "production.productionContinuesAfterThisRegistrationAProductionManager": [
    "本批登记后继续生产，由生产管理人员结束生产单。",
    "Production continues after this registration. A production manager will end the order.",
    "Sau ghi nhận sẽ tiếp tục sản xuất. Quản lý sản xuất sẽ kết thúc lệnh."
  ],
  "production.onlyBatchIsReversedOtherBatchesRetainTheir": [
    "仅回退第 {{v0}} 批，其他批次保持原记录。待入库单同步作废；已入库批次扣回成品及废料。{{v1}}",
    "Only batch {{v0}} is reversed; other batches retain their records. Pending receipts are voided; received products and scrap are reversed.{{v1}}",
    "Chỉ hoàn lô {{v0}}; các lô khác giữ nguyên. Phiếu chờ nhập bị hủy; thu hồi thành phẩm và phế liệu đã nhập.{{v1}}"
  ],
  "production.materialsReturnToThisOrderSIssuedBalance": [
    "材料回到本单已领余额，实际退仓需申请退料。",
    "Materials return to this order's issued balance. Request a return to move them back to the warehouse.",
    "Nguyên liệu hoàn vào số dư đã cấp của lệnh. Cần yêu cầu trả để đưa về kho."
  ],
  "production.beforeVoidingVoidEveryRegisteredBatchCancelPending": [
    "作废前需先撤销全部登记批次，取消待批准材料单，并由仓库确认退完已领材料。",
    "Before voiding, void every registered batch, cancel pending material requests, and have the warehouse confirm all issued materials returned.",
    "Trước khi hủy, phải hủy mọi lô đã ghi nhận, hủy yêu cầu nguyên liệu chờ duyệt và được kho xác nhận trả hết nguyên liệu đã cấp."
  ],
  "production.pendingReceiptsWillBeVoidedReceivedProductsAnd": [
    "将作废待入库单，扣回已入库成品及废料，并按各批原数量、原成本退回材料。已入库成品库存或成本不足、物料单位变化时无法作废。",
    "Pending receipts will be voided, received products and scrap reversed, and materials returned at each batch's original quantities and costs. Voiding fails if stock/cost is insufficient or units changed.",
    "Phiếu chờ nhập sẽ bị hủy; thu hồi thành phẩm, phế liệu và hoàn nguyên liệu theo số lượng, chi phí gốc từng lô. Không thể hủy nếu thiếu tồn kho, chi phí hoặc đơn vị đã đổi."
  ],
  "production.thisOrderHasNoValidCompletedStockProduction": [
    "此单当前没有有效完工库存，作废后不能继续生产。",
    "This order has no valid completed stock. Production cannot continue after voiding.",
    "Lệnh này không còn tồn kho hoàn thành hợp lệ. Không thể tiếp tục sản xuất sau khi hủy."
  ],
  "production.voidReason": [
    "作废原因",
    "Void reason",
    "Lý do hủy"
  ],
  "production.verifyActualUsage": [
    "核对实际耗料",
    "Verify actual usage",
    "Kiểm tra tiêu hao thực tế"
  ],
  "production.plannedMaterials": [
    "计划备料",
    "Planned materials",
    "Nguyên liệu dự kiến"
  ],
  "production.materials2": [
    "种材料",
    " materials",
    " loại nguyên liệu"
  ],
  "production.standardUsageIsCalculatedFromThisOrderS": [
    "标准耗料按本单保存的净用量、标准损耗率和实际合格产量计算，已包含允许的标准损耗。差异 = 实际耗料 − 标准耗料，正数为超耗、负数为节省；差异率以标准耗料为分母。废料单独核对，耗料差异不直接视为损耗或废料。",
    "Standard usage is calculated from this order's saved net usage, standard loss and accepted output, including allowed loss. Variance = actual − standard: positive is overuse, negative is saving. Rate uses standard usage as denominator. Scrap is checked separately; usage variance is not directly loss or scrap.",
    "Tiêu hao tiêu chuẩn tính theo định mức ròng, hao hụt đã lưu và sản lượng đạt, đã gồm hao hụt cho phép. Chênh lệch = thực tế − tiêu chuẩn: dương là vượt, âm là tiết kiệm. Tỷ lệ chia cho tiêu hao tiêu chuẩn. Phế liệu kiểm tra riêng; chênh lệch không trực tiếp là hao hụt hoặc phế liệu."
  ],
  "production.expandedByGrossRequirementsWithoutDeductingIntermediateStock": [
    "按毛需求展开；中间半成品库存未抵扣。各层按自己的损耗算法计算。",
    "Expanded by gross requirements without deducting intermediate stock. Each level uses its own loss calculation.",
    "Triển khai theo nhu cầu gộp, không trừ tồn kho bán thành phẩm trung gian. Mỗi cấp dùng cách tính hao hụt riêng."
  ],
  "production.quantitiesReadAt": [
    "数量读取于",
    "Quantities read at ",
    "Số lượng đọc lúc "
  ],
  "production.revalidatedOnSubmission": [
    "，提交时会重新校验",
    "; revalidated on submission",
    "; kiểm tra lại khi gửi"
  ],
  "production.availableIssuedBalance": [
    "已领可用余额",
    "Available issued balance",
    "Số dư đã cấp khả dụng"
  ],
  "production.stock": [
    "库存",
    "Stock",
    "Tồn kho"
  ],
  "production.changingOutputOrUsageRecalculatesEstimatesEnteredActual": [
    "修改产量或耗料会重算预计数量，已填写的实际废料数量会保留，请重新核对或点击「采用预计数量」。",
    "Changing output or usage recalculates estimates. Entered actual scrap is retained; verify it or choose “Use estimate”.",
    "Đổi sản lượng hoặc tiêu hao sẽ tính lại dự kiến. Lượng phế liệu thực tế đã nhập được giữ lại; hãy kiểm tra hoặc chọn “Dùng dự kiến”."
  ],
  "production.noScrapOutputConfiguredForThisOrder": [
    "本单未配置废料产出。",
    "No scrap output configured for this order.",
    "Lệnh này chưa thiết lập phế liệu."
  ],
  "production.reloadingWillDiscardCurrentEntriesContinue": [
    "重新读取会丢弃当前填写内容，确定继续？",
    "Reloading will discard current entries. Continue?",
    "Đọc lại sẽ bỏ nội dung đang nhập. Tiếp tục?"
  ],
  "production.reloadProductionOrder": [
    "重新读取生产单",
    "Reload production order",
    "Đọc lại lệnh sản xuất"
  ],
  "production.registerBatchAndContinue": [
    "本批登记并继续生产",
    "Register batch and continue",
    "Ghi nhận lô và tiếp tục"
  ],
  "production.saveProductionDraft": [
    "保存生产草稿",
    "Save production draft",
    "Lưu nháp sản xuất"
  ],
  "production.registerBatchAndEndProduction": [
    "本批登记并结束生产",
    "Register batch and end production",
    "Ghi nhận lô và kết thúc"
  ],
  "production.confirmVoid": [
    "确认作废",
    "Confirm void",
    "Xác nhận hủy"
  ],
  "production.productionOrderDetails": [
    "生产单详情",
    "Production order details",
    "Chi tiết lệnh sản xuất"
  ],
  "production.exportPdf": [
    "导出 PDF",
    "Export PDF",
    "Xuất PDF"
  ],
  "production.thePdfQrCodeUsesThisAddressThe": [
    "PDF 二维码使用当前访问地址。手机须能访问",
    "The PDF QR code uses this address. The phone must reach ",
    "Mã QR trong PDF dùng địa chỉ hiện tại. Điện thoại phải truy cập được "
  ],
  "production.andSignInWithAnAuthorizedAccountTo": [
    "，并登录有权限的账号后登记。",
    " and sign in with an authorized account to register.",
    " và đăng nhập tài khoản có quyền để ghi nhận."
  ],
  "production.productionReceiptProgress": [
    "生产入库进度",
    "Production receipt progress",
    "Tiến độ nhập thành phẩm"
  ],
  "production.cumulativeOutput": [
    "累计生产",
    "Cumulative output",
    "Sản lượng lũy kế"
  ],
  "production.remainingPlan": [
    "剩余计划",
    "Remaining plan",
    "Kế hoạch còn lại"
  ],
  "production.totalMaterialCost": [
    "材料成本合计",
    "Total material cost",
    "Tổng chi phí nguyên liệu"
  ],
  "production.productionEndedAwaitingWarehouseReceiptAcceptedProductsAnd": [
    "生产已结束，待仓库入库。合格成品和入库废料须由仓库逐批批准后才增加库存。",
    "Production ended, awaiting warehouse receipt. Accepted products and received scrap increase stock only after per-batch warehouse approval.",
    "Sản xuất đã kết thúc, chờ kho nhập. Thành phẩm đạt và phế liệu chỉ tăng tồn kho sau khi kho duyệt từng lô."
  ],
  "production.orderVoidedCumulativeOutputRetainsHistoricalRecordsReceipts": [
    "本单已作废，累计生产保留历史记录，入库结果已按批次回退。",
    "Order voided. Cumulative output retains historical records; receipts have been reversed by batch.",
    "Lệnh đã hủy. Sản lượng lũy kế giữ lịch sử; kết quả nhập kho đã được hoàn theo từng lô."
  ],
  "production.productionGroup": [
    "生产小组：",
    "Production group: ",
    "Tổ sản xuất: "
  ],
  "production.assignProductionGroup": [
    "派工生产小组",
    "Assign production group",
    "Phân công tổ sản xuất"
  ],
  "production.productionGroupUpdated": [
    "生产小组已调整。",
    "Production group updated.",
    "Đã cập nhật tổ sản xuất."
  ],
  "production.assign": [
    "派工",
    "Assign",
    "Phân công"
  ],
  "production.recipe": [
    "配方：",
    "Recipe: ",
    "Công thức: "
  ],
  "production.recipeRetainedFromOrderCreation": [
    "· 保留建单时的材料配方",
    "· Recipe retained from order creation",
    "· Giữ công thức khi tạo lệnh"
  ],
  "production.created": [
    "创建：",
    "Created: ",
    "Tạo: "
  ],
  "production.updated": [
    "更新：",
    "Updated: ",
    "Cập nhật: "
  ],
  "production.lastCompletion": [
    "最近完工：",
    "Last completion: ",
    "Hoàn thành gần nhất: "
  ],
  "production.voidReason2": [
    "作废原因：",
    "Void reason: ",
    "Lý do hủy: "
  ],
  "production.startProduction": [
    "开始生产",
    "Start production",
    "Bắt đầu sản xuất"
  ],
  "production.register": [
    "登记",
    "Register",
    "Ghi nhận"
  ],
  "production.endProduction": [
    "结束生产",
    "End production",
    "Kết thúc sản xuất"
  ],
  "production.deleteProductionOrder": [
    "删除生产单",
    "Delete production order",
    "Xóa lệnh sản xuất"
  ],
  "production.refreshOrderAndStock": [
    "刷新单据与库存",
    "Refresh order and stock",
    "Làm mới lệnh và tồn kho"
  ],
  "production.thisHistoricalOrderContainsReceivedProductsVoidingThe": [
    "此历史生产单含已入库成品，整单作废还需入库权限，请联系有权限的人员处理。",
    "This historical order contains received products. Voiding the entire order requires receipt permission. Contact an authorized user.",
    "Lệnh lịch sử có thành phẩm đã nhập kho. Hủy toàn bộ lệnh cần quyền nhập kho. Hãy liên hệ người có quyền."
  ],
  "production.productionMaterialIssuesAndReturns": [
    "生产领退料",
    "Production material issues and returns",
    "Cấp và trả nguyên liệu sản xuất"
  ],
  "production.issuesAndReturns": [
    "领料与退料",
    "Issues and returns",
    "Cấp và trả nguyên liệu"
  ],
  "production.collectMaterialsFromTheWarehouseAfterIssueConfirmation": [
    "请前往仓库领料。仓库确认出库后，生产单将进入生产中，届时可登记。",
    "Collect materials from the warehouse. After issue confirmation, the order enters production and registration opens.",
    "Vui lòng đến kho nhận nguyên liệu. Sau khi kho xác nhận xuất, lệnh chuyển sang sản xuất và có thể ghi nhận."
  ],
  "production.unusedMaterialsRemainVerifyAndRequestAReturn": [
    "本单还有未用材料，请核对并申请退料，由仓库确认退回。",
    "Unused materials remain. Verify and request a return for warehouse confirmation.",
    "Lệnh còn nguyên liệu chưa dùng. Hãy kiểm tra và yêu cầu trả để kho xác nhận."
  ],
  "production.issuedBalanceConfirmedIssuesValidRegisteredUsageConfirmed": [
    "已领可用 = 已出库领料 − 有效登记耗料 − 已确认退料。待批准申请尚未变动库存。",
    "Issued balance = confirmed issues − valid registered usage − confirmed returns. Pending requests have not changed stock.",
    "Số dư đã cấp = đã xuất − tiêu hao hợp lệ − đã xác nhận trả. Yêu cầu chờ duyệt chưa làm đổi tồn kho."
  ],
  "production.issued": [
    "已领",
    "Issued",
    "Đã cấp"
  ],
  "production.used": [
    "已耗",
    "Used",
    "Đã dùng"
  ],
  "production.returned": [
    "已退",
    "Returned",
    "Đã trả"
  ],
  "production.remainingMaterialCost": [
    "剩余材料成本",
    "Remaining material cost",
    "Chi phí nguyên liệu còn lại"
  ],
  "production.requestSupplement": [
    "申请补料",
    "Request supplement",
    "Yêu cầu cấp thêm"
  ],
  "production.requestReturn": [
    "申请退料",
    "Request return",
    "Yêu cầu trả"
  ],
  "production.goToIssues": [
    "前往出库",
    "Go to issues",
    "Đi đến xuất kho"
  ],
  "production.goToReceipts": [
    "前往入库",
    "Go to receipts",
    "Đi đến nhập kho"
  ],
  "production.aMaterialRequestIsPendingHaveTheWarehouse": [
    "已有待批准材料单，请先由仓库确认或取消后再提交补料、退料申请。",
    "A material request is pending. Have the warehouse confirm or cancel it before requesting supplements or returns.",
    "Đang có phiếu nguyên liệu chờ duyệt. Cần kho xác nhận hoặc hủy trước khi yêu cầu cấp thêm hay trả."
  ],
  "production.materialCostsByLevel": [
    "分层材料成本",
    "Material costs by level",
    "Chi phí nguyên liệu theo cấp"
  ],
  "production.rawMaterialCostInvestedInAllLevels": [
    "已投入各层的原料成本",
    "Raw material cost invested in all levels",
    "Chi phí nguyên liệu đã đưa vào các cấp"
  ],
  "production.remainingSemiFinishedCostInOrder": [
    "单内剩余半成品成本",
    "Remaining semi-finished cost in order",
    "Chi phí bán thành phẩm còn lại trong lệnh"
  ],
  "production.productCostIncludesOnlyInputsTransferredIntoRoot": [
    "成品成本只包含已转入根层完工批次的投入，剩余半成品成本保留在本单。",
    "Product cost includes only inputs transferred into root-level completion batches. Remaining semi-finished costs stay in this order.",
    "Chi phí thành phẩm chỉ gồm đầu vào đã chuyển vào lô hoàn thành cấp gốc. Chi phí bán thành phẩm còn lại giữ trong lệnh."
  ],
  "production.thisOrderUsesWholeOrderRegistrationWithNo": [
    "此单沿用整单登记流程，没有历史半成品进度。",
    "This order uses whole-order registration with no historical semi-finished progress.",
    "Lệnh dùng quy trình ghi nhận toàn lệnh, chưa có tiến độ bán thành phẩm lịch sử."
  ],
  "production.enableLevelRegistrationUsingTheSavedRecipeRegister": [
    "按本单保存的配方启用分层登记？以后须先登记半成品，再供上层使用。",
    "Enable level registration using the saved recipe? Register semi-finished products first for use by parent levels.",
    "Bật ghi nhận theo cấp với công thức đã lưu? Cần ghi nhận bán thành phẩm trước để cấp trên sử dụng."
  ],
  "production.levelRegistrationEnabled": [
    "已启用分层登记。",
    "Level registration enabled.",
    "Đã bật ghi nhận theo cấp."
  ],
  "production.enableLevelRegistration": [
    "启用分层登记",
    "Enable level registration",
    "Bật ghi nhận theo cấp"
  ],
  "production.recipeStructureSnapshot": [
    "配方结构快照",
    "Recipe structure snapshot",
    "Cấu trúc công thức đã lưu"
  ],
  "production.productionProductReceipts": [
    "生产入库单",
    "Production product receipts",
    "Phiếu nhập sản xuất"
  ],
  "production.approveEachBatchSeparatelyPendingReceiptsDoNot": [
    "每批单独批准后才增加库存。半成品待入库须在结束生产前处理；成品可在结束生产后入库。半成品更正请作废入库单，成品更正请作废对应批次。",
    "Approve each batch separately to increase stock. Resolve semi-finished receipts before ending production; final products may be received afterwards. Void the receipt to correct semi-finished output, or void the batch to correct final output.",
    "Duyệt riêng từng lô. Chờ nhập không tăng tồn kho và vẫn nhập được sau khi kết thúc sản xuất. Hãy hủy lô tương ứng để sửa."
  ],
  "production.goToReceiptApproval": [
    "前往入库审批",
    "Go to receipt approval",
    "Đi đến duyệt nhập kho"
  ],
  "production.registeredReceiptsIncludePendingAndReceivedScrapCheck": [
    "入库登记数量包含待入库和已入库废料，实际入库状态请查看对应批次及入库单。",
    "Registered receipts include pending and received scrap. Check the corresponding batch and receipt for actual status.",
    "Số ghi nhận nhập gồm phế liệu chờ nhập và đã nhập. Xem trạng thái thực tế ở lô và phiếu nhập tương ứng."
  ],
  "production.orderVoidedScrapRecordsRemainReceivedQuantitiesHave": [
    "本单已作废，以上废料记录保留，已入库数量已扣回。",
    "Order voided. Scrap records remain; received quantities have been reversed.",
    "Lệnh đã hủy. Giữ hồ sơ phế liệu; số đã nhập đã được thu hồi."
  ],
  "production.usageRecords": [
    "耗料记录",
    "Usage records",
    "Hồ sơ tiêu hao"
  ],
  "production.actualUsageHereIsGroupedByFinalProduct": [
    "此处实际耗料按最终成品批次归属统计；各层已经投入的原材料及剩余数量见「领料与退料」，半成品进度见「分层生产」。",
    "Actual usage here is grouped by final product batch. See “Issues and returns” for raw inputs and remaining quantities, and “Production by level” for semi-finished progress.",
    "Tiêu hao thực tế tại đây thống kê theo lô thành phẩm cuối. Xem “Cấp và trả nguyên liệu” để biết lượng đã cấp và còn lại, “Sản xuất theo cấp” để biết tiến độ bán thành phẩm."
  ],
  "production.standardUsageUsesTheSavedNetUsageLoss": [
    "标准耗料按本单净用量、标准损耗率快照及实际合格产量计算，已含标准损耗；差异 = 实际耗料 − 标准耗料，差异率 = 差异 ÷ 标准耗料。各材料分别比较，不跨单位合计，也不从实际耗料中再次扣除废料。",
    "Standard usage uses the saved net usage/loss snapshot and accepted output, including standard loss. Variance = actual − standard; rate = variance ÷ standard. Compare materials individually without combining units or deducting scrap again.",
    "Tiêu hao tiêu chuẩn dựa trên định mức ròng, hao hụt đã lưu và sản lượng đạt, đã gồm hao hụt tiêu chuẩn. Chênh lệch = thực tế − tiêu chuẩn; tỷ lệ = chênh lệch ÷ tiêu chuẩn. So sánh riêng từng nguyên liệu, không cộng khác đơn vị hoặc trừ phế liệu lần nữa."
  ],
  "production.originalCompletionRecordsRetainedAboveThisOrderIs": [
    "以上保留原完工记录；本单已作废，相关库存和成本已回退。",
    "Original completion records retained above. This order is voided; related stock and costs have been reversed.",
    "Phía trên giữ hồ sơ hoàn thành gốc. Lệnh đã hủy; tồn kho và chi phí liên quan đã hoàn lại."
  ],
  "production.stockReadAt2": [
    "库存读取于",
    "Stock read at ",
    "Tồn kho đọc lúc "
  ],
  "production.draftsAndPendingIssueRequestsDoNotReserve": [
    "草稿与待批准领料单不预留库存，仓库确认出库时重新校验。",
    "Drafts and pending issue requests do not reserve stock. Stock is revalidated on warehouse confirmation.",
    "Nháp và phiếu chờ duyệt không giữ chỗ tồn kho. Kho kiểm tra lại khi xác nhận xuất."
  ],
  "production.productionOrders": [
    "生产单",
    "Production orders",
    "Lệnh sản xuất"
  ],
  "production.planProductionFromRecipesCollectWarehouseMaterialsRegister": [
    "按配方安排生产，仓库领料后登记实际耗料和合格成品，再由仓库逐批批准入库。",
    "Plan production from recipes, collect warehouse materials, register actual usage and accepted output, then approve receipts by batch.",
    "Lập sản xuất theo công thức, nhận nguyên liệu, ghi nhận tiêu hao thực tế và thành phẩm đạt, sau đó kho duyệt nhập từng lô."
  ],
  "production.viewOrdersAssignedToYourGroupAndRegister": [
    "查看派给本组的生产单，登记本批合格产量和实际耗料。",
    "View orders assigned to your group and register this batch's accepted output and actual usage.",
    "Xem lệnh phân cho tổ và ghi nhận sản lượng đạt, tiêu hao thực tế của lô."
  ],
  "production.scanToRegister": [
    "扫码登记",
    "Scan to register",
    "Quét mã ghi nhận"
  ],
  "production.searchProductionOrders": [
    "搜索生产单",
    "Search production orders",
    "Tìm lệnh sản xuất"
  ],
  "production.searchOrderNumberProductCodeOrRecipe": [
    "搜索单号、成品名称、编码或配方",
    "Search order number, product, code or recipe",
    "Tìm số lệnh, thành phẩm, mã hoặc công thức"
  ],
  "production.productionOrderStatus": [
    "生产单状态",
    "Production order status",
    "Trạng thái lệnh sản xuất"
  ],
  "production.planned": [
    "计划",
    "Planned ",
    "Kế hoạch "
  ],
  "production.accepted": [
    " · 合格 {{v0}} {{v1}}",
    " · Accepted {{v0}} {{v1}}",
    " · Đạt {{v0}} {{v1}}"
  ],
  "production.createdBy": [
    "· 创建人",
    "· Created by ",
    "· Người tạo "
  ],
  "production.viewProductionOrder": [
    "查看生产单 {{v0}}",
    "View production order {{v0}}",
    "Xem lệnh sản xuất {{v0}}"
  ],
  "production.viewDetails": [
    "查看详情",
    "View details",
    "Xem chi tiết"
  ],
  "production.noMatchingProductionOrders": [
    "暂无匹配的生产单。",
    "No matching production orders.",
    "Không có lệnh sản xuất phù hợp."
  ],
  "production.noProductionOrdersAssignedToThisGroup": [
    "暂无派给本组的生产单。",
    "No production orders assigned to this group.",
    "Chưa có lệnh sản xuất phân cho tổ này."
  ],
  "production.noProductionGroupAssignedContactAnAdministrator": [
    "尚未分配生产小组，请联系管理员。",
    "No production group assigned. Contact an administrator.",
    "Chưa được phân tổ sản xuất. Hãy liên hệ quản trị viên."
  ],
  "production.qualityChartsForThisMaterial": [
    "当前物料品质图表",
    "Quality charts for this material",
    "Biểu đồ chất lượng vật tư này"
  ],
  "production.retry": [
    "重试",
    "Retry",
    "Thử lại"
  ],
  "production.loadingQualityCharts": [
    "正在读取品质图表…",
    "Loading quality charts…",
    "Đang tải biểu đồ chất lượng…"
  ],
  "production.noQualityCharts": [
    "暂无品质图表。",
    "No quality charts.",
    "Chưa có biểu đồ chất lượng."
  ],
  "production.viewChart": [
    "查看图表",
    "View chart",
    "Xem biểu đồ"
  ],
  "production.qualityManagementFeatures": [
    "品质管理功能",
    "Quality management features",
    "Chức năng quản lý chất lượng"
  ],
  "production.acceptances": [
    "验收单",
    "Acceptances",
    "Phiếu nghiệm thu"
  ],
  "production.templateConfiguration": [
    "模板配置",
    "Template configuration",
    "Thiết lập mẫu"
  ],
  "production.charts": [
    "图表",
    "Charts",
    "Biểu đồ"
  ],
  "production.downloadFailed": [
    "下载失败。",
    "Download failed.",
    "Tải xuống thất bại."
  ],
  "production.acceptanceTemplateXlsx": [
    "验收单模板.xlsx",
    "Acceptance-template.xlsx",
    "Mau-nghiem-thu.xlsx"
  ],
  "production.selected": [
    "已选中",
    "Selected",
    "Đã chọn"
  ],
  "production.unselected": [
    "未选中",
    "Unselected",
    "Chưa chọn"
  ],
  "production.unrecognizedMarker": [
    "未识别标记",
    "Unrecognized marker",
    "Dấu không nhận dạng"
  ],
  "production.cannotSplit": [
    "无法拆分",
    "Cannot split",
    "Không thể tách"
  ],
  "production.blankSegment": [
    "空白片段",
    "Blank segment",
    "Đoạn trống"
  ],
  "production.optionSplitResults": [
    "选项拆分结果",
    "Option split results",
    "Kết quả tách lựa chọn"
  ],
  "production.splitResults": [
    "拆分结果（",
    "Split results (",
    "Kết quả tách ("
  ],
  "production.items": [
    "项）",
    " items)",
    " mục)"
  ],
  "production.exactWholeCellMatchPlain": [
    "整格文字精确匹配（plain）",
    "Exact whole-cell match (plain)",
    "Khớp chính xác toàn ô (plain)"
  ],
  "production.splitBySpecifiedDelimiter": [
    "按指定分隔符拆分",
    "Split by specified delimiter",
    "Tách theo ký tự phân cách"
  ],
  "production.splitByOptionMarkers": [
    "按选项标记拆分",
    "Split by option markers",
    "Tách theo dấu lựa chọn"
  ],
  "production.configureOptionRulesBeforeViewingSplitResults": [
    "请先完成选项规则配置，再查看拆分结果。",
    "Configure option rules before viewing split results.",
    "Thiết lập quy tắc lựa chọn trước khi xem kết quả tách."
  ],
  "production.isEmptyThereAreNoOptionsToSplit": [
    "{{v0}}为空，没有可拆分的选项。",
    "{{v0}} is empty; there are no options to split.",
    "{{v0}} trống, không có lựa chọn để tách."
  ],
  "production.processedContent": [
    "处理后的内容",
    "Processed content",
    "Nội dung đã xử lý"
  ],
  "production.originalContent": [
    "原始内容",
    "Original content",
    "Nội dung gốc"
  ],
  "production.item": [
    "项",
    "Item ",
    "Mục "
  ],
  "production.matchesAnAllowedOption": [
    "匹配允许选项",
    "Matches an allowed option",
    "Khớp lựa chọn cho phép"
  ],
  "production.doesNotMatchAllowedOptions": [
    "未匹配允许选项",
    "Does not match allowed options",
    "Không khớp lựa chọn cho phép"
  ],
  "production.rawSegment": [
    "拆分原文",
    "Raw segment",
    "Văn bản gốc của đoạn"
  ],
  "production.empty": [
    "（空）",
    "(empty)",
    "(trống)"
  ],
  "production.optionText": [
    "选项文字",
    "Option text",
    "Văn bản lựa chọn"
  ],
  "production.detectedMarker": [
    "识别标记",
    "Detected marker",
    "Dấu nhận dạng"
  ],
  "production.none": [
    "（无）",
    "(none)",
    "(không)"
  ],
  "production.viewSplitResults": [
    "查看拆分结果（",
    "View split results (",
    "Xem kết quả tách ("
  ],
  "production.percentageValueUnit9595": [
    "百分数值，单位 %（95% → 95）",
    "Percentage value, unit % (95% → 95)",
    "Giá trị phần trăm, đơn vị % (95% → 95)"
  ],
  "production.notApplicable": [
    "不适用",
    "Not applicable",
    "Không áp dụng"
  ],
  "production.notEntered": [
    "未填写",
    "Not entered",
    "Chưa nhập"
  ],
  "production.parseResult": [
    "解析结果",
    "Parse result",
    "Kết quả phân tích"
  ],
  "production.parsedValue": [
    "解析值",
    "Parsed value",
    "Giá trị phân tích"
  ],
  "production.manuallyCorrected": [
    "手动修正",
    "Manually corrected",
    "Đã sửa thủ công"
  ],
  "production.correctedContent": [
    "修正后内容",
    "Corrected content",
    "Nội dung sau sửa"
  ],
  "production.viewProcessingAndSplitting": [
    "查看处理与拆分过程",
    "View processing and splitting",
    "Xem quá trình xử lý và tách"
  ],
  "production.actualObjectReadRange": [
    "对象实际读取范围",
    "Actual object read range",
    "Vùng đọc thực tế của đối tượng"
  ],
  "production.read": [
    "实际读取",
    "Read ",
    "Đã đọc "
  ],
  "production.columns": [
    "列",
    " columns",
    " cột"
  ],
  "production.rows": [
    "行",
    " rows",
    " dòng"
  ],
  "production.noDataRange": [
    "无数据区域",
    "No data range",
    "Không có vùng dữ liệu"
  ],
  "production.endOfFixedRange": [
    "固定区域结束",
    "End of fixed range",
    "Hết vùng cố định"
  ],
  "production.consecutiveBlankColumns": [
    "遇到连续空列",
    "Consecutive blank columns",
    "Gặp các cột trống liên tiếp"
  ],
  "production.consecutiveBlankRows": [
    "遇到连续空行",
    "Consecutive blank rows",
    "Gặp các dòng trống liên tiếp"
  ],
  "production.endLabelReached": [
    "遇到结束标签",
    "End label reached",
    "Gặp nhãn kết thúc"
  ],
  "production.endOfWorksheetUsedRange": [
    "到达工作表已用区域末尾",
    "End of worksheet used range",
    "Hết vùng đã dùng của trang tính"
  ],
  "production.records": [
    "条记录",
    " records",
    " bản ghi"
  ],
  "production.sourceColumn": [
    "源列",
    "Source column",
    "Cột nguồn"
  ],
  "production.sourceRow": [
    "源行",
    "Source row",
    "Dòng nguồn"
  ],
  "production.invalid": [
    "（无效）",
    "(invalid)",
    "(không hợp lệ)"
  ],
  "production.notEntered2": [
    "（未填写）",
    "(not entered)",
    "(chưa nhập)"
  ],
  "production.itemRule": [
    "项目规则：",
    "Item rule: ",
    "Quy tắc hạng mục: "
  ],
  "production.original": [
    "原文：",
    "Original: ",
    "Văn bản gốc: "
  ],
  "production.noEntriesInTheValueRangeYet": [
    "值区域尚无填写记录。",
    "No entries in the value range yet.",
    "Chưa có bản ghi trong vùng giá trị."
  ],
  "production.processedContent2": [
    "处理后内容",
    "Processed content",
    "Nội dung sau xử lý"
  ],
  "production.viewContentProcessing": [
    "查看内容处理",
    "View content processing",
    "Xem xử lý nội dung"
  ],
  "production.checkPassed": [
    "核对通过",
    "Check passed",
    "Đối chiếu đạt"
  ],
  "production.differencesFound": [
    "发现差异",
    "Differences found",
    "Phát hiện chênh lệch"
  ],
  "production.manualReviewRequired": [
    "待人工核对",
    "Manual review required",
    "Cần đối chiếu thủ công"
  ],
  "production.systemCheckResults": [
    "系统核对结果",
    "System check results",
    "Kết quả đối chiếu hệ thống"
  ],
  "production.theseChecksUseTemplateRulesOriginalReportDecisions": [
    "以下为模板规则的核对结果，原报告判定保持原样。没有核对规则覆盖的项目不代表已通过检查。",
    "These checks use template rules; original report decisions remain unchanged. Items not covered by a rule are not automatically considered passed.",
    "Kết quả này dựa trên quy tắc mẫu; kết luận báo cáo gốc giữ nguyên. Hạng mục không có quy tắc không tự động được coi là đạt."
  ],
  "production.samplePart": [
    "样本／部位",
    "Sample / part",
    "Mẫu / vị trí"
  ],
  "production.measuredValue": [
    "实测值",
    "Measured value",
    "Giá trị đo"
  ],
  "production.lowerLimit": [
    "下限",
    "Lower limit",
    "Giới hạn dưới"
  ],
  "production.upperLimit": [
    "上限",
    "Upper limit",
    "Giới hạn trên"
  ],
  "production.check": [
    "核对",
    "Check",
    "Đối chiếu"
  ],
  "production.noLimit": [
    "不限",
    "No limit",
    "Không giới hạn"
  ],
  "production.withinRange": [
    "范围内",
    "Within range",
    "Trong phạm vi"
  ],
  "production.outOfRange": [
    "超限",
    "Out of range",
    "Vượt giới hạn"
  ],
  "production.viewSourceLocations": [
    "查看来源位置",
    "View source locations",
    "Xem vị trí nguồn"
  ],
  "production.locate": [
    "· 定位",
    "· Locate",
    "· Định vị"
  ],
  "production.parsedResultsForTemplateWorksheets": [
    "模板各工作表解析结果",
    "Parsed results for template worksheets",
    "Kết quả phân tích các trang tính mẫu"
  ],
  "production.acceptanceParseResults": [
    "验收解析结果",
    "Acceptance parse results",
    "Kết quả phân tích nghiệm thu"
  ],
  "production.switchWorksheet": [
    "工作表切换",
    "Switch worksheet",
    "Chuyển trang tính"
  ],
  "production.currentWorksheet": [
    "当前工作表",
    "Current worksheet",
    "Trang tính hiện tại"
  ],
  "production.worksheets": [
    "个工作表",
    " worksheets",
    " trang tính"
  ],
  "production.previousSheet": [
    "上一张",
    "Previous sheet",
    "Trang trước"
  ],
  "production.nextSheet": [
    "下一张",
    "Next sheet",
    "Trang sau"
  ],
  "production.worksheet": [
    "工作表 {{v0}}",
    "Worksheet {{v0}}",
    "Trang tính {{v0}}"
  ],
  "production.fields": [
    "个字段",
    " fields",
    " trường"
  ],
  "production.issues": [
    " · {{v0}} 处问题",
    " · {{v0}} issues",
    " · {{v0}} vấn đề"
  ],
  "production.manualCorrectionHistory": [
    "手动修正记录",
    "Manual correction history",
    "Lịch sử sửa thủ công"
  ],
  "production.manualCorrections": [
    "手动修正记录 ·",
    "Manual corrections · ",
    "Sửa thủ công · "
  ],
  "production.locations": [
    "处",
    " locations",
    " vị trí"
  ],
  "production.theFollowingDataWasManuallyCorrectedTheOriginal": [
    "以下数据经过手动修正；原始 Excel 保留不变，解析及图表使用修正后的数据。",
    "The following data was manually corrected. The original Excel remains unchanged; parsing and charts use corrected data.",
    "Dữ liệu dưới đây đã sửa thủ công. Excel gốc giữ nguyên; phân tích và biểu đồ dùng dữ liệu sau sửa."
  ],
  "production.location": [
    "位置",
    "Location",
    "Vị trí"
  ],
  "production.up": [
    "上",
    "up",
    "trên"
  ],
  "production.down": [
    "下",
    "down",
    "dưới"
  ],
  "production.left": [
    "左",
    "left",
    "trái"
  ],
  "production.right": [
    "右",
    "right",
    "phải"
  ],
  "production.theTemplateHasUnsavedOrIncompleteConfigurationLeave": [
    "模板尚有未保存或未完成的配置，确定离开？",
    "The template has unsaved or incomplete configuration. Leave?",
    "Mẫu có thiết lập chưa lưu hoặc chưa hoàn tất. Rời đi?"
  ],
  "production.step1SelectPropertyHeadersSelectedRange": [
    "当前为第 1 步（选择属性表头），本次选区 {{v0}}。{{v1}}",
    "Step 1 (select property headers), selected range {{v0}}. {{v1}}",
    "Bước 1 (chọn tiêu đề thuộc tính), vùng đã chọn {{v0}}. {{v1}}"
  ],
  "production.completeOrCancelTheCurrentFieldConfigurationFirst": [
    "请先完成或取消当前字段配置。",
    "Complete or cancel the current field configuration first.",
    "Hoàn tất hoặc hủy thiết lập trường hiện tại trước."
  ],
  "production.alreadyHasAKeyHoldShiftAndClick": [
    "{{v0}} 已配置 Key，请按住 Shift 点击取消选中后重试。",
    "{{v0}} already has a Key. Hold Shift and click to deselect it, then retry.",
    "{{v0}} đã có Key. Giữ Shift và nhấp để bỏ chọn rồi thử lại."
  ],
  "production.someKeysInThisDirectionExceedTheWorksheet": [
    "所选方向存在超出工作表边界的 Key，请调整选择。",
    "Some Keys in this direction exceed the worksheet boundary. Adjust the selection.",
    "Có Key theo hướng này vượt biên trang tính. Hãy điều chỉnh lựa chọn."
  ],
  "production.addedRegularKeysAllInitiallyStringsYouCan": [
    "已批量添加 {{v0}} 个普通 Key，默认均为字符串，可分别编辑。",
    "Added {{v0}} regular Keys, all initially strings. You can edit them individually.",
    "Đã thêm {{v0}} Key thường, mặc định là chuỗi. Có thể sửa riêng từng Key."
  ],
  "production.fieldConfigurationUpdatedEditOtherFieldsOrSave": [
    "字段配置已更新，可继续编辑其他字段或保存模板草稿。",
    "Field configuration updated. Edit other fields or save the template draft.",
    "Đã cập nhật thiết lập trường. Có thể sửa trường khác hoặc lưu nháp mẫu."
  ],
  "production.objectAddedYouCanContinueEditingPropertyRules": [
    "已添加对象“{{v0}}”，可继续编辑属性规则。",
    "Object “{{v0}}” added. You can continue editing property rules.",
    "Đã thêm đối tượng “{{v0}}”. Có thể tiếp tục sửa quy tắc thuộc tính."
  ],
  "production.changesToThisFieldHaveNotBeenApplied": [
    "当前字段的修改尚未应用，确定放弃修改并返回字段列表？",
    "Changes to this field have not been applied. Discard them and return to the field list?",
    "Thay đổi trường chưa được áp dụng. Bỏ thay đổi và về danh sách trường?"
  ],
  "production.completeOrCancelTheCurrentConfigurationFirst": [
    "请先完成或取消当前配置。",
    "Complete or cancel the current configuration first.",
    "Hoàn tất hoặc hủy thiết lập hiện tại trước."
  ],
  "production.excelLoadedAddCustomKeysDirectlyOrRight": [
    "已读取 Excel，可直接添加自定义 Key，或右键单元格添加字段或对象 Key；按住 Shift 点选多个普通 Key 可批量添加。",
    "Excel loaded. Add custom Keys directly, or right-click a cell to add fields or object Keys. Hold Shift to select multiple regular Keys for bulk addition.",
    "Đã đọc Excel. Thêm Key tùy chỉnh hoặc nhấp phải ô để thêm trường hay Key đối tượng. Giữ Shift để chọn nhiều Key thường và thêm hàng loạt."
  ],
  "production.enterATemplateNameOf160Characters": [
    "请输入 1–60 字模板名称。",
    "Enter a template name of 1–60 characters.",
    "Nhập tên mẫu từ 1–60 ký tự."
  ],
  "production.theTableDoesNotMatchExistingFieldConfiguration": [
    "表格与现有字段配置不一致：{{v0}} 请调整表格，或取消“保留字段配置”后重新配置。",
    "The table does not match existing field configuration: {{v0}} Adjust the table, or clear “Keep field configuration” and reconfigure.",
    "Bảng không khớp thiết lập trường: {{v0}} Hãy điều chỉnh bảng hoặc bỏ “Giữ thiết lập trường” và thiết lập lại."
  ],
  "production.tableGeneratedConfigureFieldsAndSaveTheDraft": [
    "表格已生成，可继续配置字段并保存草稿；保存后再发布，供在线填写验收单。",
    "Table generated. Configure fields and save the draft, then publish it for online acceptances.",
    "Đã tạo bảng. Thiết lập trường và lưu nháp, sau đó phát hành để điền phiếu nghiệm thu trực tuyến."
  ],
  "production.configurationIsUnsavedReturnToTheList": [
    "配置尚未保存，确定返回列表？",
    "Configuration is unsaved. Return to the list?",
    "Thiết lập chưa lưu. Trở về danh sách?"
  ],
  "production.blank": [
    "空白",
    "Blank",
    "Trống"
  ],
  "production.valueRangeMustCoverRowsRightOfColumn": [
    "值区域须覆盖第 {{v0}}～{{v1}} 行，位于 {{v2}} 列右侧，每列一条记录。",
    "Value range must cover rows {{v0}}–{{v1}}, right of column {{v2}}, with one record per column.",
    "Vùng giá trị phải gồm dòng {{v0}}–{{v1}}, bên phải cột {{v2}}, mỗi cột một bản ghi."
  ],
  "production.valueRangeMustCoverColumnsBelowRowWith": [
    "值区域须覆盖 {{v0}}～{{v1}} 列，位于第 {{v2}} 行下方，每行一条记录。",
    "Value range must cover columns {{v0}}–{{v1}}, below row {{v2}}, with one record per row.",
    "Vùng giá trị phải gồm cột {{v0}}–{{v1}}, dưới dòng {{v2}}, mỗi dòng một bản ghi."
  ],
  "production.draftSourceExcelReplacedReconfigureFieldsPublishedVersions": [
    "草稿已更换原始 Excel，请重新配置字段；已发布版本保留。",
    "Draft source Excel replaced. Reconfigure fields; published versions remain.",
    "Đã thay Excel gốc của bản nháp. Hãy thiết lập lại trường; phiên bản đã phát hành được giữ."
  ],
  "production.uploadTemplateExcel": [
    "上传模板 Excel",
    "Upload template Excel",
    "Tải lên Excel mẫu"
  ],
  "production.qualityManagement": [
    "品质管理",
    "Quality management",
    "Quản lý chất lượng"
  ],
  "production.createTemplatesAndFillAcceptancesOnlineOrImport": [
    "在线制作模板、填写验收单，或导入已有 Excel，保留验收数据及文件。",
    "Create templates and fill acceptances online, or import Excel, retaining inspection data and files.",
    "Tạo mẫu, điền nghiệm thu trực tuyến hoặc nhập Excel, giữ dữ liệu nghiệm thu và tệp."
  ],
  "production.createTemplateOnline": [
    "在线新建模板",
    "Create template online",
    "Tạo mẫu trực tuyến"
  ],
  "production.createTemplateFromExcel": [
    "上传 Excel 新建模板",
    "Create template from Excel",
    "Tạo mẫu từ Excel"
  ],
  "production.r2IsNotConfiguredDesignTemplatesOnlineOr": [
    "尚未配置 R2，可以先在线制作模板或上传预览并配置字段；保存前需管理员完成 R2 连接设置。",
    "R2 is not configured. Design templates online or upload and preview fields now; an administrator must configure R2 before saving.",
    "Chưa thiết lập R2. Có thể tạo mẫu trực tuyến hoặc tải lên để xem và thiết lập trường; quản trị viên phải kết nối R2 trước khi lưu."
  ],
  "production.configureR2": [
    "配置 R2",
    "Configure R2",
    "Thiết lập R2"
  ],
  "production.acceptanceTemplates": [
    "验收单模板",
    "Acceptance templates",
    "Mẫu nghiệm thu"
  ],
  "production.searchAcceptanceTemplates": [
    "搜索验收单模板",
    "Search acceptance templates",
    "Tìm mẫu nghiệm thu"
  ],
  "production.searchTemplateName": [
    "搜索模板名称",
    "Search template name",
    "Tìm tên mẫu"
  ],
  "production.templateStatus": [
    "模板状态",
    "Template status",
    "Trạng thái mẫu"
  ],
  "production.draft": [
    "草稿",
    "Draft",
    "Nháp"
  ],
  "production.templateName": [
    "模板名称",
    "Template name",
    "Tên mẫu"
  ],
  "production.sourceFileWorksheet": [
    "原始文件 / 工作表",
    "Source file / worksheet",
    "Tệp gốc / trang tính"
  ],
  "production.fields2": [
    "字段",
    "Fields",
    "Trường"
  ],
  "production.status": [
    "状态",
    "Status",
    "Trạng thái"
  ],
  "production.updatedBy": [
    "更新人",
    "Updated by",
    "Người cập nhật"
  ],
  "production.actions": [
    "操作",
    "Actions",
    "Thao tác"
  ],
  "production.unpublishedDraft": [
    "有未发布草稿",
    "Unpublished draft",
    "Có nháp chưa phát hành"
  ],
  "production.enabledV": [
    "已启用 v{{v0}}",
    "Enabled v{{v0}}",
    "Đang bật v{{v0}}"
  ],
  "production.downloadExcel": [
    "下载 Excel",
    "Download Excel",
    "Tải Excel"
  ],
  "production.noMatchingAcceptanceTemplates": [
    "暂无匹配的验收单模板",
    "No matching acceptance templates",
    "Không có mẫu nghiệm thu phù hợp"
  ],
  "production.selectExcelFile": [
    "选择 Excel 文件",
    "Select Excel file",
    "Chọn tệp Excel"
  ],
  "production.backToTemplates": [
    "返回模板列表",
    "Back to templates",
    "Trở về danh sách mẫu"
  ],
  "production.editAcceptanceTemplate": [
    "编辑验收单模板",
    "Edit acceptance template",
    "Sửa mẫu nghiệm thu"
  ],
  "production.newAcceptanceTemplate": [
    "新建验收单模板",
    "New acceptance template",
    "Tạo mẫu nghiệm thu"
  ],
  "production.unsavedChanges": [
    "有未保存修改",
    "Unsaved changes",
    "Có thay đổi chưa lưu"
  ],
  "production.publishedVersions": [
    " · 已发布 {{v0}} 个版本",
    " · {{v0}} published versions",
    " · {{v0}} phiên bản đã phát hành"
  ],
  "production.editTableContentAndFormatting": [
    "编辑表格内容与格式",
    "Edit table content and formatting",
    "Sửa nội dung và định dạng bảng"
  ],
  "production.downloadSourceExcel": [
    "下载原始 Excel",
    "Download source Excel",
    "Tải Excel gốc"
  ],
  "production.templateDraftSavedSourceExcelRetainedInR2": [
    "模板草稿已保存，原始 Excel 保留在 R2。",
    "Template draft saved; source Excel retained in R2.",
    "Đã lưu nháp mẫu; Excel gốc giữ trong R2."
  ],
  "production.saveDraft": [
    "保存草稿",
    "Save draft",
    "Lưu nháp"
  ],
  "production.templateEnabledUsersCanDownloadTheSourceExcel": [
    "模板已启用，用户可以下载原始 Excel 填写。",
    "Template enabled. Users can download the source Excel to fill in.",
    "Đã bật mẫu. Người dùng có thể tải Excel gốc để điền."
  ],
  "production.publishNewVersion": [
    "发布新版本",
    "Publish new version",
    "Phát hành phiên bản mới"
  ],
  "production.enableTemplate": [
    "启用模板",
    "Enable template",
    "Bật mẫu"
  ],
  "production.importFieldConfiguration": [
    "导入字段配置",
    "Import field configuration",
    "Nhập thiết lập trường"
  ],
  "production.readAPreparedTemplateJsonConfigurationAfterValidation": [
    "读取已准备好的模板 JSON 配置，校验通过后替换当前草稿字段，原 Excel 不变。",
    "Read a prepared template JSON configuration. After validation it replaces draft fields, leaving source Excel unchanged.",
    "Đọc thiết lập JSON mẫu đã chuẩn bị. Sau kiểm tra sẽ thay trường nháp, giữ nguyên Excel gốc."
  ],
  "production.importTemplateFieldConfiguration": [
    "导入模板字段配置",
    "Import template field configuration",
    "Nhập thiết lập trường mẫu"
  ],
  "production.fieldConfigurationMustNotExceed2Mb": [
    "字段配置不能超过 2 MB。",
    "Field configuration must not exceed 2 MB.",
    "Thiết lập trường không được vượt 2 MB."
  ],
  "production.importingReplacesCurrentDraftFieldsContinue": [
    "导入配置将替换当前草稿字段，是否继续？",
    "Importing replaces current draft fields. Continue?",
    "Nhập thiết lập sẽ thay trường nháp hiện tại. Tiếp tục?"
  ],
  "production.fieldConfigurationImportedVerifyTheSampleParsePreview": [
    "字段配置已导入，请查看样表解析预览并核对后保存、启用。",
    "Field configuration imported. Verify the sample parse preview before saving and enabling.",
    "Đã nhập thiết lập trường. Kiểm tra bản xem trước phân tích mẫu trước khi lưu và bật."
  ],
  "production.description": [
    "说明",
    "Description",
    "Mô tả"
  ],
  "production.worksheet2": [
    "工作表",
    "Worksheet",
    "Trang tính"
  ],
  "production.templateWorksheet": [
    "模板工作表",
    "Template worksheet",
    "Trang tính mẫu"
  ],
  "production.switchingWorksheetsClearsCurrentDraftFieldsContinue": [
    "切换工作表会清空当前草稿字段，是否继续？",
    "Switching worksheets clears current draft fields. Continue?",
    "Đổi trang tính sẽ xóa trường nháp hiện tại. Tiếp tục?"
  ],
  "production.replacingExcelClearsDraftFieldsAndUnsavedChanges": [
    "更换 Excel 将清空草稿字段和未保存修改，已发布版本保留。是否继续？",
    "Replacing Excel clears draft fields and unsaved changes. Published versions remain. Continue?",
    "Thay Excel sẽ xóa trường nháp và thay đổi chưa lưu. Phiên bản đã phát hành được giữ. Tiếp tục?"
  ],
  "production.replaceSourceExcel": [
    "更换原始 Excel",
    "Replace source Excel",
    "Thay Excel gốc"
  ],
  "production.savingSourceExcelRequiresAnR2Connection": [
    "原始 Excel 保存需要 R2 连接配置。",
    "Saving source Excel requires an R2 connection.",
    "Lưu Excel gốc cần kết nối R2."
  ],
  "production.objectKey": [
    "对象 Key：",
    "Object Key: ",
    "Key đối tượng: "
  ],
  "production.unnamed": [
    "未命名",
    "Unnamed",
    "Chưa đặt tên"
  ],
  "production.step1SelectCompleteMultiLevelHeadersOnly": [
    "第 1 步：仅框选完整的多级表头，不含明细数据",
    "Step 1: select complete multi-level headers only, excluding data",
    "Bước 1: chỉ chọn toàn bộ tiêu đề nhiều cấp, không gồm dữ liệu"
  ],
  "production.step1SelectPropertyHeadersOnlyOneContinuous": [
    "第 1 步：仅框选属性表头（连续单行或单列），不含明细数据",
    "Step 1: select property headers only (one continuous row or column), excluding data",
    "Bước 1: chỉ chọn tiêu đề thuộc tính (một dòng hoặc cột liên tục), không gồm dữ liệu"
  ],
  "production.step2ConfirmObjectProperties": [
    "第 2 步：确认对象属性",
    "Step 2: confirm object properties",
    "Bước 2: xác nhận thuộc tính đối tượng"
  ],
  "production.step3SelectValuesRightOfPropertyColumns": [
    "第 3 步：请框选属性列右侧的值区域，起止行与属性区一致，每列一条记录",
    "Step 3: select values right of property columns, covering the same rows, one record per column",
    "Bước 3: chọn vùng giá trị bên phải cột thuộc tính, cùng phạm vi dòng, mỗi cột một bản ghi"
  ],
  "production.step3SelectValuesBelowPropertyRowsCovering": [
    "第 3 步：请框选属性行下方的值区域，起止列与属性区一致，每行一条记录",
    "Step 3: select values below property rows, covering the same columns, one record per row",
    "Bước 3: chọn vùng giá trị dưới dòng thuộc tính, cùng phạm vi cột, mỗi dòng một bản ghi"
  ],
  "production.step4PreviewAndFinish": [
    "第 4 步：预览并完成",
    "Step 4: preview and finish",
    "Bước 4: xem trước và hoàn tất"
  ],
  "production.reselectProperties": [
    "返回重选属性",
    "Reselect properties",
    "Chọn lại thuộc tính"
  ],
  "production.cancelReselection": [
    "取消重选",
    "Cancel reselection",
    "Hủy chọn lại"
  ],
  "production.cancelAddingObject": [
    "取消添加对象",
    "Cancel adding object",
    "Hủy thêm đối tượng"
  ],
  "production.headerMode": [
    "表头模式",
    "Header mode",
    "Chế độ tiêu đề"
  ],
  "production.objectHeaderMode": [
    "对象表头模式",
    "Object header mode",
    "Chế độ tiêu đề đối tượng"
  ],
  "production.regularHeaderSingleLogicalRowOrColumn": [
    "普通表头（单行或单列逻辑格）",
    "Regular header (single logical row or column)",
    "Tiêu đề thường (một dòng hoặc cột ô logic)"
  ],
  "production.multiLevelHeaderCompleteHeaderRange": [
    "多级表头（完整表头区域）",
    "Multi-level header (complete header range)",
    "Tiêu đề nhiều cấp (toàn bộ vùng tiêu đề)"
  ],
  "production.orientation": [
    "排列方向",
    "Orientation",
    "Hướng bố trí"
  ],
  "production.multiLevelHeaderOrientation": [
    "多级表头排列方向",
    "Multi-level header orientation",
    "Hướng tiêu đề nhiều cấp"
  ],
  "production.horizontalHeadersOneRecordPerRowBelow": [
    "横向表头：下方每行一条记录",
    "Horizontal headers: one record per row below",
    "Tiêu đề ngang: mỗi dòng bên dưới một bản ghi"
  ],
  "production.verticalHeadersOneRecordPerColumnToThe": [
    "竖向表头：右侧每列一条记录",
    "Vertical headers: one record per column to the right",
    "Tiêu đề dọc: mỗi cột bên phải một bản ghi"
  ],
  "production.selectCompleteMultiLevelHeadersEachFinalColumn": [
    "框选完整的多级表头，按末级列或行生成独立属性；上级分组保留在属性名称中，确认后再框选取值区域。默认均为字符串，可继续修改类型。",
    "Select complete multi-level headers. Each final column or row becomes a property, retaining parent groups in its name. Confirm, then select values. Types default to strings and can be changed.",
    "Chọn toàn bộ tiêu đề nhiều cấp. Mỗi cột hoặc dòng cuối tạo một thuộc tính, giữ nhóm cấp trên trong tên. Xác nhận rồi chọn vùng giá trị. Mặc định là chuỗi và có thể đổi kiểu."
  ],
  "production.selectOnlyHeadersContainingPropertyNamesReleaseTo": [
    "本步只选择属性名称所在的表头；松开鼠标后确认属性，再进入选择值区域。对象 Key 的单元格也可以同时作为属性表头，需要读取时请一并框选。",
    "Select only headers containing property names. Release to confirm properties, then select values. Object Key cells may also be property headers; include them if needed.",
    "Chỉ chọn tiêu đề chứa tên thuộc tính. Thả chuột để xác nhận rồi chọn vùng giá trị. Ô Key đối tượng cũng có thể là tiêu đề thuộc tính; hãy chọn kèm nếu cần đọc."
  ],
  "production.objectValueRangeRequirements": [
    "对象值区域要求",
    "Object value range requirements",
    "Yêu cầu vùng giá trị đối tượng"
  ],
  "production.step3SelectDetailValueRange": [
    "第 3 步：选择明细值区域",
    "Step 3: select detail value range",
    "Bước 3: chọn vùng giá trị chi tiết"
  ],
  "production.confirmedHeaders": [
    "已确认表头：",
    "Confirmed headers: ",
    "Tiêu đề đã xác nhận: "
  ],
  "production.readFromTheSelectedStartUsingTheTermination": [
    "从框选区域起点按终止策略读取。",
    "Read from the selected start using the termination rule.",
    "Đọc từ điểm đầu đã chọn theo quy tắc kết thúc."
  ],
  "production.selectTheRecordRangeYourselfExcludeNotesAnd": [
    "记录范围由你框选，请排除不属于明细的备注、合计行。",
    "Select the record range yourself; exclude notes and totals unrelated to details.",
    "Tự chọn phạm vi bản ghi; loại các dòng ghi chú và tổng không thuộc chi tiết."
  ],
  "production.dragToSelectTheValueRangeThenRelease": [
    "请在表格中拖选取值区域，松开鼠标后写入。",
    "Drag to select the value range, then release to apply.",
    "Kéo để chọn vùng giá trị rồi thả để áp dụng."
  ],
  "production.cancelSelection": [
    "取消框选",
    "Cancel selection",
    "Hủy chọn vùng"
  ],
  "production.keysSelected": [
    "已选择 {{v0}} 个 Key",
    "{{v0}} Keys selected",
    "Đã chọn {{v0}} Key"
  ],
  "production.rightClickACellToAddFields": [
    "右键单元格添加字段",
    "Right-click a cell to add fields",
    "Nhấp phải ô để thêm trường"
  ],
  "production.clearMultipleSelection": [
    "清除多选",
    "Clear multiple selection",
    "Bỏ chọn nhiều"
  ],
  "production.addField": [
    "添加字段",
    "Add field",
    "Thêm trường"
  ],
  "production.excelTemplateGrid": [
    "Excel 模板表格",
    "Excel template grid",
    "Bảng Excel mẫu"
  ],
  "production.blueKey": [
    "蓝色：Key",
    "Blue: Key",
    "Xanh dương: Key"
  ],
  "production.orangeObjectProperties": [
    "橙色：对象属性",
    "Orange: object properties",
    "Cam: thuộc tính đối tượng"
  ],
  "production.greenValueRange": [
    "绿色：取值区域",
    "Green: value range",
    "Xanh lá: vùng giá trị"
  ],
  "production.holdShiftToSelectRegularKeysThenRight": [
    "按住 Shift 点选多个普通 Key，再右键批量添加；再次点选可取消。",
    "Hold Shift to select regular Keys, then right-click to add in bulk. Click again to deselect.",
    "Giữ Shift để chọn nhiều Key thường, rồi nhấp phải để thêm hàng loạt. Nhấp lại để bỏ chọn."
  ],
  "production.editFieldsIndividually": [
    "字段独立编辑",
    "Edit fields individually",
    "Sửa riêng từng trường"
  ],
  "production.fieldList": [
    "字段列表",
    "Field list",
    "Danh sách trường"
  ],
  "production.backToFieldList": [
    "返回字段列表",
    "Back to field list",
    "Trở về danh sách trường"
  ],
  "production.unnamedField": [
    "未命名字段",
    "Unnamed field",
    "Trường chưa đặt tên"
  ],
  "production.customKey": [
    "自定义 Key",
    "Custom Key",
    "Key tùy chỉnh"
  ],
  "production.fieldEditorView": [
    "字段编辑视图",
    "Field editor view",
    "Chế độ sửa trường"
  ],
  "production.fieldSettings": [
    "字段设置",
    "Field settings",
    "Thiết lập trường"
  ],
  "production.parsePreview": [
    "解析预览",
    "Parse preview",
    "Xem trước phân tích"
  ],
  "production.basicInformation": [
    "基本信息",
    "Basic information",
    "Thông tin cơ bản"
  ],
  "production.fieldName": [
    "字段名称",
    "Field name",
    "Tên trường"
  ],
  "production.multiLevelHeaders": [
    "多级表头 ·",
    "Multi-level headers · ",
    "Tiêu đề nhiều cấp · "
  ],
  "production.vertical": [
    "竖向",
    "Vertical",
    "Dọc"
  ],
  "production.horizontal": [
    "横向",
    "Horizontal",
    "Ngang"
  ],
  "production.propertyFields": [
    "属性字段：",
    "Property fields: ",
    "Trường thuộc tính: "
  ],
  "production.propertyValueRange": [
    "属性值区域：",
    "Property value range: ",
    "Vùng giá trị thuộc tính: "
  ],
  "production.reselectPropertiesAndValues": [
    "重新选择属性和值区域",
    "Reselect properties and values",
    "Chọn lại thuộc tính và vùng giá trị"
  ],
  "production.atLeastOneRecordRequired": [
    "至少填写一条记录",
    "At least one record required",
    "Cần ít nhất một bản ghi"
  ],
  "production.eGCompanyName": [
    "例如：公司名",
    "e.g. company name",
    "Ví dụ: tên công ty"
  ],
  "production.noTitleCellIsNeededEnterAField": [
    "无需选择标题单元格，填写字段名称并指定内容所在的取值区域即可。",
    "No title cell is needed. Enter a field name and specify the value range containing its content.",
    "Không cần chọn ô tiêu đề. Nhập tên trường và chỉ định vùng giá trị chứa nội dung."
  ],
  "production.valueRange": [
    "取值区域",
    "Value range",
    "Vùng giá trị"
  ],
  "production.selectRange": [
    "框选",
    "Select range",
    "Chọn vùng"
  ],
  "production.removeField": [
    "移除字段",
    "Remove field",
    "Xóa trường"
  ],
  "production.cancelEditing": [
    "取消编辑",
    "Cancel editing",
    "Hủy sửa"
  ],
  "production.finishConfiguration": [
    "完成配置",
    "Finish configuration",
    "Hoàn tất thiết lập"
  ],
  "production.fieldConfiguration": [
    "字段配置",
    "Field configuration",
    "Thiết lập trường"
  ],
  "production.configured": [
    "已配置",
    "Configured",
    "Đã thiết lập"
  ],
  "production.addCustomKey": [
    "添加自定义 Key",
    "Add custom Key",
    "Thêm Key tùy chỉnh"
  ],
  "production.addACustomKeyAndSpecifyItsValue": [
    "可直接添加自定义 Key 并指定取值区域；也可在表格中右键单元格，添加普通 Key 或对象 Key。",
    "Add a custom Key and specify its value range, or right-click a cell to add regular or object Keys.",
    "Thêm Key tùy chỉnh và chỉ định vùng giá trị, hoặc nhấp phải ô để thêm Key thường hay đối tượng."
  ],
  "production.properties": [
    " · {{v0}} 个属性",
    " · {{v0}} properties",
    " · {{v0}} thuộc tính"
  ],
  "production.pendingConfiguration": [
    "待配置",
    "Pending configuration",
    "Chờ thiết lập"
  ],
  "production.viewFullParsePreview": [
    "查看完整解析预览",
    "View full parse preview",
    "Xem toàn bộ kết quả phân tích"
  ],
  "production.publishedVersionsAndSourceExcel": [
    "已发布版本与原始 Excel",
    "Published versions and source Excel",
    "Phiên bản đã phát hành và Excel gốc"
  ],
  "production.downloadThisVersionSExcel": [
    "下载此版本 Excel",
    "Download this version's Excel",
    "Tải Excel phiên bản này"
  ],
  "production.addTemplateField": [
    "添加模板字段",
    "Add template field",
    "Thêm trường mẫu"
  ],
  "production.object": [
    "对象",
    "Object",
    "Đối tượng"
  ],
  "production.addAsKeysInBulk": [
    "批量添加为 Key",
    "Add as Keys in bulk",
    "Thêm hàng loạt thành Key"
  ],
  "production.addAsKey": [
    "添加为 Key",
    "Add as Key",
    "Thêm thành Key"
  ],
  "production.outOfBounds": [
    "超出边界{{v0}}",
    "Out of bounds{{v0}}",
    "Vượt biên{{v0}}"
  ],
  "production.batchSuffix2": [
    "（{{v0}} 个）",
    " ({{v0}})",
    " ({{v0}})"
  ],
  "production.fields3": [
    "{{v0}} 个字段",
    "{{v0}} fields",
    "{{v0}} trường"
  ],
  "production.addAsObjectKey": [
    "添加为对象 Key",
    "Add as object Key",
    "Thêm thành Key đối tượng"
  ],
  "production.addRegularKeysInBulk": [
    "批量添加普通 Key",
    "Add regular Keys in bulk",
    "Thêm hàng loạt Key thường"
  ],
  "production.keysSelectedReadingForAllWithStringAs": [
    "已选择 {{v0}} 个 Key，统一向{{v1}}取值，默认类型为字符串。",
    "{{v0}} Keys selected, reading {{v1}} for all, with string as default type.",
    "Đã chọn {{v0}} Key, cùng đọc về {{v1}}, kiểu mặc định là chuỗi."
  ],
  "production.keyLocation": [
    "Key 位置",
    "Key location",
    "Vị trí Key"
  ],
  "production.type": [
    "类型",
    "Type",
    "Kiểu"
  ],
  "production.fieldName2": [
    "字段名称 {{v0}}",
    "Field name {{v0}}",
    "Tên trường {{v0}}"
  ],
  "production.string": [
    "字符串",
    "String",
    "Chuỗi"
  ],
  "production.cancelAddition": [
    "取消添加",
    "Cancel addition",
    "Hủy thêm"
  ],
  "production.confirmBulkAddition": [
    "确认批量添加",
    "Confirm bulk addition",
    "Xác nhận thêm hàng loạt"
  ],
  "production.confirmObjectProperties": [
    "确认对象属性",
    "Confirm object properties",
    "Xác nhận thuộc tính đối tượng"
  ],
  "production.addTheseFieldsAsObjectProperties": [
    "是否将以下 {{v0}} 个字段添加为对象属性？",
    "Add these {{v0}} fields as object properties?",
    "Thêm {{v0}} trường sau làm thuộc tính đối tượng?"
  ],
  "production.objectKeyName": [
    "对象 Key 名称",
    "Object Key name",
    "Tên Key đối tượng"
  ],
  "production.propertyOrientation": [
    "属性排列",
    "Property orientation",
    "Hướng thuộc tính"
  ],
  "production.horizontalOneRecordPerRowBelow": [
    "横向：下方每行一条记录",
    "Horizontal: one record per row below",
    "Ngang: mỗi dòng bên dưới một bản ghi"
  ],
  "production.verticalOneRecordPerColumnToTheRight": [
    "竖向：右侧每列一条记录",
    "Vertical: one record per column to the right",
    "Dọc: mỗi cột bên phải một bản ghi"
  ],
  "production.propertiesAreVerticalEachColumnToTheRight": [
    "属性竖向排列，右侧每列一条记录。",
    "Properties are vertical; each column to the right is a record.",
    "Thuộc tính xếp dọc; mỗi cột bên phải là một bản ghi."
  ],
  "production.propertiesAreHorizontalEachRowBelowIsA": [
    "属性横向排列，下方每行一条记录。",
    "Properties are horizontal; each row below is a record.",
    "Thuộc tính xếp ngang; mỗi dòng bên dưới là một bản ghi."
  ],
  "production.originalHeaderPath": [
    "原始表头路径",
    "Original header path",
    "Đường dẫn tiêu đề gốc"
  ],
  "production.propertyName": [
    "属性名称",
    "Property name",
    "Tên thuộc tính"
  ],
  "production.blank2": [
    "（空白）",
    "(blank)",
    "(trống)"
  ],
  "production.property": [
    "属性 {{v0}}",
    "Property {{v0}}",
    "Thuộc tính {{v0}}"
  ],
  "production.reselectRange": [
    "重新框选",
    "Reselect range",
    "Chọn lại vùng"
  ],
  "production.enterAnObjectNamePropertyNamesCannotBe": [
    "请填写对象名称；属性名称不能为空或重复。",
    "Enter an object name. Property names cannot be empty or duplicated.",
    "Nhập tên đối tượng. Tên thuộc tính không được trống hoặc trùng."
  ],
  "production.confirmAndSelectValues": [
    "确认并选择值区域",
    "Confirm and select values",
    "Xác nhận và chọn vùng giá trị"
  ],
  "production.objectDataPreview": [
    "对象数据预览",
    "Object data preview",
    "Xem trước dữ liệu đối tượng"
  ],
  "production.propertiesRecordsNow": [
    "{{v0}} · {{v1}} 个属性 · {{v2}} · 当前 {{v3}} 条记录",
    "{{v0}} · {{v1}} properties · {{v2}} · {{v3}} records now",
    "{{v0}} · {{v1}} thuộc tính · {{v2}} · hiện {{v3}} bản ghi"
  ],
  "production.readByLogicalColumn": [
    "按逻辑列读取",
    "Read by logical column",
    "Đọc theo cột logic"
  ],
  "production.readByLogicalRow": [
    "按逻辑行读取",
    "Read by logical row",
    "Đọc theo dòng logic"
  ],
  "production.reselectValueRange": [
    "重新框选值区域",
    "Reselect value range",
    "Chọn lại vùng giá trị"
  ],
  "production.finishObjectConfiguration": [
    "完成对象配置",
    "Finish object configuration",
    "Hoàn tất thiết lập đối tượng"
  ],
  "production.templateParsePreview": [
    "模板解析预览",
    "Template parse preview",
    "Xem trước phân tích mẫu"
  ],
  "production.validatesTheSampleOnlyNoOfficialAcceptanceRecord": [
    "仅验证样表，不生成正式验收记录",
    "Validates the sample only; no official acceptance record is created",
    "Chỉ kiểm tra mẫu, không tạo hồ sơ nghiệm thu chính thức"
  ],
  "production.locateUploadedFileCells": [
    "上传文件单元格定位",
    "Locate uploaded file cells",
    "Định vị ô trong tệp tải lên"
  ],
  "production.correctCellManually": [
    "手动修正单元格",
    "Correct cell manually",
    "Sửa ô thủ công"
  ],
  "production.selectACellBelowToCorrectItParsing": [
    "点击下方单元格选择修正位置。修正后重新按模板解析，原始 Excel 保留不变；合并结构问题需修改原文件后重新上传。",
    "Select a cell below to correct it. Parsing reruns using template rules; source Excel stays unchanged. For merge-structure issues, edit the original file and upload again.",
    "Chọn ô bên dưới để sửa. Dữ liệu được phân tích lại theo quy tắc mẫu; Excel gốc giữ nguyên. Lỗi cấu trúc gộp ô cần sửa tệp gốc và tải lại."
  ],
  "production.correctionText": [
    "修正内容",
    "Correction text",
    "Nội dung sửa"
  ],
  "production.applyManualCorrection": [
    "应用手动修正",
    "Apply manual correction",
    "Áp dụng sửa thủ công"
  ],
  "production.restoreOriginalContent": [
    "恢复原始内容",
    "Restore original content",
    "Khôi phục nội dung gốc"
  ],
  "production.rowColumn": [
    "行 / 列",
    "Row / column",
    "Dòng / cột"
  ],
  "production.selectCell": [
    "选择单元格 {{v0}}",
    "Select cell {{v0}}",
    "Chọn ô {{v0}}"
  ],
  "production.thisAcceptanceHasUnsavedChangesLeave": [
    "验收单尚未保存，确定离开？",
    "This acceptance has unsaved changes. Leave?",
    "Phiếu nghiệm thu chưa lưu. Rời đi?"
  ],
  "production.acceptance": [
    "{{v0}}验收",
    "{{v0}} acceptance",
    "Nghiệm thu {{v0}}"
  ],
  "production.fillAcceptanceOnline": [
    "在线填写验收单",
    "Fill acceptance online",
    "Điền nghiệm thu trực tuyến"
  ],
  "production.acceptanceSavedWithParsedDataTemplateVersionAnd": [
    "验收单已保存，解析数据、模板版本和 Excel 文件已保留。",
    "Acceptance saved with parsed data, template version and Excel file.",
    "Đã lưu nghiệm thu cùng dữ liệu phân tích, phiên bản mẫu và tệp Excel."
  ],
  "production.deleteAcceptanceItCannotBeRestoredFromThis": [
    "确定删除验收单“{{v0}}”（{{v1}}）？删除后无法在页面恢复，该单将不再参与图表统计。",
    "Delete acceptance “{{v0}}” ({{v1}})? It cannot be restored from this page and will no longer contribute to charts.",
    "Xóa nghiệm thu “{{v0}}” ({{v1}})? Không thể khôi phục trên trang và phiếu sẽ không còn tham gia thống kê biểu đồ."
  ],
  "production.acceptanceDeleted": [
    "验收单已删除。",
    "Acceptance deleted.",
    "Đã xóa nghiệm thu."
  ],
  "production.newOnlineAcceptance": [
    "在线新建验收单",
    "New online acceptance",
    "Tạo nghiệm thu trực tuyến"
  ],
  "production.importAcceptance": [
    "导入验收单",
    "Import acceptance",
    "Nhập phiếu nghiệm thu"
  ],
  "production.acceptanceDetails": [
    "验收单详情",
    "Acceptance details",
    "Chi tiết nghiệm thu"
  ],
  "production.selectATemplateFillInOnlineValidateAnd": [
    "选择模板，在网页上填写、校验并提交，自动生成 Excel 文件。",
    "Select a template, fill in online, validate and submit to generate Excel automatically.",
    "Chọn mẫu, điền trực tuyến, kiểm tra và gửi để tự động tạo Excel."
  ],
  "production.selectAnActiveTemplateVersionUploadCompletedExcel": [
    "选择已启用的模板版本，上传填写后的 Excel，检查解析结果后保存。",
    "Select an active template version, upload completed Excel, review parsed results and save.",
    "Chọn phiên bản mẫu đang bật, tải Excel đã điền, kiểm tra kết quả phân tích rồi lưu."
  ],
  "production.fillATemplateOnlineOrUploadExcelTo": [
    "选择模板在线填写，或上传已有 Excel，保存每次验收的数据与文件。",
    "Fill a template online or upload Excel to retain each acceptance's data and file.",
    "Điền mẫu trực tuyến hoặc tải Excel để lưu dữ liệu và tệp của mỗi lần nghiệm thu."
  ],
  "production.backToAcceptances": [
    "返回验收单列表",
    "Back to acceptances",
    "Trở về danh sách nghiệm thu"
  ],
  "production.downloadUploadedOriginal": [
    "下载上传原文件",
    "Download uploaded original",
    "Tải tệp gốc đã tải lên"
  ],
  "production.deleteAcceptance": [
    "删除验收单",
    "Delete acceptance",
    "Xóa nghiệm thu"
  ],
  "production.noActiveTemplatesPublishAVersionInTemplate": [
    "暂无已启用的模板，请先在模板配置中发布一个版本。",
    "No active templates. Publish a version in template configuration first.",
    "Chưa có mẫu đang bật. Hãy phát hành phiên bản trong thiết lập mẫu trước."
  ],
  "production.goToTemplateConfiguration": [
    "前往模板配置",
    "Go to template configuration",
    "Đi đến thiết lập mẫu"
  ],
  "production.savedAcceptances": [
    "已保存验收单",
    "Saved acceptances",
    "Nghiệm thu đã lưu"
  ],
  "production.searchAcceptances": [
    "搜索验收单",
    "Search acceptances",
    "Tìm nghiệm thu"
  ],
  "production.searchNameOrNumber": [
    "搜索名称或单号",
    "Search name or number",
    "Tìm tên hoặc số phiếu"
  ],
  "production.acceptanceName": [
    "验收单 / 名称",
    "Acceptance / name",
    "Phiếu nghiệm thu / tên"
  ],
  "production.templateVersion": [
    "模板版本",
    "Template version",
    "Phiên bản mẫu"
  ],
  "production.uploadedFile": [
    "上传文件",
    "Uploaded file",
    "Tệp tải lên"
  ],
  "production.submittedByTime": [
    "提交人 / 时间",
    "Submitted by / time",
    "Người gửi / thời gian"
  ],
  "production.downloadOriginal": [
    "下载原文件",
    "Download original",
    "Tải tệp gốc"
  ],
  "production.noMatchingAcceptances": [
    "暂无匹配的验收单",
    "No matching acceptances",
    "Không có nghiệm thu phù hợp"
  ],
  "production.label1SelectTemplateAndFillIn": [
    "1 选择模板并填写",
    "1 Select template and fill in",
    "1 Chọn mẫu và điền"
  ],
  "production.label1SelectTemplateAndUpload": [
    "1 选择模板并上传",
    "1 Select template and upload",
    "1 Chọn mẫu và tải lên"
  ],
  "production.label2ReviewParseResults": [
    "2 检查解析结果",
    "2 Review parse results",
    "2 Kiểm tra kết quả phân tích"
  ],
  "production.label3ConfirmAndSave": [
    "3 确认保存",
    "3 Confirm and save",
    "3 Xác nhận lưu"
  ],
  "production.acceptanceTemplate": [
    "验收模板",
    "Acceptance template",
    "Mẫu nghiệm thu"
  ],
  "production.switchingTemplatesClearsCurrentEntriesContinue": [
    "切换模板会清除当前填写内容，确定切换？",
    "Switching templates clears current entries. Continue?",
    "Đổi mẫu sẽ xóa nội dung đã điền. Tiếp tục?"
  ],
  "production.selectAnActiveTemplate": [
    "请选择已启用模板",
    "Select an active template",
    "Chọn mẫu đang bật"
  ],
  "production.acceptanceName2": [
    "验收单名称",
    "Acceptance name",
    "Tên nghiệm thu"
  ],
  "production.acceptanceNote": [
    "验收备注",
    "Acceptance note",
    "Ghi chú nghiệm thu"
  ],
  "production.template": [
    "使用模板：",
    "Template: ",
    "Mẫu sử dụng: "
  ],
  "production.notSelected": [
    "未选择",
    "Not selected",
    "Chưa chọn"
  ],
  "production.fillOnlineUsingAPublishedTemplate": [
    "使用已发布模板在线填写",
    "Fill online using a published template",
    "Điền trực tuyến theo mẫu đã phát hành"
  ],
  "production.configuredInputAreasAreClearedByDefaultSo": [
    "默认清空配置的填写区域，避免将样例数据当作本次检验结果。标题、排版和说明页会保留。",
    "Configured input areas are cleared by default so sample data is not mistaken for current inspection results. Titles, formatting and instruction sheets remain.",
    "Mặc định xóa vùng điền để tránh nhầm dữ liệu mẫu với kết quả kiểm tra lần này. Tiêu đề, định dạng và trang hướng dẫn được giữ."
  ],
  "production.includeTemplatePrefilledContentVerifyEveryItem": [
    "带入模板预填内容（请逐项核对）",
    "Include template prefilled content (verify every item)",
    "Dùng nội dung điền sẵn của mẫu (kiểm tra từng mục)"
  ],
  "production.startFilling": [
    "开始填写",
    "Start filling",
    "Bắt đầu điền"
  ],
  "production.uploadCompletedExcel": [
    "上传填写后的 Excel",
    "Upload completed Excel",
    "Tải lên Excel đã điền"
  ],
  "production.supportsXlsxUpTo10MbParsedIn": [
    "支持 .xlsx，最大 10 MB。文件在浏览器内解析，确认保存时才上传。各数据工作表使用同一套模板规则，名称可以不同；请保留字段标题、属性和单元格位置。",
    "Supports .xlsx up to 10 MB. Parsed in your browser and uploaded only on save. Data worksheets share template rules and may have different names; retain field titles, properties and cell locations.",
    "Hỗ trợ .xlsx tối đa 10 MB. Phân tích trong trình duyệt và chỉ tải lên khi lưu. Các trang dữ liệu dùng chung quy tắc mẫu, có thể khác tên; giữ tiêu đề trường, thuộc tính và vị trí ô."
  ],
  "production.reuploadAndParse": [
    "重新上传解析",
    "Reupload and parse",
    "Tải lại và phân tích"
  ],
  "production.selectExcelAndParse": [
    "选择 Excel 并解析",
    "Select Excel and parse",
    "Chọn Excel và phân tích"
  ],
  "production.selectDataWorksheetsToParse": [
    "选择需要解析的数据工作表",
    "Select data worksheets to parse",
    "Chọn trang dữ liệu cần phân tích"
  ],
  "production.eachSelectedWorksheetIsParsedUsingTheSame": [
    "每个勾选的工作表均按同一份模板的字段位置和类型解析；说明页或其他非数据页可以取消勾选。勾选变化会即时更新下方结果，无需重新解析。",
    "Each selected worksheet is parsed using the same template field positions and types. Deselect instructions or other non-data sheets. Selection changes update results immediately without reparsing.",
    "Mỗi trang đã chọn được phân tích cùng vị trí và kiểu trường của mẫu. Có thể bỏ trang hướng dẫn hoặc không chứa dữ liệu. Thay đổi lựa chọn cập nhật kết quả ngay, không cần phân tích lại."
  ],
  "production.parseWorksheet": [
    "解析工作表 {{v0}}",
    "Parse worksheet {{v0}}",
    "Phân tích trang tính {{v0}}"
  ],
  "production.uploadAcceptanceExcel": [
    "上传验收单 Excel",
    "Upload acceptance Excel",
    "Tải Excel nghiệm thu"
  ],
  "production.selectAtLeastOneDataWorksheetToParse": [
    "请选择至少一个需要解析的数据工作表",
    "Select at least one data worksheet to parse",
    "Chọn ít nhất một trang dữ liệu cần phân tích"
  ],
  "production.foundIssues": [
    "发现 {{v0}} 处问题{{v1}}",
    "Found {{v0}} issues{{v1}}",
    "Phát hiện {{v0}} vấn đề{{v1}}"
  ],
  "production.correctTheEntriesAndValidateAgain": [
    "，请修改填写内容后重新校验",
    "; correct the entries and validate again",
    "; sửa nội dung và kiểm tra lại"
  ],
  "production.correctCellsInTheLocationPanelOrEdit": [
    "，可在定位面板手动修正，或修改原文件后重新上传",
    "; correct cells in the location panel, or edit the original file and upload again",
    "; sửa thủ công trong bảng định vị hoặc sửa tệp gốc và tải lại"
  ],
  "production.parsingPassedBindAMaterialOrTurnOff": [
    "解析通过，请选择绑定物料或取消该 Sheet 的物料绑定",
    "Parsing passed. Bind a material or turn off material binding for this Sheet",
    "Phân tích đạt. Chọn vật tư liên kết hoặc tắt liên kết vật tư của trang này"
  ],
  "production.parsingPassedSystemChecksRequireConfirmation": [
    "解析通过，系统核对有待确认项",
    "Parsing passed; system checks require confirmation",
    "Phân tích đạt; có mục đối chiếu hệ thống cần xác nhận"
  ],
  "production.parsingPassedReadyToConfirmAndSave": [
    "解析通过，可以确认保存",
    "Parsing passed. Ready to confirm and save",
    "Phân tích đạt. Có thể xác nhận lưu"
  ],
  "production.worksheets2": [
    "{{v0}} 个工作表",
    "{{v0}} worksheets",
    "{{v0}} trang tính"
  ],
  "production.eachWorksheet": [
    "· 每个工作表",
    "· Each worksheet ",
    "· Mỗi trang tính "
  ],
  "production.viewUploadedTable": [
    "查看上传表格",
    "View uploaded table",
    "Xem bảng đã tải lên"
  ],
  "production.submittedBy": [
    "提交人",
    "Submitted by",
    "Người gửi"
  ],
  "production.savedAt": [
    "保存时间",
    "Saved at",
    "Thời gian lưu"
  ],
  "production.worksheetParseList": [
    "工作表解析列表",
    "Worksheet parse list",
    "Danh sách phân tích trang tính"
  ],
  "production.worksheetParseResults": [
    "工作表解析结果",
    "Worksheet parse results",
    "Kết quả phân tích trang tính"
  ],
  "production.parseIssues": [
    "解析问题",
    "Parse issues",
    "Vấn đề phân tích"
  ],
  "production.cellsRequiringCorrection": [
    "需要修正的单元格",
    "Cells requiring correction",
    "Ô cần sửa"
  ],
  "production.systemNoticesReviewed": [
    "已核对系统提示",
    "System notices reviewed",
    "Đã kiểm tra thông báo hệ thống"
  ],
  "production.iReviewedTheDifferencesAndPendingItemsFound": [
    "我已核对系统发现的差异及待确认项，确认保留原报告结果并保存。",
    "I reviewed the differences and pending items found by the system and confirm retaining the original report results when saving.",
    "Tôi đã kiểm tra chênh lệch và mục chờ xác nhận của hệ thống, đồng ý giữ kết quả báo cáo gốc và lưu."
  ],
  "production.systemCheckNoticesConfirmedOriginalDecisionsAndSystem": [
    "已确认系统核对提示，原报告判定与系统核对结果均已保留。",
    "System check notices confirmed. Original decisions and system results are both retained.",
    "Đã xác nhận thông báo đối chiếu. Giữ cả kết luận gốc và kết quả hệ thống."
  ],
  "production.confirmationSavesInspectionDataMaterialBindingsAndGenerated": [
    "确认后保存检验数据、物料绑定和生成的 Excel 文件。",
    "Confirmation saves inspection data, material bindings and generated Excel.",
    "Xác nhận sẽ lưu dữ liệu kiểm tra, liên kết vật tư và Excel được tạo."
  ],
  "production.afterFillingSelectValidateAndPreviewReviewResults": [
    "填写后点击“校验并预览”，检查结果再保存。",
    "After filling, select “Validate and preview”, review results, then save.",
    "Sau khi điền, nhấn “Kiểm tra và xem trước”, kiểm tra kết quả rồi lưu."
  ],
  "production.confirmationSavesSelectedWorksheetResultsMaterialBindingsAnd": [
    "确认后保存所选工作表的解析结果、物料绑定和上传原文件，后续模板修改不会影响此记录。",
    "Confirmation saves selected worksheet results, material bindings and the original upload. Later template changes do not affect this record.",
    "Xác nhận sẽ lưu kết quả trang đã chọn, liên kết vật tư và tệp gốc. Thay đổi mẫu sau này không ảnh hưởng hồ sơ này."
  ],
  "production.reviewParsedResultsAfterUploadBeforeConfirmingSave": [
    "上传后先检查解析结果，再确认保存。",
    "Review parsed results after upload before confirming save.",
    "Kiểm tra kết quả phân tích sau tải lên trước khi xác nhận lưu."
  ],
  "production.confirmAndSaveAcceptance": [
    "确认保存验收单",
    "Confirm and save acceptance",
    "Xác nhận lưu nghiệm thu"
  ],
  "production.selectAField": [
    "请选择字段",
    "Select a field",
    "Chọn trường"
  ],
  "production.previewDataScope": [
    "预览数据范围",
    "Preview data scope",
    "Phạm vi dữ liệu xem trước"
  ],
  "production.savedAcceptanceDataFromThisTemplate": [
    "同一模板的已保存验收数据",
    "Saved acceptance data from this template",
    "Dữ liệu nghiệm thu đã lưu cùng mẫu"
  ],
  "production.oneSavedAcceptance": [
    "单张已保存验收单",
    "One saved acceptance",
    "Một nghiệm thu đã lưu"
  ],
  "production.templateSample": [
    "模板样表",
    "Template sample",
    "Bảng mẫu"
  ],
  "production.searchPreviewAcceptances": [
    "搜索预览验收单",
    "Search preview acceptances",
    "Tìm nghiệm thu xem trước"
  ],
  "production.previewAcceptance": [
    "预览验收单",
    "Preview acceptance",
    "Nghiệm thu xem trước"
  ],
  "production.selectAnAcceptance": [
    "请选择验收单",
    "Select an acceptance",
    "Chọn nghiệm thu"
  ],
  "production.onlyTheFirst100AreShownEnterA": [
    "仅显示前 100 张，请输入名称或单号缩小范围。",
    "Only the first 100 are shown. Enter a name or number to narrow results.",
    "Chỉ hiển thị 100 phiếu đầu. Nhập tên hoặc số để thu hẹp."
  ],
  "production.chartConfigurationIsUnsavedLeave": [
    "图表配置尚未保存，确定离开？",
    "Chart configuration is unsaved. Leave?",
    "Thiết lập biểu đồ chưa lưu. Rời đi?"
  ],
  "production.chartConfigurationIsUnsavedDiscardChanges": [
    "图表配置尚未保存，确定放弃修改？",
    "Chart configuration is unsaved. Discard changes?",
    "Thiết lập biểu đồ chưa lưu. Bỏ thay đổi?"
  ],
  "production.editQualityChart": [
    "编辑品质图表",
    "Edit quality chart",
    "Sửa biểu đồ chất lượng"
  ],
  "production.newQualityChart": [
    "新建品质图表",
    "New quality chart",
    "Tạo biểu đồ chất lượng"
  ],
  "production.selectATemplateAndDataSourceThenConfigure": [
    "选择模板与取数方式，配置字段和统计规则；物料图表按查看时的当前物料取数。",
    "Select a template and data source, then configure fields and statistics. Material charts use the material currently being viewed.",
    "Chọn mẫu và nguồn dữ liệu, thiết lập trường và thống kê. Biểu đồ vật tư lấy dữ liệu của vật tư đang xem."
  ],
  "production.backToCharts": [
    "返回图表列表",
    "Back to charts",
    "Trở về danh sách biểu đồ"
  ],
  "production.saveChart": [
    "保存图表",
    "Save chart",
    "Lưu biểu đồ"
  ],
  "production.chartConfiguration": [
    "图表配置",
    "Chart configuration",
    "Thiết lập biểu đồ"
  ],
  "production.chartName": [
    "图表名称",
    "Chart name",
    "Tên biểu đồ"
  ],
  "production.chartCategory": [
    "图表分类",
    "Chart category",
    "Loại biểu đồ"
  ],
  "production.generalChart": [
    "普通图表",
    "General chart",
    "Biểu đồ chung"
  ],
  "production.materialChart": [
    "物料图表",
    "Material chart",
    "Biểu đồ vật tư"
  ],
  "production.sharedByMultipleMaterialsInMaterialDetailsOnly": [
    "配置供多个物料共用。在物料详情展示时，只读取绑定当前物料的 Sheet；没有对应模板数据的物料不显示此图表。",
    "Shared by multiple materials. In material details, only Sheets bound to the current material are read. Materials without matching template data do not show this chart.",
    "Dùng chung cho nhiều vật tư. Trong chi tiết vật tư, chỉ đọc trang liên kết với vật tư đang xem. Không hiện biểu đồ nếu không có dữ liệu mẫu tương ứng."
  ],
  "production.dataTemplate": [
    "数据模板",
    "Data template",
    "Mẫu dữ liệu"
  ],
  "production.chartDataTemplate": [
    "图表数据模板",
    "Chart data template",
    "Mẫu dữ liệu biểu đồ"
  ],
  "production.selectAPublishedTemplate": [
    "请选择已发布模板",
    "Select a published template",
    "Chọn mẫu đã phát hành"
  ],
  "production.usesTheSelectedVersionSFieldRulesTo": [
    "使用所选版本的字段规则，读取同一模板中字段 ID、类型和单位兼容的历史及后续验收数据。",
    "Uses the selected version's field rules to read past and future acceptances of this template with compatible field IDs, types and units.",
    "Dùng quy tắc trường của phiên bản đã chọn để đọc nghiệm thu cũ và mới cùng mẫu có ID trường, kiểu và đơn vị tương thích."
  ],
  "production.dataSource": [
    "取数方式",
    "Data source",
    "Cách lấy dữ liệu"
  ],
  "production.chartDataSource": [
    "图表取数方式",
    "Chart data source",
    "Cách lấy dữ liệu biểu đồ"
  ],
  "production.sheetFieldsOneRecordPerSheet": [
    "Sheet 普通字段（每个 Sheet 一条记录）",
    "Sheet fields (one record per Sheet)",
    "Trường thường của trang (mỗi trang một bản ghi)"
  ],
  "production.objectDetails": [
    "对象明细：",
    "Object details: ",
    "Chi tiết đối tượng: "
  ],
  "production.eachObjectDetailContributesToStatisticsSheetLevel": [
    "每条对象明细参与统计；同时使用 Sheet 普通字段时，该值会应用于每条明细。",
    "Each object detail contributes to statistics. Sheet-level values also selected apply to every detail row.",
    "Mỗi chi tiết đối tượng tham gia thống kê. Trường thường của trang khi dùng cùng sẽ áp dụng cho từng chi tiết."
  ],
  "production.categoryField": [
    "分类字段",
    "Category field",
    "Trường phân loại"
  ],
  "production.xAxisField": [
    "横轴字段",
    "X-axis field",
    "Trường trục ngang"
  ],
  "production.dateAggregation": [
    "日期汇总",
    "Date aggregation",
    "Tổng hợp ngày"
  ],
  "production.daily": [
    "按日",
    "Daily",
    "Theo ngày"
  ],
  "production.weeklyStartingMonday": [
    "按周（周一开始）",
    "Weekly (starting Monday)",
    "Theo tuần (bắt đầu thứ Hai)"
  ],
  "production.monthly": [
    "按月",
    "Monthly",
    "Theo tháng"
  ],
  "production.groupField": [
    "分组字段",
    "Group field",
    "Trường nhóm"
  ],
  "production.noGrouping": [
    "不分组",
    "No grouping",
    "Không phân nhóm"
  ],
  "production.groupByBoundMaterial": [
    "按绑定物料分组",
    "Group by bound material",
    "Nhóm theo vật tư liên kết"
  ],
  "production.aggregation": [
    "统计方式",
    "Aggregation",
    "Cách thống kê"
  ],
  "production.chartAggregation": [
    "图表统计方式",
    "Chart aggregation",
    "Cách thống kê biểu đồ"
  ],
  "production.numericField": [
    "数值字段",
    "Numeric field",
    "Trường số"
  ],
  "production.thisScopeHasNoNumericFieldsConfigureTemplate": [
    "此取数范围没有数字字段，请先配置模板数据类型，或选择统计记录数。",
    "This scope has no numeric fields. Configure template types or choose record count.",
    "Phạm vi này chưa có trường số. Thiết lập kiểu dữ liệu mẫu hoặc chọn đếm bản ghi."
  ],
  "production.dateFilterField": [
    "日期筛选字段",
    "Date filter field",
    "Trường lọc ngày"
  ],
  "production.noDateFilter": [
    "不启用日期筛选",
    "No date filter",
    "Không lọc ngày"
  ],
  "production.chartStyle": [
    "图表样式",
    "Chart style",
    "Kiểu biểu đồ"
  ],
  "production.sharesUseTheCategoryFieldAndSelectedAggregation": [
    "按分类字段和所选统计方式计算占比；配置分组后，每组单独展示饼图。数值须非负且总和大于 0。",
    "Shares use the category field and selected aggregation. Each group has a separate pie chart. Values must be nonnegative with a positive total.",
    "Tỷ trọng tính theo phân loại và cách thống kê đã chọn. Mỗi nhóm có biểu đồ tròn riêng. Giá trị phải không âm và tổng lớn hơn 0."
  ],
  "production.dataPreview": [
    "数据预览",
    "Data preview",
    "Xem trước dữ liệu"
  ],
  "production.noPreviewMaterialSelected": [
    "未选择预览物料",
    "No preview material selected",
    "Chưa chọn vật tư xem trước"
  ],
  "production.selectPreviewMaterial": [
    "选择预览物料",
    "Select preview material",
    "Chọn vật tư xem trước"
  ],
  "production.previewMaterialIsOnlyForCheckingResultsNot": [
    "预览物料仅用于检查效果，不保存为图表的固定筛选条件。模板样表可直接预览。",
    "Preview material is only for checking results, not a saved fixed filter. Template samples can be previewed directly.",
    "Vật tư xem trước chỉ để kiểm tra, không lưu thành bộ lọc cố định. Có thể xem trực tiếp bảng mẫu."
  ],
  "production.generatePreview": [
    "生成预览",
    "Generate preview",
    "Tạo bản xem trước"
  ],
  "production.templateSamplePreviewNotOfficialAcceptanceData": [
    "模板样表预览，不代表正式验收数据",
    "Template sample preview, not official acceptance data",
    "Xem trước bảng mẫu, không phải dữ liệu nghiệm thu chính thức"
  ],
  "production.savedAcceptanceDataSheetsRecords": [
    "已保存验收数据 · {{v0}} 个 Sheet · {{v1}} 条记录",
    "Saved acceptance data · {{v0}} Sheets · {{v1}} records",
    "Dữ liệu nghiệm thu đã lưu · {{v0}} trang · {{v1}} bản ghi"
  ],
  "production.preview": [
    "{{v0}}预览",
    "{{v0}} preview",
    "Xem trước {{v0}}"
  ],
  "production.sheetsExcludedDueToIncompatibleFieldTypesOr": [
    "个 Sheet 字段类型或单位不兼容，未参与统计。",
    " Sheets excluded due to incompatible field types or units.",
    " trang không tham gia do kiểu trường hoặc đơn vị không tương thích."
  ],
  "production.selectADataScopeAndGenerateAPreview": [
    "选择数据范围后生成预览，保存规则后新验收数据会自动参与统计。",
    "Select a data scope and generate a preview. After saving rules, new acceptance data automatically contributes.",
    "Chọn phạm vi dữ liệu rồi tạo xem trước. Sau khi lưu quy tắc, nghiệm thu mới tự động tham gia thống kê."
  ],
  "production.onlyChecksChartAppearanceDoesNotPermanentlyBind": [
    "仅用于检查图表效果，不固定绑定此物料",
    "Only checks chart appearance; does not permanently bind this material",
    "Chỉ kiểm tra biểu đồ, không liên kết cố định với vật tư này"
  ],
  "production.materialChartPreview": [
    "物料图表预览",
    "Material chart preview",
    "Xem trước biểu đồ vật tư"
  ],
  "production.selectAMaterialToPreview": [
    "请选择一个物料预览",
    "Select a material to preview",
    "Chọn vật tư để xem trước"
  ],
  "production.allMaterialsAndUnboundSheets": [
    "全部物料及未绑定的 Sheet",
    "All materials and unbound Sheets",
    "Mọi vật tư và trang chưa liên kết"
  ],
  "production.selectMaterialFilter": [
    "选择物料筛选",
    "Select material filter",
    "Chọn bộ lọc vật tư"
  ],
  "production.clearMaterialFilter": [
    "清除物料筛选",
    "Clear material filter",
    "Xóa bộ lọc vật tư"
  ],
  "production.filterChartDataByMaterialsInTheCurrent": [
    "按当前仓库物料筛选图表数据",
    "Filter chart data by materials in the current warehouse",
    "Lọc dữ liệu biểu đồ theo vật tư kho hiện tại"
  ],
  "production.chartSaved": [
    "图表已保存。",
    "Chart saved.",
    "Đã lưu biểu đồ."
  ],
  "production.qualityCharts": [
    "品质图表",
    "Quality charts",
    "Biểu đồ chất lượng"
  ],
  "production.configureGeneralChartsAndReusableMaterialChartsFrom": [
    "配置普通图表和供多个物料复用的物料图表，读取已保存的验收数据。",
    "Configure general charts and reusable material charts from saved acceptance data.",
    "Thiết lập biểu đồ chung và biểu đồ vật tư dùng lại từ dữ liệu nghiệm thu đã lưu."
  ],
  "production.newChart": [
    "新建图表",
    "New chart",
    "Tạo biểu đồ"
  ],
  "production.chartList": [
    "图表列表",
    "Chart list",
    "Danh sách biểu đồ"
  ],
  "production.searchQualityCharts": [
    "搜索品质图表",
    "Search quality charts",
    "Tìm biểu đồ chất lượng"
  ],
  "production.searchChartName": [
    "搜索图表名称",
    "Search chart name",
    "Tìm tên biểu đồ"
  ],
  "production.chartCategoryFilter": [
    "图表分类筛选",
    "Chart category filter",
    "Lọc loại biểu đồ"
  ],
  "production.allCharts": [
    "全部图表",
    "All charts",
    "Tất cả biểu đồ"
  ],
  "production.categoryStyle": [
    "分类 / 样式",
    "Category / style",
    "Loại / kiểu"
  ],
  "production.fieldRulesV": [
    "字段规则 v",
    "Field rules v",
    "Quy tắc trường v"
  ],
  "production.editChart": [
    "编辑图表",
    "Edit chart",
    "Sửa biểu đồ"
  ],
  "production.disableChart": [
    "停用图表",
    "Disable chart",
    "Tắt biểu đồ"
  ],
  "production.enableChart": [
    "启用图表",
    "Enable chart",
    "Bật biểu đồ"
  ],
  "production.deleteChart": [
    "确定删除图表“{{v0}}”？",
    "Delete chart “{{v0}}”?",
    "Xóa biểu đồ “{{v0}}”?"
  ],
  "production.deleteChart2": [
    "删除图表",
    "Delete chart",
    "Xóa biểu đồ"
  ],
  "production.loadingChart": [
    "正在读取图表…",
    "Loading chart…",
    "Đang tải biểu đồ…"
  ],
  "production.noMatchingQualityCharts": [
    "暂无匹配的品质图表。",
    "No matching quality charts.",
    "Không có biểu đồ chất lượng phù hợp."
  ],
  "production.noDataAvailableForThisScope": [
    "该范围暂无可用数据。",
    "No data available for this scope.",
    "Phạm vi này chưa có dữ liệu."
  ],
  "production.viewSource": [
    "查看来源 {{v0}}",
    "View source {{v0}}",
    "Xem nguồn {{v0}}"
  ],
  "production.viewStatistics": [
    "查看统计数据（",
    "View statistics (",
    "Xem dữ liệu thống kê ("
  ],
  "production.category": [
    "分类",
    "Category",
    "Phân loại"
  ],
  "production.xAxis": [
    "横轴",
    "X-axis",
    "Trục ngang"
  ],
  "production.group": [
    "分组",
    "Group",
    "Nhóm"
  ],
  "production.value": [
    "数值",
    "Value",
    "Giá trị"
  ],
  "production.recordCount": [
    "参与记录数",
    "Record count",
    "Số bản ghi tham gia"
  ],
  "production.source": [
    "来源",
    "Source",
    "Nguồn"
  ],
  "production.viewSource2": [
    "查看来源",
    "View source",
    "Xem nguồn"
  ],
  "production.sharesAreCategoryTotalsDividedByTheTotal": [
    "占比为各分类统计值占本饼图统计值总和的比例。每个分组单独展示，原始统计值保留在图例和统计数据中。",
    "Shares are category totals divided by the total for this pie. Each group is shown separately. Original values remain in the legend and statistics.",
    "Tỷ trọng là giá trị mỗi loại chia tổng của biểu đồ tròn này. Mỗi nhóm hiển thị riêng. Giá trị gốc giữ trong chú giải và thống kê."
  ],
  "production.share": [
    "{{v0}}：{{v1}} · 占比 {{v2}}",
    "{{v0}}: {{v1}} · Share {{v2}}",
    "{{v0}}: {{v1}} · Tỷ trọng {{v2}}"
  ],
  "production.legend": [
    "{{v0}}图例",
    "{{v0}} legend",
    "Chú giải {{v0}}"
  ],
  "production.viewSourceShare": [
    "查看来源 {{v0}} · {{v1}}：{{v2}} · 占比 {{v3}}",
    "View source {{v0}} · {{v1}}: {{v2}} · Share {{v3}}",
    "Xem nguồn {{v0}} · {{v1}}: {{v2}} · Tỷ trọng {{v3}}"
  ],
  "production.chartDataSources": [
    "图表数据来源",
    "Chart data sources",
    "Nguồn dữ liệu biểu đồ"
  ],
  "production.loadingSources": [
    "正在读取来源…",
    "Loading sources…",
    "Đang tải nguồn…"
  ],
  "production.worksheetLocation": [
    "工作表 / 位置",
    "Worksheet / location",
    "Trang tính / vị trí"
  ],
  "production.originalStatisticValue": [
    "统计原值",
    "Original statistic value",
    "Giá trị thống kê gốc"
  ],
  "production.row": [
    " · 第 {{v0}} 行",
    " · Row {{v0}}",
    " · Dòng {{v0}}"
  ],
  "production.column": [
    " · 第 {{v0}} 列",
    " · Column {{v0}}",
    " · Cột {{v0}}"
  ],
  "production.viewAcceptance": [
    "查看验收单",
    "View acceptance",
    "Xem nghiệm thu"
  ],
  "production.dataScope": [
    "数据范围",
    "Data scope",
    "Phạm vi dữ liệu"
  ],
  "production.chartDataScope": [
    "图表数据范围",
    "Chart data scope",
    "Phạm vi dữ liệu biểu đồ"
  ],
  "production.allAcceptances": [
    "全部验收单",
    "All acceptances",
    "Tất cả nghiệm thu"
  ],
  "production.singleAcceptance": [
    "单张验收单",
    "Single acceptance",
    "Một nghiệm thu"
  ],
  "production.searchChartAcceptances": [
    "搜索图表验收单",
    "Search chart acceptances",
    "Tìm nghiệm thu cho biểu đồ"
  ],
  "production.chartAcceptance": [
    "图表验收单",
    "Chart acceptance",
    "Nghiệm thu biểu đồ"
  ],
  "production.onlyTheFirst100AreShownSearchTo": [
    "仅显示前 100 张，请搜索缩小范围。",
    "Only the first 100 are shown. Search to narrow results.",
    "Chỉ hiện 100 phiếu đầu. Tìm để thu hẹp kết quả."
  ],
  "production.startDate": [
    "开始日期",
    "Start date",
    "Ngày bắt đầu"
  ],
  "production.startDate2": [
    "{{v0}} 开始日期",
    "{{v0}} start date",
    "Ngày bắt đầu {{v0}}"
  ],
  "production.endDate": [
    "结束日期",
    "End date",
    "Ngày kết thúc"
  ],
  "production.endDate2": [
    "{{v0}} 结束日期",
    "{{v0}} end date",
    "Ngày kết thúc {{v0}}"
  ],
  "production.allTime": [
    "全部时间",
    "All time",
    "Toàn bộ thời gian"
  ],
  "production.selectAnAcceptance2": [
    "请选择一张验收单。",
    "Select an acceptance.",
    "Vui lòng chọn một nghiệm thu."
  ],
  "production.sheets": [
    "个 Sheet ·",
    " Sheets · ",
    " trang · "
  ],
  "production.sheetsExcludedDueToIncompatibleFieldTypesOr2": [
    " · {{v0}} 个 Sheet 字段类型或单位不兼容，未参与统计",
    " · {{v0}} Sheets excluded due to incompatible field types or units",
    " · {{v0}} trang không tham gia do kiểu trường hoặc đơn vị không tương thích"
  ],
  "production.recordsExcludedByFiltersOrEmptyFields": [
    " · {{v0}} 条记录因筛选或字段空值未参与统计",
    " · {{v0}} records excluded by filters or empty fields",
    " · {{v0}} bản ghi không tham gia do bộ lọc hoặc trường trống"
  ],
  "production.sample": [
    "样本",
    "Sample",
    "Mẫu"
  ],
  "production.matchItemPropertyOptional": [
    "匹配项目属性（可选）",
    "Match item property (optional)",
    "Thuộc tính khớp hạng mục (tùy chọn)"
  ],
  "production.matchingProperty": [
    "{{v0}} 匹配属性",
    "{{v0}} matching property",
    "Thuộc tính khớp {{v0}}"
  ],
  "production.allDetailsSameDetailRow": [
    "全部明细 / 同一条明细",
    "All details / same detail row",
    "Mọi chi tiết / cùng một chi tiết"
  ],
  "production.itemMatchingText": [
    "项目匹配文字",
    "Item matching text",
    "Văn bản khớp hạng mục"
  ],
  "production.itemText": [
    "{{v0}} 项目文字",
    "{{v0}} item text",
    "Văn bản hạng mục {{v0}}"
  ],
  "production.pass": [
    "合格",
    "Pass",
    "Đạt"
  ],
  "production.okYes": [
    "OK是",
    "OK yes",
    "OK có"
  ],
  "production.reject": [
    "拒收",
    "Reject",
    "Từ chối"
  ],
  "production.fail": [
    "不合格",
    "Fail",
    "Không đạt"
  ],
  "production.ngNo": [
    "NG否",
    "NG no",
    "NG không"
  ],
  "production.automaticCheckRules": [
    "自动核对规则（",
    "Automatic check rules (",
    "Quy tắc đối chiếu tự động ("
  ],
  "production.checkResultsAreIndependentOfTheOriginalReport": [
    "核对结果独立于原报告；超限、差异和资料不足需要人工确认。公差按填写的数值执行，允收／拒收数直接读取报告，不自动推算抽样标准。",
    "Check results are independent of the original report. Limits, differences and missing data need manual confirmation. Tolerances use entered values. Acceptance/rejection counts are read directly from the report; sampling standards are not inferred.",
    "Kết quả đối chiếu độc lập với báo cáo gốc. Vượt giới hạn, chênh lệch và thiếu dữ liệu cần xác nhận thủ công. Dung sai theo giá trị đã nhập. Số chấp nhận/từ chối đọc trực tiếp từ báo cáo, không tự suy ra tiêu chuẩn lấy mẫu."
  ],
  "production.newCheckRule": [
    "新核对规则",
    "New check rule",
    "Quy tắc đối chiếu mới"
  ],
  "production.ruleName": [
    "规则名称",
    "Rule name",
    "Tên quy tắc"
  ],
  "production.checkRuleName": [
    "核对规则名称",
    "Check rule name",
    "Tên quy tắc đối chiếu"
  ],
  "production.checkType": [
    "核对类型",
    "Check type",
    "Kiểu đối chiếu"
  ],
  "production.checkSource": [
    "核对来源",
    "Check source",
    "Nguồn đối chiếu"
  ],
  "production.measurementMeaning": [
    "测量含义",
    "Measurement meaning",
    "Ý nghĩa phép đo"
  ],
  "production.repeatedMeasurementsOfOneItemSharedLimits": [
    "同一项目多次测量，共用限值",
    "Repeated measurements of one item, shared limits",
    "Đo nhiều lần một hạng mục, dùng chung giới hạn"
  ],
  "production.differentPartsSeparateLimitsInOrder": [
    "不同部位，按顺序分别设置限值",
    "Different parts, separate limits in order",
    "Các vị trí khác nhau, giới hạn riêng theo thứ tự"
  ],
  "production.samplePartName": [
    "样本／部位名称",
    "Sample / part name",
    "Tên mẫu / vị trí"
  ],
  "production.measurementName": [
    "测量名称",
    "Measurement name",
    "Tên phép đo"
  ],
  "production.blankMeansUnlimited": [
    "（留空表示不限）",
    "(blank means unlimited)",
    "(để trống là không giới hạn)"
  ],
  "production.measurementLowerLimit": [
    "测量下限",
    "Measurement lower limit",
    "Giới hạn dưới phép đo"
  ],
  "production.measurementUpperLimit": [
    "测量上限",
    "Measurement upper limit",
    "Giới hạn trên phép đo"
  ],
  "production.includeBoundaryValue": [
    "包含边界值",
    "Include boundary value",
    "Bao gồm giá trị biên"
  ],
  "production.removePart": [
    "删除部位",
    "Remove part",
    "Xóa vị trí"
  ],
  "production.part": [
    "部位 {{v0}}",
    "Part {{v0}}",
    "Vị trí {{v0}}"
  ],
  "production.addPart": [
    "添加部位",
    "Add part",
    "Thêm vị trí"
  ],
  "production.bindOriginalInspectionRequirementsAndFlagChangesFor": [
    "绑定原检验要求，变化时提示复核",
    "Bind original inspection requirements and flag changes for review",
    "Liên kết yêu cầu kiểm tra gốc và nhắc kiểm tra khi thay đổi"
  ],
  "production.inspectionRequirementSource": [
    "检验要求来源",
    "Inspection requirement source",
    "Nguồn yêu cầu kiểm tra"
  ],
  "production.inspectionRequirementsAtConfiguration": [
    "配置时的检验要求",
    "Inspection requirements at configuration",
    "Yêu cầu kiểm tra lúc thiết lập"
  ],
  "production.blankDefectCount": [
    "空白缺陷数",
    "Blank defect count",
    "Số lỗi trống"
  ],
  "production.requestManualReview": [
    "提示人工核对",
    "Request manual review",
    "Yêu cầu đối chiếu thủ công"
  ],
  "production.explicitlyCountAs0": [
    "明确按 0 计入",
    "Explicitly count as 0",
    "Tính rõ ràng là 0"
  ],
  "production.explicitlyNotApplicableValuesAreExcludedValuesMapped": [
    "明确标为不适用的值排除；映射为未填写的值始终提示核对。",
    "Explicitly not-applicable values are excluded. Values mapped to not entered always require review.",
    "Loại giá trị được đánh dấu không áp dụng. Giá trị ánh xạ thành chưa nhập luôn yêu cầu kiểm tra."
  ],
  "production.sumTarget": [
    "合计目标 {{v0}}",
    "Sum target {{v0}}",
    "Mục tiêu tổng {{v0}}"
  ],
  "production.removeSumTarget": [
    "删除合计目标",
    "Remove sum target",
    "Xóa mục tiêu tổng"
  ],
  "production.addSumTarget": [
    "添加合计目标",
    "Add sum target",
    "Thêm mục tiêu tổng"
  ],
  "production.acceptanceRejectionCountSource": [
    "允收／拒收数来源",
    "Acceptance / rejection count source",
    "Nguồn số chấp nhận / từ chối"
  ],
  "production.individualDecision": [
    "单项判定",
    "Individual decision",
    "Kết luận từng mục"
  ],
  "production.inspectionResult": [
    "检验结果",
    "Inspection result",
    "Kết quả kiểm tra"
  ],
  "production.finalReportDecision": [
    "报告最终判定",
    "Final report decision",
    "Kết luận cuối báo cáo"
  ],
  "production.passText": [
    "合格文字",
    "Pass text",
    "Văn bản đạt"
  ],
  "production.failText": [
    "不合格文字",
    "Fail text",
    "Văn bản không đạt"
  ],
  "production.onePerLine": [
    "（每行一个）",
    "(one per line)",
    "(mỗi dòng một mục)"
  ],
  "production.removeCheckRule": [
    "删除核对规则",
    "Remove check rule",
    "Xóa quy tắc đối chiếu"
  ],
  "production.addCheckRule": [
    "添加核对规则",
    "Add check rule",
    "Thêm quy tắc đối chiếu"
  ],
  "production.notEnabled": [
    "未启用",
    "Not enabled",
    "Chưa bật"
  ],
  "production.line": [
    "第 {{v0}} 行",
    "Line {{v0}}",
    "Dòng {{v0}}"
  ],
  "production.ignoreItems": [
    "忽略 {{v0}} 项",
    "Ignore {{v0}} items",
    "Bỏ qua {{v0}} mục"
  ],
  "production.regexReplacement": [
    "正则替换",
    "Regex replacement",
    "Thay thế biểu thức chính quy"
  ],
  "production.dataType": [
    "数据类型",
    "Data type",
    "Kiểu dữ liệu"
  ],
  "production.readAsTextToPreserveLeadingZerosOnly": [
    "按文本读取，保留编号前导零；整个模板最多配置一个唯一 KEY。",
    "Read as text to preserve leading zeros. Only one unique KEY is allowed per template.",
    "Đọc dạng văn bản để giữ số 0 đầu. Mỗi mẫu chỉ được có một KEY duy nhất."
  ],
  "production.uniqueKeyIsAlreadyChangeItsTypeOr": [
    "唯一 KEY 已配置为“{{v0}}”；请先将其改为其他类型或移除，再配置新的唯一 KEY。",
    "Unique KEY is already “{{v0}}”. Change its type or remove it before creating another.",
    "KEY duy nhất hiện là “{{v0}}”. Đổi kiểu hoặc xóa nó trước khi tạo KEY mới."
  ],
  "production.required": [
    "必填",
    "Required",
    "Bắt buộc"
  ],
  "production.typeSettings": [
    "类型设置",
    "Type settings",
    "Thiết lập kiểu"
  ],
  "production.measurementDelimiter": [
    "测量值分隔符",
    "Measurement delimiter",
    "Ký tự phân cách phép đo"
  ],
  "production.eG206520612060RemovePrefixesSuch": [
    "如 2065/2061/2060；先用忽略内容去除“实测值”等前缀。各值单位须一致。",
    "e.g. 2065/2061/2060. Remove prefixes such as “measured value” with ignored content first. All units must match.",
    "Ví dụ 2065/2061/2060. Dùng nội dung bỏ qua để xóa tiền tố như “giá trị đo” trước. Các giá trị phải cùng đơn vị."
  ],
  "production.numberMode": [
    "数字模式",
    "Number mode",
    "Chế độ số"
  ],
  "production.regularNumber": [
    "普通数字",
    "Regular number",
    "Số thường"
  ],
  "production.percentage9595": [
    "百分比（95% → 95）",
    "Percentage (95% → 95)",
    "Phần trăm (95% → 95)"
  ],
  "production.label95And95BothParseAs95With": [
    "95 或 95% 均解析为 95，单位为 %；Excel 百分比单元格按真实数值转换，保留精度。0.95（无百分号且非 Excel 百分比格式）解析为 0.95。",
    "95 and 95% both parse as 95, with unit %. Excel percentage cells convert from their actual values without losing precision. 0.95 without a percent sign or Excel percentage formatting remains 0.95.",
    "95 và 95% đều phân tích thành 95, đơn vị %. Ô phần trăm Excel chuyển từ giá trị thực, giữ độ chính xác. 0.95 không có dấu % hoặc định dạng phần trăm Excel vẫn là 0.95."
  ],
  "production.unit": [
    "单位",
    "Unit",
    "Đơn vị"
  ],
  "production.text": [
    "文本",
    "Text",
    "Văn bản"
  ],
  "production.dateAndTime": [
    "日期时间",
    "Date and time",
    "Ngày giờ"
  ],
  "production.date": [
    "日期",
    "Date",
    "Ngày"
  ],
  "production.format": [
    "格式",
    "Format",
    "Định dạng"
  ],
  "production.dateFormat": [
    "日期格式",
    "Date format",
    "Định dạng ngày"
  ],
  "production.textMustFollowTheSelectedFormatDayMonth": [
    "文字须按所选格式填写，不自动猜测日/月顺序。Excel 原生日期时间直接读取；日期时间保留表内时间，不换算时区。解析统一为",
    "Text must follow the selected format; day/month order is not guessed. Native Excel dates are read directly. Date/time retains worksheet time without timezone conversion. Parsed as ",
    "Văn bản phải theo định dạng đã chọn, không đoán thứ tự ngày/tháng. Đọc trực tiếp ngày giờ Excel. Giữ giờ trong bảng, không đổi múi giờ. Phân tích thành "
  ],
  "production.trueText": [
    "真值文字",
    "True text",
    "Văn bản đúng"
  ],
  "production.falseText": [
    "假值文字",
    "False text",
    "Văn bản sai"
  ],
  "production.matchesWholeCellTextCaseInsensitiveInEnglish": [
    "整格文字匹配，不区分英文大小写；真值解析为 true，假值解析为 false。原生 Excel 布尔值直接读取；空白保留为未填写，未匹配文字报错。",
    "Matches whole-cell text, case-insensitive in English. True text becomes true; false text becomes false. Native Excel booleans are read directly. Blanks remain not entered; unmatched text is an error.",
    "Khớp toàn bộ văn bản ô, không phân biệt hoa/thường tiếng Anh. Văn bản đúng thành true, sai thành false. Đọc trực tiếp boolean Excel. Trống giữ là chưa nhập; văn bản không khớp báo lỗi."
  ],
  "production.optionSplitMode": [
    "选项拆分方式",
    "Option split mode",
    "Cách tách lựa chọn"
  ],
  "production.markerPosition": [
    "标记位置",
    "Marker position",
    "Vị trí dấu"
  ],
  "production.beforeTextPassReject": [
    "文字前（■合格 □拒收）",
    "Before text (■Pass □Reject)",
    "Trước văn bản (■Đạt □Từ chối)"
  ],
  "production.afterTextPassReject": [
    "文字后（合格■ 拒收□）",
    "After text (Pass■ Reject□)",
    "Sau văn bản (Đạt■ Từ chối□)"
  ],
  "production.selectedMarker": [
    "勾选字符",
    "Selected marker",
    "Dấu đã chọn"
  ],
  "production.enterTheSelectedMarkerFromTheSourceCustom": [
    "填写原文中的选中标记，支持自定义符号或文字，例如 ●、☑、★、[x]。",
    "Enter the selected marker from the source. Custom symbols or text such as ●, ☑, ★ and [x] are supported.",
    "Nhập dấu đã chọn trong bản gốc. Hỗ trợ ký hiệu hoặc văn bản tùy chỉnh như ●, ☑, ★, [x]."
  ],
  "production.unselectedMarkersOnePerLine": [
    "未选中标记（每行一个）",
    "Unselected markers (one per line)",
    "Dấu chưa chọn (mỗi dòng một mục)"
  ],
  "production.unselectedMarkers": [
    "未选中标记",
    "Unselected markers",
    "Dấu chưa chọn"
  ],
  "production.enterSourceMarkersSuchAsOrOnlyConfigured": [
    "按原文填写，例如 ○、☐、☆、[ ]；仅识别这里配置的标记，可以留空。",
    "Enter source markers such as ○, ☐, ☆ or [ ]. Only configured markers are recognized; may be blank.",
    "Nhập theo bản gốc như ○, ☐, ☆, [ ]. Chỉ nhận dấu đã thiết lập; có thể để trống."
  ],
  "production.optionDelimiter": [
    "选项分隔符",
    "Option delimiter",
    "Ký tự phân cách lựa chọn"
  ],
  "production.splitStrictlyByThisCharacterEnterNFor": [
    "严格按此字符拆分，换行填写 \\n，空格也会保留；填写不匹配时不会改用标记拆分。",
    "Split strictly by this character. Enter \\n for a newline; spaces are retained. A mismatched delimiter does not fall back to marker splitting.",
    "Tách đúng theo ký tự này. Nhập \\n cho xuống dòng; giữ khoảng trắng. Nếu ký tự không khớp sẽ không chuyển sang tách theo dấu."
  ],
  "production.splitBySelectedAndUnselectedMarkersWithoutDelimiters": [
    "按勾选字符和未选中标记划分选项，不使用分隔符；同一行和换行排列均支持。",
    "Split by selected and unselected markers, without delimiters. Supports options on one line or multiple lines.",
    "Tách theo dấu đã chọn và chưa chọn, không dùng ký tự phân cách. Hỗ trợ cùng dòng hoặc nhiều dòng."
  ],
  "production.trimmedWholeCellTextMustExactlyMatchOne": [
    "整格文字（去除首尾空白）须精确匹配一个允许选项，不拆分、不要求标记；多选返回包含此选项的数组。",
    "Trimmed whole-cell text must exactly match one allowed option. No splitting or marker is required; multi-select returns an array containing that option.",
    "Văn bản toàn ô sau bỏ khoảng trắng đầu/cuối phải khớp đúng một lựa chọn cho phép. Không tách, không cần dấu; đa chọn trả mảng chứa lựa chọn đó."
  ],
  "production.allowedOptionsOnePerLine": [
    "允许选项（每行一个）",
    "Allowed options (one per line)",
    "Lựa chọn cho phép (mỗi dòng một mục)"
  ],
  "production.enterCompleteOptionTextRetainingSymbolsMatchingIs": [
    "填写完整选项文字，保留文字中的符号，区分大小写。",
    "Enter complete option text, retaining symbols. Matching is case-sensitive.",
    "Nhập đầy đủ văn bản lựa chọn, giữ ký hiệu và phân biệt hoa/thường."
  ],
  "production.enterOptionTextCopiedTextWithConfiguredMarkers": [
    "填写选项文字，也兼容带已配置标记的复制文本，解析结果不含标记。",
    "Enter option text; copied text with configured markers is also accepted. Parsed results exclude markers.",
    "Nhập văn bản lựa chọn; cũng nhận văn bản sao chép kèm dấu đã thiết lập. Kết quả phân tích không gồm dấu."
  ],
  "production.contentProcessing": [
    "内容处理",
    "Content processing",
    "Xử lý nội dung"
  ],
  "production.textLineToParse": [
    "解析行",
    "Text line to parse",
    "Dòng văn bản cần đọc"
  ],
  "production.allLines": [
    "所有行",
    "All lines",
    "Mọi dòng"
  ],
  "production.selectATextLineWithinTheCellNot": [
    "选择单元格内部的文字行，非 Excel 行号；先取行，再过滤忽略内容。对象属性按样表各记录的最大文字行数提供选项。",
    "Select a text line within the cell, not an Excel row number. Line selection precedes ignored-content filtering. Object properties offer up to the maximum text lines across sample records.",
    "Chọn dòng văn bản trong ô, không phải dòng Excel. Chọn dòng trước khi lọc nội dung bỏ qua. Thuộc tính đối tượng cung cấp theo số dòng văn bản tối đa trong bản ghi mẫu."
  ],
  "production.ignoredContentOnePerLine": [
    "忽略内容（每行一条）",
    "Ignored content (one per line)",
    "Nội dung bỏ qua (mỗi dòng một mục)"
  ],
  "production.ignoredContent": [
    "忽略内容",
    "Ignored content",
    "Nội dung bỏ qua"
  ],
  "production.removeEveryExactOccurrenceInEnteredOrderCase": [
    "按填写顺序删除所有完全相同的内容，区分大小写，不使用正则表达式；留空则不处理。",
    "Remove every exact occurrence in entered order, case-sensitive, without regex. Blank means no processing.",
    "Xóa mọi nội dung khớp chính xác theo thứ tự nhập, phân biệt hoa/thường, không dùng biểu thức chính quy. Trống là không xử lý."
  ],
  "production.regularExpression": [
    "正则表达式",
    "Regular expression",
    "Biểu thức chính quy"
  ],
  "production.eG09": [
    "例如：[0-9]+",
    "e.g. [0-9]+",
    "Ví dụ: [0-9]+"
  ],
  "production.replacement": [
    "替换内容",
    "Replacement",
    "Nội dung thay thế"
  ],
  "production.regexReplacementText": [
    "正则替换内容",
    "Regex replacement text",
    "Văn bản thay thế regex"
  ],
  "production.selectLinesRemoveIgnoredContentThenReplaceAll": [
    "先取行、删除忽略内容，再替换全部匹配项。表达式直接填写，不加 /…/g；两项都留空表示不启用，替换内容留空表示删除。支持 $1、$2 分组引用、$& 完整匹配和 $$ 美元符号。可用 (?i) 忽略大小写；不支持前后查找和表达式内的反向引用。",
    "Select lines, remove ignored content, then replace all matches. Enter the expression without /…/g. Both blank disables it; blank replacement deletes matches. Supports $1, $2, $& and $$. Use (?i) for case-insensitive matching. Lookarounds and expression backreferences are unsupported.",
    "Chọn dòng, xóa nội dung bỏ qua rồi thay mọi kết quả khớp. Nhập biểu thức không có /…/g. Cả hai trống là tắt; nội dung thay thế trống là xóa. Hỗ trợ $1, $2, $&, $$. Dùng (?i) để không phân biệt hoa/thường. Không hỗ trợ lookaround và tham chiếu ngược trong biểu thức."
  ],
  "production.specialRules": [
    "特殊规则",
    "Special rules",
    "Quy tắc đặc biệt"
  ],
  "production.mappings": [
    "{{v0}} 条映射",
    "{{v0}} mappings",
    "{{v0}} ánh xạ"
  ],
  "production.itemRules": [
    "{{v0}} 条项目规则",
    "{{v0}} item rules",
    "{{v0}} quy tắc hạng mục"
  ],
  "production.notConfigured": [
    "未配置",
    "Not configured",
    "Chưa thiết lập"
  ],
  "production.specialValueMappings": [
    "特殊值映射",
    "Special value mappings",
    "Ánh xạ giá trị đặc biệt"
  ],
  "production.matchCompleteTextAfterLineSelectionIgnoredContent": [
    "取行、忽略内容及正则替换之后，按完整文字匹配；不把空白或未勾选自动视为不适用。",
    "Match complete text after line selection, ignored content and regex replacement. Blank or unselected values are not automatically not applicable.",
    "Khớp toàn văn bản sau chọn dòng, bỏ nội dung và thay regex. Không tự coi trống hoặc chưa chọn là không áp dụng."
  ],
  "production.originalSpecialValue": [
    "特殊值原文",
    "Original special value",
    "Giá trị đặc biệt gốc"
  ],
  "production.specialValueStatus": [
    "特殊值状态",
    "Special value status",
    "Trạng thái giá trị đặc biệt"
  ],
  "production.removeMapping": [
    "删除映射",
    "Remove mapping",
    "Xóa ánh xạ"
  ],
  "production.addSpecialValue": [
    "添加特殊值",
    "Add special value",
    "Thêm giá trị đặc biệt"
  ],
  "production.configureByInspectionItem": [
    "按检验项目配置",
    "Configure by inspection item",
    "Thiết lập theo hạng mục kiểm tra"
  ],
  "production.exactlyMatchAnotherPropertySTextAfterLine": [
    "精确匹配其他属性经过取行、忽略内容和正则替换处理后的文字。未匹配时使用上面的默认字符串规则；测量列表本期可保留为字符串。",
    "Exactly match another property's text after line selection, ignored content and regex replacement. Unmatched items use the default string rules above. Measurement lists may remain strings for now.",
    "Khớp chính xác văn bản thuộc tính khác sau chọn dòng, bỏ nội dung và thay regex. Không khớp thì dùng quy tắc chuỗi mặc định phía trên. Danh sách phép đo hiện có thể giữ dạng chuỗi."
  ],
  "production.newItemRule": [
    "新项目规则",
    "New item rule",
    "Quy tắc hạng mục mới"
  ],
  "production.matchingProperty2": [
    "匹配属性",
    "Matching property",
    "Thuộc tính khớp"
  ],
  "production.selectTheItemNameProperty": [
    "请选择项目名称属性",
    "Select the item name property",
    "Chọn thuộc tính tên hạng mục"
  ],
  "production.itemText2": [
    "项目文字",
    "Item text",
    "Văn bản hạng mục"
  ],
  "production.removeItemRule": [
    "删除项目规则",
    "Remove item rule",
    "Xóa quy tắc hạng mục"
  ],
  "production.addItemRule": [
    "添加项目规则",
    "Add item rule",
    "Thêm quy tắc hạng mục"
  ],
  "production.setTheDefaultTypeToStringBeforeAdding": [
    "请先将默认数据类型设为字符串，再添加项目规则。",
    "Set the default type to string before adding item rules.",
    "Đặt kiểu mặc định là chuỗi trước khi thêm quy tắc hạng mục."
  ],
  "production.objectTerminationStrategy": [
    "对象终止策略",
    "Object termination strategy",
    "Quy tắc kết thúc đối tượng"
  ],
  "production.valueRangeTerminationStrategy": [
    "值区域终止策略",
    "Value range termination strategy",
    "Quy tắc kết thúc vùng giá trị"
  ],
  "production.terminationStrategy": [
    "终止策略",
    "Termination strategy",
    "Quy tắc kết thúc"
  ],
  "production.total2": [
    "合计",
    "Total",
    "Tổng"
  ],
  "production.fixedSelectedRange": [
    "固定框选区域",
    "Fixed selected range",
    "Vùng chọn cố định"
  ],
  "production.readUntilConsecutiveBlanks": [
    "读到连续空",
    "Read until consecutive blanks",
    "Đọc đến các ô trống liên tiếp"
  ],
  "production.readUntilSpecifiedEndLabel": [
    "读到指定结束标签",
    "Read until specified end label",
    "Đọc đến nhãn kết thúc chỉ định"
  ],
  "production.readUntilWorksheetUsedRangeEnds": [
    "读到工作表已用区域末尾",
    "Read until worksheet used range ends",
    "Đọc đến cuối vùng đã dùng của trang"
  ],
  "production.consecutiveBlank": [
    "连续空",
    "Consecutive blank ",
    "Liên tiếp trống "
  ],
  "production.count": [
    "数",
    " count",
    " số lượng"
  ],
  "production.consecutiveBlankCount": [
    "连续空{{v0}}数",
    "Consecutive blank {{v0}} count",
    "Số {{v0}} trống liên tiếp"
  ],
  "production.aRecordIsBlankOnlyWhenAllProperties": [
    "所有属性均为空才计为空",
    "A record is blank only when all properties are blank",
    "Chỉ tính trống khi mọi thuộc tính đều trống"
  ],
  "production.terminatingBlank": [
    "；结束的连续空",
    "; terminating blank ",
    "; các ô trống kết thúc "
  ],
  "production.areExcludedFromTheReadRange": [
    "不计入读取范围。",
    " are excluded from the read range.",
    " không tính vào vùng đọc."
  ],
  "production.endLabel": [
    "结束标签",
    "End label",
    "Nhãn kết thúc"
  ],
  "production.stopWhenAnyPropertySEntireCellText": [
    "任一属性单元格的整格文字精确匹配标签时停止，不读取标签所在",
    "Stop when any property's entire cell text exactly matches a label, excluding that ",
    "Dừng khi toàn văn bản ô của bất kỳ thuộc tính nào khớp đúng nhãn, không đọc "
  ],
  "production.startAtTheSelectedFirst": [
    "从框选区域的首",
    "Start at the selected first ",
    "Bắt đầu từ vị trí đầu vùng chọn "
  ],
  "production.andReadInRecordDirectionUntilTheEnd": [
    "开始，沿记录方向读取到终止条件；未遇到条件时读到当前工作表已用区域末尾。预览显示实际范围和",
    " and read in record direction until the end condition. If not reached, read to the worksheet's used-range end. Preview shows actual range and ",
    " và đọc theo hướng bản ghi đến điều kiện dừng. Nếu không gặp thì đọc hết vùng đã dùng. Xem trước hiển thị phạm vi thực tế và "
  ],
  "production.countOnlineInputLocationsUseTheSelectedRange": [
    "数。在线填写位置由框选区域提供。",
    " count. Online input locations use the selected range.",
    ". Vị trí điền trực tuyến theo vùng đã chọn."
  ],
  "production.objectPropertyEditor": [
    "对象属性编辑",
    "Object property editor",
    "Sửa thuộc tính đối tượng"
  ],
  "production.objectProperties": [
    "对象属性（",
    "Object properties (",
    "Thuộc tính đối tượng ("
  ],
  "production.selectAPropertyToEditChangesStayIn": [
    "选择一个属性进行编辑。属性修改保留在当前字段草稿，最后点击“完成配置”。",
    "Select a property to edit. Changes stay in this field draft until “Finish configuration”.",
    "Chọn thuộc tính để sửa. Thay đổi giữ trong nháp trường đến khi nhấn “Hoàn tất thiết lập”."
  ],
  "production.unnamedProperty": [
    "未命名属性",
    "Unnamed property",
    "Thuộc tính chưa đặt tên"
  ],
  "production.noContentProcessing": [
    "无内容处理",
    "No content processing",
    "Không xử lý nội dung"
  ],
  "production.mappings2": [
    " · {{v0}} 条映射",
    " · {{v0}} mappings",
    " · {{v0}} ánh xạ"
  ],
  "production.itemRules2": [
    " · {{v0}} 条项目规则",
    " · {{v0}} item rules",
    " · {{v0}} quy tắc hạng mục"
  ],
  "production.backToProperties": [
    "返回属性列表",
    "Back to properties",
    "Trở về danh sách thuộc tính"
  ],
  "production.originalHeader": [
    "原始表头：",
    "Original header: ",
    "Tiêu đề gốc: "
  ],
  "production.materialExactlyMatchedByUniqueKey": [
    "已按唯一 KEY 精确匹配物料。",
    "Material exactly matched by unique KEY.",
    "Đã khớp chính xác vật tư theo KEY duy nhất."
  ],
  "production.templateHasNoUniqueKeySelectAMaterial": [
    "模板未配置唯一 KEY，请手动选择物料。",
    "Template has no unique KEY. Select a material manually.",
    "Mẫu chưa có KEY duy nhất. Hãy chọn vật tư thủ công."
  ],
  "production.noUniqueKeyValueFoundSelectAMaterial": [
    "未解析到唯一 KEY 的值，请手动选择物料。",
    "No unique KEY value found. Select a material manually.",
    "Không đọc được giá trị KEY duy nhất. Hãy chọn vật tư thủ công."
  ],
  "production.uniqueKeyParseErrorCorrectTheFileOr": [
    "唯一 KEY 解析有误，请修正文件或手动选择物料。",
    "Unique KEY parse error. Correct the file or select a material manually.",
    "Lỗi phân tích KEY duy nhất. Hãy sửa tệp hoặc chọn vật tư thủ công."
  ],
  "production.uniqueKeyPropertyContainsDifferentValuesSelectThe": [
    "唯一 KEY 属性包含多个不同值，请手动选择整个 Sheet 对应的物料。",
    "Unique KEY property contains different values. Select the material for the entire Sheet manually.",
    "Thuộc tính KEY duy nhất có nhiều giá trị khác nhau. Hãy chọn thủ công vật tư cho cả trang."
  ],
  "production.uniqueKeyMatchesMultipleMaterialsVerifyAndSelect": [
    "唯一 KEY 命中多个物料，请核对后手动选择。",
    "Unique KEY matches multiple materials. Verify and select manually.",
    "KEY duy nhất khớp nhiều vật tư. Hãy kiểm tra và chọn thủ công."
  ],
  "production.noMaterialCodeNameOrCustomerPartNumber": [
    "未找到编码、名称或客户料号与唯一 KEY 相同的物料，请手动选择。",
    "No material code, name or customer part number matches the unique KEY. Select manually.",
    "Không tìm thấy vật tư có mã, tên hoặc mã khách hàng trùng KEY duy nhất. Hãy chọn thủ công."
  ],
  "production.selectBoundMaterial": [
    "选择绑定物料",
    "Select bound material",
    "Chọn vật tư liên kết"
  ],
  "production.worksheetActiveMaterialsInCurrentWarehouse": [
    "工作表：{{v0}} · 当前仓库已启用物料",
    "Worksheet: {{v0}} · Active materials in current warehouse",
    "Trang tính: {{v0}} · Vật tư đang bật trong kho hiện tại"
  ],
  "production.searchMaterials": [
    "搜索物料",
    "Search materials",
    "Tìm vật tư"
  ],
  "production.searchBindingMaterials": [
    "搜索绑定物料",
    "Search binding materials",
    "Tìm vật tư để liên kết"
  ],
  "production.enterMaterialCodeNameSpecificationOrCustomerPart": [
    "输入物料编码、名称、规格或客户料号",
    "Enter material code, name, specification or customer part number",
    "Nhập mã vật tư, tên, quy cách hoặc mã khách hàng"
  ],
  "production.searchingMaterials": [
    "正在查找物料…",
    "Searching materials…",
    "Đang tìm vật tư…"
  ],
  "production.materialCode": [
    "物料编码",
    "Material code",
    "Mã vật tư"
  ],
  "production.materialName": [
    "物料名称",
    "Material name",
    "Tên vật tư"
  ],
  "production.specification": [
    "规格",
    "Specification",
    "Quy cách"
  ],
  "production.selectThisMaterial": [
    "选择此物料",
    "Select this material",
    "Chọn vật tư này"
  ],
  "production.noMaterialsFoundTryAnotherKeyword": [
    "未找到物料，请更换关键词。",
    "No materials found. Try another keyword.",
    "Không tìm thấy vật tư. Hãy đổi từ khóa."
  ],
  "production.clearSelection": [
    "取消选择",
    "Clear selection",
    "Bỏ chọn"
  ],
  "production.materialBinding": [
    "物料绑定 {{v0}}",
    "Material binding {{v0}}",
    "Liên kết vật tư {{v0}}"
  ],
  "production.parseIssues2": [
    "{{v0}} 处解析问题",
    "{{v0}} parse issues",
    "{{v0}} vấn đề phân tích"
  ],
  "production.systemChecksRequireConfirmation": [
    "系统核对有待确认项",
    "System checks require confirmation",
    "Có đối chiếu hệ thống cần xác nhận"
  ],
  "production.parsingPassed": [
    "解析通过",
    "Parsing passed",
    "Phân tích đạt"
  ],
  "production.autoMatched": [
    "自动匹配",
    "Auto matched",
    "Tự động khớp"
  ],
  "production.manuallySelected": [
    "手动选择",
    "Manually selected",
    "Đã chọn thủ công"
  ],
  "production.noMaterialSelected": [
    "尚未选择物料",
    "No material selected",
    "Chưa chọn vật tư"
  ],
  "production.thisSheetIsNotBoundToAMaterial": [
    "此 Sheet 不绑定物料。",
    "This Sheet is not bound to a material.",
    "Trang này không liên kết vật tư."
  ],
  "production.bindMaterial": [
    "绑定物料 {{v0}}",
    "Bind material {{v0}}",
    "Liên kết vật tư {{v0}}"
  ],
  "production.bindMaterial2": [
    "绑定物料",
    "Bind material",
    "Liên kết vật tư"
  ],
  "production.changeBoundMaterial": [
    "更换绑定物料",
    "Change bound material",
    "Đổi vật tư liên kết"
  ],
  "production.selectMaterialManually": [
    "手动选择物料",
    "Select material manually",
    "Chọn vật tư thủ công"
  ],
  "production.viewParseResults": [
    "查看解析结果",
    "View parse results",
    "Xem kết quả phân tích"
  ],
  "production.bindThisSheetToAMaterial": [
    "将此 Sheet 与物料绑定",
    "Bind this Sheet to a material",
    "Liên kết trang này với vật tư"
  ],
  "production.uniqueKey": [
    "唯一 KEY：",
    "Unique KEY: ",
    "KEY duy nhất: "
  ],
  "production.materialSelectedManuallyYouCanChangeIt": [
    "已手动选择物料，可继续更换。",
    "Material selected manually. You can change it.",
    "Đã chọn vật tư thủ công. Có thể đổi tiếp."
  ],
  "production.doubleClickToEnterTapOnTouchscreensOr": [
    "双击填写，触屏轻点填写，也可按 Enter",
    "Double-click to enter; tap on touchscreens, or press Enter",
    "Nhấp đúp để điền; chạm trên màn hình cảm ứng hoặc nhấn Enter"
  ],
  "production.required2": [
    "必填 · ",
    "Required · ",
    "Bắt buộc · "
  ],
  "production.enterContent": [
    "填写内容",
    "Enter content",
    "Điền nội dung"
  ],
  "production.enterIdentifier": [
    "填写编号",
    "Enter identifier",
    "Điền số định danh"
  ],
  "production.fillOnline": [
    "在线填写 ·",
    "Fill online · ",
    "Điền trực tuyến · "
  ],
  "production.paleYellowMeansEmptyPaleGreenMeansFilled": [
    "浅黄色为待填写，浅绿色为已填写。双击格子填写（手机轻点），选项直接点选。",
    "Pale yellow means empty; pale green means filled. Double-click cells (tap on mobile) to enter, or click options directly.",
    "Vàng nhạt là chưa điền, xanh nhạt là đã điền. Nhấp đúp ô (chạm trên điện thoại) để điền; nhấn trực tiếp để chọn lựa chọn."
  ],
  "production.currentContentValidated": [
    "当前内容已校验。",
    "Current content validated.",
    "Nội dung hiện tại đã được kiểm tra."
  ],
  "production.validateAndPreviewAfterFillingThenConfirmSave": [
    "填写后请校验并预览，再确认保存。",
    "Validate and preview after filling, then confirm save.",
    "Điền xong hãy kiểm tra và xem trước rồi xác nhận lưu."
  ],
  "production.gridEntry": [
    "表格填写",
    "Grid entry",
    "Điền theo bảng"
  ],
  "production.fieldEntry": [
    "字段填写",
    "Field entry",
    "Điền theo trường"
  ],
  "production.templateContainsFormulasWhichAreNotAutomaticallyCalculated": [
    "模板含公式，在线填写不会自动计算，请填写本次实际结果；下载后可在 Excel 中重新计算。",
    "Template contains formulas which are not automatically calculated online. Enter actual results; recalculate in Excel after downloading.",
    "Mẫu có công thức không tự tính trực tuyến. Hãy nhập kết quả thực tế; có thể tính lại trong Excel sau khi tải."
  ],
  "production.templateEntryTable": [
    "模板填写表格",
    "Template entry table",
    "Bảng điền mẫu"
  ],
  "production.enter": [
    "填写 {{v0}}",
    "Enter {{v0}}",
    "Điền {{v0}}"
  ],
  "production.record": [
    "第 {{v0}} 条 · {{v1}}",
    "Record {{v0}} · {{v1}}",
    "Bản ghi {{v0}} · {{v1}}"
  ],
  "production.entryLocationsSavedOnlyAsANewAcceptance": [
    "个填写位置 · 仅保存为新验收单，模板保持原样",
    " entry locations · Saved only as a new acceptance; template remains unchanged",
    " vị trí điền · Chỉ lưu thành nghiệm thu mới; mẫu giữ nguyên"
  ],
  "production.validateAndPreview": [
    "校验并预览",
    "Validate and preview",
    "Kiểm tra và xem trước"
  ],
  "production.untitledInspectionTemplate": [
    "未命名检验模板",
    "Untitled inspection template",
    "Mẫu kiểm tra chưa đặt tên"
  ],
  "production.tableEditsAreNotAppliedDiscardTheseChanges": [
    "表格编辑尚未应用，确定放弃这些修改？",
    "Table edits are not applied. Discard these changes?",
    "Thay đổi bảng chưa áp dụng. Bỏ các thay đổi này?"
  ],
  "production.usingTheExampleReplacesTheCurrentUnsavedTable": [
    "使用示例会替换当前未保存的表格，确定继续？",
    "Using the example replaces the current unsaved table. Continue?",
    "Dùng ví dụ sẽ thay bảng chưa lưu hiện tại. Tiếp tục?"
  ],
  "production.editTemplateTable": [
    "编辑模板表格",
    "Edit template table",
    "Sửa bảng mẫu"
  ],
  "production.editTableContentAndLayoutFirstThenConfigure": [
    "先编辑表格内容与排版，再配置检验字段并发布。",
    "Edit table content and layout first, then configure inspection fields and publish.",
    "Sửa nội dung và bố cục bảng trước, sau đó thiết lập trường kiểm tra và phát hành."
  ],
  "production.back": [
    "返回",
    "Back",
    "Trở về"
  ],
  "production.continueToFieldConfiguration": [
    "继续配置字段",
    "Continue to field configuration",
    "Tiếp tục thiết lập trường"
  ],
  "production.editWorksheet": [
    "编辑工作表",
    "Edit worksheet",
    "Sửa trang tính"
  ],
  "production.useInspectionExample": [
    "使用检验单示例",
    "Use inspection example",
    "Dùng ví dụ phiếu kiểm tra"
  ],
  "production.keepFieldConfigurationRevalidated": [
    "保留字段配置（会重新校验）",
    "Keep field configuration (revalidated)",
    "Giữ thiết lập trường (kiểm tra lại)"
  ],
  "production.templateTableEditor": [
    "模板表格编辑器",
    "Template table editor",
    "Trình sửa bảng mẫu"
  ],
  "production.range": [
    "区域",
    "Range",
    "Vùng"
  ],
  "production.selectRange2": [
    "选择区域",
    "Select range",
    "Chọn vùng"
  ],
  "production.selectRange3": [
    "选中区域",
    "Select range",
    "Chọn vùng"
  ],
  "production.undo": [
    "撤销",
    "Undo",
    "Hoàn tác"
  ],
  "production.redo": [
    "重做",
    "Redo",
    "Làm lại"
  ],
  "production.mergeCells": [
    "合并单元格",
    "Merge cells",
    "Gộp ô"
  ],
  "production.unmerge": [
    "取消合并",
    "Unmerge",
    "Bỏ gộp"
  ],
  "production.clearContent": [
    "清空内容",
    "Clear content",
    "Xóa nội dung"
  ],
  "production.font": [
    "字体",
    "Font",
    "Phông chữ"
  ],
  "production.microsoftYahei": [
    "微软雅黑",
    "Microsoft YaHei",
    "Microsoft YaHei"
  ],
  "production.simsun": [
    "宋体",
    "SimSun",
    "SimSun"
  ],
  "production.fontSize": [
    "字号",
    "Font size",
    "Cỡ chữ"
  ],
  "production.bold": [
    "加粗",
    "Bold",
    "Đậm"
  ],
  "production.italic": [
    "斜体",
    "Italic",
    "Nghiêng"
  ],
  "production.horizontalAlignment": [
    "水平对齐",
    "Horizontal alignment",
    "Căn ngang"
  ],
  "production.alignLeft": [
    "左对齐",
    "Align left",
    "Căn trái"
  ],
  "production.center": [
    "居中",
    "Center",
    "Giữa"
  ],
  "production.alignRight": [
    "右对齐",
    "Align right",
    "Căn phải"
  ],
  "production.verticalAlignment": [
    "垂直对齐",
    "Vertical alignment",
    "Căn dọc"
  ],
  "production.top": [
    "顶部",
    "Top",
    "Trên"
  ],
  "production.bottom": [
    "底部",
    "Bottom",
    "Dưới"
  ],
  "production.wrapText": [
    "自动换行",
    "Wrap text",
    "Xuống dòng tự động"
  ],
  "production.textColor": [
    "文字颜色",
    "Text color",
    "Màu chữ"
  ],
  "production.backgroundColor": [
    "背景色",
    "Background color",
    "Màu nền"
  ],
  "production.allBorders": [
    "全部边框",
    "All borders",
    "Mọi đường viền"
  ],
  "production.outerBorders": [
    "外边框",
    "Outer borders",
    "Viền ngoài"
  ],
  "production.noBorders": [
    "无边框",
    "No borders",
    "Không viền"
  ],
  "production.cellContent": [
    "单元格内容 ·",
    "Cell content · ",
    "Nội dung ô · "
  ],
  "production.cellContent2": [
    "单元格内容",
    "Cell content",
    "Nội dung ô"
  ],
  "production.clickACellToEnterTextDragOr": [
    "点击单元格输入文字，拖动或填写区域选择多个格子。Enter 编辑内容，Delete 清空所选内容。",
    "Click a cell to enter text. Drag or enter a range to select multiple cells. Enter edits content; Delete clears the selection.",
    "Nhấn ô để nhập chữ. Kéo hoặc nhập vùng để chọn nhiều ô. Enter sửa nội dung, Delete xóa nội dung đã chọn."
  ],
  "production.onlineTemplateGrid": [
    "在线模板表格",
    "Online template grid",
    "Bảng mẫu trực tuyến"
  ],
  "production.rowHeight": [
    "行高",
    "Row height",
    "Chiều cao dòng"
  ],
  "production.columnWidth": [
    "列宽",
    "Column width",
    "Chiều rộng cột"
  ],
  "production.rows2": [
    "行数",
    "Rows",
    "Số dòng"
  ],
  "production.tableRows": [
    "表格行数",
    "Table rows",
    "Số dòng bảng"
  ],
  "production.columns2": [
    "列数",
    "Columns",
    "Số cột"
  ],
  "production.tableColumns": [
    "表格列数",
    "Table columns",
    "Số cột bảng"
  ],
  "production.resizeTableRange": [
    "调整表格范围",
    "Resize table range",
    "Đổi kích thước bảng"
  ],
  "production.worksheetName": [
    "工作表名称",
    "Worksheet name",
    "Tên trang tính"
  ],
  "production.renameWorksheet": [
    "重命名工作表",
    "Rename worksheet",
    "Đổi tên trang tính"
  ],
  "production.materialIssueSummary": [
    "领料汇总",
    "Material issue summary",
    "Tổng hợp cấp nguyên liệu"
  ],
  "production.recipeStructure": [
    "配方结构",
    "Recipe structure",
    "Cấu trúc công thức"
  ],
  "production.nodeDetails": [
    "节点详情",
    "Node details",
    "Chi tiết nút"
  ],
  "production.closeNodeDetails": [
    "关闭节点详情",
    "Close node details",
    "Đóng chi tiết nút"
  ],
  "production.structurePath": [
    "结构路径",
    "Structure path",
    "Đường dẫn cấu trúc"
  ],
  "production.currentProductionType": [
    "当前生产类型",
    "Current production type",
    "Loại sản xuất hiện tại"
  ],
  "production.productionTypeNotSet": [
    "类型未设置",
    "Type not set",
    "Chưa đặt loại"
  ],
  "production.structureLevel": [
    "结构层级",
    "Structure level",
    "Cấp cấu trúc"
  ],
  "production.structureLevelValue": [
    "第 {{level}} 级",
    "Level {{level}}",
    "Cấp {{level}}"
  ],
  "production.snapshotMetadataHint": [
    "结构及用量为保存时快照，生产类型显示物料档案当前值；根配方产物为第 0 级。",
    "Structure and usage are saved snapshots. Production types reflect current material records; the root recipe product is level 0.",
    "Cấu trúc và định mức là bản chụp khi lưu. Loại sản xuất lấy từ hồ sơ vật tư hiện tại; sản phẩm của công thức gốc ở cấp 0."
  ],
  "production.structureMetadataHint": [
    "生产类型显示物料档案当前值；层级以根配方产物为第 0 级。",
    "Production types reflect current material records; levels start at 0 for the root recipe product.",
    "Loại sản xuất lấy từ hồ sơ vật tư hiện tại; cấp được tính từ sản phẩm của công thức gốc ở cấp 0."
  ],
  "production.currentRequirement": [
    "本次需求",
    "Current requirement",
    "Nhu cầu lần này"
  ],
  "production.sourceRecipe": [
    "来源配方",
    "Source recipe",
    "Công thức nguồn"
  ],
  "production.standardLoss": [
    "标准损耗",
    "Standard loss",
    "Hao hụt tiêu chuẩn"
  ],
  "production.childRecipe": [
    "下级配方",
    "Child recipe",
    "Công thức cấp dưới"
  ],
  "production.thisSemiFinishedItemIsNeitherIssuedNor": [
    "本单生产此半成品，按下级配方展开需求；剩余产出可申请入库。",
    "Produce this semi-finished item using its child recipe; remaining output may be received into inventory.",
    "Lệnh này không cấp hoặc nhập bán thành phẩm này; nhu cầu được triển khai theo công thức cấp dưới."
  ],
  "production.rootRecipe": [
    "根配方",
    "Root recipe",
    "Công thức gốc"
  ],
  "production.searchStructureMaterials": [
    "搜索结构物料",
    "Search structure materials",
    "Tìm vật tư trong cấu trúc"
  ],
  "production.searchMaterialNamesOrCodesAcrossTheRecipe": [
    "搜索整个配方的物料名称或编码",
    "Search material names or codes across the recipe",
    "Tìm tên hoặc mã vật tư trong toàn công thức"
  ],
  "production.clearSearch": [
    "清除搜索",
    "Clear search",
    "Xóa tìm kiếm"
  ],
  "production.expandToLevel2": [
    "展开到第 2 层",
    "Expand to level 2",
    "Mở đến cấp 2"
  ],
  "production.expandToLevel3": [
    "展开到第 3 层",
    "Expand to level 3",
    "Mở đến cấp 3"
  ],
  "production.collapseAll": [
    "全部收起",
    "Collapse all",
    "Thu gọn tất cả"
  ],
  "production.bomPath": [
    "BOM路径",
    "BOM path",
    "Đường dẫn BOM"
  ],
  "production.backToParent": [
    "返回上一级",
    "Back to parent",
    "Trở về cấp trên"
  ],
  "production.matchesFoundInTheEntireRecipe": [
    "在整个配方中找到 {{v0}} 处匹配",
    "{{v0}} matches found in the entire recipe",
    "Tìm thấy {{v0}} kết quả trong toàn công thức"
  ],
  "production.itemsAtCurrentLevel": [
    "当前层 {{v0}} 项{{v1}}",
    "{{v0}} items at current level{{v1}}",
    "{{v0}} mục ở cấp hiện tại{{v1}}"
  ],
  "production.requirementsStillUseThisFinishedProductOutput": [
    " · 需求仍按本次成品产量计算",
    " · Requirements still use this finished product output",
    " · Nhu cầu vẫn tính theo sản lượng thành phẩm lần này"
  ],
  "production.recipeStructureList": [
    "配方结构列表",
    "Recipe structure list",
    "Danh sách cấu trúc công thức"
  ],
  "production.material2": [
    "物料",
    "Material",
    "Vật tư"
  ],
  "production.branchActions": [
    "分支操作",
    "Branch actions",
    "Thao tác nhánh"
  ],
  "production.expand": [
    "展开",
    "Expand",
    "Mở rộng"
  ],
  "production.viewDetails2": [
    "查看详情 {{v0}}",
    "View details {{v0}}",
    "Xem chi tiết {{v0}}"
  ],
  "production.openBranch": [
    "进入分支 {{v0}}",
    "Open branch {{v0}}",
    "Mở nhánh {{v0}}"
  ],
  "production.openBranch2": [
    "进入分支",
    "Open branch",
    "Mở nhánh"
  ],
  "production.noMatchingMaterialsTryAnotherNameOrCode": [
    "没有匹配的物料，请更换名称或编码。",
    "No matching materials. Try another name or code.",
    "Không có vật tư phù hợp. Hãy đổi tên hoặc mã."
  ],
  "production.expandedByGrossRequirementsWithoutDeductingIntermediateStock2": [
    "按毛需求展开，中间半成品库存未抵扣。各路径显示值之和可能略大于汇总值；缺料以领料汇总为准。",
    "Expanded by gross requirements without deducting intermediate stock. Path totals may slightly exceed the summary; use the issue summary for shortages.",
    "Triển khai theo nhu cầu gộp, không trừ tồn kho trung gian. Tổng các đường dẫn có thể lớn hơn tổng hợp một chút; căn cứ thiếu hụt theo tổng hợp cấp nguyên liệu."
  ],
  "production.materialDetails": [
    "物料详情",
    "Material details",
    "Chi tiết vật tư"
  ],
  "production.thisSemiFinishedItemIsNeitherIssuedNor2": [
    "本单生产此半成品，按指定下级配方备料；剩余产出可申请入库。",
    "Produce this semi-finished item using the selected child recipe; remaining output may be received into inventory.",
    "Không cấp hoặc nhập bán thành phẩm này. Chuẩn bị nguyên liệu theo công thức cấp dưới đã chọn."
  ],
  "production.childRecipe2": [
    "下级配方：",
    "Child recipe: ",
    "Công thức cấp dưới: "
  ],
  "production.selectedRecipe": [
    "已选配方",
    "Selected recipe",
    "Công thức đã chọn"
  ],
  "production.disabled3": [
    "（已停用）",
    "(disabled)",
    "(đã tắt)"
  ],
  "production.changeChildRecipe": [
    "更换下级配方",
    "Change child recipe",
    "Đổi công thức cấp dưới"
  ],
  "production.selectChildRecipeRequired": [
    "选择下级配方（必填）",
    "Select child recipe (required)",
    "Chọn công thức cấp dưới (bắt buộc)"
  ],
  "production.searchChildRecipes": [
    "{{v0}}搜索下级配方",
    "{{v0}} search child recipes",
    "{{v0}} tìm công thức cấp dưới"
  ],
  "production.searchRecipeName": [
    "搜索配方名称",
    "Search recipe name",
    "Tìm tên công thức"
  ],
  "production.selectChildRecipe": [
    "选择下级配方 {{v0}} #{{v1}}",
    "Select child recipe {{v0}} #{{v1}}",
    "Chọn công thức cấp dưới {{v0}} #{{v1}}"
  ],
  "production.noRecipesAvailableCreateAChildBomFor": [
    "没有对应配方，请先为此物料创建下级 BOM，或改为领用本物料。",
    "No recipes available. Create a child BOM for this material, or issue this material directly.",
    "Chưa có công thức phù hợp. Tạo BOM cấp dưới cho vật tư này hoặc cấp trực tiếp vật tư."
  ],
  "production.previousChildRecipes": [
    "上一页下级配方",
    "Previous child recipes",
    "Công thức cấp dưới trước"
  ],
  "production.nextChildRecipes": [
    "下一页下级配方",
    "Next child recipes",
    "Công thức cấp dưới tiếp theo"
  ],
  "production.loss": [
    "· 损耗",
    "· Loss ",
    "· Hao hụt "
  ],
  "production.expandRecipe": [
    "展开配方 #{{v0}}",
    "Expand recipe #{{v0}}",
    "Triển khai công thức #{{v0}}"
  ],
  "production.overuse": [
    "超耗",
    "Overuse",
    "Vượt định mức"
  ],
  "production.saving": [
    "节省",
    "Saving",
    "Tiết kiệm"
  ],
  "production.noVariance": [
    "无差异",
    "No variance",
    "Không chênh lệch"
  ],
  "production.usageVarianceAnalysis": [
    "{{v0}}耗料差异分析",
    "{{v0}} usage variance analysis",
    "Phân tích chênh lệch tiêu hao {{v0}}"
  ],
  "production.standardUsageAcceptedOutput": [
    "标准耗料（按合格产量）",
    "Standard usage (accepted output)",
    "Tiêu hao tiêu chuẩn (theo sản lượng đạt)"
  ],
  "production.usageVariance": [
    "耗料差异",
    "Usage variance",
    "Chênh lệch tiêu hao"
  ],
  "production.varianceRate": [
    "差异率",
    "Variance rate",
    "Tỷ lệ chênh lệch"
  ],
  "production.usageVarianceReasonOptional": [
    "耗料差异原因（可选）",
    "Usage variance reason (optional)",
    "Lý do chênh lệch tiêu hao (tùy chọn)"
  ],
  "production.usageVarianceReason": [
    "{{v0}}耗料差异原因",
    "{{v0}} usage variance reason",
    "Lý do chênh lệch tiêu hao {{v0}}"
  ],
  "production.eGSetupReworkMaterialIssues": [
    "例如：调机耗料、返工、材料问题",
    "e.g. setup, rework, material issues",
    "Ví dụ: chỉnh máy, làm lại, lỗi nguyên liệu"
  ],
  "production.usageVarianceReason2": [
    "耗料差异原因",
    "Usage variance reason",
    "Lý do chênh lệch tiêu hao"
  ],
  "production.batches": [
    "批：",
    " batches: ",
    " lô: "
  ],
  "production.pendingApproval": [
    "待批准",
    "Pending approval",
    "Chờ duyệt"
  ],
  "production.completed": [
    "已完成",
    "Completed",
    "Đã hoàn thành"
  ],
  "production.cancelled": [
    "已取消",
    "Cancelled",
    "Đã hủy"
  ],
  "production.productionMaterialReturn": [
    "生产退料",
    "Production material return",
    "Trả nguyên liệu sản xuất"
  ],
  "production.productionMaterialSupplement": [
    "生产补料",
    "Production material supplement",
    "Cấp thêm nguyên liệu sản xuất"
  ],
  "production.productionMaterialIssue": [
    "生产领料",
    "Production material issue",
    "Cấp nguyên liệu sản xuất"
  ],
  "production.requested": [
    "申请：",
    "Requested: ",
    "Yêu cầu: "
  ],
  "production.confirmed": [
    "确认：",
    "Confirmed: ",
    "Xác nhận: "
  ],
  "production.cancelled2": [
    "取消：",
    "Cancelled: ",
    "Hủy: "
  ],
  "production.collapseMaterialDetails": [
    "收起材料明细",
    "Collapse material details",
    "Thu gọn chi tiết nguyên liệu"
  ],
  "production.viewMaterialDetails": [
    "查看材料明细",
    "View material details",
    "Xem chi tiết nguyên liệu"
  ],
  "production.approveAndConfirm": [
    "批准并确认",
    "Approve and confirm ",
    "Duyệt và xác nhận "
  ],
  "production.cancelRequest": [
    "取消申请",
    "Cancel request",
    "Hủy yêu cầu"
  ],
  "production.cancellationReason": [
    "取消原因",
    "Cancellation reason",
    "Lý do hủy"
  ],
  "production.requestCancellationReason": [
    "取消申请原因",
    "Request cancellation reason",
    "Lý do hủy yêu cầu"
  ],
  "production.keepRequest": [
    "保留申请",
    "Keep request",
    "Giữ yêu cầu"
  ],
  "production.confirmCancellation": [
    "确认取消申请",
    "Confirm cancellation",
    "Xác nhận hủy yêu cầu"
  ],
  "production.approveAndTheEntireOrder": [
    "确认批准 {{v0}} 并整单{{v1}}？{{v2}}",
    "Approve {{v0}} and {{v1}} the entire order? {{v2}}",
    "Duyệt {{v0}} và {{v1}} toàn bộ phiếu? {{v2}}"
  ],
  "production.materialsWillBeDeductedFromTheCurrentWarehouse": [
    "材料将从当前仓库扣除，交付生产使用。",
    "Materials will be deducted from the current warehouse for production.",
    "Nguyên liệu sẽ trừ khỏi kho hiện tại để sản xuất."
  ],
  "production.unusedMaterialsWillReturnToTheCurrentWarehouse": [
    "未用材料将退回当前仓库。",
    "Unused materials will return to the current warehouse.",
    "Nguyên liệu chưa dùng sẽ trả về kho hiện tại."
  ],
  "production.confirmed2": [
    "{{v0}} 已{{v1}}。",
    "{{v0}} {{v1}} confirmed.",
    "Đã xác nhận {{v1}} {{v0}}."
  ],
  "production.cancelledStockUnchanged": [
    "{{v0}} 已取消，库存未变动。",
    "{{v0}} cancelled. Stock unchanged.",
    "Đã hủy {{v0}}. Tồn kho không đổi."
  ],
  "production.productionMaterialIssueOrders": [
    "生产领料出库单",
    "Production material issue orders",
    "Phiếu xuất nguyên liệu sản xuất"
  ],
  "production.productionMaterialReturnReceipts": [
    "生产退料入库单",
    "Production material return receipts",
    "Phiếu nhập trả nguyên liệu sản xuất"
  ],
  "production.refreshProductionDocuments": [
    "刷新生产单据",
    "Refresh production documents",
    "Làm mới phiếu sản xuất"
  ],
  "production.verifyIssueOrSupplementRequestsStockIsDeducted": [
    "核对领料或补料申请，批准并确认出库后扣除库存。",
    "Verify issue or supplement requests. Stock is deducted after approval and issue confirmation.",
    "Kiểm tra yêu cầu cấp hoặc cấp thêm. Trừ kho sau khi duyệt và xác nhận xuất."
  ],
  "production.verifyUnusedMaterialsStockIsRestoredAfterApproval": [
    "核对未用材料，批准并确认入库后退回库存。",
    "Verify unused materials. Stock is restored after approval and receipt confirmation.",
    "Kiểm tra nguyên liệu chưa dùng. Hoàn tồn kho sau khi duyệt và xác nhận nhập."
  ],
  "production.productionMaterialTransfersDoNotCountAsPurchases": [
    "生产材料流转不计入采购销售额。",
    "Production material transfers do not count as purchases or sales.",
    "Luân chuyển nguyên liệu sản xuất không tính vào mua bán."
  ],
  "production.searchProductionMaterialDocuments": [
    "搜索生产材料单",
    "Search production material documents",
    "Tìm phiếu nguyên liệu sản xuất"
  ],
  "production.searchDocumentNumberProductionOrderOrProduct": [
    "搜索单号、生产单或成品",
    "Search document number, production order or product",
    "Tìm số phiếu, lệnh sản xuất hoặc thành phẩm"
  ],
  "production.productionMaterialDocumentStatus": [
    "生产材料单状态",
    "Production material document status",
    "Trạng thái phiếu nguyên liệu sản xuất"
  ],
  "production.refreshToCheckTheCurrentStatus": [
    "可刷新后核对当前状态。",
    "Refresh to check the current status.",
    "Làm mới để kiểm tra trạng thái hiện tại."
  ],
  "production.noMatchingProductionMaterialDocuments": [
    "暂无符合条件的生产材料单。",
    "No matching production material documents.",
    "Không có phiếu nguyên liệu sản xuất phù hợp."
  ],
  "production.previousMaterialDocuments": [
    "上一页生产材料单",
    "Previous material documents",
    "Phiếu nguyên liệu trước"
  ],
  "production.ordersPage": [
    "张 · 第",
    " orders · Page ",
    " phiếu · Trang "
  ],
  "production.page": [
    "页",
    " page",
    " trang"
  ],
  "production.nextMaterialDocuments": [
    "下一页生产材料单",
    "Next material documents",
    "Phiếu nguyên liệu tiếp theo"
  ],
  "production.closeDetailsAndRefreshToCheckTheCurrent": [
    "可关闭详情并刷新后核对当前状态。",
    "Close details and refresh to check the current status.",
    "Đóng chi tiết và làm mới để kiểm tra trạng thái hiện tại."
  ],
  "production.voided2": [
    "已作废",
    "Voided",
    "Đã hủy hiệu lực"
  ],
  "production.batch3": [
    "· 第",
    "· Batch ",
    "· Lô "
  ],
  "production.registered": [
    "登记：",
    "Registered: ",
    "Ghi nhận: "
  ],
  "production.received2": [
    "入库：",
    "Received: ",
    "Nhập kho: "
  ],
  "production.productCost": [
    "成品成本",
    "Product cost",
    "Chi phí thành phẩm"
  ],
  "production.collapseReceiptDetails": [
    "收起入库明细",
    "Collapse receipt details",
    "Thu gọn chi tiết nhập"
  ],
  "production.viewReceiptDetails": [
    "查看入库明细",
    "View receipt details",
    "Xem chi tiết nhập"
  ],
  "production.approveAndConfirmReceipt": [
    "批准并确认入库",
    "Approve and confirm receipt",
    "Duyệt và xác nhận nhập kho"
  ],
  "production.acceptedProducts": [
    "合格成品",
    "Accepted products",
    "Thành phẩm đạt"
  ],
  "production.receiptCost": [
    "入库成本",
    "Receipt cost",
    "Chi phí nhập kho"
  ],
  "production.approveAndReceiveTheFullBatchAndListed": [
    "确认批准 {{v0}} 并整批入库？{{v1}} {{v2}}{{v3}}及本单所列废料将增加仓库库存。",
    "Approve {{v0}} and receive the full batch? {{v1}} {{v2}}{{v3}} and listed scrap will increase warehouse stock.",
    "Duyệt {{v0}} và nhập toàn lô? {{v1}} {{v2}}{{v3}} và phế liệu đã liệt kê sẽ tăng tồn kho."
  ],
  "production.received3": [
    "{{v0}} 已入库。",
    "{{v0}} received.",
    "Đã nhập kho {{v0}}."
  ],
  "production.refreshProductionReceipts": [
    "刷新生产入库单",
    "Refresh production receipts",
    "Làm mới phiếu nhập sản xuất"
  ],
  "production.verifyAcceptedProductsAndScrapForEachBatch": [
    "核对成品、半成品及入库废料，批准后才增加库存。半成品入库更正请在生产单中作废入库单；成品更正请作废对应批次。",
    "Verify finished products, semi-finished products and scrap. Stock increases after approval only. Correct semi-finished receipts by voiding the receipt in its production order; correct final output by voiding its batch.",
    "Kiểm tra thành phẩm, bán thành phẩm và phế liệu. Chỉ tăng tồn kho sau duyệt. Để sửa bán thành phẩm, hủy phiếu nhập trong lệnh sản xuất; với thành phẩm, hủy lô tương ứng."
  ],
  "production.searchProductionReceipts": [
    "搜索生产入库单",
    "Search production receipts",
    "Tìm phiếu nhập sản xuất"
  ],
  "production.productionReceiptStatus": [
    "生产入库单状态",
    "Production receipt status",
    "Trạng thái phiếu nhập sản xuất"
  ],
  "production.noMatchingProductionReceipts": [
    "暂无符合条件的生产入库单。",
    "No matching production receipts.",
    "Không có phiếu nhập sản xuất phù hợp."
  ],
  "production.previousProductionReceipts": [
    "上一页生产入库单",
    "Previous production receipts",
    "Phiếu nhập sản xuất trước"
  ],
  "production.nextProductionReceipts": [
    "下一页生产入库单",
    "Next production receipts",
    "Phiếu nhập sản xuất tiếp theo"
  ],
  "production.productionProductReceipt": [
    "生产入库",
    "Production product receipt",
    "Nhập kho sản xuất"
  ],
  "production.switchToTheWarehouseInTheQrCode": [
    "请先切换至二维码对应的仓库后重试。",
    "Switch to the warehouse in the QR code and retry.",
    "Chuyển sang kho trong mã QR rồi thử lại."
  ],
  "production.unableToSwitchToThisOrderSWarehouse": [
    "无法切换到生产单所在仓库，请检查仓库权限后重试。",
    "Unable to switch to this order's warehouse. Check warehouse permissions and retry.",
    "Không thể chuyển sang kho của lệnh. Kiểm tra quyền kho và thử lại."
  ],
  "production.qrCodeAndCurrentOrderNumberDifferThe": [
    "二维码与当前生产单单号不一致，单据可能已删除或数据已恢复，请重新导出。",
    "QR code and current order number differ. The order may have been deleted or data restored. Export again.",
    "Mã QR không khớp số lệnh hiện tại. Lệnh có thể đã xóa hoặc dữ liệu đã khôi phục. Hãy xuất lại."
  ],
  "production.orderDoesNotExistOrIsOutsideYour": [
    "生产单不存在或不属于您可查看的生产小组，请联系管理员。",
    "Order does not exist or is outside your production group access. Contact an administrator.",
    "Lệnh không tồn tại hoặc ngoài tổ sản xuất bạn được xem. Hãy liên hệ quản trị viên."
  ],
  "production.scanTheQrCodeOnTheProductionPdf": [
    "扫描生产单 PDF 上的二维码，或使用扫码枪、粘贴完整链接。扫码只打开登记表，核对后由您提交。",
    "Scan the QR code on the production PDF, use a scanner or paste the full link. Scanning only opens the registration form; verify and submit it yourself.",
    "Quét QR trên PDF sản xuất, dùng máy quét hoặc dán liên kết đầy đủ. Quét chỉ mở biểu mẫu; hãy kiểm tra rồi tự gửi."
  ],
  "production.productionRegistrationLink": [
    "生产登记链接",
    "Production registration link",
    "Liên kết ghi nhận sản xuất"
  ],
  "production.scanOrPasteProductionRegistrationLink": [
    "扫描或粘贴生产登记链接",
    "Scan or paste production registration link",
    "Quét hoặc dán liên kết ghi nhận sản xuất"
  ],
  "production.openRegistration": [
    "打开登记",
    "Open registration",
    "Mở ghi nhận"
  ],
  "production.scanWithCamera": [
    "使用相机扫码",
    "Scan with camera",
    "Quét bằng máy ảnh"
  ],
  "production.scanProductionRegistrationQr": [
    "扫描生产登记二维码",
    "Scan production registration QR",
    "Quét QR ghi nhận sản xuất"
  ],
  "production.pointAtTheQrCodeOnTheProduction": [
    "对准生产单 PDF 上的二维码",
    "Point at the QR code on the production PDF",
    "Hướng vào mã QR trên PDF sản xuất"
  ],
  "production.productionProgressByLevel": [
    "分层生产进度",
    "Production progress by level",
    "Tiến độ sản xuất theo cấp"
  ],
  "production.productionByLevel": [
    "分层生产",
    "Production by level",
    "Sản xuất theo cấp"
  ],
  "production.semiFinishedLevelsRegistered": [
    "个半成品层已登记",
    " semi-finished levels registered",
    " cấp bán thành phẩm đã ghi nhận"
  ],
  "production.registerLowerLevelSemiFinishedOutputFirstFor": [
    "先登记下层半成品，再供上层使用；剩余半成品可申请入库。原材料只记录一次耗用。",
    "Register lower-level semi-finished output first for parent levels. Remaining output can be received into inventory; raw materials are consumed only once.",
    "Ghi nhận bán thành phẩm cấp dưới trước để cấp trên dùng. Bán thành phẩm giữ trong lệnh; nguyên liệu chỉ tính tiêu hao một lần."
  ],
  "production.semiFinishedLevelsStillHaveAvailableQuantitiesConsume": [
    "个半成品层仍有可用数量，使用或入库后才能结束生产。",
    " semi-finished levels still have available quantities; consume or receive them into inventory before ending production.",
    " cấp bán thành phẩm còn lượng khả dụng; phải dùng hết trước khi kết thúc sản xuất."
  ],
  "production.viewProgressAndBatchesByLevel": [
    "查看各层进度与批次",
    "View progress and batches by level",
    "Xem tiến độ và lô từng cấp"
  ],
  "production.levelRegistrationIsUnsavedLeave": [
    "分层登记尚未保存，确定离开？",
    "Level registration is unsaved. Leave?",
    "Ghi nhận theo cấp chưa lưu. Rời đi?"
  ],
  "production.insufficientAvailableFirst": [
    "{{v0}}可用数量不足，请先{{v1}}。",
    "Insufficient available {{v0}}. First {{v1}}.",
    "{{v0}} không đủ khả dụng. Hãy {{v1}} trước."
  ],
  "production.registerLowerLevelSemiFinishedOutput": [
    "登记下层半成品",
    "register lower-level semi-finished output",
    "ghi nhận bán thành phẩm cấp dưới"
  ],
  "production.actualInputForAtLeastOneMaterialMust": [
    "至少一种材料的实际投入需大于零。",
    "Actual input for at least one material must exceed zero.",
    "Ít nhất một nguyên liệu phải có đầu vào thực tế lớn hơn 0."
  ],
  "production.register2": [
    "确认登记 {{v0}} {{v1}} {{v2}}？{{v3}}{{v4}}",
    "Register {{v0}} {{v1}} {{v2}}? {{v3}}{{v4}}",
    "Ghi nhận {{v0}} {{v1}} {{v2}}? {{v3}}{{v4}}"
  ],
  "production.thisSemiFinishedBatchStaysWithinTheOrder": [
    "本批半成品留在本单，供上层使用。",
    "This semi-finished batch stays within the order for parent levels.",
    "Lô bán thành phẩm giữ trong lệnh để cấp trên dùng."
  ],
  "production.thisProductBatchAwaitsWarehouseReceiptApproval": [
    "本批成品待仓库批准后入库。",
    "This product batch awaits warehouse receipt approval.",
    "Lô thành phẩm chờ kho duyệt nhập."
  ],
  "production.alsoEndTheProductionOrder": [
    "同时结束生产单。",
    "Also end the production order.",
    "Đồng thời kết thúc lệnh sản xuất."
  ],
  "production.semiFinishedBatchRegisteredForParentUseWarehouse": [
    "本批半成品已登记，可供上层使用，仓库库存未变动。",
    "Semi-finished batch registered for parent use. Warehouse stock unchanged.",
    "Đã ghi nhận lô bán thành phẩm cho cấp trên. Tồn kho không đổi."
  ],
  "production.productBatchRegisteredAwaitingWarehouseApproval": [
    "本批成品已登记，待仓库批准入库。{{v0}}",
    "Product batch registered, awaiting warehouse approval.{{v0}}",
    "Đã ghi nhận lô thành phẩm, chờ kho duyệt nhập.{{v0}}"
  ],
  "production.register3": [
    "登记{{v0}}",
    "Register {{v0}}",
    "Ghi nhận {{v0}}"
  ],
  "production.semiFinishedProduct": [
    "半成品",
    "Semi-finished product",
    "Bán thành phẩm"
  ],
  "production.levelBatchRecords": [
    "层级批次记录",
    "Level batch records",
    "Hồ sơ lô theo cấp"
  ],
  "production.selectProductionLevel": [
    "选择生产层",
    "Select production level",
    "Chọn cấp sản xuất"
  ],
  "production.backToLevelSelection": [
    "返回层级选择",
    "Back to level selection",
    "Trở về chọn cấp"
  ],
  "production.enterThisBatchSQuantity": [
    "。填写本批数量。",
    ". Enter this batch's quantity.",
    ". Nhập số lượng lô này."
  ],
  "production.acceptedBatchQuantity": [
    "本批合格数量（",
    "Accepted batch quantity (",
    "Số lượng đạt của lô ("
  ],
  "production.acceptedBatchQuantity2": [
    "本批合格数量",
    "Accepted batch quantity",
    "Số lượng đạt của lô"
  ],
  "production.thisRegistrationWillExceedPlannedOutputVerifyActual": [
    "本次登记后将超过计划产量，请按实际产出核对。",
    "This registration will exceed planned output. Verify actual output.",
    "Ghi nhận này sẽ vượt sản lượng dự kiến. Hãy kiểm tra theo sản lượng thực tế."
  ],
  "production.verifyInputsForThisLevel": [
    "核对本层投入",
    "Verify inputs for this level",
    "Kiểm tra đầu vào cấp này"
  ],
  "production.rawMaterialsUseTheIssuedBalanceSemiFinished": [
    "原材料消耗已领余额；半成品消耗对应下层的可用数量，不重复扣下层原料。",
    "Raw materials use the issued balance. Semi-finished inputs use lower-level available quantities without deducting raw materials again.",
    "Nguyên liệu dùng số dư đã cấp. Bán thành phẩm dùng lượng khả dụng cấp dưới, không trừ nguyên liệu cấp dưới lần nữa."
  ],
  "production.semiFinishedInThisOrder": [
    "本单半成品",
    "Semi-finished in this order",
    "Bán thành phẩm trong lệnh"
  ],
  "production.issuedRawMaterials": [
    "已领原材料",
    "Issued raw materials",
    "Nguyên liệu đã cấp"
  ],
  "production.standardInput2": [
    "标准投入",
    "Standard input",
    "Đầu vào tiêu chuẩn"
  ],
  "production.available": [
    "可用",
    "Available",
    "Khả dụng"
  ],
  "production.actualInput": [
    "实际投入（",
    "Actual input (",
    "Đầu vào thực tế ("
  ],
  "production.actualInput2": [
    "{{v0}}实际投入",
    "{{v0}} actual input",
    "Đầu vào thực tế {{v0}}"
  ],
  "production.insufficientAvailableQuantityFirst": [
    "可用数量不足，请先",
    "Insufficient available quantity. First ",
    "Không đủ số lượng khả dụng. Hãy "
  ],
  "production.productionOrderReloadedSelectALevelAndVerify": [
    "已重新读取生产单，请选择层级后核对。",
    "Production order reloaded. Select a level and verify.",
    "Đã đọc lại lệnh sản xuất. Hãy chọn cấp và kiểm tra."
  ],
  "production.registerSemiFinishedBatch": [
    "登记本批半成品",
    "Register semi-finished batch",
    "Ghi nhận lô bán thành phẩm"
  ],
  "production.noRegisteredBatchesAtThisLevel": [
    "本层尚无登记批次。",
    "No registered batches at this level.",
    "Cấp này chưa có lô ghi nhận."
  ],
  "production.valid": [
    "有效",
    "Valid",
    "Hợp lệ"
  ],
  "production.viewBatchInputs": [
    "查看本批投入",
    "View batch inputs",
    "Xem đầu vào của lô"
  ],
  "production.actualInput3": [
    "实际投入",
    "Actual input",
    "Đầu vào thực tế"
  ],
  "production.standard": [
    " · 标准 {{v0}} {{v1}}",
    " · Standard {{v0}} {{v1}}",
    " · Tiêu chuẩn {{v0}} {{v1}}"
  ],
  "production.varianceReason": [
    "差异原因：",
    "Variance reason: ",
    "Lý do chênh lệch: "
  ],
  "production.sourceLevel": [
    "来源层",
    "Source level ",
    "Cấp nguồn "
  ],
  "production.thisProductBatchIsReceivedVoidingAlsoRequires": [
    "本批成品已入库，作废还需要仓库入库权限。",
    "This product batch is received. Voiding also requires warehouse receipt permission.",
    "Lô thành phẩm đã nhập. Hủy cũng cần quyền nhập kho."
  ],
  "production.receivedProductsAndScrapWillReverseAtOriginal": [
    "已入库的成品和废料将按原数量、原成本回退。",
    "Received products and scrap will reverse at original quantities and costs.",
    "Thành phẩm và phế liệu đã nhập sẽ hoàn theo số lượng và chi phí gốc."
  ],
  "production.thePendingReceiptForThisBatchWillAlso": [
    "本批待批准的入库单也会作废。",
    "The pending receipt for this batch will also be voided.",
    "Phiếu chờ nhập của lô cũng sẽ hủy."
  ],
  "production.ifSemiFinishedOutputWasUsedByA": [
    "已被上层使用的半成品须先撤销上层批次。",
    "If semi-finished output was used by a parent, void the parent batch first.",
    "Nếu bán thành phẩm đã được cấp trên dùng, hãy hủy lô cấp trên trước."
  ],
  "production.voidThisBatchAndRestoreOriginalInputs": [
    "确认作废此批次并恢复原投入？{{v0}}",
    "Void this batch and restore original inputs? {{v0}}",
    "Hủy lô và hoàn đầu vào gốc? {{v0}}"
  ],
  "production.batchVoidedOriginalInputQuantitiesAndCostsRestored": [
    "本批已作废，原投入数量和成本已恢复。",
    "Batch voided. Original input quantities and costs restored.",
    "Đã hủy lô, hoàn số lượng và chi phí đầu vào gốc."
  ],
  "production.levelBatchVoidReason": [
    "层级批次作废原因",
    "Level batch void reason",
    "Lý do hủy lô theo cấp"
  ],
  "production.cancelVoid": [
    "取消作废",
    "Cancel void",
    "Hủy thao tác hủy lô"
  ],
  "production.confirmBatchVoid": [
    "确认作废批次",
    "Confirm batch void",
    "Xác nhận hủy lô"
  ],
  "production.previousBatches": [
    "上一页批次",
    "Previous batches",
    "Lô trước"
  ],
  "production.nextBatches": [
    "下一页批次",
    "Next batches",
    "Lô tiếp theo"
  ],
  "production.selectAFinishedOrSemiFinishedProductTo": [
    "选择要登记的成品或半成品。半成品仅供本单对应上层使用。",
    "Select a finished or semi-finished product to register. Semi-finished output is available only to its parent in this order.",
    "Chọn thành phẩm hoặc bán thành phẩm để ghi nhận. Bán thành phẩm chỉ dành cho cấp trên tương ứng trong lệnh."
  ],
  "production.searchProductionLevels": [
    "搜索生产层",
    "Search production levels",
    "Tìm cấp sản xuất"
  ],
  "production.searchProductSemiFinishedItemOrLevelPath": [
    "搜索成品、半成品或层级路径",
    "Search product, semi-finished item or level path",
    "Tìm thành phẩm, bán thành phẩm hoặc đường dẫn cấp"
  ],
  "production.backToParent2": [
    "返回上层",
    "Back to parent",
    "Trở về cấp trên"
  ],
  "production.noMatchingProductionLevels": [
    "没有匹配的生产层。",
    "No matching production levels.",
    "Không có cấp sản xuất phù hợp."
  ],
  "production.path": [
    "{{v0}} · 路径 {{v1}}",
    "{{v0}} · Path {{v1}}",
    "{{v0}} · Đường dẫn {{v1}}"
  ],
  "production.finalProduct": [
    "最终成品",
    "Final product",
    "Thành phẩm cuối"
  ],
  "production.planReached": [
    "已达计划",
    "Plan reached",
    "Đã đạt kế hoạch"
  ],
  "production.registered2": [
    "已登记",
    "Registered",
    "Đã ghi nhận"
  ],
  "production.notRegistered": [
    "未登记",
    "Not registered",
    "Chưa ghi nhận"
  ],
  "production.remainingPlan2": [
    "尚欠计划",
    "Remaining plan",
    "Kế hoạch còn thiếu"
  ],
  "production.suppliedToParent": [
    "已供上层",
    "Supplied to parent",
    "Đã cấp cho cấp trên"
  ],
  "production.availableInOrder": [
    "单内可用",
    "Available in order",
    "Khả dụng trong lệnh"
  ],
  "production.viewCumulativeInputVariance": [
    "查看累计投入差异",
    "View cumulative input variance",
    "Xem chênh lệch đầu vào lũy kế"
  ],
  "production.standardIsCalculatedOnceFromThisLevelS": [
    "标准按本层累计合格数量计算一次；已作废批次不计入。",
    "Standard is calculated once from this level's cumulative accepted quantity. Voided batches are excluded.",
    "Tiêu chuẩn tính một lần theo số lượng đạt lũy kế cấp này; không tính lô đã hủy."
  ],
  "production.cumulativeActual": [
    "累计实际",
    "Cumulative actual",
    "Thực tế lũy kế"
  ],
  "production.cumulativeStandard": [
    "· 累计标准",
    "· Cumulative standard ",
    "· Tiêu chuẩn lũy kế "
  ],
  "production.outsideCalculationRange": [
    "超出计算范围",
    "Outside calculation range",
    "Vượt phạm vi tính toán"
  ],
  "production.variance": [
    "差异",
    "Variance",
    "Chênh lệch"
  ],
  "production.register4": [
    "登记 {{v0}}",
    "Register {{v0}}",
    "Ghi nhận {{v0}}"
  ],
  "production.viewBatches": [
    "查看批次 {{v0}}",
    "View batches {{v0}}",
    "Xem lô {{v0}}"
  ],
  "production.batchRecords": [
    "批次记录",
    "Batch records",
    "Hồ sơ lô"
  ],
  "production.viewChildLevel": [
    "查看下层 {{v0}}",
    "View child level {{v0}}",
    "Xem cấp dưới {{v0}}"
  ],
  "production.viewChildLevel2": [
    "查看下层",
    "View child level",
    "Xem cấp dưới"
  ],
  "production.receiptVoided": [
    "入库已作废",
    "Receipt voided",
    "Đã hủy nhập kho"
  ],
  "production.receiptRegistration": [
    "入库登记",
    "Receipt registration",
    "Ghi nhận nhập kho"
  ],
  "production.verifyScrapOutput": [
    "核对废料产出",
    "Verify scrap output",
    "Kiểm tra phế liệu phát sinh"
  ],
  "production.scrapOutputRecords": [
    "废料产出记录",
    "Scrap output records",
    "Hồ sơ phế liệu"
  ],
  "production.estimatedScrapOutput": [
    "预计废料产出",
    "Estimated scrap output",
    "Phế liệu dự kiến"
  ],
  "production.estimatesUseThisOrderSRulesVerifyActual": [
    "预计数量由本单规则计算，请按实际产出核对。选择入库的废料随本批成品提交仓库批准，批准后才增加库存；直接处置仅记录数量。废料按零成本入库，材料成本全部计入成品。",
    "Estimates use this order's rules. Verify actual output. Scrap selected for receipt is submitted with the product batch and increases stock after warehouse approval. Direct disposal records quantities only. Scrap is received at zero cost; all material costs go to products.",
    "Dự kiến tính theo quy tắc lệnh. Kiểm tra theo thực tế. Phế liệu chọn nhập được gửi cùng lô thành phẩm và chỉ tăng tồn kho khi kho duyệt. Xử lý trực tiếp chỉ ghi số lượng. Phế liệu nhập với chi phí 0; toàn bộ chi phí nguyên liệu tính vào thành phẩm."
  ],
  "production.specifiedMaterial": [
    "指定材料",
    "Specified material",
    "Nguyên liệu chỉ định"
  ],
  "production.of": [
    "{{v0}}{{v1}}的 {{v2}}%",
    "{{v2}}% of {{v0}}{{v1}}",
    "{{v2}}% của {{v0}}{{v1}}"
  ],
  "production.inputIncludingStandardLoss": [
    "含标准损耗投入",
    "Input including standard loss",
    "Đầu vào gồm hao hụt tiêu chuẩn"
  ],
  "production.forBaseOutput": [
    "基准产量对应 {{v0}} {{v1}}",
    "{{v0}} {{v1}} for base output",
    "{{v0}} {{v1}} theo sản lượng cơ sở"
  ],
  "production.plannedEstimate": [
    "计划预计",
    "Planned estimate",
    "Dự kiến kế hoạch"
  ],
  "production.unitChangedTo": [
    "单位已变为",
    "Unit changed to ",
    "Đơn vị đã đổi thành "
  ],
  "production.thisOrderRetains2": [
    "，本单保留",
    "; this order retains ",
    "; lệnh này giữ "
  ],
  "production.scrapMaterialDisabled": [
    "废料物料已停用",
    "Scrap material disabled",
    "Vật tư phế liệu đã tắt"
  ],
  "production.completionEstimate": [
    "完工预计",
    "Completion estimate",
    "Dự kiến hoàn thành"
  ],
  "production.verifyOutputAndUsageFirst": [
    "请先核对产量与耗料",
    "Verify output and usage first",
    "Kiểm tra sản lượng và tiêu hao trước"
  ],
  "production.actualOutput": [
    "实际产出（",
    "Actual output (",
    "Sản lượng thực tế ("
  ],
  "production.actualScrap": [
    "{{v0}}实际废料",
    "{{v0}} actual scrap",
    "Phế liệu thực tế {{v0}}"
  ],
  "production.handlingMethod": [
    "处理方式",
    "Handling method",
    "Cách xử lý"
  ],
  "production.handlingMethod2": [
    "{{v0}}处理方式",
    "{{v0}} handling method",
    "Cách xử lý {{v0}}"
  ],
  "production.receivePendingWarehouseApproval": [
    "入库（待仓库批准）",
    "Receive (pending warehouse approval)",
    "Nhập kho (chờ kho duyệt)"
  ],
  "production.directDisposal": [
    "直接处置",
    "Direct disposal",
    "Xử lý trực tiếp"
  ],
  "production.useEstimate": [
    "{{v0}}采用预计数量",
    "{{v0}} use estimate",
    "{{v0}} dùng dự kiến"
  ],
  "production.useEstimate2": [
    "采用预计数量",
    "Use estimate",
    "Dùng dự kiến"
  ],
  "production.actualOutput2": [
    "实际产出 ·",
    "Actual output · ",
    "Sản lượng thực tế · "
  ],
  "production.disposal": [
    "{{v0}}／处置",
    "{{v0}} / disposal",
    "{{v0}} / xử lý"
  ],
  "production.directDisposal2": [
    "· 直接处置",
    "· Direct disposal ",
    "· Xử lý trực tiếp "
  ],
  "production.vsCompletionEstimate": [
    "较完工预计",
    "vs. completion estimate ",
    "so với dự kiến hoàn thành"
  ],
  "production.chart.line": [
    "折线图",
    "Line chart",
    "Biểu đồ đường"
  ],
  "production.chart.bar": [
    "柱状图",
    "Bar chart",
    "Biểu đồ cột"
  ],
  "production.chart.pie": [
    "饼图",
    "Pie chart",
    "Biểu đồ tròn"
  ],
  "production.chart.table": [
    "明细表",
    "Detail table",
    "Bảng chi tiết"
  ],
  "production.metric.sum": [
    "求和",
    "Sum",
    "Tổng"
  ],
  "production.metric.avg": [
    "平均值",
    "Average",
    "Trung bình"
  ],
  "production.metric.min": [
    "最小值",
    "Minimum",
    "Nhỏ nhất"
  ],
  "production.metric.max": [
    "最大值",
    "Maximum",
    "Lớn nhất"
  ],
  "production.metric.count": [
    "记录数",
    "Record count",
    "Số bản ghi"
  ],
  "production.type.string": [
    "字符串",
    "String",
    "Chuỗi"
  ],
  "production.type.uniqueKey": [
    "唯一 KEY",
    "Unique KEY",
    "KEY duy nhất"
  ],
  "production.type.number": [
    "数字",
    "Number",
    "Số"
  ],
  "production.type.date": [
    "日期",
    "Date",
    "Ngày"
  ],
  "production.type.datetime": [
    "日期时间",
    "Date and time",
    "Ngày giờ"
  ],
  "production.type.boolean": [
    "布尔",
    "Boolean",
    "Boolean"
  ],
  "production.type.single": [
    "单选",
    "Single choice",
    "Chọn một"
  ],
  "production.type.multi": [
    "多选",
    "Multiple choice",
    "Chọn nhiều"
  ],
  "production.type.measurements": [
    "测量值列表",
    "Measurement list",
    "Danh sách phép đo"
  ],
  "production.type.object": [
    "对象",
    "Object",
    "Đối tượng"
  ],
  "production.check.range": [
    "测量公差",
    "Measurement tolerance",
    "Dung sai phép đo"
  ],
  "production.check.sum": [
    "缺陷合计",
    "Defect total",
    "Tổng lỗi"
  ],
  "production.check.acceptance": [
    "允收／拒收",
    "Acceptance / rejection",
    "Chấp nhận / từ chối"
  ],
  "production.check.decision": [
    "最终判定一致性",
    "Final decision consistency",
    "Nhất quán kết luận cuối"
  ],
  "production.status.draft": [
    "待生产",
    "Awaiting production",
    "Chờ sản xuất"
  ],
  "production.status.awaitingMaterials": [
    "待领料",
    "Awaiting materials",
    "Chờ cấp nguyên liệu"
  ],
  "production.status.inProgress": [
    "生产中",
    "In production",
    "Đang sản xuất"
  ],
  "production.status.completed": [
    "已完工",
    "Completed",
    "Đã hoàn thành"
  ],
  "production.status.void": [
    "已作废",
    "Voided",
    "Đã hủy hiệu lực"
  ],
  "production.loss.internal": [
    "内扣法",
    "Input-based loss",
    "Hao hụt theo đầu vào"
  ],
  "production.loss.external": [
    "外包法",
    "Net-usage-based loss",
    "Hao hụt theo lượng ròng"
  ],
  "production.loss.internalFormula": [
    "净用量 ÷（1－损耗率）",
    "Net usage ÷ (1 − loss rate)",
    "Lượng ròng ÷ (1 − tỷ lệ hao hụt)"
  ],
  "production.loss.externalFormula": [
    "净用量 ×（1＋损耗率）",
    "Net usage × (1 + loss rate)",
    "Lượng ròng × (1 + tỷ lệ hao hụt)"
  ],
  "production.outputLanguage": [
    "导出语言",
    "Export language",
    "Ngôn ngữ xuất"
  ],
  "production.export.warehouse": [
    "仓库",
    "Warehouse",
    "Kho"
  ],
  "production.export.productCode": [
    "成品编码",
    "Product code",
    "Mã thành phẩm"
  ],
  "production.export.productUnit": [
    "成品单位",
    "Product unit",
    "Đơn vị thành phẩm"
  ],
  "production.export.stockReadTime": [
    "库存读取时间",
    "Stock read time",
    "Thời gian đọc tồn kho"
  ],
  "production.export.calculatedByLevelSeeStructureDetails": [
    "逐层计算，见结构明细",
    "Calculated by level; see structure details",
    "Tính theo cấp; xem chi tiết cấu trúc"
  ],
  "production.export.editVersion": [
    "编辑版本",
    "Edit version",
    "Phiên bản chỉnh sửa"
  ],
  "production.export.materialName": [
    "材料名称",
    "Material name",
    "Tên nguyên liệu"
  ],
  "production.export.code": [
    "编码",
    "Code",
    "Mã"
  ],
  "production.export.specification": [
    "规格型号",
    "Specification",
    "Quy cách"
  ],
  "production.export.approximately": [
    "{{v0}}（约 {{v1}}）",
    "{{v0}} (approximately {{v1}})",
    "{{v0}} (khoảng {{v1}})"
  ],
  "production.export.sourcePaths": [
    "来源路径：{{v0}}",
    "Source paths: {{v0}}",
    "Đường dẫn nguồn: {{v0}}"
  ],
  "production.export.estimatedScrapName": [
    "预计废料名称",
    "Estimated scrap name",
    "Tên phế liệu dự kiến"
  ],
  "production.export.baseQuantityOrRatio": [
    "基准数量或比例",
    "Base quantity or ratio",
    "Số lượng cơ sở hoặc tỷ lệ"
  ],
  "production.export.sourceMaterialCode": [
    "来源材料编码",
    "Source material code",
    "Mã nguyên liệu nguồn"
  ],
  "production.export.estimatedOutput": [
    "预计产出",
    "Estimated output",
    "Sản lượng dự kiến"
  ],
  "production.export.expandedByGrossRequirementsWithoutDeductingIntermediateStock": [
    "按毛需求展开；中间半成品库存未抵扣；节点显示值向上保留6位，最终领料汇总按未舍入值计算。库存未预留或扣减。",
    "Expanded by gross requirements without deducting intermediate stock. Node values round up to 6 decimal places; issue totals use unrounded values. Stock is not reserved or deducted.",
    "Triển khai theo nhu cầu gộp, không trừ tồn kho trung gian. Giá trị nút làm tròn lên 6 chữ số, tổng cấp dùng giá trị chưa làm tròn. Không giữ chỗ hoặc trừ kho."
  ],
  "production.export.singleLevelBomCalculationStandardInputScaledBy": [
    "按单层BOM测算；{{v0}}标准投入＝{{v1}}，再按生产数量÷基准产量折算，需求最终向上保留 4 位小数。按投入比例的废料基于含损耗投入计算，不再加到材料需求上。库存为读取时的账面数量，未预留或扣减。",
    "Single-level BOM calculation; {{v0}} standard input = {{v1}}, scaled by production quantity ÷ base output and rounded up to 4 decimal places. Input-ratio scrap uses loss-inclusive input and is not added to material demand. Stock is the book quantity at read time, neither reserved nor deducted.",
    "Tính theo BOM một cấp; {{v0}} đầu vào tiêu chuẩn = {{v1}}, nhân theo số lượng sản xuất ÷ sản lượng cơ sở, làm tròn lên 4 chữ số. Phế liệu theo tỷ lệ đầu vào dùng lượng gồm hao hụt, không cộng thêm vào nhu cầu. Tồn kho là số sổ sách lúc đọc, không giữ chỗ hoặc trừ."
  ],
  "production.export.rootBom": [
    "根BOM",
    "Root BOM",
    "BOM gốc"
  ],
  "production.export.path": [
    "路径 {{v0}}",
    "Path {{v0}}",
    "Đường dẫn {{v0}}"
  ],
  "production.export.level": [
    "层级",
    "Level",
    "Cấp"
  ],
  "production.export.sourceBom": [
    "来源BOM",
    "Source BOM",
    "BOM nguồn"
  ],
  "production.export.baseUnit": [
    "基准单位",
    "Base unit",
    "Đơn vị cơ sở"
  ],
  "production.export.lossRate": [
    "损耗率（%）",
    "Loss rate (%)",
    "Tỷ lệ hao hụt (%)"
  ],
  "production.export.lossMethod": [
    "损耗算法",
    "Loss method",
    "Cách tính hao hụt"
  ],
  "production.export.nodeRequirement": [
    "节点需求",
    "Node requirement",
    "Nhu cầu nút"
  ],
  "production.export.childBomId": [
    "下级BOM ID",
    "Child BOM ID",
    "ID BOM cấp dưới"
  ],
  "production.export.excelParsingTimedOutReduceFileContentAnd": [
    "Excel 解析超时，请减少文件内容后重试。",
    "Excel parsing timed out. Reduce file content and retry.",
    "Phân tích Excel hết thời gian. Hãy giảm nội dung tệp rồi thử lại."
  ],
  "production.export.unableToStartExcelParsingRefreshThePage": [
    "无法启动 Excel 解析，请刷新页面后重试。",
    "Unable to start Excel parsing. Refresh the page and retry.",
    "Không thể bắt đầu phân tích Excel. Tải lại trang rồi thử lại."
  ],
  "production.export.onlineTemplateXlsx": [
    "在线模板.xlsx",
    "Online-template.xlsx",
    "Mau-truc-tuyen.xlsx"
  ],
  "production.export.unsupportedTemplateEditingOperation": [
    "不支持的模板编辑操作。",
    "Unsupported template editing operation.",
    "Thao tác sửa mẫu không được hỗ trợ."
  ],
  "production.export.selectAnXlsxFile": [
    "请选择 .xlsx 文件。",
    "Select an .xlsx file.",
    "Vui lòng chọn tệp .xlsx."
  ],
  "production.export.selectAnXlsxFileNoLargerThan10": [
    "请选择不超过 10 MB 的 .xlsx 文件。",
    "Select an .xlsx file no larger than 10 MB.",
    "Chọn tệp .xlsx không quá 10 MB."
  ],
  "production.export.onlineAcceptanceXlsx": [
    "在线填写验收单.xlsx",
    "Online-acceptance.xlsx",
    "Nghiem-thu-truc-tuyen.xlsx"
  ],
  "production.export.parsedResultsExceed5MbReduceContentOr": [
    "解析结果超过 5 MB，请减少填写内容或模板字段范围。",
    "Parsed results exceed 5 MB. Reduce content or template field ranges.",
    "Kết quả phân tích vượt 5 MB. Giảm nội dung hoặc phạm vi trường mẫu."
  ],
  "production.export.unableToParseExcelFile": [
    "无法解析 Excel 文件。",
    "Unable to parse Excel file.",
    "Không thể phân tích tệp Excel."
  ],
  "production.series.statistic": [
    "统计值",
    "Statistic",
    "Giá trị thống kê"
  ],
  "production.series.empty": [
    "（空）",
    "(empty)",
    "(trống)"
  ],
  "production.syncOperationPrices": [
    "同步最新单价",
    "Sync Latest Prices",
    "Đồng bộ đơn giá mới nhất"
  ],
  "production.syncOperationPricesWarningTitle": [
    "注意：同步工序单价风险",
    "Caution: Risk of Syncing Operation Prices",
    "Chú ý: Rủi ro khi đồng bộ đơn giá công đoạn"
  ],
  "production.syncOperationPricesWarning": [
    "此操作将按本生产单原绑定单价表的最新单价、币种和工序倍率，更新本生产单全部工序的工价快照。若本生产单已有工序报工记录，这些历史报工也将按新单价重新核算计件工资，可能影响历史工资统计结果。",
    "This will update the operation price snapshots in this production order to match the latest prices, currencies and multipliers in the originally bound price tables. If reports already exist, historical reports will also be recalculated with the new prices, which may affect historical wage statistics.",
    "Thao tác này sẽ cập nhật ảnh chụp nhanh đơn giá, loại tiền và hệ số công đoạn trong lệnh theo bảng đơn giá đã gắn ban đầu. Nếu đã có ghi nhận, sản lượng cũ cũng sẽ được tính lại theo đơn giá mới, có thể ảnh hưởng đến thống kê lương lịch sử."
  ],
  "production.syncOperationPricesHint": [
    "如需继续，请确认本单原绑定单价表中的单价、币种及工序倍率设置准确无误。",
    "Please confirm that the prices, currencies and multipliers in the originally bound price tables are accurate before proceeding.",
    "Vui lòng xác nhận đơn giá, loại tiền và hệ số trong bảng giá đã gắn ban đầu là chính xác trước khi tiếp tục."
  ],
  "production.confirmSyncPrices": [
    "确认同步单价",
    "Confirm Sync Prices",
    "Xác nhận đồng bộ đơn giá"
  ],
  "production.syncOperationPricesSuccess": [
    "已成功同步最新工序单价",
    "Operation unit prices synced successfully",
    "Đã đồng bộ đơn giá công đoạn mới nhất thành công"
  ],
  "production.series.unboundMaterial": [
    "未绑定物料",
    "Unbound material",
    "Vật tư chưa liên kết"
  ],
  "production.finishPipeline.title": [
    "完结生产流水线",
    "Production Finish Pipeline",
    "Quy trình kết thúc sản xuất"
  ],
  "production.finishPipeline.stepReview": [
    "1. 用料复核",
    "1. Usage Review",
    "1. Kiểm tra tiêu hao"
  ],
  "production.finishPipeline.stepDocuments": [
    "2. 单据与在制",
    "2. Documents & WIP",
    "2. Chứng từ & dở dang"
  ],
  "production.finishPipeline.stepBalances": [
    "3. 结余处理",
    "3. Balance Settlement",
    "3. Xử lý số dư"
  ],
  "production.finishPipeline.stepConfirm": [
    "4. 完结确认",
    "4. Final Preview",
    "4. Xác nhận kết thúc"
  ],
  "production.finishPipeline.nextDocuments": [
    "下一步：单据与在制",
    "Next: Documents & WIP",
    "Tiếp theo: Chứng từ & dở dang"
  ],
  "production.finishPipeline.saveReview": [
    "保存复核",
    "Save Review",
    "Lưu kiểm tra"
  ],
  "production.finishPipeline.saveReviewAndNext": [
    "保存复核并下一步",
    "Save & Next",
    "Lưu & Tiếp theo"
  ],
  "production.finishPipeline.resetReview": [
    "还原当前值",
    "Reset Values",
    "Khôi phục giá trị"
  ],
  "production.finishPipeline.reviewTitle": [
    "用料复核单",
    "Material & Semi-finished Review Sheet",
    "Phiếu kiểm tra tiêu hao vật tư & bán thành phẩm"
  ],
  "production.finishPipeline.reviewHint": [
    "汇总当前已登记批次的实际材料与半成品消耗。核对或修改后保存，后续单据、可退结余与成本将自动按复核后的数据计算。",
    "Lists current recorded material and semi-finished consumption from active batches. Save any adjustments before continuing so documents, balances, and rounding use the reviewed quantities.",
    "Tổng hợp lượng tiêu hao nguyên liệu và bán thành phẩm đã ghi nhận. Lưu điều chỉnh trước khi tiếp tục để chứng từ, số dư và làm tròn tính theo dữ liệu đã kiểm tra."
  ],
  "production.finishPipeline.reviewStageHint": [
    "调增半成品耗用可使用本单后补登记且已结算的可用量。保存后，系统将重新计算后续单据、可退结余与成本。",
    "You can increase consumption using available semi-finished output recorded later and settled on this order. Saving recalculates related documents, returnable balances and costs.",
    "Khi tăng lượng tiêu hao, có thể dùng bán thành phẩm còn dư đã ghi nhận bổ sung và quyết toán trong cùng lệnh sản xuất. Khi lưu, hệ thống sẽ tính lại các chứng từ liên quan, lượng có thể trả và chi phí."
  ],
  "production.finishPipeline.reviewEmpty": [
    "当前暂无已登记的生产批次耗用记录，可直接进入下一步处理单据。",
    "No active batch consumption recorded yet. Proceed directly to documents and WIP.",
    "Chưa có bản ghi tiêu hao lô nào. Có thể chuyển thẳng sang bước tiếp theo."
  ],
  "production.finishPipeline.reviewPendingHint": [
    "当前仍有 {{count}} 条待结算或待验收登记尚未计入复核单；可在下一步核销后返回本步核对最新消耗。",
    "{{count}} pending or uninspected registration(s) are not yet reflected below; resolve them in the next step and return here if needed.",
    "Vẫn còn {{count}} bản ghi chờ quyết toán hoặc nghiệm thu chưa tính vào phiếu kiểm tra; xử lý ở bước sau rồi quay lại nếu cần."
  ],
  "production.finishPipeline.reviewSaved": [
    "复核单已保存，后续单据与结余已按复核数据更新。",
    "Usage review saved; balances and costs have been recalculated.",
    "Đã lưu phiếu kiểm tra; số dư và giá vốn đã được tính lại."
  ],
  "production.finishPipeline.reviewUnsavedHint": [
    "复核单有未保存修改，请先保存复核或还原后再跳转后续步骤。",
    "Unsaved changes in the review sheet. Save or reset before moving to later steps.",
    "Phiếu kiểm tra có thay đổi chưa lưu. Hãy lưu hoặc khôi phục trước khi chuyển bước."
  ],
  "production.finishPipeline.reviewRawBadge": [
    "原材料",
    "Material",
    "Nguyên liệu"
  ],
  "production.finishPipeline.reviewSemiBadge": [
    "半成品",
    "Semi-finished",
    "Bán thành phẩm"
  ],
  "production.finishPipeline.reviewStageRoot": [
    "成品层",
    "Finished Stage",
    "Công đoạn thành phẩm"
  ],
  "production.finishPipeline.reviewStageSub": [
    "半成品层",
    "Sub-stage",
    "Công đoạn bán thành phẩm"
  ],
  "production.finishPipeline.reviewStageOutput": [
    "本层已产出 {{quantity}} {{unit}}",
    "Stage output {{quantity}} {{unit}}",
    "Sản lượng tầng này {{quantity}} {{unit}}"
  ],
  "production.finishPipeline.reviewRecordedLabel": [
    "当前已登记",
    "Recorded",
    "Đã ghi nhận"
  ],
  "production.finishPipeline.reviewStandardLabel": [
    "按产出标准",
    "Standard",
    "Định mức"
  ],
  "production.finishPipeline.reviewPoolHeadroom": [
    "剩余可调余量",
    "Available headroom",
    "Dư địa còn lại"
  ],
  "production.finishPipeline.reviewPostRuns": [
    "已结算 {{runs}} 次",
    "Settled runs: {{runs}}",
    "Đã quyết toán {{runs}} lần"
  ],
  "production.finishPipeline.materialRuns": [
    "用料次数",
    "Runs for materials",
    "Số lần tính vật tư"
  ],
  "production.finishPipeline.materialRunsLabel": [
    "{{name}} 用料次数",
    "{{name}} runs for materials",
    "Số lần tính vật tư cho {{name}}"
  ],
  "production.finishPipeline.reviewPostHint": [
    "修改用料次数会重算本工序全部材料，也可逐项调整实际用量。支持小数和分数，报工次数和计件工资保持不变。",
    "Changing the run count recalculates all materials for this operation. You can also edit each quantity using decimals or fractions. Reported runs and piecework pay stay unchanged.",
    "Đổi số lần tính vật tư sẽ tính lại toàn bộ vật tư của công đoạn này. Có thể chỉnh lượng dùng thực tế của từng vật tư bằng số thập phân hoặc phân số. Số lần báo công và lương sản phẩm không thay đổi."
  ],
  "production.finishPipeline.reviewInputLabel": [
    "{{name}} 复核耗料数量",
    "{{name}} reviewed consumption",
    "Tiêu hao kiểm tra {{name}}"
  ],
  "production.finishPipeline.reviewReasonLabel": [
    "{{name}} 复核差异说明",
    "{{name}} review variance note",
    "Ghi chú chênh lệch {{name}}"
  ],
  "production.finishPipeline.reviewReasonPlaceholder": [
    "可选：填写复核调整原因",
    "Optional: reason for review adjustment",
    "Tùy chọn: lý do điều chỉnh"
  ],
  "production.finishPipeline.reviewDelta": [
    "较原登记 {{delta}} {{unit}}",
    "{{delta}} {{unit}} vs recorded",
    "{{delta}} {{unit}} so với đã ghi"
  ],
  "production.finishPipeline.reviewExceededPool": [
    "当前可用余量不足（合计可调上限 {{max}} {{unit}}）",
    "Exceeds available balance (combined max {{max}} {{unit}})",
    "Vượt quá số dư khả dụng (giới hạn {{max}} {{unit}})"
  ],
  "production.finishPipeline.reviewSemiRequired": [
    "为本层必耗半成品，不能复核为 0",
    "Required semi-finished input cannot be reviewed to 0",
    "Bán thành phẩm bắt buộc không thể về 0"
  ],
  "production.finishPipeline.reviewPostProcessingList": [
    "后处理工序用料",
    "Post-processing materials by operation",
    "Vật tư theo công đoạn hậu xử lý"
  ],
  "production.finishPipeline.nextBalances": [
    "下一步：处理结余",
    "Next: Handle balances",
    "Tiếp theo: Xử lý số dư"
  ],
  "production.finishPipeline.nextConfirm": [
    "下一步：完结预览",
    "Next: Final preview",
    "Tiếp theo: Xem trước kết thúc"
  ],
  "production.finishPipeline.prevStep": [
    "上一步",
    "Previous",
    "Quay lại"
  ],
  "production.finishPipeline.confirmFinish": [
    "确认完结生产单",
    "Confirm Finish Order",
    "Xác nhận kết thúc lệnh"
  ],
  "production.finishPipeline.step1Ready": [
    "单据与在制已全部核对就绪，可以继续处理结余。",
    "All documents and work in progress are cleared. Proceed to balances.",
    "Mọi chứng từ và dở dang đã sẵn sàng. Tiếp tục xử lý số dư."
  ],
  "production.finishPipeline.step1AutoSettleHint": [
    "以下待结算登记的物料与前序均已满足，可在此立即核对结算，也可在最终完结时自动结算。",
    "These pending registrations already meet material and predecessor requirements. Settle them now or let finishing settle them automatically.",
    "Các bản ghi chờ quyết toán sau đã đủ điều kiện vật tư và công đoạn trước. Có thể quyết toán ngay hoặc tự động quyết toán khi kết thúc."
  ],
  "production.finishPipeline.noOutputBlocker": [
    "尚未登记任何有效成品产出，请先登记成品批次后再结束生产。",
    "No valid finished output has been recorded yet. Register at least one finished batch first.",
    "Chưa có sản lượng thành phẩm hợp lệ. Hãy ghi nhận ít nhất một lô thành phẩm trước."
  ],
  "production.finishPipeline.goToRegister": [
    "前往登记",
    "Go to registration",
    "Đi tới ghi nhận"
  ],
  "production.finishPipeline.pendingMaterialDocsTitle": [
    "待处理的领退料单",
    "Pending material documents",
    "Chứng từ vật tư đang chờ"
  ],
  "production.finishPipeline.pendingMaterialDocsHint": [
    "请先批准发料、关闭剩余待发或取消待处理材料单，锁定本单已领余额后再处理结余。",
    "Confirm issues, close remaining requests, or cancel pending material documents to lock the order balance before handling leftovers.",
    "Vui lòng duyệt cấp, đóng phần chờ cấp hoặc hủy chứng từ vật tư đang chờ để chốt số dư trước khi xử lý dư thừa."
  ],
  "production.finishPipeline.pendingStageReceiptsTitle": [
    "待审批半成品入库单",
    "Pending semi-finished receipts",
    "Phiếu nhập bán thành phẩm chờ duyệt"
  ],
  "production.finishPipeline.pendingStageReceiptsHint": [
    "仍有半成品待入库，请先由仓库批准入库或取消申请后才能结束生产。",
    "Semi-finished receipts remain pending. Approve or cancel them before ending production.",
    "Còn phiếu nhập bán thành phẩm chờ duyệt. Cần phê duyệt hoặc hủy yêu cầu trước khi kết thúc."
  ],
  "production.finishPipeline.operationWipTitle": [
    "工序在制与后处理核对",
    "Operations & post-processing check",
    "Kiểm tra công đoạn & hậu xử lý"
  ],
  "production.finishPipeline.operationWipLine": [
    "{{layer}} · {{name}} 尚有在制 {{wip}} {{unit}}（已报工 {{completed}} / 最终产出 {{output}}）",
    "{{layer}} · {{name}} has {{wip}} {{unit}} in progress (reported {{completed}} / final output {{output}})",
    "{{layer}} · {{name}} còn dở dang {{wip}} {{unit}} (đã báo {{completed}} / đầu ra cuối {{output}})"
  ],
  "production.finishPipeline.operationWipHint": [
    "仍有工序在制数量，请先完成流转或前往修正报工后再结束生产。",
    "Work remains in progress in these operations. Complete the flow or adjust reports before finishing.",
    "Vẫn còn sản phẩm dở dang tại các công đoạn này. Hoàn tất luân chuyển hoặc điều chỉnh trước khi kết thúc."
  ],
  "production.finishPipeline.goToSupplement": [
    "前往申请补料",
    "Request supplement",
    "Đi tới yêu cầu bổ sung"
  ],
  "production.finishPipeline.semiFinishedSectionTitle": [
    "半成品结余处理",
    "Semi-finished balances",
    "Xử lý số dư bán thành phẩm"
  ],
  "production.finishPipeline.semiFinishedSectionHint": [
    "分层生产单的剩余半成品必须消耗于上层或办理入库并确认后，才能完结生产单。",
    "Remaining semi-finished output must be consumed by a parent level or received into warehouse stock before finishing.",
    "Bán thành phẩm còn lại phải được cấp trên sử dụng hoặc nhập kho và duyệt trước khi kết thúc lệnh."
  ],
  "production.finishPipeline.semiFinishedLabel": [
    "可入库余量：{{quantity}} {{unit}}（累计 {{completed}} / 已供上层 {{consumed}}）",
    "Available: {{quantity}} {{unit}} (completed {{completed}} / supplied {{consumed}})",
    "Khả dụng: {{quantity}} {{unit}} (hoàn thành {{completed}} / đã cấp trên {{consumed}})"
  ],
  "production.finishPipeline.semiFinishedRequestAndConfirm": [
    "申请并确认入库",
    "Request & confirm receipt",
    "Yêu cầu & xác nhận nhập kho"
  ],
  "production.finishPipeline.semiFinishedConsumeHint": [
    "如需继续用于上层成品生产，可关闭本弹窗前往登记上层批次。",
    "To consume remaining semi-finished output in a parent batch instead, close this dialog and register parent output.",
    "Nếu muốn dùng cho cấp trên, đóng hộp thoại này và ghi nhận lô cấp trên."
  ],
  "production.finishPipeline.roundingShortageTitle": [
    "材料完结取整余额不足",
    "Material balance insufficient for final rounding",
    "Số dư vật tư không đủ để làm tròn cuối lệnh"
  ],
  "production.finishPipeline.roundingShortageItem": [
    "{{name}} 完结取整需补足 {{rounding}} {{unit}}，当前可用余额仅 {{available}} {{unit}}，还缺 {{shortage}} {{unit}}。",
    "{{name}} needs {{rounding}} {{unit}} for final rounding, but only {{available}} {{unit}} is available ({{shortage}} {{unit}} short).",
    "{{name}} cần {{rounding}} {{unit}} để làm tròn cuối lệnh nhưng chỉ còn {{available}} {{unit}} (thiếu {{shortage}} {{unit}})."
  ],
  "production.finishPipeline.materialReturnSectionTitle": [
    "原材料结余退料",
    "Remaining raw material returns",
    "Trả lại nguyên liệu còn dư"
  ],
  "production.finishPipeline.materialReturnSectionHint": [
    "系统已自动扣除完结取整差额，计算各物料实际可退回结余。可核对退料数量并随完结单据提交仓库。",
    "Final rounding adjustments are deducted automatically to calculate returnable balances. Review quantities to create a material return when finishing.",
    "Hệ thống đã tự trừ phần chênh lệch làm tròn cuối lệnh để tính số dư có thể trả. Kiểm tra số lượng để tạo phiếu trả khi kết thúc."
  ],
  "production.finishPipeline.submitReturnToggle": [
    "完结时同时生成剩余材料退料申请单",
    "Create material return request on finish",
    "Tạo phiếu yêu cầu trả nguyên liệu khi kết thúc"
  ],
  "production.finishPipeline.confirmReturnToggle": [
    "同时确认退料入库（直接恢复仓库库存）",
    "Also confirm return receipt into stock immediately",
    "Đồng thời xác nhận nhập kho trả hàng (khôi phục tồn kho ngay)"
  ],
  "production.finishPipeline.fillAllReturnable": [
    "全部填入可退余量",
    "Fill all returnable",
    "Điền toàn bộ số dư trả"
  ],
  "production.finishPipeline.clearAllReturnable": [
    "全部清零",
    "Clear all",
    "Đặt về 0"
  ],
  "production.finishPipeline.currentBalanceCol": [
    "当前余额",
    "Current balance",
    "Số dư hiện tại"
  ],
  "production.finishPipeline.roundingDeductionCol": [
    "取整扣减",
    "Rounding deduction",
    "Trừ làm tròn"
  ],
  "production.finishPipeline.returnableCol": [
    "可退余量",
    "Returnable",
    "Có thể trả"
  ],
  "production.finishPipeline.returnQuantityCol": [
    "本次退料",
    "Return quantity",
    "Số lượng trả"
  ],
  "production.finishPipeline.returnQuantityLabel": [
    "{{name}} 完结退料数量",
    "{{name}} finish return quantity",
    "Số lượng trả khi kết thúc của {{name}}"
  ],
  "production.finishPipeline.returnExceeded": [
    "退料数量不能超过可退余量 {{max}} {{unit}}。",
    "Return quantity cannot exceed {{max}} {{unit}}.",
    "Số lượng trả không được vượt quá {{max}} {{unit}}."
  ],
  "production.finishPipeline.returnNoteLabel": [
    "退料申请备注",
    "Return request note",
    "Ghi chú phiếu trả nguyên liệu"
  ],
  "production.finishPipeline.noBalances": [
    "当前生产单没有半成品结余，也没有可退回的原材料结余。",
    "There are no remaining semi-finished or returnable material balances on this order.",
    "Lệnh sản xuất này không còn số dư bán thành phẩm hay nguyên liệu có thể trả."
  ],
  "production.finishPipeline.settlementSummaryTitle": [
    "完结结算汇总",
    "Final Settlement Summary",
    "Tổng hợp quyết toán kết thúc"
  ],
  "production.finishPipeline.outputSummaryLabel": [
    "累计登记产量",
    "Recorded good output",
    "Sản lượng đã ghi nhận"
  ],
  "production.finishPipeline.outputRoundingLabel": [
    "成品取整差额",
    "Output rounding adjustment",
    "Chênh lệch làm tròn thành phẩm"
  ],
  "production.finishPipeline.settledOutputLabel": [
    "完结结算产量",
    "Settled final output",
    "Sản lượng quyết toán cuối"
  ],
  "production.finishPipeline.materialRoundingSummaryTitle": [
    "原材料完结取整明细",
    "Material rounding adjustments",
    "Chi tiết làm tròn nguyên liệu"
  ],
  "production.finishPipeline.scrapRoundingSummaryTitle": [
    "废料完结取整明细",
    "Scrap rounding adjustments",
    "Chi tiết làm tròn phế liệu"
  ],
  "production.finishPipeline.returnPreviewTitle": [
    "本次结余退料预览",
    "Planned material return",
    "Xem trước phiếu trả nguyên liệu"
  ],
  "production.finishPipeline.returnPreviewConfirmed": [
    "确认完结后将同步生成退料单并立即确认入库，恢复对应仓库库存。",
    "Finishing will create and immediately confirm the material return, restoring warehouse stock.",
    "Khi kết thúc sẽ tạo và xác nhận nhập kho phiếu trả nguyên liệu ngay, khôi phục tồn kho."
  ],
  "production.finishPipeline.returnPreviewPending": [
    "确认完结后生产单将变为已完工，同时生成待仓库审核的退料申请单（不阻断生产单完结）。",
    "Finishing will complete this order and submit the material return request for warehouse confirmation.",
    "Khi kết thúc, lệnh sẽ hoàn tất và gửi phiếu yêu cầu trả nguyên liệu cho kho duyệt."
  ],
  "production.finishPipeline.returnPreviewSkipped": [
    "本次暂不提交退料申请，剩余已领材料保留在本单，完结后仍可在「物料」页签手动申请退料。",
    "No return request will be created now. Unused materials remain on this order and can still be returned later from the Materials tab.",
    "Chưa tạo phiếu trả lúc này. Vật tư chưa dùng vẫn nằm trên lệnh và có thể trả sau ở mục Vật tư."
  ],
  "production.finishPipeline.returnPreviewEmpty": [
    "本次无待退回原材料，确认后将直接结算并完结生产单。",
    "No materials to return. Confirming will finalize rounding and complete the production order.",
    "Không có nguyên liệu cần trả. Xác nhận sẽ làm tròn và hoàn tất lệnh sản xuất."
  ],
  "production.finishPipeline.finishedWithReturnPending": [
    "生产已结束，剩余材料退料申请已提交仓库；待入库成品批次仍需仓库批准。",
    "Production ended and material return requested. Pending finished product receipts still require warehouse approval.",
    "Đã kết thúc sản xuất và gửi yêu cầu trả nguyên liệu. Các lô thành phẩm chờ nhập vẫn cần kho duyệt."
  ],
  "production.finishPipeline.finishedWithReturnConfirmed": [
    "生产已结束，退料单已同步生成并确认入库；待入库成品批次仍需仓库批准。",
    "Production ended and material return confirmed into stock. Pending finished product receipts still require warehouse approval.",
    "Đã kết thúc sản xuất và xác nhận nhập kho trả nguyên liệu. Các lô thành phẩm chờ nhập vẫn cần kho duyệt."
  ],
  "production.finishPipeline.stageReceiptConfirmSuccess": [
    "半成品入库申请已提交并确认入库。",
    "Semi-finished receipt submitted and confirmed into stock.",
    "Đã gửi và xác nhận nhập kho bán thành phẩm."
  ],
  "production.finishPipeline.approveReceipt": [
    "批准并确认入库",
    "Approve & confirm receipt",
    "Duyệt & xác nhận nhập kho"
  ],
  "production.finishPipeline.cancelReceipt": [
    "取消入库申请",
    "Cancel receipt request",
    "Hủy yêu cầu nhập kho"
  ],
  "production.finishPipeline.confirmCancelReceipt": [
    "确认取消申请",
    "Confirm cancellation",
    "Xác nhận hủy yêu cầu"
  ],
  "production.finishedProductCol": [
    "产成品",
    "Finished product",
    "Thành phẩm"
  ],
  "production.materialCountCol": [
    "物料数",
    "Materials",
    "Số vật tư"
  ],
  "production.statusCol": [
    "状态",
    "Status",
    "Trạng thái"
  ],
  "production.updatedByCol": [
    "更新人",
    "Updated by",
    "Người cập nhật"
  ],
  "production.actionsCol": [
    "操作",
    "Actions",
    "Thao tác"
  ],
  "production.netUsageCol": [
    "净用量",
    "Net usage",
    "Lượng ròng"
  ],
  "production.lossRateCol": [
    "损耗率",
    "Loss rate",
    "Hao hụt"
  ],
  "production.grossInputCol": [
    "含损标准投入",
    "Standard input",
    "Đầu vào tiêu chuẩn"
  ],
  "production.childBomCol": [
    "供料 / 下级配方",
    "Supply / Child BOM",
    "Cấp / BOM con"
  ],
  "production.directIssueLinkChild": [
    "直接领料",
    "Direct issue",
    "Cấp trực tiếp"
  ],
  "production.linkChildBom": [
    "关联",
    "Link",
    "Liên kết"
  ],
  "production.optionalNotePlaceholder": [
    "可选备注",
    "Optional note",
    "Ghi chú tùy chọn"
  ],
  "production.scrapMaterialCol": [
    "废料物料",
    "Scrap material",
    "Vật tư phế liệu"
  ],
  "production.scrapAmountOrRatioCol": [
    "基准量 / 比例",
    "Base qty / Ratio",
    "Lượng chuẩn / Tỷ lệ"
  ],
  "production.structurePathCol": [
    "路径",
    "Path",
    "Đường dẫn"
  ],
  "production.structureTypeLevelCol": [
    "类型 / 层级",
    "Type / Level",
    "Loại / Cấp"
  ],
  "production.bomMaterialSummaryCount": [
    "合计 {{count}} 种物料",
    "{{count}} materials total",
    "Tổng {{count}} vật tư"
  ],
  "production.bomMaterialChildCount": [
    "含 {{count}} 项子配方展开",
    "{{count}} with child BOM",
    "{{count}} có BOM con"
  ],
  "production.groupAssignmentCol": [
    "生产组 / 指派",
    "Group / Assignees",
    "Tổ SX / Giao cho"
  ],
  "production.actualUsageCol": [
    "实际用量",
    "Actual usage",
    "Tiêu hao thực tế"
  ],
  "production.requestQtyCol": [
    "申请数量",
    "Request qty",
    "Số lượng yêu cầu"
  ],
  "production.actualScrapCol": [
    "实际产出",
    "Actual output",
    "Sản lượng thực tế"
  ],
  "production.levelCol": [
    "层 / 物料",
    "Layer / Material",
    "Cấp / Vật tư"
  ],
  "production.actualInputCol": [
    "实际投入",
    "Actual input",
    "Đầu vào thực tế"
  ],
  "production.standardRefCol": [
    "标准参考",
    "Standard ref",
    "Định mức tham khảo"
  ],
  "production.approvalDocCol": [
    "单号 / 摘要",
    "Document / Summary",
    "Số phiếu / Tóm tắt"
  ],
  "production.approvalTypeCol": [
    "业务来源",
    "Order / Partner",
    "Nguồn nghiệp vụ"
  ],
  "production.approvalItemsCol": [
    "数量 / 项数",
    "Quantity / Items",
    "Số lượng / Mục"
  ],
  "production.approvalMetaCol": [
    "提交 / 时间",
    "Submitted",
    "Người gửi / Thời gian"
  ],
  "production.documentQtyCol": [
    "数量",
    "Quantity",
    "Số lượng"
  ],
  "production.unitPriceCol": [
    "单价",
    "Unit price",
    "Đơn giá"
  ],
  "production.amountCol": [
    "金额",
    "Amount",
    "Thành tiền"
  ],
  "production.progressIssueCol": [
    "收发进度",
    "Issue progress",
    "Tiến độ cấp"
  ],
  "production.postTableCol": [
    "后处理工序表",
    "Post-processing table",
    "Bảng công đoạn hậu xử lý"
  ],
  "production.postOpCol": [
    "后处理工序 / 单价表",
    "Operation / Price table",
    "Công đoạn / Bảng đơn giá"
  ],
  "production.coefficientCol": [
    "成品系数 / 预计次数",
    "Coefficient / Est. runs",
    "Hệ số / Số lần dự kiến"
  ],
  "production.fixedMaterialsCol": [
    "每次固定用料",
    "Materials per run",
    "Vật tư mỗi lần"
  ],
  "production.reportQtyCol": [
    "报工数量",
    "Reported qty",
    "Số lượng ghi nhận"
  ],
  "production.salesOrderInfo": [
    "订单信息",
    "Order details",
    "Thông tin đơn hàng"
  ],
  "production.orderNumber": [
    "订单号码",
    "Order number",
    "Số đơn hàng"
  ],
  "production.orderNumberPlaceholder": [
    "选填，输入客户或销售订单号",
    "Optional sales or customer order number",
    "Tùy chọn, nhập số đơn hàng"
  ],
  "production.customerShortName": [
    "客户简称",
    "Customer",
    "Khách hàng"
  ],
  "production.selectCustomer": [
    "选择已建档客户（选填）",
    "Select customer (optional)",
    "Chọn khách hàng (tùy chọn)"
  ],
  "production.clearCustomer": [
    "不关联客户",
    "No customer",
    "Không chọn khách hàng"
  ],
  "production.customerDeactivatedSuffix": [
    "（已停用）",
    " (deactivated)",
    " (ngừng hoạt động)"
  ],
  "production.deliveryDate": [
    "交期",
    "Delivery date",
    "Ngày giao hàng"
  ],
  "production.customerPartNumber": [
    "客户料号",
    "Customer part no.",
    "Mã vật tư khách hàng"
  ],
  "production.customerPartNotConfigured": [
    "该客户未配置物料客户料号",
    "Not configured for this customer",
    "Chưa cấu hình cho khách hàng này"
  ],
  "production.saveAndContinueSameOrder": [
    "保存并按同订单继续建单",
    "Save and add another for this order",
    "Lưu và tạo tiếp cùng đơn hàng"
  ],
  "production.savedContinueSameOrder": [
    "生产草稿 {{number}} 已保存，已保留订单信息，可继续选择下一成品配方。",
    "Production draft {{number}} saved. Order details retained for the next recipe.",
    "Đã lưu bản nháp {{number}} và giữ thông tin đơn hàng để chọn công thức tiếp theo."
  ],
  "production.newOrderWithSameInfo": [
    "按同订单新建生产单",
    "New production order with same order info",
    "Tạo lệnh sản xuất mới cùng đơn hàng"
  ]
};
