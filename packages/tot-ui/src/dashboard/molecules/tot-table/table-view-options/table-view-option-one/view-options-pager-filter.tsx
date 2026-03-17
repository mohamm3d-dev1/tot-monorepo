'use client';
import { useEffect } from 'react';
import { pagerOptions, styleOptions } from './TableViewOptionsHelpers';
import { Label, RadioGroup, RadioGroupItem } from '../../../../../common';
import { useTranslate } from '../../../../../hooks';

export const ViewOptionsPagerFilter = ({
  setTableSettings,
  tableSettings,
}: {
  setTableSettings?: any;
  tableSettings?: any;
}) => {
  const { pager, style } = tableSettings;
  const t = useTranslate('COMP_TableViewOptionOne');

  useEffect(() => {
    if (!tableSettings.pager) {
      setTableSettings({ ...tableSettings, pager: pagerOptions.find(opt => opt.default)?.value });
    }
    if (!tableSettings.style) {
      setTableSettings({ ...tableSettings, style: styleOptions.find(opt => opt.default)?.value });
    }
  }, []);

  return (
    <div>
      <span className="text-base text-black">{t('PAGER')} :</span>
      <RadioGroup className="flex align-center justify-between mb-4 mt-3">
        {pagerOptions.map(option => (
          <div className="flex items-center space-x-2" key={option.value}>
            <RadioGroupItem
              value={option.value}
              style={{ width: 24, height: 24 }}
              id={option.value}
              checked={pager === option.value || (!pager && option.default)}
              onClick={() => setTableSettings({ ...tableSettings, pager: option.value })}
            />
            <Label htmlFor={option.value} className="text-black text-base">
              {t(option.label)}
            </Label>
          </div>
        ))}
      </RadioGroup>
      <span className="text-base text-black">{t('TABLE_STYLE')} :</span>
      <RadioGroup className="flex align-center justify-between mb-4 mt-3">
        {styleOptions.map(option => (
          <div className="flex items-center space-x-2" key={option.value}>
            <RadioGroupItem
              value={option.value}
              style={{ width: 24, height: 24 }}
              id={option.value}
              checked={style === option.value || (!style && option.default)}
              onClick={() => setTableSettings({ ...tableSettings, style: option.value })}
            />
            <Label htmlFor={option.value} className="text-black text-base">
              {t(option.label)}
            </Label>
          </div>
        ))}
      </RadioGroup>
    </div>
  );
};
