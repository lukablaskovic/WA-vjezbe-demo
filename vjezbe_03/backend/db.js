import { MongoClient } from "mongodb";

const mongoURI

async function connectToDatabase() {
  try {
    const client = new MongoClient(mongoURI); // stvaramo novi klijent
    await client.connect(); // spajamo se na klijent
    console.log("Uspješno spajanje na bazu podataka");
    let db = client.db("sample_mflix"); // odabiremo bazu podataka
    return db;
  } catch (error) {
    console.error("Greška prilikom spajanja na bazu podataka", error);
    throw error;
  }
}
