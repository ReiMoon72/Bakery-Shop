import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

import { checkUserFind, createUsersData } from "../model/createUser.model";

export async function userSignInService(userFullName, userEmail, userPassword) {
  const config = useRuntimeConfig();

  //Checking the email if existin

  const userExist = await checkUserFind(userEmail);
  if (userExist) {
    throw new Error("Email & User already existing.");
  }

  //Hashing the password
  const passwordHashing = await bcrypt.hash(userPassword, 10);

  //Save user info
  const userSaving = await createUsersData(
    userFullName,
    userEmail,
    passwordHashing,
  );

  //Generate a JWT in the user
  const jwtTokens = jwt.sign(
    {
      id: userSaving,
      userEmail: userEmail,
    },
    config.jwtSecret,
    {
      expiresIn: "1d",
    },
  );

  return {
    user_id: userSaving,
    userEmail,
    userFullName,
    jwtTokens,
  };
}
