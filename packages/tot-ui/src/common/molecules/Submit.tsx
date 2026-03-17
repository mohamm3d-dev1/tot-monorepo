import React from "react";
import { Loader2 } from "lucide-react";
import { Button, ButtonProps } from "../atoms";
import { cn } from "../../utils";

interface ISubmitProps extends Omit<ButtonProps, "type" | "aria-label"> {
  text: string;
  loading: boolean;
  spinnerComponent?: React.ReactNode;
}
export const Submit = (props: ISubmitProps) => {
  const { loading, spinnerComponent, text, className, ...rest } = props;
  return (
    <Button
      type="submit"
      aria-label={loading ? "Submitting..." : "Submit"}
      className={cn("relative flex items-center justify-center", className)}
      size={loading ? "icon" : "default"}
      disabled={loading}
      {...rest}
    >
      {loading &&
        (spinnerComponent ? (
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            {spinnerComponent}
          </div>
        ) : (
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <Loader2 className="animate-spin " />
          </div>
        ))}
      <span className={`${loading ? "invisible" : "visible"}`}>{text}</span>
    </Button>
  );
};
