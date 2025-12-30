import crypto from 'crypto';

// 验证微信支付签名
export async function verifyWechatSign(data: any, key: string | undefined): Promise<boolean> {
  if (!key) return false;

  const { sign, ...params } = data;
  
  // 按字母顺序排序参数
  const sortedParams = Object.keys(params)
    .sort()
    .map(k => `${k}=${params[k]}`)
    .join('&');
  
  // 添加密钥
  const stringToSign = `${sortedParams}&key=${key}`;
  
  // 计算签名
  const calculatedSign = crypto
    .createHash('md5')
    .update(stringToSign)
    .digest('hex')
    .toUpperCase();
  
  return calculatedSign === sign;
}

// 验证支付宝签名
export async function verifyAlipaySign(data: any, publicKey: string | undefined): Promise<boolean> {
  if (!publicKey) return false;

  const { sign, sign_type, ...params } = data;
  
  // 按字母顺序排序参数
  const sortedParams = Object.keys(params)
    .sort()
    .map(k => `${k}=${params[k]}`)
    .join('&');
  
  // 验证签名
  const verify = crypto.createVerify('RSA-SHA256');
  verify.update(sortedParams);
  
  return verify.verify(publicKey, sign, 'base64');
}


