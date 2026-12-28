import { setCookie, readBody, createError } from "h3";
import { userLoginAccount } from "../service/UserLogging.service";

export async function userLogin(event) {
  const body = await readBody(event);

  const { userEmail, userPassword } = body;

  if (
    typeof userEmail !== "string" ||
    typeof userPassword !== "string" ||
    !userEmail.trim() ||
    !userPassword
  ) {
    throw createError({
      statusCode: 400,
      statusMessage: "Email and Password are required to enter.",
    });
  }

  const emailClear = userEmail.trim().toLowerCase();

  try {
    const userRole = await userLoginAccount(emailClear, userPassword);

    setCookie(event, "authen_tokens", userRole.jwtAuth, {
      httpOnly: true,
      secure: process.env.JWT_SECRET === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24,
      path: "/",
    });

    return {
      message: "Login Sucessfull",
      userRole: {
        user_id: userRole.user_id,
        userFullName: userRole.userFullName,
        userEmail: userRole.userEmail,
        role: userRole.role,
      },
    };
  } catch (error) {
    if (error.message === "INVALID_CREDENTIALS") {
      throw createError({
        statusCode: 401,
        statusMessage: "Invalid email or password",
      });
    }

    console.error("LOGIN ERROR:", error);

    throw createError({
      statusCode: 500,
      statusMessage: "Internal Server Error",
    });
  }
}
