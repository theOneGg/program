/**
 * 格式化工具类
 */
export const format = {
    /**
     * 格式化金额
     */
    price(price: number): string {
      return `¥${price.toFixed(2)}`;
    },
  
    /**
     * 格式化日期
     */
    date(date: string | Date, format: string = 'YYYY-MM-DD HH:mm'): string {
      const d = new Date(date);
      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      const hours = String(d.getHours()).padStart(2, '0');
      const minutes = String(d.getMinutes()).padStart(2, '0');
      const seconds = String(d.getSeconds()).padStart(2, '0');
  
      return format
        .replace('YYYY', String(year))
        .replace('MM', month)
        .replace('DD', day)
        .replace('HH', hours)
        .replace('mm', minutes)
        .replace('ss', seconds);
    },
  
    /**
     * 格式化手机号
     */
    phoneNumber(phone: string): string {
      return phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2');
    },
  
    /**
     * 格式化文件大小
     */
    fileSize(bytes: number): string {
      if (bytes === 0) return '0 B';
      const k = 1024;
      const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
      const i = Math.floor(Math.log(bytes) / Math.log(k));
      return `${(bytes / Math.pow(k, i)).toFixed(2)} ${sizes[i]}`;
    },
  
    /**
     * 格式化数字（添加千分位）
     */
    numberWithCommas(x: number): string {
      return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    }
  };


