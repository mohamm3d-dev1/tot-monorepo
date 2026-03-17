export interface IConnectTokenDTO {
  accessToken: string;
  tokenType: string;
  idToken?: string;
  refreshToken?: string;
  expiresIn: number;
}
