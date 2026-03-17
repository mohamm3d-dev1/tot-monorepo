import axios, { AxiosError, AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';

import { IRepositories, Models } from '../../domain';

export class RestApiClient extends IRepositories.IClient<AxiosInstance> {
  readonly _context: AxiosInstance;

  constructor(uri: string, token?: string) {
    super(uri, token);

    this._context = token ? this.setupBearerClient(uri, token) : this.setupPublicClient(uri);
    //Un comment to log all axios calls
    // this.logAxiosCalls();
  }

  logAxiosCalls() {
    this._context.interceptors.request.use(request => {
      console.log('Axios Request ----->', JSON.stringify(request, null, 2));
      return request;
    });
    axios.interceptors.response.use(response => {
      console.log('Axios Response ----->', JSON.stringify(response, null, 2));
      return response;
    });
  }

  setupBearerClient(domain: string, token: string): AxiosInstance {
    let _axiosInstance = axios.create({
      baseURL: domain,
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json; charset=utf-8',
      },
    });
    return _axiosInstance;
  }

  setupPublicClient(domain: string): AxiosInstance {
    let _axiosInstance = axios.create({
      baseURL: domain,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
      },
    });
    return _axiosInstance;
  }

  get<T = any>(options: any): Promise<Models.Result<T>> {
    const { segmentPath, ...others } = options;
    const url = `${this.uri}/${segmentPath}`;
    return this._context
      .get<any, AxiosResponse<T, any>, any>(url, others)
      .then(
        (res: AxiosResponse<T>) => {
          return { data: res.status === 204 ? true : res.data, status: res.status } as Models.Result<T>;
        },
        (err: AxiosError) => {
          return {
            status: err.status,
            error: {
              code: 'AXIOS_GET_ERROR',
              message: 'axios request error',
              trace: [
                { message: 'RESPONSE_DATA', code: 'AXIOS_GET_ERROR_RESPONSE', exception: err.response?.data },
                { message: err.message, code: err.code?.toString(), exception: err.isAxiosError ? undefined : err },
              ],
            },
          } as Models.Result<T>;
        },
      )
      .catch(exp => {
        return {
          status: exp?.status ?? 500,
          error: {
            code: 'AXIOS_GET_ERROR',
            message: 'axios exception',
            trace: [{ code: 'AXIOS_GET_ERROR', message: exp }],
          },
        } as Models.Result<T>;
      });
  }

  post<T = any>(options: any): Promise<Models.Result<T>> {
    const { segmentPath, data, config }: { segmentPath: string; data: T; config?: AxiosRequestConfig<T> } = options;
    const url = `${this.uri}/${segmentPath}`;
    return this._context
      .post(url, data, config)
      .then(
        res => {
          return { data: res.status === 204 ? true : res.data, status: res.status } as Models.Result<T>;
        },
        (err: AxiosError) => {
          return {
            status: err.status,
            error: {
              code: 'AXIOS_POST_ERROR',
              message: 'axios request error',
              trace: [
                { message: 'RESPONSE_DATA', code: 'AXIOS_POST_ERROR_RESPONSE', exception: err.response?.data },
                { message: err.message, code: err.code?.toString(), exception: err.isAxiosError ? undefined : err },
              ],
            },
          } as Models.Result<T>;
        },
      )
      .catch(exp => {
        return {
          status: exp?.status ?? 500,
          error: {
            code: 'AXIOS_POST_ERROR',
            message: 'axios exception',
            trace: [{ code: 'AXIOS_POST_ERROR', message: exp }],
          },
        } as Models.Result<T>;
      });
  }

  put<T = any>(options: any): Promise<Models.Result<T>> {
    const { segmentPath, data, config }: { segmentPath: string; data: T; config?: AxiosRequestConfig<T> } = options;
    const url = `${this.uri}/${segmentPath}`;
    return this._context
      .put(url, data, config)
      .then(
        res => {
          return { data: res.status === 204 ? true : res.data, status: res.status } as Models.Result<T>;
        },
        (err: AxiosError) => {
          return {
            status: err.status,
            error: {
              code: 'AXIOS_PUT_ERROR',
              message: 'axios request error',
              trace: [
                { message: 'RESPONSE_DATA', code: 'AXIOS_PUT_ERROR_RESPONSE', exception: err.response?.data },
                { message: err.message, code: err.code?.toString(), exception: err.isAxiosError ? undefined : err },
              ],
            },
          } as Models.Result<T>;
        },
      )
      .catch(exp => {
        return {
          status: exp?.status ?? 500,
          error: {
            code: 'AXIOS_PUT_ERROR',
            message: 'axios exception',
            trace: [{ code: 'AXIOS_PUT_ERROR', message: exp }],
          },
        } as Models.Result<T>;
      });
  }

  delete<T = any>(options: any): Promise<Models.Result<T>> {
    const { segmentPath, ...others } = options;
    const url = `${this.uri}/${segmentPath}`;
    return this._context
      .delete<any, AxiosResponse<T, any>, any>(url, others)
      .then(
        (res: AxiosResponse<T>) => {
          return { data: res.status === 204 ? true : res.data, status: res.status } as Models.Result<T>;
        },
        (err: AxiosError) => {
          return {
            status: err.status,
            error: {
              code: 'AXIOS_DELETE_ERROR',
              message: 'axios request error',
              trace: [
                { message: 'RESPONSE_DATA', code: 'AXIOS_DELETE_ERROR_RESPONSE', exception: err.response?.data },
                { message: err.message, code: err.code?.toString(), exception: err.isAxiosError ? undefined : err },
              ],
            },
          } as Models.Result<T>;
        },
      )
      .catch(exp => {
        return {
          status: exp?.status ?? 500,
          error: {
            code: 'AXIOS_DELETE_ERROR',
            message: 'axios exception',
            trace: [{ code: 'AXIOS_DELETE_ERROR', message: exp }],
          },
        } as Models.Result<T>;
      });
  }
}
