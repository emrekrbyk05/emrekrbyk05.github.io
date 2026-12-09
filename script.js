const button = document.getElementById("tema-butonu");

button.addEventListener("click", function () {
    document.body.classList.toggle("karanlik");
    if (document.body.classList.contains("karanlik")) {
        button.textContent = "☀️ Aydınlık mod";
    } else {
        button.textContent = "🌙 Karanlık mod";
    }
});