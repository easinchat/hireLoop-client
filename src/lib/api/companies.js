import { serverFetch } from "../core/server";
import { getUserSession } from "../core/session";

export const getLoggedInRecruiterCompany = async () => {
  const user = await getUserSession();
  console.log(user);

  if (!user?.id) {
    return null;
  }

  return serverFetch(
    `/api/my/companies?recruiterId=${encodeURIComponent(user.id)}`,
  );
};
