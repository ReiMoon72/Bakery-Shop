import { deleteCookie } from "h3";

export async function userLoggingOut(event) {
  deleteCookie(event, "authen_tokens", {
    httpOnly: true,
    secure: process.env.JWT_SECTET === "production",
    sameSite: "lax",
    path: "/",
  });

  return {
    message: "Log out Successful",
  };
}
