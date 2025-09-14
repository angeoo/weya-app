import { MongoClient, Db } from "mongodb";

const uri = process.env.MONGODB_URI!;
const dbName = process.env.MONGODB_DB!;

if (!uri) throw new Error("Missing MONGODB_URI");
if (!dbName) throw new Error("Missing MONGODB_DB");

declare global {
  // eslint-disable-next-line no-var
  var _mongoClient: MongoClient | undefined;
  // eslint-disable-next-line no-var
  var _mongoDb: Db | undefined;
}

export async function getDb(): Promise<Db> {
  if (global._mongoDb) return global._mongoDb;

  const client = global._mongoClient ?? new MongoClient(uri);
  if (!global._mongoClient) {
    await client.connect();
    global._mongoClient = client;
    console.log("Connecting to db...");
    
  }
  const db = client.db(dbName);
  global._mongoDb = db;
  console.log("Connected to DB");
  return db;
}
