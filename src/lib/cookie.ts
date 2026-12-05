export const COOKIE_SESION = "sesion";

export const opcionesCookie = (segundos: number) => ({
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: segundos,
});
