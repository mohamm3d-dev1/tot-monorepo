"use server";

import { cache } from "react";

import { GDTO } from "../../../../graph";

import { client } from "../client";
import { Schema } from "./schema";

export const signUp = client
  .metadata({ module: "Account", action: "signUp" })
  .inputSchema(Schema.signUp)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { email, password, firstName, lastName, phoneNumber } = parsedInput;
    return _context.accountServices?.requestContactRegistration(
      email,
      password,
      firstName,
      lastName,
      undefined,
      phoneNumber
    );
  });

export const checkEmailUniqueness = client
  .metadata({ module: "Account", action: "checkEmailUniqueness" })
  .inputSchema(Schema.checkEmailUniqueness)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    return _context.accountServices?.checkEmailUniqueness(parsedInput);
  });

export const login = client
  .metadata({ module: "Account", action: "signloginUp" })
  .inputSchema(Schema.login)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { email, password } = parsedInput;
    const result = await _context.accountServices?.login(email, password);
    return result;
  });

export const refreshToken = client
  .metadata({ module: "Account", action: "refreshToken" })
  .inputSchema(Schema.refreshToken)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const result =
      await _context.accountServices?.getTokenByRefreshToken(parsedInput);
    return result;
  });

export const getCurrentUser = client
  .metadata({ module: "Account", action: "getCurrentUser" })
  .inputSchema(Schema.getCurrentUser)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    return _context.accountServices?.getCurrentUser();
  });

export const getContactDetails = client
  .metadata({ module: "Account", action: "getContactDetails" })
  .inputSchema(Schema.getContactDetails)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    return _context.accountServices?.getContact(parsedInput);
  });

export const updateContact = client
  .metadata({ module: "Account", action: "updateContact" })
  .inputSchema(Schema.updateContactInput)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { email, id, firstName, lastName, birthDate, phone } = parsedInput;

    const updateContactStatus = await _context.accountServices?.updateContact(
      id,
      firstName,
      lastName,
      phone,
      email,
      birthDate
    );

    return updateContactStatus;
  });

export const changePassword = client
  .metadata({ module: "Account", action: "changePassword" })
  .inputSchema(Schema.changePassword)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { id, currentPassword, newPassword } = parsedInput;
    return _context.accountServices?.changeLoggedInUserPassword(
      currentPassword,
      newPassword,
      id
    );
  });

export const getMyAddresses = client
  .metadata({ module: "Account", action: "getMyAddresses" })
  .inputSchema(Schema.getMyAddress)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { first, after, sort } = parsedInput || {};
    return _context.accountServices?.getMyAddresses(after, first, sort);
  });

export const deleteMyAddress = client
  .metadata({ module: "Account", action: "deleteMyAddress" })
  .inputSchema(Schema.deleteMyAddress)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { memberId, address } = parsedInput || {};
    const response = await _context.accountServices?.deleteMemberAddress(
      memberId,
      address as GDTO.IMemberAddressDTO
    );
    return response;
  });

export const addMyAddress = client
  .metadata({ module: "Account", action: "addMyAddress" })
  .inputSchema(Schema.addMyAddress)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { memberId, address } = parsedInput || {};
    const response = await _context.accountServices?.addMemberAddress(
      memberId,
      address as GDTO.IMemberAddressDTO
    );
    return response;
  });

export const updateMyAddress = client
  .metadata({ module: "Account", action: "updateMyAddress" })
  .inputSchema(Schema.updateMyAddress)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { memberId, address } = parsedInput || {};
    const response = await _context.accountServices?.updateMemberAddress(
      memberId,
      address as GDTO.IMemberAddressDTO
    );
    return response;
  });

export const requestPasswordReset = client
  .metadata({ module: "Account", action: "requestPasswordReset" })
  .inputSchema(Schema.requestPasswordReset)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { email, state, prefixLocale } = parsedInput || {};
    return _context.accountServices?.requestPasswordReset(
      email,
      state,
      prefixLocale
    );
  });

export const requestDefaultWishlist = client
  .metadata({ module: "Account", action: "requestDefaultWishlist" })
  .inputSchema(Schema.requestDefaultWishlist)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    return _context.accountServices?.requestDefaultWishlist();
  });

export const addWishlistItem = client
  .metadata({ module: "Account", action: "addWishlistItem" })
  .inputSchema(Schema.addWishlistItem)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { listId, productId, quantity } = parsedInput;
    const response = await _context.accountServices?.addWishlistItem(
      listId,
      productId,
      quantity
    );
    return response;
  });

export const removeProductFromWishlist = client
  .metadata({ module: "Account", action: "removeProductFromWishlist" })
  .inputSchema(Schema.deleteWishlistItem)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { listId, productId } = parsedInput;
    const response = await _context.accountServices?.removeProductFromWishlist(
      listId,
      productId
    );
    return response;
  });

export const getDefaultWishlist = cache(
  client
    .metadata({ module: "Account", action: "getDefaultWishlist" })
    .inputSchema(Schema.getDefaultWishlist)
    .action(async ({ parsedInput, ctx: { _context, selectedInventory } }) => {
      return _context.accountServices?.getDefaultWishlist(
        selectedInventory?.id
      );
    })
);

export const addProductReview = cache(
  client
    .metadata({ module: "Account", action: "addProductReview" })
    .inputSchema(Schema.addProductReview)
    .action(async ({ parsedInput, ctx: { _context } }) => {
      const {
        userName,
        entityId,
        entityName,
        title,
        review,
        rating,
        pathName,
      } = parsedInput;
      const response = await _context.accountServices?.createReview(
        userName,
        entityId,
        "Product",
        entityName,
        title,
        review,
        rating
      );

      return response;
    })
);

export const addOrderReview = cache(
  client
    .metadata({ module: "Account", action: "addOrderReview" })
    .inputSchema(Schema.addOrderReview)
    .action(async ({ parsedInput, ctx: { _context } }) => {
      const {
        userName,
        entityId,
        entityName,
        title,
        review,
        rating,
        pathName,
      } = parsedInput;
      const response = await _context.accountServices?.createReview(
        userName,
        entityId,
        "TotPlatform.OrdersModule.Core.Model.CustomerOrder",
        entityName,
        title,
        review,
        rating
      );

      return response;
    })
);

export const getCustomerOrders = cache(
  client
    .metadata({ module: "Account", action: "getCustomerOrders" })
    .inputSchema(Schema.getCustomerOrders)
    .action(async ({ parsedInput, ctx: { _context } }) => {
      const { take, filter, skip, sort } = parsedInput ?? {};
      return _context.accountServices?.getCustomerOrders(
        filter,
        sort,
        skip?.toString(),
        take
      );
    })
);

export const getOrderDetails = cache(
  client
    .metadata({ module: "Account", action: "getOrderDetails" })
    .inputSchema(Schema.getOrderDetails)
    .action(async ({ parsedInput, ctx: { _context } }) => {
      const { id, number, type } = parsedInput;
      return _context.accountServices?.getOrderDetails(number, type, id);
    })
);

export const signUpWithOrganization = client
  .metadata({ module: "Account", action: "signUpWithOrganization" })
  .inputSchema(Schema.signUpWithOrganization)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const {
      email,
      password,
      firstName,
      lastName,
      organizationName,
      phoneNumber,
    } = parsedInput;
    return _context.accountServices?.requestContactWithOrganizationRegistration(
      email,
      password,
      firstName,
      lastName,
      organizationName,
      undefined,
      phoneNumber
    );
  });
