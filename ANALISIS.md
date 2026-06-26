# Análisis del proyecto AdoptaPet

## Componentes utilizados

El proyecto fue desarrollado utilizando React y una estructura basada en componentes reutilizables.

Los componentes creados fueron:

* **MascotaCard:** muestra la información de cada mascota.
* **ListaMascotas:** recorre el arreglo de mascotas utilizando `map()` y renderiza una tarjeta por cada una.
* **FiltroEspecie:** permite filtrar las mascotas por especie mediante botones.

## Manejo del estado

Se utilizó el hook `useState` para almacenar:

* La especie seleccionada para el filtro.
* El texto ingresado por el usuario en la búsqueda.

Cada vez que alguno de estos estados cambia, React vuelve a renderizar la interfaz mostrando únicamente las mascotas que cumplen las condiciones.

## Filtrado y búsqueda

El filtrado se realiza utilizando el método `filter()`, permitiendo mostrar únicamente la especie seleccionada.

La búsqueda se realiza por nombre utilizando `includes()` después de convertir el texto a minúsculas con `toLowerCase()` para evitar problemas entre mayúsculas y minúsculas.

Además, el texto ingresado se normaliza utilizando `trim()` y `slice()` para eliminar espacios innecesarios y limitar la longitud de la búsqueda.

## Conclusión

La aplicación cumple con los requisitos solicitados utilizando componentes reutilizables, manejo de estado con React, filtrado dinámico y buenas prácticas de desarrollo, logrando una interfaz sencilla para visualizar y buscar mascotas disponibles para adopción.
