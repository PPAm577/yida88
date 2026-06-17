const { ZODIAC, generateAstro } = require('../../utils/data');

Page({
  data: { zodiacList: ZODIAC, birthday: '', astro: null },

  onBirthdayChange(e) {
    this.setData({ birthday: e.detail.value });
  },

  generateAstro() {
    if (!this.data.birthday) return;
    const astro = generateAstro(this.data.birthday);
    this.setData({ astro });
  },

  reset() {
    this.setData({ birthday: '', astro: null });
  }
});
