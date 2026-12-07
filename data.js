/**
 * 悪魔狂信者タイプ診断 - 設定およびマスタデータ
 * 
 * 質問内容、パラメータ定義、回答選択肢、診断結果タイプとその判定条件、
 * およびシステム画像アセットの設定を管理します。
 */

// ==========================================================================
// 0. システム画像アセット設定 (タイトルロゴ、タブアイコン、ボタン画像など)
// 画像パス（例: "assets/images/title_logo.png"）を指定すると画像表示に切り替わります。
// 空文字 "" の場合は、テキストや標準の絵文字アイコンが表示されます。
// ボタン画像は通常時（defaultImg）とアクティブ時（activeImg: ホバー・タップ・選択・維持時）で切り替え可能です。
// ==========================================================================
const UI_ASSETS = {
  // システムタイトル (空文字ならテキスト「狂信タイプ診断」)
  titleImage: "", // 例: "assets/images/title_logo.png"
  // ヘッダータイトル左のアイコン画像 (空文字なら絵文字「🩸」)
  headerIcon: "assets/icon/header.png", // 例: "assets/images/header_icon.png"

  // ナビゲーションタブ
  tabs: {
    quiz: {
      icon: "",                                           // タブタイトルの横のアイコン画像 (例: "assets/images/tab_quiz_icon.png")
      buttonImg: "assets/button/typetest_inactive.png",            // タブボタン全体を画像にする場合 (通常時)
      buttonActiveImg: "assets/button/typetest_active.png" // タブボタンのアクティブ時（表示中・ホバー・タップ時）画像
    },
    tuning: {
      icon: "assets/icon/makeorifana.png",                                           // 例: "assets/images/tab_tuning_icon.png"
      buttonImg: "assets/button/makeorifana_inactive.png",
      buttonActiveImg: "assets/button/makeorifana_active.png"
    },
    encyclopedia: {
      icon: "assets/icon/encyclopedia.png",                                           // 例: "assets/images/tab_encyclopedia_icon.png"
      buttonImg: "assets/button/encyclopedia_inactive.png",
      buttonActiveImg: "assets/button/encyclopedia_active.png"
    }
  },

  // 各種主要アクションボタン (通常時とアクティブ時で画像切り替え可能、デフォルトは原寸表示。width/height等の指定も可能)
  buttons: {
    // 狂信タイプ診断: 結果表示ボタン
    submitQuiz: {
      defaultImg: "", // 例: "assets/images/btn_submit_quiz.png"
      activeImg: ""   // 例: "assets/images/btn_submit_quiz_active.png"
    },
    // オリ狂を作ろう: 召喚ボタン
    submitTuning: {
      defaultImg: "", // 例: "assets/images/btn_submit_tuning.png"
      activeImg: ""
    },
    // 結果画面: はじめからボタン
    retryQuiz: {
      defaultImg: "", // 例: "assets/images/btn_retry.png"
      activeImg: ""
    },
    // 結果画面: 図鑑で確認するボタン
    goEncyclopedia: {
      defaultImg: "", // 例: "assets/images/btn_view_encyclopedia.png"
      activeImg: ""
    },
    // TAP! リセットボタン
    tapReset: {
      defaultImg: "assets/button/TAP.png",
      activeImg: "assets/button/TAP_hover.png"
    },
    // ヘッダー: インフォメーションボタン
    headerInfo: {
      defaultImg: "", // 例: "assets/button/info.png"
      activeImg: ""   // 例: "assets/button/info_active.png"
    }
  },

  // ★狂信タイプ診断の選択肢 ＆ TAP確認モーダルボタン（うなずく／・・・）共通のボーダー画像設定 (border-image)
  choiceBorderImage: {
    source: "assets/button/option.png",               // 通常時ボーダー画像パス
    activeSource: "assets/button/option_selected.png", // アクティブ時（選択状態・ホバー・タップ時）のボーダー画像パス
    slice: "39",                                      // スライスの設定（例: 39 または "39 fill"）
    width: "30px",                                    // 枠線の太さ（例: "30px" または 30）
    repeat: "round",                                  // repeat | round | stretch
    outset: "14px"                                    // アウトセット
  },

  // ★図鑑コンプリート（全20種解放）時に図鑑画面の右下（No.20の右側右寄せ／スマホはNo.20直下）へ表示する画像
  encyclopediaComplete: {
    image: "", // 例: "assets/images/encyclopedia_complete.png"
    alt: "図鑑コンプリート記念画像"
    // width: 220, // 必要に応じてサイズ指定も可能（未指定時は原寸・max-width: 100%）
  }
};

// ==========================================================================
// 0-2. 初回起動時（初めてユーザーIDを作成するとき）に表示する注意書きモーダル設定
// ★タイトル・本文・ボタン文言はここから自由に書き換えられます。
//   paragraphs 配列の要素が1段落ずつ表示されます（文字列内の \n も改行になります）。
// ==========================================================================
const FIRST_VISIT_NOTICE = {
  title: "ご利用にあたっての注意書き",
  paragraphs: [
    "本サイトは「でびるコネクショん」の非公式・個人制作による二次創作性格診断ゲームです。\n公式様および関係者様とは一切関係ございません。",
    "診断結果や図鑑の収集データは、お使いのブラウザ（LocalStorage）に自動保存されます。\nブラウザのキャッシュ削除やシークレットモード等ではデータが消去される場合がありますのでご注意ください。",
    "※この注意文は data.js の FIRST_VISIT_NOTICE から自由に書き換えられます。"
  ],
  buttonText: "理解してはじめる"
};

// 1. 診断パラメータ定義 (各 0〜100)
// imageUrl に画像パス（例: "assets/images/param_faith.png"）を指定可能。
// 空文字 "" の場合は、自動で icon の絵文字が表示されます。
const PARAMETERS = {
  faith: {
    id: "faith",
    name: "信仰度",
    description: "かの大悪魔に魂を捧げる覚悟と盲信の深さ。",
    color: "#e63946",
    icon: "🩸",
    imageUrl: "assets/icon/faith.png" // 例: "assets/images/param_faith.png"
  },
  curiosity: {
    id: "curiosity",
    name: "好奇心",
    description: "未知の禁忌や隠された真実を知りたいという飽くなき欲求。",
    color: "#a855f7",
    icon: "👁️",
    imageUrl: "assets/icon/curiosity.png"
  },
  happiness: {
    id: "happiness",
    name: "幸福度",
    description: "自身の現状や狂気的な境遇に対する満足感と高揚感。",
    color: "#eab308",
    icon: "✨",
    imageUrl: "assets/icon/happiness.png"
  },
  ethicsCollapse: {
    id: "ethicsCollapse",
    name: "倫理感の欠如",
    description: "世間の道徳や人道を平然と踏み越える異常性の度合い。",
    color: "#6b7280",
    icon: "💀",
    imageUrl: "assets/icon/ethicless.png"
  },
  godAffection: {
    id: "godAffection",
    name: "エメラルド色の神",
    description: "\"神\"への愛の度合い。どう見ても赤色にしか見えない。",
    color: "#38f8b8ff",
    icon: "🕊️",
    imageUrl: "assets/icon/akawaka.png"
  }
};

// 2. 回答の5段階定義と乗数 (係数)
const ANSWER_CHOICES = [
  { value: 5, label: "よく当てはまる", multiplier: 1.0 },
  { value: 4, label: "やや当てはまる", multiplier: 0.5 },
  { value: 3, label: "どちらともいえない", multiplier: 0.0 },
  { value: 2, label: "あまり当てはまらない", multiplier: -0.5 },
  { value: 1, label: "全く当てはまらない", multiplier: -1.0 }
];

// 3. 診断質問リスト (全16問)
// weights: 各質問の重要度 (この値 × 回答のmultiplier でパラメータが足し引きされます)
const QUESTIONS = [
  {
    id: 1,
    text: "禁じられた書物や封印された知識と聞くと、危険を冒してでも読みたくなる。",
    weights: { curiosity: 22, ethicsCollapse: 8 }
  },
  {
    id: 2,
    text: "崇高な目的のためであれば、多少の犠牲や裏切りはやむを得ないと思う。",
    weights: { ethicsCollapse: 25, faith: 10 }
  },
  {
    id: 3,
    text: "世界の理から外れた強大な闇の力に魅了され、自ら身を委ねたい衝動がある。",
    weights: { faith: 26, curiosity: 10 }
  },
  {
    id: 4,
    text: "たとえ周囲から狂人と呼ばれようと、自分の今の生き方にはとても満足している。",
    weights: { happiness: 24, faith: 8 }
  },
  {
    id: 5,
    text: "かつて自分を救ってくれた神や光の温もりを、今でも完全に憎み切ることはできない。",
    weights: { godAffection: 28, faith: -10 }
  },
  {
    id: 6,
    text: "誰かが苦痛に歪む表情や混沌とした破滅の光景に、密かな美しさを感じてしまう。",
    weights: { ethicsCollapse: 26, happiness: 10 }
  },
  {
    id: 7,
    text: "偉大なる主（悪魔）のためなら、自らの命や記憶さえも喜んで捧げる覚悟がある。",
    weights: { faith: 28, ethicsCollapse: 12 }
  },
  {
    id: 8,
    text: "神の定めた退屈な平和よりも、悪魔がもたらす激動と知的好奇心に満ちた世界を愛する。",
    weights: { curiosity: 20, faith: 15, godAffection: -15 }
  },
  {
    id: 9,
    text: "日々の儀式や契約の代償を払っている瞬間こそ、生きている実感を最も強く味わえる。",
    weights: { happiness: 22, faith: 14 }
  },
  {
    id: 10,
    text: "たとえ闇の魔術を行使していても、心のどこかで神の赦しや救済を求めている気がする。",
    weights: { godAffection: 25, ethicsCollapse: -12 }
  },
  {
    id: 11,
    text: "他人の感情や命の重みについて、最近は単なる数値や物質のように感じることが増えた。",
    weights: { ethicsCollapse: 24, curiosity: 12 }
  },
  {
    id: 12,
    text: "どれほど恐ろしい怪異や深淵の深さを目の当たりにしても、恐怖より探究心が勝ってしまう。",
    weights: { curiosity: 26, happiness: 10 }
  },
  {
    id: 13,
    text: "神と悪魔、どちらが真の勝者となろうが、自分に奇跡や恩恵をもたらす者を讃えたい。",
    weights: { godAffection: 18, faith: 12, happiness: 15 }
  },
  {
    id: 14,
    text: "自分は至高の幸福の中にあり、他者が哀れに見えて仕方がない。",
    weights: { happiness: 25, ethicsCollapse: 14 }
  },
  {
    id: 15,
    text: "魂を売ったことに一片の悔いもない。永遠の暗黒こそが私の真の安らぎである。",
    weights: { faith: 28, godAffection: -25, happiness: 15 }
  },
  {
    id: 16,
    text: "世界の滅びや終末の予兆を感じたとき、恐れよりも先に高揚感が湧き上がる。",
    weights: { faith: 18, ethicsCollapse: 18, happiness: 12 }
  }
];

// 4. パラメータの5段階丸め込み基準 (0〜100 を 1〜5 の段階に丸める)
function getLevel(score) {
  if (score <= 20) return 1; // 極低 (E)
  if (score <= 40) return 2; // 低 (D)
  if (score <= 60) return 3; // 中 (C)
  if (score <= 80) return 4; // 高 (B)
  return 5;                  // 極高 (A/S)
}

const LEVEL_LABELS = {
  1: { text: "極低", badge: "E", stars: "★☆☆☆☆" },
  2: { text: "低", badge: "D", stars: "★★☆☆☆" },
  3: { text: "中", badge: "C", stars: "★★★☆☆" },
  4: { text: "高", badge: "B", stars: "★★★★☆" },
  5: { text: "極高", badge: "A", stars: "★★★★★" }
};

// 5段階レベルから内部スコア(0〜100)への変換定義 (オリ狂を作ろうモードで使用)
const LEVEL_TO_RAW_MAP = {
  1: 10, // 極低 (0〜20 の代表値)
  2: 30, // 低   (21〜40 の代表値)
  3: 50, // 中   (41〜60 の代表値)
  4: 70, // 高   (61〜80 の代表値)
  5: 95  // 極高 (81〜100 の代表値)
};

// 5. 各パラメータの段階別フレーバーテキスト (オリ狂を作ろうモード用)
const PARAM_FLAVOR_TEXTS = {
  faith: {
    1: "上辺だけ。目的は他にある。",
    2: "主への疑念が拭えない。本当にこのまま信仰し続けるべきなのか？",
    3: "基本的に信仰している。しかし何かきっかけがあれば揺らぐかもしれない。",
    4: "何よりも主に付き従うことに喜びを感じる。自身の意志を持つことに恐怖すら感じる。",
    5: "「主がおわしてようやく私は肺を膨らませられるのです。主がおわしてようやく私は二つの足を地に付けて歩めるのです。」"
  },
  curiosity: {
    1: "知らないものには触れたくない。特にその後なにか恐ろしいことが待っているのなら……。",
    2: "危険を冒してまで未知に触れようとするのは正気じゃないと思っている。",
    3: "開けるなと言われたら開けたくなるのは一般的だろう。",
    4: "「今日はここまで……あ、やっぱこれ気になるからもうちょい……あ、これも気になるああ待って待って」",
    5: "見逃したものがあるかもしれないまま死ぬなんてありえない！！死んだほうがマシだ！！"
  },
  happiness: {
    1: "「どうしてこんなことになってしまったんだろう……。逃げたい。逃げたい。逃げたい。逃げなきゃ。」",
    2: "目の前で起こる物事全てが心をすり抜けていくようだ。一方虚空からは得体のしれない不安と焦りが背筋に這い寄ってくる。",
    3: "この環境で普通でいられるのは普通でないと思う。",
    4: "未来への展望を思い浮かべては笑みを浮かべてしまう。どうやら未来があると思っているらしい。",
    5: "「今までで一番幸せ！！」"
  },
  ethicsCollapse: {
    1: "信号無視したら1ヶ月は罪悪感で落ち込む。",
    2: "他人を傷付けることに強い忌避感を覚える。できることなら避けたかった。",
    3: "あなたと同様にほどほどにルールを守りほどほどにズルをする。",
    4: "「この犠牲は私の高尚な目的によって払われた。謹んでお悔やみ申し上げよう。」",
    5: "「悪いことってなんで悪いことなの？ロードすれば全部元通りにできるのに……。」"
  },
  godAffection: {
    1: "「・・・」",
    2: "藻掻く自分を舞台の外側から覗き込んでくるあの影が恨めしい。",
    3: "なんもしてないのにあの神様を怒らせちゃったようだ。",
    4: "ロードとセーブの力を与えてくれたことに、そしてこの最果てまでついてきてくれたことに心の底から感謝している。",
    5: "「キミは実に愚かだね」"
  }
};

// 6. レアリティ定数 ＆ 診断結果マスタ定義 (全20タイプ)
// -------------------------------------------------------------
// 【RARITY 定数について】
// 各タイプの rarity には RARITY.FR / RARITY.SSR / RARITY.SR / RARITY.R / RARITY.N を指定します。
// 指定したレアリティに応じて style.css の --rarity-color-* 変数の色が自動適用されます。
//
// 【checkCondition の引数について】
// checkCondition: (levels, raw, context) => boolean
// - levels: 各パラメータの5段階レベル (1〜5)
// - raw: 各パラメータの内部スコア (0〜100)
// - context: 判定コンテキスト情報
//     context.mode        : "quiz" (狂信タイプ診断) または "free_tuning" (オリ狂を作ろう)
//     context.isQuiz      : 狂信タイプ診断モードなら true
//     context.isTuning    : オリ狂を作ろうモードなら true
//     context.allNeutral  : 狂信タイプ診断ですべて「どちらとも言えない(3)」を選び続けた場合 true
//     context.isAllNeutral: 同上 (エイリアス)
//
// ★モード限定結果の作り方例:
//   // 狂信タイプ診断限定にしたい場合:
//   if (!context.isQuiz) return false;
//   // オリ狂を作ろう限定にしたい場合:
//   if (!context.isTuning) return false;
//   // 全問「どちらとも言えない」限定にしたい場合:
//   return context.isQuiz && context.allNeutral;
// -------------------------------------------------------------
const RARITY = Object.freeze({
  FR: "FR",
  SSR: "SSR",
  SR: "SR",
  R: "R",
  N: "N"
});

const RESULT_TYPES = [
  {
    id: "indecisive_or",
    no: "01",
    name: "優柔不断",
    subtitle: "いつか痛い目見るぞ",
    rarity: RARITY.FR,
    avatar: "👁️🪞",
    imageUrl: "assets/images/No1.png",
    quote: "「こう……選択肢があると……選べなくて……。」",
    description: "「診断」なのだから1つはまともに答えて欲しかった。もしくは興味本位で選択したのなら結構な好奇心をお持ちなことである。",
    hint: "狂信タイプ診断にて明確な回答を一つも出さない。",
    priority: 150, // 最優先判定
    checkCondition: (levels, raw, context) => {
      // 狂信タイプ診断モード かつ 全問「どちらともいえない」を選択した場合のみ
      return context.isQuiz && context.allNeutral;
    }
  },
  {
    id: "collapsed_ego",
    no: "02",
    name: "自我の崩壊",
    subtitle: "強欲の末路",
    rarity: RARITY.FR,
    avatar: "👑🌑",
    imageUrl: "assets/images/No2.png",
    quote: "「隗｣隱ｭ縺輔ｌ繧九→諤昴▲縺ｦ縺溘ｏ」",
    description: "全盛りはちょっと欲張りすぎだ。それに特徴が多すぎると読者はキャラクター性を掴みにくくなる。禁書よりもキャラクター作りの参考書とか買って読んだほうが良いだろう。",
    hint: "全てのステータスを最大にした最強のオリ狂を作る。",
    priority: 150,
    checkCondition: (levels, raw, context) => {
      return context.isTuning && levels.faith == 5 && levels.curiosity == 5 && levels.happiness == 5 && levels.ethicsCollapse == 5 && levels.godAffection == 5;
    }
  },
  {
    id: "fanatic_apostle",
    no: "03",
    name: "真っ赤な無垢",
    subtitle: "無知の罪",
    rarity: RARITY.N,
    avatar: "👑🩸",
    imageUrl: "assets/images/No3.png",
    quote: "「主様！言われた通り召喚部屋のお掃除が終わりました！ 次は何をしますか！主様！」",
    description: "邪心というより本心から主を尊敬している。騙されやすく、主の命令なら大抵のことは実行するだろう。他人を傷つけることに対しては強い抵抗感を示すが、適当に説得すればやり遂げてくれる。この子の曇らせが見たいわ！",
    hint: "信仰度が高く好奇心はやや高い程度。倫理観の崩壊度は極めて低い。",
    priority: 21,
    checkCondition: (levels, raw, context) => {
      return levels.faith >= 3 && levels.curiosity >= 2 && levels.ethicsCollapse <= 2;
    }
  },
  {
    id: "blissful_sacrifice",
    no: "04",
    name: "蒐集家",
    subtitle: "コレクター",
    rarity: RARITY.N,
    avatar: "🕯️✨",
    imageUrl: "assets/images/No4.png",
    quote: "「えっ！今のセリフ初めて聞いた！メモしておきたいからもう一回言ってください！」",
    description: "フラグからセリフまで全て網羅したいタイプ。探求しすぎて狂信者になってしまったようだ。この袋小路には知らないセリフやシーンに溢れており満足しているようだ。蒐集が終わったときどうなるんだろうね。",
    hint: "好奇心が極めて高い。信仰度と倫理観の崩壊度は低い。",
    priority: 21,
    checkCondition: (levels, raw, context) => {
      return levels.faith <= 3 && levels.curiosity >= 4 && levels.ethicsCollapse <= 3;
    }
  },
  {
    id: "zealot_inquisitor",
    no: "05",
    name: "敬虔な下僕",
    subtitle: "都合のいい駒",
    rarity: RARITY.N,
    avatar: "⚖️🔥",
    imageUrl: "",
    quote: "「」",
    description: "",
    hint: "信仰度と幸福度が高い。好奇心とエメラルド色の神への好感度は低い。",
    priority: 26,
    checkCondition: (levels, raw, context) => {
      return levels.faith >= 3 && levels.curiosity <= 3 && levels.happiness >= 3 && levels.godAffection <= 3;
    }
  },
  {
    id: "forbidden_scholar",
    no: "06",
    name: "ギャグ漫画時空の赤ローブ",
    subtitle: "佐茂奈荘の住人",
    rarity: RARITY.N,
    avatar: "📜👁️",
    imageUrl: "",
    quote: "「もう禁忌魔法なんてコリゴリだよォ～！」",
    description: "佐茂奈(さもな)荘に住んでおり、他の入居者は召喚士とエクソシスト。3人で素朴な日常を営みながら、ときおり(2時間に1度)起こるトラブルでドタバタを繰り広げるギャグコメディ。オチは必ずTAP!で終わらせるのがお約束だが、次巻では何事もなかったかのように復活している。幸福度の高い狂信者が少ないせいでフォールバックになってしまったようだ。",
    hint: "幸福度が高い。",
    priority: 1,
    checkCondition: (levels, raw, context) => {
      return levels.happiness >= 3;
    }
  },
  {
    id: "unyielding_survivor",
    no: "07",
    name: "迷える子山羊",
    subtitle: "",
    rarity: RARITY.N,
    avatar: "🐺🗡️",
    imageUrl: "",
    quote: "「」",
    description: "信仰心など微塵もなく、ただ自らの生存と利益のために悪魔の力を騙し取る野良狂信者。狡猾な倫理崩壊と強い生存本能を武器に地獄を渡り歩きます。",
    hint: "いずれの項目も中程度。",
    priority: 31,
    checkCondition: (levels, raw, context) => {
      return levels.faith >= 2 && levels.faith <= 4 && levels.curiosity >= 2 && levels.curiosity <= 4 && levels.ethicsCollapse >= 2 && levels.ethicsCollapse <= 4 && levels.happiness >= 2 && levels.happiness <= 4 && levels.godAffection >= 2 && levels.godAffection <= 4;
    }
  },
  {
    id: "mad_carnival_jester",
    no: "08",
    name: "魔力タンク",
    subtitle: "一家に一台",
    rarity: RARITY.R,
    avatar: "🃏🎪",
    imageUrl: "",
    quote: "「・・・」",
    description: "国語0点の無能なので、主様の手によって効率よく魔力を提供できる道具に作り替えられてしまった。怠惰の根を動かすとビクついて少々気持ち悪いが、魔力を安定して吸収できるのはやはり魅力的である。幸せそうな顔をしているしこれがWIN-WINというやつだろう。",
    hint: "信仰度と幸福度が高い。好奇心は極めて低い。",
    priority: 22,
    checkCondition: (levels, raw, context) => {
      return levels.faith >= 3 && levels.curiosity <= 2 && levels.happiness >= 3;
    }
  },
  {
    id: "hedonist_heretic",
    no: "09",
    name: "エンジョイ系狂信",
    subtitle: "欲望のままに踊る享楽の使徒",
    rarity: RARITY.R,
    avatar: "🍷🎭",
    imageUrl: "",
    quote: "「敬虔な祈りなど退屈なだけ。悪魔様のおかげで今日も最高に楽しいよ！」",
    description: "教義には興味がなく、契約によって得られる快楽や刺激を貪り尽くす享楽派。倫理は完全に崩壊していますが、幸福度は常に高く、宴を続けます。",
    hint: "倫理観の崩壊度が低く、信仰度はさらに極めて低い。幸福度は高い。",
    priority: 27,
    checkCondition: (levels, raw, context) => {
      return levels.faith <= 2 && levels.ethicsCollapse <= 3 && levels.happiness >= 3 && levels.godAffection >= 2 && levels.godAffection <= 4;
    }
  },
  {
    id: "innocent_abyss_child",
    no: "10",
    name: "K(教祖)ルート",
    subtitle: "悪意なき無邪気さで悪魔と戯れる者",
    rarity: RARITY.R,
    avatar: "🧸🩸",
    imageUrl: "",
    quote: "「悪魔さん、今日もあそぼ！ え？ 生贄？ よくわからないけど楽しいね！」",
    description: "倫理観は無垢なまま、極めて高い幸福度と好奇心で悪魔と友達感覚で接する特異な存在。その濁りなき純真さゆえに、悪魔からもペットのように可愛がられています。",
    hint: "倫理観の崩壊度が高く、信仰度はさらに極めて高い。幸福度は低い。",
    priority: 25,
    checkCondition: (levels, raw, context) => {
      return levels.faith >= 4 && levels.curiosity >= 2 && levels.curiosity <= 3 && levels.ethicsCollapse >= 3 && levels.happiness <= 3;
    }
  },
  {
    id: "double_agent",
    no: "11",
    name: "赤い、赤い後悔",
    subtitle: "光と闇の狭間で揺れる境界人",
    rarity: RARITY.R,
    avatar: "⚖️🌓",
    imageUrl: "",
    quote: "「悪魔の力も神の奇跡も、要は使い手次第……どちらの顔も捨てられませんね。」",
    description: "悪魔に魂を売り渡しながらも、神への好意や奇跡への執着を捨てきれずにいる特異な狂信者。光と闇の両派閥から力を引き出し、自らの思惑のために綱渡りを続けます。",
    hint: "信仰度と好奇心が低く、幸福度はさらに極めて低い。",
    priority: 20,
    checkCondition: (levels, raw, context) => {
      return levels.faith <= 3 && levels.curiosity <= 3 && levels.happiness <= 2;
    }
  },
  {
    id: "despairing_nihilist",
    no: "12",
    name: "エクソシスト",
    subtitle: "無に帰することを希求する亡霊",
    rarity: RARITY.R,
    avatar: "🕳️🌧️",
    imageUrl: "",
    quote: "「世界も、私も、神も悪魔も……すべて等しく灰になればいい。」",
    description: "幸福度が極端に低く、すべてに絶望した末に悪魔の門を叩いた狂信者。自らと世界を消滅させる手段として深淵の力を求めます。",
    hint: "信仰度と好奇心が極めて低い。倫理観の崩壊度は高い。",
    priority: 25,
    checkCondition: (levels, raw, context) => {
      return levels.faith <= 2 && levels.curiosity <= 2 && levels.ethicsCollapse >= 3 && levels.godAffection >= 2 && levels.godAffection <= 4;
    }
  },
  {
    id: "nostalgic_penitent",
    no: "13",
    name: "愚かな傀儡",
    subtitle: "後悔に苛まれながら跪く哀しき信者",
    rarity: RARITY.SR,
    avatar: "💧⛓️",
    imageUrl: "",
    quote: "「神よ……なぜあの時、私を救ってくださらなかったのですか……。」",
    description: "悪魔と契約した過去を激しく悔やみ、今なおかつての神の光を恋い焦がれる信徒。心の底では常に奇跡の神の赦しを待ち望んでいます。",
    hint: "好奇心と幸福度が極めて低く、信仰度は高い。",
    priority: 20,
    checkCondition: (levels, raw, context) => {
      return levels.faith >= 3 && levels.curiosity <= 2 && levels.happiness <= 2;
    }
  },
  {
    id: "saintly_cultist",
    no: "14",
    name: "ボクの狂信者だったんだ！",
    subtitle: "エメラルド色の神の狂信者",
    rarity: RARITY.SR,
    avatar: "🕊️🖤",
    imageUrl: "",
    quote: "「ようやく話してくれたね」",
    description: "",
    hint: "好奇心が高く、エメラルド色の神への好感度はさらに極めて高い。信仰度は低い。",
    priority: 20,
    checkCondition: (levels, raw, context) => {
      return levels.faith <= 3 && levels.curiosity >= 3 && levels.godAffection >= 4;
    }
  },
  {
    id: "cold_executioner",
    no: "15",
    name: "復讐者",
    subtitle: "アヴェンジャー",
    rarity: RARITY.SR,
    avatar: "⚔️🩸",
    imageUrl: "assets/images/No15.png",
    quote: "「憎い憎い憎い。すべてが憎い。放っておいてくれればこんな目には遭わなかったのに！」",
    description: "幾度ものループに巻き込まれ、幾つもの不幸な結末を経験することになったのは全てあのエメラルド色の神のせいだとみなし、憎悪している。でびるんのことは同じ不幸に巻き込まれた被害者だと認識しており、信仰心というより同情心から付き従っている。",
    hint: "倫理観の崩壊度が高く、幸福度とエメラルド色の神への好感度は極めて低い。",
    priority: 20,
    checkCondition: (levels, raw, context) => {
      return levels.ethicsCollapse >= 4 && levels.happiness <= 2 && levels.godAffection <= 2;
    }
  },
  {
    id: "contract_lawyer",
    no: "16",
    name: "狂科学者",
    subtitle: "マッドサイエンティスト",
    rarity: RARITY.SR,
    avatar: "🖋️📜",
    imageUrl: "assets/images/No16.png",
    quote: "「」",
    description: "",
    hint: "好奇心と倫理観の崩壊度が極めて高く、信仰度はさらに極めて低い。幸福度とエメラルド色の神への好感度は低い。",
    priority: 35,
    checkCondition: (levels, raw, context) => {
      return levels.faith <= 2 && levels.curiosity >= 4 && levels.ethicsCollapse >= 4 && levels.happiness <= 3 && levels.godAffection <= 3;
    }
  },
  {
    id: "chaos_dabbler",
    no: "17",
    name: "埋まらない心",
    subtitle: "",
    rarity: RARITY.SR,
    avatar: "🔮🃏",
    imageUrl: "",
    quote: "「ああ、神様悪魔様。私はどこまで往けば満たされるのでしょう？」",
    description: "本当は初めは幸せであったのかもしれない。でもあとほんの少し幸せになりたかった。どれだけ探求してもあとひとかけらの幸せが見つからない。神の奇跡だけでは飽き足らない。禁忌に手を染めても望みは叶わない。悪魔に心酔しても満たされない。いつの間にか後戻りができなくなっていた。",
    hint: "信仰度と好奇心とエメラルド色の神への好感度が高く、幸福度は極めて低い。",
    priority: 21,
    checkCondition: (levels, raw, context) => {
      return levels.faith >= 3 && levels.curiosity >= 3 && levels.happiness <= 2 && levels.godAffection >= 3;
    }
  },
  {
    id: "devoted_acolyte",
    no: "18",
    name: "YOUはどうして狂信に？",
    subtitle: "好きな色：赤",
    rarity: RARITY.SSR,
    avatar: "📖🕯️",
    imageUrl: "",
    quote: "「このローブオシャレでしょ？お気に入りなんだ～」",
    description: "なんで狂信者になったのか分からない。もしかしたらただ赤色が好きで赤ローブを着ているだけの一般人だったのかもしれない。だとしたら狂信図鑑に登録してしまい申し訳ない。",
    hint: "好奇心が低く、信仰度と倫理観の崩壊度が極めて低い。幸福度とエメラルド色の神への好感度はやや高い。",
    priority: 30,
    checkCondition: (levels, raw, context) => {
      return levels.faith <= 2 && levels.curiosity <= 3 && levels.ethicsCollapse <= 2 && levels.happiness >= 2 && levels.godAffection >= 2;
    }
  },
  {
    id: "hollow_shell",
    no: "19",
    name: "虚無",
    subtitle: "",
    rarity: RARITY.SSR,
    avatar: "🌫️🫥",
    imageUrl: "assets/images/No19.png",
    quote: "「」",
    description: "何を見ても何をしても心を揺さぶられない。何も感じない。誰かの好奇心を満たすために動く空の器のようだ。",
    hint: "信仰度と好奇心と倫理観の崩壊度が極めて低い。幸福度とエメラルド色の神への好感度は中程度。",
    priority: 50,
    checkCondition: (levels, raw, context) => {
      return levels.faith <= 2 && levels.curiosity <= 2 && levels.ethicsCollapse <= 2 && levels.happiness >= 2 && levels.happiness <= 4 && levels.godAffection >= 2 && levels.godAffection <= 4;
    }
  },
  {
    id: "hedonist_drifter",
    no: "20",
    name: "エンジョイ系狂人",
    subtitle: "",
    rarity: RARITY.SSR,
    avatar: "🍰🍞",
    imageUrl: "assets/images/No20.png",
    quote: "「地獄の底から貴方に逢いに馳せ参じました……愛だけにィッ！！」",
    description: "根本が歪み切っている。ハッピーエンドの世界はまるで深海魚にとっての花畑のようで、鮮やかな色彩と陽光は自分の存在を否定し息をすることもままならない。こういう手合いにとっては閉じた海淵の底であろうとも冷たい深海のほうがはるかに人生を楽しむことができるのだ。",
    hint: "エメラルド色の神への好感度が高く、信仰度、好奇心、倫理観の崩壊度、幸福度はさらに極めて高い。",
    priority: 60,
    checkCondition: (levels, raw, context) => {
      return levels.faith >= 4 && levels.curiosity >= 4 && levels.ethicsCollapse >= 4 && levels.happiness >= 4 && levels.godAffection >= 3;
    }
  }
];
