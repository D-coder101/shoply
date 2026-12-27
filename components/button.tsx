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

//  text-stone-800
// hover:bg-yellow-300 focus:bg-yellow-300

const buttonVariants = cva(
  "rounded-xl cursor-pointer font-semibold focus:ring-2 focus:ring-offset-2 inline-block tracking wide transition-colors focus:outline-none duration-300 ease-in-out disabled:cursor-not-allowed flex justify-center gap-x-2 items-center whitespace-nowrap",
  {
    variants: {
      variant: {
        primary:
          "text-white bg-primary focus:bg-primary/80 disabled:bg-primary/50 hover:bg-primary/80 focus:ring-primary/80",
        primary_outline:
          "hover:bg-primary ring-2 focus:bg-primary/80 focus:text-white focus:ring-primary/80 hover:text-white text-primary",
        secondary:
          "text-stone-600 bg-white hover:text-white ring-2 ring-stone-400 focus:bg-stone-400 focus:text-white hover:bg-stone-400 focus:ring-stone-400",
        danger: "border border-red-500 bg-red-500 text-white",
        danger_outline:
          "hover:bg-red-400 focus:ring ring-offset-1 focus:ring-red-500 bg-red-50 hover:text-white border-red-500 border text-red-500",
        //   outline: "",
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
