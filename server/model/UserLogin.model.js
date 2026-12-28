import { getDatabase } from "../utils/databaseConfig.js";

export async function loginUserAccount(userEmail) {
  const pooldb = getDatabase();

  const [loginUser] = await pooldb.execute(
    `SELECT user_id, username, email, password, role FROM users WHERE email = ? LIMIT 1`,
    [userEmail],
  );
  return loginUser[0] || null;
}
