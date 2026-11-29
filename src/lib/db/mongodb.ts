import { MongoClient, Db } from "mongodb";

const uri = process.env.DATABASE_URL || "";
const options = {
  serverSelectionTimeoutMS: 2500,
  connectTimeoutMS: 2500,
};

declare global {
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

let clientPromise: Promise<MongoClient> | null = null;

export async function getDatabase(): Promise<Db | null> {
  if (!uri) {
    console.warn("[MongoDB] DATABASE_URL environment variable is not defined.");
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
    console.warn("[MongoDB] Database connection currently unavailable:", error instanceof Error ? error.message : error);
    return null;
  }
}
