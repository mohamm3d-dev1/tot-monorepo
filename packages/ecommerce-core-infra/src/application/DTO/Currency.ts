export interface ICurrencyDTO {
  /**
   *
   * @type {string}
   * @memberof Currency
   */
  code?: string;
  /**
   *
   * @type {string}
   * @memberof Currency
   */
  cultureName?: string;
  /**
   *
   * @type {string}
   * @memberof Currency
   */
  englishName?: string;
  /**
   *
   * @type {string}
   * @memberof Currency
   */
  name?: string;
  /**
   *
   * @type {boolean}
   * @memberof Currency
   */
  isPrimary?: boolean;
  /**
   *
   * @type {number}
   * @memberof Currency
   */
  exchangeRate?: number;
  /**
   *
   * @type {string}
   * @memberof Currency
   */
  symbol?: string;
  /**
   *
   * @type {string}
   * @memberof Currency
   */
  customFormatting?: string;
  /**
   *
   * @type {string}
   * @memberof Currency
   */
  roundingType?: string;
  /**
   *
   * @type {string}
   * @memberof Currency
   */
  midpointRounding?: string;
}
