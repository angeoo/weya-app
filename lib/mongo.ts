import "server-only"
import { MongoClient, Db } from "mongodb";

declare global {
  // eslint-disable-next-line no-var
  var _mongoClient: MongoClient | undefined;
  // eslint-disable-next-line no-var
  var _mongoDb: Db | undefined;
}

export async function getDb(): Promise<Db> {
  if (global._mongoDb) return global._mongoDb;

  // Checked lazily so pages that import server actions still render without a DB configured
  const uri = process.env.MONGODB_URI;
  const dbName = process.env.MONGODB_DB;
  if (!uri) throw new Error("Missing MONGODB_URI");
  if (!dbName) throw new Error("Missing MONGODB_DB");

  const client = global._mongoClient ?? new MongoClient(uri);
  if (!global._mongoClient) {
    console.log("[db] Connecting to MongoDB", { dbName });
    try {
      await client.connect();
      console.log("[db] Connected to MongoDB client");
    } catch (err) {
      console.error("[db] MongoDB connect error", err);
      throw err;
    }
    global._mongoClient = client;

  }
  const db = client.db(dbName);
  global._mongoDb = db;
  console.log("[db] Using database", { dbName });
  return db;
}
