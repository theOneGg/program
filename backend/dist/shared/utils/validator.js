"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validator = void 0;
/**
 * 验证工具类
 */
exports.validator = {
    /**
     * 验证邮箱
     */
    isEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    },
    /**
     * 验证手机号（中国大陆）
     */
    isPhone(phone) {
        const regex = /^1[3-9]\d{9}$/;
        return regex.test(phone);
    },
    /**
     * 验证密码（至少8位，包含大小写字母和数字）
     */
    isPassword(password) {
        const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{8,}$/;
        return regex.test(password);
    },
    /**
     * 验证URL
     */
    isUrl(url) {
        try {
            new URL(url);
            return true;
        }
        catch {
            return false;
        }
    },
    /**
     * 验证身份证号（中国大陆）
     */
    isIdCard(idCard) {
        const regex = /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/;
        return regex.test(idCard);
    },
    /**
     * 验证金额（两位小数）
     */
    isMoney(money) {
        const regex = /^([1-9]\d*|0)(\.\d{1,2})?$/;
        return regex.test(money);
    }
};
