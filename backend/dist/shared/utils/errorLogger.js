"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorLogger = void 0;
exports.errorLogger = {
    logApiError: (error, url) => {
        console.error(`API Error (${url}):`, error);
        // 这里可以添加错误上报逻辑
    }
};
