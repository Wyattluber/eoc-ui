// The one list table of the dashboard: search, sort by clicking a header, CSV export and page
// size work the same on every page. Two modes:
// - client: all rows are loaded, the table searches, sorts and pages them itself
// - server: `server` holds the page the API sent; search goes to `onQuery`, paging to `server.onPage`
// Every text it shows comes from `labels`, so a German page passes German words.
// A table wider than its space shows its rows stacked instead, so nothing needs side scrolling.
import { Fragment, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { ArrowDown, ArrowUp, Download, Search } from "lucide-react";
import { Choice } from "./shell";
import { Skeleton } from "./ui/skeleton";
import { Input } from "./ui/input";
import { Button } from "./ui/button";

export type Column<T> = {
  key: string;
  head: string;
  cell: (row: T) => ReactNode;
  // value to sort by; a column without it can't be sorted
  sort?: (row: T) => string | number | null | undefined;
  // plain text for search and CSV; falls back to the sort value
  text?: (row: T) => string | number | null | undefined;
  className?: string;
  align?: "right";
  // narrow screens list one field per line: an optional field with an empty value is left out there
  optional?: boolean;
};

// pageSize = the limit sent to the API; onPageSize lets the user change it
export type ServerPage = { page: number; pages: number; total: number; pageSize: number; onPage: (p: number) => void; onPageSize?: (n: number) => void };

export const TABLE_WRAP = "overflow-x-auto rounded-md border border-border/60";
export const TABLE_HEAD = "bg-muted/40 text-left text-xs uppercase text-muted-foreground";
export const TH = "px-3 py-2 font-medium";
export const TD = "px-3 py-2";

const PAGE_SIZES = [25, 50, 100];

export type ListTableLabels = {
  empty: string;
  noMatch: string;
  search: string;
  exportCsv: string;
  prev: string;
  next: string;
  perPage: (n: number) => string;
  range: (first: number, last: number, total: number) => string;
  rowsPerPage: string;
  // narrow screens: the label in front of the sort choice
  sortBy?: string;
};

export const LIST_TABLE_EN: ListTableLabels = {
  empty: "Nothing here.",
  noMatch: "Nothing matches the search.",
  search: "Search",
  exportCsv: "Export CSV",
  prev: "Prev",
  next: "Next",
  perPage: (n) => `${n} per page`,
  range: (first, last, total) => `${first}-${last} of ${total}`,
  rowsPerPage: "Rows per page",
  sortBy: "Sort by",
};

export const LIST_TABLE_DE: ListTableLabels = {
  empty: "Nichts vorhanden.",
  noMatch: "Die Suche findet nichts.",
  search: "Suchen",
  exportCsv: "CSV exportieren",
  prev: "Zurück",
  next: "Weiter",
  perPage: (n) => `${n} pro Seite`,
  range: (first, last, total) => `${first} bis ${last} von ${total}`,
  rowsPerPage: "Zeilen pro Seite",
  sortBy: "Sortieren nach",
};

function plain<T>(c: Column<T>, r: T): string {
  const v = c.text ? c.text(r) : c.sort ? c.sort(r) : null;
  return v == null ? "" : String(v);
}

function compare(a: unknown, b: unknown, descending: boolean) {
  const empty = (v: unknown) => v == null || v === "";
  if (empty(a) && empty(b)) return 0;
  if (empty(a)) return 1; // empty values last in both directions
  if (empty(b)) return -1;
  if (descending) [a, b] = [b, a];
  if (typeof a === "number" && typeof b === "number") return a - b;
  return String(a).localeCompare(String(b), undefined, { numeric: true, sensitivity: "base" });
}

function csvCell(s: string) {
  return /[",\n;]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export function downloadCsv(name: string, head: string[], lines: string[][]) {
  const body = [head, ...lines].map((l) => l.map(csvCell).join(",")).join("\n");
  const url = URL.createObjectURL(new Blob([body], { type: "text/csv;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = `${name}-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function ListTable<T>({
  rows,
  columns,
  rowKey,
  loading,
  labels = LIST_TABLE_EN,
  emptyText = labels.empty,
  search = true,
  searchPlaceholder = labels.search,
  query,
  onQuery,
  defaultSort,
  pageSize: initialPageSize = 25,
  exportName,
  exportHref,
  server,
  toolbar,
  onRowClick,
  rowClassName,
  expanded,
  cards,
}: {
  rows: T[];
  columns: Column<T>[];
  rowKey: (row: T, i: number) => string | number;
  loading?: boolean;
  labels?: ListTableLabels;
  emptyText?: string;
  search?: boolean;
  searchPlaceholder?: string;
  // controlled search (server mode or kept in the URL); without it the table filters itself
  query?: string;
  onQuery?: (q: string) => void;
  defaultSort?: { key: string; dir: "asc" | "desc" };
  pageSize?: number;
  // client export of every filtered row; exportHref links to a server CSV instead
  exportName?: string;
  exportHref?: string;
  server?: ServerPage;
  toolbar?: ReactNode;
  onRowClick?: (row: T) => void;
  rowClassName?: (row: T) => string;
  expanded?: (row: T) => ReactNode;
  /** Switch to cards below this container width (px), or sooner if the table overflows. */
  cards?: { below?: number; columns?: 1 | 2 };
}) {
  const [ownQuery, setOwnQuery] = useState("");
  const [draft, setDraft] = useState(query ?? "");
  const [sort, setSort] = useState(defaultSort ?? null);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(initialPageSize);
  const controlled = !!onQuery;

  // a phone in desktop view had to scroll the farm table sideways (16.11.2026): the table's own width is
  // measured while it shows, and while the space is narrower than that each row is a block whose fields wrap
  const wrapRef = useRef<HTMLDivElement>(null);
  const [needed, setNeeded] = useState(0);
  const [space, setSpace] = useState(0);
  const stacked = space > 0 && (needed > space + 1 || space < (cards?.below ?? 0));
  const grid = cards?.columns === 2;
  useLayoutEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const measure = () => {
      setSpace(el.clientWidth);
      const table = el.querySelector(":scope > table");
      if (table instanceof HTMLElement && el.clientWidth) {
        setNeeded(table.offsetWidth > el.clientWidth + 1 ? table.offsetWidth : 0);
      }
    };
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    const table = el.querySelector(":scope > table");
    if (table) ro.observe(table);
    measure();
    return () => ro.disconnect();
  }, [stacked]);

  useEffect(() => { if (controlled) setDraft(query ?? ""); }, [controlled, query]);
  // controlled search waits for a short pause in typing before it asks the server
  useEffect(() => {
    if (!controlled || draft === (query ?? "")) return;
    const t = setTimeout(() => onQuery!(draft.trim()), 350);
    return () => clearTimeout(t);
  }, [controlled, draft, query, onQuery]);

  const q = (controlled || server ? "" : ownQuery).trim().toLowerCase();
  const filtered = useMemo(() => {
    if (!q) return rows;
    return rows.filter((r) => columns.some((c) => plain(c, r).toLowerCase().includes(q)));
  }, [rows, columns, q]);

  const sorted = useMemo(() => {
    const col = sort && columns.find((c) => c.key === sort.key);
    if (!col?.sort || server) return filtered;
    return [...filtered].sort((a, b) => compare(col.sort!(a), col.sort!(b), sort?.dir === "desc"));
  }, [filtered, sort, columns, server]);

  useEffect(() => setPage(1), [q, pageSize]);
  const pages = server ? server.pages : Math.max(1, Math.ceil(sorted.length / pageSize));
  const current = server ? server.page : Math.min(page, pages);
  const shown = server ? sorted : sorted.slice((current - 1) * pageSize, current * pageSize);
  const total = server ? server.total : sorted.length;
  const goto = (p: number) => (server ? server.onPage(p) : setPage(p));

  const clickSort = (c: Column<T>) => {
    if (!c.sort || server) return;
    setSort((s) => (s?.key === c.key ? { key: c.key, dir: s.dir === "asc" ? "desc" : "asc" } : { key: c.key, dir: "desc" }));
  };

  const doExport = () => {
    const cols = columns.filter((c) => c.text || c.sort);
    downloadCsv(exportName ?? "export", cols.map((c) => c.head), sorted.map((r) => cols.map((c) => plain(c, r))));
  };

  const showToolbar = search || toolbar || exportName || exportHref;
  const size = server ? server.pageSize : pageSize;
  const first = total === 0 ? 0 : (current - 1) * size + 1;
  const last = server ? first + rows.length - 1 : Math.min(current * size, total);
  const showFooter = server ? total > 0 : total > PAGE_SIZES[0];

  return (
    <div className="min-w-0 max-w-full space-y-3">
      {showToolbar && (
        <div className="flex flex-wrap items-center gap-2">
          {toolbar}
          {search && (
            <div className="relative min-w-0 flex-1 basis-[200px]">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={controlled ? draft : ownQuery}
                onChange={(e) => (controlled ? setDraft(e.target.value) : setOwnQuery(e.target.value))}
                placeholder={searchPlaceholder}
                className="h-9 pl-8"
              />
            </div>
          )}
          {exportHref ? (
            <a href={exportHref} target="_blank" rel="noreferrer">
              <Button size="sm" variant="outline" type="button"><Download className="mr-1.5 h-3.5 w-3.5" /> {labels.exportCsv}</Button>
            </a>
          ) : exportName ? (
            <Button size="sm" variant="outline" type="button" onClick={doExport} disabled={!sorted.length}>
              <Download className="mr-1.5 h-3.5 w-3.5" /> {labels.exportCsv}
            </Button>
          ) : null}
        </div>
      )}
      <div ref={wrapRef} className={TABLE_WRAP}>
        {stacked ? (
          <div className="text-sm">
            {/* one quiet line instead of a wrapped header row; pointless for a single entry */}
            {!server && shown.length > 1 && columns.some((c) => c.sort) && (
              <div className="flex items-center gap-2 border-b border-border/40 px-3 py-2 text-xs text-muted-foreground">
                <span className="shrink-0">{labels.sortBy ?? "Sort by"}</span>
                <Choice label={labels.sortBy ?? "Sort by"} value={sort?.key ?? ""}
                  options={columns.filter(c => c.sort).map(c => ({ value: c.key, label: c.head || c.key }))}
                  onChange={key => setSort({ key, dir: sort?.dir ?? "desc" })} />
                {sort && (
                  <button type="button" className="grid size-10 shrink-0 place-items-center rounded-xl border border-input bg-slate-800 text-foreground" onClick={() => setSort({ key: sort.key, dir: sort.dir === "asc" ? "desc" : "asc" })} aria-label={sort.dir}>
                    {sort.dir === "asc" ? <ArrowUp className="h-3.5 w-3.5" /> : <ArrowDown className="h-3.5 w-3.5" />}
                  </button>
                )}
              </div>
            )}
            {loading ? (
              <div className="px-3 py-3"><Skeleton className="h-16 w-full" /></div>
            ) : shown.length === 0 ? (
              <div className="py-8 text-center text-sm text-muted-foreground">{q || (controlled && query) ? labels.noMatch : emptyText}</div>
            ) : (
              shown.map((r, i) => {
                const extra = expanded?.(r);
                const [lead, ...rest] = columns;
                return (
                  <Fragment key={rowKey(r, i)}>
                    <div
                      className={`border-t border-border/40 px-3 py-2.5 first:border-t-0 ${onRowClick ? "cursor-pointer hover:bg-muted/30" : ""} ${rowClassName?.(r) ?? ""}`}
                      onClick={onRowClick ? () => onRowClick(r) : undefined}
                    >
                      {lead && <div className={`font-medium ${lead.className ?? ""}`}>{lead.cell(r)}</div>}
                      {/* one line per field, name left and value right; a field known to be empty is left out */}
                      <dl className={grid ? "mt-3 grid grid-cols-2 gap-x-3 gap-y-2" : "mt-1.5 space-y-1"}>
                        {rest.filter((c) => c.head && !(c.optional && plain(c, r) === "")).map((c) => (
                          <div key={c.key} className={grid ? "min-w-0 [overflow-wrap:anywhere]" : "flex items-baseline justify-between gap-4"}>
                            <dt className="shrink-0 text-xs text-muted-foreground">{c.head}</dt>
                            <dd className={`min-w-0 break-words ${grid ? "" : "text-right"} ${c.className ?? ""}`}>{c.cell(r)}</dd>
                          </div>
                        ))}
                      </dl>
                      {/* columns without a name hold the row's buttons */}
                      {rest.filter((c) => !c.head).map((c) => {
                        const cell = c.cell(r);
                        return cell ? <div key={c.key} className="mt-2.5 flex flex-wrap gap-1.5" onClick={(e) => e.stopPropagation()}>{cell}</div> : null;
                      })}
                    </div>
                    {extra && <div className="bg-muted/20 px-4 py-3 text-xs">{extra}</div>}
                  </Fragment>
                );
              })
            )}
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead className={TABLE_HEAD}>
              <tr>
                {columns.map((c) => {
                  const active = sort?.key === c.key && !server;
                  const sortable = !!c.sort && !server;
                  return (
                    <th key={c.key} aria-sort={active ? (sort!.dir === "asc" ? "ascending" : "descending") : undefined}
                      className={`${TH} ${c.align === "right" ? "text-right" : ""}`}>
                      {sortable ? (
                        <button type="button" className="inline-flex items-center gap-1 text-left uppercase hover:text-foreground" onClick={() => clickSort(c)}>
                          {c.head}
                          {active && (sort!.dir === "asc" ? <ArrowUp className="size-3 shrink-0" /> : <ArrowDown className="size-3 shrink-0" />)}
                        </button>
                      ) : c.head}
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={columns.length} className="px-3 py-3"><Skeleton className="h-16 w-full" /></td></tr>
              ) : shown.length === 0 ? (
                <tr><td colSpan={columns.length} className="py-8 text-center text-sm text-muted-foreground">{q || (controlled && query) ? labels.noMatch : emptyText}</td></tr>
              ) : (
                shown.map((r, i) => {
                  const extra = expanded?.(r);
                  return (
                    <Fragment key={rowKey(r, i)}>
                      <tr
                        className={`border-t border-border/40 ${onRowClick ? "cursor-pointer hover:bg-muted/30" : ""} ${rowClassName?.(r) ?? ""}`}
                        onClick={onRowClick ? () => onRowClick(r) : undefined}
                      >
                        {columns.map((c) => (
                          <td key={c.key} className={`${TD} ${c.align === "right" ? "text-right tabular-nums" : ""} ${c.className ?? ""}`}>{c.cell(r)}</td>
                        ))}
                      </tr>
                      {extra && (
                        <tr className="bg-muted/20"><td colSpan={columns.length} className="px-4 py-3 text-xs">{extra}</td></tr>
                      )}
                    </Fragment>
                  );
                })
              )}
            </tbody>
          </table>
        )}
      </div>
      {showFooter && (
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
          <span className="tabular-nums">{labels.range(first, last, total)}</span>
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            {(!server || server.onPageSize) && (
              <select
                value={size}
                onChange={(e) => (server ? server.onPageSize!(Number(e.target.value)) : setPageSize(Number(e.target.value)))}
                className="h-8 rounded-md border border-border/60 bg-background px-2 text-xs"
                aria-label={labels.rowsPerPage}
              >
                {PAGE_SIZES.map((n) => <option key={n} value={n}>{labels.perPage(n)}</option>)}
              </select>
            )}
            <Button size="sm" variant="outline" disabled={current <= 1} onClick={() => goto(current - 1)}>{labels.prev}</Button>
            <span className="tabular-nums">{current} / {pages}</span>
            <Button size="sm" variant="outline" disabled={current >= pages} onClick={() => goto(current + 1)}>{labels.next}</Button>
          </div>
        </div>
      )}
    </div>
  );
}
