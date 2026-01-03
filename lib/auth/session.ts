import { getAuthCookie } from "./cookies";
import { verifyToken, JWTPayload } from "./jwt";

/**
 * Get the current user session from the auth cookie
 * Returns null if not authenticated
 */
export async function getSession(): Promise<JWTPayload | null> {
  const token = await getAuthCookie();

  if (!token) {
    return null;
  }

  return verifyToken(token);
}

/**
 * Require authentication - throws if not authenticated
 * Use this in API routes and server components
 */
export async function requireAuth(): Promise<JWTPayload> {
  const session = await getSession();

  if (!session) {
    throw new Error("Unauthorized");
  }

  return session;
}
