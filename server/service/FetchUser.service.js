import jwt from "jsonwebtoken";
import { getUsername } from "../model/FetchUserName.model.js";

export async function fetchUsernameDatabase(token) {
  const config = useRuntimeConfig();

  let tokenDecoded;

  try {
    tokenDecoded = jwt.verify(token, config.jwtSecret);
  } catch (error) {
    throw new Error("INVALID_TOKEN");
  }

  const userNameFetch = await getUsername(tokenDecoded.id);

  if (!userNameFetch) {
    throw new Error("USER_NOT_FOUND");
  }

  return {
    user_id: userNameFetch.user_id,
    userFullname: userNameFetch.username,
    userEmail: userNameFetch.email,
    role: userNameFetch.role,
  };
}
