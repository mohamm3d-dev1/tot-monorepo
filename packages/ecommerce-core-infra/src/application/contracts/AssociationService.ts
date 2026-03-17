import { IBaseService } from "./BaseService";
import { DTO, Models } from "../types";
import { Result } from "./Result";
import { IRepositories } from "../../domain";

export abstract class IAssociationService extends IBaseService<IRepositories.IAssociationRepository>{
    abstract searchProductAssociations(
        filter: Models.SearchProductAssociationsFilterInputs,
      ): Promise<Result<DTO.ISearchableDTO<Array<DTO.IProductAssociationDTO>> | undefined>>;

    abstract addAssociation(data:Partial<DTO.IProductAssociationDTO>): Promise<Result<boolean>>;

      abstract deleteAssociation(id: string): Promise<Result<boolean>>;

}