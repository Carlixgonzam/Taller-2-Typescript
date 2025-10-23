var Serie = /** @class */ (function () {
    function Serie(id, nombre, canal, temporadas, descripcion, imagen, enlace) {
        this.id = id;
        this.nombre = nombre;
        this.canal = canal;
        this.temporadas = temporadas;
        this.descripcion = descripcion;
        this.imagen = imagen;
        this.enlace = enlace;
    }
    return Serie;
}());
var series = [
    new Serie(1, "Breaking Bad", "AMC", 5, "Un profe de química se mete en problemas muy serios.", "images/breakingbad.jpg", "https://www.amc.com/shows/breaking-bad"),
    new Serie(2, "Stranger Things", "Netflix", 4, "Ciencia ficción y amistad en un pueblo con cosas raras.", "images/strangerthings.jpg", "https://www.netflix.com/title/80057281"),
    new Serie(3, "Game of Thrones", "HBO", 8, "Luchas por el trono y dragones.", "images/gameofthrones.jpg", "https://www.hbo.com/game-of-thrones"),
    new Serie(4, "The Big Bang Theory", "CBS", 12, "Amigos científicos y su vida cotidiana.", "images/thebgibangtheory.jpg", "https://www.cbs.com/shows/big_bang_theory/"),
    new Serie(5, "Sherlock", "BBC", 4, "Sherlock Holmes versión moderna con Watson.", "images/sehrlock.jpg", "https://www.bbc.co.uk/programmes/b018ttws")
];
function mostrarTabla() {
    var cuerpo = document.getElementById("tablaSeries");
    cuerpo.innerHTML = series.map(function (s) { return "\n    <tr data-id=\"".concat(s.id, "\">\n      <td>").concat(s.id, "</td>\n      <td class=\"text-primary\">").concat(s.nombre, "</td>\n      <td>").concat(s.canal, "</td>\n      <td>").concat(s.temporadas, "</td>\n    </tr>\n  "); }).join("");
    cuerpo.addEventListener("click", function (e) {
        var tr = e.target.closest("tr");
        if (!tr)
            return;
        var id = Number(tr.getAttribute("data-id"));
        var serie = series.find(function (x) { return x.id === id; });
        if (serie)
            mostrarCard(serie);
    });
}
function calcularPromedio() {
    return series.reduce(function (sum, s) { return sum + s.temporadas; }, 0) / series.length;
}
function mostrarPromedio() {
    var p = document.getElementById("promedio");
    p.textContent = "Promedio de temporadas: ".concat(calcularPromedio().toFixed(2));
}
function mostrarCard(s) {
    var card = document.getElementById("card");
    document.getElementById("cardImg").src = s.imagen;
    document.getElementById("cardImg").alt = "Portada de ".concat(s.nombre);
    document.getElementById("cardTitulo").textContent = s.nombre;
    document.getElementById("cardDesc").textContent = s.descripcion;
    document.getElementById("cardLink").href = s.enlace;
    document.getElementById("cardPie").textContent = "".concat(s.canal, " \u2014 ").concat(s.temporadas, " temporadas");
    card.classList.remove("d-none");
}
mostrarTabla();
mostrarPromedio();
