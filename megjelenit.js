export function adatlista(LISTA) {
  const ulElem = document.querySelector("ul");
  ulElem.innerHTML = "";
  LISTA.forEach(function (elem, i) {
    megjelenit(ulElem, elem);
  });
}

export function megjelenit(ulElem, adat = { nev, datum, resztvett }) {
  //console.log(adat);

  let szoveg = `    <li><span>${adat.nev}</span>
                        <span>${adat.datum}</span>
                        <span>${adat.resztvett === true ? "✔️" : "❗"}</span>
                    </li>`;
  ulElem.innerHTML += szoveg;
}

export function szuresek(lista) {
  const szuresElemek = document.querySelectorAll("button");
  szuresElemek.forEach(function (button) {
    button.addEventListener("click", function (event) {
      console.log(event.target.innerText);
      let szurt = event.target.innerText;
      const szurtLista = lista.filter(function (a) {
        return a.resztvett === szurt;
      });
      
      adatlista(lista);
    });
  });
}
