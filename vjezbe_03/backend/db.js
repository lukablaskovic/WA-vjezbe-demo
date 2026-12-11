import { MongoClient } from "mongodb";

import { config } from "dotenv";

config();

const mongoURI = process.env.MONGO_DB_URI;
const dbName = process.env.MONGO_DB_NAME;

async function connectToDatabase() { //vraća Promise
  try {
    const client = new MongoClient(mongoURI); // stvaramo novi klijent
    await client.connect(); // spajamo se na klijent
    console.log("Uspješno spajanje na bazu podataka");
    let db = client.db(dbName); // odabiremo bazu podataka
    return db;
  } catch (error) {
    console.error("Greška prilikom spajanja na bazu podataka", error);
    throw error;
  }
}

export { connectToDatabase };
