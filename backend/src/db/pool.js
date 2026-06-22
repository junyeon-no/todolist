const { Pool } = require("pg");

function createPool(connectionString) {
  if (!connectionString) {
    throw new Error("DATABASE_URL is required.");
  }

  const useSsl = connectionString.includes("supabase.com");

  return new Pool({
    connectionString,
    ssl: useSsl ? { rejectUnauthorized: false } : undefined,
  });
}

function createDb(pool) {
  return {
    query(text, params) {
      return pool.query(text, params);
    },
    end() {
      return pool.end();
    },
  };
}

module.exports = {
  createPool,
  createDb,
};
