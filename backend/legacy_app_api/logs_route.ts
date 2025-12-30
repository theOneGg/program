// migrated from frontend app/api/logs/route.ts
// original implemented Next.js route; kept here for reference
module.exports = {
  async post(req, res) {
    try {
      const errorLog = req.body;
      console.error('Error Log (migrated):', errorLog);
      // simulate async send
      await new Promise(resolve => setTimeout(resolve, 100));
      res.json({ status: 'logged' });
    } catch (e) {
      console.error(e);
      res.status(500).json({ status: 'error' });
    }
  }
};


