"use client";
import React, { useState } from "react";
import { Link } from "../../../../i18n/navigation";
import { GDTO } from "@tot/core";
import { Button, Svg, Image } from "../../../../common";
import { AddToCart, AddToWishlist } from "../action-btns";
import { useAppStore } from "../../../hooks";
import { useTranslate } from "../../../../hooks";
import { cn } from "../../../../utils";

export const Option2 = ({
  data,
  className,
}: {
  data: GDTO.IProductDTO;
  className?: string;
}) => {
  const t = useTranslate("product");
  const { compare, addToCompare, removeFromCompare } = useAppStore((state) => ({
    compare: state.compare.default,
    addToCompare: state.compare.addToCompare,
    removeFromCompare: state.compare.removeFromCompare,
  }));
  const [selectedProduct, setSelectedProduct] =
    useState<GDTO.IProductDTO>(data);
  const variations = data.variations;

  const colors: { color: string; product: GDTO.IProductDTO }[] = [
    {
      color: data.properties?.find((p) => p.name === "colors")?.value,
      product: data,
    },
    ...((variations?.map((v) => {
      return {
        color: v.properties?.find((p) => p.name === "colors")?.value,
        product: v,
      };
    }) ?? []) as { color: string; product: GDTO.IProductDTO }[]),
  ];

  const isCompared =
    compare && compare?.length && compare?.some((item) => item === data.id);
  const handleCompare = () => {
    if (compare?.includes(data.id)) {
      removeFromCompare(data.id);
    } else {
      addToCompare(data.id);
    }
  };

  return (
    <div
      className={cn(
        "bg-white rounded-[32px] border border-gray-100  flex flex-col justify-between relative w-full h-full",
        className
      )}
    >
      {selectedProduct.availabilityData?.availableQuantity <= 0 ? (
        <div
          className="absolute top-5 start-6 bg-danger-200 text-danger-100 px-2 py-1.5 w-fit rounded-[32px] font-medium 
            z-50"
        >
          {t("outOfStock")}
        </div>
      ) : selectedProduct.price?.discountPercent ? (
        <div
          className="absolute top-5 start-6 bg-primary-200 text-primary px-4 py-1 rounded-2xl font-bold text-lg 
        z-50"
        >
          {t("discount", {
            count: Math.round(
              (selectedProduct.price?.discountPercent ?? 0) * 100
            ),
          })}
        </div>
      ) : null}

      <div className="relative z-[1] bg-light-100 pt-10 p-6 border-b border-gray-100 rounded-[32px] lg:h-[420px] lg:max-h-[498px] flex flex-col justify-between">
        <Link
          href={`/product/${data.slug}`}
          className="absolute top-0 start-0 w-full h-5/6 z-[-1]"
        />
        <Link href={`/product/${data.slug}`}>
          <Image
            src={selectedProduct.imgSrc || "/images/no-image.png"}
            alt={selectedProduct.name}
            imgClassName="max-h-[328px] object-contain z-[-1]"
            className="w-full flex justify-center"
            key={selectedProduct.id}
          />
        </Link>
        {/* Action Buttons */}
        <div className="absolute start-6 bottom-6 flex flex-col gap-2">
          <Button
            variant="ghost"
            aria-label="compare"
            onClick={handleCompare}
            className="p-0 relative bg-white size-10 flex justify-center items-center rounded-md border-[0.5px] border-gray-100"
          >
            {isCompared ? (
              <div className="absolute top-1 start-1 bg-primary-200 size-3 rounded-full" />
            ) : null}
            <Svg svg="/images/svgs/compare.svg" />
          </Button>

          <AddToCart
            product={selectedProduct}
            className="bg-white size-10 flex-1 xl:flex rounded-md border-[0.5px] border-gray-100 active:bg-white focus:bg-white font-bold text-black h-12 disabled:cursor-not-allowed disabled:opacity-70"
          />

          <AddToWishlist
            product={data}
            color="var(--color-primary-300)"
            className="!size-10 bg-white rounded-md border-[0.5px] border-gray-100 text-primary-200"
          />
        </div>

        <div className="flex justify-center gap-3">
          {variations &&
            variations.length > 0 &&
            colors.map((color, index) => (
              <button
                aria-label="colors"
                key={index}
                className={`size-8 cursor-pointer ${
                  selectedProduct.id === color.product.id
                    ? "border border-black"
                    : ""
                } flex justify-center items-center rounded-full`}
                onClick={() => {
                  setSelectedProduct({
                    ...color.product,
                    imgSrc:
                      color.product.imgSrc || color.product.images?.at(0)?.url,
                    inWishlist: data.inWishlist,
                  } as GDTO.IProductDTO);
                }}
              >
                <span
                  className="size-4 rounded-full block"
                  style={{
                    backgroundColor: color.color,
                  }}
                />
              </button>
            ))}
        </div>
      </div>

      <div className="">
        {/* Product Name */}
        <Link
          href={`/product/${selectedProduct.slug}`}
          className="pb-1.5 px-6 block pt-[14px] mt-auto"
        >
          <p className="text-lg text-gray-200 leading-[20px]  font-bold ">
            {selectedProduct.seoInfo?.pageTitle || selectedProduct.name}
          </p>
          {/* Product Price */}
          <div className={cn("flex pb-2 pt-4 gap-2 text-nowrap")}>
            {selectedProduct?.price?.discountAmount &&
            selectedProduct?.price?.discountAmount?.amount > 0 ? (
              <div className={cn("flex items-center gap-2")}>
                <div className={cn("flex items-center gap-2")}>
                  <h6
                    className={cn(
                      "mb-0 text-gray-200 leading-[20px] font-bold text-lg"
                    )}
                  >
                    {selectedProduct?.price?.actual?.currency?.symbol
                      ? `${selectedProduct?.price?.actual?.amount} ${selectedProduct?.price?.actual?.currency?.symbol}`
                      : selectedProduct?.price?.actual?.formattedAmount}
                  </h6>
                </div>
                <del
                  className={cn(
                    "text-lg font-medium leading-[20px] text-gray-400"
                  )}
                >
                  {selectedProduct?.price?.list?.currency?.symbol
                    ? `${selectedProduct?.price?.list?.amount} ${selectedProduct?.price?.list?.currency?.symbol}`
                    : selectedProduct?.price?.list?.formattedAmount}
                </del>
              </div>
            ) : (
              <h6
                className={cn(
                  "mb-0 text-lg text-gray-200  leading-[20px] font-bold"
                )}
              >
                {selectedProduct?.price?.actual?.currency?.symbol
                  ? `${selectedProduct?.price?.actual?.amount} ${selectedProduct?.price?.actual?.currency?.symbol}`
                  : selectedProduct?.price?.actual?.formattedAmount}
              </h6>
            )}
          </div>
        </Link>
      </div>
    </div>
  );
};
