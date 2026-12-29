import { headers } from "next/headers";
import { auth } from "../auth";

export const getUserSession = async () => {
  const session = await auth.api.getSession({
    headers: await headers(), // headers containing the user's session token
  });
  return session?.user || null;
};
