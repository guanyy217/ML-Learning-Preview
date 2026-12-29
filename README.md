<p align="center"><img src="assets/brand-icon.png" alt="机器学习" width="96"></p>

<h1 align="center">机器学习｜互动教学平台</h1>

<p align="center">V3.6.1 · 中文机器学习课程与可视化实验</p>

<p align="center">
  <a href="https://guanyy217.github.io/ML-Learning-Preview/">在线体验</a> ·
  <a href="https://guanyy217.github.io/ML-Learning-Preview/#lab">算法实验室</a> ·
  <a href="docs/VALIDATION_3.6.0.md">代码审查与验证记录</a>
</p>

每章包括 4 节课、8 个练习单元。学完一节，可以点开本节的一个单元练习。进入练习后先读已知条件，需要时对照图或记录，再完成一个明确的判断。答错后可以重试，提交后能查看解题依据与题源。

**课堂练习网址**　https://guanyy217.github.io/ML-Learning-Preview/

GitHub Pages 发布静态页面，使用浏览器本地记录。登录和教师统计由独立服务提供。访问公开网址的学生不会把答案提交给教师。课堂用数据、参考解法和账号名单均不随公开页面发布。

开发请从 [main 分支](https://github.com/guanyy217/ML-Learning-Preview/tree/main) 获取源码。GitHub Pages 从同一版本的静态文件分支 gh-pages 发布。

## 练习与讲解

- 8 章共 512 题，其中课堂核心练习 191 题，拓展练习 321 题。每章的自测从各单元拓展练习中各抽取一题，提交后可逐题回顾。
- 382 道单选、57 道多选、44 道配对、25 道排序和 4 道数值填答。20 道读图题直接显示相关数据图。表格与图片出现在哪道题，就在该题中给出必要条件。
- 258 道练习围绕周志华《机器学习》的章末问题展开，155 道参考 MIT 6.036 和 15.071 的作业，99 道参考其他公开教学资料。一个综合问题可以拆成多个小题。各题的中文情境、题目数据与课堂讲解可能有所调整。部分资料链接指向学习者整理的作业档案。
- 单元地址示例为 [第五章 · 预警任务与评价指标](https://guanyy217.github.io/ML-Learning-Preview/#ml-05-01)。完整的 64 个入口见[课堂索引](docs/VALIDATION_3.6.0.md)。
- 进入某道题后，可以复制浏览器地址发给学生。例如[预警结果的核对](https://guanyy217.github.io/ML-Learning-Preview/#ml-05-01-01)。链接只指定题目，不包含作答内容。退出时回到该题所属的单元。
- 练习记录区分首次作答、订正和查看答案。错题本可重做、手动收藏和移除。原版本的题目含义已有变化，浏览器将本次课程进度单独保存。

## 算法实验

| 实验 | 核心计算 |
| --- | --- |
| 散点与拟合 | 最小二乘、残差与半均方代价 |
| 代价曲面 | 参数空间采样与三维损失曲面 |
| 梯度下降 | 同步偏导更新、代价轨迹与学习率诊断 |
| 多特征回归 | 多变量预测、观测点和预测平面 |
| 非线性特征升维 | 二次特征映射与分离阈值 |
| 多维数据投影 | 坐标投影、标准化、PCA 与解释方差 |

所有公开实验使用教学示例数据，计算在浏览器本地执行；三维视图需要支持 WebGL 的浏览器。

## 技术架构

| 技术 | 用途 |
| --- | --- |
| HTML / CSS | 响应式布局、双侧栏、知识卡片与交互动效 |
| JavaScript（ES2020+） | 页面跳转、答题状态、错题管理和分步引导 |
| Canvas 2D | 散点图、预测线、残差与迭代曲线 |
| Three.js r180 / WebGL | 三维代价曲面、回归平面与升维实验 |
| JavaScript 数值计算 | 最小二乘、梯度下降、标准化、对称协方差矩阵雅可比特征分解 |
| LocalStorage | 访客学习记录、草稿与个性化设置 |
| Node.js 内置测试模块 | 科学算法、答题状态、提示题库与异常数据回归 |
| GitHub Pages | 静态公开体验部署 |
| Cloudflare Workers + D1 | 测试账号会话、权限隔离、服务器判分、学习事件和教师统计 |

## 从源码运行

```bash
git clone https://github.com/guanyy217/ML-Learning-Preview.git
cd ML-Learning-Preview
python -m http.server 8080
```

打开 `http://localhost:8080/`。网页无需 Node 构建或额外 npm 依赖；请使用本地 HTTP 服务，避免 `file://` 下 ES 模块加载限制。

使用 Node.js 20 或更新版本运行测试：

```bash
node cloudflare/build.mjs --api-only
node --test "tests/*.test.*"
```

## 课堂测试版

学生填写学号和姓名，教师填写编号和姓名；只有名单中的匹配身份才可登录。教师可查看学生关卡完成情况、累计提交次数、练习正确率、首次独立答对、错题与查看答案记录。访客与登录账号数据独立存储。

姓名与编号不是保密凭证，仅适用于隔离的功能测试，不能用于真实班级或正式考核。上线前需更换为学校统一身份认证或独立凭证，并为教师账号启用更强验证。不要将真实名单填入源码、提交日志或 GitHub Actions 日志。

部署需 Node.js 24+ 和 Cloudflare 授权：

```bash
npx wrangler login
npx wrangler d1 create ml-learning-demo
# 将返回的数据库 ID 填入 wrangler.toml 的 database_id
npx wrangler d1 migrations apply ml-learning-demo --remote
node cloudflare/build.mjs
npx wrangler deploy
npx wrangler secret put DEMO_ROSTER
```

最后一个命令交互输入仅用于测试的 JSON 名单格式，例如：

```json
[{"role":"student","id":"123456","name":"示例学生"},{"role":"teacher","id":"999","name":"示例教师"}]
```

Worker 使用同源 API 与 HttpOnly 会话 Cookie；数据库保存服务端判分日志，客户端只缓存未同步记录及草稿。当前 D1 测试规模限制为 100 个账号。GitHub Pages 仍仅提供访客体验。

```bash
node --test tests/classroom.test.mjs
```

课堂接口测试使用 Node SQLite 适配 D1 接口，不替代真实 Cloudflare 部署后的端到端验收。

## 仓库结构

| 路径 | 用途 |
| --- | --- |
| `index.html` / `styles.css` | 页面入口、布局与设计系统 |
| `app.js` | 路由、课程、学习概览与数据管理 |
| `quiz.js` / `exam.js` | 练习交互与考核体验 |
| `catalog.js` / `hints.js` | 公开题库与分级提示 |
| `lab.js` / `core/lab-model.js` | 实验交互、实验模型及参数诊断 |
| `core/science.js` / `core/scene3d.js` | 数值计算与三维渲染 |
| `core/state.js` / `core/quiz-state.js` / `core/guide.js` | 本地状态、答题会话与分步引导 |
| `assets/` | 项目图标 |
| `teacher.html` / `teacher.js` / `teacher.css` | 独立教师端与学习记录查询 |
| `cloudflare/` / `wrangler.toml` | 课堂 API、数据库迁移及发布配置 |
| `tests/` | 可独立运行的公开回归测试 |
| `design/` | 历史设计样例与隔离的错题本验收页 |
| `vendor/` | 第三方 Three.js 及许可证 |

## 验证与使用边界

公开版的练习答案随题库一起发布，仅用于学习反馈，不可作为防作弊考核系统。访客学习记录保存在当前浏览器，清除站点数据或更换设备可能丢失记录；体验卷不提交教师，不计入课堂成绩。

当前练习按第 3 版记录进度。旧版本的访客进度保留在浏览器原有存储项。若要演示教师端，请按上方说明另行启动课堂服务。

## 资料来源

本课以周志华《机器学习》（清华大学出版社，2016）及 MIT 6.036、15.071 部分作业为主要练习参考。教材题号用于定位原书知识点。作者书目页不提供完整题面。

| 其他资料 | 改编题数 | 资料标示的许可 |
| --- | --- | --- |
| Google 机器学习速成课程 | 25 | CC BY 4.0 |
| INRIA scikit-learn 在线课程 | 30 | CC BY 4.0 |
| 微软 ML for Beginners | 25 | MIT |
| 微软 AI for Beginners | 13 | MIT |
| Hugging Face 深度强化学习课程 | 6 | Apache-2.0 |

各题提交后可展开查看具体来源。Three.js r180 与 OrbitControls 沿用其 [MIT 许可证](vendor/THREE-LICENSE.txt)。本仓库未发布第一方源码的通用开源许可证。
