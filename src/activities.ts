import { type Tag } from './models/tag';

export type Activity = {
  platform: { name: string; url: string };
  title: string;
  description: string;
  publishedDate: string;
  tags: Tag[];
  url: string;
};

export const ACTIVITIES: Activity[] = [
  {
    platform: {
      name: 'Google Play',
      url: 'https://play.google.com/',
    },
    title: 'Flash Shape - Visual Memory',
    description: 'Memorize shapes and reproduce them from memory.',
    publishedDate: '2026-06-01T00:00:00+09:00',
    tags: [
      { id: 'android', name: 'Android' },
      { id: 'android-app', name: 'Androidアプリ' },
    ],
    url: 'https://play.google.com/store/apps/details?id=io.github.daiji256.mdgames.flashshape',
  },
  {
    platform: {
      name: '長岡高専',
      url: 'https://www.nagaoka-ct.ac.jp/',
    },
    title: '長岡高専・電子制御工学科・最近のできごと2023No.4 | 卒業式&修了式',
    description:
      'アオーレ長岡のアリーナを会場として，第56回卒業式・第21回専攻科修了式が挙行されました。電子制御工学科からは29名が卒業となり，代表で明田川さんが卒業証書を校長から受け取りました。また，電子制御工学科出身の専攻科生7名が修了しました。',
    publishedDate: '2022-03-19T00:00:00+09:00',
    tags: [
      { id: 'nagaoka-kosen', name: '長岡高専' },
      { id: 'kosen', name: '高専' },
    ],
    url: 'https://www.nagaoka-ct.ac.jp/ec/2021/news2021_04.shtml#Mar19a_2022',
  },
  {
    platform: {
      name: '長岡高専',
      url: 'https://www.nagaoka-ct.ac.jp/',
    },
    title: '長岡高専・電子制御工学科・最近のできごと2023No.4 | 卒業生来校',
    description:
      '令和元年度に電子制御工学科を卒業し，令和3年度に専攻科電子機械システム工学専攻を修了した鈴木大二さんが，帰省の途中に立ち寄ってくれました。専攻科修了後にフラー株式会社に入社し，現在はAndroidアプリ開発に携わっているそうです。今年2月に沖縄に移住し，テレワーク中心の勤務をしているという日常のようすを聞かせていただきました。',
    publishedDate: '2023-12-25T00:00:00+09:00',
    tags: [
      { id: 'nagaoka-kosen', name: '長岡高専' },
      { id: 'kosen', name: '高専' },
    ],
    url: 'https://www.nagaoka-ct.ac.jp/ec/2023/news2023_04.shtml#Dec25_2023',
  },
  {
    platform: {
      name: 'NHK',
      url: 'https://www.web.nhk/',
    },
    title:
      '「AIビジネスで一獲千金! 全国高専ディープラーニングコンテスト」 | サイエンスZERO',
    description:
      '【NHK】人工知能・ＡＩを駆使する高専生が挑むビジネスコンテスト「ＤＣＯＮ」に密着！えりすぐりの１１チームが現役ベンチャーキャピタリストたちをうならせるビジネスを次々と生み出し、企業評価額を競い合う。数億円という評価が続出！農業・漁業・観光・福祉など日本の産業を盛り上げようと奮闘する未来の起業家たちの熱い戦いを２週にわたりお伝えする。第１週は８月に行われた大会の様子に密着。栄冠はどのチームに！？',
    publishedDate: '2020-09-06T23:35:00+09:00',
    tags: [
      { id: 'kosen', name: '高専' },
      { id: 'dcon', name: 'DCON' },
      { id: 'science-zero', name: 'サイエンスZERO' },
    ],
    url: 'https://www.web.nhk/tv/an/zero/pl/series-tep-XK5VKV7V98/ep/KZ32Q2VGJJ',
  },
  {
    platform: {
      name: 'NHK',
      url: 'https://www.web.nhk/',
    },
    title:
      '「高専生がAIで起業!ディープラーニングコンテストの舞台裏」 | サイエンスZERO',
    description:
      '【NHK】全国の高専生がディープラーニングの技術を駆使した新たなビジネスの形を次々にプレゼンするＤＣＯＮ。そのアイデアと実現させる技術に世界で活躍する投資家も圧倒されっぱなし。ＤＣＯＮの舞台裏と将来への展望をたっぷりご紹介。今、日本の産業界に何が足りないのかをハッキリ言及し若き才能をどう育てていくかを本質的に議論する。去年のＤＣＯＮで優勝し実際に起業した長岡の高専生が今、地域の産業を盛り上げるべく活動中。',
    publishedDate: '2020-09-13T23:30:00+09:00',
    tags: [
      { id: 'kosen', name: '高専' },
      { id: 'dcon', name: 'DCON' },
      { id: 'science-zero', name: 'サイエンスZERO' },
    ],
    url: 'https://www.web.nhk/tv/an/zero/pl/series-tep-XK5VKV7V98/ep/X7XM3NVMJQ',
  },
  {
    platform: {
      name: 'Yappli Tech Blog',
      url: 'https://tech.yappli.io/',
    },
    title: 'フラーさんと開発統括本部LT大会でワイワイした話',
    description:
      'こんにちは！データサイエンス室の山本（ @\\_\\_Y4M4MOTO\\_\\_ ）です。 開発統括本部では四半期ごとにLT大会を開催しています。今回はなんと、昨年にヤプリと資本業務提供したフラー株式会社（以下、「フラーさん」）のエンジニアの方々をお招きして一緒にワイワイしました！ この記事ではその様子をご紹介します！ どんな会？ LT大会（Lightning Talk大会）は、 一人約5分で自由なテーマに基づいて発表していくイベント です。ヤプリの開発統括本部では、以下のルールで開催しています： 任意参加 📝 ... どの部署からでも自由に参加できます。 発表時間は5分 ⏰ ... コンパクトに話すのがル…',
    publishedDate: '2025-03-19T15:00:00+09:00',
    tags: [
      { id: 'lt', name: 'LT' },
      { id: 'yappli', name: 'ヤプリ' },
    ],
    url: 'https://tech.yappli.io/entry/lightning-talk-14-with-fuller',
  },
  {
    platform: {
      name: 'フラーのデジタルノート',
      url: 'https://note.fuller-inc.com/',
    },
    title:
      '22年新卒メンバーへ入社半年後のインタビュー！　フラーへ入ってぶっちゃけどうですか？',
    description:
      '事業拡大を続けるフラーでは、新卒採用も本格化！　今年2022年は、新卒の学生から7名を新メンバーに迎えました。 入社から半年近くが経過した9月現在、新卒メンバーたちはどのような環境でどのような仕事を、どのような想いで行っているのでしょうか。 新卒入社メンバーの中からエンジニア、デザイナー職の4名に話を聞いてみました。  ⸺簡単に自己紹介をお願いします。  鈴木（Androidエンジニア、写真右）： Androidエンジニアの鈴木です。高専の専攻科卒なので、年齢的には大卒の人たちと一緒ですね。 近況は……スプラトゥーン3をやってます！　発売日は有給を取りました（笑）  新保（Androi',
    publishedDate: '2022-10-06T11:39:16+09:00',
    tags: [
      { id: 'career', name: 'キャリア' },
      { id: 'fuller', name: 'フラー' },
    ],
    url: 'https://note.fuller-inc.com/n/n5036f7befda5',
  },
  {
    platform: { name: 'Qiita', url: 'https://qiita.com/Daiji256' },
    title: 'bitを高速に数える 手法の比較',
    description:
      'はじめての投稿なので温かい目で見てください。 はじめに 本記事ではbitの1の数を数える手法（アルゴリズム）の比較を行います。アルゴリズムの詳しい内容等は紹介せずあくまで処理速度の比較だけ行います。アルゴリズムの詳しい内容は下の参考文献に飛んでください。 アルゴリズム ...',
    publishedDate: '2020-12-31T09:58:03+09:00',
    tags: [
      { id: 'c', name: 'C' },
      { id: 'bit', name: 'bit' },
      { id: 'bitboard', name: 'ビットボード' },
    ],
    url: 'https://qiita.com/Daiji256/items/c4f83c4f3a73a3fb7e0c',
  },
  {
    platform: { name: 'Qiita', url: 'https://qiita.com/Daiji256' },
    title: 'LuaLaTeXでフォント細かく変更する方法（MS Wordは使いたくない！）',
    description:
      'はじめに 課題や予稿，論文等ではフォント等のフォーマット指定がよくあります。MS Wordのテンプレートしか無かったり，MS Minchoなどの古いフォントを指定されるとイライラします。そこでLaTeXで書きたいと思います。ここではエンジンにLuaLaTeXを使用します。...',
    publishedDate: '2021-02-02T20:12:31+09:00',
    tags: [
      { id: 'tex', name: 'TeX' },
      { id: 'latex', name: 'LaTeX' },
      { id: 'lualatex', name: 'LuaLaTeX' },
      { id: 'font', name: 'Font' },
    ],
    url: 'https://qiita.com/Daiji256/items/29adc574b15345d8afa2',
  },
  {
    platform: { name: 'Qiita', url: 'https://qiita.com/Daiji256' },
    title: 'C言語でeval風関数',
    description:
      'はじめに eval 関数とは文字列を式として評価する関数です。eval はC言語などのコンパイラ言語にはほとんどないですが，JavaScriptなどのインタプリタ言語で一般的です。ここではC言語のための文字列を数式として処理する eval 風関数を作成します。ソースコード...',
    publishedDate: '2021-02-03T19:54:24+09:00',
    tags: [
      { id: 'c', name: 'C' },
      { id: 'eval', name: 'eval' },
    ],
    url: 'https://qiita.com/Daiji256/items/09fa042e94907a232c57',
  },
  {
    platform: { name: 'Qiita', url: 'https://qiita.com/Daiji256' },
    title: 'LuaLaTeXのすゝめ',
    description:
      'はじめに この記事では高機能でイケイケな LuaLaTeX を紹介します。 現在日本で一般的に使用されている LaTeX は upLaTeX だと思います。upLaTeX は Unicode 対応の日本語 LaTeX エンジンが収録されている，pLaTeX の進化系みたい...',
    publishedDate: '2021-02-07T21:06:21+09:00',
    tags: [
      { id: 'latex', name: 'LaTeX' },
      { id: 'tex', name: 'TeX' },
      { id: 'lualatex', name: 'LuaLaTeX' },
    ],
    url: 'https://qiita.com/Daiji256/items/9afbfa9f822629d3b995',
  },
  {
    platform: { name: 'Qiita', url: 'https://qiita.com/Daiji256' },
    title: 'LaTeXのすゝめ（2021年）',
    description:
      'はじめに 本記事はレポート・論文等の執筆に役立つツールのLaTeXを紹介します。非LaTeXユーザや初心者を対象としています。中級者や上級者には物足りないと思います。 TeX / LaTeXとは TeX（テック / テフ）1は，スタンフォード大学の計算機科学と数学の教授...',
    publishedDate: '2021-02-14T15:20:45+09:00',
    tags: [
      { id: 'latex', name: 'LaTeX' },
      { id: 'tex', name: 'TeX' },
      { id: 'beginner', name: '初心者' },
      { id: 'report', name: 'レポート' },
      { id: 'uplatex', name: 'upLaTeX' },
    ],
    url: 'https://qiita.com/Daiji256/items/9774df0899728feb3ab0',
  },
  {
    platform: { name: 'Qiita', url: 'https://qiita.com/Daiji256' },
    title: '超高速な数式表示（KaTeXより高速！）',
    description:
      'この記事は静的サイトジェネレータ向けの内容です。もちろん動的なサイトでも使えますが，おすすめしません。 はじめに 僕のブログは静的サイトジェネレータのHUGOで作成しています。ここではHUGO用の説明をしますが，他の静的サイトジェネレータ（Hexo，Jekyllなど）でも...',
    publishedDate: '2021-11-20T13:22:57+09:00',
    tags: [
      { id: 'mathjax', name: 'MathJax' },
      { id: 'hugo', name: 'Hugo' },
      { id: 'katex', name: 'KaTeX' },
      { id: 'tex2svg', name: '`tex2svg`' },
    ],
    url: 'https://qiita.com/Daiji256/items/47808405713dc2b33ab1',
  },
  {
    platform: { name: 'Qiita', url: 'https://qiita.com/Daiji256' },
    title: '約組フォント / Yaku Kumi Fonts - 約物専用Webフォント',
    description:
      '概要 約物専用のWebフォントの約組フォント / Yaku Kumi Fontsを公開しました。全角の約物（句読点や括弧のこと。）が連続したときのアキを調整するWebフォントです。notofonts/noto-cjkのgoogle-fontsにある NotoSansJP[...',
    publishedDate: '2021-11-20T21:44:27+09:00',
    tags: [
      { id: 'font', name: 'Font' },
      { id: 'web-fonts', name: 'Web Fonts' },
      { id: 'cdn', name: 'CDN' },
      { id: 'noto-sans', name: 'Noto Sans' },
      { id: 'punctuation-mark', name: '約物' },
    ],
    url: 'https://qiita.com/Daiji256/items/a0a30725355a9f7d6d22',
  },
  {
    platform: { name: 'Qiita', url: 'https://qiita.com/Daiji256' },
    title: 'CuPyを使った画像の幾何学変換with OpenCV',
    description:
      'はじめに 魚眼カメラで撮影した等距離射影方式の画像を，普通のカメラの中心射影方式のへの変換をするなどの，画像を幾何学的変換することがあります。僕は研究で，中央付近を大きく，外側を小さくする変換をするために使いました。 ここでは，等距離射影方式の画像を中心射影方式の画像に変...',
    publishedDate: '2021-12-01T16:38:06+09:00',
    tags: [
      { id: 'python', name: 'Python' },
      { id: 'image-processing', name: '画像処理' },
      { id: 'cuda', name: 'CUDA' },
      { id: 'opencv', name: 'OpenCV' },
      { id: 'cupy', name: 'CuPy' },
    ],
    url: 'https://qiita.com/Daiji256/items/7fc08524533dc564e844',
  },
  {
    platform: { name: 'Qiita', url: 'https://qiita.com/Daiji256' },
    title: 'PokéAPIを使ってポケモン図鑑のAndroidを作ってみた',
    description:
      'この記事は，フラー株式会社 Advent Calendar 2021の9日目の記事です。 8日目の記事は@inoriko711さんによるきらめく星（の力で憧れの私）描くよでした。 はじめに 僕はフラー株式会社でAndroidエンジニアのアルバイトのオンボーディング（研修）...',
    publishedDate: '2021-12-09T07:00:00+09:00',
    tags: [
      { id: 'android', name: 'Android' },
      { id: 'kotlin', name: 'Kotlin' },
      { id: 'compose', name: 'Compose' },
      { id: 'pokemon', name: 'ポケモン' },
    ],
    url: 'https://qiita.com/Daiji256/items/45461e08f5924ff36c4f',
  },
  {
    platform: { name: 'Qiita', url: 'https://qiita.com/Daiji256' },
    title: 'Androidで日本語でも色々なウェイトのフォントを使いたい',
    description:
      'この記事は、フラー株式会社のカレンダー | Advent Calendar 2023 - Qiitaの9日目の記事です1。 8日目はいのりこ (id:inoriko711) さんで弊社エンジニアリンググループ初、産休取得してみたでした。 はじめに デザインの観点から、複数...',
    publishedDate: '2023-12-09T00:08:05+09:00',
    tags: [
      { id: 'android', name: 'Android' },
      { id: 'font', name: 'Font' },
      { id: 'noto-sans', name: 'Noto Sans' },
    ],
    url: 'https://qiita.com/Daiji256/items/4b807353c1ca55a26a26',
  },
  {
    platform: { name: 'Qiita', url: 'https://qiita.com/Daiji256' },
    title: 'rehype-mathml: TeX数式をMathMLにするrehypeプラグイン',
    description:
      'この記事は、フラー株式会社 Advent Calendar 2024の7日目の記事です。6日目はsu8のサポート終了間近 しがない30代エンジニアの本棚（2024年版）でした。 はじめに unified（remark、rehype）を使ってMarkdownをHTMLへ変換...',
    publishedDate: '2024-12-07T00:05:15+09:00',
    tags: [
      { id: 'tex', name: 'TeX' },
      { id: 'mathml', name: 'MathML' },
      { id: 'unified', name: 'unified' },
      { id: 'rehype', name: 'rehype' },
      { id: 'remark-math', name: '`remark-math`' },
    ],
    url: 'https://qiita.com/Daiji256/items/fcd8ee6f286e5db775d5',
  },
  {
    platform: { name: 'Qiita', url: 'https://qiita.com/Daiji256' },
    title: 'Androidアプリにおけるインスタンスの生存期間とスコープ',
    description:
      '本記事では、Androidアプリ開発において登場する各種オブジェクト（Application、Activity、ViewModel など）のインスタンス生存期間とスコープについて整理する。各オブジェクトがどのタイミング・スコープで生成され、破棄されるのかを理解することで、状...',
    publishedDate: '2025-03-05T16:21:00+09:00',
    tags: [
      { id: 'android', name: 'Android' },
      { id: 'lifecycle', name: 'Lifecycle' },
      { id: 'hilt', name: 'Hilt' },
    ],
    url: 'https://qiita.com/Daiji256/items/c39f565eade4563ffa43',
  },
  {
    platform: { name: 'Qiita', url: 'https://qiita.com/Daiji256' },
    title: 'Navigation ComposeにおけるViewModelでの引数の受け取り方4選と比較',
    description:
      'はじめに Navigation Compose 2.8.0以降では、シリアル化可能なクラスを用いて、型安全に画面間でデータを渡せるようになりました。 本記事では、「画面遷移時の引数を ViewModel でどの受け取るか」に焦点を当て、4つの方法を紹介し比較します。すべて...',
    publishedDate: '2025-06-14T09:40:18+09:00',
    tags: [
      { id: 'android', name: 'Android' },
      { id: 'kotlin', name: 'Kotlin' },
      { id: 'di', name: 'DI' },
      { id: 'compose', name: 'Compose' },
      { id: 'hilt', name: 'Hilt' },
    ],
    url: 'https://qiita.com/Daiji256/items/a5bbb5408fc1ffa69694',
  },
  {
    platform: { name: 'Qiita', url: 'https://qiita.com/Daiji256' },
    title: '簡単で安全なUriHandlerの実装例と利用方法',
    description:
      'UriHandler とは UriHandler は androidx.compose.ui.platform が提供する、URI（Webページ、ファイル、外部アプリなど）を開くためのインターフェースです。Composable関数からは、以下のようにシンプルに呼び出せます...',
    publishedDate: '2025-06-14T09:40:18+09:00',
    tags: [
      { id: 'android', name: 'Android' },
      { id: 'kotlin', name: 'Kotlin' },
      { id: 'intent', name: 'Intent' },
      { id: 'compose', name: 'Compose' },
    ],
    url: 'https://qiita.com/Daiji256/items/a5bbb5408fc1ffa69694',
  },
  {
    platform: { name: 'Qiita', url: 'https://qiita.com/Daiji256' },
    title:
      'LocalSnackbarHostState: CompositionLocalによるSnackbarHostStateの管理方法',
    description:
      'モバイルアプリにおいてユーザーへの情報伝達は非常に重要です。その中でも、短時間でユーザーにフィードバックを伝える際に便利なUI要素としてSnackbarがあります。 この記事では、ComposeにおけるSnackbarの基本から、画面などのスコープを意識したSnackbar...',
    publishedDate: '2025-06-28T13:03:28+09:00',
    tags: [
      { id: 'android', name: 'Android' },
      { id: 'kotlin', name: 'Kotlin' },
      { id: 'snackbar', name: 'Snackbar' },
      { id: 'compose', name: 'Compose' },
      { id: 'composition-locale', name: '`CompositionLocal`' },
    ],
    url: 'https://qiita.com/Daiji256/items/59e2c676ce92b1f97058',
  },
  {
    platform: { name: 'Qiita', url: 'https://qiita.com/Daiji256' },
    title: 'mapState / combineState: StateFlowを同期処理で変換・合成する',
    description:
      'Androidアプリ開発において、StateFlow はUI状態管理に不可欠です。しかし、実際の開発では以下の課題に直面することがあります： StateFlow から別の StateFlow への変換 複数の StateFlow を組み合わせた StateFlow の作...',
    publishedDate: '2025-06-28T20:09:03+09:00',
    tags: [
      { id: 'android', name: 'Android' },
      { id: 'kotlin', name: 'Kotlin' },
      { id: 'flow', name: '`Flow`' },
      { id: 'stateflow', name: '`StateFlow`' },
      { id: 'coroutines', name: 'Coroutines' },
    ],
    url: 'https://qiita.com/Daiji256/items/eb1a32c4dcaa087769f3',
  },
  {
    platform: { name: 'Qiita', url: 'https://qiita.com/Daiji256' },
    title: 'EntryPointを使ったComposable関数への依存性注入with Hilt & Compose',
    description:
      'Composable関数内で、Hiltによって @Provides や @Binds で提供されたオブジェクトを直接的に扱いたい場面があります。 通常、Hiltを用いた依存性注入はViewModelを経由して行います。たとえば @HiltViewModel に依存性注入し、...',
    publishedDate: '2025-07-12T10:36:59+09:00',
    tags: [
      { id: 'android', name: 'Android' },
      { id: 'kotlin', name: 'Kotlin' },
      { id: 'di', name: 'DI' },
      { id: 'compose', name: 'Compose' },
      { id: 'hilt', name: 'Hilt' },
    ],
    url: 'https://qiita.com/Daiji256/items/2a9b4690f209db1fe878',
  },
  {
    platform: { name: 'Qiita', url: 'https://qiita.com/Daiji256' },
    title:
      'ユーザーの選んだスタイルを尊重する：Androidアプリでのシステムスタイル取得',
    description:
      'はじめに Androidには、ユーザーが自分の好みや特性に合わせて設定できるシステムスタイルがあります。テーマ（ダークモード）、フォントスケール（フォントサイズ）、Material You（システムカラー）、色のコントラストなどが代表例です。これらはユーザーの「見やすさ」...',
    publishedDate: '2025-09-10T16:55:57+09:00',
    tags: [
      { id: 'android', name: 'Android' },
      { id: 'ux', name: 'UX' },
      { id: 'ui', name: 'UI' },
      { id: 'material-design', name: 'Material Design' },
      { id: 'compose', name: 'Compose' },
    ],
    url: 'https://qiita.com/Daiji256/items/52dafa49bec015700f43',
  },
  {
    platform: { name: 'Qiita', url: 'https://qiita.com/Daiji256' },
    title:
      'Swift/Objective-CからKotlinへインスタンスを渡すとdeinitが遅れる理由と対策',
    description:
      '本記事は、Kotlin Advent Calendar 2025の17日目の記事です。 はじめに Kotlin Multiplatform（KMP）でiOSアプリを開発する際、SwiftとKotlinの相互運用は避けて通れません。KMPは非常に便利ですが、トラブルなく使い...',
    publishedDate: '2025-12-17T16:11:24+09:00',
    tags: [
      { id: 'kotlin-multiplatform', name: 'Kotlin Multiplatform' },
      { id: 'kotlin-native', name: 'Kotlin/Native' },
      { id: 'kotlin', name: 'Kotlin' },
      { id: 'swift', name: 'Swift' },
      { id: 'ios', name: 'iOS' },
    ],
    url: 'https://qiita.com/Daiji256/items/f977ab6bdc2f10e36fda',
  },
  {
    platform: { name: 'Qiita', url: 'https://qiita.com/Daiji256' },
    title: 'GitHub Actionsでorphanブランチを使ってファイルを保存・取得する方法',
    description:
      '本記事は、GitHub Actions Advent Calendar 2025の19日目の記事です。 はじめに GitHub Actionsで生成されたファイルを保存する代表的な手段として、GitHub ActionsのArtifactsや、S3などの外部ストレージサー...',
    publishedDate: '2025-12-19T19:04:32+09:00',
    tags: [
      { id: 'github-actions', name: 'GitHub Actions' },
      { id: 'github', name: 'GitHub' },
      { id: 'git', name: 'Git' },
      { id: 'ci-cd', name: 'CI/CD' },
    ],
    url: 'https://qiita.com/Daiji256/items/8581083547aadfa17cce',
  },
  {
    platform: { name: 'Qiita', url: 'https://qiita.com/Daiji256' },
    title:
      'Kotlin ContractsのInvocationKind.EXACTLY_ONCEを「1回呼び出す」と誤解してはいけない',
    description:
      'はじめに KotlinにはContractsという、関数の内部動作に関するヒントをコンパイラに提供する機能があります。これにより、コンパイラはスマートキャストや変数の初期化判定をより賢く行えるようになります。 通常、コンパイラは関数の内部の実装まで深く解析しませんが、co...',
    publishedDate: '2026-01-14T21:31:48+09:00',
    tags: [
      { id: 'kotlin', name: 'Kotlin' },
      { id: 'kotlin-contracts', name: 'Kotlin Contracts' },
    ],
    url: 'https://qiita.com/Daiji256/items/e308b9e87fe69490d47d',
  },
  {
    platform: { name: 'Qiita', url: 'https://qiita.com/Daiji256' },
    title: 'SnapshotStateListのtoString / equals / hashCodeの罠',
    description:
      'はじめに Composeで List を扱うとき、mutableStateListOf で生成される SnapshotStateList を利用することは多いでしょう。 しかし SnapshotStateList の toString / equals / hashCod...',
    publishedDate: '2026-02-19T00:31:57+09:00',
    tags: [
      { id: 'android', name: 'Android' },
      { id: 'kotlin', name: 'Kotlin' },
      { id: 'list', name: 'List' },
      { id: 'compose', name: 'Compose' },
    ],
    url: 'https://qiita.com/Daiji256/items/5f3dd1d31f1d635e78a3',
  },
  {
    platform: { name: 'Qiita', url: 'https://qiita.com/Daiji256' },
    title: 'Nav3は状態の保持と描画を分けて考えると設計しやすい',
    description:
      'はじめに Jetpack Navigation 3（以下Nav3）は柔軟性が高い一方で、実装方針が1つに定まっているわけではありません。そのため、実運用ではアプリの要件に応じて設計する場面が多く、実装が複雑になりやすいです。 本記事では、Nav3において状態の保持と描画を...',
    publishedDate: '2026-03-14T20:47:16+09:00',
    tags: [
      { id: 'android', name: 'Android' },
      { id: 'kotlin', name: 'Kotlin' },
      { id: 'compose', name: 'Compose' },
      { id: 'navigation3', name: 'Navigation3' },
    ],
    url: 'https://qiita.com/Daiji256/items/c9cb9d8279c9bad687cc',
  },
  {
    platform: { name: 'Qiita', url: 'https://qiita.com/Daiji256' },
    title: 'Nav3による画面遷移の設計をどう考えるか',
    description:
      'はじめに Jetpack Navigation 3（以下Nav3）は、Composeによる状態管理を前提に構築された新しい画面遷移ライブラリです。高い柔軟性とカスタマイズ性を備えています。 この記事では、Nav3による画面遷移の設計について、個人的な結論1に至るまでの試行...',
    publishedDate: '2026-03-23T21:56:24+09:00',
    tags: [
      { id: 'android', name: 'Android' },
      { id: 'kotlin', name: 'Kotlin' },
      { id: 'compose', name: 'Compose' },
      { id: 'navigation3', name: 'Navigation3' },
    ],
    url: 'https://qiita.com/Daiji256/items/abbbb034ff35d854e11a',
  },
  {
    platform: { name: 'Qiita', url: 'https://qiita.com/Daiji256' },
    title: 'Material Youを活かした独自カラースキームの作り方',
    description:
      'はじめに Material Youは、Android 12で導入されたパーソナライズ機能であり、壁紙やユーザー設定に基づいてシステム全体のカラースキームを動的に生成します1。 この仕組みにより、アプリはユーザーの好みに合わせた配色を実現しやすくなりました。一方で、標準の ...',
    publishedDate: '2026-04-11T18:19:50+09:00',
    tags: [
      { id: 'android', name: 'Android' },
      { id: 'compose', name: 'Compose' },
      { id: 'ui', name: 'UI' },
      { id: 'material-design', name: 'Material Design' },
    ],
    url: 'https://qiita.com/Daiji256/items/b2e609a5ff56e80bd96a',
  },
  {
    platform: { name: 'Qiita', url: 'https://qiita.com/Daiji256' },
    title: 'Google Play Consoleの「デバッグシンボルがありません」を解決する',
    description:
      'はじめに Androidアプリをリリース・アップデートしようとした際、Google Play Console上で以下のワーニングが表示されたことはないでしょうか？ 本記事では、Android App Bundle（.aab ファイル）にデバッグシンボルを含めるように設定し...',
    publishedDate: '2026-06-14T02:12:36+09:00',
    tags: [
      { id: 'android', name: 'Android' },
      { id: 'ndk', name: 'NDK' },
      { id: 'gradle', name: 'Gradle' },
      { id: 'google-play-console', name: 'Google Play Console' },
      { id: 'android-app-bundle', name: 'Android App Bundle' },
    ],
    url: 'https://qiita.com/Daiji256/items/1ba7d94767bedf4f254f',
  },
  {
    platform: { name: 'Qiita', url: 'https://qiita.com/Daiji256' },
    title: 'chws-toolにより任意のフォントをchws対応にする',
    description:
      'Android 12から標準搭載されているNoto Sans/Serif CJKは、chws（Contextual Half-width Spacing）機能に対応しました。これにより、括弧や句読点などの約物のアキが自動で調整されるようになり、より美しい文字組みが実現されて...',
    publishedDate: '2026-06-18T23:38:20+09:00',
    tags: [
      { id: 'android', name: 'Android' },
      { id: 'font', name: 'Font' },
      { id: 'typography', name: 'Typography' },
      { id: 'punctuation-mark', name: '約物' },
      { id: 'chws', name: 'chws' },
    ],
    url: 'https://qiita.com/Daiji256/items/69cfafbd3b62e7d45319',
  },
  {
    platform: { name: 'Qiita', url: 'https://qiita.com/Daiji256' },
    title:
      'Google Play Consoleでアプリ署名のフィンガープリントを確認する（2026年）',
    description:
      '最近のPlay ConsoleのUI変更により、アプリ署名のフィンガープリント（SHA-1 / SHA-256）を確認する場所が変わりました。 2026年6月19日現在は、以下の手順でフィンガープリントを確認できます： サイドメニューから Google Play による保...',
    publishedDate: '2026-06-19T21:25:36+09:00',
    tags: [
      { id: 'android', name: 'Android' },
      { id: 'fingerprint', name: 'Fingerprint' },
      { id: 'keystore', name: 'Keystore' },
      { id: 'signing', name: '署名' },
      { id: 'google-play-console', name: 'Google Play Console' },
    ],
    url: 'https://qiita.com/Daiji256/items/dfcbc6972c31558657e7',
  },
  {
    platform: { name: 'Qiita', url: 'https://qiita.com/Daiji256' },
    title:
      'Jetpack Composeで和欧混植（文字単位のフォントフォールバック）を実現する',
    description:
      'はじめに タイポグラフィを考えるとき「アルファベットはフォントAを、日本語はフォントBを表示したい」という和欧混植の要望もあるでしょう。Jetpack Composeで開発しているAndroidアプリでも、この要望に応えたい場面があります。 しかし、FontFamily(...',
    publishedDate: '2026-06-20T12:41:40+09:00',
    tags: [
      { id: 'android', name: 'Android' },
      { id: 'kotlin', name: 'Kotlin' },
      { id: 'font', name: 'Font' },
      { id: 'jetpack', name: 'Jetpack' },
      { id: 'compose', name: 'Compose' },
      { id: 'jetpack-compose', name: 'Jetpack Compose' },
    ],
    url: 'https://qiita.com/Daiji256/items/329b4325977089ba7383',
  },
  {
    platform: { name: 'Qiita', url: 'https://qiita.com/Daiji256' },
    title: 'Explicit Backing Fieldsの仕組みと注意点（Kotlin 2.4.0）',
    description:
      'はじめに Kotlin 2.4.0からexplicit backing fieldsがstableになりました1。本記事では、これまでの「よくあるコード」がどう変わるのか、その仕組みと注意点について紹介します。 今までの書き方とこれからの書き方 class / obje...',
    publishedDate: '2026-06-20T23:58:15+09:00',
    tags: [
      { id: 'kotlin', name: 'Kotlin' },
      { id: 'state-flow', name: '`StateFlow`' },
      { id: 'explicit-backing-fields', name: 'Explicit Backing Fields' },
    ],
    url: 'https://qiita.com/Daiji256/items/4dbf9098eb060ae10d18',
  },
  {
    platform: { name: 'Qiita', url: 'https://qiita.com/Daiji256' },
    title: 'Nav3のResultEventBusの機能と微妙なポイント（alpha版）',
    description:
      '本記事の内容はalpha版のソースコードで確認しています。今後のアップデートで大きく変わる場合があります。 はじめに Jetpack Navigation 3（Nav3）の1.2.0-alpha021にて、画面間の結果受け渡しをサポートする新しいAPIとして Re...',
    publishedDate: '2026-06-22T21:17:32+09:00',
    tags: [
      { id: 'android', name: 'Android' },
      { id: 'kotlin', name: 'Kotlin' },
      { id: 'compose', name: 'Compose' },
      { id: 'navigation3', name: 'Navigation3' },
      { id: 'result-event-bus', name: '`ResultEventBus`' },
    ],
    url: 'https://qiita.com/Daiji256/items/ad298f5a7384136eb6dd',
  },
  {
    platform: { name: 'Qiita', url: 'https://qiita.com/Daiji256' },
    title:
      'androidx.graphics:graphics-shapesのSvgPathParserにおけるベジェ曲線変換バグと回避策',
    description:
      'androidx.graphics:graphics-shapes:1.1.0 にて追加された SvgPathParser.parseFeatures() を使用した際、SVGのパスが正しくパースされず、形状が歪むバグに遭遇しました。 本記事では、その原因とコード上で解決す...',
    publishedDate: '2026-06-25T12:51:44+09:00',
    tags: [
      { id: 'android', name: 'Android' },
      { id: 'svg', name: 'SVG' },
      { id: 'kotlin', name: 'Kotlin' },
      { id: 'jetpack', name: 'Jetpack' },
      { id: 'rounded-polygon', name: '`RoundedPolygon`' },
    ],
    url: 'https://qiita.com/Daiji256/items/7d2e4a85f55c84b38c34',
  },
  {
    platform: { name: 'Qiita', url: 'https://qiita.com/Daiji256' },
    title: 'intellij-markdownとComposeでMarkdownを柔軟に描画する',
    description:
      'はじめに 本記事では、ComposeでMarkdownを描画する方法について紹介します。既存のMarkdown描画ライブラリを使うのではなく、intellij-markdownによりMarkdownをパースし、Composeで描画するという手順を踏みます。 Markdow...',
    publishedDate: '2026-07-04T09:22:47+09:00',
    tags: [
      { id: 'markdown', name: 'Markdown' },
      { id: 'kotlin', name: 'Kotlin' },
      { id: 'compose', name: 'Compose' },
    ],
    url: 'https://qiita.com/Daiji256/items/1e75a22ee19fc5dc0c04',
  },
  {
    platform: { name: 'Qiita', url: 'https://qiita.com/Daiji256' },
    title: 'OSSライセンスのためにPOMを参照してJSONを出力する',
    description:
      'はじめに ライブラリの依存関係やOSSライセンス情報を抽出する際、既存の多機能なツールでは「ブラックボックスな処理が多い」「不要な処理まで巻き込まれる」といった課題があります。 本記事では、依存関係のPOMを参照しJSONを出力する実装を紹介します。なお、記事中にはソース...',
    publishedDate: '2026-07-06T03:01:58+09:00',
    tags: [
      { id: 'android', name: 'Android' },
      { id: 'kotlin', name: 'Kotlin' },
    ],
    url: 'https://qiita.com/Daiji256/items/3ad5ecad11cfcf242ef2',
  },
  {
    platform: { name: 'Qiita', url: 'https://qiita.com/Daiji256' },
    title: 'Nav3におけるretainとViewModelの生存期間の違いと調整方法',
    description:
      'はじめに Composeでは、remember、retain、rememberSaveable などの関数を用いて状態を保持できます。これらはそれぞれ生存期間や利用目的が異なりますが、中でも retain は、画面回転などの構成変更によるアクティビティの再作成時にも値が破...',
    publishedDate: '2026-07-06T09:49:03+09:00',
    tags: [
      { id: 'android', name: 'Android' },
      { id: 'compose', name: 'Compose' },
      { id: 'lifecycle', name: 'Lifecycle' },
      { id: 'viewmodel', name: 'ViewModel' },
      { id: 'navigation3', name: 'Navigation3' },
    ],
    url: 'https://qiita.com/Daiji256/items/7e4872a9345f5257fef0',
  },
  {
    platform: { name: 'Qiita', url: 'https://qiita.com/Daiji256' },
    title: 'Nav3用の汎用的なpredictivePopTransitionSpecを実装した',
    description:
      'はじめに Navigation 3（Nav3）の NavDisplay では、通常の戻るアニメーション（popTransitionSpec）と、予測型「戻る」（Predictive back）アニメーション（predictivePopTransitionSpec）を別々に...',
    publishedDate: '2026-07-08T12:37:57+09:00',
    tags: [
      { id: 'android', name: 'Android' },
      { id: 'compose', name: 'Compose' },
      { id: 'jetpack-compose', name: 'Jetpack Compose' },
      { id: 'predictive-back', name: 'Predictive Back' },
      { id: 'navigation3', name: 'Navigation3' },
    ],
    url: 'https://qiita.com/Daiji256/items/ee591d57616dd1504526',
  },
  {
    platform: { name: 'Qiita', url: 'https://qiita.com/Daiji256' },
    title:
      '端末の形状を頻繁に参照したくなったので、compositionLocalWithComputedDefaultOfを使って定義した',
    description:
      'はじめに スマホは画面の四隅が丸くなっています。一方で、Composable はデフォルトでは四角いです。画面遷移アニメーションを作っている時にその形状の差を埋めたいと考えました。これを実現するには、各画面の Composable も端末に合わせて形状を変更する必要があり...',
    publishedDate: '2026-07-08T22:37:43+09:00',
    tags: [
      { id: 'android', name: 'Android' },
      { id: 'kotlin', name: 'Kotlin' },
      { id: 'compose', name: 'Compose' },
      { id: 'jetpack-compose', name: 'Jetpack Compose' },
      { id: 'composition-locale', name: '`CompositionLocal`' },
    ],
    url: 'https://qiita.com/Daiji256/items/35c8d482f7c7250f0985',
  },
  {
    platform: { name: 'Qiita', url: 'https://qiita.com/Daiji256' },
    title: 'Roborazziのスクリーンショットテストにシステムバーを含める方法',
    description:
      'はじめに Roborazziを使ってComposeのスクリーンショットテスト（画像回帰テスト）を行う際、デフォルトではシステムバーが含まれません。 この記事では、テスト時に擬似的なシステムバーを描画し、スクリーンショットの対象に含める方法を紹介します。 なぜシステムバー...',
    publishedDate: '2026-07-09T01:48:35+09:00',
    tags: [
      { id: 'android', name: 'Android' },
      { id: 'test', name: 'Test' },
      { id: 'compose', name: 'Compose' },
      { id: 'roborazzi', name: 'Roborazzi' },
    ],
    url: 'https://qiita.com/Daiji256/items/e53d3bf10ab83f376d6e',
  },
  {
    platform: { name: 'Qiita', url: 'https://qiita.com/Daiji256' },
    title: 'Kotlin 2.4.0のSwift ExportでFlowをSwiftUIのStateにバインドする',
    description:
      'はじめに Kotlin 2.4.0のSwift Exportにより、Kotlinの Flow がSwift側から扱えるようになりました。Flow.asAsyncSequence() により、Swiftの AsyncSequence として処理できます。 この記事では、Sw...',
    publishedDate: '2026-07-10T14:45:23+09:00',
    tags: [
      { id: 'kotlin', name: 'Kotlin' },
      { id: 'kmp', name: 'KMP' },
      { id: 'swift-export', name: 'Swift Export' },
      { id: 'swift', name: 'Swift' },
      { id: 'swift-ui', name: 'SwiftUI' },
    ],
    url: 'https://qiita.com/Daiji256/items/44e5acdf20f039393682',
  },
  {
    platform: { name: 'Qiita', url: 'https://qiita.com/Daiji256' },
    title:
      'Xcode 27で@Stateがマクロ化されたことで、無駄なインスタンス生成がなくなる',
    description:
      'はじめに 最近SwiftUIを学んでいたら、View が再評価されるたびに、状態を保持しているにもかかわらずインスタンスが無駄に生成されるという現象に違和感を覚えました。調べたところ、この問題は他のエンジニアも感じている既知の問題だったようです。 iOS 17で導入された...',
    publishedDate: '2026-07-10T20:13:49+09:00',
    tags: [
      { id: 'xcode', name: 'Xcode' },
      { id: 'ios', name: 'iOS' },
      { id: 'swift', name: 'Swift' },
      { id: 'observable', name: '`Observable`' },
      { id: 'swift-ui', name: 'SwiftUI' },
    ],
    url: 'https://qiita.com/Daiji256/items/4dea2aab1b27379e22fc',
  },
  {
    platform: { name: 'Qiita', url: 'https://qiita.com/Daiji256' },
    title: 'ComposeとUnitテストでAnimatedVectorDrawableを作る',
    description:
      'はじめに Androidアプリを開発していると、ロゴ等のアニメーションを実現する方法の1つに AnimatedVectorDrawable があります。AnimatedVectorDrawable は公式にサポートされたアニメーションで、Android 12以降のスプラッ...',
    publishedDate: '2026-07-11T22:17:25+09:00',
    tags: [
      { id: 'android', name: 'Android' },
      { id: 'robolectric', name: 'Robolectric' },
      { id: 'compose', name: 'Compose' },
      { id: 'vector-drawable', name: '`VectorDrawable`' },
      { id: 'animated-vector-drawable', name: '`AnimatedVectorDrawable`' },
    ],
    url: 'https://qiita.com/Daiji256/items/1dd5d3f28a834af793fd',
  },
  {
    platform: { name: 'Qiita', url: 'https://qiita.com/Daiji256' },
    title: 'ComposeとRoborazziでGoogle Playストア用の画像を生成してみた',
    description:
      'はじめに 個人でAndroidアプリを開発していたとき、Google Playストア用のアイコンやスクリーンショットなどの画像アセットを用意するのが面倒だと感じました。 アプリのUIやデザインを変更するたびに、Figmaなどの外部ツール側も更新して、画像をエクスポートし...',
    publishedDate: '2026-07-12T00:09:50+09:00',
    tags: [
      { id: 'android', name: 'Android' },
      { id: 'robolectric', name: 'Robolectric' },
      { id: 'compose', name: 'Compose' },
      { id: 'roborazzi', name: 'Roborazzi' },
    ],
    url: 'https://qiita.com/Daiji256/items/bd52be069de7e8a70bed',
  },
  {
    platform: { name: 'Qiita', url: 'https://qiita.com/Daiji256' },
    title: 'launchとasyncの例外処理のタイミングの違いについて',
    description:
      'はじめに Kotlinのcoroutineを使って非同期処理を実装する際、coroutineを起動するために launch や async を使います。 非同期処理を開始するという点では同じです。Job を扱いたい場合は launch、Deferred により結果を受け取...',
    publishedDate: '2026-07-13T00:05:10+09:00',
    tags: [
      { id: 'kotlin', name: 'Kotlin' },
      { id: 'asynchronous', name: '非同期処理' },
      { id: 'exception', name: '例外処理' },
      { id: 'coroutines', name: 'Coroutines' },
    ],
    url: 'https://qiita.com/Daiji256/items/05681b3bc492898a5598',
  },
  {
    platform: { name: 'Qiita', url: 'https://qiita.com/Daiji256' },
    title: 'Kotlinのcontextによる再利用性を制限するための設計',
    description:
      'はじめに ソフトウェア開発において、関数やプロパティの再利用性が重要視されることは多いです。しかし、過度に汎用性が高いコンポーネントは、想定外の文脈で再利用されてしまうという誤用のリスクを伴います。 本記事では、Kotlin 2.4.0で安定化された言語機能であるcont...',
    publishedDate: '2026-07-13T19:10:11+09:00',
    tags: [
      { id: 'kotlin', name: 'Kotlin' },
      { id: 'software-design', name: 'ソフトウェア設計' },
      { id: 'context-parameters', name: 'Context Parameters' },
    ],
    url: 'https://qiita.com/Daiji256/items/05100eba72fcadf40a51',
  },
  {
    platform: { name: 'Qiita', url: 'https://qiita.com/Daiji256' },
    title:
      'onNewIntentでsetIntent(intent)を呼ばないとgetIntent()は更新されない',
    description:
      'はじめに launchMode を singleTask や singleTop に設定し、アプリ起動中に通知やディープリンクから Activity を再利用する設計はよく使われます。このとき、新しく届いたパラメータは onNewIntent(intent) の引数から受...',
    publishedDate: '2026-07-13T20:42:35+09:00',
    tags: [
      { id: 'android', name: 'Android' },
      { id: 'activity', name: 'Activity' },
      { id: 'intent', name: 'Intent' },
      { id: 'on-new-intent', name: 'onNewIntent' },
    ],
    url: 'https://qiita.com/Daiji256/items/588fb991c56b01b57f22',
  },
];
