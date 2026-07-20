export function fuzzySearch(dataList, keyword, sortFields = []) {
  const keywords = keyword
    .trim()
    .toLowerCase()
    .split(/[\s,]+/)
    .filter((k) => k);

  // 1. 无关键词时，直接返回原数组（或排序后的原数组）
  if (keywords.length === 0) {
    const result = [...dataList];
    // 有排序字段则按多字段正序排序
    return sortFields.length > 0 ? sortByMultiFields(result, sortFields) : result;
  }

  // 2. 执行模糊搜索
  const matchedList = dataList.filter((item) => {
    for (const key in item) {
      if (!item.hasOwnProperty(key)) continue;
      let value = String(item[key]).toLowerCase();
      if (Array.isArray(item[key])) value = "";
      // 任意一个关键词匹配即保留
      const isMatch = keywords.some((k) => value.includes(k));
      if (isMatch) return true;
    }
    return false;
  });

  // 3. 搜索结果按动态传入的多字段依次正序排序
  return sortFields.length > 0 ? sortByMultiFields(matchedList, sortFields) : matchedList;
}

/**
 * 辅助函数：按多个字段依次正序排序（兼容数字/字符串/中文，处理null/undefined）
 * @param {Array} list - 待排序数组
 * @param {Array<string>} fields - 排序字段数组（优先级从高到低）
 * @returns {Array} 排序后的数组
 */
function sortByMultiFields(list, fields) {
  return [...list].sort((a, b) => {
    // 遍历排序字段，按优先级依次比较
    for (const field of fields) {
      const valA = a[field];
      const valB = b[field];

      // 处理null/undefined：这类值排到最前面
      if (valA === undefined || valA === null) return -1;
      if (valB === undefined || valB === null) return 1;

      // 数字类型：直接相减（正序）
      if (typeof valA === "number" && typeof valB === "number") {
        const diff = valA - valB;
        if (diff !== 0) return diff; // 该字段能区分大小，直接返回结果
        continue; // 该字段相等，继续比较下一个字段
      }

      // 字符串类型（含中文）：按Unicode/中文拼音正序
      const compareResult = String(valA).localeCompare(String(valB), "zh-CN");
      if (compareResult !== 0) return compareResult; // 该字段能区分，直接返回
      continue; // 该字段相等，继续比较下一个字段
    }
    return 0; // 所有指定字段都相等，保持原顺序
  });
}