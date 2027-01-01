import { fetchUsernameDatabase } from "../service/FetchUser.service.js";
import { getCookie, createError } from "h3";

export async function getFetchUsernameUser(event) {
  const tokens = getCookie(event, "authen_tokens");

  if (!tokens) {
    throw createError({
      statusCode: 401,
      statusMessage: "You are not logged in.",
    });
  }

  try {
    const user = await fetchUsernameDatabase(tokens);

    return {
      message: "User information retrieved successfully",
      user,
    };
  } catch (error) {
    if (
      error.message === "INVALID_TOKEN" ||
      error.message === "USER_NOT_FOUND"
    ) {
      throw createError({
        statusCode: 401,
        statusMessage: "Invalid or expired session.",
      });
    }

    console.error("FETCH USER ERROR:", error);

    throw createError({
      statusCode: 500,
      statusMessage: "Internal Server Error",
    });
  }
}
