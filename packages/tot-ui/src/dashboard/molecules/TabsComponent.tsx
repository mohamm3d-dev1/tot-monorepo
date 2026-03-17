'use client';
import React, { useState } from 'react';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../common';

export const TabsComponent = ({
  tabs,
}: {
  tabs: Array<{ trigger: string | React.ReactNode; content: string | React.ReactNode }>;
}) => {
  const [activeTab, setActiveTab] = useState('0');
  return (
    <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
      <div className="flex items-center">
        <TabsList className="h-12 flex overflow-hidden justify-start w-full">
          <div className="flex">
            {tabs?.map((tab: any, index: number) => (
              <TabsTrigger
                key={`tab_trigger_${index.toString()}`}
                value={index.toString()}
                className="flex items-center gap-2 px-3 py-2"
              >
                {tab.trigger}
              </TabsTrigger>
            ))}
          </div>
        </TabsList>
      </div>
      {tabs?.map((tab: any, index: number) => (
        <TabsContent key={`tab_trigger_${index.toString()}`} value={index.toString()} className="mt-4">
          {tab.content}
        </TabsContent>
      ))}
    </Tabs>
  );
};
