function verif() {
  var nom = document.getElementById("nom");
  var email = document.getElementById("email");
  var sujet = document.getElementById("sujet");
  var message = document.getElementById("message");

  if (nom.value.trim() === "") {
    alert("Veuillez saisir le nom");
    nom.focus();
    return false;
  }

  if (email.value.trim() === "") {
    alert("Veuillez saisir l'email");
    email.focus();
    return false;
  }

  var pos = email.value.indexOf("@");
  var point = email.value.lastIndexOf(".");
  if (pos < 1 || point < pos + 2 || point === email.value.length - 1) {
    alert("Format d'email invalide");
    email.focus();
    return false;
  }

  if (sujet.value.trim() === "") {
    alert("Veuillez saisir le sujet");
    sujet.focus();
    return false;
  }

  if (message.value.trim() === "") {
    alert("Veuillez saisir le message");
    message.focus();
    return false;
  }

  if (message.value.trim().length < 10) {
    alert("Le message doit contenir au moins 10 caractères");
    message.focus();
    return false;
  }

  alert("Message envoyé avec succès !");
  document.getElementById("formContact").reset();
  return false;
}
