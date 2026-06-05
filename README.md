# Aplicación de Control de Gastos Personales

## Qué hace la aplicación
Esta es una aplicación web para la gestión de finanzas personales. Permite al usuario registrar, visualizar, editar y eliminar gastos. Los gastos se pueden categorizar, y la aplicación ofrece un resumen en tiempo real que incluye:

- El total acumulado de todos los gastos.
- El gasto de mayor monto registrado. 

Además, permite filtrar el historial de gastos por categoría. La aplicación persiste sus datos a través de una API simulada localmente utilizando json-server.

## Qué conceptos de React se utilizaron
En este proyecto se han aplicado los siguientes conceptos fundamentales de React:

- **Componentes Funcionales:** Toda la interfaz está construida dividiendo la UI en componentes reusables (App, Resumen, GastoForm, GastoList, GastoItem).
- **Hooks (useState, useEffect):**
  - `useState` se utilizó para manejar el estado local (lista de gastos, categorías, filtros, carga de datos, modo edición, etc.).
  - `useEffect` se utilizó para ejecutar efectos secundarios, específicamente la carga inicial de datos desde la API (`fetchData`).
- **Props:** Para pasar datos y funciones (callbacks) desde componentes padres (como App) a componentes hijos (como GastoForm o GastoList).
- **Renderizado Condicional:** Para mostrar estados de carga ("Cargando gastos...") y manejar la interfaz vacía ("No hay gastos registrados aún").
- **Listas y Keys:** Uso del método `.map()` para iterar sobre los arreglos de gastos y categorías, renderizándolos con su propiedad `key` única.
- **Manejo de Eventos (Event Handling):** Para capturar los ingresos del usuario en los formularios (`onChange`, `onSubmit`) y acciones de botones (`onClick`).
