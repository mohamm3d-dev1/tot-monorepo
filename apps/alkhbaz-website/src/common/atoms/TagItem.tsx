import { Button } from '@tot/ui';
import { IRenderIconProps, RenderIcon } from './RenderIconOrImage';

export interface TagItemProps {
  tag: {
    title: string;
    className?: string;
    value: string;
  };
  wrapperClassName?: string;
  remove?: IRenderIconProps & { onClick: (value: string) => void };
}

export const TagItem = ({ tag, remove, wrapperClassName }: TagItemProps) => {
  return (
    <div
      className={`bg-primary/10 font-bold text-primary/40 px-2 rounded-lg border border-primary/40 flex items-center gap-1 ${wrapperClassName}`}
    >
      {remove && (
        <Button
          aria-label='remove tag'
          variant='ghost'
          className='p-0'
          onClick={() => remove.onClick(tag.value)}
        >
          {RenderIcon({ ...remove })}
        </Button>
      )}
      <p className={tag.className}>{tag.title}</p>
    </div>
  );
};
