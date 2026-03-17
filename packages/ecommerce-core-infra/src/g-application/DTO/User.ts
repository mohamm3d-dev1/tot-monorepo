import { GDTO } from "src/graph";

export interface IUserDTO {
  id: string;
  userName: string;
  email?: string;
  emailConfirmed: boolean;
  firstName?: string;
  lastName?: string;
  forcePasswordChange: boolean;
  isAdministrator: boolean;
  lockedState: boolean;
  lockoutEnabled: boolean;
  lockoutEnd?: Date;
  memberId?: string;
  passwordExpired: boolean;
  phoneNumber?: string;
  photoUrl?: string;
  accessFailedCount: number;
  twoFactorEnabled: boolean;
  phoneNumberConfirmed?: boolean;
  userType?: string;
  securityStamp?: string;
  roles?: Array<IRole>;
   fulfillmentCenter?: GDTO.IFulfillmentCenterDTO
}
interface IRole {
  description?: string;
  id: string;
  name: string;
  normalizedName: string;
  permissions: Array<string>;
}
