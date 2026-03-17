"use client";
import React from "react";
import { Utils } from "../../utils";

export const DisplayDateText = ({
  date,
  fromNow,
  time,
  format,
}: {
  date?: string | Date;
  fromNow?: true;
  time?: "12" | "24";
  format?: string;
}) => {
  let modifiedDate = date;
  if (typeof date !== "string") {
    modifiedDate = date?.toString();
  }
  return (
    <React.Fragment>
      {Utils.formatDate(modifiedDate as string, fromNow, time, format)}
    </React.Fragment>
  );
};
