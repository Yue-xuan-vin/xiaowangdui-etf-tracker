// 小汪队持仓跟踪：交易所公开数据查询工具
App({
  onLaunch() {
    wx.cloud.init({
      env: 'YOUR_ENV_ID', // 开通云开发后，把这里换成你的环境 ID
      traceUser: true,
    })
  },
})
