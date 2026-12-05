// 总览页逻辑：调云函数 getOverview，格式化带符号金额与基金清单。
// 周六联调时若云环境未就绪，可把 FALLBACK 换成 overview-payload.json 的内容先验版式。
Page({
  data: {
    heroTitle: '6只核心宽基ETF单日份额净申赎金额',
    heroAmount: 0,
    heroAmountText: '—',
    fundListText: '',
    tradeDate: '',
    generatedAt: '',
    funds: [],
    disclaimer: '',
  },
  onLoad() {
    wx.cloud.callFunction({ name: 'getOverview' })
      .then(res => {
        if (res.result && res.result.ok) this.render(res.result.data)
        else this.renderError()
      })
      .catch(() => this.renderError())
  },
  render(d) {
    const fmt = v => (v >= 0 ? '+' : '') + v.toFixed(2) + ' 亿元'
    this.setData({
      heroTitle: d.hero_title,
      heroAmount: d.hero_amount_yi,
      heroAmountText: fmt(d.hero_amount_yi),
      fundListText: d.funds.map(f => `${f.name} ${f.code}`).join(' · '),
      tradeDate: d.trade_date,
      generatedAt: d.generated_at,
      funds: d.funds.map(f => ({ ...f, netText: fmt(f.net_yi) })),
      disclaimer: d.disclaimer,
    })
  },
  renderError() {
    this.setData({ heroAmountText: '数据暂未取到', disclaimer: '请稍后下拉重试。' })
  },
})
