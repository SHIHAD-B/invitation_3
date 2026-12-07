import { MongoClient, type Db } from "mongodb";

declare global {
  // kept on globalThis so dev hot reloads reuse one connection
  var __mongoClient: Promise<MongoClient> | undefined;
}

/** Database named in MONGODB_URI (.env), e.g. ...mongodb.net/afree-shenu */
export async function getDb(): Promise<Db> {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not set in .env");

  globalThis.__mongoClient ??= new MongoClient(uri).connect().catch((err) => {
    // let the next request try again instead of caching the failure
    globalThis.__mongoClient = undefined;
    throw err;
  });
  const client = await globalThis.__mongoClient;
  return client.db();
}
