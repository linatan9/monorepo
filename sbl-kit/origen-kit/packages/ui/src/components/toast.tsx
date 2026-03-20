import * as React from "react";
import * as ToastPrimitive from "@radix-ui/react-toast";
import { cva, type VariantProps } from "class-variance-authority";
import { X } from "lucide-react";
import { cn } from "../lib/cn";

const ToastProvider = ToastPrimitive.Provider;

export interface ToastViewportProps extends React.ComponentPropsWithoutRef<
  typeof ToastPrimitive.Viewport
> {}
const ToastViewport = React.forwardRef<
  React.ElementRef<typeof ToastPrimitive.Viewport>,
  ToastViewportProps
>(({ className, ...props }, ref) => (
  <ToastPrimitive.Viewport
    ref={ref}
    className={cn(
      "fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 outline-none sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]",
      className,
    )}
    {...props}
  />
));
ToastViewport.displayName = ToastPrimitive.Viewport.displayName;

const toastVariants = cva(
  "group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full",
  {
    variants: {
      variant: {
        default: "border bg-background text-foreground",
        destructive:
          "destructive group border-destructive bg-destructive text-destructive-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export type ToastProps = React.ComponentPropsWithoutRef<
  typeof ToastPrimitive.Root
> &
  VariantProps<typeof toastVariants>;

const Toast = React.forwardRef<
  React.ElementRef<typeof ToastPrimitive.Root>,
  ToastProps
>(({ className, variant, type = "foreground", ...props }, ref) => (
  <ToastPrimitive.Root
    ref={ref}
    type={type}
    className={cn(toastVariants({ variant }), className)}
    {...props}
  />
));
Toast.displayName = "Toast";

export interface ToastActionProps extends Omit<
  React.ComponentPropsWithoutRef<typeof ToastPrimitive.Action>,
  "altText"
> {
  altText?: string;
}
export type ToastActionElement = React.ReactElement<ToastActionProps>;
const ToastAction = React.forwardRef<
  React.ElementRef<typeof ToastPrimitive.Action>,
  ToastActionProps
>(({ className, altText, children, ...props }, ref) => {
  const resolvedAltText =
    altText ?? (typeof children === "string" ? children : "Action");

  return (
    <ToastPrimitive.Action
      ref={ref}
      altText={resolvedAltText}
      className={cn(
        "ring-offset-background hover:bg-secondary focus:ring-ring group-[.destructive]:border-muted/40 group-[.destructive]:hover:border-destructive/30 group-[.destructive]:hover:bg-destructive group-[.destructive]:hover:text-destructive-foreground group-[.destructive]:focus:ring-destructive inline-flex h-8 shrink-0 items-center justify-center rounded-md border bg-transparent px-3 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
        className,
      )}
      {...props}
    >
      {children}
    </ToastPrimitive.Action>
  );
});
ToastAction.displayName = ToastPrimitive.Action.displayName;

export interface ToastCloseProps extends React.ComponentPropsWithoutRef<
  typeof ToastPrimitive.Close
> {
  srLabel?: string;
}
const ToastClose = React.forwardRef<
  React.ElementRef<typeof ToastPrimitive.Close>,
  ToastCloseProps
>(
  (
    { className, children, srLabel = "Dismiss notification", ...props },
    ref,
  ) => (
    <ToastPrimitive.Close
      ref={ref}
      className={cn(
        "text-foreground/50 hover:text-foreground focus:ring-ring group-[.destructive]:text-destructive-foreground/70 group-[.destructive]:hover:text-destructive-foreground group-[.destructive]:focus:ring-destructive absolute right-2 top-2 rounded-md p-1 opacity-0 transition-opacity focus:opacity-100 focus:outline-none focus:ring-2 group-hover:opacity-100",
        className,
      )}
      {...props}
    >
      {children ?? (
        <>
          <X className="h-4 w-4" />
          <span className="sr-only">{srLabel}</span>
        </>
      )}
    </ToastPrimitive.Close>
  ),
);
ToastClose.displayName = ToastPrimitive.Close.displayName;

export interface ToastTitleProps extends React.ComponentPropsWithoutRef<
  typeof ToastPrimitive.Title
> {}
const ToastTitle = React.forwardRef<
  React.ElementRef<typeof ToastPrimitive.Title>,
  ToastTitleProps
>(({ className, ...props }, ref) => (
  <ToastPrimitive.Title
    ref={ref}
    className={cn("text-sm font-semibold", className)}
    {...props}
  />
));
ToastTitle.displayName = ToastPrimitive.Title.displayName;

export interface ToastDescriptionProps extends React.ComponentPropsWithoutRef<
  typeof ToastPrimitive.Description
> {}
const ToastDescription = React.forwardRef<
  React.ElementRef<typeof ToastPrimitive.Description>,
  ToastDescriptionProps
>(({ className, ...props }, ref) => (
  <ToastPrimitive.Description
    ref={ref}
    className={cn("text-sm opacity-90", className)}
    {...props}
  />
));
ToastDescription.displayName = ToastPrimitive.Description.displayName;

export {
  ToastProvider,
  ToastViewport,
  Toast,
  ToastTitle,
  ToastDescription,
  ToastClose,
  ToastAction,
};
