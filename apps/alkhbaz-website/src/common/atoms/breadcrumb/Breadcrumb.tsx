import React from 'react';
import { ChevronRight } from 'lucide-react';

import { cn } from '@tot/ui';

interface IBreadcrumbItem {
  title: string;
  url?: string;
  active?: boolean;
}

interface IBreadcrumbProps {
  items: Array<IBreadcrumbItem>;
  linkTag: any;
  className?: string;
}

export const Breadcrumb = ({ items, className, linkTag }: IBreadcrumbProps) => {
  const Link = linkTag;
  return (
    <nav
      className={cn('flex items-center space-x-2 text-xs lg:text-lg', className)}
      aria-label='Breadcrumb'
    >
      {items.map((item, index) => (
        <React.Fragment key={item.title}>
          {index > 0 && <ChevronRight className='h-4 w-4 text-primary rtl:rotate-180' />}
          {item.active ? (
            <span className='text-primary/80 font-normal'>{item.title}</span>
          ) : (
            <Link href={item.url || '#'} className='text-primary font-normal' prefetch={true}>
              {index === 0 ? (
                <div className='flex items-center gap-2'>{item.title}</div>
              ) : (
                item.title
              )}
            </Link>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
};
