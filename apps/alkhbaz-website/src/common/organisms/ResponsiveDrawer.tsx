'use client';
import React from 'react';
import { useIsMobile } from '@tot/ui';
import { IOffcanvas, Offcanvas } from '../molecules/Offcanvas';
import { IModalDrawer, ModalDrawer } from '../molecules/ModalDrawer';

export interface IResponsiveDrawer {
  offcanvas: IOffcanvas;
  modalDrawer: IModalDrawer;
}
export const ResponsiveDrawer = ({ modalDrawer, offcanvas }: IResponsiveDrawer) => {
  const isMobile = useIsMobile();
  return (
    <React.Fragment>
      {!isMobile ? <Offcanvas {...offcanvas} /> : <ModalDrawer {...modalDrawer} />}
    </React.Fragment>
  );
};
