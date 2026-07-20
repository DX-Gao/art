/**
 * 日期时间格式化工具
 * 用于处理后端特定格式的日期和时间数据的转换
 */

/**
 * 将YYYYMMDD格式转换为YYYY-MM-DD格式
 * @param {string|number} dateStr - YYYYMMDD格式的日期字符串或数字
 * @returns {string|null} - 转换后的YYYY-MM-DD格式字符串，无效输入返回null
 */
export function formatYYYYMMDD(dateStr) {
  if (dateStr === null || dateStr === undefined || dateStr === '') {
    return null;
  }

  // 确保是字符串
  const str = String(dateStr);

  // 确保是8位数字字符串
  if (!/^\d{8}$/.test(str)) {
    console.warn(`无效的日期格式: ${dateStr}，应为YYYYMMDD格式`);
    return null;
  }

  return `${str.substring(0, 4)}-${str.substring(4, 6)}-${str.substring(6, 8)}`;
}

/**
 * 将HHMM格式转换为HH:MM格式
 * @param {string|number} timeStr - HHMM格式的时间字符串或数字
 * @returns {string|null} - 转换后的HH:MM格式字符串，无效输入返回null
 */
export function formatHHMM(timeStr) {
  if (timeStr === null || timeStr === undefined || timeStr === '') {
    return null;
  }

  // 确保是字符串
  let str = String(timeStr);

  // 处理可能的3位数格式（例如：830）
  if (/^\d{3,4}$/.test(str)) {
    str = str.padStart(4, '0'); // 补全到4位
    return `${str.substring(0, 2)}:${str.substring(2, 4)}`;
  } else {
    console.warn(`无效的时间格式: ${timeStr}，应为HHMM格式`);
    return null;
  }
}

/**
 * 将YYYY-MM-DD格式转换回YYYYMMDD格式
 * @param {string} dateStr - YYYY-MM-DD格式的日期字符串
 * @returns {string|null} - 转换后的YYYYMMDD格式字符串，无效输入返回null
 */
export function parseToYYYYMMDD(dateStr) {
  if (!dateStr) {
    return null;
  }

  // 支持日期对象
  if (dateStr instanceof Date) {
    const year = dateStr.getFullYear();
    const month = String(dateStr.getMonth() + 1).padStart(2, '0');
    const day = String(dateStr.getDate()).padStart(2, '0');
    return `${year}${month}${day}`;
  }

  // 支持ISO格式和常见的日期格式字符串
  if (typeof dateStr === 'string') {
    // 如果包含日期时间分隔符（如：2023-05-22 10:30:00），只取日期部分
    const datePart = dateStr.split(/\s+|T/)[0];

    // 如果是YYYY-MM-DD格式
    if (/^\d{4}[-/]\d{1,2}[-/]\d{1,2}$/.test(datePart)) {
      return datePart.replace(/[-/]/g, '');
    }
  }

  console.warn(`无法解析的日期格式: ${dateStr}`);
  return null;
}

/**
 * 将HH:MM格式转换回HHMM格式
 * @param {string} timeStr - HH:MM格式的时间字符串
 * @returns {string|null} - 转换后的HHMM格式字符串，无效输入返回null
 */
export function parseToHHMM(timeStr) {
  if (!timeStr) {
    return null;
  }

  // 如果是HH:MM格式
  if (/^\d{1,2}:\d{2}(:\d{2})?$/.test(timeStr)) {
    // 只保留小时和分钟
    const parts = timeStr.split(':');
    const hours = parts[0].padStart(2, '0');
    const minutes = parts[1].padStart(2, '0');
    return `${hours}${minutes}`;
  }

  console.warn(`无法解析的时间格式: ${timeStr}`);
  return null;
}

/**
 * 将YYYYMMDD格式转换为YYYY年MM月DD日格式
 * @param {string|number} dateStr - YYYYMMDD格式的日期字符串或数字
 * @returns {string|null} - 转换后的中文日期格式字符串，无效输入返回null
 */
export function formatYYYYMMDDToChinese(dateStr) {
  const formattedDate = formatYYYYMMDD(dateStr);
  if (!formattedDate) {
    return null;
  }

  const [year, month, day] = formattedDate.split('-');
  return `${year}年${month}月${day}日`;
}

/**
 * 将HHMM格式转换为更友好的时间描述
 * @param {string|number} timeStr - HHMM格式的时间字符串或数字
 * @returns {string|null} - 转换后的友好时间描述，无效输入返回null
 */
export function formatHHMMToFriendly(timeStr) {
  const formattedTime = formatHHMM(timeStr);
  if (!formattedTime) {
    return null;
  }

  return formattedTime; // 默认返回HH:MM格式
}

/**
 * 格式化日期时间（支持带时间的日期格式）
 * @param {string|number} dateTimeStr - 日期时间字符串（YYYYMMDD或YYYYMMDDHHMMSS）
 * @param {string} format - 输出格式，支持：
 *   - 'date': YYYY-MM-DD
 *   - 'time': HH:MM
 *   - 'datetime': YYYY-MM-DD HH:MM
 *   - 'full': YYYY-MM-DD HH:MM:SS
 *   - 'chinese': YYYY年MM月DD日
 * @returns {string|null} - 格式化后的日期时间字符串，无效输入返回null
 */
export function formatDateTime(dateTimeStr, format = 'date') {
  if (!dateTimeStr) {
    return null;
  }

  const str = String(dateTimeStr);

  // 处理纯日期（YYYYMMDD）
  if (/^\d{8}$/.test(str)) {
    const date = formatYYYYMMDD(str);

    if (format === 'chinese') {
      return formatYYYYMMDDToChinese(str);
    }

    return date;
  }

  // 处理带时间的日期（YYYYMMDDHHMMSS）
  if (/^\d{14}$/.test(str)) {
    const date = formatYYYYMMDD(str.substring(0, 8));
    const time = `${str.substring(8, 10)}:${str.substring(10, 12)}:${str.substring(12, 14)}`;

    switch (format) {
      case 'date':
        return date;
      case 'time':
        return time.substring(0, 5); // 只返回HH:MM
      case 'datetime':
        return `${date} ${time.substring(0, 5)}`;
      case 'full':
        return `${date} ${time}`;
      case 'chinese':
        return `${formatYYYYMMDDToChinese(str.substring(0, 8))} ${time.substring(0, 5)}`;
      default:
        return date;
    }
  }

  console.warn(`无法识别的日期时间格式: ${dateTimeStr}`);
  return null;
}

/**
 * 灵活的日期格式化函数
 * @param {Date} date - 要格式化的Date对象
 * @param {string} [format='YYYY-MM-DD'] - 格式字符串
 * @returns {string} 格式化后的日期字符串
 */
export function formatDate(date, format = 'YYYY-MM-DD') {
  if (!(date instanceof Date)) {
    throw new Error('输入必须是一个Date对象');
  }

  const pad = num => String(num).padStart(2, '0');

  const replacements = {
    'YYYY': date.getFullYear(),
    'MM': pad(date.getMonth() + 1),
    'DD': pad(date.getDate()),
    'hh': pad(date.getHours()),
    'mm': pad(date.getMinutes()),
    'ss': pad(date.getSeconds())
  };

  return format.replace(/YYYY|MM|DD|hh|mm|ss/g, match => replacements[match]);
}