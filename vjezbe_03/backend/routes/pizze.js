import express from "express";
import fs from "fs/promises";

const router = express.Router();

//pizze.js
router.get("/", async (req, res) => {
  // query parametar
  let query_naziv = req.query.naziv;
  let query_sort = req.query.sort;
  let query_sort_vrijednosti = ["asc", "desc"];

  console.log(`Query param poslan: ${query_naziv}, tip: ${typeof query_naziv}`);
  console.log(`Query param poslan: ${query_sort}, tip: ${typeof query_sort}`);

  if (query_sort && !query_sort_vrijednosti.includes(query_sort)) {
    return res.status(400).json({
      message: `Sort parametar može biti samo ${query_sort_vrijednosti.join(", ")}`,
    });
  }

  try {
    let pizze = await fs.readFile("./data/pizze.json", "utf-8");
    pizze = JSON.parse(pizze); // pretvaram JSON u JS

    // funkcija .map(); vraća novo polje, ali samo određene ključeve/vrijednosti koje nas zanimaju
    // mapiram klasično polje u polje stringova (naziva pizza)

    let nazivi_pizza = pizze.map((pizza) => pizza.naziv);

    console.log("Nazivi pizza: ", nazivi_pizza);

    if (pizze && pizze.length > 0) {
      console.log("Podaci o pizzama uspješno pročitani");
    }

    if (query_naziv) {
      // .find() vraća prvi element koji zadovoljava uvjet

      if (!nazivi_pizza.includes(query_naziv)) {
        return res
          .status(400)
          .json({ message: "Pizza s tim nazivom ne postoji!" });
      }

      let pronadena_pizza = pizze.find(
        (pizza) =>
          pizza.naziv.toLocaleLowerCase() === query_naziv.toLocaleLowerCase(),
      );

      console.log(typeof pronadena_pizza); // object
      return res.status(200).json(pronadena_pizza);
    }

    // query_sort je string, "asc" ili "desc"
    if (Boolean(query_sort)) {
      if (query_sort === "asc") {
        pizze.sort((a, b) => a.naziv.localeCompare(b.naziv));
      }
      if (query_sort === "desc") {
        pizze.sort((a, b) => b.naziv.localeCompare(a.naziv));
      }
    }

    return res.status(200).json(pizze);
  } catch (greskica) {
    if (greskica) {
      console.error("Greška prilikom čitanja datoteke pizze.json: ", greskica);
    }

    return res
      .status(500)
      .json({ message: "Ups nešto je pošlo po zlu!", error: greskica });
  }
});

router.get("/:naziv", async (req, res) => {
  try {
    let pizze = await fs.readFile("./data/pizze.json", "utf-8");
    pizze = JSON.parse(pizze); // pretvaram JSON u JS
    console.log("Dohvaćene pizze:", pizze);

    let naziv_param = req.params.naziv;

    // Bad Request (400): korisnik šalje podatke u krivom formatu
    if (!isNaN(naziv_param)) {
      return res.status(400).json({ message: "Naziv pizze mora biti string!" });
    }

    let pizza = pizze.find(
      (p) => p.naziv.toLocaleLowerCase() == naziv_param.toLocaleLowerCase(),
    );

    if (!pizza) {
      return res.status(404).json({ message: "Tražena pizza ne postoji!" });
    }

    return res.status(200).json(pizza);
  } catch (greskica) {
    if (greskica) {
      console.error("Greška prilikom čitanja datoteke pizze.json: ", greskica);
    }

    return res
      .status(500)
      .json({ message: "Ups nešto je pošlo po zlu!", error: greskica });
  }
});

router.post("/", (req, res) => {
  let nova_pizza = req.body; // naziv, cijena

  let pizza_postoji = pizze.find(
    (pizza) =>
      pizza.naziv.toLocaleLowerCase() == nova_pizza.naziv.toLocaleLowerCase(),
  );

  if (pizza_postoji) {
    return res
      .status(409)
      .json({ message: "Pizza s tim nazivom već postoji!" });
  }
  // else pizza postoji, dodaj ju...
  let novi_id = pizze.at(-1).id + 1;
  nova_pizza.id = novi_id;
  pizze.push(nova_pizza);
  return res.status(201).json({ message: "Pizza je dodana!", pizze: pizze });
});

export default router;
