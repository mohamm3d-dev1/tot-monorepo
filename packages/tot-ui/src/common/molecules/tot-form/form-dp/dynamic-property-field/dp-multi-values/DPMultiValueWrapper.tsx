'use client';
import React, { useMemo } from 'react';

import { Utils } from '../../../../../../utils';

import { DPFieldPropType } from '../DPFieldPropType';
import { DPMultiValueMultiLangField } from './DPMultiValueMultiLangField';
import { DPMultiValueField } from './DPMultiValueField';
import { DTO } from '@tot/core';

interface IConditionProps extends DPFieldPropType {
  locale: string;
  supportedLanguages: DTO.ILanguageDTO[] | undefined;
}

export const DPMultiValueWrapper = ({ dp, parentPropPath, index, locale, supportedLanguages }: IConditionProps) => {
  const isMultiLanguage = useMemo(
    () =>
      (Utils.isIDynamicPropertyDTO(dp) && dp.isMultilingual) ||
      (Utils.isICatalogDynamicPropertyDTO(dp) && dp.multilanguage),
    [dp],
  );

  return isMultiLanguage ? (
    <DPMultiValueMultiLangField
      dp={dp}
      parentPropPath={parentPropPath}
      supportedLanguages={supportedLanguages}
      index={index}
      locale={locale}
    />
  ) : (
    <DPMultiValueField dp={dp} parentPropPath={parentPropPath} index={index} locale={locale} />
  );
};
