let contacts = JSON.parse(localStorage.getItem("contacts")) || [];

function saveContacts() {
  localStorage.setItem("contacts", JSON.stringify(contacts));
}

$("#saveContactBtn").on("click", function () {
  const name = $("#contactName").val();
  const email = $("#contactEmail").val();

  if (name && email) {
    contacts.push({ name, email });
    saveContacts();
    alert("Contacto guardado");
    $("#newContactForm")[0].reset();
  }
});

$("#searchBtn").on("click", function () {
  const text = $("#searchInput").val().toLowerCase();
  const result = contacts.filter(c =>
    c.name.toLowerCase().includes(text) ||
    c.email.toLowerCase().includes(text)
  );

  if (result.length === 0) {
    alert("No se encontraron contactos");
  } else {
    alert("Contacto encontrado: " + result[0].name);
  }
});