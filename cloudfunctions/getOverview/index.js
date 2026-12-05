// 云函数 getOverview：返回云数据库 overview 集合里最新一份总览载荷。
// 周六开通云开发后：把 DYNAMIC_CURRENT_ENV 换成实际环境 ID（或保持动态环境），
// 在云开发控制台建集合 overview，并把 overview-payload.json 作为一条文档导入即可联调。
// 之后每日 16:30 由 Muse 侧推送脚本往集合里写新文档（按 trade_date 覆盖），本函数不用改。
const cloud = require('wx-server-sdk')
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })
const db = cloud.database()

exports.main = async () => {
  const res = await db.collection('overview')
    .orderBy('trade_date', 'desc')
    .limit(1)
    .get()
  if (!res.data.length) {
    return { ok: false, error: '暂无数据' }
  }
  return { ok: true, data: res.data[0] }
}
