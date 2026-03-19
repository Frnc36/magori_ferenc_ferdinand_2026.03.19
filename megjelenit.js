import { megjelenit } from "./fuggveny.js";

export function adatlista(LISTA) {
  const ulElem = document.querySelector("ul");
  ulElem.innerHTML = "";
  LISTA.forEach(function (elem, i) {
    megjelenit(ulElem, elem);
  });
}

