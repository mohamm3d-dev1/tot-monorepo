import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../../common/atoms';

export const ComposedTooltip = ({
  trigger,
  content,
}: {
  trigger: React.ReactNode;
  content: React.ReactNode;
}) => {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>{trigger}</TooltipTrigger>
        <TooltipContent className="bg-black text-white">
          {content}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};
