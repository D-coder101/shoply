import cn from "@/lib/cn";
import { cva, VariantProps } from "class-variance-authority";
import Link from "next/link";
import { ButtonHTMLAttributes } from "react";

interface ButtonProps
  extends
    ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  children: React.ReactNode;
  to?: string;
}

//  text-stone-
// hover:bg-yellow-300 focus:bg-yellow-300

const buttonVariants = cva(
  "border-2 border-transparent flex items-center justify-center gap-2 font-semibold focus:outline-none focus:ring-2 focus:ring-offset-2 cursor-pointer transition-colors duration-300 tracking-wide rounded-xl capitalize disabled:cursor-not-allowed",
  {
    variants: {
      variant: {
        primary:
          "bg-primary hover:bg-primary/80 focus:bg-primary/80 focus:ring-primary/80 disabled:bg-primary/50 text-white",
        primary_outline:
          "border-primary hover:text-white hover:bg-primary focus:border-primary/80 focus:bg-primary/80 focus:text-white focus:ring-primary/80 disabled:bg-primary/50 disabled:border-primary/50 disabled:text-white text-primary",
        secondary:
          "bg-stone-600 hover:bg-stone-500 focus:bg-stone-500 focus:ring-stone-500 disabled:bg-stone-400 text-white",
        secondary_outline:
          "border-stone-600 hover:bg-stone-600 focus:border-stone-500 focus:bg-stone-500 focus:ring-stone-500 disabled:bg-stone-400 disabled:text-white disabled:border-stone-400 text-stone-600 focus:text-white hover:text-white",
      },
      size: {
        xs: "text-xs px-2 py-1",
        sm: "text-sm px-4 py-2",
        md: "text-base px-6 py-3",
        lg: "text-lg px-8 py-4",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "sm",
    },
  },
);

const Button = ({
  children,
  className,
  variant,
  size,
  to,
  ...props
}: ButtonProps) => {
  if (to)
    return (
      <Link
        href={to}
        className={cn(buttonVariants({ variant, size, className }))}
      >
        {children}
      </Link>
    );

  return (
    <button
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
