/* ================================================================
   SCRIPT PRINCIPAL — IGLESIA CRISTIANA CIUDAD FIEL
   Módulos: Navegación, Carruseles, Calendario, Filtros,
            Animaciones, Formulario, Estadísticas
================================================================ */

'use strict';

// ── Esperar a que el DOM esté completamente cargado ────────────
document.addEventListener('DOMContentLoaded', () => {
  iniciarNavegacion();
  iniciarParticulas();
  iniciarCarruselVersiculo();
  iniciarCarruselTestimonios();
  iniciarPestanas();
  iniciarCalendario();
  iniciarFiltrosPredicaciones();
  iniciarAnimacionesScroll();
  iniciarContadoresEstadisticas();
  iniciarFormularioContacto();
  iniciarBoletin();
  iniciarBotonArriba();
  marcarEnlaceActivo();
});


/* ================================================================
   MÓDULO 1: BARRA DE NAVEGACIÓN
================================================================ */
function iniciarNavegacion() {
  const navbar      = document.getElementById('navbar');
  const hamburguesa = document.getElementById('hamburguesa');
  const navEnlaces  = document.getElementById('navEnlaces');

  // Cambiar estilo al desplazar la página
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('desplazada');
    } else {
      navbar.classList.remove('desplazada');
    }
  });

  // Abrir / cerrar menú móvil
  hamburguesa.addEventListener('click', () => {
    hamburguesa.classList.toggle('abierto');
    navEnlaces.classList.toggle('abierto');
  });

  // Cerrar menú al hacer clic en un enlace
  document.querySelectorAll('.nav-enlace').forEach(enlace => {
    enlace.addEventListener('click', () => {
      hamburguesa.classList.remove('abierto');
      navEnlaces.classList.remove('abierto');
    });
  });

  // Cerrar menú al hacer clic fuera de él
  document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target) && navEnlaces.classList.contains('abierto')) {
      hamburguesa.classList.remove('abierto');
      navEnlaces.classList.remove('abierto');
    }
  });
}

// Resaltar el enlace activo según la sección visible
function marcarEnlaceActivo() {
  const secciones = document.querySelectorAll('section[id]');
  const enlaces   = document.querySelectorAll('.nav-enlace');

  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach(entrada => {
        if (entrada.isIntersecting) {
          enlaces.forEach(enlace => {
            enlace.classList.remove('activo');
            if (enlace.getAttribute('href') === `#${entrada.target.id}`) {
              enlace.classList.add('activo');
            }
          });
        }
      });
    },
    { threshold: 0.45 }
  );

  secciones.forEach(seccion => observador.observe(seccion));
}


/* ================================================================
   MÓDULO 2: PARTÍCULAS FLOTANTES DEL HERO
================================================================ */
function iniciarParticulas() {
  const contenedor = document.getElementById('particulas');
  if (!contenedor) return;

  const totalParticulas = 35;

  for (let i = 0; i < totalParticulas; i++) {
    const particula = document.createElement('div');
    particula.classList.add('hero-particula');

    // Posición horizontal aleatoria
    const posX     = Math.random() * 100;
    const tamano   = Math.random() * 3 + 1;
    const duracion = Math.random() * 12 + 8;
    const retraso  = Math.random() * 8;

    particula.style.left             = `${posX}%`;
    particula.style.bottom           = `-${tamano}px`;
    particula.style.width            = `${tamano}px`;
    particula.style.height           = `${tamano}px`;
    particula.style.animationDuration = `${duracion}s`;
    particula.style.animationDelay   = `${retraso}s`;

    contenedor.appendChild(particula);
  }
}


/* ================================================================
   MÓDULO 3: CARRUSEL DE VERSÍCULOS
================================================================ */
function iniciarCarruselVersiculo() {
  crearCarrusel({
    contenedorId:    'carruselVersiculo',
    claseDiapositiva: '.carrusel-diapositiva',
    puntosId:        'versiculoPuntos',
    btnAntId:        'versiculoAnterior',
    btnSigId:        'versiculoSiguiente',
    intervaloMs:     5500,
    autoPlay:        true
  });
}


/* ================================================================
   MÓDULO 4: CARRUSEL DE TESTIMONIOS
================================================================ */
function iniciarCarruselTestimonios() {
  crearCarrusel({
    contenedorId:    'testimoniosCarrusel',
    claseDiapositiva: '.testimonio-diapositiva',
    puntosId:        'testimoniosPuntos',
    btnAntId:        'testimonioAnterior',
    btnSigId:        'testimonioSiguiente',
    intervaloMs:     7000,
    autoPlay:        true
  });
}

/**
 * Función reutilizable para crear carruseles.
 * @param {Object} config — Configuración del carrusel
 */
function crearCarrusel(config) {
  const contenedor    = document.getElementById(config.contenedorId);
  const puntosConten  = document.getElementById(config.puntosId);
  const btnAnt        = document.getElementById(config.btnAntId);
  const btnSig        = document.getElementById(config.btnSigId);

  if (!contenedor) return;

  const diapositivas = contenedor.querySelectorAll(config.claseDiapositiva);
  let indiceActual   = 0;
  let temporizador   = null;

  // Crear puntos indicadores
  if (puntosConten) {
    diapositivas.forEach((_, i) => {
      const punto = document.createElement('button');
      punto.classList.add('punto');
      if (i === 0) punto.classList.add('activo');
      punto.setAttribute('aria-label', `Ir a diapositiva ${i + 1}`);
      punto.addEventListener('click', () => irA(i));
      puntosConten.appendChild(punto);
    });
  }

  // Función: mostrar diapositiva específica
  function irA(indice) {
    diapositivas[indiceActual].classList.remove('activa');
    actualizarPunto(indiceActual, false);

    indiceActual = (indice + diapositivas.length) % diapositivas.length;

    diapositivas[indiceActual].classList.add('activa');
    actualizarPunto(indiceActual, true);
  }

  // Actualizar punto activo
  function actualizarPunto(indice, activo) {
    if (!puntosConten) return;
    const puntos = puntosConten.querySelectorAll('.punto');
    if (puntos[indice]) {
      puntos[indice].classList.toggle('activo', activo);
    }
  }

  // Siguiente diapositiva
  function siguiente() {
    irA(indiceActual + 1);
  }

  // Diapositiva anterior
  function anterior() {
    irA(indiceActual - 1);
  }

  // Iniciar reproducción automática
  function iniciarAutoPlay() {
    if (config.autoPlay) {
      temporizador = setInterval(siguiente, config.intervaloMs);
    }
  }

  // Detener reproducción automática
  function detenerAutoPlay() {
    if (temporizador) {
      clearInterval(temporizador);
      temporizador = null;
    }
  }

  // Botones de navegación
  if (btnSig) {
    btnSig.addEventListener('click', () => {
      detenerAutoPlay();
      siguiente();
      iniciarAutoPlay();
    });
  }

  if (btnAnt) {
    btnAnt.addEventListener('click', () => {
      detenerAutoPlay();
      anterior();
      iniciarAutoPlay();
    });
  }

  // Soporte táctil (deslizar en móvil)
  let xInicio = 0;
  contenedor.addEventListener('touchstart', (e) => {
    xInicio = e.touches[0].clientX;
  }, { passive: true });

  contenedor.addEventListener('touchend', (e) => {
    const xFin = e.changedTouches[0].clientX;
    const diff = xInicio - xFin;
    if (Math.abs(diff) > 50) {
      detenerAutoPlay();
      diff > 0 ? siguiente() : anterior();
      iniciarAutoPlay();
    }
  }, { passive: true });

  // Iniciar
  iniciarAutoPlay();
}


/* ================================================================
   MÓDULO 5: PESTAÑAS (ACERCA DE NOSOTROS)
================================================================ */
function iniciarPestanas() {
  const botones = document.querySelectorAll('.pestana-btn');

  botones.forEach(boton => {
    boton.addEventListener('click', () => {
      const idPestana = boton.getAttribute('data-pestana');

      // Quitar clase activa de todos los botones y contenidos
      document.querySelectorAll('.pestana-btn').forEach(b => b.classList.remove('activa'));
      document.querySelectorAll('.pestana-contenido').forEach(c => c.classList.remove('activa'));

      // Activar botón y contenido seleccionado
      boton.classList.add('activa');
      const contenido = document.getElementById(`pestana-${idPestana}`);
      if (contenido) contenido.classList.add('activa');
    });
  });
}


/* ================================================================
   MÓDULO 6: CALENDARIO INTERACTIVO
================================================================ */
function iniciarCalendario() {
  const grilla    = document.getElementById('calendarioGrid');
  const titulo    = document.getElementById('calTitulo');
  const btnAnt    = document.getElementById('calAnterior');
  const btnSig    = document.getElementById('calSiguiente');

  if (!grilla) return;

  // Fechas con eventos programados
  const diasConEventos = {
    16: 'Servicio Dominical',
    19: 'Grupos Pequeños',
    22: 'Vigilia de Oración',
    29: 'Obra Social'
  };

  // Estado: mes y año actual
  let fechaActual = new Date();
  let mes = fechaActual.getMonth();
  let anio = fechaActual.getFullYear();

  const nombresMeses = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
  ];

  // Renderizar el calendario
  function renderizarCalendario() {
    grilla.innerHTML = '';
    titulo.textContent = `${nombresMeses[mes]} ${anio}`;

    const primerDia    = new Date(anio, mes, 1).getDay();
    const diasEnMes    = new Date(anio, mes + 1, 0).getDate();
    const hoy          = new Date();

    // Celdas vacías antes del primer día
    for (let i = 0; i < primerDia; i++) {
      const celda = document.createElement('div');
      celda.classList.add('cal-dia', 'vacio');
      grilla.appendChild(celda);
    }

    // Días del mes
    for (let dia = 1; dia <= diasEnMes; dia++) {
      const celda = document.createElement('div');
      celda.classList.add('cal-dia');
      celda.textContent = dia;

      // Marcar hoy
      if (
        dia === hoy.getDate() &&
        mes === hoy.getMonth() &&
        anio === hoy.getFullYear()
      ) {
        celda.classList.add('hoy');
      }

      // Marcar días con evento
      if (diasConEventos[dia] && mes === fechaActual.getMonth()) {
        celda.classList.add('tiene-evento');
        celda.title = diasConEventos[dia];
      }

      // Tooltip al hacer clic en un día con evento
      celda.addEventListener('click', () => {
        if (diasConEventos[dia] && mes === fechaActual.getMonth()) {
          mostrarTooltipEvento(celda, diasConEventos[dia]);
        }
      });

      grilla.appendChild(celda);
    }
  }

  // Mostrar un pequeño mensaje al hacer clic en un evento
  function mostrarTooltipEvento(elemento, nombreEvento) {
    const existente = document.querySelector('.tooltip-evento');
    if (existente) existente.remove();

    const tooltip = document.createElement('div');
    tooltip.classList.add('tooltip-evento');
    tooltip.textContent = nombreEvento;
    tooltip.style.cssText = `
      position: fixed;
      background: var(--dorado, #c9a84c);
      color: #000;
      padding: 6px 12px;
      border-radius: 4px;
      font-size: 0.75rem;
      font-weight: 600;
      pointer-events: none;
      z-index: 9999;
      letter-spacing: 0.05em;
      box-shadow: 0 4px 12px rgba(0,0,0,0.4);
    `;

    const rect = elemento.getBoundingClientRect();
    tooltip.style.top  = `${rect.top - 40}px`;
    tooltip.style.left = `${rect.left + rect.width / 2}px`;
    tooltip.style.transform = 'translateX(-50%)';

    document.body.appendChild(tooltip);
    setTimeout(() => tooltip.remove(), 2500);
  }

  // Botones de navegación del calendario
  btnAnt.addEventListener('click', () => {
    mes--;
    if (mes < 0) { mes = 11; anio--; }
    renderizarCalendario();
  });

  btnSig.addEventListener('click', () => {
    mes++;
    if (mes > 11) { mes = 0; anio++; }
    renderizarCalendario();
  });

  // Renderizar al iniciar
  renderizarCalendario();
}


/* ================================================================
   MÓDULO 7: FILTROS DE PREDICACIONES
================================================================ */
function iniciarFiltrosPredicaciones() {
  const botones      = document.querySelectorAll('.filtro-btn');
  const predicaciones = document.querySelectorAll('.tarjeta-predicacion');

  botones.forEach(boton => {
    boton.addEventListener('click', () => {
      const filtro = boton.getAttribute('data-filtro');

      // Actualizar botón activo
      botones.forEach(b => b.classList.remove('activo'));
      boton.classList.add('activo');

      // Mostrar / ocultar tarjetas con animación
      predicaciones.forEach(tarjeta => {
        const categoria = tarjeta.getAttribute('data-categoria');
        const coincide  = filtro === 'todos' || categoria === filtro;

        tarjeta.style.transition = 'opacity 0.3s ease, transform 0.3s ease';

        if (coincide) {
          tarjeta.classList.remove('oculta');
          setTimeout(() => {
            tarjeta.style.opacity   = '1';
            tarjeta.style.transform = 'translateY(0)';
          }, 10);
        } else {
          tarjeta.style.opacity   = '0';
          tarjeta.style.transform = 'translateY(10px)';
          setTimeout(() => tarjeta.classList.add('oculta'), 300);
        }
      });
    });
  });
}


/* ================================================================
   MÓDULO 8: ANIMACIONES AL HACER SCROLL
================================================================ */
function iniciarAnimacionesScroll() {
  const elementos = document.querySelectorAll('.aparicion');

  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada, indice) => {
        if (entrada.isIntersecting) {
          // Retraso escalonado para elementos consecutivos
          setTimeout(() => {
            entrada.target.classList.add('visible');
          }, indice * 80);
          observador.unobserve(entrada.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    }
  );

  elementos.forEach(el => observador.observe(el));
}


/* ================================================================
   MÓDULO 9: CONTADORES ANIMADOS DE ESTADÍSTICAS
================================================================ */
function iniciarContadoresEstadisticas() {
  const contadores = document.querySelectorAll('.estadistica-numero');
  let yaAnimado    = false;

  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach(entrada => {
        if (entrada.isIntersecting && !yaAnimado) {
          yaAnimado = true;
          contadores.forEach(contador => animarContador(contador));
        }
      });
    },
    { threshold: 0.5 }
  );

  const seccion = document.querySelector('.estadisticas-grid');
  if (seccion) observador.observe(seccion);

  /**
   * Animar el contador desde 0 hasta el valor objetivo.
   * @param {HTMLElement} elemento — Elemento del contador
   */
  function animarContador(elemento) {
    const objetivo  = parseInt(elemento.getAttribute('data-objetivo'), 10);
    const duracion  = 1800; // milisegundos
    const pasos     = 60;
    const incremento = objetivo / pasos;
    let valorActual  = 0;
    let paso         = 0;

    const temporizador = setInterval(() => {
      paso++;
      valorActual = Math.min(Math.round(incremento * paso), objetivo);
      elemento.textContent = valorActual;

      if (paso >= pasos) {
        clearInterval(temporizador);
        elemento.textContent = objetivo;
      }
    }, duracion / pasos);
  }
}


/* ================================================================
   MÓDULO 10: FORMULARIO DE CONTACTO
================================================================ */
function iniciarFormularioContacto() {
  const btnEnviar      = document.getElementById('btnEnviar');
  const mensajeExito   = document.getElementById('mensajeExito');
  const campoNombre    = document.getElementById('nombre');
  const campoCorreo    = document.getElementById('correo');
  const campoMensaje   = document.getElementById('mensaje');

  if (!btnEnviar) return;

  btnEnviar.addEventListener('click', () => {
    // Validación básica de campos requeridos
    const nombre  = campoNombre?.value.trim();
    const correo  = campoCorreo?.value.trim();
    const mensaje = campoMensaje?.value.trim();

    if (!nombre || !correo || !mensaje) {
      resaltarCamposVacios([campoNombre, campoCorreo, campoMensaje]);
      return;
    }

    if (!validarCorreo(correo)) {
      resaltarCampo(campoCorreo);
      return;
    }

    // Simular envío exitoso
    btnEnviar.disabled = true;
    btnEnviar.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';

    setTimeout(() => {
      mensajeExito.classList.add('mostrar');
      btnEnviar.disabled = false;
      btnEnviar.innerHTML = '<i class="fas fa-paper-plane"></i> Enviar Mensaje';

      // Limpiar formulario
      if (campoNombre)  campoNombre.value  = '';
      if (campoCorreo)  campoCorreo.value  = '';
      if (campoMensaje) campoMensaje.value = '';

      // Ocultar mensaje de éxito después de 5 segundos
      setTimeout(() => mensajeExito.classList.remove('mostrar'), 5000);
    }, 1200);
  });

  // Remover resaltado al escribir
  [campoNombre, campoCorreo, campoMensaje].forEach(campo => {
    if (campo) {
      campo.addEventListener('input', () => {
        campo.style.borderColor = '';
      });
    }
  });
}

// Validar formato de correo electrónico
function validarCorreo(correo) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);
}

// Resaltar campos vacíos con borde rojo
function resaltarCamposVacios(campos) {
  campos.forEach(campo => {
    if (campo && !campo.value.trim()) {
      resaltarCampo(campo);
    }
  });
}

// Resaltar un campo específico
function resaltarCampo(campo) {
  if (!campo) return;
  campo.style.borderColor = '#f87171';
  campo.focus();
  setTimeout(() => {
    campo.style.borderColor = '';
  }, 2500);
}


/* ================================================================
   MÓDULO 11: SUSCRIPCIÓN AL BOLETÍN
================================================================ */
function iniciarBoletin() {
  const btnBoletin    = document.getElementById('btnBoletin');
  const inputCorreo   = document.getElementById('boletinCorreo');
  const boletinExito  = document.getElementById('boletinExito');

  if (!btnBoletin) return;

  btnBoletin.addEventListener('click', () => {
    const correo = inputCorreo?.value.trim();

    if (!correo || !validarCorreo(correo)) {
      if (inputCorreo) {
        inputCorreo.style.borderColor = '#f87171';
        setTimeout(() => {
          inputCorreo.style.borderColor = '';
        }, 2000);
      }
      return;
    }

    // Simular suscripción exitosa
    btnBoletin.disabled = true;
    btnBoletin.textContent = 'Procesando...';

    setTimeout(() => {
      boletinExito.classList.add('mostrar');
      btnBoletin.disabled = false;
      btnBoletin.textContent = 'Suscribirme';
      if (inputCorreo) inputCorreo.value = '';

      setTimeout(() => boletinExito.classList.remove('mostrar'), 5000);
    }, 1000);
  });

  // Suscribir también al presionar Enter
  if (inputCorreo) {
    inputCorreo.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') btnBoletin.click();
    });
  }
}


/* ================================================================
   MÓDULO 12: BOTÓN VOLVER ARRIBA
================================================================ */
function iniciarBotonArriba() {
  const btn = document.getElementById('btnArriba');
  if (!btn) return;

  // Mostrar botón al bajar suficientemente
  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  });

  // Desplazar suavemente al inicio
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}


/* ================================================================
   MÓDULO 13: EFECTOS ADICIONALES — TARJETAS PREDICACIÓN
================================================================ */
// Efecto visual al reproducir un sermón
document.querySelectorAll('.predicacion-reproducir').forEach(btn => {
  btn.addEventListener('click', function () {
    // Simular estado de reproducción
    const icono = this.querySelector('i');
    const estaReproduciendo = icono.classList.contains('fa-pause');

    document.querySelectorAll('.predicacion-reproducir i').forEach(i => {
      i.classList.remove('fa-pause');
      i.classList.add('fa-play');
      i.closest('button').style.background = '';
      i.closest('button').style.color = '';
    });

    if (!estaReproduciendo) {
      icono.classList.remove('fa-play');
      icono.classList.add('fa-pause');
      this.style.background = 'var(--dorado)';
      this.style.color = 'var(--negro)';
    }
  });
});


/* ================================================================
   MÓDULO 14: EFECTO PARALLAX SUAVE EN EL HERO
================================================================ */
window.addEventListener('scroll', () => {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  const desplazamiento = window.scrollY;
  // Efecto parallax sutil en el contenido del hero
  const contenido = hero.querySelector('.hero-contenido');
  if (contenido && desplazamiento < window.innerHeight) {
    contenido.style.transform = `translateY(${desplazamiento * 0.2}px)`;
    contenido.style.opacity   = `${1 - desplazamiento / (window.innerHeight * 0.8)}`;
  }
}, { passive: true });


/* ================================================================
   MÓDULO 15: CURSOR PERSONALIZADO (solo escritorio)
================================================================ */
(function iniciarCursorPersonalizado() {
  // Solo en dispositivos con ratón
  if (window.matchMedia('(pointer: coarse)').matches) return;

  const cursor  = document.createElement('div');
  const sombra  = document.createElement('div');

  cursor.style.cssText = `
    position: fixed;
    width: 8px;
    height: 8px;
    background: var(--dorado, #c9a84c);
    border-radius: 50%;
    pointer-events: none;
    z-index: 99999;
    transform: translate(-50%, -50%);
    transition: transform 0.1s ease;
  `;

  sombra.style.cssText = `
    position: fixed;
    width: 32px;
    height: 32px;
    border: 1px solid rgba(201, 168, 76, 0.35);
    border-radius: 50%;
    pointer-events: none;
    z-index: 99998;
    transform: translate(-50%, -50%);
    transition: all 0.18s ease;
  `;

  document.body.appendChild(cursor);
  document.body.appendChild(sombra);

  document.addEventListener('mousemove', (e) => {
    cursor.style.left = `${e.clientX}px`;
    cursor.style.top  = `${e.clientY}px`;
    sombra.style.left = `${e.clientX}px`;
    sombra.style.top  = `${e.clientY}px`;
  });

  // Agrandar cursor sobre elementos interactivos
  const interactivos = 'a, button, .carrusel-btn, .filtro-btn, .pestana-btn, .cal-dia';
  document.querySelectorAll(interactivos).forEach(el => {
    el.addEventListener('mouseenter', () => {
      sombra.style.transform = 'translate(-50%, -50%) scale(1.8)';
      sombra.style.borderColor = 'rgba(201, 168, 76, 0.6)';
    });
    el.addEventListener('mouseleave', () => {
      sombra.style.transform = 'translate(-50%, -50%) scale(1)';
      sombra.style.borderColor = 'rgba(201, 168, 76, 0.35)';
    });
  });
})();
