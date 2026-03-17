import { Entities } from "../../domain";
import { Utils } from "../common";
import { IAssociationService } from "../contracts";
import { SearchProductAssociationsFilterInputs } from "../models";
import { Contracts, DTO } from "../types";

export class AssociationServices extends IAssociationService {
     protected setContext() {
        this._context = new this._repos.AssociationRepository(
          this._client,
          this._configurations.selectedStoreId,
          this._configurations.selectedCatalogId,
          Utils.convertEnumToStr(this._configurations.defaultCultureName),
          Utils.convertEnumToStr(this._configurations.defaultCurrency),
          this._configurations.user?.id,
        );
      }

      searchProductAssociations(
          filter: SearchProductAssociationsFilterInputs,
        ): Promise<Contracts.Result<DTO.ISearchableDTO<Array<DTO.IProductAssociationDTO>> | undefined>> {
          return this._context.searchProductAssociations(filter).then(result => {
            if (result.error) {
              return {
                error: {
                  code: 'AssociationServices.searchProductAssociations',
                  message: result.error?.message,
                  trace: [result.error],
                },
              } as Contracts.Result<DTO.ISearchableDTO<Array<DTO.IProductAssociationDTO>> | undefined>;
            } else {
              return { data: result.data } as Contracts.Result<DTO.ISearchableDTO<Array<DTO.IProductAssociationDTO>> | undefined>;
            }
          });
        }

        addAssociation(data: Partial<DTO.IProductAssociationDTO>): Promise<Contracts.Result<boolean>> {
            return this._context.addAssociation(data as Partial<Entities.ProductAssociation>).then(result => {
              if (result.error) {
                return {
                  error: {
                    code: 'AssociationServices.addAssociation',
                    message: result.error?.message,
                    trace: [result.error],
                  },
                } as Contracts.Result<boolean>;
              } else {
                return { data: result.data } as Contracts.Result<boolean>;
              }
            });
          }

          
            deleteAssociation(id: string): Promise<Contracts.Result<boolean>> {
              return this._context.deleteAssociation(id).then(result => {
                if (result.error) {
                  return {
                    error: {
                      code: 'AssociationService.deleteAssociation',
                      message: result.error?.message,
                      trace: [result.error],
                    },
                  } as Contracts.Result<boolean>;
                } else {
                  return { data: result.data } as Contracts.Result<boolean>;
                }
              });
            }

}