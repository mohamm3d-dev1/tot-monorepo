import React from "react";
import moment from "moment";
import { Trash2 } from "lucide-react";

import { IconProvider } from "../../../../common";
import { Link } from "../../../../i18n/navigation";

interface QuickActionItemProps {
  title: string;
  timestamp: Date;
  path: string;
  onDelete: () => void;
}

const formatHistoryDate = (date: Date) => {
  const now = moment();
  const momentDate = moment(date);
  // const calendarDay = momentDate.calendar(now, {
  //   sameDay: '[Today]',
  //   nextDay: '[Tomorrow]',
  //   nextWeek: 'dddd',
  //   lastDay: '[Yesterday]',
  //   lastWeek: '[Last] dddd',
  //   sameElse: 'dddd, MMMM D, YYYY'
  // });

  // return `${momentDate.format('h:mm A')} ${calendarDay}`;
  if (now.diff(momentDate, "days") === 1) {
    return `${momentDate.format("h:mm A")} Yesterday - ${momentDate.format("dddd, MMMM D, YYYY")}`;
  } else if (now.diff(momentDate, "days") === 0) {
    return `${momentDate.format("h:mm A")} Today - ${momentDate.format("dddd, MMMM D, YYYY")}`;
  }

  return `${momentDate.format("h:mm A")} ${momentDate.format("dddd, MMMM D, YYYY")}`;
};

const QuickActionItem: React.FC<QuickActionItemProps> = ({
  title,
  timestamp,
  path,
  onDelete,
}) => (
  <div className="flex items-start px-4 py-3 border-b border-gray-400">
    <div className="w-12 h-12 bg-[#dbe3ef] rounded-xl flex items-center justify-center font-semibold text-2xl text-[#4a5a6a] mr-4">
      A
    </div>
    <div className="flex-1">
      <Link href={path} className="font-semibold text-base underline">
        {title}
      </Link>
      <div className="text-[#8a99a8] text-sm my-1 flex-wrap">
        {formatHistoryDate(timestamp)}
      </div>
    </div>
    <button
      onClick={onDelete}
      className="bg-none border-none cursor-pointer ml-3"
      title="Delete"
      type="button"
    >
      <IconProvider removeStroke icon={Trash2} className="text-[#B12F30]" />
    </button>
  </div>
);

export default QuickActionItem;
