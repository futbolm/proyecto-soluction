// Botoón para abirr y cerrar menu por id
const btnMenu = document.querySelector('#btnMenu'); 
// Coger el ul que es donde tenemos los items de navegación
const menu = document.querySelector('.idmenu'); 
// Overlay
const overlayMenu = document.querySelector('.overlayMenu');

//btn buscador response
 const searchToggle = document.querySelector('.responseSearchButtonBox');
 const searchBox = document.querySelector('.search-box');
 const searchClose = document.querySelector('.search-close');
    const overlay = document.querySelector('.overlay');

/* */
const searchInput = document.querySelector('.search-input');
const searchResults = document.querySelector('.search-results');
const searchClear = document.querySelector('.search-clear');
const searchSubmit = document.querySelector('.search-submit');

/*BUSCADOR ENDESTOP */
const searchInputDesktop = document.querySelector('.searchBox input');
    /**/ 

/*DATOS LOCALES PARA QUE FUNCIONE EL BUSCADOR */
/*Locales*/
const productosLocales = [
    {
        nombre: "AM 08,AM 12",
        img: "https://tse1.mm.bing.net/th/id/OIP.pYyXF8zC5CVaAG4ZaJiaOAHaF0?cb=ucfimg2ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3",
        url: "https://ecoyura.com/producto/bolsa-kraft-n-12-"
    },
    {
        nombre: "CONECTORES DE E/S",
        img: "https://media.adeo.com/mkp/60d55a4233bf4c3a60a71e53030272b9/media.jpeg?width=3000&height=3000&format=jpg&quality=80&fit=bounds",
        url: "https://ecoyura.com/producto/bolsa-kraft-n-08"
    },
    {
        nombre: "VENTILADORES INDUSTRIALES",
        img: "https://www.jmindustrial.com/productimages/Original/19514-01.jpg",
        url: "https://ecoyura.com/producto/-bolsa-kraft-n-20"
    },
    {
        nombre: "BM 24 CONECTORES",
        img: "https://http2.mlstatic.com/D_NQ_NP_859265-MLB74264897246_022024-O.webp",
        url: "https://ecoyura.com/producto/bolsa-kraft-n-25"
    },
    {
        nombre: "CONECTOR AM 16",
        img: "https://tse1.mm.bing.net/th/id/OIP.2ECQWDFQIeinzT644Qn8hQHaHa?pid=Api&P=0&h=180",
        url: "https://ecoyura.com/producto/-bolsa-kraft-n-30"
    }
];

/*Fin locales */
/*FIN DE BUSQUEDA DE DATOS LOCALES */


// Al hacer click en btnMenu
btnMenu.addEventListener('click', function(){
    if(menu.classList.contains('mostrar')){
        menu.classList.remove('mostrar');
        btnMenu.classList.remove('closeBar'); // Añadir y agregar el closeBar osea el efecto hamburguesa para el icono creado con el span
    }else{
        menu.classList.add('mostrar');
        btnMenu.classList.add('closeBar'); // Añadir y agregar el closeBar osea el efecto hamburguesa para el icono creado con el span
    }
    // Para el overlay
    if(btnMenu.classList.contains('closeBar')){
        overlayMenu.classList.add('displayOverlayMenu');
    }else{
        overlayMenu.classList.remove('displayOverlayMenu');
    }
});

overlayMenu.addEventListener('click', function(){
    overlayMenu.classList.remove('displayOverlayMenu');    
    menu.classList.remove('mostrar');
    btnMenu.classList.remove('closeBar'); 
});




// buscador response Agregando
searchToggle.addEventListener('click', function() {
        searchBox.classList.add('active');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
        setTimeout(() => searchInput.focus(), 100);
    });

searchClose.addEventListener('click', closeSearch);
overlay.addEventListener('click', closeSearch);


function closeSearch() {
        searchBox.classList.remove('active');
        overlay.classList.remove('active');
        document.body.style.overflow = '';
        searchInput.value = '';
        searchResults.innerHTML = '';
        searchClear.style.opacity = '0';
        searchClear.style.visibility = 'hidden';
    }



/*---------------------- BÚSQUEDA EN TIEMPO REAL ----------------------*/

let searchTimeout; // ← NECESARIO

searchInput.addEventListener('input', function () {
    const query = this.value.trim();

    clearTimeout(searchTimeout);

    // Si está vacío → no mostrar nada
    if (query.length === 0) {
        searchResults.innerHTML = '';
        searchClear.style.opacity = '0';
        searchClear.style.visibility = 'hidden';
        return;
    }

    // Mostrar botón limpiar
    searchClear.style.opacity = '1';
    searchClear.style.visibility = 'visible';

    // Mostrar "Buscando productos..."
    searchResults.innerHTML = '<div class="search-loading">Buscando productos...</div>';

    // Esperar 300ms antes de buscar
    searchTimeout = setTimeout(() => {
        performSearch(query);
    }, 300);
});

/*---------------------- BÚSQUEDA AL CLIC ----------------------*/
searchSubmit.addEventListener('click', function(e) {
    e.preventDefault();
    const query = searchInput.value.trim();

    if (query.length > 0) {
        searchResults.innerHTML = '<div class="search-loading">Buscando productos...</div>';
        clearTimeout(searchTimeout);
        performSearch(query);
    }
});

/*---------------------- FUNCIÓN PRINCIPAL ----------------------*/
function performSearch(query) {
    const results = productosLocales.filter(p =>
        p.nombre.toLowerCase().includes(query.toLowerCase())
    );

    searchResults.innerHTML = '';

    if (results.length === 0) {
        searchResults.innerHTML = '<div class="search-no-results">No se encontraron productos</div>';
        return;
    }

    results.forEach(producto => {
        searchResults.innerHTML += `
            <a href="${producto.url}" class="search-result-item">
                <div class="search-result-image">
                    <img src="${producto.img}" alt="${producto.nombre}">
                </div>
                <div class="search-result-info">
                    <h4>${producto.nombre}</h4>
                </div>
            </a>
        `;
    });
}

/*---------------------- LIMPIAR ----------------------*/
searchClear.addEventListener('click', () => {
    searchInput.value = '';
    searchResults.innerHTML = '';
    searchInput.focus();
    searchClear.style.opacity = '0';
    searchClear.style.visibility = 'hidden';
});


/*---------------------- BUSQUEDA EN DESKTOP ----------------------*/

searchInputDesktop.addEventListener('input', function () {
    const query = this.value.trim();

    if (query.length === 0) {
        searchResults.innerHTML = '';
        searchResults.classList.remove('has-results');
        return;
    }

    searchResults.style.display = 'block';


    searchResults.innerHTML = '<div class="search-loading">Buscando productos...</div>';

    clearTimeout(searchTimeout);

    searchTimeout = setTimeout(() => {
        performSearch(query);
    }, 300);
});




// === SUBMENÚ DESPLEGABLE (mejorado) ===
document.querySelectorAll('.submenu-toggle').forEach(toggle => {
  toggle.addEventListener('click', function(e) {
    // Solo prevenir comportamiento en móvil
    if (window.innerWidth <= 1080) {
      e.preventDefault();
      e.stopPropagation();
      
      const parent = this.parentElement;
      
      // Cerrar otros submenús abiertos
      document.querySelectorAll('.submenu.open').forEach(otherSubmenu => {
        if (otherSubmenu !== parent) {
          otherSubmenu.classList.remove('open');
        }
      });
      
      // Abrir/cerrar el submenú actual
      parent.classList.toggle('open');
    }
  });
});

// Cerrar submenús al hacer clic fuera (solo en móvil)
document.addEventListener('click', function(e) {
  if (window.innerWidth <= 1080) {
    if (!e.target.closest('.submenu') && !e.target.closest('#btnMenu')) {
      document.querySelectorAll('.submenu.open').forEach(submenu => {
        submenu.classList.remove('open');
      });
    }
  }
});

// Cerrar submenús al redimensionar la ventana (si pasa de móvil a desktop)
window.addEventListener('resize', function() {
  if (window.innerWidth > 1080) {
    document.querySelectorAll('.submenu.open').forEach(submenu => {
      submenu.classList.remove('open');
    });
  }
});

// Cerrar menú al hacer clic en un enlace del submenú
document.querySelectorAll('.submenu-items a').forEach(link => {
  link.addEventListener('click', function() {
    if (window.innerWidth <= 1080) {
      // Cerrar el menú completo al hacer clic en un enlace del submenú
      menu.classList.remove('mostrar');
      btnMenu.classList.remove('closeBar');
      overlayMenu.classList.remove('displayOverlayMenu');
      
      // Cerrar todos los submenús
      document.querySelectorAll('.submenu.open').forEach(submenu => {
        submenu.classList.remove('open');
      });
    }
  });
});

