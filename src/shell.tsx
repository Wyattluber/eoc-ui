// The frame every dashboard shares: a bar on top (brand, status, profile), the areas as pills,
// the pages of the current area as tabs, then the page. It knows no router: the host passes the
// current path and, if it has one, its own link component.
import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState, type ComponentType, type MutableRefObject, type ReactNode, type RefObject } from "react";
import { ChevronDown, LogOut } from "lucide-react";
import { cn } from "./lib/cn";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

export type IconType = ComponentType<{ size?: number | string; className?: string }>;
export type NavItem = { to: string; label: string; icon?: IconType };
/** `count` shows a small number next to the name, `accent` tints the icon, `divider` draws a line before the area. */
export type NavArea = { area: string; icon: IconType; items: NavItem[]; count?: number; accent?: boolean; divider?: boolean };
/** A line in the profile menu: a link (`to`) or an action of the page (`onClick`). */
export type ProfileItem = { to?: string; onClick?: () => void; label: string; icon?: IconType };

export type ShellLinkProps = {
  to: string;
  className?: string;
  children?: ReactNode;
  onMouseEnter?: () => void;
  "aria-label"?: string;
};
/** How the shell renders a link. Default is a plain anchor; pass the router's Link to keep navigation in the app. */
export type ShellLink = ComponentType<ShellLinkProps>;

const PlainLink: ShellLink = ({ to, ...rest }) => <a href={to} {...rest} />;
const LinkContext = createContext<ShellLink>(PlainLink);

/** True when the row does not fit its frame, so the caller can show something else. The row stays measurable while hidden. */
function useTooWide(frame: RefObject<HTMLElement | null>, row: RefObject<HTMLElement | null>) {
  const [tooWide, setTooWide] = useState(false);
  useLayoutEffect(() => {
    const update = () => {
      if (frame.current && row.current && frame.current.clientWidth) setTooWide(row.current.offsetWidth > frame.current.clientWidth);
    };
    update();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(update) : null;
    if (frame.current) ro?.observe(frame.current);
    if (row.current) ro?.observe(row.current);
    if (!ro) window.addEventListener("resize", update);
    return () => {
      ro?.disconnect();
      if (!ro) window.removeEventListener("resize", update);
    };
  }, [frame, row]);
  return tooWide;
}

/** True when `to` is the page shown at `pathname` ("/" only matches itself). */
export const isActivePath = (pathname: string, to: string) => (to === "/" ? pathname === "/" : pathname === to || pathname.startsWith(to + "/"));

type IndicatorRect = { left: number; width: number };

/** Position of a sliding highlight over a row of links. Re-measures when any
 *  of them changes size: the variable fonts arrive after first paint. */
function useIndicator(refs: MutableRefObject<Map<string, HTMLElement>>, activeKey: string | null, ...deps: unknown[]) {
  const [rect, setRect] = useState<IndicatorRect | null>(null);
  const measure = (key: string | null): IndicatorRect | null => {
    const el = key != null ? refs.current.get(key) : undefined;
    return el ? { left: el.offsetLeft, width: el.offsetWidth } : null;
  };
  useLayoutEffect(() => {
    const update = () => setRect(measure(activeKey));
    update();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(update) : null;
    refs.current.forEach((el) => ro?.observe(el));
    window.addEventListener("resize", update);
    document.fonts?.ready.then(update);
    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", update);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeKey, ...deps]);
  return { rect, measure };
}

export function useClickOutside(open: boolean, onClose: () => void) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);
  return ref;
}

/** The mark in the bar: logo or a letter, the name (its second part in the accent), then either `badge` (a small pill)
 *  or `label` (the tool's own name after a thin line; on a phone it stands in place of the name). */
export function Brand({ name, accent, badge, label, logoUrl, to = "/" }: { name: string; accent?: string; badge?: string; label?: string; logoUrl?: string; to?: string }) {
  const Link = useContext(LinkContext);
  return (
    <Link to={to} className="flex shrink-0 items-center gap-2.5" aria-label={name + (accent ?? "")}>
      {logoUrl ? (
        <img src={logoUrl} alt="" className="h-7 w-7 rounded-lg object-contain" />
      ) : (
        <span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-violet-400 to-violet-700 font-display text-sm font-bold text-white">
          {name[0]?.toUpperCase()}
        </span>
      )}
      <span className={cn("font-display text-lg font-bold tracking-tight", label && "hidden sm:inline")}>
        {name}
        {accent && <span className="text-violet-400">{accent}</span>}
      </span>
      {label && (
        <span className="flex items-center gap-2.5 font-display text-[15px] font-bold tracking-tight text-slate-400 sm:before:h-[18px] sm:before:w-px sm:before:bg-slate-700 sm:before:content-['']">
          {label}
        </span>
      )}
      {badge && (
        <span className="hidden rounded-full border border-slate-700 px-2 py-0.5 text-[11px] font-medium uppercase tracking-wider text-slate-400 md:inline">
          {badge}
        </span>
      )}
    </Link>
  );
}

/** The signed-in person: avatar and name, opening role and sign out. 44 px high: in the 60 px bar that leaves
 *  the same 7 px above, below and to the right. `badges` sit in the button after the name (small pills, from sm up). */
export function ProfileMenu({ name, role, avatarUrl, badges, items, onLogout, signOutLabel = "Sign out" }: { name: string; role?: string; avatarUrl?: string; badges?: ReactNode; items?: ProfileItem[]; onLogout?: () => void; signOutLabel?: string }) {
  const Link = useContext(LinkContext);
  const [open, setOpen] = useState(false);
  const ref = useClickOutside(open, () => setOpen(false));
  return (
    <div ref={ref} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
        title={name}
        className="flex min-w-0 items-center gap-2 rounded-full border border-slate-800 bg-slate-900/70 py-[7px] pl-[7px] pr-3.5 text-sm font-medium text-slate-300 transition-colors hover:border-slate-700 hover:text-slate-100"
      >
        {avatarUrl ? (
          <img src={avatarUrl} alt="" className="h-7 w-7 shrink-0 rounded-full" />
        ) : (
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-violet-600/20 text-xs font-bold text-violet-300">
            {name[0]?.toUpperCase()}
          </span>
        )}
        <span className="max-w-[7rem] truncate sm:max-w-[10rem]">{name}</span>
        {badges && <span className="hidden shrink-0 items-center gap-1.5 sm:flex">{badges}</span>}
        <ChevronDown size={14} className={cn("shrink-0 text-slate-400 transition-transform", open && "rotate-180")} />
      </button>

      {open && (
        <div role="menu" className="absolute right-0 top-full z-50 mt-2 w-52 rounded-xl border border-slate-800 bg-slate-900 p-1 shadow-xl">
          <div className="px-2 pb-2 pt-1.5">
            <p className="truncate text-sm font-medium text-slate-100">{name}</p>
            {role && <p className="text-xs capitalize text-slate-500">{role}</p>}
          </div>
          {items && items.length > 0 && (
            <div className="border-t border-slate-800 py-1" onClick={() => setOpen(false)}>
              {items.map((item) => {
                const line = "flex w-full items-center gap-2.5 rounded-lg px-2 py-1.5 text-left text-sm text-slate-300 transition-colors hover:bg-slate-800 hover:text-slate-100";
                const inner = (
                  <>
                    {item.icon && <item.icon size={15} className="shrink-0" />}
                    <span>{item.label}</span>
                  </>
                );
                return item.to ? (
                  <Link key={item.label} to={item.to} className={line}>{inner}</Link>
                ) : (
                  <button key={item.label} type="button" role="menuitem" onClick={item.onClick} className={line}>{inner}</button>
                );
              })}
            </div>
          )}
          {onLogout && (
            <button
              type="button"
              role="menuitem"
              onClick={onLogout}
              className="flex w-full items-center gap-2.5 rounded-lg border-t border-slate-800 px-2 pb-1.5 pt-2 text-sm text-slate-400 transition-colors hover:text-slate-200"
            >
              <LogOut size={15} className="shrink-0" />
              <span>{signOutLabel}</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export type Tone = "success" | "warning" | "danger" | "info" | "muted" | "accent";

const TONE_DOT: Record<Tone, string> = {
  success: "bg-[var(--color-success)]",
  warning: "bg-[var(--color-warning)]",
  danger: "bg-destructive",
  info: "bg-[var(--color-info)]",
  muted: "bg-slate-600",
  accent: "bg-violet-400",
};

export function StatusDot({ tone = "muted", pulse = false, className }: { tone?: Tone; pulse?: boolean; className?: string }) {
  if (!pulse) return <span className={cn("inline-block h-2 w-2 shrink-0 rounded-full", TONE_DOT[tone], className)} />;
  return (
    <span className={cn("relative flex h-2 w-2 shrink-0", className)}>
      <span className={cn("absolute inline-flex h-full w-full animate-ping rounded-full opacity-60", TONE_DOT[tone])} />
      <span className={cn("relative inline-flex h-2 w-2 rounded-full", TONE_DOT[tone])} />
    </span>
  );
}

/** A small pill for the bar: a dot and a short text ("3 online", "API"). */
export function StatusPill({ tone = "muted", pulse, title, children, className }: { tone?: Tone; pulse?: boolean; title?: string; children?: ReactNode; className?: string }) {
  return (
    <span title={title} className={cn("flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/70 px-3 py-1.5 text-xs text-slate-400", className)}>
      <StatusDot tone={tone} pulse={pulse} />
      {children}
    </span>
  );
}

/** The bar on top of every page: a speech bubble with its tail under the mark. */
export function TopBar({ children }: { children: ReactNode }) {
  return (
    <header className="px-4 pt-5 sm:px-6">
      <div className="relative mx-auto max-w-7xl">
        <span aria-hidden className="absolute -bottom-3 left-10 h-3.5 w-5 bg-sidebar-border [clip-path:polygon(0_0,100%_0,0_100%)]" />
        <nav className="relative flex h-[60px] items-center gap-3 rounded-[20px] border border-sidebar-border bg-sidebar pl-4 pr-[7px] sm:pl-5">
          {children}
        </nav>
        <span aria-hidden className="absolute -bottom-2.5 left-[41px] h-3 w-[17px] bg-sidebar [clip-path:polygon(0_0,100%_0,0_100%)]" />
      </div>
    </header>
  );
}

/** Areas as pills: the white pill sweeps to the active one, hovering pulls a
 *  faint ghost toward the hovered one. On a phone a single pill opens a list. */
export function AreaNav({ areas, active, pathname, menuLabel = "Menu", countLabel = (n: number) => `${n} areas` }: { areas: NavArea[]; active: NavArea | undefined; pathname: string; menuLabel?: string; countLabel?: (n: number) => string }) {
  const Link = useContext(LinkContext);
  const refs = useRef(new Map<string, HTMLElement>());
  const { rect: pill, measure } = useIndicator(refs, active?.area ?? null, areas.length);
  const [ghost, setGhost] = useState<IndicatorRect | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useClickOutside(menuOpen, () => setMenuOpen(false));
  const frameRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLElement>(null);
  // the pills never wrap: without room for one row the menu of the phone takes over
  const compact = useTooWide(frameRef, rowRef);

  useEffect(() => setMenuOpen(false), [pathname]);

  const ActiveIcon = active?.icon;

  return (
    <>
      <div ref={menuRef} className={cn("relative", !compact && "sm:hidden")}>
        <button
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          aria-expanded={menuOpen}
          className="flex w-full items-center justify-between rounded-full border border-slate-800 bg-slate-900/70 p-1"
        >
          <span className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-950">
            {ActiveIcon && <ActiveIcon size={15} />}
            {active?.area ?? menuLabel}
          </span>
          <span className="flex items-center gap-1.5 px-4 text-sm text-slate-400">
            {countLabel(areas.length)}
            <ChevronDown size={15} className={cn("transition-transform", menuOpen && "rotate-180")} />
          </span>
        </button>
        {menuOpen && (
          <div className="absolute inset-x-0 top-full z-30 mt-2 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 p-1 shadow-xl">
            {areas.map((a) => {
              const Icon = a.icon;
              return (
                <Link
                  key={a.area}
                  to={a.items[0].to}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors",
                    a.area === active?.area ? "bg-white/10 text-slate-100" : "text-slate-400 hover:bg-white/5 hover:text-slate-100",
                  )}
                >
                  <Icon size={16} className={a.accent ? "text-violet-400" : undefined} />
                  {a.area}
                  {a.count ? <span className="ml-auto font-mono text-[11px] text-violet-300">{a.count}</span> : null}
                </Link>
              );
            })}
          </div>
        )}
      </div>

      <div ref={frameRef} className={cn("hidden sm:block", compact && "invisible h-0 overflow-hidden")}>
        <nav
          ref={rowRef}
          className="relative flex w-max gap-1 rounded-full border border-slate-800 bg-slate-900/70 p-1"
          onMouseLeave={() => setGhost(null)}
        >
          <div
            className="pointer-events-none absolute inset-y-1 z-0 rounded-full bg-white/10 transition-all duration-200 ease-out"
            style={ghost && ghost.left !== pill?.left
              ? { left: ghost.left, width: ghost.width, opacity: 1 }
              : { left: ghost?.left ?? pill?.left ?? 0, width: ghost?.width ?? pill?.width ?? 0, opacity: 0 }}
          />
          <div
            className="pointer-events-none absolute inset-y-1 z-0 rounded-full bg-white transition-all duration-300 ease-out"
            style={pill ? { left: pill.left, width: pill.width } : { opacity: 0 }}
          />
          {areas.map((a) => {
            const Icon = a.icon;
            return (
              // the span is what gets measured, so any link component works
              <span
                key={a.area}
                className={cn("relative z-10 flex flex-none", a.divider && "ml-2 before:absolute before:inset-y-1.5 before:-left-1.5 before:w-px before:bg-slate-700")}
                ref={(el) => {
                  if (el) refs.current.set(a.area, el);
                  else refs.current.delete(a.area);
                }}
              >
                <Link
                  to={a.items[0].to}
                  onMouseEnter={() => setGhost(measure(a.area))}
                  className={cn(
                    "flex items-center justify-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300",
                    a.area === active?.area ? "text-slate-950" : "text-slate-400 hover:text-slate-100",
                  )}
                >
                  <Icon size={15} className={a.accent && a.area !== active?.area ? "text-violet-400" : undefined} />
                  {a.area}
                  {a.count ? (
                    <span className={cn("rounded-full px-1.5 py-0.5 font-mono text-[11px] leading-none", a.area === active?.area ? "bg-slate-950/10 text-slate-950" : "bg-violet-500/20 text-violet-300")}>{a.count}</span>
                  ) : null}
                </Link>
              </span>
            );
          })}
        </nav>
      </div>
    </>
  );
}

type ChoiceOption<T extends string> = { value: T; label: ReactNode };

/** A required choice. Use internal option ids so an empty string is also a valid filter. */
export function Choice<T extends string>({ value, options, onChange, label, disabled }: {
  value: T;
  options: readonly ChoiceOption<T>[];
  onChange: (value: T) => void;
  label?: string;
  disabled?: boolean;
}) {
  const selected = options.findIndex(o => o.value === value);
  return (
    <Select disabled={disabled} value={selected < 0 ? "" : String(selected)}
      onValueChange={id => {
        const option = options[Number(id)];
        if (!disabled && id && option) onChange(option.value);
      }}>
      <SelectTrigger aria-label={label} className="h-10 min-w-0 gap-2 text-left [&>span]:truncate [&>svg]:shrink-0">
        <SelectValue placeholder={label ?? options[0]?.label} />
      </SelectTrigger>
      <SelectContent className="max-w-[calc(100vw-2rem)]">
        {options.map((o, i) => (
          <SelectItem key={o.value} value={String(i)} className="whitespace-normal [overflow-wrap:anywhere]">{o.label}</SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

/** Keep real links in the compact navigation so router links, keyboard
 *  navigation and opening a page in a new tab all keep working. */
function PageMenu({ items, active, label }: { items: NavItem[]; active: string | null; label?: string }) {
  const Link = useContext(LinkContext);
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const ref = useClickOutside(open, () => setOpen(false));
  const current = items.find(item => item.to === active);
  return (
    <div ref={ref} className="relative min-w-0"
      onKeyDown={event => {
        if (event.key === "Escape" && open) { setOpen(false); trigger.current?.focus(); }
      }}
      onBlur={event => { if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}>
      <button ref={trigger} type="button" aria-expanded={open} aria-label={label && current ? label + ", " + current.label : label}
        onClick={() => setOpen(v => !v)}
        className="flex h-10 w-full items-center justify-between gap-2 rounded-xl border border-slate-700 bg-slate-800 px-3 text-left text-sm text-slate-100">
        <span className="truncate">{current?.label ?? label ?? items[0]?.label}</span>
        <ChevronDown size={16} className={cn("shrink-0 text-slate-400 transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <nav className="absolute inset-x-0 top-full z-50 mt-1 max-h-[50vh] overflow-y-auto rounded-xl border border-slate-700 bg-slate-900 p-1 shadow-xl"
          onClick={event => { if ((event.target as Element).closest("a")) setOpen(false); }}>
          {items.map(item => (
            <Link key={item.to} to={item.to} className={cn(
              "block rounded-lg px-3 py-2.5 text-sm [overflow-wrap:anywhere] hover:bg-slate-800 focus:bg-slate-800",
              item.to === active ? "bg-violet-400/15 font-medium text-violet-200" : "text-slate-300",
            )}>{item.label}</Link>
          ))}
        </nav>
      )}
    </div>
  );
}

type StripProps<T extends string> = {
  options: readonly ChoiceOption<T>[];
  value: T | null;
  variant: "pills" | "tabs";
  disabled?: boolean;
  compact: ReactNode;
  render: (option: ChoiceOption<T>, props: { className: string; onMouseEnter: () => void }) => ReactNode;
};

// Measure the intrinsic width of the same row even in compact mode. Hiding
// it with display:none would make the switch oscillate on every resize.
function ChoiceStrip<T extends string>({ options, value, variant, disabled, compact, render }: StripProps<T>) {
  const frame = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLDivElement>(null);
  const refs = useRef(new Map<string, HTMLElement>());
  const collapsed = useTooWide(frame, row);
  const { rect, measure } = useIndicator(refs, value, options.length);
  const [hover, setHover] = useState<string | null>(null);
  const ghost = !collapsed && !disabled && hover !== null && hover !== value ? measure(hover) : null;
  const tabs = variant === "tabs";
  return (
    <div className={cn("min-w-0 max-w-full", !tabs && "w-fit overflow-hidden")}>
      {collapsed && compact}
      <div ref={frame} aria-hidden={collapsed || undefined}
        className={cn("max-w-full overflow-hidden", collapsed ? "invisible h-0" : tabs && "border-b border-slate-800/70")}>
        <div ref={row} onMouseLeave={() => setHover(null)}
          className={cn("relative flex w-max gap-1", !tabs && "rounded-full border border-slate-700 bg-slate-800/60 p-1")}>
          <div className={cn("pointer-events-none absolute z-0 transition-all duration-200 ease-out",
            tabs ? "inset-y-0 my-0.5 rounded-lg bg-slate-800/70" : "inset-y-1 rounded-full bg-white/10")}
            style={{ left: ghost?.left ?? rect?.left, width: ghost?.width ?? rect?.width, opacity: ghost ? 1 : 0 }} />
          <div className={cn("pointer-events-none absolute z-0 transition-all duration-300 ease-out",
            tabs ? "bottom-0 h-0.5 rounded-full bg-violet-400" : "inset-y-1 rounded-full bg-white")}
            style={rect ?? { opacity: 0 }} />
          {options.map(o => (
            <span key={o.value} className="relative z-10 flex flex-none"
              ref={el => { if (el) refs.current.set(o.value, el); else refs.current.delete(o.value); }}>
              {render(o, {
                className: cn("whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-offset-[-2px]",
                  tabs ? "px-3 pb-2.5 pt-1.5" : "rounded-full px-3.5 py-1.5 duration-300",
                  value === o.value ? (tabs ? "text-slate-100" : "text-slate-950") : "text-slate-400 hover:text-slate-200 disabled:opacity-50"),
                onMouseEnter: () => setHover(o.value),
              })}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Button choices for local state. Link navigation uses PageTabs instead. */
export function Segmented<T extends string>({ options, value, onChange, disabled, label, variant = "pills" }: {
  options: readonly ChoiceOption<T>[];
  value: T;
  onChange: (value: T) => void;
  disabled?: boolean;
  label?: string;
  variant?: "pills" | "tabs";
}) {
  return (
    <ChoiceStrip options={options} value={value} variant={variant} disabled={disabled}
      compact={<Choice options={options} value={value} label={label} disabled={disabled} onChange={onChange} />}
      render={(o, props) => (
        <button {...props} type="button" aria-pressed={o.value === value} disabled={disabled}
          onClick={() => onChange(o.value)}>{o.label}</button>
      )} />
  );
}

/** The longest matching path wins when one tab is a parent of another. */
export function PageTabs({ items, pathname, label }: { items: NavItem[]; pathname: string; label?: string }) {
  const Link = useContext(LinkContext);
  const active = items.filter(i => isActivePath(pathname, i.to)).sort((a, b) => b.to.length - a.to.length)[0]?.to ?? null;
  return (
    <div className="mt-4">
      <ChoiceStrip options={items.map(i => ({ value: i.to, label: i.label }))} value={active} variant="tabs"
        compact={<PageMenu key={pathname} items={items} active={active} label={label} />}
        render={(item, props) => <Link to={item.value} {...props}>{item.label}</Link>} />
    </div>
  );
}

/** The whole frame. `brand` and `barRight` fill the bar, `areas` the navigation, `children` the page. */
export function AppShell({
  brand,
  barRight,
  areas,
  pathname,
  title,
  titleRight,
  notice,
  link,
  menuLabel,
  countLabel,
  children,
}: {
  brand: ReactNode;
  barRight?: ReactNode;
  areas: NavArea[];
  pathname: string;
  title?: ReactNode;
  // sits on the title's line, right aligned (a refresh time, a button)
  titleRight?: ReactNode;
  // a strip above the bar, e.g. "the server is restarting"
  notice?: ReactNode;
  link?: ShellLink;
  menuLabel?: string;
  countLabel?: (n: number) => string;
  children: ReactNode;
}) {
  const activeArea = areas.find((a) => a.items.some((item) => isActivePath(pathname, item.to)));
  return (
    <LinkContext.Provider value={link ?? PlainLink}>
      <div className="min-h-screen text-foreground">
        {notice}
        <TopBar>
          {brand}
          <div className="ml-auto flex min-w-0 items-center gap-2">{barRight}</div>
        </TopBar>

        {/* Same padding outside the max width as the bar, so both edges line up */}
        <main className="px-4 pb-12 pt-8 sm:px-6">
          <div className="mx-auto w-full max-w-7xl">
            <AreaNav areas={areas} active={activeArea} pathname={pathname} menuLabel={menuLabel} countLabel={countLabel} />
            {activeArea && activeArea.items.length > 1 && <PageTabs items={activeArea.items} pathname={pathname} label={activeArea.area} />}
            {(title || titleRight) && (
              <div className="mt-8 flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
                <h1 className="font-display text-2xl font-bold tracking-tight">{title}</h1>
                {titleRight}
              </div>
            )}
            <div key={pathname} className="animate-tab-in pt-6">
              {children}
            </div>
          </div>
        </main>
      </div>
    </LinkContext.Provider>
  );
}
