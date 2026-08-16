// POO

class Tarea {
    constructor(descripcion, categoria, fecha) {
        this.id = Date.now();
        this.descripcion = descripcion;
        this.categoria = categoria;
        this.fecha = fecha;
        this.fechaCreacion = new Date();
        this.estado = "pendiente";
    }

    cambiarEstado() {
        if (this.estado === "pendiente") {
            this.estado = "completada";
        } else {
            this.estado = "pendiente";
        }
    }
}

class GestorTareas {
    constructor() {
        this.tareas = [];
    }

    agregarTarea(tarea) {
        this.tareas.push(tarea);
    }

    eliminarTarea(id) {
        this.tareas = this.tareas.filter(tarea => tarea.id !== id);
    }

    // ES6

    obtenerTareas() {
        return [...this.tareas];
    }
}

// Instancia principal

const gestor = new GestorTareas();

// Instanciación

const tareaEjemplo = new Tarea("meditar 10 minutos", "meditacion", new Date());
gestor.agregarTarea(tareaEjemplo);
console.log(gestor.tareas);

// ES6: rest operator, junta varios datos sueltos en un array

const registrarEvento = (...datos) => {
    console.log("evento:", ...datos);
};

// Ref al DOM

const formTarea = document.getElementById("formTarea");
const txtIntencion = document.getElementById("txtIntencion");
const btnGuardar = document.getElementById("btnGuardar");
btnGuardar.disabled = true;
const listaIntenciones = document.getElementById("listaIntenciones");
const botonesCategoria = document.querySelectorAll(".categoria");
const mensajeProgreso = document.getElementById("msjProgreso");
const burbujasSemana = document.getElementById("burbujasSemana");
const btnSemanaAnterior = document.getElementById("semanaAnterior");
const btnSemanaSiguiente = document.getElementById("semanaSiguiente");
const btnHistorial = document.getElementById("btnHistorial");
const historialTareas = document.getElementById("historialTareas");

let categoriaSeleccionada = null;
let offsetSemana = 0;
let historialVisible = false;

let fechaSeleccionada = new Date();
fechaSeleccionada.setHours(0, 0, 0, 0);

// Seleccion categoria

const tipsCategorias = {
    domestica: "orden para tu espacio",
    meditacion: "un momento para respirar",
    proposito: "una meta que te importa",
    estudio: "avanza a tu ritmo",
    entrenamiento: "mueve el cuerpo",
    social: "tiempo con quienes quieres"
};

botonesCategoria.forEach((boton) => {
    boton.addEventListener("click", () => {
        categoriaSeleccionada = boton.dataset.categoria;
        botonesCategoria.forEach((b) => b.classList.remove("seleccionada"));
        boton.classList.add("seleccionada");
    });

    // mouseover: crea una pequeña nube con la pista, justo sobre el boton
    boton.addEventListener("mouseover", () => {
        const nube = document.createElement("span");
        nube.className = "tooltip-categoria";
        nube.textContent = tipsCategorias[boton.dataset.categoria] || "";
        boton.appendChild(nube);
    });

    boton.addEventListener("mouseout", () => {
        const nubeExistente = boton.querySelector(".tooltip-categoria");
        if (nubeExistente) {
            nubeExistente.remove();
        }
    });
});

// Calendario nav semanal

const nombresDias = ["lun", "mar", "mié", "jue", "vie", "sáb", "dom"];

const obtenerLunes = (offset) => {
    const hoy = new Date();
    const diaSemana = hoy.getDay();
    const diferenciaLunes = diaSemana === 0 ? -6 : 1 - diaSemana;
    const lunes = new Date(hoy);
    lunes.setDate(hoy.getDate() + diferenciaLunes + offset * 7);
    lunes.setHours(0, 0, 0, 0);
    return lunes;
};

const renderBurbujas = () => {
    burbujasSemana.innerHTML = "";
    const lunes = obtenerLunes(offsetSemana);

    for (let i = 0; i < 7; i++) {
        const dia = new Date(lunes);
        dia.setDate(lunes.getDate() + i);

        const esActiva = dia.toDateString() === fechaSeleccionada.toDateString();

        const burbuja = document.createElement("button");
        burbuja.className = "burbuja-dia" + (esActiva ? " burbuja-activa" : "");
        burbuja.innerHTML = `${nombresDias[i]}<br>${dia.getDate()}`;

        burbuja.addEventListener("click", () => {
            fechaSeleccionada = dia;
            renderBurbujas();
            mostrarTareas();
        });

        burbujasSemana.appendChild(burbuja);
    }
};

btnSemanaAnterior.addEventListener("click", () => {
    offsetSemana--;
    renderBurbujas();
});

btnSemanaSiguiente.addEventListener("click", () => {
    offsetSemana++;
    renderBurbujas();
});

// Tareas del dia

const obtenerTareasDelDia = () => {
    return gestor.obtenerTareas().filter((tarea) =>
        new Date(tarea.fecha).toDateString() === fechaSeleccionada.toDateString()
    );
};

// Mostrar tareaas en pantalla

const mostrarTareas = () => {
    listaIntenciones.innerHTML = "";

    obtenerTareasDelDia().forEach((tarea) => {
        const { id, descripcion, categoria, estado } = tarea;
        const marcada = estado === "completada";

        listaIntenciones.innerHTML += `
            <li class="list-group-item">
                <span class="${marcada ? "tarea-completada" : ""}">${descripcion}</span>
                <small>${categoria} · <span class="contador" data-id="${id}"></span></small>
                <div class="acciones-tarea">
                    <button class="completar ${marcada ? "completar-activo" : ""}" data-id="${id}">${marcada ? "✓" : ""}</button>
                    <button class="eliminar" data-id="${id}">eliminar</button>
                </div>
            </li>
        `;
    });
};

// Historial semanas anteriores

const mostrarHistorial = () => {
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);

    const tareasPasadas = gestor.obtenerTareas()
        .filter((tarea) => new Date(tarea.fecha) < hoy);

    if (tareasPasadas.length === 0) {
        historialTareas.innerHTML = `<p class="historial-vacio">no hay tareas de semanas anteriores todavía</p>`;
        return;
    }

    historialTareas.innerHTML = "";
    tareasPasadas.forEach((tarea) => {
        const { descripcion, categoria, fecha } = tarea;
        const fechaTexto = new Date(fecha).toLocaleDateString("es-CL");

        historialTareas.innerHTML += `
            <div class="historial-item">
                <span>${descripcion}</span>
                <small>${categoria} · ${fechaTexto}</small>
            </div>
        `;
    });
};

btnHistorial.addEventListener("click", () => {
    historialVisible = !historialVisible;

    if (historialVisible) {
        mostrarHistorial();
        btnHistorial.textContent = "ocultar semanas anteriores";
    } else {
        historialTareas.innerHTML = "";
        btnHistorial.textContent = "ver semanas anteriores";
    }
});

// Localstorage

const guardarLocalStorage = () => {
    localStorage.setItem("tareasCauce", JSON.stringify(gestor.tareas));
};

const cargarLocalStorage = () => {
    const datosGuardados = JSON.parse(localStorage.getItem("tareasCauce")) || [];

    // reconstruye instancias reales de Tarea (con sus metodos),
    // no solo objetos planos, conservando sus datos originales
    gestor.tareas = datosGuardados.map((dato) => {
        const tarea = new Tarea(dato.descripcion, dato.categoria, dato.fecha);
        tarea.id = dato.id;
        tarea.fechaCreacion = dato.fechaCreacion;
        tarea.estado = dato.estado;
        return tarea;
    });
};

// Consumo de api

const guardarTareaAPI = async (tarea) => {
    try {
        const respuesta = await fetch("https://jsonplaceholder.typicode.com/posts", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(tarea)
        });
        const datos = await respuesta.json();
        console.log("tarea guardada en la API:", datos);
    } catch (error) {
        console.error("error al guardar la tarea en la API:", error);
    }
};

const obtenerTareasAPI = async () => {
    try {
        const respuesta = await fetch("https://jsonplaceholder.typicode.com/todos?_limit=5");
        const datos = await respuesta.json();
        console.log("tareas de ejemplo obtenidas desde la API:", datos);
    } catch (error) {
        console.error("error al obtener tareas desde la API:", error);
    }
};

// Guardar nueva tarea

const guardarNuevaTarea = () => {
    const texto = txtIntencion.value.trim();

    if (texto === "") {
        alert("Escribe algo primero");
        return;
    }
    if (!categoriaSeleccionada) {
        alert("Selecciona una categoría primero");
        return;
    }

    btnGuardar.disabled = true;
    btnGuardar.textContent = "...";

    setTimeout(() => {
        const nuevaTarea = new Tarea(texto, categoriaSeleccionada, fechaSeleccionada);
        gestor.agregarTarea(nuevaTarea);
        guardarLocalStorage();
        guardarTareaAPI(nuevaTarea);
        registrarEvento("tarea creada", nuevaTarea.descripcion, nuevaTarea.categoria);
        mostrarTareas();
        txtIntencion.value = "";

        categoriaSeleccionada = null;
        botonesCategoria.forEach((b) => b.classList.remove("seleccionada"));

        btnGuardar.disabled = true;
        btnGuardar.textContent = "+";

        setTimeout(() => {
            const cantidadHoy = obtenerTareasDelDia().length;
            mensajeProgreso.querySelector("p").textContent =
                `llevas ${cantidadHoy} propósito(s) para este día, vas muy bien`;
        }, 2000);

    }, 600);
};

// submit: se dispara con el boton O al presionar Enter, gracias al <form>

formTarea.addEventListener("submit", (e) => {
    e.preventDefault();
    guardarNuevaTarea();
});

// keyup: habilita el boton "+" solo si hay texto escrito

txtIntencion.addEventListener("keyup", () => {
    btnGuardar.disabled = txtIntencion.value.trim() === "";
});

// Eliminar tarea y completar tarea

listaIntenciones.addEventListener("click", (e) => {
    if (e.target.classList.contains("eliminar")) {
        const id = Number(e.target.dataset.id);
        gestor.eliminarTarea(id);
        guardarLocalStorage();
        mostrarTareas();
    }

    if (e.target.classList.contains("completar")) {
        const id = Number(e.target.dataset.id);
        let tareaEncontrada = null;

        for (let i = 0; i < gestor.tareas.length; i++) {
            if (gestor.tareas[i].id === id) {
                tareaEncontrada = gestor.tareas[i];
            }
        }

        if (tareaEncontrada) {
            tareaEncontrada.cambiarEstado();
            guardarLocalStorage();
            mostrarTareas();
        }
    }
});

// Contador regresivo

const actualizarContadores = () => {
    gestor.obtenerTareas().forEach((tarea) => {
        const span = document.querySelector(`.contador[data-id="${tarea.id}"]`);
        if (!span) return;

        const ahora = new Date();
        const finDelDia = new Date(tarea.fecha);
        finDelDia.setHours(23, 59, 59, 999);

        const diferencia = finDelDia - ahora;

        if (diferencia <= 0) {
            span.textContent = "vencida";
        } else {
            const horas = Math.floor(diferencia / (1000 * 60 * 60));
            const minutos = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));
            span.textContent = `faltan ${horas}h ${minutos}m`;
        }
    });
};

setInterval(actualizarContadores, 1000);

// Inicia

cargarLocalStorage();
obtenerTareasAPI();
renderBurbujas();
mostrarTareas();