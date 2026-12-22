// 內建經典抓周物品與預設問答題庫

export const PRESET_ITEMS = [
  { id: "stethoscope", name: "聽診器", icon: "🩺", desc: "仁心仁術・醫師/護理師", odds: 2.0, checked: true },
  { id: "calculator", name: "計算機", icon: "🧮", desc: "精打細算・會計/金融家", odds: 2.0, checked: true },
  { id: "microphone", name: "麥克風", icon: "🎤", desc: "魅力四射・歌手/主持人", odds: 2.0, checked: true },
  { id: "paintbrush", name: "畫筆", icon: "🎨", desc: "創意無限・藝術家/設計師", odds: 2.0, checked: true },
  { id: "seal", name: "獅子印章", icon: "🦁", desc: "領導風範・主管/政治家", odds: 2.0, checked: true },
  { id: "drumstick", name: "大雞腿", icon: "🍗", desc: "衣食無憂・福氣美食家", odds: 1.5, checked: true },
  { id: "gold", name: "金元寶", icon: "💰", desc: "財源滾滾・企業家/大富翁", odds: 2.0, checked: true },
  { id: "keyboard", name: "鍵盤滑鼠", icon: "⌨️", desc: "科技新貴・工程師/駭客", odds: 2.0, checked: true },
  { id: "ball", name: "美式足球", icon: "🏈", desc: "活力滿滿・運動健將", odds: 2.5, checked: true },
  { id: "camera", name: "相機", icon: "📸", desc: "捕捉美好・攝影師/創作者", odds: 2.5, checked: true },
  { id: "globe", name: "地球儀", icon: "🌍", desc: "放眼世界・外交官/探險家", odds: 2.5, checked: false },
  { id: "blocks", name: "積木", icon: "🧱", desc: "巧手構築・建築師/空間大師", odds: 2.5, checked: false },
  { id: "book", name: "書本", icon: "📚", desc: "博學多聞・學者/教授", odds: 2.0, checked: false },
  { id: "gavel", name: "木槌", icon: "🔨", desc: "公正嚴明・律師/法官", odds: 3.0, checked: true },
  { id: "passport", name: "護照機票", icon: "✈️", desc: "遨遊四海・機師/旅行家", odds: 2.5, checked: false },
  { id: "blackboard", name: "小黑板", icon: "🧑‍🏫", desc: "作育英才・教師/藝術家", odds: 2.0, checked: true },
  { id: "abacus", name: "算盤", icon: "🧮", desc: "精打細算・會計/金融業", odds: 2.0, checked: true },
  { id: "robot", name: "機器人", icon: "🤖", desc: "科技領航・工程師/AI產業", odds: 2.5, checked: true },
  { id: "xylophone", name: "木琴", icon: "🎵", desc: "音感絕佳・音樂家/演奏家", odds: 2.5, checked: true },
  { id: "airplane", name: "木飛機", icon: "✈️", desc: "翱翔天際・飛行員/航空業", odds: 2.5, checked: true },
  { id: "clapperboard", name: "場記板", icon: "🎬", desc: "星光閃耀・導演/影視行業", odds: 2.5, checked: true },
  { id: "calligraphy", name: "毛筆", icon: "🖌️", desc: "文采斐然・書法家/文人", odds: 2.0, checked: true },
  { id: "spatula", name: "鍋鏟", icon: "🍳", desc: "廚藝精湛・廚師/餐飲業", odds: 2.0, checked: true },
  { id: "piano", name: "鋼琴", icon: "🎹", desc: "琴藝高超・音樂家/作曲家", odds: 2.5, checked: true },
  { id: "spoon", name: "小湯匙", icon: "🥄", desc: "烹飪天才・米其林主廚", odds: 2.0, checked: false }
];

export const DEFAULT_QUESTIONS = [
  {
    q: "寶寶剛出生時的體重是多少公克？",
    options: ["2,850g", "3,120g", "3,460g", "3,780g"],
    answer: 1,
    timeLimit: 15
  },
  {
    q: "半夜寶寶哭鬧時，最常第一個跳起來泡奶的是誰？",
    options: ["神隊友爸爸", "超人媽媽", "兩個人猜拳決定", "阿公阿嬤搶著抱"],
    answer: 0,
    timeLimit: 15
  },
  {
    q: "寶寶學會叫的第一個有意義稱謂是什麼？",
    options: ["爸爸", "媽媽", "阿嬤", "ㄋㄟㄋㄟ"],
    answer: 1,
    timeLimit: 15
  },
  {
    q: "下列哪一樣是寶寶目前最愛的副食品/點心？",
    options: ["香甜香蕉泥", "南瓜濃湯", "米餅餅乾", "水煮花椰菜"],
    answer: 2,
    timeLimit: 15
  },
  {
    q: "寶寶聽到哪種聲音會立刻停下來看或笑出來？",
    options: ["塑膠袋揉搓聲", "吹風機聲音", "爸爸打噴嚏", "巧虎主題曲"],
    answer: 3,
    timeLimit: 15
  }
];

export const AVATARS = ["🐻", "🐰", "🦊", "🐶", "🐱", "🐼", "🐨", "🦁", "🐯", "🐸", "🐷", "🐵", "🦄", "🐧", "🐣", "🐳"];
