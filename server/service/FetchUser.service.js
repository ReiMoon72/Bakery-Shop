import jwt from "jsonwebtoken";
import { getUsername } from "../model/FetchUserName.js";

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
    throw new Error("User not found in the database.");
  }

  return {
    user_id: userNameFetch.user_id,
    userFullname: userNameFetch.user_id,
    userEmail: userNameFetch.userEmail,
    role: userNameFetch.role,
  };
}
