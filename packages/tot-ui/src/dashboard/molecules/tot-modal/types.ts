// Define types for Modal here
export interface IModalProps {
  trigger?: React.ReactNode;
  children?: React.ReactNode;
  header?: {
    title?: string;
    description?: string;
    className?: string;
    close?: React.ReactNode;
  };
  footer?: {
    className?: string;
    children: React.ReactNode;
    close?: React.ReactNode;
  };
}
