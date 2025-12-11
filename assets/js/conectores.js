document.addEventListener("DOMContentLoaded", () => {

    const catBox = document.querySelector(".categoria-box");
    const catHeader = document.querySelector(".categoria-header");
    const submenus = document.querySelectorAll(".submenu-padre");

    /* Abrir/cerrar lista general en móvil */
    catHeader.addEventListener("click", () => {
        if (window.innerWidth <= 900) {
            catBox.classList.toggle("open");
        }
    });

    /* Submenús */
    submenus.forEach(item => {
        item.addEventListener("click", (e) => {
            e.stopPropagation();
            item.classList.toggle("open");
        });
    });

});