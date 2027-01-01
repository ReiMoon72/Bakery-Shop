import { getDatabase } from "../utils/databaseConfig.js";

export async function getUsername(user_id) {
  const pool = getDatabase();

  const [fetchUsername] = await pool.execute(
    `SELECT user_id, username, email, role 
    FROM users 
    WHERE user_id = ?
    LIMIT 1
    `,
    [user_id],
  );

  return fetchUsername[0] || null;
}
