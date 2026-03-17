// Define types for Modal here
export interface IModalProps {
  trigger?: React.ReactNode;
  content?: React.ReactNode;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  headerClassName?: string;
  footerClassName?: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}
