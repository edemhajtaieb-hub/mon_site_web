// Index de la bonne réponse pour chaque question (0 = 1ère, 1 = 2ème, 2 = 3ème)
var reponses = [0, 1, 2, 0, 1, 2, 0, 0, 0, 1];
var textes = [
  "HyperText Markup Language",
  "&lt;a&gt;",
  "&lt;header&gt;",
  "&lt;img&gt;",
  "Cascading Style Sheets",
  "&lt;ul&gt;",
  "color",
  "&lt;table&gt;",
  "Le navigateur",
  "&lt;nav&gt;",
];

function corriger() {
  var note = 0;
  var liste = "";

  for (var i = 0; i < reponses.length; i++) {
    var choix = document.querySelector(
      'input[name="q' + (i + 1) + '"]:checked'
    );
    if (choix && Number(choix.value) === reponses[i]) {
      note = note + 1;
    }
    liste = liste + "<li>Question " + (i + 1) + " : " + textes[i] + "</li>";
  }

  var zone = document.getElementById("resultat");
  zone.innerHTML =
    "<h3>Ta note : " +
    note +
    " / " +
    reponses.length +
    "</h3>" +
    "<h4>Réponses correctes :</h4><ul>" +
    liste +
    "</ul>";
}
