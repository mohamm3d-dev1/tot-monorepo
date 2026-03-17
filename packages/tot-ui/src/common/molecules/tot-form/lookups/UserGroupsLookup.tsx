"use client";

// import { useTranslate } from '@app/hooks';
import { Actions } from "@tot/core";

import { IFormSelectProps, ISelectOption } from "../form-select";
import { BaseLookup } from "./BaseLookup";
import { LookupConstants } from "../../helpers";
import { createOptionMapper } from "./helpers";

export const UserGroupsLookup = (
  props: Omit<IFormSelectProps, "options" | "isLoading">
) => {
  // const t = useTranslate('LOC_USER_GROUPS');
  const { lookupReturnedValueType = "string" } = props;

  return (
    <BaseLookup<object, string, typeof Actions.rest.setting.getUserGroups>
      fetcher={() => Actions.rest.setting.getUserGroups()}
      responseDTOExtractor={(response) =>
        response?.data?.data?.allowedValues ?? []
      }
      maxItemsDTOExtractor={(response) =>
        response?.data?.data?.allowedValues?.length ??
        LookupConstants.defaultMaxItems
      }
      transformer={
        props?.lookups?.transformer ??
        createOptionMapper({
          returnWholeObject: lookupReturnedValueType === "object",
        })
      }
      {...props}
    />
  );
};
