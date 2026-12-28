import { readBody, setCookie, createError } from "h3";
import { userSignInService } from "../service/authtication.service.js";

export async function createUserSignUp(event) {
  const body = await readBody(event);

  const { userFullName, userEmail, userPassword } = body;

  //This check if all the fields in sign up / registration are have a value, if not all or one have no value, this will run.
  if (
    typeof userFullName !== "string" ||
    typeof userEmail !== "string" ||
    typeof userPassword !== "string" ||
    !userFullName.trim() ||
    !userEmail.trim() ||
    !userPassword
  ) {
    throw createError({
      statusCode: 400,
      statusMessage: "It required to complete all the field",
    });
  }

  //This will run if the password is less than 8
  if (userPassword.length < 8) {
    throw createError({
      statusCode: 400,
      statusMessage: "Password must be at least 8 characters",
    });
  }

  const cleanName = userFullName.trim();
  const userEmailAddress = userEmail.trim().toLowerCase();

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(userEmailAddress)) {
    throw createError({
      statusCode: 400,
      statusMessage: "Invalid Email",
    });
  }

  try {
    const user = await userSignInService(
      cleanName,
      userEmailAddress,
      userPassword,
    );

    //This set a cookie for the user
    setCookie(event, "authen_tokens", user.jwtTokens, {
      httpOnly: true,
      secure: process.env.JWT_SECTET === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24,
      path: "/",
    });

    return {
      message: "User Sign Up Sucess",
      user: {
        user_id: user.user_id,
        userFullName: user.userFullName,
        userEmail: user.userEmail,
      },
    };
  } catch (error) {
    if (error.message === "EMAIL_EXISTS" || error.code === "ER_DUP_ENTRY") {
      throw createError({
        statusCode: 409,
        statusMessage: "Email already registered",
      });
    }
    throw error;
  }
}
