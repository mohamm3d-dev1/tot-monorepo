import React from 'react';
import { SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarMenuItem, Skeleton } from '../../../common';

export const SidebarSkeleton = ({ count }: { count: number }) => {
  return (
    <SidebarGroup>
      <SidebarGroupLabel></SidebarGroupLabel>
      <SidebarGroupContent className="flex flex-col !gap-4">
        {Array.from({ length: count || 5 }).map((_, index) => (
          <SidebarMenuItem className="flex list-none gap-2" key={index}>
            <Skeleton className="h-6 w-6 rounded" /> {/* Icon Placeholder */}
            <Skeleton className="h-6 w-full" /> {/* Text Placeholder */}
          </SidebarMenuItem>
        ))}
      </SidebarGroupContent>
    </SidebarGroup>
  );
};
