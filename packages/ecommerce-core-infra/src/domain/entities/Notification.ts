import { Attachment } from './Attachment';
import { AuditableEntity } from './AuditableEntity';
import { TenantIdentity } from './TenantIdentity';

export type Notification = AuditableEntity & {
  /**
   *
   * @type {string}
   * @memberof Notification
   */
  from?: string;
  /**
   *
   * @type {string}
   * @memberof Notification
   */
  to?: string;
  /**
   *
   * @type {string}
   * @memberof Notification
   */
  cc?: string;
  /**
   *
   * @type {string}
   * @memberof Notification
   */
  bcc?: string;
  /**
   *
   * @type {string}
   * @memberof Notification
   */
  subject?: string;
  /**
   *
   * @type {string}
   * @memberof Notification
   */
  body?: string;
  /**
   *
   * @type {Array<Attachment>}
   * @memberof Notification
   */
  attachments?: Array<Attachment>;
  /**
   *
   * @type {string}
   * @memberof Notification
   */
  readonly kind?: string;
  /**
   *
   * @type {string}
   * @memberof Notification
   */
  readonly type?: string;
  /**
   *
   * @type {TenantIdentity}
   * @memberof Notification
   */
  tenantIdentity?: TenantIdentity;
  /**
   *
   * @type {string}
   * @memberof Notification
   */
  notificationId?: string;
  /**
   *
   * @type {string}
   * @memberof Notification
   */
  notificationType?: string;
  /**
   *
   * @type {number}
   * @memberof Notification
   */
  sendAttemptCount?: number;
  /**
   *
   * @type {number}
   * @memberof Notification
   */
  maxSendAttemptCount?: number;
  /**
   *
   * @type {string}
   * @memberof Notification
   */
  lastSendError?: string;
  /**
   *
   * @type {Date}
   * @memberof Notification
   */
  lastSendAttemptDate?: Date;
  /**
   *
   * @type {Date}
   * @memberof Notification
   */
  sendDate?: Date;
  /**
   *
   * @type {string}
   * @memberof Notification
   */
  languageCode?: string;
  /**
   *
   * @type {'Pending' | 'Sent' | 'Error'}
   * @memberof Notification
   */
  status?: 'Pending' | 'Sent' | 'Error';
  /**
   *
   * @type {string}
   * @memberof Notification
   */
  id?: string;
};
