import { computed } from "vue";

const MAX_BASE_MATERIAL_COUNT = 3;
const MAX_HC_MATERIAL_COUNT = 4;

// Collect bottom stats calculation and quick-fill actions in one module.
export function useNodeListBottomStats({
  tableData,
  selectRow,
  editRowType,
  selectBaseMaterial,
  isEditHcMaterial,
  isEditNdtReq,
  isParentRow,
  formatBaseMaterialText,
  getOptionCellConfig,
  syncCurrentOptionToRow,
  ElMessage,
  clearBaseMaterialInput,
}) {
  // 底部统计区只统计父行数据，子行不参与聚合。
  const getParentTableRows = (rows = []) => {
    return (rows || []).filter((row) => isParentRow(row));
  };

  // 规范化母材组合，统一生成统计用 key 和展示用 materials。
  const normalizeBaseMaterialGroup = (baseMaterial = []) => {
    const materials = (Array.isArray(baseMaterial) ? baseMaterial : [])
      .map((item) => formatBaseMaterialText(item))
      .filter((item) => String(item ?? "").trim())
      .sort((a, b) => String(a).localeCompare(String(b)));

    return {
      key: materials.join("||"),
      materials,
    };
  };

  // 统计相同母材组合的出现次数，供底部左侧卡片使用。
  const baseMaterialStats = computed(() => {
    const statsMap = new Map();

    getParentTableRows(tableData.value).forEach((row) => {
      const normalized = normalizeBaseMaterialGroup(row?.baseMaterial);
      if (!normalized.key) return;

      if (!statsMap.has(normalized.key)) {
        statsMap.set(normalized.key, {
          key: normalized.key,
          materials: normalized.materials,
          summary: normalized.materials.join(" / "),
          count: 0,
        });
      }

      statsMap.get(normalized.key).count += 1;
    });

    return Array.from(statsMap.values()).sort((a, b) => b.count - a.count);
  });

  // 统计单个母材项的出现次数，供底部右侧卡片使用。
  const singleBaseMaterialStats = computed(() => {
    const statsMap = new Map();

    getParentTableRows(tableData.value).forEach((row) => {
      const normalized = normalizeBaseMaterialGroup(row?.baseMaterial);

      normalized.materials.forEach((material) => {
        const key = String(material ?? "").trim();
        if (!key.trim()) return;

        if (!statsMap.has(key)) {
          statsMap.set(key, {
            key,
            materials: [key],
            summary: key,
            count: 0,
          });
        }

        statsMap.get(key).count += 1;
      });
    });

    return Array.from(statsMap.values()).sort((a, b) => b.count - a.count);
  });

  // 统计焊材组合的出现次数。
  const weldMaterialStats = computed(() => {
    const statsMap = new Map();

    getParentTableRows(tableData.value).forEach((row) => {
      const materials = (Array.isArray(row?.hcMaterial) ? row.hcMaterial : [])
        .map((item) => String(item ?? "").trim())
        .filter(Boolean)
        .sort((a, b) => a.localeCompare(b));
      if (!materials.length) return;

      const key = materials.join("||");
      if (!statsMap.has(key)) {
        statsMap.set(key, {
          key,
          materials,
          summary: materials.join(" / "),
          count: 0,
        });
      }

      statsMap.get(key).count += 1;
    });

    return Array.from(statsMap.values()).sort((a, b) => b.count - a.count);
  });

  // 统计单个焊材项的出现次数。
  const singleWeldMaterialStats = computed(() => {
    const statsMap = new Map();

    getParentTableRows(tableData.value).forEach((row) => {
      const materials = Array.isArray(row?.hcMaterial) ? row.hcMaterial : [];

      materials.forEach((material) => {
        const key = String(material ?? "").trim();
        if (!key) return;

        if (!statsMap.has(key)) {
          statsMap.set(key, {
            key,
            materials: [key],
            summary: key,
            count: 0,
          });
        }

        statsMap.get(key).count += 1;
      });
    });

    return Array.from(statsMap.values()).sort((a, b) => b.count - a.count);
  });

  // 规范化无损检测要求组合，供组合统计复用。
  function normalizeNdtReqGroup(ndtReq = []) {
    const materials = (Array.isArray(ndtReq) ? ndtReq : [])
      .map((item) => String(item ?? "").trim())
      .filter(Boolean)
      .sort((a, b) => a.localeCompare(b));

    return {
      key: materials.join("||"),
      materials,
    };
  }

  // 统计无损检测要求组合的出现次数。
  const ndtReqStats = computed(() => {
    const statsMap = new Map();

    getParentTableRows(tableData.value).forEach((row) => {
      const normalized = normalizeNdtReqGroup(row?.ndtReq);
      if (!normalized.key) return;

      if (!statsMap.has(normalized.key)) {
        statsMap.set(normalized.key, {
          key: normalized.key,
          materials: normalized.materials,
          summary: normalized.materials.join(" / "),
          count: 0,
        });
      }

      statsMap.get(normalized.key).count += 1;
    });

    return Array.from(statsMap.values()).sort((a, b) => b.count - a.count);
  });

  // 统计单个无损检测要求项的出现次数。
  const singleNdtReqStats = computed(() => {
    const statsMap = new Map();

    getParentTableRows(tableData.value).forEach((row) => {
      const normalized = normalizeNdtReqGroup(row?.ndtReq);

      normalized.materials.forEach((item) => {
        const key = String(item ?? "").trim();
        if (!key) return;

        if (!statsMap.has(key)) {
          statsMap.set(key, {
            key,
            materials: [key],
            summary: key,
            count: 0,
          });
        }

        statsMap.get(key).count += 1;
      });
    });

    return Array.from(statsMap.values()).sort((a, b) => b.count - a.count);
  });

  // 底部左侧卡片数据源：根据当前编辑态切换统计维度。
  const bottomLeftStats = computed(() =>
    isEditHcMaterial.value
      ? weldMaterialStats.value
      : isEditNdtReq.value
      ? ndtReqStats.value
      : baseMaterialStats.value
  );

  // 底部右侧卡片数据源：根据当前编辑态切换统计维度。
  const bottomRightStats = computed(() =>
    isEditHcMaterial.value
      ? singleWeldMaterialStats.value
      : isEditNdtReq.value
      ? singleNdtReqStats.value
      : singleBaseMaterialStats.value
  );

  // 确定底部快捷填充操作的目标行，优先取当前选中父行。
  const getBottomTargetRow = () => {
    const selectedParentRow = selectRow.value.find((row) => isParentRow(row));
    if (selectedParentRow) return selectedParentRow;

    const { index } = editRowType.value;
    if (index === undefined || index < 0) return null;
    return tableData.value[index] || null;
  };

  // 获取当前用于判断禁用态和写回的目标字段列表。
  const getBottomTargetFieldList = () => {
    const config = getOptionCellConfig();
    const selectedList = config
      ? config.selectedRef.value
      : selectBaseMaterial.value;
    if (Array.isArray(selectedList) && selectedList.length) {
      return selectedList;
    }

    const targetRow = getBottomTargetRow();
    if (!targetRow) return [];

    if (config) {
      return Array.isArray(targetRow?.[config.field])
        ? targetRow[config.field]
        : [];
    }

    return Array.isArray(targetRow?.baseMaterial) ? targetRow.baseMaterial : [];
  };

  // 左侧组合卡片若其所有项都已存在于当前选中列表，则置灰。
  const isBottomLeftCardDisabled = (item) => {
    const currentList = getBottomTargetFieldList();
    const cardList = Array.isArray(item?.materials) ? item.materials : [];
    if (!currentList.length || !cardList.length) return false;

    const currentSet = new Set(
      currentList.map((material) => String(material ?? "").trim())
    );
    return cardList.every((material) =>
      currentSet.has(String(material ?? "").trim())
    );
  };

  // 右侧单项卡片若已存在于当前选中列表，则置灰。
  const isBottomRightCardDisabled = (item) => {
    const currentList = getBottomTargetFieldList();
    const summary = String(item?.summary ?? "").trim();
    if (!currentList.length || !summary) return false;

    return currentList.some(
      (material) => String(material ?? "").trim() === summary
    );
  };

  // 快捷向母材已选区加入单个统计项。
  const handleQuickAddBaseMaterial = (item) => {
    const materialText = String(item?.summary ?? item ?? "").trim();
    if (!materialText) return;

    const exists = selectBaseMaterial.value.some(
      (material) => String(material ?? "").trim() === materialText
    );
    if (exists) return;

    if (selectBaseMaterial.value.length >= MAX_BASE_MATERIAL_COUNT) {
      ElMessage?.warning(`母材最多选择${MAX_BASE_MATERIAL_COUNT}个`);
      return;
    }

    selectBaseMaterial.value.push(materialText);
    clearBaseMaterialInput?.();

    const { index, name } = editRowType.value;
    if (index !== undefined && name) {
      tableData.value[index][name] = selectBaseMaterial.value;
    }
  };

  // 快捷向数组型字段加入一组统计项，并同步表格数据。
  function handleQuickAddCurrentOption(item) {
    const config = getOptionCellConfig();
    if (!config) return;

    const materials = Array.isArray(item?.materials) ? item.materials : [];
    if (!materials.length) return;

    const newMaterials = materials
      .map((itemText) => String(itemText ?? "").trim())
      .filter(
        (optionText) =>
          optionText && !config.selectedRef.value.includes(optionText)
      );
    if (
      config.field === "hcMaterial" &&
      config.selectedRef.value.length + newMaterials.length > MAX_HC_MATERIAL_COUNT
    ) {
      ElMessage?.warning(`焊接材料最多选择${MAX_HC_MATERIAL_COUNT}个`);
      return;
    }

    let changed = false;
    newMaterials.forEach((optionText) => {
      config.selectedRef.value.push(optionText);
      config.optionsRef.value = config.optionsRef.value.filter(
        (option) => String(option ?? "").trim() !== optionText
      );
      changed = true;
    });

    if (changed) {
      syncCurrentOptionToRow(config);
    }
  }

  // 双击左侧组合卡片后的统一处理入口。
  const handleBottomLeftCardDblClick = (item) => {
    if (isBottomLeftCardDisabled(item)) return;

    if (getOptionCellConfig()) {
      handleQuickAddCurrentOption(item);
      return;
    }

    const materials = Array.isArray(item?.materials) ? item.materials : [];
    if (!materials.length) return;

    const newMaterials = materials
      .map((material) => String(material ?? "").trim())
      .filter(
        (materialText) =>
          materialText && !selectBaseMaterial.value.includes(materialText)
      );
    if (
      selectBaseMaterial.value.length + newMaterials.length >
      MAX_BASE_MATERIAL_COUNT
    ) {
      ElMessage?.warning(`母材最多选择${MAX_BASE_MATERIAL_COUNT}个`);
      return;
    }

    let changed = false;
    newMaterials.forEach((materialText) => {
      selectBaseMaterial.value.push(materialText);
      changed = true;
    });

    if (changed) {
      clearBaseMaterialInput?.();
      const { index, name } = editRowType.value;
      if (index !== undefined && name) {
        tableData.value[index][name] = selectBaseMaterial.value;
      }
    }
  };

  // 双击右侧单项卡片后的统一处理入口。
  const handleBottomRightCardClick = (item) => {
    if (isBottomRightCardDisabled(item)) return;

    if (getOptionCellConfig()) {
      handleQuickAddCurrentOption(item);
      return;
    }

    handleQuickAddBaseMaterial(item);
  };

  // 统一导出底部统计区需要的状态与操作。
  return {
    bottomLeftStats,
    bottomRightStats,
    isBottomLeftCardDisabled,
    isBottomRightCardDisabled,
    handleBottomLeftCardDblClick,
    handleBottomRightCardClick,
  };
}
