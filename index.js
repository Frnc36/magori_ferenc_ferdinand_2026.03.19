import { ESEMENYLISTA } from "./adat.js";
import { adatlista, szuresek } from "./megjelenit.js";
import { statusz } from "./fuggveny.js";
const maiDatum = new Date("2026-04-10");

statusz(maiDatum, datum);
adatlista(ESEMENYLISTA);
szuresek(ESEMENYLISTA);
