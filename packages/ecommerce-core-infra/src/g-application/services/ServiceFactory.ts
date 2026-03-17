import { IServiceFactory } from '../contracts';
import { AccountServices } from './AccountServices';
import { ProductServices } from './ProductServices';
import { FulfillmentCenterServices } from './FulfillmentCenterServices';
import { CartServices } from './CartServices';
import { CheckoutService } from './CheckoutServices';
import { OrderServices } from './OrderServices';
import { PaymentServices } from './PaymentServices';
import { IntegrationServices } from './IntegrationServices';
import { CouponService } from './CouponService';
import { StoreServices } from './StoreServices';
import { MenuServices } from './MenuServices';
import { DynamicContentServices } from './DynamicContentServices';

import { CategoryServices } from './CategoryServices';
import { PromotionServices } from './PromotionServices';

export class ServiceFactory extends IServiceFactory<ServiceFactory> {
  registerPromotionServices(): ServiceFactory {
     this.promotionService = new PromotionServices(
       this._configurations,
       this._repositories,
       this._clientInstance
     );
     return this;
  }
 
  registerProductServices(): ServiceFactory {
    this.productServices = new ProductServices(this._configurations, this._repositories, this._clientInstance);
    return this;
  }

  registerAccountServices(): ServiceFactory {
    this.accountServices = new AccountServices(this._configurations, this._repositories, this._clientInstance);
    return this;
  }

  registerFulfillmentCenterServices(): ServiceFactory {
    this.fulfillmentCenterServices = new FulfillmentCenterServices(
      this._configurations,
      this._repositories,
      this._clientInstance,
    );
    return this;
  }

  registerCartServices(): ServiceFactory {
    this.cartServices = new CartServices(this._configurations, this._repositories, this._clientInstance);
    this.checkoutServices = new CheckoutService(this._configurations, this._repositories, this._clientInstance);
    this.orderServices = new OrderServices(this._configurations, this._repositories, this._clientInstance);
    return this;
  }

  registerPaymentServices(): ServiceFactory {
    this.paymentServices = new PaymentServices(this._configurations, this._repositories, this._clientInstance);
    return this;
  }

  registerIntegrationServices(): ServiceFactory {
    this.integrationServices = new IntegrationServices(this._configurations, this._repositories, this._clientInstance);
    return this;
  }
  registerCouponServices(): ServiceFactory {
    this.couponService = new CouponService(this._configurations, this._repositories, this._clientInstance);
    return this;
  }
  registerStoreServices(): ServiceFactory {
    this.storeService = new StoreServices(this._configurations, this._repositories, this._clientInstance);
    return this;
  }
  registerMenuServices(): ServiceFactory {
    this.menuService = new MenuServices(this._configurations, this._repositories, this._clientInstance);
    return this;
  }
  registerCategoryServices(): ServiceFactory {
    this.categoryService = new CategoryServices(this._configurations, this._repositories, this._clientInstance);
    return this;
  }
  registerDynamicContentServices(): ServiceFactory {
    this.dynamicContentServices = new DynamicContentServices(
      this._configurations,
      this._repositories,
      this._clientInstance,
    );
    return this;
  }
   registerOrderServices(): ServiceFactory {
    this.orderServices = new OrderServices(this._configurations, this._repositories, this._clientInstance);
    return this;
  }
}
