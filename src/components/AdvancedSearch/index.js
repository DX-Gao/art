/**
 * 根据用户输入生成查询条件
 * @param {string} input - 用户输入的查询字符串
 * @param {string} field - 数据库字段名
 * @returns {Object} 查询条件对象
 */
export function generateQueryCondition(input, field) {
  if (!input || typeof input !== 'string') {
    return {};
  }

  const trimmedInput = input.trim();

  // (1) 精确查询：= AA1
  if (trimmedInput.startsWith('=')) {
    const value = trimmedInput.substring(1).trim();

    // (4) 多值OR查询：=AA1,AA2
    if (value.includes(',')) {
      const values = value.split(',').map(v => v.trim()).filter(v => v);
      if (values.length > 0) {
        return {
          operator: 'OR',
          conditions: values.map(v => ({ field, operator: '=', value: v }))
        };
      }
    }

    // (5) 多值AND查询：=AA1;AA2
    if (value.includes(';')) {
      const values = value.split(';').map(v => v.trim()).filter(v => v);
      if (values.length > 0) {
        return {
          operator: 'AND',
          conditions: values.map(v => ({ field, operator: '=', value: v }))
        };
      }
    }

    // 单值精确查询
    return { field, operator: '=', value };
  }

  // (3) 区间查询：AA1 :: AA2
  if (trimmedInput.includes('::')) {
    const [start, end] = trimmedInput.split('::').map(v => v.trim()).filter(v => v);
    if (start && end) {
      return { field, operator: 'BETWEEN', value: [start, end] };
    }
  }

  // (2) 模糊查询：AA1 (默认)
  return { field, operator: 'LIKE', value: `%${trimmedInput}%` };
}

/**
 * 将查询条件对象转换为SQL WHERE条件
 * @param {Object} condition - 查询条件对象
 * @returns {string} SQL WHERE条件字符串
 */
export function conditionToSQL(condition) {
  if (!condition.field) {
    if (condition.operator === 'OR' || condition.operator === 'AND') {
      const conditions = condition.conditions.map(cond => conditionToSQL(cond));
      return `(${conditions.join(` ${condition.operator} `)})`;
    }
    return '';
  }

  const { field, operator, value } = condition;

  switch (operator) {
    case '=':
      return `${field} = '${value}'`;
    case 'LIKE':
      return `${field} LIKE '${value}'`;
    case 'BETWEEN':
      return `${field} BETWEEN '${value[0]}' AND '${value[1]}'`;
    default:
      return '';
  }
}



/**
 * 根据条件数组生成SQL WHERE和ORDER BY子句
 * @param {Array} conditions - 条件数组
 * @returns {string} 完整的SQL条件字符串
 */
export function buildSQLCondition(conditions) {
  // 验证输入
  if (!Array.isArray(conditions) || conditions.length === 0) {
    return 'where 1=1';
  }

  // 过滤掉无效条件
  const validConditions = conditions.filter(condition =>
    condition &&
    condition.label &&
    (condition.value !== undefined && condition.value !== null && condition.value !== '') ||
    (condition.order && condition.order !== '')
  );

  // 构建WHERE子句
  let whereClause = 'where 1=1';

  // 构建ORDER BY子句
  let orderByClause = '';
  const orderConditions = [];

  // 处理每个条件
  validConditions.forEach((condition,index) => {
    const { label, value, order, priority, fieldCode } = condition;

    // 处理WHERE条件
    if (value !== undefined && value !== null && value !== '') {
      const conditionStr = buildWhereCondition(fieldCode, value);
      if (conditionStr) {
        whereClause += ` and ${conditionStr}`;
      }
    }

    // 处理ORDER BY条件
    if (order && order !== '') {
      orderConditions.push({
        field: fieldCode,
        direction: order.toLowerCase() === 'desc' ? 'desc' : 'asc',
        priority: priority? priority: index+1 // 使用索引作为优先级
      });
    }
  });

  // 构建ORDER BY子句
  if (orderConditions.length > 0) {
    orderByClause = 'order by ' + orderConditions.
    sort((a, b) => a.priority - b.priority)
      .map(cond => `${cond.field} ${cond.direction}`)
      .join(',');
  }

  return `${whereClause} ${orderByClause}`.trim();
}

/**
 * 根据字段和值构建WHERE条件
 * @param {string} field - 字段名
 * @param {string} value - 字段值
 * @returns {string} WHERE条件字符串
 */
export function buildWhereCondition(field, value) {
  if (!value || value === '') return '';

  // 精确查询：= AA1
  if (value.startsWith('= ')) {
    const exactValue = value.substring(2).trim();
    return `${field} = '${exactValue}'`;
  }

  // 精确查询：=AA1
  if (value.startsWith('=') && !value.includes(',')) {
    const exactValue = value.substring(1).trim();
    return `${field} = '${exactValue}'`;
  }

  // 区间查询：AA1 :: AA2
  if (value.includes('::')) {
    const [start, end] = value.split('::').map(v => v.trim());
    return `${field} BETWEEN '${start}' AND '${end}'`;
  }

  // 或条件：=AA1,AA2
  if (value.startsWith('=') && value.includes(',')) {
    const values = value.substring(1).split(',').map(v => v.trim());
    const conditions = values.map(v => `${field} = '${v}'`).join(' OR ');
    return `(${conditions})`;
  }

  // 与条件：=AA1;AA2
  if (value.startsWith('=') && value.includes(';')) {
    const values = value.substring(1).split(';').map(v => v.trim());
    const conditions = values.map(v => `${field} = '${v}'`).join(' AND ');
    return `(${conditions})`;
  }

  // 默认模糊查询：AA1
  return `${field} LIKE '%${value}%'`;
}

// 反向拆解
export function reverseQueryCondition(sqlCondition, originalConditions) {
  console.log(sqlCondition, originalConditions,'222222')
  debugger
  // 初始化返回的结果数组
  const result = [];

  // 如果输入为空，则返回空数组
  if (!sqlCondition || typeof sqlCondition !== 'string') {
    return result;
  }

  // 分离WHERE子句和ORDER BY子句
  const whereMatch = sqlCondition.match(/where\s+1=1(?:\s+and\s+(.+?))?(?=\s+order\s+by|$)/i);
  const orderMatch = sqlCondition.match(/order\s+by\s+(.+)$/i);

  // 解析WHERE条件部分
  if (whereMatch && whereMatch[1]) {
    const wherePart = whereMatch[1];
    // 拆分各个条件
    const conditions = wherePart.split(/\s+and\s+/i);

    conditions.forEach((conditionStr, index) => {
      // 解析单个条件
      const conditionObj = parseWhereCondition(conditionStr.trim(), originalConditions[index]);
      if (conditionObj) {
        result.push(conditionObj);
      }
    });
  }

  // 解析ORDER BY部分
  if (orderMatch && orderMatch[1]) {
    const orderPart = orderMatch[1];
    const orderFields = orderPart.split(',');

    orderFields.forEach((orderFieldStr, index) => {
      const orderObj = parseOrderCondition(orderFieldStr.trim());
      if (orderObj) {
        // 查找是否已有相同字段的条件
        const existingCondition = result.find(cond => cond.fieldCode === orderObj.field);
        if (existingCondition) {
          // 如果有，则添加排序信息
          existingCondition.order = orderObj.direction;
          existingCondition.priority = index + 1;
        } else {
          // 如果没有，则创建新条件
          result.push({
            fieldCode: orderObj.field,
            order: orderObj.direction,
            priority: index + 1,
            // 从originalConditions中获取其他必要信息
            ...getOriginalConditionInfo(orderObj.field, originalConditions)
          });
        }
      }
    });
  }

  return result;
}

/**
 * 解析单个WHERE条件字符串
 * @param {string} conditionStr - 单个WHERE条件字符串
 * @param {Object} originalCondition - 对应的原始条件对象
 * @returns {Object|null} 解析后的条件对象
 */
export function parseWhereCondition(conditionStr, originalCondition) {
  debugger
  if (!conditionStr) return null;

  // 去除括号（如果有）
  if (conditionStr.startsWith('(') && conditionStr.endsWith(')')) {
    conditionStr = conditionStr.slice(1, -1);
  }

  // 处理OR条件 (=AA1,AA2)
  if (conditionStr.includes(' OR ')) {
    const orConditions = conditionStr.split(' OR ');
    const values = orConditions.map(cond => {
      const match = cond.match(/[\w\d_]+\s*=\s*'([^']*)'/);
      return match ? match[1] : '';
    }).filter(v => v);

    if (values.length > 0) {
      const fieldMatch = orConditions[0].match(/^([\w\d_]+)/);
      return {
        fieldCode: fieldMatch ? fieldMatch[1] : '',
        value: '=' + values.join(','),
        ...getOriginalConditionInfo(fieldMatch ? fieldMatch[1] : '', originalCondition)
      };
    }
  }

  // 处理AND条件 (=AA1;AA2)
  if (conditionStr.includes(' AND ')) {
    const andConditions = conditionStr.split(' AND ');
    const values = andConditions.map(cond => {
      const match = cond.match(/[\w\d_]+\s*=\s*'([^']*)'/);
      return match ? match[1] : '';
    }).filter(v => v);

    if (values.length > 0) {
      const fieldMatch = andConditions[0].match(/^([\w\d_]+)/);
      return {
        fieldCode: fieldMatch ? fieldMatch[1] : '',
        value: '=' + values.join(';'),
        ...getOriginalConditionInfo(fieldMatch ? fieldMatch[1] : '', originalCondition)
      };
    }
  }

  // 处理等于条件 (包括 =AA1 和 = AA1)
  const equalMatch = conditionStr.match(/^([\w\d_]+)\s*=\s*'([^']*)'$/);
  if (equalMatch) {
    return {
      fieldCode: equalMatch[1],
      value: '=' + equalMatch[2],
      ...getOriginalConditionInfo(equalMatch[1], originalCondition)
    };
  }

  // 处理BETWEEN条件 (AA1 :: AA2)
  const betweenMatch = conditionStr.match(/^([\w\d_]+)\s+BETWEEN\s+'([^']+)' AND '([^']+)'$/i);
  if (betweenMatch) {
    console.log(betweenMatch,'33333333')
    return {
      fieldCode: betweenMatch[1],
      value: betweenMatch[2] + '::' + betweenMatch[3],
      ...getOriginalConditionInfo(betweenMatch[1], originalCondition)
    };
  }

  // 处理LIKE条件 (模糊查询 AA1)
  const likeMatch = conditionStr.match(/^([\w\d_]+)\s+LIKE\s+'%([^%]*)%'$/i);
  if (likeMatch) {
    return {
      fieldCode: likeMatch[1],
      value: likeMatch[2],
      ...getOriginalConditionInfo(likeMatch[1], originalCondition)
    };
  }

  return null;
}

/**
 * 解析ORDER BY条件
 * @param {string} orderStr - ORDER BY子句中的单个字段排序条件
 * @returns {Object|null} 排序对象
 */
export function parseOrderCondition(orderStr) {
  if (!orderStr) return null;

  const orderMatch = orderStr.match(/^([\w\d_]+)\s+(asc|desc)$/i);
  if (orderMatch) {
    return {
      field: orderMatch[1],
      direction: orderMatch[2].toLowerCase()
    };
  }

  return null;
}

/**
 * 从原始条件中获取字段相关信息
 * @param {string} fieldCode - 字段代码
 * @param {Object|Array} originalConditions - 原始条件对象或数组
 * @returns {Object} 字段相关信息
 */
export function getOriginalConditionInfo(fieldCode, originalConditions) {
  if (!originalConditions) return {};

  // 如果originalConditions是数组
  if (Array.isArray(originalConditions)) {
    const matchedCondition = originalConditions.find(cond => cond.fieldCode === fieldCode);
    return matchedCondition ?
      { label: matchedCondition.label, type: matchedCondition.type } :
      { label: fieldCode, type: 'input' };
  }

  // 如果originalConditions是单个对象
  return {
    label: originalConditions.label || fieldCode,
    type: originalConditions.type || 'input'
  };
}


// 导出方法
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    buildSQLCondition,
    buildWhereCondition,
    reverseQueryCondition
  };
}
