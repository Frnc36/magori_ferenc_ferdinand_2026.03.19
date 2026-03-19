import { statusz } from "./fuggveny.js";

export function tesztek() {
  const tesztEsetLista = [
    {
      nev: "Szülői értekezlet",
      datum: "2026-03-25",
      resztvett: false,
      vart: false,
      szoveg: "datumhoz közelgő",
    },
    {
      nev: "Konferencia",
      datum: "2026-04-10",
      resztvett: false,
      vart: false,
      szoveg: "datumhoz ráér",
    },
    {
      nev: "Családi vacsora",
      datum: "2026-03-15",
      resztvett: true,
      vart: true,
      szoveg: "datumhoz lezárt",
    },
    {
      nev: "Szülői értekezlet2",
      datum: "2026-07-25",
      resztvett: false,
      vart: false,
      szoveg: "datumhoz ráér",
    },
    {
      nev: "Konferencia2",
      datum: "2023-08-10",
      resztvett: false,
      vart: false,
      szoveg: "datumhoz ráér",
    },
    {
      nev: "Családi vacsora2",
      datum: "2027-02-10",
      resztvett: true,
      vart: true,
      szoveg: "datumhoz ráér",
    },
    {
      nev: "Szülői értekezlet3",
      datum: "2003-09-12",
      resztvett: false,
      vart: false,
      szoveg: "datumhoz lezárt",
    },
    {
      nev: "Konferencia3",
      datum: "2004-02-19",
      resztvett: false,
      vart: false,
      szoveg: "datumhoz lezárt",
    },
    {
      nev: "Családi vacsora3",
      datum: "2026-01-1",
      resztvett: true,
      vart: true,
      szoveg: "datumhoz lezárt",
    },
  ];
  for (let index = 0; index < tesztEsetLista.length; index++) {
    let eredmeny = statusz(
      tesztEsetLista[index].nev,
      tesztEsetLista[index].datum,
      tesztEsetLista[index].resztvett,
    );
    console.assert(
      eredmeny === tesztEsetLista[index].vart,
      `${tesztEsetLista[index].nev}, ${tesztEsetLista[index].datum}, ${tesztEsetLista[index].szoveg}`,
    );
  }
  console.log("Minden teszt lefutott!");
}
tesztek();
