import type { Metadata } from "next";
import NavBar from "@/components/NavBar";

export const metadata: Metadata = {
  title: "Profile | Misaki Mochizuki",
  description: "望月みさきのプロフィール・経歴・スキル・お問い合わせ",
};

const career = [
  "看護師として臨床10年、現在は企業で産業看護に従事",
  "子供の誕生とプログラミング学習が必修になったことをきっかけにWeb制作を学び始める",
  "本業の傍ら、フリーランスとしてWeb制作を開始",
  "AIを組み込んだWebアプリ開発や、AIを活用した業務効率化に取り組む",
  "SNS運用ディレクターとして、Instagramの運用を担当",
] as const;

/** 対応できる業務を発注の単位（6領域）で記載する（実績で説明できる作業に限る） */
const canDo = [
  {
    label: "Web制作",
    detail:
      "デザインカンプからのコーディング（レスポンシブ対応）、WordPress のオリジナルテーマ構築、既存サイトの改修",
  },
  {
    label: "Webアプリ開発",
    detail:
      "Next.js / React による企画から実装まで、AI（Claude code 等）を組み込んだ機能開発",
  },
  {
    label: "分析・改善提案",
    detail: "Lighthouse による計測と原因の分析、表示速度や UI/UX の改善提案",
  },
  {
    label: "AI活用・業務改善",
    detail: "プロンプト設計、AIを活用した業務の仕組みづくりと効率化",
  },
  {
    label: "SNS運用",
    detail: "Instagram の運用・ディレクション、コンテンツ企画・台本作成",
  },
  {
    label: "クリエイティブ制作",
    detail: "バナー・チラシ・イラスト制作、資料デザイン",
  },
] as const;

/** AIの活用事例（実際に運用しているものに限る。職場・クライアントの情報は書かない） */
const aiPractice = [
  {
    label: "AIと開発する仕組み",
    detail:
      "AIに任せると、確認が抜けたり、自分で説明できないコードが増えたりします。そこで、作業ルール・完了の基準・作業記録を文書にして Claude Code に守らせています。ライブラリの追加や秘密情報の扱いは、自分で判断します。このポートフォリオの改修も、この仕組みで進めました。",
  },
  {
    label: "AIによるタスク管理",
    detail:
      "複数の案件で、確認や連絡が済んだかどうかを追いきれないことに困っていました。AI（Claude、Grok のボット）に未完了のタスクを洗い出してもらう仕組みを作り、やり残しを一覧で見られるようにしました。",
  },
  {
    label: "資料のたたき台づくり",
    detail:
      "クライアントへの提供資料やまとめ資料は、AIにたたき台を作ってもらい、Canva で構成とデザインを整えて仕上げています。",
  },
  {
    label: "本業での調べもの・振り返り（産業看護）",
    detail:
      "Gemini の Gem で用途別の相談相手を作り、自分の対応を振り返るための論文探し、健診でいただく質問の分類と集計、法令や基準の改正の確認に使っています。個人が特定できる情報は入れず、状況を一般化して相談します。判断は AI に任せず、論文の原文や公的機関の情報で確かめます。",
  },
] as const;

/** 制作で大切にしていること（実績で裏付けられる内容に限る） */
const principles = [
  "仕様を正確に読み取り、そのとおりに形にします",
  "納品後も更新しやすい作りにします",
  "AIで作業を速めつつ、コードや文章は自分で読んで動作を確認します",
  "お預かりした情報は、許可なくAIに入力しません",
] as const;

/** 制作のたびに実際に行っている確認（質問されたら説明できるものに限る） */
const qualityChecks = [
  "スマホ・タブレット・PCの各画面幅で表示を確認",
  "代替テキストや動きを抑える設定など、アクセシビリティに配慮",
  "お問い合わせフォームのスパム対策（reCAPTCHA など）",
  "TypeScript の型チェック・lint と、依存パッケージの脆弱性確認",
] as const;

const skillGroups = [
  {
    label: "Frontend",
    items: [
      "TypeScript",
      "JavaScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "Framer Motion",
    ],
  },
  {
    label: "Markup / Styling",
    items: ["HTML", "CSS", "SCSS", "BEM"],
  },
  {
    label: "Backend / CMS",
    items: ["Node.js", "Supabase", "WordPress", "PHP"],
  },
  {
    label: "Design",
    items: ["Figma", "Illustrator", "Photoshop", "Fresco", "Canva"],
  },
  {
    label: "AI",
    items: ["Claude code", "Google Gemini", "Codex"],
  },
] as const;

/** 業務委託先が依頼可否を判断するための稼働条件。約束しすぎないよう例外も併記する */
const workingStyle = [
  {
    label: "打ち合わせ",
    value:
      "電話・オンライン（Google Meet / Zoom）は、事前に日程を調整のうえ対応します",
  },
  {
    label: "チャット連絡",
    value:
      "Slack・Chatwork・LINEなどのテキスト連絡は、平日の日中・夜も随時対応できます。土日も確認していますが、対応できない場合があります",
  },
  {
    label: "返信の目安",
    value: "原則24時間以内（土日祝は翌日以降になる場合があります）",
  },
  {
    label: "使用ツール",
    value: "Slack / Chatwork / LINE / Google Meet / Zoom / Figma / GitHub",
  },
] as const;

/** ご依頼から納品までの進め方（実際に行っている工程だけを書く） */
const workflow = [
  {
    title: "目的・要件の確認",
    detail: "制作の背景、目的、ターゲット、求める成果を確認します",
  },
  {
    title: "設計・提案",
    detail: "不明点や懸念を整理し、自分なりの案を添えてご相談します",
  },
  {
    title: "制作・実装",
    detail:
      "合意した内容に沿って制作し、途中で気になる点が出たら早めにご相談します",
  },
  {
    title: "品質チェック",
    detail:
      "表示・動作・コード・導線を、Quality Check の項目に沿って確認します",
  },
  {
    title: "納品・共有",
    detail: "確認していただきたい点や変更点を整理して、お渡しします",
  },
] as const;

const CONTACT_EMAIL = "mo990.moch1@gmail.com";

/**
 * 問い合わせ記入テンプレート（mailto の本文とページ表示で共用）。
 * 必須は最小限にし、全項目に記入例を添えて書く負担を下げる。
 */
const CONTACT_SECTIONS = [
  {
    label: "【必須】",
    items: [
      "お名前 / 会社・団体名：",
      "ご連絡先（メール）：",
      "ご依頼の種類：（例：Webサイト制作、AI活用のご相談）",
      "ご依頼の目的：（例：集客を増やしたい、業務を効率化したい）",
      "ご依頼の内容：（例：美容室の集客用LPを1ページ作りたい）",
      "ご希望の納期：（例：2026年3月末まで / 相談したい）",
    ],
  },
  {
    label: "【任意】※わかる範囲で構いません",
    items: [
      "ご予算：（例：10万円程度 / 相談したい）",
      "規模・ご希望の機能：（例：5ページ程度、お問い合わせフォーム希望）",
      "ご用意できる素材：（例：写真あり / 原稿は相談したい）",
      "参考サイト・イメージ：（URL、または「◯◯のような雰囲気」など）",
      "その他ご要望：",
    ],
  },
] as const;

/** テンプレートを本文にプリセットした mailto リンク */
const CONTACT_MAILTO =
  `mailto:${CONTACT_EMAIL}` +
  `?subject=${encodeURIComponent("制作のご相談")}` +
  `&body=${encodeURIComponent(
    CONTACT_SECTIONS.map((s) => [s.label, ...s.items].join("\r\n")).join(
      "\r\n\r\n",
    ),
  )}`;

/**
 * 右カラムの各欄の見出し。英語を大きく、日本語を横に小さく添える。
 * 欄の切れ目がひと目で分かるよう、本文より一段強いタイポグラフィにする（色は足さない）。
 */
function SectionHeading({ en, ja }: { en: string; ja: string }) {
  return (
    <h2 className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-6">
      <span
        className="text-[17px] md:text-[19px] tracking-[3px] uppercase"
        style={{
          fontFamily: "var(--font-display)",
          color: "var(--color-text)",
        }}
      >
        {en}
      </span>
      <span
        className="text-[11px] tracking-[0.08em]"
        style={{
          fontFamily: "var(--font-jp)",
          color: "var(--color-text-soft)",
        }}
      >
        {ja}
      </span>
    </h2>
  );
}

/** 細い線で区切った1行ずつのリスト（Principles / Quality Check で共用） */
/** 見出し＋説明の2段で並べる線区切りリスト（What I can do / AI Practice で共用） */
function DetailList({
  items,
}: {
  items: readonly { label: string; detail: string }[];
}) {
  return (
    // Tailwind の preflight で list-style が消えると Safari VoiceOver がリストと認識しないため role を明示
    <ul role="list" style={{ borderBottom: "1px solid var(--color-border)" }}>
      {items.map((item) => (
        <li
          key={item.label}
          className="py-4"
          style={{ borderTop: "1px solid var(--color-border)" }}
        >
          <p
            className="text-[14px] leading-[1.8] tracking-[0.06em]"
            style={{ fontFamily: "var(--font-jp)", color: "var(--color-text)" }}
          >
            {item.label}
          </p>
          <p
            className="text-[13px] leading-[1.8] tracking-[0.04em]"
            style={{
              fontFamily: "var(--font-jp)",
              color: "var(--color-text-soft)",
            }}
          >
            {item.detail}
          </p>
        </li>
      ))}
    </ul>
  );
}

function LinedList({ items }: { items: readonly string[] }) {
  return (
    // Tailwind の preflight で list-style が消えると Safari VoiceOver がリストと認識しないため role を明示
    <ul role="list" style={{ borderBottom: "1px solid var(--color-border)" }}>
      {items.map((item) => (
        <li
          key={item}
          className="py-4 text-[14px] leading-[1.8] tracking-[0.06em]"
          style={{
            fontFamily: "var(--font-jp)",
            color: "var(--color-text)",
            borderTop: "1px solid var(--color-border)",
          }}
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function ProfilePage() {
  return (
    <>
      <NavBar />
      <main id="about" className="pt-14" style={{ minHeight: "100dvh" }}>
        <div className="px-4 md:px-6 max-w-300 mx-auto py-12 md:py-20">
          <div className="md:grid md:grid-cols-[240px_1fr] md:gap-16">
            {/* ─── 左: プロフィール概要 ───────────── */}
            <aside className="mb-14 md:mb-0">
              <div className="md:sticky md:top-24">
                <p
                  className="text-[11px] tracking-[4px] uppercase mb-6"
                  style={{
                    fontFamily: "var(--font-display)",
                    color: "var(--color-text-soft)",
                  }}
                >
                  Profile
                </p>
                <h1
                  className="text-[24px] leading-[1.3] tracking-[0.02em] mb-1"
                  style={{
                    fontFamily: "var(--font-display)",
                    color: "var(--color-text)",
                  }}
                >
                  Misaki Mochizuki
                </h1>
                <p
                  className="text-[13px] tracking-[0.06em] mb-7"
                  style={{
                    fontFamily: "var(--font-jp)",
                    color: "var(--color-text-soft)",
                  }}
                >
                  望月 みさき
                </p>
                <p
                  className="text-[14px] leading-[1.9] tracking-[0.06em] mb-8"
                  style={{
                    fontFamily: "var(--font-jp)",
                    color: "var(--color-text-soft)",
                  }}
                >
                  課題解決を得意とする視点で、
                  <br />
                  Web制作・アプリ開発・AI活用で、
                  <br />
                  「伝える」「使いやすい」
                  <br />
                  「役に立つ」ものを
                  <br />
                  つくっています。
                </p>
                <div className="flex flex-col gap-3">
                  <a
                    href="https://github.com/msk-024"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[12px] tracking-[1px] hover:opacity-50 transition-opacity w-fit"
                    style={{
                      fontFamily: "var(--font-display)",
                      color: "var(--color-text-soft)",
                      transitionDuration: "var(--duration-fast)",
                    }}
                  >
                    GitHub →
                  </a>
                  {/* <a
                    href="https://www.instagram.com/mo0_ch1/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[12px] tracking-[1px] hover:opacity-50 transition-opacity w-fit"
                    style={{
                      fontFamily: "var(--font-display)",
                      color: "var(--color-text-soft)",
                      transitionDuration: "var(--duration-fast)",
                    }}
                  >
                    Instagram →
                  </a> */}
                </div>
              </div>
            </aside>

            {/* ─── 右: コンテンツ ────────────────── */}
            <div className="flex flex-col gap-16">
              {/* Career */}
              <section aria-label="経歴">
                <SectionHeading en="Career" ja="経歴" />
                <div role="list">
                  {career.map((item, i) => (
                    <div
                      key={item}
                      role="listitem"
                      className="flex gap-5 py-4"
                      style={{ borderTop: "1px solid var(--color-border)" }}
                    >
                      <span
                        className="text-[11px] pt-0.5 shrink-0 tabular-nums"
                        style={{
                          fontFamily: "var(--font-display)",
                          color: "var(--color-text-soft)",
                        }}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span
                        className="text-[14px] leading-[1.8] tracking-[0.06em]"
                        style={{
                          fontFamily: "var(--font-jp)",
                          color: "var(--color-text)",
                        }}
                      >
                        {item}
                      </span>
                    </div>
                  ))}
                  <div
                    aria-hidden="true"
                    style={{ borderTop: "1px solid var(--color-border)" }}
                  />
                </div>
              </section>

              {/* What I can do */}
              <section aria-label="できること">
                <SectionHeading en="What I can do" ja="対応できる業務" />
                <DetailList items={canDo} />
                <p
                  className="mt-4 text-[13px] leading-[1.9] tracking-[0.06em]"
                  style={{
                    fontFamily: "var(--font-jp)",
                    color: "var(--color-text-soft)",
                  }}
                >
                  医療・ヘルスケア分野の制作では、看護師としての現場経験を設計に活かせます。
                  <br />
                  上記以外の作業も、ご相談いただければ対応を検討します。
                </p>
              </section>

              {/* AI Practice */}
              <section aria-label="AIの活用事例">
                <SectionHeading en="AI Practice" ja="AIの活用事例" />
                <DetailList items={aiPractice} />
              </section>

              {/* Principles */}
              <section aria-label="大切にしていること">
                <SectionHeading en="Principles" ja="大切にしていること" />
                <p
                  className="mb-4 text-[14px] leading-[1.9] tracking-[0.06em]"
                  style={{
                    fontFamily: "var(--font-jp)",
                    color: "var(--color-text-soft)",
                  }}
                >
                  制作では、次のことを意識しています。
                </p>
                <LinedList items={principles} />
              </section>

              {/* Quality Check */}
              <section aria-label="品質チェック">
                <SectionHeading en="Quality Check" ja="品質チェック" />
                <LinedList items={qualityChecks} />
              </section>

              {/* Skills */}
              <section aria-label="スキル">
                <SectionHeading en="Skills" ja="スキル" />
                <div className="flex flex-col gap-6">
                  {skillGroups.map((group) => (
                    <div key={group.label}>
                      <p
                        className="text-[10px] tracking-[2px] uppercase mb-2.5"
                        style={{
                          fontFamily: "var(--font-display)",
                          color: "var(--color-text-soft)",
                        }}
                      >
                        {group.label}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {group.items.map((skill) => (
                          <span
                            key={skill}
                            className="text-[11px] tracking-[0.5px] px-3 py-1 rounded-full"
                            style={{
                              fontFamily: "var(--font-display)",
                              color: "var(--color-text-soft)",
                              border: "1px solid var(--color-border)",
                            }}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Working Style */}
              <section aria-label="稼働条件・連絡方法">
                <SectionHeading en="Working Style" ja="稼働条件・連絡方法" />
                <dl style={{ borderBottom: "1px solid var(--color-border)" }}>
                  {workingStyle.map((row) => (
                    <div
                      key={row.label}
                      className="flex flex-col gap-1 py-4 md:grid md:grid-cols-[120px_1fr] md:gap-5"
                      style={{ borderTop: "1px solid var(--color-border)" }}
                    >
                      <dt
                        className="text-[12px] leading-[1.8] tracking-[0.06em] md:pt-px"
                        style={{
                          fontFamily: "var(--font-jp)",
                          color: "var(--color-text-soft)",
                        }}
                      >
                        {row.label}
                      </dt>
                      <dd
                        className="text-[14px] leading-[1.8] tracking-[0.06em]"
                        style={{
                          fontFamily: "var(--font-jp)",
                          color: "var(--color-text)",
                        }}
                      >
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>

              {/* Workflow */}
              <section aria-label="ご依頼から納品までの流れ">
                <SectionHeading en="Workflow" ja="ご依頼から納品までの流れ" />
                <ol
                  role="list"
                  style={{ borderBottom: "1px solid var(--color-border)" }}
                >
                  {workflow.map((step, i) => (
                    <li
                      key={step.title}
                      className="flex gap-5 py-4"
                      style={{ borderTop: "1px solid var(--color-border)" }}
                    >
                      <span
                        aria-hidden="true"
                        className="text-[11px] pt-0.5 shrink-0 tabular-nums"
                        style={{
                          fontFamily: "var(--font-display)",
                          color: "var(--color-text-soft)",
                        }}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <p
                          className="text-[14px] leading-[1.8] tracking-[0.06em]"
                          style={{
                            fontFamily: "var(--font-jp)",
                            color: "var(--color-text)",
                          }}
                        >
                          {step.title}
                        </p>
                        <p
                          className="text-[13px] leading-[1.8] tracking-[0.04em]"
                          style={{
                            fontFamily: "var(--font-jp)",
                            color: "var(--color-text-soft)",
                          }}
                        >
                          {step.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
                <p
                  className="mt-4 text-[13px] leading-[1.9] tracking-[0.06em]"
                  style={{
                    fontFamily: "var(--font-jp)",
                    color: "var(--color-text-soft)",
                  }}
                >
                  すべての工程で、進捗と懸念点を共有します。
                </p>
              </section>

              {/* Contact */}
              <section id="contact" aria-label="お問い合わせ">
                <SectionHeading en="Contact" ja="お問い合わせ" />
                <p
                  className="text-[14px] leading-[1.9] tracking-[0.06em] mb-8"
                  style={{
                    fontFamily: "var(--font-jp)",
                    color: "var(--color-text-soft)",
                  }}
                >
                  制作のご相談・ご依頼は、
                  <br />
                  メールよりお気軽にご連絡ください。
                </p>
                <a
                  href={CONTACT_MAILTO}
                  aria-label="テンプレートを入力済みの状態でメールを作成する"
                  className="inline-flex items-center justify-center px-8 py-3 rounded-full hover:opacity-70 transition-opacity"
                  style={{
                    fontFamily: "var(--font-jp)",
                    backgroundColor: "var(--color-dark)",
                    color: "var(--color-white)",
                    fontSize: "14px",
                    letterSpacing: "0.08em",
                    transitionDuration: "var(--duration-fast)",
                  }}
                >
                  メールで相談する
                </a>

                {/* 記入テンプレート（ボタンで本文にプリセット済み。コピペ用にも表示） */}
                <div className="mt-8">
                  <p
                    className="text-[13px] leading-[1.9] tracking-[0.06em] mb-3"
                    style={{
                      fontFamily: "var(--font-jp)",
                      color: "var(--color-text-soft)",
                    }}
                  >
                    ボタンを押すと、下記のテンプレートを入力済みの状態でメールが開きます。
                    {/* <br />
                    うまく開かない場合は、下記のアドレス宛に内容をコピーしてお送りください。 */}
                  </p>

                  {/* メールアドレス（mailto が使えない環境でも送れるよう明示） */}
                  {/* <p
                    className="text-[13px] tracking-[0.06em] mb-4"
                    style={{ fontFamily: "var(--font-jp)" }}
                  >
                    <span style={{ color: "var(--color-text-soft)" }}>
                      メールアドレス：
                    </span>
                    <span
                      className="select-all"
                      style={{
                        fontFamily: "var(--font-ui)",
                        color: "var(--color-text)",
                      }}
                    >
                      {CONTACT_EMAIL}
                    </span>
                  </p> */}
                  <div
                    className="flex flex-col gap-5 rounded-2xl p-4 md:p-5"
                    style={{ border: "1px solid var(--color-border)" }}
                  >
                    {CONTACT_SECTIONS.map((section) => (
                      <div key={section.label}>
                        <p
                          className="text-[11px] tracking-[0.08em] mb-1.5"
                          style={{
                            fontFamily: "var(--font-jp)",
                            color: "var(--color-text)",
                          }}
                        >
                          {section.label}
                        </p>
                        {section.items.map((line) => (
                          <p
                            key={line}
                            className="text-[13px] leading-loose tracking-[0.04em]"
                            style={{
                              fontFamily: "var(--font-jp)",
                              color: "var(--color-text-soft)",
                            }}
                          >
                            {line}
                          </p>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
