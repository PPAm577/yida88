const { drawTarot } = require('../../utils/data');

Page({
  data: { selectedTopic: '', drawing: false, result: null },

  selectTopic(e) {
    this.setData({ selectedTopic: e.currentTarget.dataset.topic });
  },

  drawCards() {
    if (!this.data.selectedTopic) return;
    this.setData({ drawing: true });
    setTimeout(() => {
      const result = drawTarot(this.data.selectedTopic);
      this.setData({ drawing: false, result });
    }, 1500);
  },

  redo() {
    this.setData({ selectedTopic: '', drawing: false, result: null });
  }
});
