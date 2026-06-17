const { QUIZZES } = require('../../utils/data');

Page({
  data: { quizList: QUIZZES },
  goQuiz(e) {
    wx.navigateTo({ url: `../quiz-detail/quiz-detail?id=${e.currentTarget.dataset.id}` });
  }
});
