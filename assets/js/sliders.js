/*const categoriesSwiper = new Swiper('.categories-swiper', {
    navigation: {
        nextEl: '.categories-swiper-nav.next',
        prevEl: '.categories-swiper-nav.prev',
    }
}); */

       
      // Configuración del slider de categorías
      /*  document.addEventListener('DOMContentLoaded', function() {
            const categoriesSwiper = new Swiper('.categories-swiper', {
                slidesPerView: 'auto',
                centeredSlides: false,
                loop: true,
                spaceBetween: 10,
                navigation: {
                    nextEl: '.categories-swiper-nav.next',
                    prevEl: '.categories-swiper-nav.prev',
                },
                breakpoints: {
                    315: {
                        slidesPerView: 2,
                        spaceBetween: 10
                    },
                    480: {
                        slidesPerView: 2,
                        spaceBetween: 10
                    },
                    576: {
                        slidesPerView: 3,
                        spaceBetween: 10
                    },
                    768: {
                        slidesPerView: 4,
                        spaceBetween: 15
                    },
                    1024: {
                        slidesPerView: 6,
                        spaceBetween: 20
                    }
                }
            });
            
            // Redirección al hacer clic
            document.querySelectorAll('.category-item').forEach(item => {
                item.addEventListener('click', function(e) {
                    window.location.href = this.getAttribute('href');
                });
            });
        });*/

/*loop: true,
        autoplay: {
            delay: 5000,   // cada 5 segundos
            disableOnInteraction: false, // sigue aunque el usuario toque algo
        },
        speed: 800, // movimiento suave (0.8s) */

         // Configuración del slider de productos
        document.addEventListener('DOMContentLoaded', function() {
            const productsSwiper = new Swiper('.products-swiper', {
                slidesPerView: 4,
                spaceBetween: 20,
                loop: true,
                autoplay: {
                delay: 5000,   // cada 5 segundos
                disableOnInteraction: false, // sigue aunque el usuario toque algo
                  },
                speed: 800, // movimiento suave (0.8s) */
                navigation: {
                    nextEl: '.products-swiper-nav.next',
                    prevEl: '.products-swiper-nav.prev',
                },
                breakpoints: {
                    315: {
                        slidesPerView: 1,
                        spaceBetween: 15
                    },
                    480: {
                        slidesPerView: 1,
                        spaceBetween: 15
                    },
                    480: {
                        slidesPerView: 2,
                        spaceBetween: 5
                    },
                    576: {
                        slidesPerView: 2,
                        spaceBetween: 15
                    },
                    768: {
                        slidesPerView: 3,
                        spaceBetween: 20
                    },
                    1024: {
                        slidesPerView: 4,
                        spaceBetween: 20
                    }
                }
            });
        });


        /* CATEGORIAS - (COPIA PRODUCTOS) */
          // Configuración del slider de productos
        document.addEventListener('DOMContentLoaded', function() {
    const productsSwiper = new Swiper('.categorias-swiper', {
        slidesPerView: 4,
        spaceBetween: 20,
        loop: true,
        autoplay: {
            delay: 5000,   // cada 5 segundos
            disableOnInteraction: false, // sigue aunque el usuario toque algo
        },
        speed: 800, // movimiento suave (0.8s)

        navigation: {
            nextEl: '.categories-swiper-nav.next',
            prevEl: '.categories-swiper-nav.prev'
        },
        breakpoints: {
            315: { slidesPerView: 1, spaceBetween: 15 },
            380: { slidesPerView: 2, spaceBetween: 5 },
            576: { slidesPerView: 2, spaceBetween: 15 },
            768: { slidesPerView: 3, spaceBetween: 20 },
            1024: { slidesPerView: 5, spaceBetween: 20 } /* aqui modificamos para mostrar 5 contenedores no me sale flecha modficar luego */
        }
    });
});




/* productos destacados - (COPIA PRODUCTOS) */
          // Configuración del slider de productos
        document.addEventListener('DOMContentLoaded', function() {
    const productsSwiper = new Swiper('.prodDestacado-swiper', {
        slidesPerView: 4,
        spaceBetween: 20,
        loop: true,
        autoplay: {
            delay: 5000,   // cada 5 segundos
            disableOnInteraction: false, // sigue aunque el usuario toque algo
        },
        speed: 800, // movimiento suave (0.8s)
        navigation: {
            nextEl: '.prodDestacado-swiper-nav.next',
            prevEl: '.prodDestacado-swiper-nav.prev'
        },
        breakpoints: {
            315: { slidesPerView: 1, spaceBetween: 15 },
            380: { slidesPerView: 2, spaceBetween: 5 },
            576: { slidesPerView: 2, spaceBetween: 15 },
            768: { slidesPerView: 3, spaceBetween: 20 },
            1024: { slidesPerView: 4, spaceBetween: 20 }
        }
    });
});






        // Configuración del slider de logos
      /*  document.addEventListener('DOMContentLoaded', function() {
            const logosSwiper = new Swiper('.logos-swiper', {
                slidesPerView: 5,
                spaceBetween: 20,
                loop: true,
                navigation: {
                    nextEl: '.logos-swiper-nav.next',
                    prevEl: '.logos-swiper-nav.prev',
                },
                breakpoints: {
                    0: {
                        slidesPerView: 2,
                        spaceBetween: 15
                    },
                    768: {
                        slidesPerView: 3,
                        spaceBetween: 20
                    },
                    1024: {
                        slidesPerView: 5,
                        spaceBetween: 30
                    }
                }
            });
        });*/

          document.addEventListener('DOMContentLoaded', function() {
    const logosSwiper = new Swiper('.logos-swiper', {
        slidesPerView: 5,
        spaceBetween: 20,
        loop: true,
        speed: 2000, // velocidad suave del movimiento (ms)

        autoplay: {
            delay: 0,           // 0 = movimiento continuo sin pausas
            disableOnInteraction: false, 
        },

        navigation: {
            nextEl: '.logos-swiper-nav.next',
            prevEl: '.logos-swiper-nav.prev',
        },

        breakpoints: {
            0: {
                slidesPerView: 2,
                spaceBetween: 15
            },
            768: {
                slidesPerView: 3,
                spaceBetween: 20
            },
            1024: {
                slidesPerView: 5,
                spaceBetween: 30
            }
        }
    });
});



// TESTIMONIO SLAIDER
document.addEventListener('DOMContentLoaded', function() {
    const testimonioSwiper = new Swiper('.testimonioSwiper', {
        // Configuración básica
        slidesPerView: 1,
        spaceBetween: 30,
        loop: true,
        
        // HABILITA arrastre y click
        grabCursor: true,
        allowTouchMove: true,
        
        // Navegación con flechas personalizadas
        navigation: {
            nextEl: '#TRight',
            prevEl: '#TLeft',
        },
        
        // Configuración de paginación SIMPLIFICADA
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
            dynamicBullets: true, // Agrega esto
        },
        
        // Añade estas opciones para mejor control de mouse
        mousewheel: false,
        keyboard: {
            enabled: true,
        },
        
        // Configuración responsiva
        breakpoints: {
            768: {
                slidesPerView: 2,
                spaceBetween: 30
            },
            1200: {
                slidesPerView: 3,
                spaceBetween: 30
            }
        },
        
        // IMPORTANTE: Agrega esto para mejorar el comportamiento
        on: {
            init: function() {
                console.log('Swiper inicializado correctamente');
            }
        }
    });
});