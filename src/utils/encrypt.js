/**
 * XOR加密函数 - 对应SQL Server中的VD_FN_XOR_ENCRYPT
 * @param {string} plainText - 明文字符串
 * @param {string} hexKey - 十六进制格式的密钥 (例如: "0x1234567890ABCDEF1234567890ABCDEF")
 * @returns {Uint8Array} - 加密后的字节数组
 */
// export function vdFnXorEncrypt(plainText, hexKey) {
//   // 去除hexKey中的"0x"前缀（如果存在）
//   let cleanHexKey = hexKey;
//   if (hexKey.startsWith('0x') || hexKey.startsWith('0X')) {
//     cleanHexKey = hexKey.substring(2);
//   }

//   // 将十六进制字符串转换为Uint8Array
//   const keyBytes = new Uint8Array(cleanHexKey.match(/.{1,2}/g).map(byte => parseInt(byte, 16)));

//   // 将明文转换为UTF-8编码的字节数组
//   const plainBytes = new TextEncoder().encode(plainText);

//   const plainLength = plainBytes.length;
//   const keyLength = keyBytes.length;
//   const result = new Uint8Array(plainLength);

//   // 执行XOR加密
//   for (let i = 0; i < plainLength; i++) {
//     // 使用模运算实现密钥循环使用
//     result[i] = plainBytes[i] ^ keyBytes[i % keyLength];
//   }

//   return result;
// }
export function vdFnXorEncrypt(plainText, hexKey) {
  // 去除hexKey中的"0x"前缀（如果存在）
  let cleanHexKey = hexKey;
  if (hexKey.startsWith('0x') || hexKey.startsWith('0X')) {
    cleanHexKey = hexKey.substring(2);
  }

  // 将十六进制字符串转换为Uint8Array
  const keyBytes = new Uint8Array(cleanHexKey.match(/.{1,2}/g).map(byte => parseInt(byte, 16)));

  // 将明文转换为UTF-16LE编码的字节数组（与SQL Server匹配）
  const plainBytes = new Uint8Array(plainText.length * 2);
  for (let i = 0; i < plainText.length; i++) {
    const code = plainText.charCodeAt(i);
    plainBytes[i * 2] = code & 0xFF;
    plainBytes[i * 2 + 1] = (code >> 8) & 0xFF;
  }

  const plainLength = plainBytes.length;
  const keyLength = keyBytes.length;
  const result = new Uint8Array(plainLength);

  // 执行XOR加密
  for (let i = 0; i < plainLength; i++) {
    result[i] = plainBytes[i] ^ keyBytes[i % keyLength];
  }

  return result;
}

/**
 * 将Uint8Array转换为十六进制字符串
 * @param {Uint8Array} bytes - 字节数组
 * @returns {string} - 十六进制字符串
 */
export function uint8ArrayToHexString(bytes) {
  return Array.from(bytes)
    .map(b => b.toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase();
}

/**
 * 将十六进制字符串转换为Uint8Array
 * @param {string} hexString - 十六进制字符串
 * @returns {Uint8Array} - 字节数组
 */
export function hexStringToUint8Array(hexString) {
  // 去除可能存在的"0x"前缀
  let cleanHexString = hexString;
  if (hexString.startsWith('0x') || hexString.startsWith('0X')) {
    cleanHexString = hexString.substring(2);
  }

  return new Uint8Array(cleanHexString.match(/.{1,2}/g).map(byte => parseInt(byte, 16)));
}

/**
 * 解密函数（XOR解密与加密相同）
 * @param {string} hexCipherText - 十六进制格式的密文
 * @param {string} hexKey - 十六进制格式的密钥
 * @returns {string} - 解密后的明文
 */
export function decryptFromHex(hexCipherText, hexKey) {
  // 去除hexKey中的"0x"前缀（如果存在）
  let cleanHexKey = hexKey;
  if (hexKey.startsWith('0x') || hexKey.startsWith('0X')) {
    cleanHexKey = hexKey.substring(2);
  }

  // 将十六进制密钥转换为字节数组
  const keyBytes = new Uint8Array(cleanHexKey.match(/.{1,2}/g).map(byte => parseInt(byte, 16)));

  // 将十六进制密文转换为字节数组
  let cleanCipherText = hexCipherText;
  if (hexCipherText.startsWith('0x') || hexCipherText.startsWith('0X')) {
    cleanCipherText = hexCipherText.substring(2);
  }
  const cipherBytes = new Uint8Array(cleanCipherText.match(/.{1,2}/g).map(byte => parseInt(byte, 16)));

  const cipherLength = cipherBytes.length;
  const keyLength = keyBytes.length;
  const result = new Uint8Array(cipherLength);

  // 执行XOR解密（与加密过程相同）
  for (let i = 0; i < cipherLength; i++) {
    result[i] = cipherBytes[i] ^ keyBytes[i % keyLength];
  }

  // 将结果转换为字符串
  return new TextDecoder().decode(result);
}

/**
 * 使用XOR加密并将结果转换为十六进制字符串
 * @param {string} plainText - 明文字符串
 * @param {string} hexKey - 十六进制格式的密钥
 * @returns {string} - 加密结果的十六进制字符串
 */
export function encryptToHex(plainText, hexKey) {
  const encryptedBytes = vdFnXorEncrypt(plainText, hexKey);
  return uint8ArrayToHexString(encryptedBytes);
}

// 导出函数供模块使用
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        vdFnXorEncrypt,
        encryptToHex,
        uint8ArrayToHexString,
        hexStringToUint8Array,
    };
}