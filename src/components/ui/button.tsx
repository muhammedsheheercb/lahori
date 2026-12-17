import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "tap-feedback eyebrow flex items-center rounded-full",
  {
    variants: {
      variant: {
        primary: "bg-red text-cream transition-colors hover:bg-blood",
        /** Colour wipes down on hover; the label must sit above the overlay. */
        sweep:
          "group relative overflow-hidden bg-red text-cream text-shadow-none",
        outline:
          "border border-cream/25 text-cream/85 transition-colors hover:border-cream/60 hover:text-cream",
      },
      size: {
        sm: "min-h-11 px-5",
        md: "min-h-13 px-7",
        hero: "min-h-13 w-full justify-center px-3 whitespace-nowrap sm:w-auto sm:px-8",
        block: "min-h-13 w-full justify-center",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

interface ButtonProps
  extends ComponentProps<"button">,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: ButtonProps) {
  const Component = asChild ? Slot : "button";
  return (
    <Component
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}
