const { ZODIAC, generateFortune } = require('../../utils/data');

Page({
  data: {
    zodiacList: ZODIAC,
    selectedZodiac: 0,
    fortuneTab: 0,
    fortune: {}
  },

  onLoad() {
    const saved = wx.getStorageSync('myZodiac');
    const idx = (saved !== '' && saved >= 0) ? saved : 0;
    this.setData({ selectedZodiac: idx });
    this.loadFortune(0);
  },

  selectZodiac(e) {
    const idx = parseInt(e.currentTarget.dataset.idx);
    this.setData({ selectedZodiac: idx });
    getApp().globalData.myZodiac = idx;
    wx.setStorageSync('myZodiac', idx);
    this.loadFortune(this.data.fortuneTab);
  },

  switchTab(e) {
    const tab = parseInt(e.currentTarget.dataset.tab);
    this.setData({ fortuneTab: tab });
    this.loadFortune(tab);
  },

  loadFortune(offset) {
    const fortune = generateFortune(this.data.selectedZodiac, offset);
    this.setData({ fortune });
  }
});
