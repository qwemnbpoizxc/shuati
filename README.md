# 考公刷题小程序

行测逻辑判断专项练习，共 30 节 600 题。

## 快速开始

```bash
# 1. 安装依赖
pip install paddleocr PyMuPDF backports.zoneinfo

# 2. 启动本地服务器
python -m http.server 8080

# 3. 浏览器打开
http://localhost:8080
```

## 项目结构

```
刷题小程序/
├── index.html          # 首页（选书/选节）
├── app.html            # 刷题页
├── wrongbook.html      # 错题本
├── bookmarks.html      # 收藏夹
├── all_data.js         # 题库数据（600题，所有页面共享）
├── catalog.js          # 题库目录配置
├── records.js          # 做题记录管理（localStorage）
├── build.py            # 题库构建脚本（验证去重→生成all_data.js）
│
├── batch_all.py        # 批量处理：OCR→解析→入库（处理新PDF用）
├── process_section.py  # 单节处理
├── extract_images.py   # PDF→图片
├── ocr_pages.py        # 图片→OCR文本
│
├── output/
│   └── 花生逻辑判断600题/
│       ├── structured/ # 结构化题库JSON（每节一个文件，可单独编辑）
│       └── ocr/        # OCR原始结果（用于重新解析）
│
└── 题库/
    └── 花生逻辑判断600题/
        ├── 题本.pdf    # 原始扫描PDF
        └── 解析.pdf    # 原始扫描PDF
```

## 新增题库

1. 把新书的 PDF 放到 `题库/新书名/题本.pdf` 和 `题库/新书名/解析.pdf`
2. 运行 OCR 和解析：`python batch_all.py`
3. 更新 `catalog.js` 添加新书的节信息
4. 运行 `python build.py` 重新构建

## 修改题目

编辑 `output/花生逻辑判断600题/structured/section_练习XX.json`，然后运行 `python build.py`。

## 部署

纯静态文件，拖到 Netlify Drop 即可上线。
