import { Utils } from "../../utils";
import { Actions, GDTO, ProductSchema } from "@tot/core";
import { notFound } from "next/navigation";
import { env } from "process";
import { redirect } from "../../i18n/navigation";

const ProductListFilterInputsSchema = ProductSchema.searchProduct.default({
  responseGroup: "none",
});

const catalogId = env.CATALOG_ID;

const getProducts = async ({
  searchParams,
  locale,
  categoryPath,
}: {
  searchParams: any;
  locale: "ar" | "en";
  categoryPath: Array<string>;
}) => {
  const safeParsedProductListFilterInputsSchema = Utils.parseZodSearchParams(
    ProductListFilterInputsSchema,
    searchParams as any
  );

  //Set category subtree value is the catalog Id as default
  let _subTree = env.CATALOG_ID;
  let selectedCategory: GDTO.IProductCategoryDTO | undefined = undefined;

  if (categoryPath?.at(-1) && categoryPath?.at(-1) !== "undefined") {
    const {
      data: _category,
      serverError,
      validationErrors,
    } = (await Actions.graph.products.getProductCategoryBySlug({
      slug: categoryPath.at(-1)!,
    })) ?? {};

    if (_category?.error || serverError || validationErrors) return notFound();

    selectedCategory = _category?.data;
    _subTree = `${env.CATALOG_ID}/${selectedCategory?.outline}`;
  }
  if (!safeParsedProductListFilterInputsSchema.success) notFound();
  else {
    const _concreteFacet = () => [
      {
        facet: {
          name: "__outline_named",
          label: "Categories",
          facetType: "TERMS",
          terms: safeParsedProductListFilterInputsSchema.data?.filter
            ?.split(",")
            .map(
              (term: string) =>
                ({
                  term: `${catalogId}/${term}`,
                  isSelected: true,
                  label: term.split("___").at(-1),
                }) as GDTO.IFacetTermTypeDTO
            ),
        } as GDTO.ITermFacetDTO,
      },
    ];

    const { data, serverError, validationErrors } =
      (await Actions.graph.products.searchProducts({
        ...safeParsedProductListFilterInputsSchema.data,
        take: safeParsedProductListFilterInputsSchema.data.take || 6,
        skip: safeParsedProductListFilterInputsSchema.data.skip || 0,
        sort:
          safeParsedProductListFilterInputsSchema.data.sort ||
          "lastmodifieddate:desc",
        keyword: searchParams?.keyword ?? undefined,
        facets: safeParsedProductListFilterInputsSchema.data.filter
          ? _concreteFacet()
          : undefined,
        subTree: _subTree,
        priceRange: {
          from: searchParams?.priceFrom,
          to: searchParams?.priceTo,
        },
        brand: searchParams?.brand,
      })) ?? {};

    if (serverError || validationErrors || data?.error)
      redirect({ href: "/500", locale });

    return {
      data,
      serverError,
      validationErrors,
    };
  }
};

const getProductBySlug = async ({
  searchParams,
  slug,
  locale,
}: {
  searchParams: any;
  slug: string;
  locale: "ar" | "en";
}) => {
  const safeParsedProductListFilterInputsSchema = Utils.parseZodSearchParams(
    ProductListFilterInputsSchema,
    searchParams as any
  );
  if (!safeParsedProductListFilterInputsSchema.success) notFound();
  else {
    const {
      data: product,
      validationErrors,
      serverError,
    } = (await Actions.graph.products.getProductBySlug({ slug })) ?? {};

    if (serverError || validationErrors || product?.error)
      redirect({ locale, href: "/500" });

    return {
      data: product,
      serverError,
      validationErrors,
    };
  }
};
const searchRelatedProducts = async ({
  searchParams,
  slug,
  locale,
}: {
  searchParams: any;
  slug: string;
  locale: "ar" | "en";
}) => {
  const safeParsedProductListFilterInputsSchema = Utils.parseZodSearchParams(
    ProductListFilterInputsSchema,
    searchParams as any
  );
  const {
    data: product,
    validationErrors: productValidationErrors,
    serverError: productServerError,
  } = (await Actions.graph.products.getProductBySlug({ slug })) ?? {};

  if (productValidationErrors || productServerError || product?.error)
    redirect({ locale, href: "/500" });

  if (!safeParsedProductListFilterInputsSchema.success) notFound();
  else {
    const {
      data: relatedProducts,
      validationErrors,
      serverError,
    } = (await Actions.graph.products.searchRelatedProducts({
      productId: product?.data?.id!,
    })) ?? {};

    if (serverError || validationErrors || relatedProducts?.error)
      redirect({ locale, href: "/500" });

    return {
      data: relatedProducts,
      serverError,
      validationErrors,
    };
  }
};
const getProductReviews = async ({
  productId,
  locale,
}: {
  productId: string;
  locale: "ar" | "en";
}) => {
  const {
    data: reviews,
    serverError,
    validationErrors,
  } = (await Actions.graph.products.getProductReviews({
    productId,
  })) ?? {};
  if (serverError || validationErrors || reviews?.error)
    redirect({ locale, href: "/500" });

  return {
    data: reviews,
    serverError,
    validationErrors,
  };
};
export const fetchProductsByCategory = async ({
  searchParams,
  locale,
}: {
  searchParams: any;
  locale: "ar" | "en";
}) => {
  const safeParsedProductListFilterInputsSchema = Utils.parseZodSearchParams(
    ProductListFilterInputsSchema,
    searchParams as any
  );
  if (!safeParsedProductListFilterInputsSchema.success) notFound();
  else {
    const _concreteFacet = () => [
      {
        facet: {
          name: "__outline_named",
          label: "Categories",
          facetType: "TERMS",
          terms: safeParsedProductListFilterInputsSchema.data?.filter
            ?.split(",")
            .map(
              (term: string) =>
                ({
                  term: `${catalogId}/${term}`,
                  isSelected: true,
                  label: term.split("___").at(-1),
                }) as GDTO.IFacetTermTypeDTO
            ),
        } as GDTO.ITermFacetDTO,
      },
    ];

    const {
      data: productsData,
      serverError: productsError,
      validationErrors: productsValidationErrors,
    } = (await Actions.graph.products.searchProducts({
      ...safeParsedProductListFilterInputsSchema.data,
      take: safeParsedProductListFilterInputsSchema.data.take || 18,
      skip: safeParsedProductListFilterInputsSchema.data.skip || 0,
      sort:
        safeParsedProductListFilterInputsSchema.data.sort ||
        "lastmodifieddate:desc",
      keyword: searchParams?.keyword ?? undefined,
      facets: safeParsedProductListFilterInputsSchema.data.filter
        ? _concreteFacet()
        : undefined,
      subTree: searchParams?.categoryId
        ? `${catalogId}/${searchParams?.categoryId}`
        : catalogId,
      priceRange: { from: "0" },
    })) ?? {};

    if (productsError || productsValidationErrors || productsData?.error)
      redirect({ locale, href: "/500" });

    return {
      data: productsData,
      serverError: productsError,
      validationErrors: productsValidationErrors,
    };
  }
};
export {
  getProductReviews,
  searchRelatedProducts,
  getProducts,
  getProductBySlug,
};
