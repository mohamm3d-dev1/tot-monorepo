import React from 'react';
import { IModalProps } from './types';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogTitle,
  DialogTrigger,
} from '../../../common/atoms';

/**
 * A reusable Modal component built using a Dialog. It includes a trigger, header, children, and footer.
 * @param {React.ReactNode} trigger - The trigger element for the modal.
 * @type {Object} header - The header element for the modal.
 * @property {string} title - The title of the modal.
 * @property {string} description - The description of the modal.
 * @property {string} className - The class name of the modal.
 * @type {Object} footer - The footer element for the modal.
 * @property {string} className - The class name of the footer.
 * @property {React.ReactNode} children - The children element for the modal.
 * @property {React.ReactNode} close - The close element for the modal.
 * @param {React.ReactNode} children - The children element for the modal.
 * * @example
 * // Example usage:
 * <Modal
 *   trigger={<button>Open Modal</button>}
 *   header={{
 *     title: 'Modal Title',
 *     description: 'This is a description of the modal.',
 *     className: 'custom-header-class',
 *     close: <button>Close</button>,
 *   }}
 *   footer={{
 *     className: 'custom-footer-class',
 *     children: (
 *       <>
 *         <button>Confirm</button>
 *         <button>Cancel</button>
 *       </>
 *     ),
 *   }}
 * >
 *   <p>This is the modal content.</p>
 * </Modal>
 *
 * @returns {JSX.Element} A modal component with configurable trigger, header, children, and footer.
 */

export const Modal = (props: IModalProps) => {
  const { trigger, header, children, footer } = props;
  return (
    <Dialog>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogOverlay className="bg-black opacity-40" />
      <DialogContent>
        <DialogHeader className={header?.className}>
          {header?.title && <DialogTitle>{header.title}</DialogTitle>}
          {header?.description && <DialogDescription>{header.description}</DialogDescription>}
        </DialogHeader>
        {children}
        {footer && (
          <DialogFooter className={footer?.className}>
            {footer.close && <DialogClose asChild>{footer.close}</DialogClose>}
            {footer.children}
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
};
