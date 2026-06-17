App({
  onLaunch() {
    // 尝试读取用户已选星座
    try {
      const zodiac = wx.getStorageSync('myZodiac');
      if (zodiac) this.globalData.myZodiac = zodiac;
    } catch (e) {}
  },
  globalData: {
    myZodiac: -1
  }
});
