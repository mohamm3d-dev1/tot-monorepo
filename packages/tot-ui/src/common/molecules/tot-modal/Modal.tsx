import { IModalProps } from './types';
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogOverlay, DialogTrigger } from '../../../common';

export const DialogModal = (props: IModalProps) => {
  const { trigger, header, content, footer, headerClassName, footerClassName, open, onOpenChange } = props;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogOverlay className="bg-neutral-950/50" />
      <DialogContent>
        <DialogHeader className={headerClassName}>{header}</DialogHeader>
        {content}
        {footer && <DialogFooter className={footerClassName}>{footer}</DialogFooter>}
      </DialogContent>
    </Dialog>
  );
};
