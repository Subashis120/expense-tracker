import { Expense } from '../components/expenses/expenses.types';
import { getDB } from '../config/db';

// /* CREATE */
// export const addExpense = async ({ title, amount, category, date }) => {
//   const db = await getDB();
//   if (!db) return null;

//   const now = new Date().toISOString();

//   const result = await db.runAsync(
//     `INSERT INTO expenses (category, amount, description, created_on, updated_on)
//      VALUES (?, ?, ?, ?, ?)`,
//     [title, amount, category, now, now]
//   );

//   return result.lastInsertRowId;
// };

/* CREATE */
export const addExpense = async ({
  category,
  description,
  amount,
  created_on, // ISO string from form
}: {
  category: string;
  description?: string | null;
  amount: number;
  created_on: string;
}) => {
  const db = await getDB();
  if (!db) return null;

  const now = new Date().toISOString();

  const result = await db.runAsync(
    `INSERT INTO expenses (category, amount, description, created_on, updated_on)
     VALUES (?, ?, ?, ?, ?)`,
    [category, amount, description ?? "", created_on, now]
  );

  return result.lastInsertRowId;
};



/* READ (ALL) */
export const getExpenses = async () => {
  const db = await getDB();
  if (!db) return [];

  return await db.getAllAsync(
    `SELECT * FROM expenses ORDER BY created_on DESC;`
  );
};


/* READ (ONE) */
export const getExpenseById = async (id) => {
  const db = await getDB();
  if (!db) return null;

  return await db.getFirstAsync(
    `SELECT * FROM expenses WHERE id = ?;`,
    [id]
  );
};


// /* UPDATE */
// export const updateExpense = async (id, data) => {
//   const db = await getDB();
//   if (!db) return 0;

//   const { title, amount, category, date } = data;

//   const now = new Date().toISOString();
//   const result = await db.runAsync(
//     `UPDATE expenses
//      SET category = ?, amount = ?, description = ?, updated_on = ?
//      WHERE id = ?;`,
//     [title, amount, category, now, id]
//   );

//   return result.changes;
// };

/* UPDATE */
export const updateExpense = async (
  id: number,
  data: {
    category: string; 
    description?: string | null;
    amount: number;
    created_on: string; // ISO string from form
  }
) => {
  const db = await getDB();
  if (!db) return 0;

  const { category, amount, description } = data;
  const now = new Date().toISOString();

  const result = await db.runAsync(
    `UPDATE expenses
     SET category = ?,
         amount = ?,
         description = ?,
         updated_on = ?
     WHERE id = ?;`,
    [category, amount, description ?? "", now, id]
  );

  return result.changes;
};



/* DELETE */
export const deleteExpense = async (id) => {
  const db = await getDB();
  if (!db) return 0;

  const result = await db.runAsync(
    `DELETE FROM expenses WHERE id = ?;`,
    [id]
  );

  return result.changes;
};

type PaginatedExpenseResponse = {
  data: Expense[];
  totalPages: number;
};

export const getExpensesPaginated = async (
  offset: number,
  limit: number,
  sortBy: string,
  sortOrder: "ASC" | "DESC",
  startDate: string,
  endDate: string,
  category?: string | null
): Promise<PaginatedExpenseResponse> => {
  const db = await getDB();
  if (!db) {
    return { data: [], totalPages: 0 };
  }

  // // Month range
  // const startDate = new Date(year, month, 1).toISOString();
  // const endDate = new Date(year, month + 1, 1).toISOString();

  let where = "WHERE created_on >= ? AND created_on < ? ";
  const params: any[] = [startDate, endDate];

  if (category) {
    where += "AND category = ? ";
    params.push(category);
  }

  /* -------------------------
     1️⃣ Total count (for pages)
     ------------------------- */
  const countRes = await db.getAllAsync<{ count: number }>(
    `SELECT COUNT(*) as count FROM expenses ${where}`,
    params
  );

  const totalCount = countRes[0]?.count ?? 0;
  const totalPages = Math.ceil(totalCount / limit);

  /* -------------------------
     2️⃣ Paginated data
     ------------------------- */
  const data = await db.getAllAsync<Expense>(
    `
    SELECT *
    FROM expenses
    ${where}
    ORDER BY ${sortBy} ${sortOrder}
    LIMIT ? OFFSET ?;
    `,
    [...params, limit, offset]
  );

  return {
    data,
    totalPages,
  };
};


export const getTotalCount = async (categoryFilter?: string, minAmount?: number, maxAmount?: number) => {
  const db = await getDB();
  if (!db) return 0;

  let whereClauses: string[] = [];
  let params: any[] = [];

  if (categoryFilter) {
    whereClauses.push(`category = ?`);
    params.push(categoryFilter);
  }
  if (minAmount != null) {
    whereClauses.push(`amount >= ?`);
    params.push(minAmount);
  }
  if (maxAmount != null) {
    whereClauses.push(`amount <= ?`);
    params.push(maxAmount);
  }

  const whereSQL = whereClauses.length ? `WHERE ${whereClauses.join(" AND ")}` : "";

  const result = await db.getFirstAsync<{ total: number }>(
    `SELECT COUNT(*) as total FROM expenses ${whereSQL};`,
    params
  );

  return result?.total ?? 0;
};


/**
 * Returns total expense amount for a given month & year
 */
export const getMonthlyTotal = async (
  month: number, // 0-based (0 = Jan)
  year: number
): Promise<number> => {
  const db = await getDB();
  if (!db) return 0;

  // Start & end of month in ISO format
  const startDate = new Date(year, month, 1).toISOString();
  const endDate = new Date(year, month + 1, 1).toISOString();

  const result = await db.getFirstAsync<{ total: number }>(
    `
    SELECT SUM(amount) as total
    FROM expenses
    WHERE created_on >= ?
      AND created_on < ?
    ORDER BY created_on DESC
    `,
    [startDate, endDate]
  );

  return result?.total ?? 0;
};

/**
 * Returns total expense amount grouped by month for a given year
 * Month index is 0-based (0 = Jan, 11 = Dec)
 */

interface MonthlyTotal {
  month: number; // 0-based
  total: number;
}

export const getYearlyMonthlyTotals = async (
  year: number
): Promise<MonthlyTotal[]> => {
  const db = await getDB();
  if (!db) return [];

  const startDate = new Date(year, 0, 1).toISOString();
  const endDate = new Date(year + 1, 0, 1).toISOString();

  const result = await db.getAllAsync<{
    month: string;
    total: number;
  }>(
    `
    SELECT
      strftime('%m', created_on) AS month,
      SUM(amount) AS total
    FROM expenses
    WHERE created_on >= ?
      AND created_on < ?
    GROUP BY strftime('%m', created_on)
    ORDER BY month
    `,
    [startDate, endDate]
  );

  return result.map((row) => ({
    month: Number(row.month) - 1,
    total: row.total ?? 0,
  }));
};

export type CategoryTotal = {
  category: string;
  total: number;
};

export const getCategoryTotals = async (
  month: number,
  year: number
): Promise<CategoryTotal[]> => {
  const db = await getDB();
  if (!db) return [];

  // IMPORTANT: local date boundaries
  const startDate = new Date(year, month, 1, 0, 0, 0, 0).toISOString();
  const endDate = new Date(year, month + 1, 1, 0, 0, 0, 0).toISOString();

  const result = await db.getAllAsync<{
    category: string | null;
    total: number;
  }>(
    `
    SELECT
      COALESCE(category, 'Others') AS category,
      SUM(amount) AS total
    FROM expenses
    WHERE created_on >= ?
      AND created_on < ?
    GROUP BY COALESCE(category, 'Others')
    ORDER BY total DESC
    `,
    [startDate, endDate]
  );

  return result.map((row) => ({
    category: row.category ?? "Others",
    total: row.total ?? 0,
  }));
};

export const searchExpensesByDescription = async (
  keyword: string,
  fromDate?: Date | null,
  toDate?: Date | null
) => {
  const db = await getDB();
  if (!db) return [];

  let where = "description IS NOT NULL AND LOWER(description) LIKE ?";
  const params: any[] = [`%${keyword.toLowerCase()}%`];

  if (fromDate) {
    where += " AND created_on >= ?";
    params.push(fromDate.toISOString());
  }

  if (toDate) {
    where += " AND created_on <= ?";
    params.push(toDate.toISOString());
  }

  return db.getAllAsync(
    `
    SELECT *
    FROM expenses
    WHERE ${where}
    ORDER BY created_on DESC
    `,
    params
  );
};

export const getExpensesByMonth = async (
  month: number,
  year: number,
  fromDate?: Date | null,
  toDate?: Date | null,
  category?: string | null
): Promise<Expense[]> => {
  const db = await getDB();
  if (!db) return [];

  // Default month range (local-safe)
  const start = fromDate
    ? new Date(fromDate.getFullYear(), fromDate.getMonth(), fromDate.getDate())
    : new Date(year, month, 1);

  const end = toDate
    ? new Date(toDate.getFullYear(), toDate.getMonth(), toDate.getDate() + 1)
    : new Date(year, month + 1, 1);

  const startISO = start.toISOString();
  const endISO = end.toISOString();

  let where = `
    WHERE created_on >= ?
      AND created_on < ?
  `;

  const params: any[] = [startISO, endISO];

  if (category) {
    where += ` AND category = ?`;
    params.push(category);
  }

  const result = await db.getAllAsync<Expense>(
    `
    SELECT
      id,
      amount,
      category,
      description,
      created_on,
      updated_on
    FROM expenses
    ${where}
    ORDER BY created_on DESC
    `,
    params
  );

  return result ?? [];
};




