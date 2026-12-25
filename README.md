# Panda Pang · 个人网站

多页静态个人网站，包含首页、简历、博客列表与四篇技术文章。纯静态 HTML + CSS + 少量 JavaScript，无需构建工具，可直接部署到 GitHub Pages 或任意静态托管。

## 目录结构

```
personal-site/
├── index.html                        首页（个人介绍、能力地图、精选文章、经历概览）
├── resume.html                       简历（工作经历、项目经历、技能矩阵、获奖成果）
├── blog.html                         博客列表（含领域筛选）
├── bank-core-refactor.html           文章：银行核心系统重构的工程侧记
├── channel-middle-platform.html      文章：渠道中台：功能服务与原子服务
├── redis-lock-seckill.html           文章：Redis 分布式锁与防超卖
├── enterprise-ebank-team.html        文章：企业网银项目带队交付
├── 404.html                          自定义错误页（GitHub Pages 自动识别）
├── robots.txt                        搜索引擎抓取规则
├── sitemap.xml                       站点地图，便于搜索引擎收录
└── assets/
    ├── css/site.css                  全站样式（含亮/暗两套配色）
    ├── js/site.js                    主题切换、导航、筛选、阅读进度、目录高亮
    └── img/
        ├── favicon.svg               站点图标（PP 字样）
        └── og-cover.png              社交分享封面（1200×630）
```

> 所有页面与 `assets` 位于同一目录，直接整体上传即可，无需改动页面间的相对链接。

## 功能说明

- 亮 / 暗主题切换：右上角按钮，选择会记入浏览器本地存储，下次访问自动沿用。
- 移动端导航：窄屏下自动收起为菜单按钮。
- 博客筛选：在博客列表页按「架构与核心 / 中台与微服务 / 高并发 / 协作与交付」筛选文章。
- 文章阅读进度条与右侧目录：进入文章页后随滚动更新，目录会高亮当前小节。
- 回到顶部：页面右下角按钮。

## 本地预览

直接双击 `index.html` 即可在浏览器打开。若浏览器对本地文件有限制，可用任意静态服务器：

```bash
# 任选其一，在 personal-site 目录下执行
python3 -m http.server 8080
# 或
npx serve .
```

然后访问 http://localhost:8080 。

## 部署到 GitHub Pages

GitHub 用户名：`wangyong521`。推荐把仓库命名为 `wangyong521.github.io`，站点地址即为 `https://wangyong521.github.io/`，访问时无需带仓库名。

1. 在 GitHub 新建 Public 空仓库，仓库名填 `wangyong521.github.io`（不要勾选 README 等任何初始化文件）。
2. 把本目录全部文件推送到仓库的 `main` 分支：
   ```bash
   git init
   git add .
   git commit -m "init: personal website"
   git branch -M main
   git remote add origin https://github.com/wangyong521/wangyong521.github.io.git
   git push -u origin main
   ```
3. 仓库 → Settings → Pages，Source 选择 `Deploy from a branch`，Branch 选 `main`、目录选 `/ (root)`，保存。
4. 稍等一两分钟，访问 `https://wangyong521.github.io/`。

> 若仓库改用其他名称（如 `personal-site`），访问地址相应变为 `https://wangyong521.github.io/personal-site/`。页脚的 GitHub 链接已指向 `https://github.com/wangyong521`。

## 说明

- 站点对外统一使用英文名 Panda Pang 展示；中文姓名仅出现在简历页的简历内容中。
- 首页与简历页均包含当前学习经历：中国海洋大学在读硕士。
- 站点内容依据个人简历与技术实践整理，文章中的示例代码仅用于说明思路，非生产原样。
- 页面中的配色、字号、间距集中定义在 `assets/css/site.css` 顶部的 CSS 变量中，改主题只需改这里。
