import { ProductAssociation, SearchableEntity } from "../entities";
import { Result, SearchProductAssociationsFilterInputs } from "../models";
import { IEntityBaseRepository } from "./EntityBaseRepository";

export interface IAssociationRepository extends IEntityBaseRepository{
    searchProductAssociations: (filter:SearchProductAssociationsFilterInputs) => Promise<Result<SearchableEntity<Array<ProductAssociation>>| undefined >>;
    
    addAssociation:(data:Partial<ProductAssociation>) => Promise<Result<boolean>>;

    deleteAssociation: (id: string) => Promise<Result<boolean>>;

}