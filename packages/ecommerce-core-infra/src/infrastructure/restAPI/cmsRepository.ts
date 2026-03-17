import { Entities, IRepositories, Models, Common } from "../../domain";
export class CmsRepository
  extends IRepositories.IEntityBaseRepository
  implements IRepositories.ICmsRepository
{
  constructor(
    context: IRepositories.IClient,
    storeId?: string,
    catalogId?: string,
    cultureName?: string,
    currencyCode?: string,
    userId?: string
  ) {
    super(context, storeId, catalogId, cultureName, currencyCode, userId);
  }

  getMenu = (
    id: string,
    storeId?: string
  ): Promise<Models.Result<Entities.Menu | undefined>> => {
    return this._context
      .get<Entities.Menu | undefined>({
        segmentPath: this.apiEndpoints.cms.menus.details
          .replace(":storeId", storeId!)
          .replace(":id", id),
      })
      .then((result) => {
        if (result.error) {
          return {
            error: {
              code: "CmsRepository.getMenu",
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.Menu | undefined>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.Menu | undefined>;
        }
      });
  };

  searchMenus = (
    storeId?: string
  ): Promise<Models.Result<Array<Entities.Menu>> | undefined> => {
    return this._context
      .get<Array<Entities.Menu>>({
        segmentPath: this.apiEndpoints.cms.menus.list.replace(
          ":storeId",
          storeId!
        ),
      })
      .then((result) => {
        if (result.error) {
          return {
            error: {
              code: "CmsRepository.searchMenus",
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Array<Entities.Menu>> | undefined;
        } else {
          return {
            data: result.data,
          } as Models.Result<Array<Entities.Menu>> | undefined;
        }
      });
  };

  addMenu = (
    data: Partial<Entities.Menu>,
    storeId?: string
  ): Promise<Models.Result<Entities.Menu | undefined>> => {
    return this._context
      .post<Entities.Menu | undefined>({
        segmentPath: this.apiEndpoints.cms.menus.create.replace(
          ":storeId",
          storeId!
        ),
        data: { ...data, storeId },
      })
      .then((result) => {
        if (result.error) {
          return {
            error: {
              code: "CmsRepository.addMenu",
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.Menu | undefined>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.Menu | undefined>;
        }
      });
  };

  updateMenu = (
    data: Partial<Entities.Menu>,
    storeId?: string
  ): Promise<Models.Result<Entities.Menu | undefined>> => {
    return this._context
      .post<Entities.Menu | undefined>({
        segmentPath: this.apiEndpoints.cms.menus.update.replace(
          ":storeId",
          storeId!
        ),
        data: { ...data, storeId },
      })
      .then((result) => {
        if (result.error) {
          return {
            error: {
              code: "CmsRepository.updateMenu",
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.Menu | undefined>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.Menu | undefined>;
        }
      });
  };

  deleteMenu = (
    id: string,
    storeId?: string
  ): Promise<Models.Result<boolean>> => {
    return this._context
      .delete<boolean>({
        segmentPath: `${this.apiEndpoints.cms.menus.delete.replace(":storeId", storeId!)}${Common.generateQueryString({ listIds: id })}`,
      })
      .then((result) => {
        if (result.error) {
          return {
            error: {
              code: "CmsRepository.deleteMenu",
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<boolean>;
        } else {
          return {
            data: result.data,
          } as Models.Result<boolean>;
        }
      });
  };

  checkMenuName = (
    name: string,
    storeId?: string
  ): Promise<Models.Result<boolean>> => {
    return this._context
      .get<boolean>({
        segmentPath: `${this.apiEndpoints.cms.menus.checkName.replace(":storeId", storeId!)}${Common.generateQueryString({ name })}`,
      })
      .then((result) => {
        if (result.error) {
          return {
            error: {
              code: "CmsRepository.checkMenuName",
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<boolean>;
        } else {
          return {
            data: result.data,
          } as Models.Result<boolean>;
        }
      });
  };

  searchContentItems = (
    filter: Models.SearchContentItemsInputs
  ): Promise<
    Models.Result<Entities.SearchableEntity<Array<Entities.ContentItem>>>
  > => {
    return this._context
      .post<Entities.SearchableEntity<Array<Entities.ContentItem>>>({
        segmentPath: this.apiEndpoints.cms.contentItems.list,
        data: filter,
      })
      .then((result) => {
        if (result.error) {
          return {
            error: {
              code: "CmsRepository.searchContentItems",
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<
            Entities.SearchableEntity<Array<Entities.ContentItem>>
          >;
        } else {
          return {
            data: result.data,
          } as Models.Result<
            Entities.SearchableEntity<Array<Entities.ContentItem>>
          >;
        }
      });
  };
  searchListentries = (
    filter: Models.SearchContentItemsInputs
  ): Promise<
    Models.Result<Entities.SearchableEntity<Array<Entities.ContentItem>>>
  > => {
    return this._context
      .post<Entities.SearchableEntity<Array<Entities.ContentItem>>>({
        segmentPath: this.apiEndpoints.cms.contentItems.searchListentries,
        data: filter,
      })
      .then((result) => {
        if (result.error) {
          return {
            error: {
              code: "CmsRepository.searchListentries",
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<
            Entities.SearchableEntity<Array<Entities.ContentItem>>
          >;
        } else {
          return {
            data: result.data,
          } as Models.Result<
            Entities.SearchableEntity<Array<Entities.ContentItem>>
          >;
        }
      });
  };

  deleteContentItem = (id: string): Promise<Models.Result<boolean>> => {
    return this._context
      .delete<boolean>({
        segmentPath: `${this.apiEndpoints.cms.contentItems.delete}${Common.generateQueryString({ ids: id })}`,
      })
      .then((result) => {
        if (result.error) {
          return {
            error: {
              code: "CmsRepository.deleteContentItem",
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<boolean>;
        } else {
          return {
            data: result.data,
          } as Models.Result<boolean>;
        }
      });
  };

  updateContentItem = (
    data: Partial<Entities.ContentItem>
  ): Promise<Models.Result<Entities.ContentItem | undefined>> => {
    return this._context
      .post<Entities.ContentItem | undefined>({
        segmentPath: this.apiEndpoints.cms.contentItems.update,
        data: data,
      })
      .then((result) => {
        if (result.error) {
          return {
            error: {
              code: "CmsRepository.updateContentItem",
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.ContentItem | undefined>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.ContentItem | undefined>;
        }
      });
  };

  addContentItem = (data: {
    description: string;
    name: string;
    folderId: string;
    dynamicProperties: Array<Partial<Entities.DynamicProperty>>;
  }): Promise<Models.Result<Entities.ContentItem | undefined>> => {
    return this._context
      .post<Entities.ContentItem | undefined>({
        segmentPath: this.apiEndpoints.cms.contentItems.create,
        data: data,
      })
      .then((result) => {
        if (result.error) {
          return {
            error: {
              code: "CmsRepository.addContentItem",
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.ContentItem | undefined>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.ContentItem | undefined>;
        }
      });
  };
  addContentPlaces = (
    data: Partial<Entities.ContentPlace>
  ): Promise<Models.Result<Entities.ContentPlace | undefined>> => {
    return this._context
      .post<Entities.ContentPlace | undefined>({
        segmentPath: this.apiEndpoints.cms.placeholders.add,
        data: data,
      })
      .then((result) => {
        if (result.error) {
          return {
            error: {
              code: "CmsRepository.addContentPlaces",
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.ContentPlace | undefined>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.ContentPlace | undefined>;
        }
      });
  };
  updateContentPlaces = (
    data: Partial<Entities.ContentPlace>
  ): Promise<Models.Result<Entities.ContentPlace | undefined>> => {
    return this._context
      .put<Entities.ContentPlace | undefined>({
        segmentPath: this.apiEndpoints.cms.placeholders.update,
        data: data,
      })
      .then((result) => {
        if (result.error) {
          return {
            error: {
              code: "CmsRepository.updateContentPlaces",
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.ContentPlace | undefined>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.ContentPlace | undefined>;
        }
      });
  };
  searchContentPlacesListentries = (
    filter: Models.SearchContentItemsInputs
  ): Promise<
    Models.Result<Entities.SearchableEntity<Array<Entities.ContentItem>>>
  > => {
    return this._context
      .post<Entities.SearchableEntity<Array<Entities.ContentItem>>>({
        segmentPath: this.apiEndpoints.cms.placeholders.searchListentries,
        data: filter,
      })
      .then((result) => {
        if (result.error) {
          return {
            error: {
              code: "CmsRepository.searchContentPlacesListentries",
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<
            Entities.SearchableEntity<Array<Entities.ContentPlace>>
          >;
        } else {
          return {
            data: result.data,
          } as Models.Result<
            Entities.SearchableEntity<Array<Entities.ContentPlace>>
          >;
        }
      });
  };
  deleteContentPlace = (id: string): Promise<Models.Result<boolean>> => {
    return this._context
      .delete<boolean>({
        segmentPath: `${this.apiEndpoints.cms.placeholders.delete}${Common.generateQueryString({ ids: id })}`,
      })
      .then((result) => {
        if (result.error) {
          return {
            error: {
              code: "CmsRepository.deleteContentPlace",
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<boolean>;
        } else {
          return {
            data: result.data,
          } as Models.Result<boolean>;
        }
      });
  };
  createContentPublications = (
    data: Partial<Entities.ContentPublication>
  ): Promise<Models.Result<Entities.ContentPublication | undefined>> => {
    return this._context
      .post<Entities.ContentPublication | undefined>({
        segmentPath: this.apiEndpoints.cms.publications.create,
        data,
      })
      .then((result) => {
        if (result.error) {
          return {
            error: {
              code: "CmsRepository.createContentPublications",
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.ContentPublication | undefined>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.ContentPublication | undefined>;
        }
      });
  };
  updateContentPublication = (
    data: Partial<Entities.ContentPublication>
  ): Promise<Models.Result<Entities.ContentPublication | undefined>> => {
    return this._context
      .put<Entities.ContentPublication | undefined>({
        segmentPath: this.apiEndpoints.cms.publications.update,
        data,
      })
      .then((result) => {
        if (result.error) {
          return {
            error: {
              code: "CmsRepository.updateContentPublication",
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.ContentPublication | undefined>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.ContentPublication | undefined>;
        }
      });
  };
  deleteContentPublications = (id: string): Promise<Models.Result<boolean>> => {
    return this._context
      .delete<boolean>({
        segmentPath: `${this.apiEndpoints.cms.publications.delete}${Common.generateQueryString({ ids: id })}`,
      })
      .then((result) => {
        if (result.error) {
          return {
            error: {
              code: "CmsRepository.deleteContentPublications",
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<boolean>;
        } else {
          return {
            data: result.data,
          } as Models.Result<boolean>;
        }
      });
  };
  searchContentPublication = (
    filter: Models.SearchContentPublicationInputs
  ): Promise<
    Models.Result<Entities.SearchableEntity<Array<Entities.ContentPublication>>>
  > => {
    return this._context
      .post<Entities.SearchableEntity<Array<Entities.ContentPublication>>>({
        segmentPath: this.apiEndpoints.cms.publications.list,
        data: filter,
      })
      .then((result) => {
        if (result.error) {
          return {
            error: {
              code: "CmsRepository.searchContentPublication",
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<
            Entities.SearchableEntity<Array<Entities.ContentPublication>>
          >;
        } else {
          return {
            data: result.data,
          } as Models.Result<
            Entities.SearchableEntity<Array<Entities.ContentPublication>>
          >;
        }
      });
  };
}
