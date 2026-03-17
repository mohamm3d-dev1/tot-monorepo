"use client";
import { IProductprops } from "../../interface";
import { cn } from "../../../../utils";
import { Text } from "../../../../common";
import { ProductActionProvider } from "../action-btns/ProductActionProvider";
import { Link } from "../../../../i18n/navigation";

export const Option1 = (props: IProductprops) => {
  const {
    data,
    className,
    btnComponent,
    badge,
    dpDeliveryDateName,
    showAddToCart,
    showPreOrder,
    urlBuilder,
  } = props;

  return (
    <div className={cn(className, "relative flex flex-col")}>
      <div
        className={
          "relative aspect-square  w-full rounded-lg overflow-hidden bg-cover bg-center"
        }
        style={{
          backgroundImage: `url('${data.imgSrc ?? "/images/product-noImg.png"}')`,
        }}
      >
        <Link
          href={`/product/${data.slug}`}
          className="absolute top-0 z-10 left-0 w-full h-full cursor-pointer"
        />

        <div
          className={cn(
            "flex justify-between  w-full absolute z-20 p-3 h-fit font-medium"
          )}
        >
          <span className={"text-primary"}>{badge}</span>

          {data.price?.discountPercent ? (
            <div
              className={cn(
                "text-xs size-11 flex justify-center items-center bg-danger relative after:absolute  after:top-1/2 after:left-1/2 after:-translate-1/2 after:w-[95%] after:h-[95%] after:rounded-full after:border after:border-white text-white rounded-full",
                "font-coiny"
              )}
            >
              <span className="w-fit text-center">
                {data.price?.discountPercent * 100}% Off
              </span>
            </div>
          ) : null}
        </div>
      </div>
      <Link
        href={urlBuilder ? urlBuilder(data) : `/product/${data.slug}`}
        className={cn("mt-2 flex flex-col items-start gap-2 pb-4")}
      >
        <p className={cn("text-gray-600 truncate font-medium text-wrap")}>
          {data.seoInfo?.pageTitle || data.name}
        </p>
        <div className={cn("flex gap-2")}>
          {data?.price?.discountAmount &&
          data?.price?.discountAmount?.amount > 0 ? (
            <div className={cn("flex items-center gap-2")}>
              <div className={cn("flex items-center gap-2")}>
                <Text
                  tag="h6"
                  className={cn("mb-0  font-semibold text-gray-600")}
                >
                  {data?.price?.actual?.currency?.symbol
                    ? `${data?.price?.actual?.amount} ${data?.price?.actual?.currency?.symbol}`
                    : data?.price?.actual?.formattedAmount}
                </Text>
              </div>
              <del className={cn("text-sm font-medium text-gray-400")}>
                {data?.price?.list?.currency?.symbol
                  ? `${data?.price?.list?.amount} ${data?.price?.list?.currency?.symbol}`
                  : data?.price?.list?.formattedAmount}
              </del>
            </div>
          ) : (
            <Text
              tag="h6"
              className={cn("mb-0 text-lg font-semibold text-gray-600")}
            >
              {data?.price?.actual?.currency?.symbol
                ? `${data?.price?.actual?.amount} ${data?.price?.actual?.currency?.symbol}`
                : data?.price?.actual?.formattedAmount}
            </Text>
          )}
        </div>
      </Link>
      <ProductActionProvider
        btnComponent={btnComponent}
        dpDeliveryDateName={dpDeliveryDateName}
        showAddToCart={showAddToCart}
        showPreOrder={showPreOrder}
        product={data}
      />
    </div>
  );
};
