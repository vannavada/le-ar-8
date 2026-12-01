import { cookies } from "next/headers";
import { getToken } from "next-auth/jwt";
import { redirect } from "next/navigation";

// Reads the next-auth JWT directly from the request cookies — reliable in
// Next.js 14 App Router where getServerSession may not forward cookies.
async function getAuthToken() {
  const cookieStore = cookies();
  const cookieHeader = cookieStore
    .getAll()
    .map((c) => `${c.name}=${c.value}`)
    .join("; ");

  return getToken({
    req: {
      headers: { cookie: cookieHeader },
      cookies: Object.fromEntries(
        cookieStore.getAll().map((c) => [c.name, c.value])
      ),
    } as Parameters<typeof getToken>[0]["req"],
    secret: process.env.NEXTAUTH_SECRET!,
  });
}

/** Page guard for authoring screens: EDITOR or ADMIN. */
export async function requireEditor() {
  const token = await getAuthToken();
  if (!token) redirect("/auth/signin");

  const role = token.role as string | undefined;
  if (role !== "EDITOR" && role !== "ADMIN") redirect("/");

  return token;
}

/** Page guard for governance screens (editors author, admins govern): ADMIN only. */
export async function requireAdmin() {
  const token = await getAuthToken();
  if (!token) redirect("/auth/signin");

  if ((token.role as string | undefined) !== "ADMIN") redirect("/");

  return token;
}
