export interface IDomainSecurityConfiguration {
    isAnonymous?: boolean;
    clientCredentials?: {
        id: string;
        secret: string;
    };
}

export interface IDomainConfiguration extends IDomainSecurityConfiguration {}