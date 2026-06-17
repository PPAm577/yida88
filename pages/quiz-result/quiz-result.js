Page({
  data: { result: {} },
  onLoad(options) {
    if (options.r) {
      try {
        const result = JSON.parse(decodeURIComponent(options.r));
        this.setData({ result });
      } catch (e) {}
    }
  },
  goBack() {
    wx.navigateBack({ delta: 2 });
  },
  onShareAppMessage() {
    return {
      title: `我的测试结果是${this.data.result.type}！`,
      path: '/pages/quiz/quiz'
    };
  }
});
