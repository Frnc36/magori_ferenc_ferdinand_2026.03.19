export function statusz(lista) {
  for (let index = 0; index < lista.length; index++) {
    
    switch (lista[index].resztvett) {
      case "a":
        oszlop1 = 1;
        break;
      case "b":
        oszlop1 = 2;
        break;
      case "c":
        oszlop1 = 3;
        break;
      case "d":
        oszlop1 = 4;
        break;
      case "e":
        oszlop1 = 5;
        break;
      case "f":
        oszlop1 = 6;
        break;
      case "g":
        oszlop1 = 7;
        break;
      case "h":
        oszlop1 = 8;
        break;
    }
  }
}
