import React from 'react';
import { Loader2 } from 'lucide-react';
import { Button, ButtonProps } from '../../common/atoms';
import { cn } from '../../utils';

interface ISubmitProps extends Omit<ButtonProps, 'type' | 'aria-label'> {
  text: string;
  loading: boolean;
}
export const Submit = (props: ISubmitProps) => {
  const { loading, text, className, ...rest } = props;
  return (
    <Button type="submit" aria-label={'submit'} className={cn('relative', className)} disabled={loading} {...rest}>
      {loading && (
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <Loader2 className="animate-spin " />
        </div>
      )}
      <span className={`${loading ? 'invisible' : 'visible'}`}>{text}</span>
    </Button>
  );
};
