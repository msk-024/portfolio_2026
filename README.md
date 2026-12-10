# Portfolio — Misaki Mochizuki

看護師としての経験を軸に、Webアプリ開発・Web制作・デザインに取り組んでいます。
その制作物をまとめたポートフォリオサイトです。

## コンセプト

**「作品が主役の静かなギャラリー」**

余白とタイポグラフィを中心に構成し、UIが作品より目立たないことを最優先にしています。
白黒を基調とし、アニメーションは opacity と translate の最小限にとどめています。

## 技術スタック

| 分類           | 技術                     |
| -------------- | ------------------------ |
| フレームワーク | Next.js 16（App Router） |
| 言語           | TypeScript 5（strict）   |
| UI             | React 19                 |
| スタイリング   | Tailwind CSS v4          |
| アニメーション | Framer Motion 12         |
| デプロイ       | Vercel                   |

## 主な実装

- **2カラムレイアウト** — PC: 左固定のダークサイドバー / SP: 上部固定バー。ナビゲーションを常時表示（ハンバーガー不使用）
- **作品一覧** — PC: 縦スクロールに連動して2段グリッドが横移動する1画面完結型（`useScroll` + `useSpring`）/ SP: 縦スクロール
- **作品詳細** — 作品タイプ（app / web / wordpress / design / illustration）に応じてギャラリーのレイアウトを切り替え。画像の縦横比がバラバラでも崩れないよう、画像種別ごとに表示方法を出し分け
- **静的生成** — `generateStaticParams` + `dynamicParams = false` で全詳細ページを事前生成
- **アクセシビリティ** — セマンティックな見出し構造、`aria-*` 属性、キーボード操作、`prefers-reduced-motion` 対応

## 開発の始め方

```bash
npm install
npm run dev        # http://localhost:3000
```

変更を終える前に、次の 3 つがすべて通ることを確認してください。

```bash
npm run typecheck  # 型チェック（tsc --noEmit）
npm run lint       # ESLint
npm run build      # 全ページを静的生成。描画時のエラーはここで検出される
```

## ディレクトリ構成

```
app/
├── page.tsx            # トップ（作品一覧）
├── profile/            # プロフィール・お問い合わせ
├── works/[slug]/       # 作品詳細（動的ルート）
├── icon.svg            # ファビコン
└── globals.css         # デザイントークン・グローバルスタイル
components/             # UIコンポーネント
data/works.ts           # 作品データ（単一の情報源）
types/work.ts           # 作品の型定義
public/works/           # 作品画像
```

作品の追加・編集は `data/works.ts` と `public/works/<slug>/` で完結します。

## 作品を追加する

1. **画像を置く** — `public/works/<slug>/` に WebP で配置する。ファイル名は小文字の英数字とハイフンのみ。

   | ファイル名                 | 用途                                   |
   | -------------------------- | -------------------------------------- |
   | `thumb.webp`               | 一覧カードの画像（全作品で必須）       |
   | `icon.webp`                | アプリのアイコン（`type: "app"` のみ） |
   | `screen-1.webp` …          | アプリの画面キャプチャ                 |
   | `detail-1.webp` …          | Web サイト・デザインの詳細画像         |
   | `front.webp` / `back.webp` | チラシなど表裏のある印刷物             |

2. **データを足す** — `data/works.ts` の `allWorks` 配列に 1 件追加する。項目の意味は `types/work.ts` のコメントを参照。
   - `slug` は画像フォルダ名・URL（`/works/<slug>`）と一致させる。`id` も同じ値にする（一覧の React key に使用）
   - `gallery` の各画像の `type` で詳細ページの見せ方が決まる（スマホ画面は `screen`、縦長のLPは `full` など。一覧は `types/work.ts` の `GalleryImageType`）
3. **確認する** — 上記の 3 つのチェックを通したうえで、`npm run dev` で一覧と詳細ページを目視する。画像パスの誤りはビルドでは検出されないため、画像が表示されているかは目で確認する。

一時的に掲載から外したい作品は、削除せず `hidden: true` を付けます（外せば元に戻ります）。

## デザインのルール

変更時は次を守ってください。迷ったら「よりシンプル」を選びます。

- 白黒を基調とし、カラーのアクセントは使わない。色・フォントは `app/globals.css` の CSS 変数を使う
- アニメーションは opacity と translate の控えめなフェードまで。`prefers-reduced-motion` では動かさない
- 作品より目立つ UI・装飾を足さない。演出より余白、装飾よりタイポグラフィ
- Server Component を基本とし、Client Component（`"use client"`）は操作や動きが必要な箇所だけにする

## ライセンス

このリポジトリのコードとコンテンツ（画像・文章を含む）の著作権は制作者に帰属します。
掲載している制作物には、クライアントワークおよび学習目的の課題作品が含まれます。

---

© 2026 Misaki Mochizuki
