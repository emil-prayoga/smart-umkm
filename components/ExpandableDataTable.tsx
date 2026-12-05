"use client";

import { useId, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

export interface ExpandableDataColumn<Row> {
  key: string;
  label: string;
  summary?: boolean;
  render: (row: Row) => ReactNode;
}

interface ExpandableDataTableProps<Row> {
  label: string;
  rows: Row[];
  columns: ExpandableDataColumn<Row>[];
  getRowKey: (row: Row) => string;
}

export default function ExpandableDataTable<Row>({
  label,
  rows,
  columns,
  getRowKey,
}: ExpandableDataTableProps<Row>) {
  const tableId = useId().replace(/:/g, "");
  const [expandedRows, setExpandedRows] = useState<Set<string>>(() => new Set());
  const summaryColumns = columns.filter((column) => column.summary);
  const detailColumns = columns.filter((column) => !column.summary);

  const toggleRow = (key: string) => {
    setExpandedRows((current) => {
      const next = new Set(current);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  return (
    <>
      <div className="expandable-table-desktop responsive-table-scroll table-container">
        <table aria-label={label} className="w-full text-left text-sm text-neutral-300">
          <thead className="border-b border-neutral-800 text-xs text-neutral-500 uppercase">
            <tr>
              {columns.map((column) => (
                <th key={column.key} scope="col" className="px-2 py-3">{column.label}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y border-neutral-800">
            {rows.map((row) => (
              <tr key={getRowKey(row)} className="transition-colors hover:bg-[#174A3A]/5">
                {columns.map((column) => (
                  <td key={column.key} className="px-2 py-3">{column.render(row)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="expandable-table-mobile" role="list" aria-label={label}>
        {rows.map((row, index) => {
          const key = getRowKey(row);
          const isExpanded = expandedRows.has(key);
          const detailsId = `${tableId}-details-${index}`;

          return (
            <article className="expandable-data-card" role="listitem" key={key}>
              <button
                type="button"
                className="expandable-card-summary"
                aria-expanded={isExpanded}
                aria-controls={detailsId}
                onClick={() => toggleRow(key)}
              >
                <span className="expandable-card-summary-values">
                  {summaryColumns.map((column) => (
                    <span className="expandable-summary-item" key={column.key}>
                      <span className="expandable-summary-label">{column.label}</span>
                      <span className="expandable-summary-value">{column.render(row)}</span>
                    </span>
                  ))}
                </span>
                <ChevronDown className="expandable-card-chevron" aria-hidden="true" size={18} />
              </button>
              <div className="expandable-card-details" id={detailsId} hidden={!isExpanded}>
                <dl>
                  {detailColumns.map((column) => (
                    <div className="expandable-detail-row" key={column.key}>
                      <dt>{column.label}</dt>
                      <dd>{column.render(row)}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
