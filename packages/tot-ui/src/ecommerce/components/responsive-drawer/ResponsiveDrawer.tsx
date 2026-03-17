'use client';
import React from 'react';
import { Offcanvas, Modal } from '../../../common';
import { useIsMobile } from '../../../hooks';

export interface IResponsiveDrawer {
  header: React.ReactNode;
  content: React.ReactNode;
  footer: React.ReactNode;
  trigger?: React.ReactNode;
  [key: string]: any;
}
export const ResponsiveDrawer = ({ header, content, footer, trigger, ...rest }: IResponsiveDrawer) => {
  const isMobile = useIsMobile();
  return (
    <React.Fragment>
      {!isMobile ? (
        <Offcanvas header={header} content={content} footer={footer} trigger={trigger} {...rest} />
      ) : (
        <Modal trigger={trigger} header={header} content={content} footer={footer} {...rest} />
      )}
    </React.Fragment>
  );
};
