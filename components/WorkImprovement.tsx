import type { WorkImprovement as WorkImprovementData } from "@/types/work";

/** 詳細ページの BodyText と同じ文字設定（本文） */
const bodyTextStyle = {
  fontFamily: "var(--font-jp)",
  color: "var(--color-text-soft)",
} as const;

const borderStyle = "1px solid var(--color-border)";

function BlockLabel({ children }: { children: string }) {
  return (
    <h3
      className="text-[12px] tracking-[0.08em] mb-2"
      style={{ fontFamily: "var(--font-jp)", color: "var(--color-text)" }}
    >
      {children}
    </h3>
  );
}

function BulletList({ items }: { items: readonly string[] }) {
  return (
    <ul
      className="list-disc pl-5 flex flex-col gap-1.5 text-[14px] leading-[1.9] tracking-[0.06em]"
      style={bodyTextStyle}
    >
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function MetricsTable({
  metrics,
}: {
  metrics: WorkImprovementData["metrics"];
}) {
  const headCellClass = "py-2 text-[11px] tracking-[2px] uppercase font-normal";
  const headCellStyle = {
    fontFamily: "var(--font-display)",
    color: "var(--color-text-soft)",
  } as const;

  return (
    <table
      className="w-full border-collapse"
      style={{ borderBottom: borderStyle }}
    >
      <caption className="sr-only">改善前と改善後の計測結果</caption>
      <thead>
        <tr>
          <th
            scope="col"
            className={`${headCellClass} text-left`}
            style={headCellStyle}
          >
            Metric
          </th>
          <th
            scope="col"
            className={`${headCellClass} text-right w-16 md:w-24`}
            style={headCellStyle}
          >
            Before
          </th>
          <th
            scope="col"
            className={`${headCellClass} text-right w-16 md:w-24`}
            style={headCellStyle}
          >
            After
          </th>
        </tr>
      </thead>
      <tbody>
        {metrics.map((metric) => (
          <tr key={metric.label} style={{ borderTop: borderStyle }}>
            <th
              scope="row"
              className="py-3 pr-3 text-left font-normal text-[13px] leading-[1.7] tracking-[0.04em]"
              style={{
                fontFamily: "var(--font-jp)",
                color: "var(--color-text)",
              }}
            >
              {metric.label}
              {metric.note != null && (
                <span
                  className="ml-1 text-[11px]"
                  style={{ color: "var(--color-text-soft)" }}
                >
                  （{metric.note}）
                </span>
              )}
            </th>
            <td
              className="py-3 text-right text-[13px] tabular-nums"
              style={{
                fontFamily: "var(--font-ui)",
                color: "var(--color-text-soft)",
              }}
            >
              {metric.before}
            </td>
            <td
              className="py-3 text-right text-[14px] font-semibold tabular-nums"
              style={{
                fontFamily: "var(--font-ui)",
                color: "var(--color-text)",
              }}
            >
              {metric.after}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/**
 * 作品詳細ページの改善事例（課題 → 分析 → 修正 → 結果）を表示する。
 * 見出し（"Improvement"）は呼び出し側のセクションラベルが持つ。
 *
 * @precondition improvement の数値は実際の計測レポートと一致している
 * @postcondition 色・アニメーションを追加せず、既存の本文と同じ文字設定で描画する
 * @invariant Before / After の表は <table>（caption・scope 付き）で、読み上げでも行と列の対応が分かる
 */
export default function WorkImprovement({
  improvement,
}: {
  improvement: WorkImprovementData;
}) {
  return (
    <div className="max-w-[46em] flex flex-col gap-8">
      <div>
        <p className="text-[12px] tracking-[0.06em] mb-3" style={bodyTextStyle}>
          改善：{improvement.period}
        </p>
        <p
          className="text-[15px] md:text-[16px] leading-[1.8] tracking-[0.04em] font-semibold"
          style={{ fontFamily: "var(--font-jp)", color: "var(--color-text)" }}
        >
          {improvement.summary}
        </p>
      </div>

      <MetricsTable metrics={improvement.metrics} />

      <div>
        <BlockLabel>課題</BlockLabel>
        <p
          className="text-[14px] leading-[1.9] tracking-[0.06em]"
          style={bodyTextStyle}
        >
          {improvement.issue}
        </p>
      </div>

      <div>
        <BlockLabel>分析</BlockLabel>
        <BulletList items={improvement.analysis} />
      </div>

      <div>
        <BlockLabel>修正</BlockLabel>
        <BulletList items={improvement.actions} />
      </div>

      <div>
        <BlockLabel>結果と残った課題</BlockLabel>
        <BulletList items={improvement.outcome} />
      </div>

      <p
        className="text-[11px] leading-[1.8] tracking-[0.04em]"
        style={bodyTextStyle}
      >
        ※ {improvement.method}
      </p>
    </div>
  );
}
