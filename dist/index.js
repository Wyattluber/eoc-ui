// src/lib/cn.ts
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// src/ui/alert.tsx
import * as React from "react";
import { cva } from "class-variance-authority";
import { jsx } from "react/jsx-runtime";
var alertVariants = cva(
  "relative w-full rounded-lg border px-4 py-3 text-sm [&>svg+div]:translate-y-[-3px] [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:text-foreground [&>svg~*]:pl-7",
  {
    variants: {
      variant: {
        default: "bg-background text-foreground",
        destructive: "border-destructive/50 text-destructive dark:border-destructive [&>svg]:text-destructive"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
);
var Alert = React.forwardRef(({ className, variant, ...props }, ref) => /* @__PURE__ */ jsx("div", { ref, role: "alert", className: cn(alertVariants({ variant }), className), ...props }));
Alert.displayName = "Alert";
var AlertTitle = React.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ jsx(
    "h5",
    {
      ref,
      className: cn("mb-1 font-medium leading-none tracking-tight", className),
      ...props
    }
  )
);
AlertTitle.displayName = "AlertTitle";
var AlertDescription = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx("div", { ref, className: cn("text-sm [&_p]:leading-relaxed", className), ...props }));
AlertDescription.displayName = "AlertDescription";

// src/ui/alert-dialog.tsx
import * as React3 from "react";
import * as AlertDialogPrimitive from "@radix-ui/react-alert-dialog";

// src/ui/button.tsx
import * as React2 from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva as cva2 } from "class-variance-authority";
import { jsx as jsx2 } from "react/jsx-runtime";
var buttonVariants = cva2(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-white text-slate-950 hover:bg-slate-200",
        destructive: "bg-red-600 text-white hover:bg-red-500",
        outline: "border border-slate-700 bg-transparent text-slate-200 hover:bg-slate-800 hover:text-slate-100",
        secondary: "border border-slate-700 bg-slate-800 text-slate-100 hover:bg-slate-700",
        ghost: "text-slate-300 hover:bg-slate-800 hover:text-slate-100",
        link: "text-violet-300 underline-offset-4 hover:underline"
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded-full px-3 text-xs",
        lg: "h-10 rounded-full px-6",
        icon: "h-9 w-9"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);
var Button = React2.forwardRef(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return /* @__PURE__ */ jsx2(Comp, { className: cn(buttonVariants({ variant, size, className })), ref, ...props });
  }
);
Button.displayName = "Button";

// src/ui/alert-dialog.tsx
import { jsx as jsx3, jsxs } from "react/jsx-runtime";
var AlertDialog = AlertDialogPrimitive.Root;
var AlertDialogTrigger = AlertDialogPrimitive.Trigger;
var AlertDialogPortal = AlertDialogPrimitive.Portal;
var AlertDialogOverlay = React3.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx3(
  AlertDialogPrimitive.Overlay,
  {
    className: cn(
      "fixed inset-0 z-50 bg-black/70 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
      className
    ),
    ...props,
    ref
  }
));
AlertDialogOverlay.displayName = AlertDialogPrimitive.Overlay.displayName;
var AlertDialogContent = React3.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxs(AlertDialogPortal, { children: [
  /* @__PURE__ */ jsx3(AlertDialogOverlay, {}),
  /* @__PURE__ */ jsx3(
    AlertDialogPrimitive.Content,
    {
      ref,
      className: cn(
        "fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border border-slate-800 bg-slate-900 p-6 shadow-2xl duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 sm:rounded-2xl",
        className
      ),
      ...props
    }
  )
] }));
AlertDialogContent.displayName = AlertDialogPrimitive.Content.displayName;
var AlertDialogHeader = ({ className, ...props }) => /* @__PURE__ */ jsx3("div", { className: cn("flex flex-col space-y-2 text-center sm:text-left", className), ...props });
AlertDialogHeader.displayName = "AlertDialogHeader";
var AlertDialogFooter = ({ className, ...props }) => /* @__PURE__ */ jsx3(
  "div",
  {
    className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className),
    ...props
  }
);
AlertDialogFooter.displayName = "AlertDialogFooter";
var AlertDialogTitle = React3.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx3(
  AlertDialogPrimitive.Title,
  {
    ref,
    className: cn("text-lg font-semibold", className),
    ...props
  }
));
AlertDialogTitle.displayName = AlertDialogPrimitive.Title.displayName;
var AlertDialogDescription = React3.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx3(
  AlertDialogPrimitive.Description,
  {
    ref,
    className: cn("text-sm text-muted-foreground", className),
    ...props
  }
));
AlertDialogDescription.displayName = AlertDialogPrimitive.Description.displayName;
var AlertDialogAction = React3.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx3(AlertDialogPrimitive.Action, { ref, className: cn(buttonVariants(), className), ...props }));
AlertDialogAction.displayName = AlertDialogPrimitive.Action.displayName;
var AlertDialogCancel = React3.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx3(
  AlertDialogPrimitive.Cancel,
  {
    ref,
    className: cn(buttonVariants({ variant: "outline" }), "mt-2 sm:mt-0", className),
    ...props
  }
));
AlertDialogCancel.displayName = AlertDialogPrimitive.Cancel.displayName;

// src/ui/badge.tsx
import { cva as cva3 } from "class-variance-authority";
import { jsx as jsx4 } from "react/jsx-runtime";
var badgeVariants = cva3(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default: "border-transparent bg-violet-500/15 text-violet-200 hover:bg-violet-500/25",
        secondary: "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive: "border-transparent bg-red-500/15 text-red-300 hover:bg-red-500/25",
        outline: "border-slate-700 text-slate-200"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
);
function Badge({ className, variant, ...props }) {
  return /* @__PURE__ */ jsx4("div", { className: cn(badgeVariants({ variant }), className), ...props });
}

// src/ui/card.tsx
import * as React4 from "react";
import { jsx as jsx5 } from "react/jsx-runtime";
var Card = React4.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ jsx5(
    "div",
    {
      ref,
      className: cn("rounded-2xl border border-slate-800 bg-slate-900/70 text-card-foreground", className),
      ...props
    }
  )
);
Card.displayName = "Card";
var CardHeader = React4.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ jsx5("div", { ref, className: cn("flex flex-col space-y-1.5 p-6", className), ...props })
);
CardHeader.displayName = "CardHeader";
var CardTitle = React4.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ jsx5(
    "div",
    {
      ref,
      className: cn("font-display font-bold leading-none tracking-tight", className),
      ...props
    }
  )
);
CardTitle.displayName = "CardTitle";
var CardDescription = React4.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ jsx5("div", { ref, className: cn("text-sm text-muted-foreground", className), ...props })
);
CardDescription.displayName = "CardDescription";
var CardContent = React4.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ jsx5("div", { ref, className: cn("p-6 pt-0", className), ...props })
);
CardContent.displayName = "CardContent";
var CardFooter = React4.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ jsx5("div", { ref, className: cn("flex items-center p-6 pt-0", className), ...props })
);
CardFooter.displayName = "CardFooter";

// src/ui/checkbox.tsx
import * as React5 from "react";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { Check } from "lucide-react";
import { jsx as jsx6 } from "react/jsx-runtime";
var Checkbox = React5.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx6(
  CheckboxPrimitive.Root,
  {
    ref,
    className: cn(
      "grid place-content-center peer h-4 w-4 shrink-0 rounded-sm border border-primary shadow cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground",
      className
    ),
    ...props,
    children: /* @__PURE__ */ jsx6(CheckboxPrimitive.Indicator, { className: cn("grid place-content-center text-current"), children: /* @__PURE__ */ jsx6(Check, { className: "h-4 w-4" }) })
  }
));
Checkbox.displayName = CheckboxPrimitive.Root.displayName;

// src/ui/dialog.tsx
import * as React6 from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { jsx as jsx7, jsxs as jsxs2 } from "react/jsx-runtime";
var Dialog = DialogPrimitive.Root;
var DialogTrigger = DialogPrimitive.Trigger;
var DialogPortal = DialogPrimitive.Portal;
var DialogClose = DialogPrimitive.Close;
var DialogOverlay = React6.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx7(
  DialogPrimitive.Overlay,
  {
    ref,
    className: cn(
      "fixed inset-0 z-50 bg-black/70  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
      className
    ),
    ...props
  }
));
DialogOverlay.displayName = DialogPrimitive.Overlay.displayName;
var DialogContent = React6.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ jsxs2(DialogPortal, { children: [
  /* @__PURE__ */ jsx7(DialogOverlay, {}),
  /* @__PURE__ */ jsxs2(
    DialogPrimitive.Content,
    {
      ref,
      className: cn(
        "fixed left-[50%] top-[50%] z-50 grid max-h-[90dvh] w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 overflow-y-auto border border-slate-800 bg-slate-900 p-6 shadow-2xl duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 sm:rounded-2xl",
        className
      ),
      ...props,
      children: [
        children,
        /* @__PURE__ */ jsxs2(DialogPrimitive.Close, { className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background cursor-pointer transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground", children: [
          /* @__PURE__ */ jsx7(X, { className: "h-4 w-4" }),
          /* @__PURE__ */ jsx7("span", { className: "sr-only", children: "Close" })
        ] })
      ]
    }
  )
] }));
DialogContent.displayName = DialogPrimitive.Content.displayName;
var DialogHeader = ({ className, ...props }) => /* @__PURE__ */ jsx7("div", { className: cn("flex flex-col space-y-1.5 text-center sm:text-left", className), ...props });
DialogHeader.displayName = "DialogHeader";
var DialogFooter = ({ className, ...props }) => /* @__PURE__ */ jsx7(
  "div",
  {
    className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className),
    ...props
  }
);
DialogFooter.displayName = "DialogFooter";
var DialogTitle = React6.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx7(
  DialogPrimitive.Title,
  {
    ref,
    className: cn("text-lg font-semibold leading-none tracking-tight", className),
    ...props
  }
));
DialogTitle.displayName = DialogPrimitive.Title.displayName;
var DialogDescription = React6.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx7(
  DialogPrimitive.Description,
  {
    ref,
    className: cn("text-sm text-muted-foreground", className),
    ...props
  }
));
DialogDescription.displayName = DialogPrimitive.Description.displayName;

// src/ui/input.tsx
import * as React7 from "react";
import { jsx as jsx8 } from "react/jsx-runtime";
var Input = React7.forwardRef(
  ({ className, type, ...props }, ref) => {
    return /* @__PURE__ */ jsx8(
      "input",
      {
        type,
        className: cn(
          "flex h-9 w-full rounded-xl border border-input bg-slate-800 px-3 py-1 text-base transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
          className
        ),
        ref,
        ...props
      }
    );
  }
);
Input.displayName = "Input";

// src/ui/label.tsx
import * as React8 from "react";
import * as LabelPrimitive from "@radix-ui/react-label";
import { cva as cva4 } from "class-variance-authority";
import { jsx as jsx9 } from "react/jsx-runtime";
var labelVariants = cva4(
  "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
);
var Label = React8.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx9(LabelPrimitive.Root, { ref, className: cn(labelVariants(), className), ...props }));
Label.displayName = LabelPrimitive.Root.displayName;

// src/ui/progress.tsx
import * as React9 from "react";
import * as ProgressPrimitive from "@radix-ui/react-progress";
import { jsx as jsx10 } from "react/jsx-runtime";
var Progress = React9.forwardRef(({ className, value, ...props }, ref) => /* @__PURE__ */ jsx10(
  ProgressPrimitive.Root,
  {
    ref,
    className: cn("relative h-2 w-full overflow-hidden rounded-full bg-primary/20", className),
    ...props,
    children: /* @__PURE__ */ jsx10(
      ProgressPrimitive.Indicator,
      {
        className: "h-full w-full flex-1 bg-primary transition-all",
        style: { transform: `translateX(-${100 - (value || 0)}%)` }
      }
    )
  }
));
Progress.displayName = ProgressPrimitive.Root.displayName;

// src/ui/select.tsx
import * as React10 from "react";
import * as SelectPrimitive from "@radix-ui/react-select";
import { Check as Check2, ChevronDown, ChevronUp } from "lucide-react";
import { jsx as jsx11, jsxs as jsxs3 } from "react/jsx-runtime";
var Select = SelectPrimitive.Root;
var SelectGroup = SelectPrimitive.Group;
var SelectValue = SelectPrimitive.Value;
var SelectTrigger = React10.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ jsxs3(
  SelectPrimitive.Trigger,
  {
    ref,
    className: cn(
      "flex h-9 w-full items-center justify-between whitespace-nowrap rounded-xl border border-input bg-slate-800 px-3 py-2 text-sm ring-offset-background cursor-pointer data-[placeholder]:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1",
      className
    ),
    ...props,
    children: [
      children,
      /* @__PURE__ */ jsx11(SelectPrimitive.Icon, { asChild: true, children: /* @__PURE__ */ jsx11(ChevronDown, { className: "h-4 w-4 opacity-50" }) })
    ]
  }
));
SelectTrigger.displayName = SelectPrimitive.Trigger.displayName;
var SelectScrollUpButton = React10.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx11(
  SelectPrimitive.ScrollUpButton,
  {
    ref,
    className: cn("flex cursor-default items-center justify-center py-1", className),
    ...props,
    children: /* @__PURE__ */ jsx11(ChevronUp, { className: "h-4 w-4" })
  }
));
SelectScrollUpButton.displayName = SelectPrimitive.ScrollUpButton.displayName;
var SelectScrollDownButton = React10.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx11(
  SelectPrimitive.ScrollDownButton,
  {
    ref,
    className: cn("flex cursor-default items-center justify-center py-1", className),
    ...props,
    children: /* @__PURE__ */ jsx11(ChevronDown, { className: "h-4 w-4" })
  }
));
SelectScrollDownButton.displayName = SelectPrimitive.ScrollDownButton.displayName;
var SelectContent = React10.forwardRef(({ className, children, position = "popper", ...props }, ref) => /* @__PURE__ */ jsx11(SelectPrimitive.Portal, { children: /* @__PURE__ */ jsxs3(
  SelectPrimitive.Content,
  {
    ref,
    className: cn(
      "relative z-50 max-h-(--radix-select-content-available-height) min-w-[8rem] overflow-y-auto overflow-x-hidden rounded-xl border border-slate-700 bg-slate-900 text-popover-foreground shadow-xl data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-select-content-transform-origin)",
      position === "popper" && "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1",
      className
    ),
    position,
    ...props,
    children: [
      /* @__PURE__ */ jsx11(SelectScrollUpButton, {}),
      /* @__PURE__ */ jsx11(
        SelectPrimitive.Viewport,
        {
          className: cn(
            "p-1",
            position === "popper" && "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]"
          ),
          children
        }
      ),
      /* @__PURE__ */ jsx11(SelectScrollDownButton, {})
    ]
  }
) }));
SelectContent.displayName = SelectPrimitive.Content.displayName;
var SelectLabel = React10.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx11(
  SelectPrimitive.Label,
  {
    ref,
    className: cn("px-2 py-1.5 text-sm font-semibold", className),
    ...props
  }
));
SelectLabel.displayName = SelectPrimitive.Label.displayName;
var SelectItem = React10.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ jsxs3(
  SelectPrimitive.Item,
  {
    ref,
    className: cn(
      "relative flex w-full cursor-default select-none items-center rounded-md py-1.5 pl-2 pr-8 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      className
    ),
    ...props,
    children: [
      /* @__PURE__ */ jsx11("span", { className: "absolute right-2 flex h-3.5 w-3.5 items-center justify-center", children: /* @__PURE__ */ jsx11(SelectPrimitive.ItemIndicator, { children: /* @__PURE__ */ jsx11(Check2, { className: "h-4 w-4" }) }) }),
      /* @__PURE__ */ jsx11(SelectPrimitive.ItemText, { children })
    ]
  }
));
SelectItem.displayName = SelectPrimitive.Item.displayName;
var SelectSeparator = React10.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx11(
  SelectPrimitive.Separator,
  {
    ref,
    className: cn("-mx-1 my-1 h-px bg-muted", className),
    ...props
  }
));
SelectSeparator.displayName = SelectPrimitive.Separator.displayName;

// src/ui/separator.tsx
import * as React11 from "react";
import * as SeparatorPrimitive from "@radix-ui/react-separator";
import { jsx as jsx12 } from "react/jsx-runtime";
var Separator2 = React11.forwardRef(({ className, orientation = "horizontal", decorative = true, ...props }, ref) => /* @__PURE__ */ jsx12(
  SeparatorPrimitive.Root,
  {
    ref,
    decorative,
    orientation,
    className: cn(
      "shrink-0 bg-border",
      orientation === "horizontal" ? "h-[1px] w-full" : "h-full w-[1px]",
      className
    ),
    ...props
  }
));
Separator2.displayName = SeparatorPrimitive.Root.displayName;

// src/ui/sheet.tsx
import * as React12 from "react";
import * as SheetPrimitive from "@radix-ui/react-dialog";
import { cva as cva5 } from "class-variance-authority";
import { X as X2 } from "lucide-react";
import { jsx as jsx13, jsxs as jsxs4 } from "react/jsx-runtime";
var Sheet = SheetPrimitive.Root;
var SheetTrigger = SheetPrimitive.Trigger;
var SheetClose = SheetPrimitive.Close;
var SheetPortal = SheetPrimitive.Portal;
var SheetOverlay = React12.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx13(
  SheetPrimitive.Overlay,
  {
    className: cn(
      "fixed inset-0 z-50 bg-black/70  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
      className
    ),
    ...props,
    ref
  }
));
SheetOverlay.displayName = SheetPrimitive.Overlay.displayName;
var sheetVariants = cva5(
  "fixed z-50 gap-4 bg-slate-900 p-6 shadow-2xl transition ease-in-out data-[state=closed]:duration-300 data-[state=open]:duration-500 data-[state=open]:animate-in data-[state=closed]:animate-out",
  {
    variants: {
      side: {
        top: "inset-x-0 top-0 border-b data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top",
        bottom: "inset-x-0 bottom-0 border-t data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom",
        left: "inset-y-0 left-0 h-full w-3/4 border-r data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left sm:max-w-sm",
        right: "inset-y-0 right-0 h-full w-3/4 border-l data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right sm:max-w-sm"
      }
    },
    defaultVariants: {
      side: "right"
    }
  }
);
var SheetContent = React12.forwardRef(({ side = "right", className, children, ...props }, ref) => /* @__PURE__ */ jsxs4(SheetPortal, { children: [
  /* @__PURE__ */ jsx13(SheetOverlay, {}),
  /* @__PURE__ */ jsxs4(SheetPrimitive.Content, { ref, className: cn(sheetVariants({ side }), className), ...props, children: [
    /* @__PURE__ */ jsxs4(SheetPrimitive.Close, { className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background cursor-pointer transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-secondary", children: [
      /* @__PURE__ */ jsx13(X2, { className: "h-4 w-4" }),
      /* @__PURE__ */ jsx13("span", { className: "sr-only", children: "Close" })
    ] }),
    children
  ] })
] }));
SheetContent.displayName = SheetPrimitive.Content.displayName;
var SheetHeader = ({ className, ...props }) => /* @__PURE__ */ jsx13("div", { className: cn("flex flex-col space-y-2 text-center sm:text-left", className), ...props });
SheetHeader.displayName = "SheetHeader";
var SheetFooter = ({ className, ...props }) => /* @__PURE__ */ jsx13(
  "div",
  {
    className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className),
    ...props
  }
);
SheetFooter.displayName = "SheetFooter";
var SheetTitle = React12.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx13(
  SheetPrimitive.Title,
  {
    ref,
    className: cn("text-lg font-semibold text-foreground", className),
    ...props
  }
));
SheetTitle.displayName = SheetPrimitive.Title.displayName;
var SheetDescription = React12.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx13(
  SheetPrimitive.Description,
  {
    ref,
    className: cn("text-sm text-muted-foreground", className),
    ...props
  }
));
SheetDescription.displayName = SheetPrimitive.Description.displayName;

// src/ui/skeleton.tsx
import { jsx as jsx14 } from "react/jsx-runtime";
function Skeleton({ className, ...props }) {
  return /* @__PURE__ */ jsx14("div", { className: cn("animate-pulse rounded-md bg-slate-800/70", className), ...props });
}

// src/ui/switch.tsx
import * as React13 from "react";
import * as SwitchPrimitives from "@radix-ui/react-switch";
import { jsx as jsx15 } from "react/jsx-runtime";
var Switch = React13.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx15(
  SwitchPrimitives.Root,
  {
    className: cn(
      "peer inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input",
      className
    ),
    ...props,
    ref,
    children: /* @__PURE__ */ jsx15(
      SwitchPrimitives.Thumb,
      {
        className: cn(
          "pointer-events-none block h-4 w-4 rounded-full bg-background shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-4 data-[state=unchecked]:translate-x-0"
        )
      }
    )
  }
));
Switch.displayName = SwitchPrimitives.Root.displayName;

// src/ui/table.tsx
import * as React14 from "react";
import { jsx as jsx16 } from "react/jsx-runtime";
var Table = React14.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ jsx16("div", { className: "relative w-full overflow-auto", children: /* @__PURE__ */ jsx16("table", { ref, className: cn("w-full caption-bottom text-sm", className), ...props }) })
);
Table.displayName = "Table";
var TableHeader = React14.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx16("thead", { ref, className: cn("[&_tr]:border-b", className), ...props }));
TableHeader.displayName = "TableHeader";
var TableBody = React14.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx16("tbody", { ref, className: cn("[&_tr:last-child]:border-0", className), ...props }));
TableBody.displayName = "TableBody";
var TableFooter = React14.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx16(
  "tfoot",
  {
    ref,
    className: cn("border-t bg-muted/50 font-medium [&>tr]:last:border-b-0", className),
    ...props
  }
));
TableFooter.displayName = "TableFooter";
var TableRow = React14.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ jsx16(
    "tr",
    {
      ref,
      className: cn(
        "border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted",
        className
      ),
      ...props
    }
  )
);
TableRow.displayName = "TableRow";
var TableHead = React14.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx16(
  "th",
  {
    ref,
    className: cn(
      "h-10 px-2 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",
      className
    ),
    ...props
  }
));
TableHead.displayName = "TableHead";
var TableCell = React14.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx16(
  "td",
  {
    ref,
    className: cn(
      "p-2 align-middle [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",
      className
    ),
    ...props
  }
));
TableCell.displayName = "TableCell";
var TableCaption = React14.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx16("caption", { ref, className: cn("mt-4 text-sm text-muted-foreground", className), ...props }));
TableCaption.displayName = "TableCaption";

// src/ui/tabs.tsx
import * as React15 from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import { jsx as jsx17 } from "react/jsx-runtime";
var Tabs = TabsPrimitive.Root;
var TabsList = React15.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx17(
  TabsPrimitive.List,
  {
    ref,
    className: cn(
      "inline-flex h-10 w-fit max-w-full items-center justify-start gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden rounded-full border border-slate-700 bg-slate-800/60 p-1 text-slate-400",
      className
    ),
    ...props
  }
));
TabsList.displayName = TabsPrimitive.List.displayName;
var TabsTrigger = React15.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx17(
  TabsPrimitive.Trigger,
  {
    ref,
    className: cn(
      "inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-medium ring-offset-background cursor-pointer transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed hover:text-slate-100 data-[state=active]:bg-white data-[state=active]:text-slate-950",
      className
    ),
    ...props
  }
));
TabsTrigger.displayName = TabsPrimitive.Trigger.displayName;
var TabsContent = React15.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx17(
  TabsPrimitive.Content,
  {
    ref,
    className: cn(
      "mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
      className
    ),
    ...props
  }
));
TabsContent.displayName = TabsPrimitive.Content.displayName;

// src/ui/textarea.tsx
import * as React16 from "react";
import { jsx as jsx18 } from "react/jsx-runtime";
var Textarea = React16.forwardRef(
  ({ className, ...props }, ref) => {
    return /* @__PURE__ */ jsx18(
      "textarea",
      {
        className: cn(
          "flex min-h-[60px] w-full rounded-xl border border-input bg-slate-800 px-3 py-2 text-base placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
          className
        ),
        ref,
        ...props
      }
    );
  }
);
Textarea.displayName = "Textarea";

// src/ui/tooltip.tsx
import * as React17 from "react";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";
import { jsx as jsx19 } from "react/jsx-runtime";
var TooltipProvider = TooltipPrimitive.Provider;
var Tooltip = TooltipPrimitive.Root;
var TooltipTrigger = TooltipPrimitive.Trigger;
var TooltipContent = React17.forwardRef(({ className, sideOffset = 4, ...props }, ref) => /* @__PURE__ */ jsx19(TooltipPrimitive.Portal, { children: /* @__PURE__ */ jsx19(
  TooltipPrimitive.Content,
  {
    ref,
    sideOffset,
    className: cn(
      "z-50 overflow-hidden rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-slate-100 animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-tooltip-content-transform-origin)",
      className
    ),
    ...props
  }
) }));
TooltipContent.displayName = TooltipPrimitive.Content.displayName;

// src/shell.tsx
import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState } from "react";
import { ChevronDown as ChevronDown2, LogOut } from "lucide-react";
import { Fragment, jsx as jsx20, jsxs as jsxs5 } from "react/jsx-runtime";
var PlainLink = ({ to, ...rest }) => /* @__PURE__ */ jsx20("a", { href: to, ...rest });
var LinkContext = createContext(PlainLink);
function useTooWide(frame, row) {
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
var isActivePath = (pathname, to) => to === "/" ? pathname === "/" : pathname === to || pathname.startsWith(to + "/");
function useIndicator(refs, activeKey, ...deps) {
  const [rect, setRect] = useState(null);
  const measure = (key) => {
    const el = key != null ? refs.current.get(key) : void 0;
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
  }, [activeKey, ...deps]);
  return { rect, measure };
}
function useClickOutside(open, onClose) {
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return;
    const onDoc = (e) => {
      if (ref.current && !ref.current.contains(e.target)) onClose();
    };
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);
  return ref;
}
function Brand({ name, accent, badge, label, logoUrl, to = "/" }) {
  const Link = useContext(LinkContext);
  return /* @__PURE__ */ jsxs5(Link, { to, className: "flex shrink-0 items-center gap-2.5", "aria-label": name + (accent ?? ""), children: [
    logoUrl ? /* @__PURE__ */ jsx20("img", { src: logoUrl, alt: "", className: "h-7 w-7 rounded-lg object-contain" }) : /* @__PURE__ */ jsx20("span", { className: "grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-violet-400 to-violet-700 font-display text-sm font-bold text-white", children: name[0]?.toUpperCase() }),
    /* @__PURE__ */ jsxs5("span", { className: cn("font-display text-lg font-bold tracking-tight", label && "hidden sm:inline"), children: [
      name,
      accent && /* @__PURE__ */ jsx20("span", { className: "text-violet-400", children: accent })
    ] }),
    label && /* @__PURE__ */ jsx20("span", { className: "flex items-center gap-2.5 font-display text-[15px] font-bold tracking-tight text-slate-400 sm:before:h-[18px] sm:before:w-px sm:before:bg-slate-700 sm:before:content-['']", children: label }),
    badge && /* @__PURE__ */ jsx20("span", { className: "hidden rounded-full border border-slate-700 px-2 py-0.5 text-[11px] font-medium uppercase tracking-wider text-slate-400 md:inline", children: badge })
  ] });
}
function ProfileMenu({ name, role, avatarUrl, badges, items, onLogout, signOutLabel = "Sign out" }) {
  const Link = useContext(LinkContext);
  const [open, setOpen] = useState(false);
  const ref = useClickOutside(open, () => setOpen(false));
  return /* @__PURE__ */ jsxs5("div", { ref, className: "relative shrink-0", children: [
    /* @__PURE__ */ jsxs5(
      "button",
      {
        type: "button",
        onClick: () => setOpen((o) => !o),
        "aria-haspopup": "menu",
        "aria-expanded": open,
        title: name,
        className: "flex min-w-0 items-center gap-2 rounded-full border border-slate-800 bg-slate-900/70 py-[7px] pl-[7px] pr-3.5 text-sm font-medium text-slate-300 transition-colors hover:border-slate-700 hover:text-slate-100",
        children: [
          avatarUrl ? /* @__PURE__ */ jsx20("img", { src: avatarUrl, alt: "", className: "h-7 w-7 shrink-0 rounded-full" }) : /* @__PURE__ */ jsx20("span", { className: "flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-violet-600/20 text-xs font-bold text-violet-300", children: name[0]?.toUpperCase() }),
          /* @__PURE__ */ jsx20("span", { className: "max-w-[7rem] truncate sm:max-w-[10rem]", children: name }),
          badges && /* @__PURE__ */ jsx20("span", { className: "hidden shrink-0 items-center gap-1.5 sm:flex", children: badges }),
          /* @__PURE__ */ jsx20(ChevronDown2, { size: 14, className: cn("shrink-0 text-slate-400 transition-transform", open && "rotate-180") })
        ]
      }
    ),
    open && /* @__PURE__ */ jsxs5("div", { role: "menu", className: "absolute right-0 top-full z-50 mt-2 w-52 rounded-xl border border-slate-800 bg-slate-900 p-1 shadow-xl", children: [
      /* @__PURE__ */ jsxs5("div", { className: "px-2 pb-2 pt-1.5", children: [
        /* @__PURE__ */ jsx20("p", { className: "truncate text-sm font-medium text-slate-100", children: name }),
        role && /* @__PURE__ */ jsx20("p", { className: "text-xs capitalize text-slate-500", children: role })
      ] }),
      items && items.length > 0 && /* @__PURE__ */ jsx20("div", { className: "border-t border-slate-800 py-1", onClick: () => setOpen(false), children: items.map((item) => {
        const line = "flex w-full items-center gap-2.5 rounded-lg px-2 py-1.5 text-left text-sm text-slate-300 transition-colors hover:bg-slate-800 hover:text-slate-100";
        const inner = /* @__PURE__ */ jsxs5(Fragment, { children: [
          item.icon && /* @__PURE__ */ jsx20(item.icon, { size: 15, className: "shrink-0" }),
          /* @__PURE__ */ jsx20("span", { children: item.label })
        ] });
        return item.to ? /* @__PURE__ */ jsx20(Link, { to: item.to, className: line, children: inner }, item.label) : /* @__PURE__ */ jsx20("button", { type: "button", role: "menuitem", onClick: item.onClick, className: line, children: inner }, item.label);
      }) }),
      onLogout && /* @__PURE__ */ jsxs5(
        "button",
        {
          type: "button",
          role: "menuitem",
          onClick: onLogout,
          className: "flex w-full items-center gap-2.5 rounded-lg border-t border-slate-800 px-2 pb-1.5 pt-2 text-sm text-slate-400 transition-colors hover:text-slate-200",
          children: [
            /* @__PURE__ */ jsx20(LogOut, { size: 15, className: "shrink-0" }),
            /* @__PURE__ */ jsx20("span", { children: signOutLabel })
          ]
        }
      )
    ] })
  ] });
}
var TONE_DOT = {
  success: "bg-[var(--color-success)]",
  warning: "bg-[var(--color-warning)]",
  danger: "bg-destructive",
  info: "bg-[var(--color-info)]",
  muted: "bg-slate-600",
  accent: "bg-violet-400"
};
function StatusDot({ tone = "muted", pulse = false, className }) {
  if (!pulse) return /* @__PURE__ */ jsx20("span", { className: cn("inline-block h-2 w-2 shrink-0 rounded-full", TONE_DOT[tone], className) });
  return /* @__PURE__ */ jsxs5("span", { className: cn("relative flex h-2 w-2 shrink-0", className), children: [
    /* @__PURE__ */ jsx20("span", { className: cn("absolute inline-flex h-full w-full animate-ping rounded-full opacity-60", TONE_DOT[tone]) }),
    /* @__PURE__ */ jsx20("span", { className: cn("relative inline-flex h-2 w-2 rounded-full", TONE_DOT[tone]) })
  ] });
}
function StatusPill({ tone = "muted", pulse, title, children, className }) {
  return /* @__PURE__ */ jsxs5("span", { title, className: cn("flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/70 px-3 py-1.5 text-xs text-slate-400", className), children: [
    /* @__PURE__ */ jsx20(StatusDot, { tone, pulse }),
    children
  ] });
}
function TopBar({ children }) {
  return /* @__PURE__ */ jsx20("header", { className: "px-4 pt-5 sm:px-6", children: /* @__PURE__ */ jsxs5("div", { className: "relative mx-auto max-w-7xl", children: [
    /* @__PURE__ */ jsx20("span", { "aria-hidden": true, className: "absolute -bottom-3 left-10 h-3.5 w-5 bg-sidebar-border [clip-path:polygon(0_0,100%_0,0_100%)]" }),
    /* @__PURE__ */ jsx20("nav", { className: "relative flex h-[60px] items-center gap-3 rounded-[20px] border border-sidebar-border bg-sidebar pl-4 pr-[7px] sm:pl-5", children }),
    /* @__PURE__ */ jsx20("span", { "aria-hidden": true, className: "absolute -bottom-2.5 left-[41px] h-3 w-[17px] bg-sidebar [clip-path:polygon(0_0,100%_0,0_100%)]" })
  ] }) });
}
function AreaNav({ areas, active, pathname, menuLabel = "Menu", countLabel = (n) => `${n} areas` }) {
  const Link = useContext(LinkContext);
  const refs = useRef(/* @__PURE__ */ new Map());
  const { rect: pill, measure } = useIndicator(refs, active?.area ?? null, areas.length);
  const [ghost, setGhost] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useClickOutside(menuOpen, () => setMenuOpen(false));
  const frameRef = useRef(null);
  const rowRef = useRef(null);
  const compact = useTooWide(frameRef, rowRef);
  useEffect(() => setMenuOpen(false), [pathname]);
  const ActiveIcon = active?.icon;
  return /* @__PURE__ */ jsxs5(Fragment, { children: [
    /* @__PURE__ */ jsxs5("div", { ref: menuRef, className: cn("relative", !compact && "sm:hidden"), children: [
      /* @__PURE__ */ jsxs5(
        "button",
        {
          type: "button",
          onClick: () => setMenuOpen((o) => !o),
          "aria-expanded": menuOpen,
          className: "flex w-full items-center justify-between rounded-full border border-slate-800 bg-slate-900/70 p-1",
          children: [
            /* @__PURE__ */ jsxs5("span", { className: "flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-950", children: [
              ActiveIcon && /* @__PURE__ */ jsx20(ActiveIcon, { size: 15 }),
              active?.area ?? menuLabel
            ] }),
            /* @__PURE__ */ jsxs5("span", { className: "flex items-center gap-1.5 px-4 text-sm text-slate-400", children: [
              countLabel(areas.length),
              /* @__PURE__ */ jsx20(ChevronDown2, { size: 15, className: cn("transition-transform", menuOpen && "rotate-180") })
            ] })
          ]
        }
      ),
      menuOpen && /* @__PURE__ */ jsx20("div", { className: "absolute inset-x-0 top-full z-30 mt-2 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 p-1 shadow-xl", children: areas.map((a) => {
        const Icon2 = a.icon;
        return /* @__PURE__ */ jsxs5(
          Link,
          {
            to: a.items[0].to,
            className: cn(
              "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors",
              a.area === active?.area ? "bg-white/10 text-slate-100" : "text-slate-400 hover:bg-white/5 hover:text-slate-100"
            ),
            children: [
              /* @__PURE__ */ jsx20(Icon2, { size: 16, className: a.accent ? "text-violet-400" : void 0 }),
              a.area,
              a.count ? /* @__PURE__ */ jsx20("span", { className: "ml-auto font-mono text-[11px] text-violet-300", children: a.count }) : null
            ]
          },
          a.area
        );
      }) })
    ] }),
    /* @__PURE__ */ jsx20("div", { ref: frameRef, className: cn("hidden sm:block", compact && "invisible h-0 overflow-hidden"), children: /* @__PURE__ */ jsxs5(
      "nav",
      {
        ref: rowRef,
        className: "relative flex w-max gap-1 rounded-full border border-slate-800 bg-slate-900/70 p-1",
        onMouseLeave: () => setGhost(null),
        children: [
          /* @__PURE__ */ jsx20(
            "div",
            {
              className: "pointer-events-none absolute inset-y-1 z-0 rounded-full bg-white/10 transition-all duration-200 ease-out",
              style: ghost && ghost.left !== pill?.left ? { left: ghost.left, width: ghost.width, opacity: 1 } : { left: ghost?.left ?? pill?.left ?? 0, width: ghost?.width ?? pill?.width ?? 0, opacity: 0 }
            }
          ),
          /* @__PURE__ */ jsx20(
            "div",
            {
              className: "pointer-events-none absolute inset-y-1 z-0 rounded-full bg-white transition-all duration-300 ease-out",
              style: pill ? { left: pill.left, width: pill.width } : { opacity: 0 }
            }
          ),
          areas.map((a) => {
            const Icon2 = a.icon;
            return (
              // the span is what gets measured, so any link component works
              /* @__PURE__ */ jsx20(
                "span",
                {
                  className: cn("relative z-10 flex flex-none", a.divider && "ml-2 before:absolute before:inset-y-1.5 before:-left-1.5 before:w-px before:bg-slate-700"),
                  ref: (el) => {
                    if (el) refs.current.set(a.area, el);
                    else refs.current.delete(a.area);
                  },
                  children: /* @__PURE__ */ jsxs5(
                    Link,
                    {
                      to: a.items[0].to,
                      onMouseEnter: () => setGhost(measure(a.area)),
                      className: cn(
                        "flex items-center justify-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300",
                        a.area === active?.area ? "text-slate-950" : "text-slate-400 hover:text-slate-100"
                      ),
                      children: [
                        /* @__PURE__ */ jsx20(Icon2, { size: 15, className: a.accent && a.area !== active?.area ? "text-violet-400" : void 0 }),
                        a.area,
                        a.count ? /* @__PURE__ */ jsx20("span", { className: cn("rounded-full px-1.5 py-0.5 font-mono text-[11px] leading-none", a.area === active?.area ? "bg-slate-950/10 text-slate-950" : "bg-violet-500/20 text-violet-300"), children: a.count }) : null
                      ]
                    }
                  )
                },
                a.area
              )
            );
          })
        ]
      }
    ) })
  ] });
}
function Choice({ value, options, onChange, label, disabled }) {
  const selected = options.findIndex((o) => o.value === value);
  return /* @__PURE__ */ jsxs5(
    Select,
    {
      disabled,
      value: selected < 0 ? "" : String(selected),
      onValueChange: (id) => {
        const option = options[Number(id)];
        if (!disabled && id && option) onChange(option.value);
      },
      children: [
        /* @__PURE__ */ jsx20(SelectTrigger, { "aria-label": label, className: "h-10 min-w-0 gap-2 text-left [&>span]:truncate [&>svg]:shrink-0", children: /* @__PURE__ */ jsx20(SelectValue, { placeholder: label ?? options[0]?.label }) }),
        /* @__PURE__ */ jsx20(SelectContent, { className: "max-w-[calc(100vw-2rem)]", children: options.map((o, i) => /* @__PURE__ */ jsx20(SelectItem, { value: String(i), className: "whitespace-normal [overflow-wrap:anywhere]", children: o.label }, o.value)) })
      ]
    }
  );
}
function PageMenu({ items, active, label }) {
  const Link = useContext(LinkContext);
  const [open, setOpen] = useState(false);
  const trigger = useRef(null);
  const ref = useClickOutside(open, () => setOpen(false));
  const current = items.find((item) => item.to === active);
  return /* @__PURE__ */ jsxs5(
    "div",
    {
      ref,
      className: "relative min-w-0",
      onKeyDown: (event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          trigger.current?.focus();
        }
      },
      onBlur: (event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      },
      children: [
        /* @__PURE__ */ jsxs5(
          "button",
          {
            ref: trigger,
            type: "button",
            "aria-expanded": open,
            "aria-label": label && current ? label + ", " + current.label : label,
            onClick: () => setOpen((v) => !v),
            className: "flex h-10 w-full items-center justify-between gap-2 rounded-xl border border-slate-700 bg-slate-800 px-3 text-left text-sm text-slate-100",
            children: [
              /* @__PURE__ */ jsx20("span", { className: "truncate", children: current?.label ?? label ?? items[0]?.label }),
              /* @__PURE__ */ jsx20(ChevronDown2, { size: 16, className: cn("shrink-0 text-slate-400 transition-transform", open && "rotate-180") })
            ]
          }
        ),
        open && /* @__PURE__ */ jsx20(
          "nav",
          {
            className: "absolute inset-x-0 top-full z-50 mt-1 max-h-[50vh] overflow-y-auto rounded-xl border border-slate-700 bg-slate-900 p-1 shadow-xl",
            onClick: (event) => {
              if (event.target.closest("a")) setOpen(false);
            },
            children: items.map((item) => /* @__PURE__ */ jsx20(Link, { to: item.to, className: cn(
              "block rounded-lg px-3 py-2.5 text-sm [overflow-wrap:anywhere] hover:bg-slate-800 focus:bg-slate-800",
              item.to === active ? "bg-violet-400/15 font-medium text-violet-200" : "text-slate-300"
            ), children: item.label }, item.to))
          }
        )
      ]
    }
  );
}
function ChoiceStrip({ options, value, variant, disabled, compact, render }) {
  const frame = useRef(null);
  const row = useRef(null);
  const refs = useRef(/* @__PURE__ */ new Map());
  const collapsed = useTooWide(frame, row);
  const { rect, measure } = useIndicator(refs, value, options.length);
  const [hover, setHover] = useState(null);
  const ghost = !collapsed && !disabled && hover !== null && hover !== value ? measure(hover) : null;
  const tabs = variant === "tabs";
  return /* @__PURE__ */ jsxs5("div", { className: cn("min-w-0 max-w-full", !tabs && "w-fit overflow-hidden"), children: [
    collapsed && compact,
    /* @__PURE__ */ jsx20(
      "div",
      {
        ref: frame,
        "aria-hidden": collapsed || void 0,
        className: cn("max-w-full overflow-hidden", collapsed ? "invisible h-0" : tabs && "border-b border-slate-800/70"),
        children: /* @__PURE__ */ jsxs5(
          "div",
          {
            ref: row,
            onMouseLeave: () => setHover(null),
            className: cn("relative flex w-max gap-1", !tabs && "rounded-full border border-slate-700 bg-slate-800/60 p-1"),
            children: [
              /* @__PURE__ */ jsx20(
                "div",
                {
                  className: cn(
                    "pointer-events-none absolute z-0 transition-all duration-200 ease-out",
                    tabs ? "inset-y-0 my-0.5 rounded-lg bg-slate-800/70" : "inset-y-1 rounded-full bg-white/10"
                  ),
                  style: { left: ghost?.left ?? rect?.left, width: ghost?.width ?? rect?.width, opacity: ghost ? 1 : 0 }
                }
              ),
              /* @__PURE__ */ jsx20(
                "div",
                {
                  className: cn(
                    "pointer-events-none absolute z-0 transition-all duration-300 ease-out",
                    tabs ? "bottom-0 h-0.5 rounded-full bg-violet-400" : "inset-y-1 rounded-full bg-white"
                  ),
                  style: rect ?? { opacity: 0 }
                }
              ),
              options.map((o) => /* @__PURE__ */ jsx20(
                "span",
                {
                  className: "relative z-10 flex flex-none",
                  ref: (el) => {
                    if (el) refs.current.set(o.value, el);
                    else refs.current.delete(o.value);
                  },
                  children: render(o, {
                    className: cn(
                      "whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-offset-[-2px]",
                      tabs ? "px-3 pb-2.5 pt-1.5" : "rounded-full px-3.5 py-1.5 duration-300",
                      value === o.value ? tabs ? "text-slate-100" : "text-slate-950" : "text-slate-400 hover:text-slate-200 disabled:opacity-50"
                    ),
                    onMouseEnter: () => setHover(o.value)
                  })
                },
                o.value
              ))
            ]
          }
        )
      }
    )
  ] });
}
function Segmented({ options, value, onChange, disabled, label, variant = "pills" }) {
  return /* @__PURE__ */ jsx20(
    ChoiceStrip,
    {
      options,
      value,
      variant,
      disabled,
      compact: /* @__PURE__ */ jsx20(Choice, { options, value, label, disabled, onChange }),
      render: (o, props) => /* @__PURE__ */ jsx20(
        "button",
        {
          ...props,
          type: "button",
          "aria-pressed": o.value === value,
          disabled,
          onClick: () => onChange(o.value),
          children: o.label
        }
      )
    }
  );
}
function PageTabs({ items, pathname, label }) {
  const Link = useContext(LinkContext);
  const active = items.filter((i) => isActivePath(pathname, i.to)).sort((a, b) => b.to.length - a.to.length)[0]?.to ?? null;
  return /* @__PURE__ */ jsx20("div", { className: "mt-4", children: /* @__PURE__ */ jsx20(
    ChoiceStrip,
    {
      options: items.map((i) => ({ value: i.to, label: i.label })),
      value: active,
      variant: "tabs",
      compact: /* @__PURE__ */ jsx20(PageMenu, { items, active, label }, pathname),
      render: (item, props) => /* @__PURE__ */ jsx20(Link, { to: item.value, ...props, children: item.label })
    }
  ) });
}
function AppShell({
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
  children
}) {
  const activeArea = areas.find((a) => a.items.some((item) => isActivePath(pathname, item.to)));
  return /* @__PURE__ */ jsx20(LinkContext.Provider, { value: link ?? PlainLink, children: /* @__PURE__ */ jsxs5("div", { className: "min-h-screen text-foreground", children: [
    notice,
    /* @__PURE__ */ jsxs5(TopBar, { children: [
      brand,
      /* @__PURE__ */ jsx20("div", { className: "ml-auto flex min-w-0 items-center gap-2", children: barRight })
    ] }),
    /* @__PURE__ */ jsx20("main", { className: "px-4 pb-12 pt-8 sm:px-6", children: /* @__PURE__ */ jsxs5("div", { className: "mx-auto w-full max-w-7xl", children: [
      /* @__PURE__ */ jsx20(AreaNav, { areas, active: activeArea, pathname, menuLabel, countLabel }),
      activeArea && activeArea.items.length > 1 && /* @__PURE__ */ jsx20(PageTabs, { items: activeArea.items, pathname, label: activeArea.area }),
      (title || titleRight) && /* @__PURE__ */ jsxs5("div", { className: "mt-8 flex flex-wrap items-end justify-between gap-x-4 gap-y-2", children: [
        /* @__PURE__ */ jsx20("h1", { className: "font-display text-2xl font-bold tracking-tight", children: title }),
        titleRight
      ] }),
      /* @__PURE__ */ jsx20("div", { className: "animate-tab-in pt-6", children }, pathname)
    ] }) })
  ] }) });
}

// src/list-table.tsx
import { Fragment as Fragment2, useEffect as useEffect2, useLayoutEffect as useLayoutEffect2, useMemo, useRef as useRef2, useState as useState2 } from "react";
import { ArrowDown, ArrowUp, Download, Search } from "lucide-react";
import { jsx as jsx21, jsxs as jsxs6 } from "react/jsx-runtime";
var TABLE_WRAP = "overflow-x-auto rounded-md border border-border/60";
var TABLE_HEAD = "bg-muted/40 text-left text-xs uppercase text-muted-foreground";
var TH = "px-3 py-2 font-medium";
var TD = "px-3 py-2";
var PAGE_SIZES = [25, 50, 100];
var LIST_TABLE_EN = {
  empty: "Nothing here.",
  noMatch: "Nothing matches the search.",
  search: "Search",
  exportCsv: "Export CSV",
  prev: "Prev",
  next: "Next",
  perPage: (n) => `${n} per page`,
  range: (first, last, total) => `${first}-${last} of ${total}`,
  rowsPerPage: "Rows per page",
  sortBy: "Sort by"
};
var LIST_TABLE_DE = {
  empty: "Nichts vorhanden.",
  noMatch: "Die Suche findet nichts.",
  search: "Suchen",
  exportCsv: "CSV exportieren",
  prev: "Zur\xFCck",
  next: "Weiter",
  perPage: (n) => `${n} pro Seite`,
  range: (first, last, total) => `${first} bis ${last} von ${total}`,
  rowsPerPage: "Zeilen pro Seite",
  sortBy: "Sortieren nach"
};
function plain(c, r) {
  const v = c.text ? c.text(r) : c.sort ? c.sort(r) : null;
  return v == null ? "" : String(v);
}
function compare(a, b, descending) {
  const empty = (v) => v == null || v === "";
  if (empty(a) && empty(b)) return 0;
  if (empty(a)) return 1;
  if (empty(b)) return -1;
  if (descending) [a, b] = [b, a];
  if (typeof a === "number" && typeof b === "number") return a - b;
  return String(a).localeCompare(String(b), void 0, { numeric: true, sensitivity: "base" });
}
function csvCell(s) {
  return /[",\n;]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}
function downloadCsv(name, head, lines) {
  const body = [head, ...lines].map((l) => l.map(csvCell).join(",")).join("\n");
  const url = URL.createObjectURL(new Blob([body], { type: "text/csv;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = `${name}-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.csv`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1e3);
}
function ListTable({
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
  cards
}) {
  const [ownQuery, setOwnQuery] = useState2("");
  const [draft, setDraft] = useState2(query ?? "");
  const [sort, setSort] = useState2(defaultSort ?? null);
  const [page, setPage] = useState2(1);
  const [pageSize, setPageSize] = useState2(initialPageSize);
  const controlled = !!onQuery;
  const wrapRef = useRef2(null);
  const [needed, setNeeded] = useState2(0);
  const [space, setSpace] = useState2(0);
  const stacked = space > 0 && (needed > space + 1 || space < (cards?.below ?? 0));
  const grid = cards?.columns === 2;
  useLayoutEffect2(() => {
    const el = wrapRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const measure = () => {
      setSpace(el.clientWidth);
      const table2 = el.querySelector(":scope > table");
      if (table2 instanceof HTMLElement && el.clientWidth) {
        setNeeded(table2.offsetWidth > el.clientWidth + 1 ? table2.offsetWidth : 0);
      }
    };
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    const table = el.querySelector(":scope > table");
    if (table) ro.observe(table);
    measure();
    return () => ro.disconnect();
  }, [stacked]);
  useEffect2(() => {
    if (controlled) setDraft(query ?? "");
  }, [controlled, query]);
  useEffect2(() => {
    if (!controlled || draft === (query ?? "")) return;
    const t = setTimeout(() => onQuery(draft.trim()), 350);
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
    return [...filtered].sort((a, b) => compare(col.sort(a), col.sort(b), sort?.dir === "desc"));
  }, [filtered, sort, columns, server]);
  useEffect2(() => setPage(1), [q, pageSize]);
  const pages = server ? server.pages : Math.max(1, Math.ceil(sorted.length / pageSize));
  const current = server ? server.page : Math.min(page, pages);
  const shown = server ? sorted : sorted.slice((current - 1) * pageSize, current * pageSize);
  const total = server ? server.total : sorted.length;
  const goto = (p) => server ? server.onPage(p) : setPage(p);
  const clickSort = (c) => {
    if (!c.sort || server) return;
    setSort((s) => s?.key === c.key ? { key: c.key, dir: s.dir === "asc" ? "desc" : "asc" } : { key: c.key, dir: "desc" });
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
  return /* @__PURE__ */ jsxs6("div", { className: "min-w-0 max-w-full space-y-3", children: [
    showToolbar && /* @__PURE__ */ jsxs6("div", { className: "flex flex-wrap items-center gap-2", children: [
      toolbar,
      search && /* @__PURE__ */ jsxs6("div", { className: "relative min-w-0 flex-1 basis-[200px]", children: [
        /* @__PURE__ */ jsx21(Search, { className: "pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" }),
        /* @__PURE__ */ jsx21(
          Input,
          {
            value: controlled ? draft : ownQuery,
            onChange: (e) => controlled ? setDraft(e.target.value) : setOwnQuery(e.target.value),
            placeholder: searchPlaceholder,
            className: "h-9 pl-8"
          }
        )
      ] }),
      exportHref ? /* @__PURE__ */ jsx21("a", { href: exportHref, target: "_blank", rel: "noreferrer", children: /* @__PURE__ */ jsxs6(Button, { size: "sm", variant: "outline", type: "button", children: [
        /* @__PURE__ */ jsx21(Download, { className: "mr-1.5 h-3.5 w-3.5" }),
        " ",
        labels.exportCsv
      ] }) }) : exportName ? /* @__PURE__ */ jsxs6(Button, { size: "sm", variant: "outline", type: "button", onClick: doExport, disabled: !sorted.length, children: [
        /* @__PURE__ */ jsx21(Download, { className: "mr-1.5 h-3.5 w-3.5" }),
        " ",
        labels.exportCsv
      ] }) : null
    ] }),
    /* @__PURE__ */ jsx21("div", { ref: wrapRef, className: TABLE_WRAP, children: stacked ? /* @__PURE__ */ jsxs6("div", { className: "text-sm", children: [
      !server && shown.length > 1 && columns.some((c) => c.sort) && /* @__PURE__ */ jsxs6("div", { className: "flex items-center gap-2 border-b border-border/40 px-3 py-2 text-xs text-muted-foreground", children: [
        /* @__PURE__ */ jsx21("span", { className: "shrink-0", children: labels.sortBy ?? "Sort by" }),
        /* @__PURE__ */ jsx21(
          Choice,
          {
            label: labels.sortBy ?? "Sort by",
            value: sort?.key ?? "",
            options: columns.filter((c) => c.sort).map((c) => ({ value: c.key, label: c.head || c.key })),
            onChange: (key) => setSort({ key, dir: sort?.dir ?? "desc" })
          }
        ),
        sort && /* @__PURE__ */ jsx21("button", { type: "button", className: "grid size-10 shrink-0 place-items-center rounded-xl border border-input bg-slate-800 text-foreground", onClick: () => setSort({ key: sort.key, dir: sort.dir === "asc" ? "desc" : "asc" }), "aria-label": sort.dir, children: sort.dir === "asc" ? /* @__PURE__ */ jsx21(ArrowUp, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ jsx21(ArrowDown, { className: "h-3.5 w-3.5" }) })
      ] }),
      loading ? /* @__PURE__ */ jsx21("div", { className: "px-3 py-3", children: /* @__PURE__ */ jsx21(Skeleton, { className: "h-16 w-full" }) }) : shown.length === 0 ? /* @__PURE__ */ jsx21("div", { className: "py-8 text-center text-sm text-muted-foreground", children: q || controlled && query ? labels.noMatch : emptyText }) : shown.map((r, i) => {
        const extra = expanded?.(r);
        const [lead, ...rest] = columns;
        return /* @__PURE__ */ jsxs6(Fragment2, { children: [
          /* @__PURE__ */ jsxs6(
            "div",
            {
              className: `border-t border-border/40 px-3 py-2.5 first:border-t-0 ${onRowClick ? "cursor-pointer hover:bg-muted/30" : ""} ${rowClassName?.(r) ?? ""}`,
              onClick: onRowClick ? () => onRowClick(r) : void 0,
              children: [
                lead && /* @__PURE__ */ jsx21("div", { className: `font-medium ${lead.className ?? ""}`, children: lead.cell(r) }),
                /* @__PURE__ */ jsx21("dl", { className: grid ? "mt-3 grid grid-cols-2 gap-x-3 gap-y-2" : "mt-1.5 space-y-1", children: rest.filter((c) => c.head && !(c.optional && plain(c, r) === "")).map((c) => /* @__PURE__ */ jsxs6("div", { className: grid ? "min-w-0 [overflow-wrap:anywhere]" : "flex items-baseline justify-between gap-4", children: [
                  /* @__PURE__ */ jsx21("dt", { className: "shrink-0 text-xs text-muted-foreground", children: c.head }),
                  /* @__PURE__ */ jsx21("dd", { className: `min-w-0 break-words ${grid ? "" : "text-right"} ${c.className ?? ""}`, children: c.cell(r) })
                ] }, c.key)) }),
                rest.filter((c) => !c.head).map((c) => {
                  const cell = c.cell(r);
                  return cell ? /* @__PURE__ */ jsx21("div", { className: "mt-2.5 flex flex-wrap gap-1.5", onClick: (e) => e.stopPropagation(), children: cell }, c.key) : null;
                })
              ]
            }
          ),
          extra && /* @__PURE__ */ jsx21("div", { className: "bg-muted/20 px-4 py-3 text-xs", children: extra })
        ] }, rowKey(r, i));
      })
    ] }) : /* @__PURE__ */ jsxs6("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsx21("thead", { className: TABLE_HEAD, children: /* @__PURE__ */ jsx21("tr", { children: columns.map((c) => {
        const active = sort?.key === c.key && !server;
        const sortable = !!c.sort && !server;
        return /* @__PURE__ */ jsx21(
          "th",
          {
            "aria-sort": active ? sort.dir === "asc" ? "ascending" : "descending" : void 0,
            className: `${TH} ${c.align === "right" ? "text-right" : ""}`,
            children: sortable ? /* @__PURE__ */ jsxs6("button", { type: "button", className: "inline-flex items-center gap-1 text-left uppercase hover:text-foreground", onClick: () => clickSort(c), children: [
              c.head,
              active && (sort.dir === "asc" ? /* @__PURE__ */ jsx21(ArrowUp, { className: "size-3 shrink-0" }) : /* @__PURE__ */ jsx21(ArrowDown, { className: "size-3 shrink-0" }))
            ] }) : c.head
          },
          c.key
        );
      }) }) }),
      /* @__PURE__ */ jsx21("tbody", { children: loading ? /* @__PURE__ */ jsx21("tr", { children: /* @__PURE__ */ jsx21("td", { colSpan: columns.length, className: "px-3 py-3", children: /* @__PURE__ */ jsx21(Skeleton, { className: "h-16 w-full" }) }) }) : shown.length === 0 ? /* @__PURE__ */ jsx21("tr", { children: /* @__PURE__ */ jsx21("td", { colSpan: columns.length, className: "py-8 text-center text-sm text-muted-foreground", children: q || controlled && query ? labels.noMatch : emptyText }) }) : shown.map((r, i) => {
        const extra = expanded?.(r);
        return /* @__PURE__ */ jsxs6(Fragment2, { children: [
          /* @__PURE__ */ jsx21(
            "tr",
            {
              className: `border-t border-border/40 ${onRowClick ? "cursor-pointer hover:bg-muted/30" : ""} ${rowClassName?.(r) ?? ""}`,
              onClick: onRowClick ? () => onRowClick(r) : void 0,
              children: columns.map((c) => /* @__PURE__ */ jsx21("td", { className: `${TD} ${c.align === "right" ? "text-right tabular-nums" : ""} ${c.className ?? ""}`, children: c.cell(r) }, c.key))
            }
          ),
          extra && /* @__PURE__ */ jsx21("tr", { className: "bg-muted/20", children: /* @__PURE__ */ jsx21("td", { colSpan: columns.length, className: "px-4 py-3 text-xs", children: extra }) })
        ] }, rowKey(r, i));
      }) })
    ] }) }),
    showFooter && /* @__PURE__ */ jsxs6("div", { className: "flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground", children: [
      /* @__PURE__ */ jsx21("span", { className: "tabular-nums", children: labels.range(first, last, total) }),
      /* @__PURE__ */ jsxs6("div", { className: "flex min-w-0 flex-wrap items-center gap-2", children: [
        (!server || server.onPageSize) && /* @__PURE__ */ jsx21(
          "select",
          {
            value: size,
            onChange: (e) => server ? server.onPageSize(Number(e.target.value)) : setPageSize(Number(e.target.value)),
            className: "h-8 rounded-md border border-border/60 bg-background px-2 text-xs",
            "aria-label": labels.rowsPerPage,
            children: PAGE_SIZES.map((n) => /* @__PURE__ */ jsx21("option", { value: n, children: labels.perPage(n) }, n))
          }
        ),
        /* @__PURE__ */ jsx21(Button, { size: "sm", variant: "outline", disabled: current <= 1, onClick: () => goto(current - 1), children: labels.prev }),
        /* @__PURE__ */ jsxs6("span", { className: "tabular-nums", children: [
          current,
          " / ",
          pages
        ] }),
        /* @__PURE__ */ jsx21(Button, { size: "sm", variant: "outline", disabled: current >= pages, onClick: () => goto(current + 1), children: labels.next })
      ] })
    ] })
  ] });
}

// src/card-layout.tsx
import { Children, isValidElement, useLayoutEffect as useLayoutEffect3, useRef as useRef3, useState as useState3 } from "react";
import { Fragment as Fragment3, jsx as jsx22 } from "react/jsx-runtime";
function Masonry({ children, className = "gap-6 xl:grid-cols-2" }) {
  const items = Children.toArray(children).filter(Boolean);
  const wide = items.map((child) => isValidElement(child) && child.type === Wide);
  const wideKey = wide.map((w) => w ? 1 : 0).join("");
  const ref = useRef3(null);
  const slots = useRef3([]);
  const deal = useRef3(null);
  const [layout, setLayout] = useState3(null);
  useLayoutEffect3(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const style = getComputedStyle(el);
      const columnCount = style.gridTemplateColumns.split(" ").filter(Boolean).length;
      const gap = parseFloat(style.columnGap) || 0;
      const nodes = slots.current.slice(0, items.length);
      if (columnCount < 2 || nodes.some((n) => !n)) {
        deal.current = null;
        setLayout(null);
        return;
      }
      const stretched = nodes.map((n) => n.style.minHeight);
      for (const n of nodes) n.style.minHeight = "";
      const heights = nodes.map((n) => n.offsetHeight);
      nodes.forEach((n, i) => {
        n.style.minHeight = stretched[i];
      });
      const width = (el.clientWidth - gap * (columnCount - 1)) / columnCount;
      const key = `${columnCount}:${wideKey}`;
      const busy = el.contains(document.activeElement);
      if (!deal.current || deal.current.key !== key || !busy) {
        deal.current = { key, cols: dealRuns(heights, wide, columnCount) };
      }
      const next = place(heights, wide, deal.current.cols, columnCount, gap);
      setLayout((prev) => {
        const candidate = { ...next, width, full: el.clientWidth, gap };
        return prev && sameLayout(prev, candidate) ? prev : candidate;
      });
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    const ro = new ResizeObserver(schedule);
    ro.observe(el);
    for (const n of slots.current) if (n) ro.observe(n);
    measure();
    return () => {
      ro.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [items.length, wideKey]);
  const positioned = layout !== null && layout.cols.length === items.length;
  return /* @__PURE__ */ jsx22(
    "div",
    {
      ref,
      className: `grid items-start ${className}`,
      style: positioned ? { position: "relative", height: layout.height } : void 0,
      children: items.map((child, i) => {
        const isWide = wide[i];
        const fill = positioned ? layout.fill[i] : 0;
        return /* @__PURE__ */ jsx22(
          "div",
          {
            ref: (n) => {
              slots.current[i] = n;
            },
            className: `min-w-0 ${isWide ? "col-span-full" : ""} ${positioned ? "flex flex-col *:grow" : ""}`,
            style: positioned ? {
              position: "absolute",
              top: layout.tops[i],
              left: isWide ? 0 : layout.cols[i] * (layout.width + layout.gap),
              width: isWide ? layout.full : layout.width,
              minHeight: fill > 0 ? fill : void 0
            } : void 0,
            children: child
          },
          child.key ?? i
        );
      })
    }
  );
}
var SPAN_TWO = {
  "": "col-span-2",
  sm: "sm:col-span-2",
  md: "md:col-span-2",
  lg: "lg:col-span-2",
  xl: "xl:col-span-2",
  "2xl": "2xl:col-span-2"
};
function CardRows({ children, className = "gap-6 xl:grid-cols-2" }) {
  const items = Children.toArray(children).filter(Boolean);
  const wide = items.map((child) => isValidElement(child) && child.type === Wide);
  const twoAt = /(?:^|\s)(?:(\w+):)?grid-cols-2(?:\s|$)/.exec(className);
  const spanTwo = twoAt ? SPAN_TWO[twoAt[1] ?? ""] ?? "" : "";
  const alone = /* @__PURE__ */ new Set();
  for (const run of runsOf(wide)) if (run.length % 2 === 1) alone.add(run.at(-1));
  return /* @__PURE__ */ jsx22("div", { className: `grid items-stretch ${className}`, children: items.map((child, i) => /* @__PURE__ */ jsx22(
    "div",
    {
      className: `${wide[i] ? "col-span-full" : alone.has(i) ? spanTwo : ""} flex min-w-0 flex-col *:grow`,
      children: child
    },
    child.key ?? i
  )) });
}
function Wide({ children }) {
  return /* @__PURE__ */ jsx22(Fragment3, { children });
}
function runsOf(wide) {
  const runs = [[]];
  wide.forEach((w, i) => {
    if (w) runs.push([]);
    else runs.at(-1).push(i);
  });
  return runs.filter((r) => r.length > 0);
}
function dealRuns(heights, wide, columnCount) {
  const cols = wide.map(() => -1);
  for (const run of runsOf(wide)) {
    const dealt = dealColumns(run.map((i) => heights[i]), columnCount);
    run.forEach((i, j) => {
      cols[i] = dealt[j];
    });
  }
  return cols;
}
function place(heights, wide, cols, columnCount, gap) {
  const tops = heights.map(() => 0);
  const fill = heights.map(() => 0);
  let y = 0;
  let i = 0;
  while (i < heights.length) {
    if (wide[i]) {
      tops[i] = y;
      y += heights[i] + gap;
      i += 1;
      continue;
    }
    const bottoms = new Array(columnCount).fill(y);
    const last = new Array(columnCount).fill(-1);
    for (; i < heights.length && !wide[i]; i += 1) {
      tops[i] = bottoms[cols[i]];
      bottoms[cols[i]] += heights[i] + gap;
      last[cols[i]] = i;
    }
    const end = Math.max(...bottoms);
    for (const j of last) if (j >= 0 && tops[j] + heights[j] + gap < end) fill[j] = end - gap - tops[j];
    y = end;
  }
  return { tops, cols, fill, height: Math.max(0, y - gap) };
}
function dealColumns(heights, columnCount) {
  const n = heights.length;
  if (columnCount === 2 && n <= 12) {
    let best = [];
    let bestMax = Infinity;
    for (let mask = 0; mask < 1 << n; mask += 1) {
      let a = 0;
      let b = 0;
      for (let i = 0; i < n; i += 1) {
        if (mask & 1 << i) b += heights[i];
        else a += heights[i];
      }
      const max = Math.max(a, b);
      if (max < bestMax && !(mask & 1)) {
        bestMax = max;
        best = Array.from({ length: n }, (_, i) => mask & 1 << i ? 1 : 0);
      }
    }
    return best;
  }
  const bottoms = new Array(columnCount).fill(0);
  return heights.map((h) => {
    const col = bottoms.indexOf(Math.min(...bottoms));
    bottoms[col] += h;
    return col;
  });
}
function sameLayout(a, b) {
  return a.width === b.width && a.full === b.full && a.gap === b.gap && a.height === b.height && a.tops.length === b.tops.length && a.tops.every((t, i) => t === b.tops[i] && a.cols[i] === b.cols[i] && a.fill[i] === b.fill[i]);
}

// src/bits.tsx
import { useState as useState4 } from "react";
import { jsx as jsx23, jsxs as jsxs7 } from "react/jsx-runtime";
function CopyButton({ value, label = "Copy", copiedLabel = "Copied" }) {
  const [copied, setCopied] = useState4(false);
  return /* @__PURE__ */ jsx23(
    Button,
    {
      type: "button",
      variant: "ghost",
      size: "sm",
      className: "h-7 px-2 text-xs",
      onClick: (e) => {
        e.stopPropagation();
        navigator.clipboard.writeText(value);
        setCopied(true);
        setTimeout(() => setCopied(false), 1200);
      },
      children: copied ? copiedLabel : label
    }
  );
}
var TONE_TEXT = {
  success: "text-[var(--color-success)]",
  warning: "text-[var(--color-warning)]",
  danger: "text-red-300",
  info: "text-[var(--color-info)]",
  muted: "text-slate-100",
  accent: "text-violet-300"
};
function StatTile({ label, value, note, tone = "muted", className }) {
  return /* @__PURE__ */ jsxs7("div", { className: cn("rounded-2xl border border-slate-800 bg-slate-900/70 px-4 py-3.5", className), children: [
    /* @__PURE__ */ jsx23("div", { className: "text-xs font-medium text-muted-foreground", children: label }),
    /* @__PURE__ */ jsx23("div", { className: cn("mt-1 font-display text-xl font-bold tracking-tight", TONE_TEXT[tone]), children: value }),
    note && /* @__PURE__ */ jsx23("div", { className: "mt-0.5 text-xs text-muted-foreground", children: note })
  ] });
}
function ToneText({ tone = "muted", children, className }) {
  return /* @__PURE__ */ jsx23("span", { className: cn("font-medium", tone === "muted" ? "text-slate-400" : TONE_TEXT[tone], className), children });
}
export {
  Alert,
  AlertDescription,
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogOverlay,
  AlertDialogPortal,
  AlertDialogTitle,
  AlertDialogTrigger,
  AlertTitle,
  AppShell,
  AreaNav,
  Badge,
  Brand,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardRows,
  CardTitle,
  Checkbox,
  Choice,
  CopyButton,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
  Input,
  LIST_TABLE_DE,
  LIST_TABLE_EN,
  Label,
  ListTable,
  Masonry,
  PageTabs,
  ProfileMenu,
  Progress,
  Segmented,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
  Separator2 as Separator,
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetOverlay,
  SheetPortal,
  SheetTitle,
  SheetTrigger,
  Skeleton,
  StatTile,
  StatusDot,
  StatusPill,
  Switch,
  TABLE_HEAD,
  TABLE_WRAP,
  TD,
  TH,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
  ToneText,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
  TopBar,
  Wide,
  badgeVariants,
  buttonVariants,
  cn,
  downloadCsv,
  isActivePath,
  useClickOutside
};
