import { MongoClient, Db } from "mongodb";

const options = {
  serverSelectionTimeoutMS: 3500,
  connectTimeoutMS: 3500,
};

declare global {
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

let clientPromise: Promise<MongoClient> | null = null;

/**
 * Resolves a MongoDB connection URI, preferring `MONGODB_URI` so Postgres `DATABASE_URL`
 * values injected by Vercel integrations do not break MongoDB connections.
 */
export function resolveMongoUri(): string {
  const candidates = [process.env.MONGODB_URI, process.env.DATABASE_URL];
  for (const raw of candidates) {
    const value = raw?.trim();
    if (
      value &&
      (value.startsWith("mongodb://") || value.startsWith("mongodb+srv://"))
    ) {
      return value;
    }
  }
  return "";
}

export async function getDatabase(): Promise<Db | null> {
  const uri = resolveMongoUri();
  if (!uri) {
    console.warn(
      "[MongoDB] No valid MONGODB_URI or mongodb:// DATABASE_URL configured."
    );
    return null;
  }

  try {
    if (process.env.NODE_ENV === "development") {
      if (!global._mongoClientPromise) {
        const client = new MongoClient(uri, options);
        global._mongoClientPromise = client.connect();
      }
      clientPromise = global._mongoClientPromise;
    } else {
      if (!clientPromise) {
        const client = new MongoClient(uri, options);
        clientPromise = client.connect();
      }
    }

    const connectedClient = await clientPromise;
    return connectedClient.db();
  } catch (error) {
    clientPromise = null;
    if (process.env.NODE_ENV === "development") {
      global._mongoClientPromise = undefined;
    }
    console.warn(
      "[MongoDB] Database connection currently unavailable:",
      error instanceof Error ? error.message : error
    );
    return null;
  }
}
