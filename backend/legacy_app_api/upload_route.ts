// migrated from frontend app/api/upload/route.ts
// original implemented using fs/promises; kept for reference
const fs = require('fs');
const path = require('path');

module.exports = {
  async post(req, res) {
    try {
      // In Express we expect multipart handled by multer; this is a placeholder
      res.status(501).json({ error: 'migrated placeholder; use multer-powered /api/upload' });
    } catch (error) {
      console.error('Upload migration error:', error);
      res.status(500).json({ error: '上传失败' });
    }
  }
};


