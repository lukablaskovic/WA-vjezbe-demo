import express from "express";
const router = express.Router();

let narudzbe = [
  { id: 1, pizza: "Margherita", kolicina: 2, cijena: 13.0 },
  { id: 2, pizza: "Capricciosa", kolicina: 2, cijena: 10.0 },
];

// GET /narudzbe
router.get("/", (req, res) => {
  if (narudzbe.length == 0) {
    return res.status(404).json({ message: "Nema narudžbi!!!!!!!!" });
  }
  return res.status(200).json(narudzbe);
});

// GET /narudzbe/:id
router.get("/:id", (req, res) => {
  const id_param = req.params.id;
  let trazena_narudzba = narudzbe.find((narudzba) => narudzba.id == id_param);
  if (!trazena_narudzba) {
    console.log("Tražena narudžba ne postoji.");
    return res.status(404).json({ message: "Tražena narudžba ne postoji." });
  }
  return res.status(200).json(trazena_narudzba);
});

// find, filter, map, some, every, includes, indexOf
// Object.keys(), Object.values()

router.post("/", (req, res) => {
  let nova_narudzba = req.body; // pizza, kolicina, cijena
  let dozvoljeni_kljucevi = ["id", "iznos", "naruceni_artikli"];
  console.log("Tijelo zahtjeva:", nova_narudzba);
  console.log("Dozvoljeni ključevi:", dozvoljeni_kljucevi);

  let kljucevi_body = Object.keys(nova_narudzba);
  console.log("kljucevi_body", kljucevi_body);
  // ["id", "krumpir", "naruceni_artikli"].includes("id")
  // ["id", "krumpir", "naruceni_artikli"].includes("iznos") // false
  // ["id", "krumpir", "naruceni_artikli"].includes("naruceni_artikli")
  let provjera = dozvoljeni_kljucevi.every((kljuc) =>
    kljucevi_body.includes(kljuc),
  );

  if (!provjera) {
    return res.status(400).json({
      message: "Tijelo zahtjeva sadrži nedozvoljene ključeve!",
      dozvoljeni_kljucevi: dozvoljeni_kljucevi,
    });
  }

  return res.status(201).json({
    message: "Narudžba je uspješno kreirana!",
    narudzba: nova_narudzba,
  });
});

export default router;

/*
{
    "narudzba": {
        "id": 1,
        "iznos": 500,
        "naruceni_artikli": [
            "Margherita",
            "Capricciosa"
        ]
    }
}
*/
