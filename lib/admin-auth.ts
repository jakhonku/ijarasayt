import "server-only";
import { cookies } from "next/headers";

export const ADMIN_COOKIE = "li_admin";

/** Returns true if the current request carries a valid admin session cookie. */
export async function isAdminAuthenticated(): Promise<boolean> {
  const store = await cookies();
  const token = store.get(ADMIN_COOKIE)?.value;
  const expected = process.env.ADMIN_SESSION_TOKEN;
  return Boolean(token && expected && token === expected);
}

/** Throws if the caller is not an authenticated admin. Use inside server actions. */
export async function assertAdmin(): Promise<void> {
  if (!(await isAdminAuthenticated())) {
    throw new Error("Unauthorized");
  }
}
