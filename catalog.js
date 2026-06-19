// 题库清单 —— 每本书有哪些节，每节有多少题
var CATALOG = {
  "花生逻辑判断600题": {
    "sections": [
      { "id": "练习01", "name": "练习01", "questions": 20, "dataFile": "question_data.js" },
      { "id": "练习02", "name": "练习02", "questions": 20, "dataFile": "all_data.js" },
      { "id": "练习03", "name": "练习03", "questions": 20, "dataFile": "all_data.js" },
      { "id": "练习04", "name": "练习04", "questions": 20, "dataFile": "all_data.js" },
      { "id": "练习05", "name": "练习05", "questions": 20, "dataFile": "all_data.js" },
      { "id": "练习06", "name": "练习06", "questions": 20, "dataFile": "all_data.js" },
      { "id": "练习07", "name": "练习07", "questions": 20, "dataFile": "all_data.js" },
      { "id": "练习08", "name": "练习08", "questions": 20, "dataFile": "all_data.js" },
      { "id": "练习09", "name": "练习09", "questions": 20, "dataFile": "all_data.js" },
      { "id": "练习10", "name": "练习10", "questions": 20, "dataFile": "all_data.js" },
      { "id": "练习11", "name": "练习11", "questions": 20, "dataFile": "all_data.js" },
      { "id": "练习12", "name": "练习12", "questions": 20, "dataFile": "all_data.js" },
      { "id": "练习13", "name": "练习13", "questions": 20, "dataFile": "all_data.js" },
      { "id": "练习14", "name": "练习14", "questions": 20, "dataFile": "all_data.js" },
      { "id": "练习15", "name": "练习15", "questions": 20, "dataFile": "all_data.js" },
      { "id": "练习16", "name": "练习16", "questions": 20, "dataFile": "all_data.js" },
      { "id": "练习17", "name": "练习17", "questions": 20, "dataFile": "all_data.js" },
      { "id": "练习18", "name": "练习18", "questions": 20, "dataFile": "all_data.js" },
      { "id": "练习19", "name": "练习19", "questions": 20, "dataFile": "all_data.js" },
      { "id": "练习20", "name": "练习20", "questions": 20, "dataFile": "all_data.js" },
      { "id": "练习21", "name": "练习21", "questions": 20, "dataFile": "all_data.js" },
      { "id": "练习22", "name": "练习22", "questions": 20, "dataFile": "all_data.js" },
      { "id": "练习23", "name": "练习23", "questions": 20, "dataFile": "all_data.js" },
      { "id": "练习24", "name": "练习24", "questions": 20, "dataFile": "all_data.js" },
      { "id": "练习25", "name": "练习25", "questions": 20, "dataFile": "all_data.js" },
      { "id": "练习26", "name": "练习26", "questions": 20, "dataFile": "all_data.js" },
      { "id": "练习27", "name": "练习27", "questions": 20, "dataFile": "all_data.js" },
      { "id": "练习28", "name": "练习28", "questions": 20, "dataFile": "all_data.js" },
      { "id": "练习29", "name": "练习29", "questions": 20, "dataFile": "all_data.js" },
      { "id": "练习30", "name": "练习30", "questions": 20, "dataFile": "all_data.js" }
    ]
  }
};

// 获取所有书籍名
function getBooks() {
  return Object.keys(CATALOG);
}

// 获取某本书的节列表
function getSections(bookName) {
  var book = CATALOG[bookName];
  return book ? book.sections : [];
}

// 判断某节是否有可用数据
function hasData(bookName, sectionId) {
  var sections = getSections(bookName);
  for (var i = 0; i < sections.length; i++) {
    if (sections[i].id === sectionId) {
      return sections[i].dataFile !== null;
    }
  }
  return false;
}
