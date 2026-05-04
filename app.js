(function () {
  "use strict";

  const app = document.querySelector("#app");
  const storageKey = "cognitive_h5_state_v1";
  const appName = "忆启云疗";
  const appTagline = "认知症数字疗法赋能老年健康智慧化守护体系";
  const today = new Date();
  const todayText = today.toLocaleDateString("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "long",
  });

  const dimensions = [
    "定向力",
    "记忆力",
    "视空间能力",
    "语言能力",
    "计算力",
    "注意力",
    "执行力",
  ];

  const iconPaths = {
    arrowLeft: '<path d="M15 18l-6-6 6-6"/><path d="M21 12H9"/>',
    volume: '<path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/>',
    home: '<path d="m3 11 9-8 9 8"/><path d="M5 10v10h5v-6h4v6h5V10"/>',
    brain: '<path d="M9 4a4 4 0 0 0-4 4 4 4 0 0 0 1 7.7V18a3 3 0 0 0 5.2 2"/><path d="M15 4a4 4 0 0 1 4 4 4 4 0 0 1-1 7.7V18a3 3 0 0 1-5.2 2"/><path d="M12 4v17"/><path d="M8 9h2"/><path d="M14 9h2"/><path d="M8 14h2"/><path d="M14 14h2"/>',
    chart: '<path d="M4 19V5"/><path d="M4 19h16"/><path d="M8 16v-5"/><path d="M12 16V8"/><path d="M16 16v-8"/>',
    heart: '<path d="M20.8 8.7c0 5.4-8.8 10.3-8.8 10.3S3.2 14.1 3.2 8.7A4.7 4.7 0 0 1 12 6.3a4.7 4.7 0 0 1 8.8 2.4Z"/>',
    user: '<path d="M20 21a8 8 0 0 0-16 0"/><circle cx="12" cy="8" r="4"/>',
    play: '<path d="M8 5v14l11-7-11-7Z"/>',
    history: '<path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/><path d="M12 7v6l4 2"/>',
    spark: '<path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2Z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z"/>',
    image: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8" cy="10" r="1.5"/><path d="m21 15-5-5L5 19"/>',
    help: '<path d="M9.1 9a3 3 0 1 1 5.8 1c-.5 1.3-1.9 1.8-2.5 2.8-.2.4-.3.8-.3 1.2"/><circle cx="12" cy="18" r=".7"/><circle cx="12" cy="12" r="9"/>',
    refresh: '<path d="M20 7v5h-5"/><path d="M4 17v-5h5"/><path d="M18 9a7 7 0 0 0-11.7-2.6L4 9"/><path d="M6 15a7 7 0 0 0 11.7 2.6L20 15"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    moon: '<path d="M21 14.5A8.5 8.5 0 0 1 9.5 3 7 7 0 1 0 21 14.5Z"/>',
    activity: '<path d="M22 12h-4l-3 8-6-16-3 8H2"/>',
    droplet: '<path d="M12 2s6 6.2 6 11a6 6 0 0 1-12 0c0-4.8 6-11 6-11Z"/>',
    walk: '<path d="M13 4a2 2 0 1 0-4 0 2 2 0 0 0 4 0Z"/><path d="m10 7-2 5-4 2"/><path d="m10 7 4 3 3 1"/><path d="m8 12 4 3v5"/><path d="m12 15-4 5"/>',
    map: '<path d="m9 18-6 3V6l6-3 6 3 6-3v15l-6 3-6-3Z"/><path d="M9 3v15"/><path d="M15 6v15"/>',
    cloud: '<path d="M18 18H8a5 5 0 1 1 1.1-9.9A6 6 0 0 1 20 11.5 3.5 3.5 0 0 1 18 18Z"/><path d="M12 9v6"/><path d="M9 12h6"/>',
  };

  function icon(name, className = "icon") {
    const paths = iconPaths[name] || iconPaths.spark;
    return `<svg class="${className}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`;
  }

  const memoryAssets = [
    { id: "redCircle", label: "红色圆形", className: "red-circle" },
    { id: "blueSquare", label: "蓝色方形", className: "blue-square" },
    { id: "greenStar", label: "绿色星形", className: "green-star" },
    { id: "yellowMoon", label: "黄色月形", className: "yellow-moon" },
    { id: "purpleFlower", label: "紫色花形", className: "purple-flower" },
  ];

  function memoryToken(item, asButton = false) {
    const tag = asButton ? "button" : "span";
    const attrs = asButton ? `data-memory="${item.id}" aria-label="${item.label}"` : `aria-label="${item.label}"`;
    return `<${tag} class="memory-token ${item.className}" ${attrs}><span class="memory-symbol"></span></${tag}>`;
  }

  const taskBank = [
    {
      id: "date",
      dimension: "定向力",
      title: "日期选择",
      type: "date",
      goal: "通过日历选择今天的正确日期。",
      operation: "看清今天日期，点击正确的日期卡片。",
      need: ["点击"],
      maxScore: 1,
      levels: { L1: "基础日期识别" },
      minutes: 2,
    },
    {
      id: "map",
      dimension: "定向力",
      title: "2D地图拓扑推理",
      type: "map",
      goal: "在社区地图中判断方向或规划路线。",
      operation: "根据提示点击方向或按顺序点击路口。",
      need: ["点击", "地图"],
      maxScore: 1,
      levels: {
        L1: "判断邮局在银行的哪个方向",
        L2: "从家到医院，按顺序点击经过的位置",
        L3: "从超市到医院，避开施工路口规划路线",
      },
      minutes: 4,
    },
    {
      id: "memory",
      dimension: "记忆力",
      title: "动态图像回忆",
      type: "memory",
      goal: "记住出现过的图像顺序，再按顺序复现。",
      operation: "先观察，图像消失后按刚才的顺序点击。",
      need: ["记忆", "点击"],
      maxScore: 2,
      levels: { L1: "3个动态图像", L2: "4个动态图像", L3: "5个动态图像" },
      minutes: 4,
    },
    {
      id: "draw",
      dimension: "视空间能力",
      title: "照例绘图",
      type: "draw",
      goal: "照着例图在空白区域指触绘画。",
      operation: "用手指在右侧画布上画出例图。",
      need: ["绘画", "人工复核"],
      maxScore: 3,
      levels: {
        L1: "简单几何图形",
        L2: "复杂几何图形",
        L3: "房子或时钟简笔画",
      },
      minutes: 5,
    },
    {
      id: "puzzle",
      dimension: "视空间能力",
      title: "碎片化零件拼接",
      type: "puzzle",
      goal: "把零件拖动到正确位置，复原指定结构。",
      operation: "拖动下方碎片到上方空位。",
      need: ["拖拽"],
      maxScore: 1,
      levels: { L1: "平面简单图形", L2: "多部件结构", L3: "立体复杂结构" },
      minutes: 5,
    },
    {
      id: "read",
      dimension: "语言能力",
      title: "朗读卡片",
      type: "read",
      goal: "朗读卡片内容，并回答一个生活问题。",
      operation: "点击开始录音，朗读并说出答案。",
      need: ["麦克风", "语音"],
      maxScore: 2,
      levels: {
        L1: "今天是什么天气？今天早饭吃了什么？",
        L2: "昨晚是几点睡觉的？睡得好吗？",
        L3: "说一说今天最想完成的一件事。",
      },
      minutes: 4,
    },
    {
      id: "semantic",
      dimension: "语言能力",
      title: "语义分类挑战",
      type: "semantic",
      goal: "在规定时间内说出或输入尽可能多的同类词语。",
      operation: "说出或输入食物、家具、建筑等类别名词。",
      need: ["语音", "计时"],
      maxScore: 3,
      levels: { L1: "60秒内", L2: "50秒内", L3: "40秒内" },
      minutes: 4,
    },
    {
      id: "money",
      dimension: "计算力",
      title: "数量比较",
      type: "money",
      goal: "比较几个钱包里的金额，找出钱最多的一组。",
      operation: "计算每组金额后点击序号。",
      need: ["计算", "点击"],
      maxScore: 1,
      levels: { L1: "3项以内小金额", L2: "5项左右中等金额", L3: "8项左右较大金额" },
      minutes: 4,
    },
    {
      id: "shopping",
      dimension: "计算力",
      title: "模拟购物场景",
      type: "shopping",
      goal: "在购物场景中计算总价或找零。",
      operation: "读题后输入答案。",
      need: ["计算", "输入"],
      maxScore: 1,
      levels: {
        L1: "3个苹果单价5元，总价多少？",
        L2: "2个苹果单价5元，3个香蕉单价7元，总价多少？",
        L3: "总价31元，付40元，应该找回多少钱？",
      },
      minutes: 4,
    },
    {
      id: "tracking",
      dimension: "注意力",
      title: "动态追踪",
      type: "tracking",
      goal: "快速点击屏幕上出现的目标图形。",
      operation: "只点击红色圆形，其他图形不要点。",
      need: ["点击", "计时"],
      maxScore: 5,
      levels: { L1: "60秒", L2: "45秒", L3: "30秒并加入干扰" },
      minutes: 3,
    },
    {
      id: "rhythm",
      dimension: "注意力",
      title: "节奏同步任务",
      type: "rhythm",
      goal: "跟随节奏点击按钮，训练持续注意和反应。",
      operation: "按钮亮起时点击，尽量跟上节奏。",
      need: ["声音", "计时"],
      maxScore: 5,
      levels: { L1: "慢速节奏", L2: "中速节奏", L3: "快速节奏" },
      minutes: 3,
    },
    {
      id: "plan",
      dimension: "执行力",
      title: "计划排序训练",
      type: "planning",
      goal: "把生活任务步骤按正确顺序排好。",
      operation: "拖动步骤卡片，按先后顺序排列。",
      need: ["拖拽"],
      maxScore: 2,
      levels: { L1: "单线程任务", L2: "双线程任务", L3: "加入突发状况" },
      minutes: 5,
    },
  ];

  const questionPools = {
    date: [
      { prompt: "请选出今天是几号。", offsets: [-1, 0, 1] },
      { prompt: "看一看日历，点今天的日期。", offsets: [-2, 0, 2] },
      { prompt: "今天是本月哪一天？", offsets: [-3, 0, 1] },
      { prompt: "请找到今天的正确日期。", offsets: [-1, 0, 3] },
      { prompt: "今天不是昨天，也不是明天，请点今天。", offsets: [-1, 0, 1] },
      { prompt: "请根据屏幕日期选择今天。", offsets: [-4, 0, 2] },
      { prompt: "请在三个日期里选出今天。", offsets: [-2, 0, 1] },
      { prompt: "今天几号？请点一下。", offsets: [-1, 0, 4] },
      { prompt: "请确认今天的日历日期。", offsets: [-3, 0, 3] },
      { prompt: "请选出今天对应的日期卡片。", offsets: [-2, 0, 2] },
    ],
    map: [
      { prompt: "邮局在银行的哪个方向？", mode: "direction", answer: "东南" },
      { prompt: "医院在家的哪个方向？", mode: "direction", answer: "东北" },
      { prompt: "超市在邮局的哪个方向？", mode: "direction", answer: "东北" },
      { prompt: "公园在医院的哪个方向？", mode: "direction", answer: "西南" },
      { prompt: "药店在路口的哪个方向？", mode: "direction", answer: "东南" },
      { prompt: "从家到医院，请按顺序点击：家、银行、医院。", mode: "path", path: ["家", "银行", "医院"] },
      { prompt: "从超市到医院，请按顺序点击：超市、邮局、医院。", mode: "path", path: ["超市", "邮局", "医院"] },
      { prompt: "从公园到银行，请按顺序点击：公园、邮局、银行。", mode: "path", path: ["公园", "邮局", "银行"] },
      { prompt: "从药店回家，请按顺序点击：药店、路口、家。", mode: "path", path: ["药店", "路口", "家"] },
      { prompt: "从医院去超市，请按顺序点击：医院、银行、超市。", mode: "path", path: ["医院", "银行", "超市"] },
    ],
    memory: [
      ["redCircle", "blueSquare", "greenStar", "yellowMoon", "purpleFlower"],
      ["blueSquare", "greenStar", "redCircle", "purpleFlower", "yellowMoon"],
      ["greenStar", "yellowMoon", "blueSquare", "redCircle", "purpleFlower"],
      ["yellowMoon", "redCircle", "purpleFlower", "greenStar", "blueSquare"],
      ["purpleFlower", "blueSquare", "yellowMoon", "greenStar", "redCircle"],
      ["redCircle", "greenStar", "purpleFlower", "blueSquare", "yellowMoon"],
      ["blueSquare", "yellowMoon", "redCircle", "greenStar", "purpleFlower"],
      ["greenStar", "redCircle", "blueSquare", "purpleFlower", "yellowMoon"],
      ["yellowMoon", "purpleFlower", "greenStar", "redCircle", "blueSquare"],
      ["purpleFlower", "redCircle", "yellowMoon", "blueSquare", "greenStar"],
    ].map((sequence, index) => ({ prompt: `请记住第 ${index + 1} 组图像顺序。`, sequence })),
    draw: [
      { prompt: "请照着例图画圆形和三角形。", label: "圆形和三角形", type: "circleTriangle" },
      { prompt: "请照着例图画两个重叠方形。", label: "重叠方形", type: "overlapSquares" },
      { prompt: "请照着例图画一座小房子。", label: "小房子", type: "house" },
      { prompt: "请照着例图画一个时钟。", label: "时钟", type: "clock" },
      { prompt: "请照着例图画一朵小花。", label: "小花", type: "flower" },
      { prompt: "请照着例图画一棵小树。", label: "小树", type: "tree" },
      { prompt: "请照着例图画一个信封。", label: "信封", type: "envelope" },
      { prompt: "请照着例图画一只杯子。", label: "杯子", type: "cup" },
      { prompt: "请照着例图画一颗五角星。", label: "五角星", type: "star" },
      { prompt: "请照着例图画一个太阳。", label: "太阳", type: "sun" },
    ],
    puzzle: [
      { prompt: "请拼出一个四色方块。", pieces: ["红角", "黄角", "蓝角", "绿角"] },
      { prompt: "请拼出一座小房子。", pieces: ["屋顶", "墙面", "门", "窗户"] },
      { prompt: "请拼出一棵树。", pieces: ["树冠", "树干", "草地", "太阳"] },
      { prompt: "请拼出一个信封。", pieces: ["上盖", "左边", "右边", "底边"] },
      { prompt: "请拼出一只茶杯。", pieces: ["杯口", "杯身", "把手", "杯底"] },
      { prompt: "请拼出一个时钟。", pieces: ["表盘", "时针", "分针", "刻度"] },
      { prompt: "请拼出一朵花。", pieces: ["花心", "花瓣", "花茎", "叶子"] },
      { prompt: "请拼出一个购物袋。", pieces: ["袋身", "提手", "苹果", "面包"] },
      { prompt: "请拼出一个路牌。", pieces: ["牌面", "箭头", "支杆", "底座"] },
      { prompt: "请拼出一个药盒。", pieces: ["盒盖", "盒身", "标签", "药片"] },
    ],
    read: [
      "请朗读：今天的天气怎么样？早饭吃了什么？",
      "请朗读：昨晚几点睡觉？睡得好吗？",
      "请朗读：今天准备先做哪一件事？",
      "请朗读：请说出家里一个常用电器。",
      "请朗读：如果口渴了，你会先做什么？",
      "请朗读：今天有没有出门散步？",
      "请朗读：请说出一种你喜欢的水果。",
      "请朗读：如果忘记关灯，可以请谁帮忙？",
      "请朗读：请描述一下现在的心情。",
      "请朗读：今天完成训练后想休息还是听音乐？",
    ].map((prompt) => ({ prompt })),
    semantic: [
      { category: "食物", seconds: { L1: 60, L2: 50, L3: 40 } },
      { category: "水果", seconds: { L1: 60, L2: 50, L3: 40 } },
      { category: "家具", seconds: { L1: 60, L2: 50, L3: 40 } },
      { category: "衣物", seconds: { L1: 60, L2: 50, L3: 40 } },
      { category: "交通工具", seconds: { L1: 60, L2: 50, L3: 40 } },
      { category: "厨房用品", seconds: { L1: 60, L2: 50, L3: 40 } },
      { category: "动物", seconds: { L1: 60, L2: 50, L3: 40 } },
      { category: "城市地点", seconds: { L1: 60, L2: 50, L3: 40 } },
      { category: "运动项目", seconds: { L1: 60, L2: 50, L3: 40 } },
      { category: "节日用品", seconds: { L1: 60, L2: 50, L3: 40 } },
    ],
    money: [
      [[5, 10, 1], [20, 1], [10, 10]],
      [[10, 10, 5], [20, 10], [5, 5, 5, 5]],
      [[50, 10], [20, 20, 10, 5], [100]],
      [[1, 1, 5, 10], [20, 20], [50, 1]],
      [[100, 20], [50, 50, 10], [20, 20, 20, 20]],
      [[10, 10, 10], [20, 5, 5], [50], [1, 1, 1, 1]],
      [[50, 20], [100], [20, 20, 20], [10, 10, 10, 10]],
      [[5, 5, 5, 5], [10, 20], [50, 10], [100, 1]],
      [[20, 20, 5], [50], [10, 10, 10, 10, 10], [100]],
      [[100, 50], [50, 50, 20], [20, 20, 20, 20], [100, 10]],
    ].map((wallets) => ({ wallets })),
    shopping: [
      { prompt: "3个苹果，单价5元，一共多少元？", answer: 15 },
      { prompt: "2个包子，单价3元，一共多少元？", answer: 6 },
      { prompt: "1袋米12元，2袋一共多少元？", answer: 24 },
      { prompt: "2个苹果单价5元，3根香蕉单价7元，一共多少元？", answer: 31 },
      { prompt: "买牛奶8元、面包6元、鸡蛋10元，一共多少元？", answer: 24 },
      { prompt: "买青菜4元、豆腐3元、鱼18元，一共多少元？", answer: 25 },
      { prompt: "总价31元，付40元，应该找回多少钱？", answer: 9 },
      { prompt: "总价24元，付50元，应该找回多少钱？", answer: 26 },
      { prompt: "买药18元，付20元，应该找回多少钱？", answer: 2 },
      { prompt: "总价37元，付50元，应该找回多少钱？", answer: 13 },
    ],
    tracking: [
      "只点击红色圆形，蓝色方形不要点。",
      "看到红色圆形就点一下。",
      "请找出所有红色圆形。",
      "红色圆形是目标，其他图形不要碰。",
      "保持专心，只点圆形目标。",
      "请快速点击红色圆形。",
      "看到蓝色方形时先停一下。",
      "这一轮仍然只点红色圆形。",
      "请按提示完成目标追踪。",
      "红色圆形出现时，请轻轻点击。",
    ].map((prompt) => ({ prompt })),
    rhythm: [
      { prompt: "按钮亮起时点击，跟随慢节奏。", interval: 1150 },
      { prompt: "按钮亮起时点击，像轻轻拍桌子。", interval: 1050 },
      { prompt: "按钮亮起时点击，保持均匀节奏。", interval: 950 },
      { prompt: "跟着中等速度点击。", interval: 850 },
      { prompt: "这次稍快一点，注意只在亮起时点。", interval: 760 },
      { prompt: "听到提示后，跟随画面节奏。", interval: 1000 },
      { prompt: "请连续跟上12次亮起。", interval: 900 },
      { prompt: "先看按钮，再轻轻点击。", interval: 1100 },
      { prompt: "保持手指放松，按节奏点击。", interval: 800 },
      { prompt: "完成这一组节奏同步。", interval: 700 },
    ],
    planning: [
      { prompt: "请排序：煮玉米粥。", steps: ["点火", "加水", "放玉米糁", "搅拌防糊"] },
      { prompt: "请排序：早上洗漱。", steps: ["拿牙刷", "挤牙膏", "刷牙", "漱口"] },
      { prompt: "请排序：出门买菜。", steps: ["拿钥匙", "带购物袋", "去菜店", "付款回家"] },
      { prompt: "请排序：服药提醒。", steps: ["看药盒", "确认时间", "倒温水", "按量服药"] },
      { prompt: "请排序：烙饼和煮鸡蛋。", steps: ["烧水", "和面", "醒面", "放鸡蛋煮8分钟", "擀饼", "烙饼", "冷水降温"] },
      { prompt: "请排序：整理衣物。", steps: ["收衣服", "分上衣裤子", "叠整齐", "放进衣柜"] },
      { prompt: "请排序：泡一杯茶。", steps: ["烧水", "放茶叶", "倒热水", "等待片刻"] },
      { prompt: "请排序：炖土豆烧肉。", steps: ["切肉", "爆炒", "加水炖", "放土豆", "发现盐少了", "改用酱油调味", "收汁"] },
      { prompt: "请排序：接待客人。", steps: ["开门问好", "请客人坐下", "倒水", "聊天"] },
      { prompt: "请排序：睡前准备。", steps: ["关电视", "洗漱", "检查门窗", "上床休息"] },
    ],
  };

  const defaultState = {
    hasSeenPrivacy: false,
    settings: {
      font: "normal",
      voice: true,
      simple: true,
      ttsProvider: "aliyun",
      aliyun: {
        appKey: "YuYWviZIpqqhAgSa",
        token: "",
        voice: "xiaoyun",
        format: "mp3",
        sampleRate: 16000,
        speechRate: -120,
        pitchRate: -20,
        volume: 70,
      },
    },
    profile: {
      name: "王奶奶",
      age: 72,
      gender: "女",
      stage: "轻度认知障碍",
      nickname: "王奶奶",
      contact: "女儿 138****2468",
      reminder: "09:30",
      target: "每天完成3个训练",
      allowHard: false,
    },
    records: [],
    plan: null,
    lastResult: null,
  };

  let state = loadState();
  let currentTraining = null;
  let activeTimers = [];

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || "null");
      return saved ? mergeState(defaultState, saved) : seedState();
    } catch (error) {
      return seedState();
    }
  }

  function mergeState(base, saved) {
    return {
      ...base,
      ...saved,
      settings: {
        ...base.settings,
        ...(saved.settings || {}),
        aliyun: { ...base.settings.aliyun, ...((saved.settings || {}).aliyun || {}) },
      },
      profile: { ...base.profile, ...(saved.profile || {}) },
      records: Array.isArray(saved.records) ? saved.records : [],
    };
  }

  function seedState() {
    const seeded = JSON.parse(JSON.stringify(defaultState));
    const demo = [
      ["记忆力", "动态图像回忆", "memory", "L1", 2, 2, -1],
      ["注意力", "动态追踪", "tracking", "L1", 4, 5, -1],
      ["计算力", "数量比较", "money", "L1", 1, 1, -2],
      ["语言能力", "朗读卡片", "read", "L1", 1, 2, -3],
      ["执行力", "计划排序训练", "plan", "L1", 1, 2, -4],
      ["视空间能力", "照例绘图", "draw", "L1", 2, 3, -5],
      ["定向力", "日期选择", "date", "L1", 1, 1, -6],
    ];
    seeded.records = demo.map(([dimension, taskTitle, taskId, level, score, maxScore, offset], index) => {
      const d = new Date();
      d.setDate(d.getDate() + offset);
      return {
        id: `demo-${index}`,
        taskId,
        taskTitle,
        dimension,
        level,
        score,
        maxScore,
        normalized: Math.round((score / maxScore) * 100),
        status: taskId === "draw" ? "待复核" : "已完成",
        duration: 80 + index * 18,
        detail: "演示记录",
        createdAt: d.toISOString(),
      };
    });
    saveState(seeded);
    return seeded;
  }

  function saveState(nextState = state) {
    localStorage.setItem(storageKey, JSON.stringify(nextState));
  }

  function setFontScale() {
    const scale = state.settings.font === "large" ? 1.14 : state.settings.font === "xlarge" ? 1.26 : 1;
    document.documentElement.style.setProperty("--font-scale", String(scale));
  }

  function clearTimers() {
    activeTimers.forEach((timer) => {
      clearTimeout(timer);
      clearInterval(timer);
    });
    activeTimers = [];
  }

  function go(path) {
    location.hash = path.startsWith("#") ? path : `#${path}`;
  }

  function currentRoute() {
    return location.hash.replace(/^#/, "") || "/splash";
  }

  function byId(id) {
    return taskBank.find((task) => task.id === id);
  }

  function levelLabel(level) {
    return level === "L1" ? "简单" : level === "L2" ? "中等" : "较难";
  }

  function selectQuestion(taskId, level) {
    const pool = questionPools[taskId] || [];
    if (!pool.length) return {};
    const completed = state.records.filter((record) => record.taskId === taskId).length;
    const offset = level === "L1" ? 0 : level === "L2" ? 3 : 6;
    return pool[(completed + offset) % pool.length];
  }

  function questionTitle(question) {
    if (!question) return "";
    return question.prompt || question.label || question.category || "";
  }

  function memoryAsset(id) {
    return memoryAssets.find((item) => item.id === id) || memoryAssets[0];
  }

  function availableLevels(task) {
    return Object.keys(task.levels);
  }

  function recommendedLevel(task) {
    const dimScore = dimensionScores()[task.dimension]?.score ?? 70;
    const vitals = getVitals();
    if (vitals.sleepQuality === "偏低" || vitals.heartStatus !== "平稳") return "L1";
    if (dimScore >= 86 && state.profile.allowHard && task.levels.L3) return "L3";
    if (dimScore >= 72 && task.levels.L2) return "L2";
    return "L1";
  }

  function getVitals() {
    const hour = new Date().getHours();
    const sleepHours = 5.8;
    const heart = hour < 10 ? 86 : 78;
    return {
      sleep: `${sleepHours}小时`,
      sleepQuality: sleepHours < 6.5 ? "偏低" : "良好",
      heart,
      heartStatus: heart > 100 || heart < 55 ? "需关注" : "平稳",
      oxygen: 97,
      activity: hour < 12 ? "轻量活动" : "正常活动",
      source: "演示模拟",
      device: "FutureBand S1",
      connected: "未接入",
      updatedAt: new Date().toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" }),
    };
  }

  function dimensionScores() {
    const scores = {};
    dimensions.forEach((dimension, index) => {
      scores[dimension] = {
        score: 62 + index * 4,
        count: 0,
        trend: index % 3 === 0 ? "需关注" : index % 3 === 1 ? "稳定" : "提升",
      };
    });

    const cutoff = Date.now() - 14 * 24 * 60 * 60 * 1000;
    dimensions.forEach((dimension) => {
      const records = state.records
        .filter((record) => record.dimension === dimension && new Date(record.createdAt).getTime() >= cutoff)
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      if (!records.length) return;
      let weightTotal = 0;
      let weighted = 0;
      records.forEach((record, index) => {
        const weight = Math.max(0.4, 1 - index * 0.08);
        weighted += record.normalized * weight;
        weightTotal += weight;
      });
      const score = Math.round(weighted / weightTotal);
      const prev = records[1]?.normalized ?? score;
      scores[dimension] = {
        score,
        count: records.length,
        trend: score >= prev + 4 ? "提升" : score <= prev - 5 ? "需关注" : "稳定",
      };
    });
    return scores;
  }

  function recommendPlan() {
    const scores = dimensionScores();
    const vitals = getVitals();
    const sortedDimensions = [...dimensions].sort((a, b) => scores[a].score - scores[b].score);
    const picked = [];
    sortedDimensions.forEach((dimension) => {
      const candidates = taskBank.filter((task) => task.dimension === dimension);
      const task = candidates.find((item) => !picked.some((p) => p.id === item.id)) || candidates[0];
      if (task && picked.length < 5) {
        const level = recommendedLevel(task);
        picked.push({
          id: task.id,
          level,
          reason:
            scores[dimension].score < 68
              ? `今天轻轻练一练${dimension}`
              : vitals.sleepQuality === "偏低"
                ? "昨晚睡眠偏少，先做轻量训练"
                : `保持${dimension}的训练节奏`,
        });
      }
    });
    return picked.slice(0, vitals.sleepQuality === "偏低" ? 3 : 4);
  }

  function ensurePlan() {
    const key = today.toISOString().slice(0, 10);
    if (!state.plan || state.plan.date !== key) {
      state.plan = {
        date: key,
        items: recommendPlan().map((item) => ({ ...item, status: "未开始" })),
      };
      saveState();
    }
    return state.plan;
  }

  function planProgress() {
    const plan = ensurePlan();
    const done = plan.items.filter((item) => item.status === "已完成").length;
    return { done, total: plan.items.length, percent: plan.items.length ? Math.round((done / plan.items.length) * 100) : 0 };
  }

  let activeAudio = null;
  let hasShownTtsFallback = false;

  function cleanSpeechText(text) {
    return String(text || "")
      .replace(/<[^>]+>/g, "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 300);
  }

  function speak(text) {
    const cleanText = cleanSpeechText(text);
    if (!state.settings.voice || !cleanText) return;
    if (state.settings.ttsProvider === "aliyun") {
      speakWithAliyun(cleanText).catch(() => {
        if (!hasShownTtsFallback) {
          toast("阿里云语音暂不可用，已切回本机语音");
          hasShownTtsFallback = true;
        }
        speakWithBrowser(cleanText);
      });
      return;
    }
    speakWithBrowser(cleanText);
  }

  async function speakWithAliyun(text) {
    const config = state.settings.aliyun || {};
    if (!config.appKey || !config.token) throw new Error("Missing Aliyun appKey or token");
    if (activeAudio) {
      activeAudio.pause();
      activeAudio = null;
    }
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    const params = new URLSearchParams({
      appkey: config.appKey,
      token: config.token,
      text,
      format: config.format || "mp3",
      sample_rate: String(config.sampleRate || 16000),
      voice: config.voice || "xiaoyun",
      speech_rate: String(config.speechRate ?? -120),
      pitch_rate: String(config.pitchRate ?? -20),
      volume: String(config.volume ?? 70),
    });
    const response = await fetch(`https://nls-gateway-ap-southeast-1.aliyuncs.com/stream/v1/tts?${params.toString()}`);
    const contentType = response.headers.get("content-type") || "";
    if (!response.ok || contentType.includes("application/json")) throw new Error("Aliyun TTS request failed");
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const audio = new Audio(url);
    activeAudio = audio;
    audio.onended = () => URL.revokeObjectURL(url);
    audio.onerror = () => URL.revokeObjectURL(url);
    await audio.play();
  }

  function speakWithBrowser(text) {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "zh-CN";
    utterance.rate = 0.82;
    utterance.pitch = 0.92;
    window.speechSynthesis.speak(utterance);
  }

  function toast(message) {
    const node = document.createElement("div");
    node.className = "toast";
    node.textContent = message;
    document.body.appendChild(node);
    setTimeout(() => node.remove(), 2300);
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function renderShell(title, subtitle, body, active = "home", options = {}) {
    clearTimers();
    const hasNav = options.nav !== false;
    const rootTabs = new Set(["home", "plan", "assessment", "vitals", "profile"]);
    const showBack = options.back !== false && !rootTabs.has(active);
    app.innerHTML = `
      <main class="screen ${hasNav ? "has-nav" : ""}">
        ${
          options.top === false
            ? ""
            : `<header class="topbar">
                ${
                  showBack
                    ? `<button class="back-btn" data-back aria-label="返回">${icon("arrowLeft")}</button>`
                    : `<div class="brand-mark" aria-hidden="true">${icon("cloud")}</div>`
                }
                <div class="top-title">
                  <h1>${title}</h1>
                  ${subtitle ? `<p>${subtitle}</p>` : ""}
                </div>
                <button class="icon-btn" data-speak="${escapeHtml(`${title}。${subtitle || ""}`)}" aria-label="语音播报">${icon("volume")}</button>
              </header>`
        }
        ${body}
      </main>
      ${hasNav ? bottomNav(active) : ""}
    `;
  }

  function bottomNav(active) {
    const items = [
      ["/home", "home", "home", "首页"],
      ["/plan", "plan", "brain", "训练"],
      ["/assessment", "assessment", "chart", "评估"],
      ["/vitals", "vitals", "heart", "状态"],
      ["/profile", "profile", "user", "我的"],
    ];
    return `<nav class="bottom-nav" aria-label="底部导航">
      ${items
        .map(
          ([path, key, iconName, label]) =>
            `<button class="nav-item ${active === key ? "active" : ""}" data-go="${path}"><span class="nav-icon">${icon(iconName)}</span><span>${label}</span></button>`,
        )
        .join("")}
    </nav>`;
  }

  function renderSplash() {
    clearTimers();
    const privacy = state.hasSeenPrivacy
      ? ""
      : `<div class="panel">
          <strong>隐私说明</strong>
          <p class="muted">训练记录、生理数据、语音和绘画输入仅用于认知评估与训练推荐。</p>
          <button class="secondary-btn" data-privacy>我知道了</button>
        </div>`;
    app.innerHTML = `
      <main class="hero">
        <section class="brand-scene" role="img" aria-label="社区生活和训练场景">
          <div class="hero-brand-lockup">
            <span class="hero-logo">${icon("cloud")}</span>
            <span>数字疗法 · 智慧守护</span>
          </div>
          <div class="scene-card">
            <h1>${appName}</h1>
            <p>${appTagline}<br>${todayText}</p>
          </div>
        </section>
        ${privacy}
        <button class="primary-btn" data-go="/plan">${icon("play")}开始今日云疗</button>
        <div class="btn-row">
          <button class="text-btn" data-continue>${icon("history")}继续上次训练</button>
          <button class="text-btn" data-go="/vitals">${icon("heart")}健康状态</button>
        </div>
        <div class="panel">
          <div class="section-title"><h2>适老设置</h2><span>默认简洁</span></div>
          <div class="btn-row three">
            <button class="secondary-btn" data-font="normal">标准字</button>
            <button class="secondary-btn" data-font="large">大字</button>
            <button class="secondary-btn" data-toggle-voice>${icon("volume")}${state.settings.voice ? "关闭语音" : "开启语音"}</button>
          </div>
        </div>
      </main>
    `;
  }

  function renderHome() {
    const vitals = getVitals();
    const progress = planProgress();
    const scores = dimensionScores();
    const average = Math.round(Object.values(scores).reduce((sum, item) => sum + item.score, 0) / dimensions.length);
    renderShell(
      appName,
      `${state.profile.nickname}，${todayText}`,
      `
      <section class="daily-focus section">
        <div class="focus-copy">
          <span class="focus-kicker">数字疗法方案</span>
          <h2>${vitals.sleepQuality === "偏低" ? "智能降级干预" : "动态干预计划"}</h2>
          <p>${vitals.sleepQuality === "偏低" ? "结合睡眠状态，今天从轻量任务开始。" : "结合训练记录与生理状态，推荐今日组合。"}</p>
        </div>
        <div class="focus-visual" aria-hidden="true">
          <img src="./assets/generated/yiqi-dashboard-illustration-sm.png" alt="" />
        </div>
      </section>
      <section class="care-story section">
        <img src="./assets/generated/yiqi-care-hero-mobile.jpg" alt="照护者陪伴老人进行日常活动" />
        <div>
          <span class="focus-kicker">线上线下闭环</span>
          <h2>评估、干预、监测一起跟上</h2>
          <p>训练记录与健康状态持续汇总，为下一次推荐提供依据。</p>
        </div>
      </section>
      <section class="panel feature-panel section">
        <div class="section-title">
          <h2>今日干预计划</h2>
          <span>${progress.done}/${progress.total} 已完成</span>
        </div>
        <div class="progress-track"><div class="progress-fill" style="--value:${progress.percent}%"></div></div>
        <p class="muted">综合状态 ${average} 分，${average >= 80 ? "继续保持当前方案" : "建议执行轻量干预"}。</p>
        <button class="primary-btn" data-go="/plan">${icon("play")}开始今日训练</button>
      </section>
      <section class="grid-2 section">
        <div class="metric"><span class="metric-icon">${icon("moon")}</span><span>睡眠状态</span><strong>${vitals.sleep}</strong><span>${vitals.sleepQuality}</span></div>
        <div class="metric"><span class="metric-icon">${icon("activity")}</span><span>心率</span><strong>${vitals.heart}</strong><span>${vitals.heartStatus}</span></div>
        <div class="metric"><span class="metric-icon">${icon("droplet")}</span><span>血氧</span><strong>${vitals.oxygen}%</strong><span>平稳</span></div>
        <div class="metric"><span class="metric-icon">${icon("walk")}</span><span>活动</span><strong>${vitals.activity}</strong><span>${vitals.updatedAt} 更新</span></div>
      </section>
      <section class="panel section">
        <strong>${vitals.sleepQuality === "偏低" ? "今天状态一般" : "今天状态平稳"}</strong>
        <p class="muted">${vitals.sleepQuality === "偏低" ? "昨晚睡眠不足，建议先完成简单训练。" : "可以按推荐计划完成今天的训练。"}</p>
        <div class="btn-row">
          <button class="secondary-btn" data-go="/recommendations">${icon("spark")}查看推荐</button>
          <button class="secondary-btn" data-go="/history">${icon("history")}历史记录</button>
        </div>
      </section>
    `,
      "home",
    );
  }

  function taskRow(task, level, extra = "", action = "开始") {
    return `<article class="task-row">
      <div class="row-main">
        <span class="row-icon">${icon(task.type === "map" ? "map" : task.type === "read" ? "volume" : task.type === "tracking" ? "activity" : task.type === "shopping" || task.type === "money" ? "chart" : "brain")}</span>
        <div>
          <h3>${task.title}</h3>
          <p>${task.goal}</p>
          ${extra ? `<p class="row-note">${extra}</p>` : ""}
        </div>
      </div>
      <div class="row-meta">
        <span>${task.dimension}</span>
        <span>${level} ${levelLabel(level)}</span>
        <span>${task.minutes}分钟</span>
      </div>
      <button class="row-action" data-go="/prep/${task.id}/${level}" aria-label="${action}${task.title}">${icon(action === "查看" ? "image" : "play")}</button>
    </article>`;
  }

  function renderPlan() {
    const plan = ensurePlan();
    const body = `
      <section class="plan-hero section">
        <div>
          <span class="eyebrow">今日推荐</span>
          <h2>${plan.items.length} 个训练任务</h2>
          <p>按今日状态安排难度，完成后自动更新评分。</p>
        </div>
        <button class="primary-btn" data-regenerate>${icon("refresh")}重新生成计划</button>
      </section>
      <section class="list-section section">
        <div class="list-title"><span>任务顺序</span><strong>建议逐个完成</strong></div>
        <div class="task-list">
        ${plan.items
          .map((item) => {
            const task = byId(item.id);
            return taskRow(
              task,
              item.level,
              `<span class="pill ${item.status === "已完成" ? "" : "warn"}">${item.status}</span> ${item.reason}`,
              item.status === "已完成" ? "再练一次" : "开始",
            );
          })
          .join("")}
        </div>
      </section>
      <div class="btn-row section">
        <button class="text-btn" data-go="/library">${icon("brain")}任务库</button>
        <button class="text-btn" data-go="/assets">${icon("image")}素材库</button>
      </div>
    `;
    renderShell("今日训练计划", "逐个完成，也可以稍后再练", body, "plan");
  }

  function renderLibrary() {
    const route = currentRoute().split("/");
    const activeDim = decodeURIComponent(route[2] || "全部");
    const activeFilter = decodeURIComponent(route[3] || "全部");
    const planIds = ensurePlan().items.map((item) => item.id);
    const dims = ["全部", ...dimensions];
    const filters = ["全部", "推荐", "简单", "中等", "较难", "未完成", "已完成"];
    const cards = taskBank
      .filter((task) => activeDim === "全部" || task.dimension === activeDim)
      .filter((task) => {
        const done = state.records.some((record) => record.taskId === task.id);
        if (activeFilter === "推荐") return planIds.includes(task.id);
        if (activeFilter === "未完成") return !done;
        if (activeFilter === "已完成") return done;
        return true;
      })
      .map((task) => {
        const level =
          activeFilter === "中等" ? "L2" : activeFilter === "较难" ? "L3" : activeFilter === "简单" ? "L1" : recommendedLevel(task);
        return taskRow(task, task.levels[level] ? level : "L1", `最近完成：${latestRecordText(task.id)}`, "查看");
      })
      .join("");
    renderShell(
      "训练任务库",
      "按认知维度选择任务",
      `
        <div class="tabs">${dims.map((dim) => `<button class="tab ${dim === activeDim ? "active" : ""}" data-library-dim="${dim}">${dim}</button>`).join("")}</div>
        <div class="filters">${filters.map((filter) => `<button class="filter ${filter === activeFilter ? "active" : ""}" data-library-filter="${filter}">${filter}</button>`).join("")}</div>
        <section class="notice-strip section">
          <span class="notice-icon">${icon("image")}</span>
          <div>
            <strong>训练素材</strong>
            <p>社区地图、拼图、图标、绘图例图和钱包素材已整理成素材库。</p>
          </div>
          <button class="secondary-btn" data-go="/assets">${icon("image")}查看素材库</button>
        </section>
        <section class="list-section section">
          <div class="list-title"><span>题库任务</span><strong>${cards ? "点击右侧按钮查看" : "暂无结果"}</strong></div>
          <div class="task-list">${cards || `<div class="empty-state">暂时没有符合条件的任务。</div>`}</div>
        </section>
      `,
      "plan",
    );
  }

  function latestRecordText(taskId) {
    const record = state.records.filter((item) => item.taskId === taskId).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))[0];
    if (!record) return "还没有记录";
    return `${record.normalized}分，${record.status}`;
  }

  function renderPrep(taskId, level) {
    const task = byId(taskId) || taskBank[0];
    const selectedLevel = task.levels[level] ? level : "L1";
    const permission = task.need.some((need) => ["麦克风", "语音", "声音", "绘画", "拖拽"].includes(need))
      ? `<section class="panel">
          <strong>开始前检查</strong>
          <p class="muted">${task.need.join("、")} 已准备好。若浏览器询问权限，请选择允许。</p>
        </section>`
      : "";
    renderShell(
      "任务准备",
      `${task.dimension} · ${task.title}`,
      `
        <section class="panel">
          <div class="section-title"><h2>${task.title}</h2><span>${selectedLevel} ${levelLabel(selectedLevel)}</span></div>
          <p>${task.goal}</p>
          <p class="muted">${task.operation}</p>
          <div class="tag-row">
            <span class="pill blue">${task.levels[selectedLevel]}</span>
            <span class="pill">${task.minutes}分钟</span>
            ${task.need.map((need) => `<span class="pill">${need}</span>`).join("")}
          </div>
        </section>
        ${permission}
        <section class="section stack">
          <button class="primary-btn" data-start-task="${task.id}" data-level="${selectedLevel}">${icon("play")}开始训练</button>
          <button class="secondary-btn" data-easier="${task.id}">${icon("refresh")}换一个简单点的任务</button>
          <button class="text-btn" data-go="/plan">${icon("brain")}返回今日计划</button>
        </section>
      `,
      "plan",
    );
    speak(`${task.title}。${task.operation}`);
  }

  function renderTrain(taskId, level) {
    const task = byId(taskId) || taskBank[0];
    currentTraining = {
      taskId: task.id,
      level,
      startedAt: Date.now(),
      answers: [],
      question: selectQuestion(task.id, level),
    };
    renderShell(
      task.title,
      `${task.dimension} · ${level} ${levelLabel(level)}`,
      `<section id="trainingHost" class="stack"></section>`,
      "plan",
      { nav: false, top: false },
    );
    app.querySelector(".screen").insertAdjacentHTML(
      "afterbegin",
      `<header class="train-top">
        <button class="back-btn" data-exit-train aria-label="退出">${icon("arrowLeft")}</button>
        <div>
          <strong>${task.title}</strong>
          <div class="progress-track"><div class="progress-fill" style="--value:35%"></div></div>
        </div>
        <div class="train-progress">${level}</div>
      </header>`,
    );
    const host = document.querySelector("#trainingHost");
    trainingRenderers[task.type](host, task, level);
    speak(currentTraining.question.prompt || task.operation);
  }

  function completeTraining(score, maxScore, detail, status = "已完成") {
    const task = byId(currentTraining.taskId);
    const duration = Math.max(4, Math.round((Date.now() - currentTraining.startedAt) / 1000));
    const record = {
      id: `r-${Date.now()}`,
      taskId: task.id,
      taskTitle: task.title,
      dimension: task.dimension,
      level: currentTraining.level,
      score: Number(score.toFixed(2)),
      maxScore,
      normalized: Math.round((score / maxScore) * 100),
      status,
      duration,
      detail: questionTitle(currentTraining.question) ? `${questionTitle(currentTraining.question)} ${detail}` : detail,
      createdAt: new Date().toISOString(),
    };
    state.records.unshift(record);
    state.lastResult = record;
    const plan = ensurePlan();
    const item = plan.items.find((planItem) => planItem.id === task.id);
    if (item) item.status = "已完成";
    saveState();
    go("/result");
  }

  function renderResult() {
    const record = state.lastResult || state.records[0];
    if (!record) return go("/home");
    const next = ensurePlan().items.find((item) => item.status !== "已完成");
    renderShell(
      "训练结果",
      `${record.taskTitle} · ${record.status}`,
      `
        <section class="panel">
          <div class="section-title"><h2>做得很好</h2><span>${record.normalized}分</span></div>
          <div class="bar"><i style="--score:${record.normalized}%"></i></div>
          <p>${record.detail}</p>
          <p class="muted">用时 ${record.duration} 秒，原始分 ${record.score}/${record.maxScore}。</p>
          ${record.status === "待复核" ? `<span class="pill warn">照护者稍后复核</span>` : `<span class="pill">已记录</span>`}
        </section>
        <section class="section stack">
          <button class="primary-btn" data-go="${next ? `/prep/${next.id}/${next.level}` : "/assessment"}">${icon(next ? "play" : "chart")}${next ? "继续下一个" : "查看今日评估"}</button>
          <button class="secondary-btn" data-go="/prep/${record.taskId}/${record.level}">${icon("refresh")}再试一次</button>
          <button class="text-btn" data-go="/home">${icon("home")}返回首页</button>
        </section>
      `,
      "plan",
    );
    speak(`训练完成，得分${record.normalized}分。`);
  }

  const trainingRenderers = {
    date(host) {
      const question = currentTraining.question;
      const correct = today.getDate();
      const dates = (question.offsets || [-1, 0, 1]).map((offset) => {
        const d = new Date(today);
        d.setDate(today.getDate() + offset);
        return d;
      });
      host.innerHTML = `
        <div class="prompt">${question.prompt || "请翻看日历，选择今天的日期。"}</div>
        <div class="calendar-grid">
          ${dates
            .map(
              (d) =>
                `<button class="date-tile" data-date-answer="${d.getDate()}"><strong>${d.getDate()}</strong><span>${d.toLocaleDateString("zh-CN", { weekday: "short" })}</span></button>`,
            )
            .join("")}
        </div>
      `;
    },
    map(host, task, level) {
      const question = currentTraining.question;
      const isDirection = question.mode === "direction" || level === "L1";
      host.innerHTML = `
        <div class="prompt">${question.prompt || "请根据地图完成任务。"}</div>
        <div class="map">
          ${["家", "银行", "医院", "公园", "施工", "邮局", "超市", "路口", "药店"].map((place) => `<button class="place" data-place="${place}">${place}</button>`).join("")}
        </div>
        ${
          isDirection
            ? `<div class="choice-grid">${["东北", "西北", "东南", "西南"].map((dir) => `<button class="choice-btn" data-map-dir="${dir}">${dir}</button>`).join("")}</div>`
            : `<button class="primary-btn" data-check-path>完成路线</button>`
        }
      `;
    },
    memory(host, task, level) {
      const count = level === "L1" ? 3 : level === "L2" ? 4 : 5;
      const pool = memoryAssets;
      const sequenceIds = (currentTraining.question.sequence || pool.map((item) => item.id)).slice(0, count);
      const sequence = sequenceIds.map(memoryAsset);
      currentTraining.sequence = sequenceIds;
      host.innerHTML = `
        <div class="prompt">${currentTraining.question.prompt || "请先记住这些图像，3秒后再按顺序点击。"}</div>
        <div class="sequence-row" id="memoryShow">${sequence.map((item) => memoryToken(item)).join("")}</div>
        <div id="memoryPick" class="sequence-row" hidden>${pool
          .slice(0, count)
          .sort(() => 0.5 - Math.random())
          .map((item) => memoryToken(item, true))
          .join("")}</div>
        <button class="primary-btn" data-memory-done hidden>完成</button>
      `;
      activeTimers.push(
        setTimeout(() => {
          document.querySelector("#memoryShow").hidden = true;
          document.querySelector("#memoryPick").hidden = false;
          document.querySelector("[data-memory-done]").hidden = false;
          speak("现在请按刚才的顺序点击。");
        }, 3000),
      );
    },
    draw(host, task, level) {
      const question = currentTraining.question;
      const label = question.label || (level === "L1" ? "圆形和三角形" : level === "L2" ? "重叠方形" : "小房子");
      host.innerHTML = `
        <div class="prompt">${question.prompt || `请照着例图画：${label}`}</div>
        <div class="canvas-wrap">
          <canvas class="example-box" id="exampleCanvas" width="320" height="220"></canvas>
          <canvas class="draw-canvas" id="drawCanvas" width="320" height="260"></canvas>
        </div>
        <div class="btn-row">
          <button class="secondary-btn" data-clear-canvas>重画</button>
          <button class="primary-btn" data-draw-done>画好了</button>
        </div>
      `;
      drawExample(question.type || level);
      initDrawing();
    },
    puzzle(host, task, level) {
      const question = currentTraining.question;
      const pieces = question.pieces || (level === "L1" ? ["左上", "右上", "左下", "右下"] : ["屋顶", "窗户", "门", "墙面"]);
      currentTraining.sequence = pieces;
      host.innerHTML = `
        <div class="prompt">${question.prompt || "把碎片拖到上方空位，复原图形。"}</div>
        <div class="puzzle-board" id="puzzleBoard">${pieces.map((_, i) => `<div class="drop-slot" data-slot="${i}">位置${i + 1}</div>`).join("")}</div>
        <div class="step-bank">${[...pieces].sort(() => 0.5 - Math.random()).map((piece) => `<button class="step-token" draggable="true" data-piece="${piece}">${piece}</button>`).join("")}</div>
        <button class="primary-btn" data-check-puzzle>完成拼接</button>
      `;
      initDragDrop();
    },
    read(host, task, level) {
      const question = currentTraining.question;
      host.innerHTML = `
        <div class="prompt">${question.prompt || `请大声朗读：${task.levels[level]}`}</div>
        <button class="secondary-btn" data-record-toggle>开始录音</button>
        <label class="form-field"><span>也可以输入答案</span><textarea id="readAnswer" rows="3" placeholder="例如：今天是晴天，早饭吃了粥"></textarea></label>
        <button class="primary-btn" data-read-done>完成朗读</button>
      `;
    },
    semantic(host, task, level) {
      const question = currentTraining.question;
      const seconds = question.seconds?.[level] || (level === "L1" ? 60 : level === "L2" ? 50 : 40);
      currentTraining.category = question.category || "食物";
      host.innerHTML = `
        <div class="prompt">请在 ${seconds} 秒内说出或输入尽可能多的“${currentTraining.category}”名称。</div>
        <div class="metric"><span>剩余时间</span><strong id="semanticTimer">${seconds}</strong><span>秒</span></div>
        <label class="form-field"><span>词语，用顿号或逗号隔开</span><textarea id="semanticWords" rows="4" placeholder="苹果、米饭、鸡蛋、青菜"></textarea></label>
        <button class="primary-btn" data-semantic-done>完成</button>
      `;
      let left = seconds;
      const timer = setInterval(() => {
        left -= 1;
        const node = document.querySelector("#semanticTimer");
        if (node) node.textContent = left;
        if (left <= 0) {
          clearInterval(timer);
          scoreSemantic();
        }
      }, 1000);
      activeTimers.push(timer);
    },
    money(host, task, level) {
      const wallets = currentTraining.question.wallets || [[5, 10, 1], [20, 1], [10, 10]];
      currentTraining.wallets = wallets;
      const best = wallets.map((w) => w.reduce((a, b) => a + b, 0)).indexOf(Math.max(...wallets.map((w) => w.reduce((a, b) => a + b, 0))));
      currentTraining.best = best;
      host.innerHTML = `
        <div class="prompt">请点击钱最多的钱包。</div>
        <div class="wallets">${wallets
          .map(
            (wallet, i) =>
              `<button class="task-card" data-wallet="${i}"><strong>${i + 1}号钱包</strong><span>${wallet.map((money) => `${money}元`).join(" + ")}</span></button>`,
          )
          .join("")}</div>
      `;
    },
    shopping(host, task, level) {
      const question = currentTraining.question;
      const answer = question.answer ?? (level === "L1" ? 15 : level === "L2" ? 31 : 9);
      currentTraining.answer = answer;
      host.innerHTML = `
        <div class="prompt">${question.prompt || task.levels[level]}</div>
        <label class="form-field"><span>请输入答案</span><input id="shoppingAnswer" type="number" inputmode="numeric" placeholder="多少元" /></label>
        <button class="primary-btn" data-shopping-done>提交答案</button>
      `;
    },
    tracking(host, task, level) {
      const question = currentTraining.question;
      const total = level === "L1" ? 10 : level === "L2" ? 12 : 14;
      currentTraining.totalTargets = total;
      currentTraining.hit = 0;
      currentTraining.miss = 0;
      host.innerHTML = `
        <div class="prompt">${question.prompt || "只点击红色圆形，其他图形不要点。"}</div>
        <div class="tracking-field ${level === "L3" ? "hard" : ""}" id="trackingField"></div>
        <button class="primary-btn" data-tracking-done>完成</button>
      `;
      spawnTargets(total);
    },
    rhythm(host, task, level) {
      const question = currentTraining.question;
      const baseInterval = level === "L1" ? 1100 : level === "L2" ? 850 : 650;
      const interval = question.interval || baseInterval;
      currentTraining.beats = 0;
      currentTraining.hits = 0;
      currentTraining.onBeat = false;
      host.innerHTML = `
        <div class="prompt">${question.prompt || "按钮亮起时点击，跟着节奏来。"}</div>
        <button class="rhythm-pad" data-rhythm-tap>点击</button>
        <div class="metric"><span>节奏命中</span><strong id="rhythmScore">0</strong><span>次</span></div>
        <button class="primary-btn" data-rhythm-done>完成</button>
      `;
      const timer = setInterval(() => {
        const pad = document.querySelector(".rhythm-pad");
        if (!pad) return;
        currentTraining.beats += 1;
        currentTraining.onBeat = true;
        pad.classList.add("beat");
        setTimeout(() => {
          currentTraining.onBeat = false;
          pad.classList.remove("beat");
        }, 280);
        if (currentTraining.beats >= 12) {
          clearInterval(timer);
        }
      }, interval);
      activeTimers.push(timer);
    },
    planning(host, task, level) {
      const question = currentTraining.question;
      const steps = question.steps || ["点火", "加水", "放玉米糁", "搅拌防糊"];
      currentTraining.sequence = steps;
      host.innerHTML = `
        <div class="prompt">${question.prompt || "请把步骤拖到正确顺序。"}</div>
        <div class="puzzle-board" id="planBoard">${steps.map((_, i) => `<div class="drop-slot" data-slot="${i}">第${i + 1}步</div>`).join("")}</div>
        <div class="step-bank">${[...steps].sort(() => 0.5 - Math.random()).map((step) => `<button class="step-token" draggable="true" data-piece="${step}">${step}</button>`).join("")}</div>
        <button class="primary-btn" data-check-plan>完成排序</button>
      `;
      initDragDrop();
    },
  };

  function renderAssessment() {
    const scores = dimensionScores();
    renderShell(
      "认知评估",
      "结果仅用于训练建议，不作为医学诊断",
      `
        <section class="panel">
          <div class="section-title"><h2>维度评分</h2><span>0-100分</span></div>
          ${dimensions
            .map((dim, i) => {
              const item = scores[dim];
              const color = ["#d71920", "#f26b8a", "#a70f18", "#5f7f9f", "#8c6c9f", "#c64a52", "#3f3f3f"][i];
              return `<div class="bar-row">
                <span>${dim}</span>
                <div class="bar"><i style="--score:${item.score}%; --bar-color:${color}"></i></div>
                <strong>${item.score}</strong>
              </div>`;
            })
            .join("")}
        </section>
        <section class="list-section section">
          <div class="list-title"><span>维度建议</span><strong>最近 7-14 天</strong></div>
          <div class="task-list">
            ${dimensions
              .map((dim) => {
                const item = scores[dim];
                return `<article class="insight-row">
                  <div>
                    <h3>${dim}</h3>
                    <p>最近完成 ${item.count} 次。${item.score < 70 ? "建议安排简单任务巩固。" : "建议保持当前训练节奏。"}</p>
                  </div>
                  <span class="pill ${item.trend === "需关注" ? "warn" : ""}">${item.trend}</span>
                </article>`;
              })
              .join("")}
          </div>
        </section>
      `,
      "assessment",
    );
  }

  function renderRecommendations() {
    const items = recommendPlan();
    renderShell(
      "推荐训练",
      "根据评分、记录和今日状态生成",
      `
        <section class="panel">
          <p class="muted">优先补足低分维度；睡眠或心率状态一般时自动降低难度。</p>
          <button class="primary-btn" data-use-recommendations>${icon("spark")}一键生成今日计划</button>
        </section>
        <section class="list-section section">
          <div class="list-title"><span>推荐组合</span><strong>${items.length} 个任务</strong></div>
          <div class="task-list">${items.map((item) => taskRow(byId(item.id), item.level, item.reason, "查看")).join("")}</div>
        </section>
      `,
      "assessment",
    );
  }

  function renderAssets() {
    const assets = [
      ["map", "社区地图素材", "2D地图拓扑推理", "包含家、医院、超市、银行、邮局、公园和道路。"],
      ["puzzle", "拼图与零件素材", "碎片化零件拼接", "包含几何拼片、七巧板和房屋结构零件。"],
      ["memory", "动态图像回忆素材", "动态图像回忆", "包含红圆、蓝方、绿星、黄月、紫花、爱心等高对比图标。"],
      ["draw", "照例绘图例图", "照例绘图", "包含圆形、三角形、重叠方形、房子和时钟。"],
      ["money", "计算与购物素材", "数量比较、模拟购物场景", "包含钱包、硬币和纸币，可用于金额比较和购物计算。"],
      ["attention", "注意力与节奏素材", "动态追踪、节奏同步任务", "包含红色圆形、蓝色方形和序列目标。"],
    ];
    renderShell(
      "训练素材库",
      "由 image2 生成并保存到项目",
      `
        <section class="panel">
          <div class="section-title"><h2>完整素材表</h2><span>PNG</span></div>
          <img class="asset-sheet" src="./assets/generated/cognitive-training-asset-sheet.png" alt="认知训练素材表" />
        </section>
        <section class="asset-grid section">
          ${assets
            .map(
              ([className, title, tasks, description]) => `<article class="task-card">
                <div class="asset-thumb ${className}" role="img" aria-label="${title}"></div>
                <h3>${title}</h3>
                <div class="tag-row"><span class="pill blue">${tasks}</span></div>
                <p>${description}</p>
              </article>`,
            )
            .join("")}
        </section>
        <section class="panel section">
          <strong>项目文件</strong>
          <p class="muted">素材表：assets/generated/cognitive-training-asset-sheet.png</p>
          <p class="muted">索引：assets/asset-library.json</p>
        </section>
      `,
      "plan",
    );
  }

  function renderVitals() {
    const vitals = getVitals();
    renderShell(
      "生理数据",
      `${vitals.source} · ${vitals.updatedAt} 更新`,
      `
        <section class="vitals-hero section">
          <img src="./assets/generated/yiqi-vitals-banner-mobile.jpg" alt="" />
          <div>
            <span class="focus-kicker">健康管理集成</span>
            <h2>状态变化会影响训练难度</h2>
            <p>睡眠、心率、活动状态会参与今日推荐。</p>
          </div>
        </section>
        <section class="grid-2 section">
          <div class="metric"><span class="metric-icon">${icon("moon")}</span><span>睡眠</span><strong>${vitals.sleep}</strong><span>${vitals.sleepQuality}</span></div>
          <div class="metric"><span class="metric-icon">${icon("activity")}</span><span>心率</span><strong>${vitals.heart}</strong><span>${vitals.heartStatus}</span></div>
          <div class="metric"><span class="metric-icon">${icon("droplet")}</span><span>血氧</span><strong>${vitals.oxygen}%</strong><span>平稳</span></div>
          <div class="metric"><span class="metric-icon">${icon("walk")}</span><span>活动</span><strong>${vitals.activity}</strong><span>低强度</span></div>
        </section>
        <section class="panel section">
          <strong>${vitals.sleepQuality === "偏低" ? "今天状态一般" : "状态平稳"}</strong>
          <p class="muted">${vitals.sleepQuality === "偏低" ? "建议选择简单训练，并减少高刺激注意力任务。" : "可以按推荐计划训练。"}</p>
        </section>
      `,
      "vitals",
    );
  }

  function renderHistory() {
    const days = currentRoute().includes("/30") ? 30 : 7;
    const cutoff = Date.now() - days * 24 * 60 * 60 * 1000;
    const records = state.records.filter((record) => new Date(record.createdAt).getTime() >= cutoff);
    renderShell(
      "历史记录",
      `最近 ${days} 天 · ${records.length} 条`,
      `
        <div class="btn-row">
          <button class="secondary-btn" data-go="/history/7">近7天</button>
          <button class="secondary-btn" data-go="/history/30">近30天</button>
        </div>
        <section class="timeline section">
          ${records
            .map(
              (record) => `<article class="record">
                <strong>${record.taskTitle} <span class="pill">${record.normalized}分</span></strong>
                <div class="muted">${new Date(record.createdAt).toLocaleString("zh-CN")} · ${record.dimension} · ${record.level} · ${record.status}</div>
                <p>${record.detail}</p>
              </article>`,
            )
            .join("")}
        </section>
      `,
      "assessment",
    );
  }

  function renderProfile() {
    renderShell(
      "个人信息",
      "基础信息和适老设置",
      `
        <section class="profile-hero">
          <div class="profile-avatar" aria-hidden="true">${icon("user")}</div>
          <div class="profile-title">
            <span class="eyebrow">个人档案</span>
            <h2>${state.profile.name}</h2>
            <p>${state.profile.stage} · ${state.profile.age}岁 · ${state.profile.gender}</p>
          </div>
          <div class="profile-badges">
            <span class="pill">称呼：${state.profile.nickname}</span>
            <span class="pill blue">提醒：${state.profile.reminder}</span>
          </div>
        </section>
        <form class="profile-form" id="profileForm">
          <section class="form-group">
            <div class="list-title"><span>基础资料</span><strong>老人端显示</strong></div>
            <div class="field-grid">
              ${field("姓名", "name", state.profile.name)}
              ${field("年龄", "age", state.profile.age, "number")}
              ${field("性别", "gender", state.profile.gender)}
              ${field("常用称呼", "nickname", state.profile.nickname)}
            </div>
          </section>
          <section class="form-group">
            <div class="list-title"><span>照护与训练</span><strong>建议由照护者确认</strong></div>
            ${field("训练阶段", "stage", state.profile.stage)}
            ${field("紧急联系人", "contact", state.profile.contact)}
            <div class="field-grid">
              <label class="form-field"><span>提醒时间</span><input name="reminder" type="text" inputmode="numeric" value="${escapeHtml(state.profile.reminder)}" placeholder="09:30" /></label>
              <label class="form-field"><span>默认难度策略</span><select name="allowHard"><option value="false">优先简单和中等</option><option value="true" ${state.profile.allowHard ? "selected" : ""}>允许较难任务</option></select></label>
            </div>
          </section>
          <button class="primary-btn profile-save" type="submit">${icon("check")}保存信息</button>
        </form>
        <section class="settings-block section">
          <div class="list-title"><span>偏好设置</span><strong>即时生效</strong></div>
          <div class="setting-row">
            <span class="row-icon">${icon("brain")}</span>
            <div>
              <strong>字号大小</strong>
              <p>根据阅读舒适度调整页面文字。</p>
            </div>
          </div>
          <div class="segmented-control">
            <button data-font="normal" class="${state.settings.font === "normal" ? "active" : ""}">标准</button>
            <button data-font="large" class="${state.settings.font === "large" ? "active" : ""}">大字</button>
            <button data-font="xlarge" class="${state.settings.font === "xlarge" ? "active" : ""}">特大</button>
          </div>
          <div class="settings-actions">
            <button class="setting-action" data-toggle-voice><span>${icon("volume")}</span><strong>${state.settings.voice ? "关闭语音" : "开启语音"}</strong></button>
            <button class="setting-action" data-go="/caregiver"><span>${icon("heart")}</span><strong>照护辅助</strong></button>
          </div>
        </section>
        <section class="notice-strip section">
          <span class="notice-icon">${icon("check")}</span>
          <div>
            <strong>隐私说明</strong>
            <p>训练记录、生理数据、语音和绘画输入仅用于评估和推荐。</p>
          </div>
        </section>
      `,
      "profile",
    );
  }

  function field(label, name, value, type = "text") {
    return `<label class="form-field"><span>${label}</span><input name="${name}" type="${type}" value="${escapeHtml(value)}" /></label>`;
  }

  function renderCaregiver() {
    const progress = planProgress();
    const scores = dimensionScores();
    const avg = Math.round(Object.values(scores).reduce((sum, item) => sum + item.score, 0) / dimensions.length);
    renderShell(
      "照护辅助",
      "家属和照护者查看",
      `
        <section class="grid-2">
          <div class="metric"><span>今日完成</span><strong>${progress.done}/${progress.total}</strong><span>${progress.percent}%</span></div>
          <div class="metric"><span>综合趋势</span><strong>${avg}</strong><span>${avg >= 80 ? "平稳" : "需关注"}</span></div>
        </section>
        <section class="panel section">
          <div class="section-title"><h2>照护设置</h2><span>演示</span></div>
          <p>提醒时间：${state.profile.reminder}</p>
          <p>训练目标：${state.profile.target}</p>
          <p>较难任务：${state.profile.allowHard ? "允许" : "暂不允许"}</p>
        </section>
        <section class="panel section">
          <strong>简版报告</strong>
          <p class="muted">近7天训练记录 ${state.records.length} 条，建议继续关注睡眠与注意力训练。</p>
          <button class="secondary-btn" data-export-report>${icon("chart")}导出/分享简版报告</button>
        </section>
      `,
      "profile",
    );
  }

  function renderHelp() {
    renderShell(
      "帮助与异常",
      "遇到问题时可以从这里继续",
      `
        <section class="stack">
          ${["听不清", "不会操作", "无法录音", "重新开始", "网络异常"].map((item) => `<button class="task-card" data-help="${item}"><h3>${item}</h3><p>点击查看处理办法</p></button>`).join("")}
        </section>
        <section class="panel section">
          <strong>中断保护</strong>
          <p class="muted">训练过程会自动保存。刷新或返回后，可从今日训练继续。</p>
        </section>
      `,
      "profile",
    );
  }

  function drawExample(type) {
    const canvas = document.querySelector("#exampleCanvas");
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = "#d71920";
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    function drawStar(cx, cy, outer, inner) {
      ctx.beginPath();
      for (let i = 0; i < 10; i += 1) {
        const angle = -Math.PI / 2 + (i * Math.PI) / 5;
        const radius = i % 2 === 0 ? outer : inner;
        const x = cx + Math.cos(angle) * radius;
        const y = cy + Math.sin(angle) * radius;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.stroke();
    }

    const shape = type === "L1" ? "circleTriangle" : type === "L2" ? "overlapSquares" : type === "L3" ? "house" : type;
    if (shape === "circleTriangle") {
      ctx.beginPath();
      ctx.arc(105, 100, 46, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(210, 55);
      ctx.lineTo(268, 150);
      ctx.lineTo(152, 150);
      ctx.closePath();
      ctx.stroke();
    } else if (shape === "overlapSquares") {
      ctx.strokeRect(76, 54, 106, 106);
      ctx.strokeRect(136, 74, 106, 106);
      ctx.beginPath();
      ctx.moveTo(76, 54);
      ctx.lineTo(242, 180);
      ctx.stroke();
    } else if (shape === "house") {
      ctx.strokeRect(112, 102, 96, 74);
      ctx.beginPath();
      ctx.moveTo(92, 106);
      ctx.lineTo(160, 48);
      ctx.lineTo(228, 106);
      ctx.closePath();
      ctx.stroke();
      ctx.strokeRect(148, 136, 24, 40);
    } else if (shape === "clock") {
      ctx.beginPath();
      ctx.arc(160, 112, 64, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(160, 112);
      ctx.lineTo(160, 72);
      ctx.moveTo(160, 112);
      ctx.lineTo(196, 130);
      ctx.stroke();
      [0, 3, 6, 9].forEach((hour) => {
        const angle = -Math.PI / 2 + (hour * Math.PI) / 6;
        const x = 160 + Math.cos(angle) * 52;
        const y = 112 + Math.sin(angle) * 52;
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, Math.PI * 2);
        ctx.stroke();
      });
    } else if (shape === "flower") {
      for (let i = 0; i < 6; i += 1) {
        const angle = (i * Math.PI) / 3;
        ctx.beginPath();
        ctx.ellipse(160 + Math.cos(angle) * 38, 86 + Math.sin(angle) * 28, 24, 16, angle, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(160, 86, 18, 0, Math.PI * 2);
      ctx.moveTo(160, 104);
      ctx.lineTo(160, 174);
      ctx.moveTo(160, 140);
      ctx.quadraticCurveTo(120, 128, 118, 160);
      ctx.moveTo(160, 142);
      ctx.quadraticCurveTo(202, 128, 206, 160);
      ctx.stroke();
    } else if (shape === "tree") {
      ctx.beginPath();
      ctx.arc(160, 76, 38, 0, Math.PI * 2);
      ctx.arc(126, 108, 34, 0, Math.PI * 2);
      ctx.arc(194, 108, 34, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeRect(146, 124, 28, 58);
      ctx.beginPath();
      ctx.moveTo(104, 184);
      ctx.lineTo(216, 184);
      ctx.stroke();
    } else if (shape === "envelope") {
      ctx.strokeRect(84, 66, 152, 104);
      ctx.beginPath();
      ctx.moveTo(84, 66);
      ctx.lineTo(160, 122);
      ctx.lineTo(236, 66);
      ctx.moveTo(84, 170);
      ctx.lineTo(140, 112);
      ctx.moveTo(236, 170);
      ctx.lineTo(180, 112);
      ctx.stroke();
    } else if (shape === "cup") {
      ctx.beginPath();
      ctx.moveTo(104, 70);
      ctx.lineTo(124, 174);
      ctx.lineTo(196, 174);
      ctx.lineTo(216, 70);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(160, 70, 56, 16, 0, 0, Math.PI * 2);
      ctx.moveTo(216, 96);
      ctx.quadraticCurveTo(260, 106, 218, 138);
      ctx.stroke();
    } else if (shape === "star") {
      drawStar(160, 112, 72, 30);
    } else if (shape === "sun") {
      ctx.beginPath();
      ctx.arc(160, 112, 42, 0, Math.PI * 2);
      ctx.stroke();
      for (let i = 0; i < 12; i += 1) {
        const angle = (i * Math.PI) / 6;
        ctx.beginPath();
        ctx.moveTo(160 + Math.cos(angle) * 56, 112 + Math.sin(angle) * 56);
        ctx.lineTo(160 + Math.cos(angle) * 78, 112 + Math.sin(angle) * 78);
        ctx.stroke();
      }
    }
  }

  function initDrawing() {
    const canvas = document.querySelector("#drawCanvas");
    const ctx = canvas.getContext("2d");
    let drawing = false;
    let hasInk = false;
    ctx.strokeStyle = "#31282b";
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    function point(event) {
      const rect = canvas.getBoundingClientRect();
      const touch = event.touches ? event.touches[0] : event;
      return {
        x: ((touch.clientX - rect.left) / rect.width) * canvas.width,
        y: ((touch.clientY - rect.top) / rect.height) * canvas.height,
      };
    }
    function start(event) {
      event.preventDefault();
      drawing = true;
      hasInk = true;
      const p = point(event);
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
    }
    function move(event) {
      if (!drawing) return;
      event.preventDefault();
      const p = point(event);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    }
    function end() {
      drawing = false;
    }
    canvas.addEventListener("pointerdown", start);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", end);
    canvas.addEventListener("pointerleave", end);
    canvas.addEventListener("touchstart", start, { passive: false });
    canvas.addEventListener("touchmove", move, { passive: false });
    canvas.addEventListener("touchend", end);
    canvas.dataset.hasInk = () => hasInk;
  }

  function initDragDrop() {
    document.querySelectorAll("[draggable='true']").forEach((item) => {
      item.addEventListener("dragstart", (event) => {
        event.dataTransfer.setData("text/plain", item.dataset.piece);
      });
      item.addEventListener("click", () => {
        document.querySelectorAll(".step-token").forEach((token) => token.classList.remove("selected"));
        item.classList.add("selected");
        currentTraining.selectedPiece = item.dataset.piece;
      });
    });
    document.querySelectorAll(".drop-slot").forEach((slot) => {
      slot.addEventListener("dragover", (event) => event.preventDefault());
      slot.addEventListener("drop", (event) => {
        event.preventDefault();
        const piece = event.dataTransfer.getData("text/plain");
        slot.textContent = piece;
        slot.dataset.value = piece;
      });
      slot.addEventListener("click", () => {
        const selected = document.querySelector(".step-token.selected") || document.querySelector(".step-bank .step-token");
        if (!selected) return;
        slot.textContent = selected.dataset.piece;
        slot.dataset.value = selected.dataset.piece;
        currentTraining.selectedPiece = "";
        selected.remove();
      });
    });
  }

  function spawnTargets(total) {
    const field = document.querySelector("#trackingField");
    for (let i = 0; i < total; i += 1) {
      const target = document.createElement("button");
      const isGoal = i % 3 !== 0;
      target.className = `target ${isGoal ? "" : "square"}`;
      target.setAttribute("aria-label", isGoal ? "目标红色圆形" : "干扰蓝色方形");
      target.dataset.goal = isGoal ? "true" : "false";
      target.style.left = `${8 + Math.random() * 74}%`;
      target.style.top = `${8 + Math.random() * 74}%`;
      target.addEventListener("click", () => {
        if (target.dataset.goal === "true") currentTraining.hit += 1;
        else currentTraining.miss += 1;
        target.remove();
      });
      field.appendChild(target);
    }
  }

  function scoreSemantic() {
    const input = document.querySelector("#semanticWords");
    if (!input) return;
    const words = input.value
      .split(/[、，,\s]+/)
      .map((word) => word.trim())
      .filter(Boolean);
    const unique = [...new Set(words)].filter((word) => word !== "东西");
    const count = unique.length;
    const score = count >= 10 ? 3 : count >= 6 ? 2 : count >= 3 ? 1 : 0;
    completeTraining(score, 3, `说出了 ${count} 个有效词语。`);
  }

  function confirmExitTraining() {
    const modal = document.createElement("div");
    modal.className = "modal-backdrop";
    modal.innerHTML = `
      <div class="modal">
        <h2>要离开训练吗？</h2>
        <p class="muted">当前进度会保留在今日训练里，可以稍后重新开始。</p>
        <div class="btn-row">
          <button class="danger-soft" data-confirm-exit>${icon("arrowLeft")}离开</button>
          <button class="primary-btn" data-close-modal>${icon("play")}继续训练</button>
        </div>
      </div>`;
    document.body.appendChild(modal);
  }

  function route() {
    setFontScale();
    const parts = currentRoute().split("/").filter(Boolean);
    const page = parts[0] || "splash";
    if (page === "splash") renderSplash();
    else if (page === "home") renderHome();
    else if (page === "plan") renderPlan();
    else if (page === "library") renderLibrary();
    else if (page === "prep") renderPrep(parts[1], parts[2] || "L1");
    else if (page === "train") renderTrain(parts[1], parts[2] || "L1");
    else if (page === "result") renderResult();
    else if (page === "history") renderHistory();
    else if (page === "assessment") renderAssessment();
    else if (page === "recommendations") renderRecommendations();
    else if (page === "assets") renderAssets();
    else if (page === "vitals") renderVitals();
    else if (page === "profile") renderProfile();
    else if (page === "caregiver") renderCaregiver();
    else if (page === "help") renderHelp();
    else renderHome();
    requestAnimationFrame(() => window.scrollTo(0, 0));
  }

  document.addEventListener("click", (event) => {
    const target = event.target.closest("button, a");
    if (!target) return;
    const dataset = target.dataset;

    if (dataset.go) return go(dataset.go);
    if (dataset.back !== undefined) return history.length > 1 ? history.back() : go("/home");
    if (dataset.speak) return speak(dataset.speak);
    if (dataset.privacy !== undefined) {
      state.hasSeenPrivacy = true;
      saveState();
      return renderSplash();
    }
    if (dataset.toggleVoice !== undefined) {
      state.settings.voice = !state.settings.voice;
      saveState();
      toast(state.settings.voice ? "已开启语音提示" : "已关闭语音提示");
      return route();
    }
    if (dataset.font) {
      state.settings.font = dataset.font;
      saveState();
      setFontScale();
      return toast("字号已调整");
    }
    if (dataset.continue !== undefined) return go("/plan");
    if (dataset.regenerate !== undefined) {
      state.plan = { date: today.toISOString().slice(0, 10), items: recommendPlan().map((item) => ({ ...item, status: "未开始" })) };
      saveState();
      return renderPlan();
    }
    if (dataset.useRecommendations !== undefined) {
      state.plan = { date: today.toISOString().slice(0, 10), items: recommendPlan().map((item) => ({ ...item, status: "未开始" })) };
      saveState();
      toast("已生成今日计划");
      return go("/plan");
    }
    if (dataset.libraryDim) {
      const filter = decodeURIComponent(currentRoute().split("/")[3] || "全部");
      return go(`/library/${encodeURIComponent(dataset.libraryDim)}/${encodeURIComponent(filter)}`);
    }
    if (dataset.libraryFilter) {
      const dim = decodeURIComponent(currentRoute().split("/")[2] || "全部");
      return go(`/library/${encodeURIComponent(dim)}/${encodeURIComponent(dataset.libraryFilter)}`);
    }
    if (dataset.startTask) return go(`/train/${dataset.startTask}/${dataset.level}`);
    if (dataset.easier) return go(`/prep/${dataset.easier}/L1`);
    if (dataset.exitTrain !== undefined) return confirmExitTraining();
    if (dataset.closeModal !== undefined) return target.closest(".modal-backdrop").remove();
    if (dataset.confirmExit !== undefined) {
      target.closest(".modal-backdrop").remove();
      return go("/plan");
    }
    if (dataset.dateAnswer) {
      const correct = Number(dataset.dateAnswer) === today.getDate();
      return completeTraining(correct ? 1 : 0, 1, correct ? "日期选择正确。" : "已完成练习，下次再看清今天日期。");
    }
    if (dataset.mapDir) {
      const ok = dataset.mapDir === (currentTraining.question.answer || "东南");
      return completeTraining(ok ? 1 : 0, 1, ok ? "方向判断正确。" : "已完成方向判断练习。");
    }
    if (dataset.place) {
      currentTraining.answers.push(dataset.place);
      target.classList.add("selected");
      return;
    }
    if (dataset.checkPath !== undefined) {
      const task = byId(currentTraining.taskId);
      const expected = currentTraining.question.path || (currentTraining.level === "L2" ? ["家", "银行", "医院"] : ["超市", "邮局", "医院"]);
      const answer = currentTraining.answers.slice(-expected.length);
      const ok = expected.every((item, index) => answer[index] === item);
      return completeTraining(ok ? 1 : 0, task.maxScore, ok ? "路线规划正确。" : "已完成路线规划练习。");
    }
    if (dataset.memory) {
      currentTraining.answers.push(dataset.memory);
      target.disabled = true;
      target.classList.add("selected");
      return;
    }
    if (dataset.memoryDone !== undefined) {
      const expected = currentTraining.sequence;
      const answer = currentTraining.answers;
      const exact = expected.every((item, index) => answer[index] === item);
      const partial = answer.some((item, index) => expected[index] === item);
      return completeTraining(exact ? 2 : partial ? 1 : 0, 2, exact ? "顺序完全正确。" : partial ? "记住了一部分顺序。" : "完成了回忆练习。");
    }
    if (dataset.clearCanvas !== undefined) {
      const canvas = document.querySelector("#drawCanvas");
      canvas.getContext("2d").clearRect(0, 0, canvas.width, canvas.height);
      return;
    }
    if (dataset.drawDone !== undefined) return completeTraining(2, 3, "绘图已保存，等待照护者复核。", "待复核");
    if (dataset.checkPuzzle !== undefined || dataset.checkPlan !== undefined) {
      const values = [...document.querySelectorAll(".drop-slot")].map((slot) => slot.dataset.value);
      const expected = currentTraining.sequence;
      const exactCount = expected.filter((item, index) => values[index] === item).length;
      const max = byId(currentTraining.taskId).maxScore;
      const score = max === 1 ? (exactCount === expected.length ? 1 : 0) : exactCount === expected.length ? 2 : exactCount >= Math.ceil(expected.length / 2) ? 1 : 0;
      return completeTraining(score, max, exactCount === expected.length ? "顺序完全正确。" : "完成了排序练习，部分步骤可以再巩固。");
    }
    if (dataset.recordToggle !== undefined) {
      target.textContent = target.textContent.includes("开始") ? "录音中，再点一次结束" : "开始录音";
      target.classList.toggle("selected");
      return;
    }
    if (dataset.readDone !== undefined) {
      const answer = document.querySelector("#readAnswer").value.trim();
      const score = answer.length >= 8 ? 2 : answer.length >= 2 ? 1 : 0;
      return completeTraining(score, 2, score === 2 ? "能够朗读并回答问题。" : score === 1 ? "能够朗读，回答还可以更完整。" : "已完成朗读练习。", "待复核");
    }
    if (dataset.semanticDone !== undefined) return scoreSemantic();
    if (dataset.wallet) {
      const ok = Number(dataset.wallet) === currentTraining.best;
      return completeTraining(ok ? 1 : 0, 1, ok ? "找到了钱最多的钱包。" : "完成了金额比较练习。");
    }
    if (dataset.shoppingDone !== undefined) {
      const answer = Number(document.querySelector("#shoppingAnswer").value);
      const elapsed = Math.round((Date.now() - currentTraining.startedAt) / 1000);
      const correctness = answer === currentTraining.answer ? 0.7 : 0;
      const timeScore = elapsed <= 10 ? 0.3 : elapsed <= 20 ? 0.1 : 0;
      return completeTraining(correctness + timeScore, 1, answer === currentTraining.answer ? "答案正确，反应也已记录。" : "已完成购物计算练习。");
    }
    if (dataset.trackingDone !== undefined) {
      const rate = currentTraining.hit / Math.max(1, currentTraining.totalTargets - Math.floor(currentTraining.totalTargets / 3));
      const score = rate >= 1 ? 5 : rate >= 0.8 ? 4 : rate >= 0.5 ? 2 : rate >= 0.3 ? 1 : 0;
      return completeTraining(score, 5, `点击目标 ${currentTraining.hit} 个，误点 ${currentTraining.miss} 个。`);
    }
    if (dataset.rhythmTap !== undefined) {
      if (currentTraining.onBeat) {
        currentTraining.hits += 1;
        const node = document.querySelector("#rhythmScore");
        if (node) node.textContent = currentTraining.hits;
      }
      return;
    }
    if (dataset.rhythmDone !== undefined) {
      const rate = currentTraining.hits / Math.max(1, currentTraining.beats);
      const score = rate >= 1 ? 5 : rate >= 0.8 ? 4 : rate >= 0.5 ? 2 : rate >= 0.3 ? 1 : 0;
      return completeTraining(score, 5, `跟上节奏 ${currentTraining.hits}/${currentTraining.beats} 次。`);
    }
    if (dataset.help) {
      const map = {
        听不清: "可以打开语音提示，或请照护者读一遍题目。",
        不会操作: "先点返回，再选择简单任务。每个任务开始前都有说明。",
        无法录音: "请检查浏览器麦克风权限，也可以改用输入文字。",
        重新开始: "回到任务准备页，点击开始训练即可重新来一次。",
        网络异常: "当前记录会先保存在本机，网络恢复后可同步。",
      };
      return toast(map[dataset.help]);
    }
    if (dataset.exportReport !== undefined) return toast("已生成简版报告内容，可在真实项目中接入分享能力。");
  });

  document.addEventListener("submit", (event) => {
    event.preventDefault();
    if (event.target.id !== "profileForm") return;
    const form = new FormData(event.target);
    state.profile = {
      ...state.profile,
      name: form.get("name"),
      age: form.get("age"),
      gender: form.get("gender"),
      stage: form.get("stage"),
      nickname: form.get("nickname"),
      contact: form.get("contact"),
      reminder: form.get("reminder"),
      allowHard: form.get("allowHard") === "true",
    };
    saveState();
    toast("个人信息已保存");
    renderProfile();
  });

  window.addEventListener("hashchange", route);
  if (!location.hash) location.hash = "#/splash";
  setFontScale();
  route();
})();
