"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.storage = void 0;
/**
 * 本地存储工具类
 */
exports.storage = {
    /**
     * 设置存储项
     */
    set(key, value) {
        try {
            const serializedValue = JSON.stringify(value);
            localStorage.setItem(key, serializedValue);
        }
        catch (error) {
            console.error('Error saving to localStorage:', error);
        }
    },
    /**
     * 获取存储项
     */
    get(key) {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : null;
        }
        catch (error) {
            console.error('Error reading from localStorage:', error);
            return null;
        }
    },
    /**
     * 移除存储项
     */
    remove(key) {
        try {
            localStorage.removeItem(key);
        }
        catch (error) {
            console.error('Error removing from localStorage:', error);
        }
    },
    /**
     * 清空所有存储
     */
    clear() {
        try {
            localStorage.clear();
        }
        catch (error) {
            console.error('Error clearing localStorage:', error);
        }
    },
    /**
     * 设置会话存储项
     */
    setSession(key, value) {
        try {
            const serializedValue = JSON.stringify(value);
            sessionStorage.setItem(key, serializedValue);
        }
        catch (error) {
            console.error('Error saving to sessionStorage:', error);
        }
    },
    /**
     * 获取会话存储项
     */
    getSession(key) {
        try {
            const item = sessionStorage.getItem(key);
            return item ? JSON.parse(item) : null;
        }
        catch (error) {
            console.error('Error reading from sessionStorage:', error);
            return null;
        }
    }
};
