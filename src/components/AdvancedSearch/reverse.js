/**
 * 将SQL条件字符串反向解析为generateQueryCondition的输入值
 * @param {string} sqlCondition - SQL条件字符串
 * @param {string} field - 字段名
 * @returns {string} generateQueryCondition方法的输入值
 */
export function reverseQueryCondition(sqlCondition, field) {
  if (!sqlCondition || typeof sqlCondition !== 'string') {
    return '';
  }

  // 移除字段名和空格，便于处理
  const cleanCondition = sqlCondition.replace(new RegExp(field, 'g'), '').trim();

  // (4) 多值OR查询：字段=AA1 OR 字段=AA2
  if (cleanCondition.includes('OR')) {
    const matches = sqlCondition.match(new RegExp(`${field} = '([^']+)'`, 'g'));
    if (matches) {
      const values = matches.map(match => {
        return match.match(new RegExp(`${field} = '([^']+)'`))[1];
      });
      return `=${values.join(',')}`;
    }
  }

  // (5) 多值AND查询：字段=AA1 AND 字段=AA2
  if (cleanCondition.includes('AND') && !cleanCondition.includes('BETWEEN')) {
    const matches = sqlCondition.match(new RegExp(`${field} = '([^']+)'`, 'g'));
    if (matches) {
      const values = matches.map(match => {
        return match.match(new RegExp(`${field} = '([^']+)'`))[1];
      });
      return `=${values.join(';')}`;
    }
  }

  // (1) 精确查询：字段 = 'AA1'
  const exactMatch = sqlCondition.match(new RegExp(`${field} = '([^']+)'`));
  if (exactMatch && !cleanCondition.includes('OR') && !cleanCondition.includes('AND')) {
    return `=${exactMatch[1]}`;
  }

  // (2) 模糊查询：字段 LIKE '%AA1%'
  const likeMatch = sqlCondition.match(new RegExp(`${field} LIKE '%([^%]+)%'`));
  if (likeMatch) {
    return likeMatch[1];
  }

  // (3) 区间查询：字段 BETWEEN 'AA1' AND 'AA2'
  const betweenMatch = sqlCondition.match(new RegExp(`${field} BETWEEN '([^']+)' AND '([^']+)'`));
  if (betweenMatch) {
    return `${betweenMatch[1]} :: ${betweenMatch[2]}`;
  }

  return '';
}

// 更健壮的版本，处理各种边界情况
export function reverseQueryConditionAdvanced(sqlCondition, field) {
  if (!sqlCondition || typeof sqlCondition !== 'string') {
    return '';
  }

  // 处理带括号的OR条件
  const orPattern = new RegExp(`\\(${field} = '([^']+)'(?: OR ${field} = '([^']+)')+\\)`, 'g');
  const orMatch = sqlCondition.match(orPattern);
  if (orMatch) {
    const values = [];
    const valueMatches = sqlCondition.match(new RegExp(`${field} = '([^']+)'`, 'g'));
    valueMatches.forEach(match => {
      const value = match.match(new RegExp(`${field} = '([^']+)'`))[1];
      values.push(value);
    });
    return `=${values.join(',')}`;
  }

  // 处理AND条件（非BETWEEN）
  if (sqlCondition.includes(' AND ') && !sqlCondition.includes('BETWEEN')) {
    const andMatches = sqlCondition.match(new RegExp(`${field} = '([^']+)'`, 'g'));
    if (andMatches && andMatches.length > 1) {
      const values = andMatches.map(match => {
        return match.match(new RegExp(`${field} = '([^']+)'`))[1];
      });
      return `=${values.join(';')}`;
    }
  }

  // 精确查询
  const exactRegex = new RegExp(`${field} = '([^']+)'`);
  const exactMatch = sqlCondition.match(exactRegex);
  if (exactMatch && !sqlCondition.includes('OR') && !sqlCondition.includes('AND')) {
    return `=${exactMatch[1]}`;
  }

  // 模糊查询
  const likeRegex = new RegExp(`${field} LIKE '%([^%]+)%'`);
  const likeMatch = sqlCondition.match(likeRegex);
  if (likeMatch) {
    return likeMatch[1];
  }

  // 区间查询
  const betweenRegex = new RegExp(`${field} BETWEEN '([^']+)' AND '([^']+)'`);
  const betweenMatch = sqlCondition.match(betweenRegex);
  if (betweenMatch) {
    return `${betweenMatch[1]} :: ${betweenMatch[2]}`;
  }

  return '';
}
