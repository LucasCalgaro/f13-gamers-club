import { cn } from "@/lib/utils";
import { cva, VariantProps } from "class-variance-authority";

const typographyVariants = cva("text-primary dark:text-primary-foreground", {
  variants: {
    variant: {
      h1: "xl:text-5xl text-3xl",
      h2: "text-4xl",
      h3: "md:text-xl xl:text-3xl text-xs",
      h4: "text-xs xl:text-2xl",
      h5: "text-xl",
      h6: "text-lg",
      p: "text-base font-normal",
      span: "text-sm font-normal",
    },
    stylist: {
      primary: "text-[#d4a853]",
      secondary: "text-secondary",
      tertiary: "text-tertiary",
    },
  },
  defaultVariants: {
    stylist: "primary",
    variant: "p",
  },
});

interface TypographyProps
  extends React.HTMLAttributes<HTMLParagraphElement>,
    VariantProps<typeof typographyVariants> {}

const Typography = ({
  className,
  stylist,
  variant,
  ...props
}: TypographyProps) => {
  const Component = variant || "span";
  return (
    <Component
      className={cn(typographyVariants({ variant, stylist }), className)}
      {...props}
    />
  );
};

export default Typography;
