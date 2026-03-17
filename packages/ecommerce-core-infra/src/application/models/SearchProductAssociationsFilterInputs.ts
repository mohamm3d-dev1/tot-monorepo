import { HasPaginationInputs } from "./HasPaginationInputs";
import { HasResponseGroupInputs } from "./HasResponseGroupInputs";

export type SearchProductAssociationsFilterInputs = Partial<HasPaginationInputs  & HasResponseGroupInputs & {
    tags: Array<string>;
    associatedObjectIds: Array<string>;
    objectType:string;
    objectTypes: Array<string>;
    keyword: string,
    searchPhrase: string,
    languageCode: string,
    group: string;
    objectIds: Array<string>;
}>;