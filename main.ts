class Serie {
  constructor(
    public id: number,
    public nombre: string,
    public canal: string,
    public temporadas: number,
    public descripcion: string,
    public imagen: string,
    public enlace: string
  ) {}
}

const series: Serie[] = [
  new Serie(1, "Breaking Bad", "AMC", 5, "Un profe de química se mete en problemas muy serios.", "images/breakingbad.jpg", "https://www.amc.com/shows/breaking-bad"),
  new Serie(2, "Stranger Things", "Netflix", 4, "Ciencia ficción y amistad en un pueblo con cosas raras.", "images/strangerthings.jpg", "https://www.netflix.com/title/80057281"),
  new Serie(3, "Game of Thrones", "HBO", 8, "Luchas por el trono y dragones.", "images/gameofthrones.jpg", "https://www.hbo.com/game-of-thrones"),
  new Serie(4, "The Big Bang Theory", "CBS", 12, "Amigos científicos y su vida cotidiana.", "images/thebgibangtheory.jpg", "https://www.cbs.com/shows/big_bang_theory/"),
  new Serie(5, "Sherlock", "BBC", 4, "Sherlock Holmes versión moderna con Watson.", "images/sehrlock.jpg", "https://www.bbc.co.uk/programmes/b018ttws")
];

function mostrarTabla(): void {
  const cuerpo = document.getElementById("tablaSeries")!;
  cuerpo.innerHTML = series.map(s => `
    <tr data-id="${s.id}">
      <td>${s.id}</td>
      <td class="text-primary">${s.nombre}</td>
      <td>${s.canal}</td>
      <td>${s.temporadas}</td>
    </tr>
  `).join("");

  cuerpo.addEventListener("click", (e) => {
    const tr = (e.target as HTMLElement).closest("tr");
    if (!tr) return;
    const id = Number(tr.getAttribute("data-id"));
    const serie = series.find(x => x.id === id);
    if (serie) mostrarCard(serie);
  });
}

function calcularPromedio(): number {
  return series.reduce((sum, s) => sum + s.temporadas, 0) / series.length;
}

function mostrarPromedio(): void {
  const p = document.getElementById("promedio")!;
  p.textContent = `Promedio de temporadas: ${calcularPromedio().toFixed(2)}`;
}

function mostrarCard(s: Serie): void {
  const card = document.getElementById("card")!;
  (document.getElementById("cardImg") as HTMLImageElement).src = s.imagen;
  (document.getElementById("cardImg") as HTMLImageElement).alt = `Portada de ${s.nombre}`;
  document.getElementById("cardTitulo")!.textContent = s.nombre;
  document.getElementById("cardDesc")!.textContent = s.descripcion;
  (document.getElementById("cardLink") as HTMLAnchorElement).href = s.enlace;
  document.getElementById("cardPie")!.textContent = `${s.canal} — ${s.temporadas} temporadas`;

  card.classList.remove("d-none");
}

mostrarTabla();
mostrarPromedio();