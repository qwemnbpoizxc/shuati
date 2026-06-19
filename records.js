// 做题记录管理 —— 基于 localStorage
var STORAGE_KEY = 'quiz_records_v1';

// 读取所有记录
function loadRecords() {
  try {
    var raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch(e) {
    return {};
  }
}

// 保存所有记录
function saveRecords(records) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  } catch(e) {
    // localStorage 满了，清理旧记录
    console.warn('存储空间不足，尝试清理旧记录');
  }
}

// 获取某本书某节的记录列表
function getSectionRecords(bookName, sectionId) {
  var records = loadRecords();
  if (!records[bookName]) records[bookName] = {};
  if (!records[bookName][sectionId]) records[bookName][sectionId] = [];
  return records[bookName][sectionId];
}

// 添加一条新记录
function addRecord(bookName, sectionId, scoreCorrect, scoreTotal, answers, totalTime, questionTimes) {
  var records = loadRecords();
  if (!records[bookName]) records[bookName] = {};
  if (!records[bookName][sectionId]) records[bookName][sectionId] = [];

  records[bookName][sectionId].push({
    date: new Date().toISOString(),
    score: '' + scoreCorrect + '/' + scoreTotal,
    correct: scoreCorrect,
    total: scoreTotal,
    answers: answers,
    totalTime: totalTime || 0,           // 总用时（秒）
    questionTimes: questionTimes || {}   // { question_number: seconds }
  });

  // 只保留最近 20 条记录
  if (records[bookName][sectionId].length > 20) {
    records[bookName][sectionId] = records[bookName][sectionId].slice(-20);
  }

  saveRecords(records);
}

// 获取某节的最新成绩（用于首页展示）
function getLatestScore(bookName, sectionId) {
  var list = getSectionRecords(bookName, sectionId);
  if (list.length === 0) return null;
  return list[list.length - 1].score;
}

// 获取某节的完成状态
function getSectionStatus(bookName, sectionId) {
  var list = getSectionRecords(bookName, sectionId);
  return list.length > 0 ? 'completed' : 'new';
}

// 删除某节第N条记录（索引从0开始）
function deleteRecord(bookName, sectionId, index) {
  var records = loadRecords();
  if (!records[bookName] || !records[bookName][sectionId]) return false;
  var list = records[bookName][sectionId];
  if (index < 0 || index >= list.length) return false;
  list.splice(index, 1);
  if (list.length === 0) delete records[bookName][sectionId];
  saveRecords(records);
  return true;
}

// 获取某节的总做题次数
function getAttemptCount(bookName, sectionId) {
  return getSectionRecords(bookName, sectionId).length;
}

// 获取所有错题（跨所有书和节）
function getAllWrongQuestions() {
  var records = loadRecords();
  var wrong = [];
  for (var book in records) {
    for (var section in records[book]) {
      var list = records[book][section];
      if (list.length === 0) continue;
      var last = list[list.length - 1];
      var answers = last.answers || {};
      var qData = (ALL_QUESTIONS && ALL_QUESTIONS[section]) ? ALL_QUESTIONS[section] : [];
      for (var qn in answers) {
        var userAns = answers[qn];
        var question = null;
        for (var i = 0; i < qData.length; i++) {
          if (String(qData[i].question_number) === String(qn)) { question = qData[i]; break; }
        }
        // 未作答(null)和答错都算错题
        if (question && userAns !== question.answer) {
          wrong.push({
            book: book, section: section,
            question: question, userAnswer: userAns, date: last.date
          });
        }
      }
    }
  }
  return wrong;
}

// 移除错题：将该题在最近一次记录中的答案改为正确答案
function removeWrongQuestion(bookName, sectionId, questionNumber, correctAnswer) {
  var records = loadRecords();
  if (!records[bookName] || !records[bookName][sectionId]) return false;
  var list = records[bookName][sectionId];
  if (list.length === 0) return false;
  var last = list[list.length - 1];
  if (!last.answers) last.answers = {};
  last.answers[String(questionNumber)] = correctAnswer;
  // 重新计算分数
  var qData = (ALL_QUESTIONS && ALL_QUESTIONS[sectionId]) ? ALL_QUESTIONS[sectionId] : [];
  var correct = 0;
  for (var qn in last.answers) {
    var ans = last.answers[qn];
    if (ans === null) continue;
    var q = null;
    for (var i = 0; i < qData.length; i++) {
      if (String(qData[i].question_number) === String(qn)) { q = qData[i]; break; }
    }
    if (q && ans === q.answer) correct++;
  }
  last.correct = correct;
  last.score = correct + '/' + last.total;
  saveRecords(records);
  return true;
}

// 收藏管理
var BOOKMARK_KEY = 'quiz_bookmarks_v1';

function loadBookmarks() {
  try { var raw = localStorage.getItem(BOOKMARK_KEY); return raw ? JSON.parse(raw) : {}; }
  catch(e) { return {}; }
}

function saveBookmarks(bm) {
  localStorage.setItem(BOOKMARK_KEY, JSON.stringify(bm));
}

function toggleBookmark(bookName, sectionId, questionNumber) {
  var bm = loadBookmarks();
  var key = bookName + '|' + sectionId;
  if (!bm[key]) bm[key] = [];
  var idx = bm[key].indexOf(questionNumber);
  if (idx >= 0) { bm[key].splice(idx, 1); } else { bm[key].push(questionNumber); }
  saveBookmarks(bm);
  return idx < 0; // true=已收藏, false=已取消
}

function isBookmarked(bookName, sectionId, questionNumber) {
  var bm = loadBookmarks();
  var key = bookName + '|' + sectionId;
  return bm[key] && bm[key].indexOf(questionNumber) >= 0;
}

function getAllBookmarks() {
  var bm = loadBookmarks();
  var result = [];
  for (var key in bm) {
    var parts = key.split('|');
    var bookName = parts[0], sectionId = parts[1];
    var qData = (ALL_QUESTIONS && ALL_QUESTIONS[sectionId]) ? ALL_QUESTIONS[sectionId] : [];
    bm[key].forEach(function(qn){
      for (var i = 0; i < qData.length; i++) {
        if (String(qData[i].question_number) === String(qn)) {
          result.push({ book: bookName, section: sectionId, question: qData[i] });
          break;
        }
      }
    });
  }
  return result;
}

// 格式化秒数为 mm:ss
function formatTime(seconds) {
  if (!seconds || seconds <= 0) return '--';
  var m = Math.floor(seconds / 60);
  var s = Math.floor(seconds % 60);
  return (m > 0 ? m + '分' : '') + s + '秒';
}

// 格式化日期显示
function formatDate(isoStr) {
  var d = new Date(isoStr);
  var pad = function(n){ return n < 10 ? '0'+n : ''+n; };
  return d.getFullYear() + '-' + pad(d.getMonth()+1) + '-' + pad(d.getDate()) +
         ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
}
