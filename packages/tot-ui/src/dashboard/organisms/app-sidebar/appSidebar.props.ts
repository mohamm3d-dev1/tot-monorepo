export interface IMenuDataType {
  title: string;
  icon?: string;
  activeIcon?: string;
  link?: string;
  matcher?: string;
  children?: Array<IMenuDataType>;
  allowedRoles?: Array<string>;
}
