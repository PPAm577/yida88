const { QUIZZES, calculateQuiz } = require('../../utils/data');

Page({
  data: { quiz: null, currentQ: 0, answers: [] },

  onLoad(options) {
    const quiz = QUIZZES.find(q => q.id === options.id);
    if (quiz) {
      this.setData({ quiz, answers: new Array(quiz.questions.length).fill(-1) });
    }
  },

  choose(e) {
    const val = parseInt(e.currentTarget.dataset.val);
    const answers = [...this.data.answers];
    answers[this.data.currentQ] = val;
    this.setData({ answers });
  },

  prev() {
    if (this.data.currentQ > 0) this.setData({ currentQ: this.data.currentQ - 1 });
  },

  next() {
    if (this.data.currentQ < this.data.quiz.questions.length - 1) {
      this.setData({ currentQ: this.data.currentQ + 1 });
    }
  },

  submit() {
    const result = calculateQuiz(this.data.quiz.id, this.data.answers);
    if (result) {
      const encoded = encodeURIComponent(JSON.stringify(result));
      wx.navigateTo({ url: `../quiz-result/quiz-result?r=${encoded}` });
    }
  }
});
