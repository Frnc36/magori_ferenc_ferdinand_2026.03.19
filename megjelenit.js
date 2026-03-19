export function adatlista(LISTA) {
  const ulElem = document.querySelector("ul");
  ulElem.innerHTML = "";
  LISTA.forEach(function (elem, i) {
    megjelenit(ulElem, elem);
  });
}

export function megjelenit(ulElem, adat = (nev, datum, resztvett)) {
  let szoveg = `    <li><span>${adat.nev}</span>
                        <span>${adat.datum}</span>
                        <span>${adat.resztvett === true ? "✔️" : "❗"}</span>
                    </li>`;
  ulElem.innerHTML += szoveg;
}

export function szuresek(lista) {
  const szuresGombElemek = document.querySelectorAll("button");
  szuresGombElemek.forEach(function (button) {
    button.addEventListener("click", function (event) {
      let szurt = event.target.innerText;
      const szurtLista = lista.filter(function (a) {
        return a.resztvett === szurt;
      });
      adatlista(szurtLista);
    });
  });
}
