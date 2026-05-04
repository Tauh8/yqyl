# 忆启云疗 H5

面向认知障碍老年人的手机端认知训练 Web App 原型。项目为无依赖静态实现，可直接打开 `index.html` 运行。

## 已实现

- 首页、今日训练、任务库、任务准备、训练执行、结果、历史、认知评估、推荐、生理数据、个人信息、照护辅助、帮助页面。
- 品牌名已统一为“忆启云疗”，首页、启动页和顶部标识使用统一的云疗视觉语言。
- 已参考项目 PPT 调整为红粉渐变、深灰强调卡、白色医疗面板的品牌风格；image2 UI 方向板保存在 `assets/generated/yiqi-ui-style-board.png`。
- 新增 image2 拆分素材：`yiqi-logo-mark.png`、`yiqi-care-hero.png`、`yiqi-dashboard-illustration.png`、`yiqi-component-elements.png`，并已接入前端页面。
- 前端实际引用移动端压缩版素材：`yiqi-logo-mark-sm.png`、`yiqi-care-hero-mobile.jpg`、`yiqi-dashboard-illustration-sm.png`、`yiqi-component-elements-mobile.jpg`。
- 状态页新增独立健康监测横幅：`yiqi-vitals-banner-mobile.jpg`。
- 12 类训练模板：日期选择、地图推理、动态图像回忆、照例绘图、拼接、朗读、语义分类、数量比较、购物计算、动态追踪、节奏同步、计划排序。
- 每类训练模板均内置 10 道不重复题目，进入训练时会根据历史完成次数轮换题目。
- 今日计划、任务库、认知评估和推荐页已改为移动端分区列表，减少连续卡片堆叠。
- 本地记录、维度评分、推荐计划、模拟生理数据和适老化偏好均使用 `localStorage` 保存。
- 使用 image2 生成的缺失素材库：`assets/generated/cognitive-training-asset-sheet.png`，并提供 `assets/asset-library.json` 索引。
- TTS 已在代码中配置为阿里云优先：AppKey/AppID 为 `YuYWviZIpqqhAgSa`。阿里云 RESTful TTS 还需要临时 Access Token；不要把 AccessKey Secret 放进前端。

## 阿里云 TTS

应用会优先使用阿里云 TTS，缺少 Token 或请求失败时自动降级到浏览器本机语音。前端不展示语音服务配置，相关参数在 `app.js` 的 `defaultState.settings.aliyun` 中维护。

- 阿里云 AppKey / AppID：`YuYWviZIpqqhAgSa`
- 阿里云 Token：建议由服务端换取临时 Access Token 后注入或下发
- 发音人：默认 `xiaoyun`

## 运行

直接用浏览器打开：

```text
index.html
```

也可以在项目目录启动任意静态服务器后访问。
