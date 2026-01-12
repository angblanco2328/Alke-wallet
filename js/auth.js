$(document).ready(function () {

  $("#loginForm").on("submit", function (e) {
    e.preventDefault();

    const email = $("#email").val().trim();
    const pass = $("#password").val().trim();

    // Validación mínima: que no estén vacíos
    if (email !== "" && pass !== "") {

      // Guardamos el usuario ingresado
      const user = {
        email: email,
        name: email.split("@")[0]  // nombre automático
      };

      localStorage.setItem("user", JSON.stringify(user));
      window.location.href = "menu.html";

    } else {
      alert("Por favor ingresa un correo y una contraseña");
    }
  });

});