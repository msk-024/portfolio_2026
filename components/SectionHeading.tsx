/**
 * セクション見出し。英語を主にし、日本語を横に小さく添える（プロフィール・作品詳細で共用）。
 *
 * - id は親の <section aria-labelledby={id}> から参照し、ランドマーク名と見出しを一致させる
 * - 英語と日本語の間に空白を入れ、読み上げで「Role担当範囲」のように続けて読まれないようにする
 *   （flex 内の空白のみのテキストは描画されないため、見た目は gap のまま）
 */
export default function SectionHeading({
  id,
  en,
  ja,
  className = "mb-6",
}: {
  id: string;
  en: string;
  ja: string;
  /** 下余白。ページごとの余白の違いはここで渡す */
  className?: string;
}) {
  return (
    <h2
      id={id}
      className={`flex flex-wrap items-baseline gap-x-3 gap-y-1 ${className}`}
    >
      <span
        className="text-[17px] md:text-[19px] tracking-[3px] uppercase"
        style={{
          fontFamily: "var(--font-display)",
          color: "var(--color-text)",
        }}
      >
        {en}
      </span>{" "}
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
