import React from 'react';
import { Badge, Text } from '../../../common';
import { IStatisticsBoxProps } from './statisticsBox.props';
import { cva } from 'class-variance-authority';
export const StatisticsBox = (props: IStatisticsBoxProps) => {
  const { percentage, title, value, variant } = props;

  return (
    <></>
    // <ContentBox className="flex gap-3 items-stretch p-2">
    //   <Badge variant={variant} className="h-full text-sm">
    //     {percentage}
    //   </Badge>
    //   <div className="flex flex-col gap-2">
    //     <Text tag="h1" color="black">
    //       {title}
    //     </Text>
    //     <Text tag="h1" color="black">
    //       {value}
    //     </Text>
    //   </div>
    // </ContentBox>
  );
};
