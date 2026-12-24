import { ClassValue } from 'clsx';
import * as class_variance_authority_types from 'class-variance-authority/types';
import * as React$1 from 'react';
import { ReactNode, ComponentType, RefObject } from 'react';
import { VariantProps } from 'class-variance-authority';
import * as AlertDialogPrimitive from '@radix-ui/react-alert-dialog';
import * as CheckboxPrimitive from '@radix-ui/react-checkbox';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import * as LabelPrimitive from '@radix-ui/react-label';
import * as ProgressPrimitive from '@radix-ui/react-progress';
import * as SelectPrimitive from '@radix-ui/react-select';
import * as SeparatorPrimitive from '@radix-ui/react-separator';
import * as SwitchPrimitives from '@radix-ui/react-switch';
import * as TabsPrimitive from '@radix-ui/react-tabs';
import * as TooltipPrimitive from '@radix-ui/react-tooltip';

/** Joins class names; a later Tailwind class wins over an earlier one of the same kind. */
declare function cn(...inputs: ClassValue[]): string;

declare const Alert: React$1.ForwardRefExoticComponent<React$1.HTMLAttributes<HTMLDivElement> & VariantProps<(props?: ({
    variant?: "default" | "destructive" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string> & React$1.RefAttributes<HTMLDivElement>>;
declare const AlertTitle: React$1.ForwardRefExoticComponent<React$1.HTMLAttributes<HTMLHeadingElement> & React$1.RefAttributes<HTMLParagraphElement>>;
declare const AlertDescription: React$1.ForwardRefExoticComponent<React$1.HTMLAttributes<HTMLParagraphElement> & React$1.RefAttributes<HTMLParagraphElement>>;

declare const AlertDialog: React$1.FC<AlertDialogPrimitive.AlertDialogProps>;
declare const AlertDialogTrigger: React$1.ForwardRefExoticComponent<AlertDialogPrimitive.AlertDialogTriggerProps & React$1.RefAttributes<HTMLButtonElement>>;
declare const AlertDialogPortal: React$1.FC<AlertDialogPrimitive.AlertDialogPortalProps>;
declare const AlertDialogOverlay: React$1.ForwardRefExoticComponent<Omit<AlertDialogPrimitive.AlertDialogOverlayProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const AlertDialogContent: React$1.ForwardRefExoticComponent<Omit<AlertDialogPrimitive.AlertDialogContentProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const AlertDialogHeader: {
    ({ className, ...props }: React$1.HTMLAttributes<HTMLDivElement>): React$1.JSX.Element;
    displayName: string;
};
declare const AlertDialogFooter: {
    ({ className, ...props }: React$1.HTMLAttributes<HTMLDivElement>): React$1.JSX.Element;
    displayName: string;
};
declare const AlertDialogTitle: React$1.ForwardRefExoticComponent<Omit<AlertDialogPrimitive.AlertDialogTitleProps & React$1.RefAttributes<HTMLHeadingElement>, "ref"> & React$1.RefAttributes<HTMLHeadingElement>>;
declare const AlertDialogDescription: React$1.ForwardRefExoticComponent<Omit<AlertDialogPrimitive.AlertDialogDescriptionProps & React$1.RefAttributes<HTMLParagraphElement>, "ref"> & React$1.RefAttributes<HTMLParagraphElement>>;
declare const AlertDialogAction: React$1.ForwardRefExoticComponent<Omit<AlertDialogPrimitive.AlertDialogActionProps & React$1.RefAttributes<HTMLButtonElement>, "ref"> & React$1.RefAttributes<HTMLButtonElement>>;
declare const AlertDialogCancel: React$1.ForwardRefExoticComponent<Omit<AlertDialogPrimitive.AlertDialogCancelProps & React$1.RefAttributes<HTMLButtonElement>, "ref"> & React$1.RefAttributes<HTMLButtonElement>>;

declare const badgeVariants: (props?: ({
    variant?: "default" | "destructive" | "outline" | "secondary" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
interface BadgeProps extends React$1.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {
}
declare function Badge({ className, variant, ...props }: BadgeProps): React$1.JSX.Element;

declare const buttonVariants: (props?: ({
    variant?: "default" | "destructive" | "link" | "outline" | "secondary" | "ghost" | null | undefined;
    size?: "default" | "sm" | "lg" | "icon" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
interface ButtonProps extends React$1.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
    asChild?: boolean;
}
declare const Button: React$1.ForwardRefExoticComponent<ButtonProps & React$1.RefAttributes<HTMLButtonElement>>;

declare const Card: React$1.ForwardRefExoticComponent<React$1.HTMLAttributes<HTMLDivElement> & React$1.RefAttributes<HTMLDivElement>>;
declare const CardHeader: React$1.ForwardRefExoticComponent<React$1.HTMLAttributes<HTMLDivElement> & React$1.RefAttributes<HTMLDivElement>>;
declare const CardTitle: React$1.ForwardRefExoticComponent<React$1.HTMLAttributes<HTMLDivElement> & React$1.RefAttributes<HTMLDivElement>>;
declare const CardDescription: React$1.ForwardRefExoticComponent<React$1.HTMLAttributes<HTMLDivElement> & React$1.RefAttributes<HTMLDivElement>>;
declare const CardContent: React$1.ForwardRefExoticComponent<React$1.HTMLAttributes<HTMLDivElement> & React$1.RefAttributes<HTMLDivElement>>;
declare const CardFooter: React$1.ForwardRefExoticComponent<React$1.HTMLAttributes<HTMLDivElement> & React$1.RefAttributes<HTMLDivElement>>;

declare const Checkbox: React$1.ForwardRefExoticComponent<Omit<CheckboxPrimitive.CheckboxProps & React$1.RefAttributes<HTMLButtonElement>, "ref"> & React$1.RefAttributes<HTMLButtonElement>>;

declare const Dialog: React$1.FC<DialogPrimitive.DialogProps>;
declare const DialogTrigger: React$1.ForwardRefExoticComponent<DialogPrimitive.DialogTriggerProps & React$1.RefAttributes<HTMLButtonElement>>;
declare const DialogPortal: React$1.FC<DialogPrimitive.DialogPortalProps>;
declare const DialogClose: React$1.ForwardRefExoticComponent<DialogPrimitive.DialogCloseProps & React$1.RefAttributes<HTMLButtonElement>>;
declare const DialogOverlay: React$1.ForwardRefExoticComponent<Omit<DialogPrimitive.DialogOverlayProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const DialogContent: React$1.ForwardRefExoticComponent<Omit<DialogPrimitive.DialogContentProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const DialogHeader: {
    ({ className, ...props }: React$1.HTMLAttributes<HTMLDivElement>): React$1.JSX.Element;
    displayName: string;
};
declare const DialogFooter: {
    ({ className, ...props }: React$1.HTMLAttributes<HTMLDivElement>): React$1.JSX.Element;
    displayName: string;
};
declare const DialogTitle: React$1.ForwardRefExoticComponent<Omit<DialogPrimitive.DialogTitleProps & React$1.RefAttributes<HTMLHeadingElement>, "ref"> & React$1.RefAttributes<HTMLHeadingElement>>;
declare const DialogDescription: React$1.ForwardRefExoticComponent<Omit<DialogPrimitive.DialogDescriptionProps & React$1.RefAttributes<HTMLParagraphElement>, "ref"> & React$1.RefAttributes<HTMLParagraphElement>>;

declare const Input: React$1.ForwardRefExoticComponent<Omit<React$1.DetailedHTMLProps<React$1.InputHTMLAttributes<HTMLInputElement>, HTMLInputElement>, "ref"> & React$1.RefAttributes<HTMLInputElement>>;

declare const Label: React$1.ForwardRefExoticComponent<Omit<LabelPrimitive.LabelProps & React$1.RefAttributes<HTMLLabelElement>, "ref"> & VariantProps<(props?: class_variance_authority_types.ClassProp | undefined) => string> & React$1.RefAttributes<HTMLLabelElement>>;

declare const Progress: React$1.ForwardRefExoticComponent<Omit<ProgressPrimitive.ProgressProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;

declare const Select: React$1.FC<SelectPrimitive.SelectProps>;
declare const SelectGroup: React$1.ForwardRefExoticComponent<SelectPrimitive.SelectGroupProps & React$1.RefAttributes<HTMLDivElement>>;
declare const SelectValue: React$1.ForwardRefExoticComponent<SelectPrimitive.SelectValueProps & React$1.RefAttributes<HTMLSpanElement>>;
declare const SelectTrigger: React$1.ForwardRefExoticComponent<Omit<SelectPrimitive.SelectTriggerProps & React$1.RefAttributes<HTMLButtonElement>, "ref"> & React$1.RefAttributes<HTMLButtonElement>>;
declare const SelectScrollUpButton: React$1.ForwardRefExoticComponent<Omit<SelectPrimitive.SelectScrollUpButtonProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const SelectScrollDownButton: React$1.ForwardRefExoticComponent<Omit<SelectPrimitive.SelectScrollDownButtonProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const SelectContent: React$1.ForwardRefExoticComponent<Omit<SelectPrimitive.SelectContentProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const SelectLabel: React$1.ForwardRefExoticComponent<Omit<SelectPrimitive.SelectLabelProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const SelectItem: React$1.ForwardRefExoticComponent<Omit<SelectPrimitive.SelectItemProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const SelectSeparator: React$1.ForwardRefExoticComponent<Omit<SelectPrimitive.SelectSeparatorProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;

declare const Separator: React$1.ForwardRefExoticComponent<Omit<SeparatorPrimitive.SeparatorProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;

declare const Sheet: React$1.FC<DialogPrimitive.DialogProps>;
declare const SheetTrigger: React$1.ForwardRefExoticComponent<DialogPrimitive.DialogTriggerProps & React$1.RefAttributes<HTMLButtonElement>>;
declare const SheetClose: React$1.ForwardRefExoticComponent<DialogPrimitive.DialogCloseProps & React$1.RefAttributes<HTMLButtonElement>>;
declare const SheetPortal: React$1.FC<DialogPrimitive.DialogPortalProps>;
declare const SheetOverlay: React$1.ForwardRefExoticComponent<Omit<DialogPrimitive.DialogOverlayProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const sheetVariants: (props?: ({
    side?: "top" | "right" | "bottom" | "left" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
interface SheetContentProps extends React$1.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>, VariantProps<typeof sheetVariants> {
}
declare const SheetContent: React$1.ForwardRefExoticComponent<SheetContentProps & React$1.RefAttributes<HTMLDivElement>>;
declare const SheetHeader: {
    ({ className, ...props }: React$1.HTMLAttributes<HTMLDivElement>): React$1.JSX.Element;
    displayName: string;
};
declare const SheetFooter: {
    ({ className, ...props }: React$1.HTMLAttributes<HTMLDivElement>): React$1.JSX.Element;
    displayName: string;
};
declare const SheetTitle: React$1.ForwardRefExoticComponent<Omit<DialogPrimitive.DialogTitleProps & React$1.RefAttributes<HTMLHeadingElement>, "ref"> & React$1.RefAttributes<HTMLHeadingElement>>;
declare const SheetDescription: React$1.ForwardRefExoticComponent<Omit<DialogPrimitive.DialogDescriptionProps & React$1.RefAttributes<HTMLParagraphElement>, "ref"> & React$1.RefAttributes<HTMLParagraphElement>>;

declare function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>): React$1.JSX.Element;

declare const Switch: React$1.ForwardRefExoticComponent<Omit<SwitchPrimitives.SwitchProps & React$1.RefAttributes<HTMLButtonElement>, "ref"> & React$1.RefAttributes<HTMLButtonElement>>;

declare const Table: React$1.ForwardRefExoticComponent<React$1.HTMLAttributes<HTMLTableElement> & React$1.RefAttributes<HTMLTableElement>>;
declare const TableHeader: React$1.ForwardRefExoticComponent<React$1.HTMLAttributes<HTMLTableSectionElement> & React$1.RefAttributes<HTMLTableSectionElement>>;
declare const TableBody: React$1.ForwardRefExoticComponent<React$1.HTMLAttributes<HTMLTableSectionElement> & React$1.RefAttributes<HTMLTableSectionElement>>;
declare const TableFooter: React$1.ForwardRefExoticComponent<React$1.HTMLAttributes<HTMLTableSectionElement> & React$1.RefAttributes<HTMLTableSectionElement>>;
declare const TableRow: React$1.ForwardRefExoticComponent<React$1.HTMLAttributes<HTMLTableRowElement> & React$1.RefAttributes<HTMLTableRowElement>>;
declare const TableHead: React$1.ForwardRefExoticComponent<React$1.ThHTMLAttributes<HTMLTableCellElement> & React$1.RefAttributes<HTMLTableCellElement>>;
declare const TableCell: React$1.ForwardRefExoticComponent<React$1.TdHTMLAttributes<HTMLTableCellElement> & React$1.RefAttributes<HTMLTableCellElement>>;
declare const TableCaption: React$1.ForwardRefExoticComponent<React$1.HTMLAttributes<HTMLTableCaptionElement> & React$1.RefAttributes<HTMLTableCaptionElement>>;

declare const Tabs: React$1.ForwardRefExoticComponent<TabsPrimitive.TabsProps & React$1.RefAttributes<HTMLDivElement>>;
declare const TabsList: React$1.ForwardRefExoticComponent<Omit<TabsPrimitive.TabsListProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const TabsTrigger: React$1.ForwardRefExoticComponent<Omit<TabsPrimitive.TabsTriggerProps & React$1.RefAttributes<HTMLButtonElement>, "ref"> & React$1.RefAttributes<HTMLButtonElement>>;
declare const TabsContent: React$1.ForwardRefExoticComponent<Omit<TabsPrimitive.TabsContentProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;

declare const Textarea: React$1.ForwardRefExoticComponent<Omit<React$1.DetailedHTMLProps<React$1.TextareaHTMLAttributes<HTMLTextAreaElement>, HTMLTextAreaElement>, "ref"> & React$1.RefAttributes<HTMLTextAreaElement>>;

declare const TooltipProvider: React$1.FC<TooltipPrimitive.TooltipProviderProps>;
declare const Tooltip: React$1.FC<TooltipPrimitive.TooltipProps>;
declare const TooltipTrigger: React$1.ForwardRefExoticComponent<TooltipPrimitive.TooltipTriggerProps & React$1.RefAttributes<HTMLButtonElement>>;
declare const TooltipContent: React$1.ForwardRefExoticComponent<Omit<TooltipPrimitive.TooltipContentProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;

type IconType = ComponentType<{
    size?: number | string;
    className?: string;
}>;
type NavItem = {
    to: string;
    label: string;
    icon?: IconType;
};
/** `count` shows a small number next to the name, `accent` tints the icon, `divider` draws a line before the area. */
type NavArea = {
    area: string;
    icon: IconType;
    items: NavItem[];
    count?: number;
    accent?: boolean;
    divider?: boolean;
};
/** A line in the profile menu: a link (`to`) or an action of the page (`onClick`). */
type ProfileItem = {
    to?: string;
    onClick?: () => void;
    label: string;
    icon?: IconType;
};
type ShellLinkProps = {
    to: string;
    className?: string;
    children?: ReactNode;
    onMouseEnter?: () => void;
    "aria-label"?: string;
};
/** How the shell renders a link. Default is a plain anchor; pass the router's Link to keep navigation in the app. */
type ShellLink = ComponentType<ShellLinkProps>;
/** True when `to` is the page shown at `pathname` ("/" only matches itself). */
declare const isActivePath: (pathname: string, to: string) => boolean;
declare function useClickOutside(open: boolean, onClose: () => void): RefObject<HTMLDivElement | null>;
/** The mark in the bar: logo or a letter, the name (its second part in the accent), then either `badge` (a small pill)
 *  or `label` (the tool's own name after a thin line; on a phone it stands in place of the name). */
declare function Brand({ name, accent, badge, label, logoUrl, to }: {
    name: string;
    accent?: string;
    badge?: string;
    label?: string;
    logoUrl?: string;
    to?: string;
}): React$1.JSX.Element;
/** The signed-in person: avatar and name, opening role and sign out. 44 px high: in the 60 px bar that leaves
 *  the same 7 px above, below and to the right. `badges` sit in the button after the name (small pills, from sm up). */
declare function ProfileMenu({ name, role, avatarUrl, badges, items, onLogout, signOutLabel }: {
    name: string;
    role?: string;
    avatarUrl?: string;
    badges?: ReactNode;
    items?: ProfileItem[];
    onLogout?: () => void;
    signOutLabel?: string;
}): React$1.JSX.Element;
type Tone = "success" | "warning" | "danger" | "info" | "muted" | "accent";
declare function StatusDot({ tone, pulse, className }: {
    tone?: Tone;
    pulse?: boolean;
    className?: string;
}): React$1.JSX.Element;
/** A small pill for the bar: a dot and a short text ("3 online", "API"). */
declare function StatusPill({ tone, pulse, title, children, className }: {
    tone?: Tone;
    pulse?: boolean;
    title?: string;
    children?: ReactNode;
    className?: string;
}): React$1.JSX.Element;
/** The bar on top of every page: a speech bubble with its tail under the mark. */
declare function TopBar({ children }: {
    children: ReactNode;
}): React$1.JSX.Element;
/** Areas as pills: the white pill sweeps to the active one, hovering pulls a
 *  faint ghost toward the hovered one. On a phone a single pill opens a list. */
declare function AreaNav({ areas, active, pathname, menuLabel, countLabel }: {
    areas: NavArea[];
    active: NavArea | undefined;
    pathname: string;
    menuLabel?: string;
    countLabel?: (n: number) => string;
}): React$1.JSX.Element;
type ChoiceOption<T extends string> = {
    value: T;
    label: ReactNode;
};
/** A required choice. Use internal option ids so an empty string is also a valid filter. */
declare function Choice<T extends string>({ value, options, onChange, label, disabled }: {
    value: T;
    options: readonly ChoiceOption<T>[];
    onChange: (value: T) => void;
    label?: string;
    disabled?: boolean;
}): React$1.JSX.Element;
/** Button choices for local state. Link navigation uses PageTabs instead. */
declare function Segmented<T extends string>({ options, value, onChange, disabled, label, variant }: {
    options: readonly ChoiceOption<T>[];
    value: T;
    onChange: (value: T) => void;
    disabled?: boolean;
    label?: string;
    variant?: "pills" | "tabs";
}): React$1.JSX.Element;
/** The longest matching path wins when one tab is a parent of another. */
declare function PageTabs({ items, pathname, label }: {
    items: NavItem[];
    pathname: string;
    label?: string;
}): React$1.JSX.Element;
/** The whole frame. `brand` and `barRight` fill the bar, `areas` the navigation, `children` the page. */
declare function AppShell({ brand, barRight, areas, pathname, title, titleRight, notice, link, menuLabel, countLabel, children, }: {
    brand: ReactNode;
    barRight?: ReactNode;
    areas: NavArea[];
    pathname: string;
    title?: ReactNode;
    titleRight?: ReactNode;
    notice?: ReactNode;
    link?: ShellLink;
    menuLabel?: string;
    countLabel?: (n: number) => string;
    children: ReactNode;
}): React$1.JSX.Element;

type Column<T> = {
    key: string;
    head: string;
    cell: (row: T) => ReactNode;
    sort?: (row: T) => string | number | null | undefined;
    text?: (row: T) => string | number | null | undefined;
    className?: string;
    align?: "right";
    optional?: boolean;
};
type ServerPage = {
    page: number;
    pages: number;
    total: number;
    pageSize: number;
    onPage: (p: number) => void;
    onPageSize?: (n: number) => void;
};
declare const TABLE_WRAP = "overflow-x-auto rounded-md border border-border/60";
declare const TABLE_HEAD = "bg-muted/40 text-left text-xs uppercase text-muted-foreground";
declare const TH = "px-3 py-2 font-medium";
declare const TD = "px-3 py-2";
type ListTableLabels = {
    empty: string;
    noMatch: string;
    search: string;
    exportCsv: string;
    prev: string;
    next: string;
    perPage: (n: number) => string;
    range: (first: number, last: number, total: number) => string;
    rowsPerPage: string;
    sortBy?: string;
};
declare const LIST_TABLE_EN: ListTableLabels;
declare const LIST_TABLE_DE: ListTableLabels;
declare function downloadCsv(name: string, head: string[], lines: string[][]): void;
declare function ListTable<T>({ rows, columns, rowKey, loading, labels, emptyText, search, searchPlaceholder, query, onQuery, defaultSort, pageSize: initialPageSize, exportName, exportHref, server, toolbar, onRowClick, rowClassName, expanded, cards, }: {
    rows: T[];
    columns: Column<T>[];
    rowKey: (row: T, i: number) => string | number;
    loading?: boolean;
    labels?: ListTableLabels;
    emptyText?: string;
    search?: boolean;
    searchPlaceholder?: string;
    query?: string;
    onQuery?: (q: string) => void;
    defaultSort?: {
        key: string;
        dir: "asc" | "desc";
    };
    pageSize?: number;
    exportName?: string;
    exportHref?: string;
    server?: ServerPage;
    toolbar?: ReactNode;
    onRowClick?: (row: T) => void;
    rowClassName?: (row: T) => string;
    expanded?: (row: T) => ReactNode;
    /** Switch to cards below this container width (px), or sooner if the table overflows. */
    cards?: {
        below?: number;
        columns?: 1 | 2;
    };
}): React$1.JSX.Element;

/**
 * Cards of unequal height in columns, without the holes a grid leaves.
 *
 * A grid aligns rows: a short card next to a tall one leaves its column
 * empty until the tall one ends, and the next row starts below both. Here
 * the cards are dealt into the columns so that the columns end as close
 * together as possible, and each column simply stacks. What difference is
 * left goes to the last card of each shorter column, which grows down to
 * the longest one: the columns end on one line, never ragged.
 *
 * A card wrapped in `<Wide>` spans every column, below everything before
 * it; the cards after it are dealt again from there. That is the place for
 * a card that reads better wide (a table, a list with numbers) and for the
 * last card of a page.
 *
 * The deal is decided once the cards have a size, and again only when the
 * set of cards or the column count changes, or when something resizes while
 * nobody is working inside (a preview that finished loading, the window).
 * A card that grows under the cursor (a toggle reveals rows) pushes its
 * column down and never hops to the other one. The cards keep their place
 * in the DOM: they are positioned, not re-parented, so their state survives.
 *
 * `className` carries the grid's own classes (gap, breakpoint); the number
 * of columns and the gap are read from the computed grid, so Tailwind's
 * breakpoints stay the one source. Before the first measurement, at one
 * column, and on the server, it is exactly that grid.
 */
declare function Masonry({ children, className }: {
    children: ReactNode;
    className?: string;
}): React$1.JSX.Element;
/**
 * Settings cards in rows: two side by side always share one height and
 * keep their order. A card that grows while someone sets it up (a switch
 * reveals rows) makes its row taller and never moves, which a Masonry
 * deal cannot promise. Pages that only show things (usage, an overview)
 * keep the Masonry.
 *
 * `<Wide>` spans the row, as in the Masonry. A card left alone at the end
 * of a run (an odd count before a wide card or the end) spans the row too,
 * so no row ends in a hole. `className` carries the grid's classes as for
 * the Masonry; its `grid-cols-2` breakpoint is where a lone card widens.
 */
declare function CardRows({ children, className }: {
    children: ReactNode;
    className?: string;
}): React$1.JSX.Element;
/** Spans every column of the Masonry or the CardRows it is in. */
declare function Wide({ children }: {
    children: ReactNode;
}): React$1.JSX.Element;

declare function CopyButton({ value, label, copiedLabel }: {
    value: string;
    label?: string;
    copiedLabel?: string;
}): React$1.JSX.Element;
/** One number with its name and a line underneath. The tone colours the value, nothing else. */
declare function StatTile({ label, value, note, tone, className }: {
    label: string;
    value: ReactNode;
    note?: ReactNode;
    tone?: Tone;
    className?: string;
}): React$1.JSX.Element;
/** A coloured word for a state ("running", "off"). */
declare function ToneText({ tone, children, className }: {
    tone?: Tone;
    children: ReactNode;
    className?: string;
}): React$1.JSX.Element;

export { Alert, AlertDescription, AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogOverlay, AlertDialogPortal, AlertDialogTitle, AlertDialogTrigger, AlertTitle, AppShell, AreaNav, Badge, type BadgeProps, Brand, Button, type ButtonProps, Card, CardContent, CardDescription, CardFooter, CardHeader, CardRows, CardTitle, Checkbox, Choice, type Column, CopyButton, Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogOverlay, DialogPortal, DialogTitle, DialogTrigger, type IconType, Input, LIST_TABLE_DE, LIST_TABLE_EN, Label, ListTable, type ListTableLabels, Masonry, type NavArea, type NavItem, PageTabs, type ProfileItem, ProfileMenu, Progress, Segmented, Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectScrollDownButton, SelectScrollUpButton, SelectSeparator, SelectTrigger, SelectValue, Separator, type ServerPage, Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetOverlay, SheetPortal, SheetTitle, SheetTrigger, type ShellLink, type ShellLinkProps, Skeleton, StatTile, StatusDot, StatusPill, Switch, TABLE_HEAD, TABLE_WRAP, TD, TH, Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow, Tabs, TabsContent, TabsList, TabsTrigger, Textarea, type Tone, ToneText, Tooltip, TooltipContent, TooltipProvider, TooltipTrigger, TopBar, Wide, badgeVariants, buttonVariants, cn, downloadCsv, isActivePath, useClickOutside };
