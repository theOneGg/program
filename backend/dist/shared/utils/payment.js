"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifyWechatSign = verifyWechatSign;
exports.verifyAlipaySign = verifyAlipaySign;
const crypto_1 = __importDefault(require("crypto"));
// 验证微信支付签名
async function verifyWechatSign(data, key) {
    if (!key)
        return false;
    const { sign, ...params } = data;
    // 按字母顺序排序参数
    const sortedParams = Object.keys(params)
        .sort()
        .map(k => `${k}=${params[k]}`)
        .join('&');
    // 添加密钥
    const stringToSign = `${sortedParams}&key=${key}`;
    // 计算签名
    const calculatedSign = crypto_1.default
        .createHash('md5')
        .update(stringToSign)
        .digest('hex')
        .toUpperCase();
    return calculatedSign === sign;
}
// 验证支付宝签名
async function verifyAlipaySign(data, publicKey) {
    if (!publicKey)
        return false;
    const { sign, sign_type, ...params } = data;
    // 按字母顺序排序参数
    const sortedParams = Object.keys(params)
        .sort()
        .map(k => `${k}=${params[k]}`)
        .join('&');
    // 验证签名
    const verify = crypto_1.default.createVerify('RSA-SHA256');
    verify.update(sortedParams);
    return verify.verify(publicKey, sign, 'base64');
}
