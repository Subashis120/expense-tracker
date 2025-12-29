import type { SQLiteDatabase } from 'expo-sqlite';
import * as SQLite from "expo-sqlite";

let db: SQLite.SQLiteDatabase | null = null;

/**
 * Get (or open) SQLite DB instance
 */
export const getDB = async (): Promise<SQLite.SQLiteDatabase | null> => {
  if (!db) {
    db = await SQLite.openDatabaseAsync("expenses.db");
  }
  return db;
};

/**
 * Initialize database & tables
 */
// export const initDB = async (): Promise<void> => {
//   const database = await getDB();
//   if (!database) return;

//   // 1. Create new table
//   await database.execAsync(`
//     CREATE TABLE IF NOT EXISTS expenses_new (
//       id INTEGER PRIMARY KEY AUTOINCREMENT,
//       category TEXT NOT NULL,
//       description TEXT,
//       amount REAL NOT NULL,
//       created_on TEXT,
//       updated_on TEXT
//     );
//   `);

//   // 3. Drop old table
//   await database.execAsync(`DROP TABLE IF EXISTS expenses;`);

//   // 4. Rename new table
//   await database.execAsync(`
//     ALTER TABLE expenses_new RENAME TO expenses;
//   `);
// };

const SCHEMA_VERSION = 2; // increment whenever schema changes

const getSchemaVersion = async (
  db: SQLiteDatabase
): Promise<number> => {
  const result = (await db.getFirstAsync(
    `SELECT version FROM schema_version LIMIT 1;`
  )) as { version: number } | null;

  return result?.version ?? 0;
};

const setSchemaVersion = async (db: any, version: number) => {
  await db.execAsync(`DELETE FROM schema_version;`);
  await db.execAsync(
    `INSERT INTO schema_version (version) VALUES (${version});`
  );
};


export const initDB = async (): Promise<void> => {
  const db = await getDB();
  if (!db) return;

  // Always ensure version table exists
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS schema_version (
      version INTEGER
    );
  `);

  const currentVersion = await getSchemaVersion(db);

  /* ==============================
     VERSION 1 (Initial schema)
  =============================== */
  if (currentVersion < 1) {
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS expenses (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        amount REAL NOT NULL,
        category TEXT,
        date TEXT
      );
    `);

    await setSchemaVersion(db, 1);
  }

  /* ==============================
     VERSION 2 (Your migration)
     - drop date
     - title -> category
     - category -> description
  =============================== */
  if (currentVersion < 2) {
    await db.execAsync(`
      CREATE TABLE expenses_new (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        category TEXT NOT NULL,
        description TEXT,
        amount REAL NOT NULL,
        created_on TEXT,
        updated_on TEXT
      );
    `);

    await db.execAsync(`
      INSERT INTO expenses_new (
        id,
        category,
        description,
        amount,
        created_on,
        updated_on
      )
      SELECT
        id,
        title AS category,
        category AS description,
        amount,
        created_on,
        updated_on
      FROM expenses;
    `);

    await db.execAsync(`DROP TABLE expenses;`);
    await db.execAsync(
      `ALTER TABLE expenses_new RENAME TO expenses;`
    );

    await setSchemaVersion(db, 2);
  }
};

