import { Options } from "../tree/types";

interface CategoryItem {
  id?: string;
  name?: string;
  parentId?: string;
  [key: string]: any;
}

export interface ExtendedOptions extends Options {
  objectData?: any;
}

export const transformToTreeStructure = (
  items: CategoryItem[]
): ExtendedOptions[] => {
  const itemMap: { [key: string]: ExtendedOptions } = {};
  const result: ExtendedOptions[] = [];

  // First pass: Create a map of all items
  items.forEach((item) => {
    itemMap[item.id ?? ""] = {
      value: item.id ?? "",
      label: item.name ?? "",
      children: [],
      objectData: item,
    };
  });

  // Second pass: Build the tree structure
  items.forEach((item) => {
    const node = itemMap[item.id ?? ""];
    if (item.parentId && itemMap[item.parentId]) {
      // If item has a parent, add it to parent's children
      itemMap[item.parentId].children?.push(node);
    } else {
      // If item has no parent, it's a root node
      result.push(node);
    }
  });

  // Third pass: Remove empty children arrays
  const cleanEmptyChildren = (nodes: ExtendedOptions[]): ExtendedOptions[] => {
    return nodes.map((node) => {
      const cleanedNode = { ...node };
      if (cleanedNode.children?.length === 0) {
        delete cleanedNode.children;
      } else if (cleanedNode.children) {
        cleanedNode.children = cleanEmptyChildren(cleanedNode.children);
      }
      return cleanedNode;
    });
  };

  return cleanEmptyChildren(result);
};

export const createOptionMapper = <T extends Record<string, any>>(
  config: {
    returnWholeObject?: boolean;
    valueKey?: keyof T | ((item: T) => any);
    labelKey?: keyof T | ((item: T) => any);
  } = {}
) => {
  const {
    returnWholeObject = false,
    valueKey = "id",
    labelKey = "name",
  } = config;

  return (item: T) => {
    const getValue = () => {
      if (returnWholeObject) return item;
      if (typeof valueKey === "function") return valueKey(item);
      return item?.[valueKey] ?? "";
    };

    const getLabel = () => {
      if (typeof labelKey === "function") return labelKey(item);
      if (returnWholeObject) return item?.name ?? item;
      return item?.[labelKey] ?? "";
    };

    return {
      value: getValue(),
      label: String(getLabel()),
      objectData: item,
    };
  };
};

export const validationErrorsMessage = (
  validationErrors?:
    | Record<string, { _errors?: string[] }>
    | { _errors?: string[] }
): string | undefined => {
  if (!validationErrors) return undefined;

  if (
    "_errors" in validationErrors &&
    Array.isArray(validationErrors._errors)
  ) {
    return validationErrors._errors.join(", ");
  }

  const errors = Object.entries(validationErrors).flatMap(
    ([field, error]: [string, any]) => {
      if (error?._errors && Array.isArray(error._errors)) {
        return error._errors.map((msg: string) => `${field}: ${msg}`);
      }
      return [];
    }
  );

  if (errors.length > 0) return errors.join(", ");

  return undefined;
};
