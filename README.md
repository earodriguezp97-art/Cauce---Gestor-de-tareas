# Cauce

Direcciona tu semana y enfócate para lograr tus propósitos.

Cauce es una aplicación de gestión de tareas desarrollada como proyecto final del módulo de Programación Avanzada en JavaScript (Bootcamp Front-End). A diferencia de un gestor de tareas genérico, está pensada con un enfoque de bienestar y contención: organiza propósitos diarios en categorías como meditación, entrenamiento, estudio, tareas domésticas y espacio social, con un diseño minimalista y una paleta de colores propia.

## Tecnologías utilizadas

- HTML5
- CSS3
- Bootstrap 5.3.8
- JavaScript ES6+
- LocalStorage
- Fetch API (JSONPlaceholder)

## Cómo ejecutarlo

1. Clonar o descargar el repositorio
2. Abrir `index.html` en el navegador (recomendado usar una extensión tipo Live Server)

No requiere instalación de dependencias ni servidor backend.

## Funcionalidades

- Crear propósitos diarios, asignados a una categoría
- Navegación semanal por calendario (burbujas de días, con avance/retroceso de semana)
- Marcar propósitos como completados
- Eliminar propósitos
- Contador regresivo por tarea
- Historial de semanas anteriores
- Persistencia de datos con `localStorage`
- Registro de ejemplo contra una API externa (JSONPlaceholder)

## Explicación del proyecto

### Introducción

Cauce es una aplicación que creé bajo la consigna de un gestor de tareas, en la que le di el enfoque de tareas o propósitos diarios centrados en lograr generar hábitos como la meditación, el deporte y tener espacio social para el ocio, además de tareas de estudio y domésticas. Es una aplicación sencilla, intuitiva y fácil de usar.

### Paso 1 — Orientación a Objetos

La clase `Tarea` contiene los objetos que estructuran una tarea a ser agregada por un usuario que le entrega valores para ser identificada con un id, descripción, la fecha escogida, la fecha de creación y un estado. Con esta configuración se crea una tarea con sus parámetros propios que la diferencian de las demás tareas para poder ser manipuladas por el gestor de tareas que da la posibilidad de agregar, eliminar y cambiar el estado de una tarea como también estructurarlas para diferenciarlas por días.

### Paso 2 — ES6+

Agregué ES6+ usando el spread operator para crear una copia de los elementos del array como respaldo y así no modificar los originales por algún accidente.

### Paso 3 — DOM y Eventos

La herramienta de eventos de click la propuse para que el usuario tuviera respuesta ante su decisión de seleccionar una opción dentro de las categorías y el mouseover simplemente para tener una interactividad al navegar por las categorías y que tuvieran un mensaje descriptivo como influencia de esa categoría.

### Paso 4 — JavaScript Asíncrono

Me interesaba que la disposición de la tarea no fuera de golpe sino que tuviera un tiempo, para así trabajar la calma y ofrecer un espacio antes de que aparezca la tarea.

En cuanto a la notificación posterior, impulsa la calma y entrega la información después de ya haber agregado una tarea que es un conteo de los propósitos del día correspondiente. Si fuera instantáneo sería mucha información de golpe para una app que sostiene la relajación y predispone la calma para la gestión de tareas.

Sobre el contador regresivo puede ser un estímulo ansioso también que se aleja del propósito de la app, pero principalmente es práctico para la organización del tiempo.

### Paso 5 — Consumo de APIs

`localStorage` es principalmente una herramienta activa en la app para guardar las tareas y que queden alojadas en la memoria de mi navegador y así poder gestionar mis semanas de manera ordenada sin perder la data. La API es más que nada de ejemplo por si la app llegara a tener que compartir información con algún servidor externo.

### Herramientas investigadas por mi cuenta

Además del contenido cubierto en clases, investigué por mi cuenta `preventDefault()` para el manejo del formulario y ciertas funciones del objeto `Date` (`getDay()`, `setDate()`, `toDateString()`) que usé para construir la navegación semanal por calendario, una funcionalidad que agregué por iniciativa propia como parte de mi propuesta de diseño.

### Reflexión final

Con este proyecto logré aterrizar mucho más conceptos y estructuras de resultados en códigos. Fue difícil entender las estructuras, el orden y la sintaxis contemporánea necesaria para desarrollar proyectos pero creo que la práctica soluciona de a poco la frustración por entender lenguajes nuevos de programación. Si tuviera que llevar a una evolución este proyecto de gestión de tareas sería integrando la opción de visualizar un calendario en formato mes completo, herramientas para la categoría de estudio como un pomodoro y encontrar una evolución al contador de tareas que propicie una solución específica antes que ansiedad.

## Autora

Eliseo Augusta