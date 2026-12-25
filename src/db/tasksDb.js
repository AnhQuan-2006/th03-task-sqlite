import * as SQLite from "expo-sqlite";

let db = null;

export const initDatabase = async () => {
  db = await SQLite.openDatabaseAsync("tasks.db");

  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      completed INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS app_settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );
  `);

  // Chỉ khởi tạo dữ liệu mẫu đúng một lần
  const initialized = await db.getFirstAsync(
    "SELECT value FROM app_settings WHERE key = ?",
    ["sample_data_initialized"]
  );

  if (!initialized) {
    const sampleTasks = [
      "Học bài lập trình React Native",
      "Hoàn thành bài tập TH03",
      "Ôn tập cơ sở dữ liệu SQLite",
      "Viết báo cáo thực hành",
    ];

    for (const title of sampleTasks) {
      await db.runAsync(
        "INSERT INTO tasks (title, completed, created_at) VALUES (?, 0, ?)",
        [title, new Date().toISOString()]
      );
    }

    await db.runAsync(
      "INSERT INTO app_settings (key, value) VALUES (?, ?)",
      ["sample_data_initialized", "true"]
    );
  }

  return db;
};

const getDB = () => {
  if (!db) {
    throw new Error("Database chưa được khởi tạo");
  }
  return db;
};

export const loadTasks = async (keyword = "") => {
  const database = getDB();

  return await database.getAllAsync(
    "SELECT * FROM tasks WHERE title LIKE ? ORDER BY id DESC",
    [`%${keyword.trim()}%`]
  );
};

export const insertTask = async (title) => {
  const database = getDB();
  const cleanTitle = title.trim();

  if (!cleanTitle) {
    throw new Error("Tên công việc không được để trống");
  }

  if (cleanTitle.length > 200) {
    throw new Error("Tên công việc tối đa 200 ký tự");
  }

  await database.runAsync(
    "INSERT INTO tasks (title, completed, created_at) VALUES (?, 0, ?)",
    [cleanTitle, new Date().toISOString()]
  );
};

export const updateTask = async (id, title) => {
  const database = getDB();
  const cleanTitle = title.trim();

  if (!cleanTitle) {
    throw new Error("Tên công việc không được để trống");
  }

  if (cleanTitle.length > 200) {
    throw new Error("Tên công việc tối đa 200 ký tự");
  }

  await database.runAsync(
    "UPDATE tasks SET title = ? WHERE id = ?",
    [cleanTitle, id]
  );
};

export const deleteTask = async (id) => {
  const database = getDB();
  await database.runAsync(
    "DELETE FROM tasks WHERE id = ?",
    [id]
  );
};

export const toggleTask = async (id, completed) => {
  const database = getDB();

  await database.runAsync(
    "UPDATE tasks SET completed = ? WHERE id = ?",
    [completed ? 1 : 0, id]
  );
};
