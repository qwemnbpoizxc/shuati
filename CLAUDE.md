# 考公刷题小程序

## 项目概述
行测逻辑判断专项练习应用，纯静态 Web App。

## 核心文件
- `index.html` - 首页（选书/选节/历史/错题本/收藏夹入口）
- `app.html` - 刷题页（答题/计时/交卷/收藏）
- `wrongbook.html` - 错题本（所有错题汇总）
- `bookmarks.html` - 收藏夹
- `all_data.js` - 全部题库数据（30节600题，JS格式）
- `catalog.js` - 书籍/节目录
- `records.js` - 做题记录管理（localStorage CRUD）
- `build.py` - 题库构建脚本

## 开发工作流
1. 编辑题目：改 `output/.../structured/section_*.json`
2. 重新构建：`python build.py`
3. 本地测试：`python -m http.server 8080`
4. 部署：Netlify Drop，拖拽 `index.html` 所在目录

## 数据处理流水线
1. PDF → 图片：`extract_images.py`（用 PyMuPDF）
2. 图片 → OCR：`ocr_pages.py`（用 PaddleOCR，支持断点续传）
3. OCR → 结构化：`batch_all.py`（逐节解析题目+答案）
4. 结构化 → 前端数据：`build.py`（合并验证去重）

## 数据结构（all_data.js）
```json
{
  "练习01": [{
    "id": "练习01-Q01",
    "section": "练习01",
    "book": "花生逻辑判断600题",
    "question_number": 1,
    "stem": "题干...<br>提问句",
    "options": {"A": "...", "B": "...", "C": "...", "D": "..."},
    "answer": "A",
    "type": "削弱类——削弱实验",
    "analysis": "解析文字"
  }]
}
```

## 注意事项
- 所有页面用 innerHTML 渲染 stem（支持 <br> 换行）
- 做题记录存 localStorage，格式在 records.js 中定义
- 修改 all_data.js 后浏览器需要 Ctrl+Shift+R 清除缓存
- PaddleOCR 处理时设置 OMP_NUM_THREADS 控制 CPU 占用
- Python 3.8 需要安装 backports.zoneinfo 兼容 paddleocr
