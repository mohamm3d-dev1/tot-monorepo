"use client";
import { signIn, useSession } from "next-auth/react";
import { useEffect } from "react";
import { Actions } from "@tot/core";

export const AnonymousSessionProvider = () => {
  const { status } = useSession();

  const getAnonymousUser = async () => {
    const { data: userData } = (await Actions.graph.account.getCurrentUser()) ?? {};

    await signIn("default", {
      user: JSON.stringify(userData?.data),
      redirect: false,
    });
  };

  useEffect(() => {
    if (status === "unauthenticated") getAnonymousUser();
  }, [status]);

  return null;
};
