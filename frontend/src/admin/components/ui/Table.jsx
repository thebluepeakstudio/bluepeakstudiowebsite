function cellContent(col, row) {
  return col.render ? col.render(row) : row[col.key];
}

function isActionColumn(col) {
  return col.key === "actions" || col.label === "";
}

export default function Table({
  columns,
  data,
  onRowClick,
  emptyMessage = "No data found",
  mobileTitleKey,
  hideMobileActions = false,
  actionsAlign = "start",
  compact = false,
}) {
  if (!data?.length) {
    return (
      <div className="admin-table-empty flex flex-col items-center justify-center rounded-card border border-dashed border-outline-subtle bg-obsidian-elevated/40 px-6 py-14 text-center">
        <p className="font-body text-body-sm font-medium text-ink-muted">{emptyMessage}</p>
      </div>
    );
  }

  const dataColumns = columns.filter((col) => col.key !== "select");
  const displayColumns = dataColumns.filter((col) => !isActionColumn(col));
  const actionColumn = dataColumns.find(isActionColumn);
  const titleKey =
    mobileTitleKey ||
    displayColumns.find((c) => c.key !== "actions")?.key ||
    displayColumns[0]?.key;

  return (
    <>
      <div className="space-y-3 md:hidden">
        {data.map((row, i) => (
          <div
            key={row._id || i}
            onClick={() => onRowClick?.(row)}
            className={`rounded-card border border-outline-subtle bg-obsidian-card p-gutter-md ${
              onRowClick ? "cursor-pointer transition-colors active:bg-violet-glow/50" : ""
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                {columns.find((c) => c.key === "select") && (
                  <div
                    className="mb-2"
                    onClick={(e) => e.stopPropagation()}
                    onKeyDown={(e) => e.stopPropagation()}
                  >
                    {columns.find((c) => c.key === "select")?.render?.(row)}
                  </div>
                )}
                {titleKey && (
                  <div className="font-body text-body-md font-semibold text-ink-primary">
                    {cellContent(
                      dataColumns.find((c) => c.key === titleKey) || { key: titleKey },
                      row
                    )}
                  </div>
                )}
              </div>
              {actionColumn && !hideMobileActions && (
                <div
                  className="shrink-0"
                  onClick={(e) => e.stopPropagation()}
                  onKeyDown={(e) => e.stopPropagation()}
                >
                  {actionColumn.render(row)}
                </div>
              )}
            </div>
            <dl className="mt-3 space-y-2 border-t border-outline-subtle pt-3">
              {displayColumns
                .filter((col) => col.key !== titleKey)
                .map((col) => (
                  <div key={col.key} className="flex justify-between gap-3 font-body text-body-sm">
                    <dt className="shrink-0 text-ink-muted">{col.label}</dt>
                    <dd className="min-w-0 text-right font-medium text-ink-primary">
                      {cellContent(col, row)}
                    </dd>
                  </div>
                ))}
            </dl>
          </div>
        ))}
      </div>

      <div className="admin-table-scroll hidden overflow-hidden rounded-card border border-outline-subtle bg-obsidian-card md:block">
        <table className="w-full min-w-[640px] text-left font-body text-body-sm">
          <thead>
            <tr className="border-b border-outline-subtle bg-obsidian-elevated/60">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={`whitespace-nowrap text-xs font-semibold uppercase tracking-wide text-ink-muted ${
                    compact ? "px-3 py-2.5" : "px-gutter-lg py-3.5"
                  } ${isActionColumn(col) && actionsAlign === "end" ? "text-right" : ""} ${col.className || ""}`}
                  style={col.width || col.minWidth ? { width: col.width, minWidth: col.minWidth } : undefined}
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-subtle">
            {data.map((row, i) => (
              <tr
                key={row._id || i}
                onClick={() => onRowClick?.(row)}
                className={`bg-obsidian-card transition-colors ${
                  onRowClick ? "cursor-pointer hover:bg-violet-glow/40" : ""
                }`}
              >
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className={`text-ink-primary ${
                      compact ? "px-3 py-2.5" : "px-gutter-lg py-gutter-md"
                    } ${isActionColumn(col) && actionsAlign === "end" ? "text-right" : ""} ${col.className || ""}`}
                    style={col.width || col.minWidth ? { width: col.width, minWidth: col.minWidth } : undefined}
                  >
                    {cellContent(col, row)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
