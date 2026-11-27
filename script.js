const restaurantes = {
  restaurantes: [
    {
      nombre: "Meson Manolo",
      direccion: "Granada, Mendez Nuñez 37",
      web: "www.meson-manolo.es",
      imagenes: [
        "https://picsum.photos/id/292/300/200",
        "https://picsum.photos/id/429/300/200",
        "https://picsum.photos/id/431/300/200",
      ],
    },
    {
      nombre: "Meson Juan Ignacio",
      direccion: "Cordoba, Calle Felipe II, 7",
      web: "www.meson-juan-ignacio.es",
      imagenes: [
        "https://picsum.photos/id/292/300/200",
        "https://picsum.photos/id/429/300/200",
        "https://picsum.photos/id/431/300/200",
      ],
    },
    {
      nombre: "Coreole",
      direccion: "Granada, Calle Elvira37",
      web: "www.coreole.es",
      imagenes: [
        "https://picsum.photos/id/292/300/200",
        "https://picsum.photos/id/429/300/200",
        "https://picsum.photos/id/431/300/200",
      ],
    },
  ],
};

ejercicio1();
ejercicio2(
  "La Ruta",
  "Cádiar, Calle San Isidro",
  "www.la-ruta.com",
  "tablaRestaurantes",
);

function ejercicio1() {
  const tablaRest = document.createElement("table");
  const colTitle = document.createElement("th");
  const row = document.createElement("tr");
  const rowTitle = document.createElement("tr");
  const nombreCol = document.createElement("td");
  const dirCol = document.createElement("td");
  const webCol = document.createElement("td");
  const imgCol = document.createElement("td");
  const div = document.createElement("div");
  div.setAttribute("id", "showImg");

  tablaRest.setAttribute("id", "tablaRestaurantes");
  colTitle.innerText = "RESTAURANTES";
  nombreCol.innerText = "Nombre";
  webCol.innerText = "Web";
  dirCol.innerText = "Direccion";
  imgCol.innerText = "Imagenes";

  rowTitle.appendChild(colTitle);
  row.appendChild(nombreCol);
  row.appendChild(dirCol);
  row.appendChild(webCol);
  row.appendChild(imgCol);
  tablaRest.appendChild(rowTitle);
  tablaRest.appendChild(row);

  restaurantes.restaurantes.forEach((res) => {
    let row = document.createElement("tr");
    let nombreCol = document.createElement("td");
    let dirCol = document.createElement("td");
    let webCol = document.createElement("td");
    let url = document.createElement("a");
    let imgCol = document.createElement("td");
    let imgBut = document.createElement("button");

    nombreCol.innerText = res.nombre;
    url.innerText = res.web;
    dirCol.innerText = res.direccion;
    imgBut.innerText = "Imagenes";

    url.setAttribute("href", res.direccion);
    url.setAttribute("target", "_blank");

    imgBut.addEventListener("click", () => showImg(res.imagenes));

    webCol.appendChild(url);
    imgCol.appendChild(imgBut);
    row.appendChild(nombreCol);
    row.appendChild(dirCol);
    row.appendChild(webCol);
    row.appendChild(imgCol);

    tablaRest.appendChild(row);
  });

  console.log(restaurantes.restaurantes[0]);
  document.body.appendChild(tablaRest);
  document.body.appendChild(div);
}

function showImg(imgs) {
  let imgDiv = document.getElementById("showImg");
  imgDiv.innerHTML = "";
  console.log(imgs);
  imgs.forEach((img) => {
    let imagen = document.createElement("img");
    imagen.setAttribute("src", img);
    imgDiv.appendChild(imagen);
  });
}

function ejercicio2(nombre, direccion, web, idTable) {
  let table = document.getElementById(idTable);

  let row = document.createElement("tr");
  let nombreCol = document.createElement("td");
  let dirCol = document.createElement("td");
  let webCol = document.createElement("td");
  let url = document.createElement("a");

  nombreCol.innerText = nombre;
  url.innerText = web;
  dirCol.innerText = direccion;

  url.setAttribute("href", direccion);
  url.setAttribute("target", "_blank");

  webCol.appendChild(url);
  row.appendChild(nombreCol);
  row.appendChild(dirCol);
  row.appendChild(webCol);

  table.appendChild(row);
}
function ejercicio3(posicion, idTabla) {
  let table = document.getElementById(idTabla);
  if (
    posicion >= 0 &&
    table &&
    posicion < table.childNodes[3].childNodes.length
  ) {
    posicion = posicion + 2;
    while (table.childNodes[posicion].childNodes[0]) {
      console.log("rcue");
      console.log(table.childNodes[posicion].childNodes);
      table.childNodes[posicion].removeChild(
        table.childNodes[posicion].childNodes[0],
      );
    }
  }
}
