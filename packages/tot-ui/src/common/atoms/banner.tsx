import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../utils"; 

const bannerVariants = cva('relative overflow-hidden z-[1] bg-cover bg-center',
  {
    variants: {
      padding: {
        1: 'p-1',
        2: 'p-2',
        3: 'p-3',
        4: 'p-4',
        5: 'p-5',
        6: 'p-6',
        7: 'p-7',
        8: 'p-8',
        9: 'p-9',
        10: 'p-10',
      },
      radius: {
        none: "rounded-none",
        sm: "rounded-sm",
        md: "rounded-md",
        lg: "rounded-lg",
        xl: "rounded-xl",
        '2xl': "rounded-2xl",
        '3xl': "rounded-3xl",
      },
      contentPlace: {
        top: "flex items-start justify-center",
        'top-left': "flex items-start justify-start",
        'top-right': "flex items-start justify-end",
        left: "flex items-center justify-start",
        center: "flex items-center justify-center",
        right: "flex items-center justify-end",
        bottom: "flex items-end justify-center",
        'bottom-left': "flex items-end justify-start",
        'bottom-right': "flex items-end justify-end",
      },
    },
    defaultVariants: {
      contentPlace: "center",
    },
  }
);

export interface BannerProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof bannerVariants> {
  imgSrc?: string;
  backgroundColor?: string;
  container?:boolean
}

function Banner({ imgSrc, backgroundColor, className,radius,container, padding, contentPlace,children, ...props }: BannerProps) {
  return (
    <div
      style={{ backgroundColor, backgroundImage: `url(${imgSrc})` }}
      className={cn(bannerVariants({ padding, contentPlace,radius }), className)}
      {...props}
    >
      {container? <div className={cn('container h-full',bannerVariants({  contentPlace }))}>{children}</div> : children }
      </div>
  );
}


export { Banner, bannerVariants };