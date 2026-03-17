"use client";
import React from "react";
import { useTranslate } from "../../../../../hooks";

export const AddressSplitter = ({
  address,
}: {
  address: string | undefined;
}) => {
  const t = useTranslate("address_splitter");

  if (address === undefined) return null;

  const line = address?.split(",");

  const building = line.find((line) => line.includes("building"))?.split(":");

  const floor = line.find((line) => line.includes("floor"))?.split(":");

  const apt = line.find((line) => line.includes("apt"))?.split(":");

  return (
    <p>
      {`${t(building ? (building.at(0) ?? "building") : "building")}: ${building ? (building.at(1) ?? t("unknown")) : t("unknown")}, ${t(floor ? (floor.at(0) ?? "floor") : "floor")}: ${floor ? (floor.at(1) ?? t("unknown")) : t("unknown")} , ${t(apt ? (apt.at(0) ?? "apt") : "apt")}: ${apt ? (apt.at(1) ?? t("unknown")) : t("unknown")}`}
    </p>
  );
};
