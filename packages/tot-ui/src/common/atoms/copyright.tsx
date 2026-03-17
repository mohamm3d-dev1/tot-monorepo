import React from "react";
import { cn } from "../../utils";
export const Copyright =({className, children}:{className?: string; children?: React.ReactNode}) => {

  return (
    <div 
      aria-label="Copyright"
      className={cn('flex items-center justify-center gap-1',className)}
    >
      © <span>{new Date().getFullYear()}</span> <span>{children}</span> 
      <a href="https://www.totplatform.com">TOT Platform</a>
    </div>
  );
}
