export type WorkCategory =
  "Webアプリ" | "Webサイト" | "WordPress" | "デザイン" | "イラスト";

export type WorkType = "app" | "web" | "wordpress" | "design" | "illustration";

/**
 * Gallery 画像の種別 — 詳細ページでの表示レイアウトを決める
 * - hero:   メインビジュアル（全幅・16:10 枠）
 * - mockup: PC / デバイスモック（全幅・16:10 枠）
 * - full:   LP 全体などの縦長画像（枠に入れず全幅で全体を見せる）
 * - mobile: スマホ向けLPなど縦長画像（スマホ幅で中央寄せ・全体を見せる）
 * - poster: チラシ・ポスターなど縦長の印刷物（やや広めの幅で中央寄せ・全体を見せる）
 * - screen:      スマホの完成モック画像（枠なし・そのまま・横スクロール）
 * - screen-wide: PC など横長の完成モック画像（枠なし・そのまま・横スクロール）
 * - page:        Web ページのキャプチャ（16:10 枠でグリッド表示）
 * - design:      デザイン・イラスト作品（正方形カードでグリッド表示）
 */
export type GalleryImageType =
  | "hero"
  | "mockup"
  | "full"
  | "mobile"
  | "poster"
  | "screen"
  | "screen-wide"
  | "page"
  | "design";

export type GalleryItem = {
  type: GalleryImageType;
  src: string;
  alt: string;
  title: string;
  description?: string;
};

/** 改善事例の Before / After 表の1行（値は表示用の文字列。単位も含める） */
export type ImprovementMetric = {
  label: string;
  before: string;
  after: string;
  /** 例: "参考値"。計測条件が揃っていない行などに付ける */
  note?: string;
};

/**
 * 既存サイトの改善事例（課題 → 分析 → 修正 → 結果）。
 * 数値は実際の計測レポートと一致させること（計測していない値は載せない）。
 */
export type WorkImprovement = {
  /** 改善した時期（例: "2026年12月"） */
  period: string;
  /** 結果の一文。表の上に太字で表示する */
  summary: string;
  metrics: ImprovementMetric[];
  issue: string;
  analysis: string[];
  actions: string[];
  /** 結果と残った課題 */
  outcome: string[];
  /** 計測条件の注記 */
  method: string;
};

/** 設計で決めたことと、その理由（ケーススタディ用） */
export type DesignDecision = {
  title: string;
  reason: string;
};

export type Work = {
  id: string;
  slug: string;
  title: string;
  category: WorkCategory;
  type: WorkType;
  description: string;
  /** 一覧カード用の画像（アプリはモック、その他はサムネイル） */
  image: string;
  /** アプリのアイコン（詳細ページのタイトル横に表示）。アプリのみ設定 */
  icon?: string;
  tech: string[];
  demoUrl?: string;
  /** demoUrl の下に表示する注意書き（例: デモの利用制限）。demoUrl がある時だけ表示 */
  demoNote?: string;
  githubUrl?: string;
  featured?: boolean;
  /**
   * 詳細ページを持たず、一覧カードから直接この URL へ遷移させる作品用。
   * （例: イラストは別サイトで公開するため、カードは外部リンクにする）
   * 設定された作品は詳細ページ（/works/[slug]）を生成しない。
   */
  externalUrl?: string;
  /**
   * true の作品は一覧・詳細ページのどちらにも出さない（データは残す）。
   * 提出先に応じて掲載作品を絞るための印で、外せばすぐ元に戻る。
   */
  hidden?: boolean;
  // 詳細ページ用フィールド
  overview: string;
  role?: string;
  period?: string;
  challenge?: string;
  solution?: string;
  /** 設計の判断と理由。ある作品だけ詳細ページに Design Decisions 欄を表示する */
  decisions?: DesignDecision[];
  /** 指示された仕様の外で、自分で判断して加えた工夫（課題作品などで仕様と区別するため） */
  extraEffort?: string;
  /** 公開後に行った改善事例。ある作品だけ詳細ページに Improvement 欄を表示する */
  improvement?: WorkImprovement;
  gallery: GalleryItem[];
};
