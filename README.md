# Financial Movements Board - Refactorización

Se presenta una solución refactorizada del tablero de movimientos financieros, aplicando principios de diseño para mejorar la calidad, mantenibilidad y escalabilidad del código.

## Objetivo Principal

El objetivo central fue eliminar la dependencia directa (acoplamiento) que existía entre la interfaz de usuario (`MovementList`) y las clases concretas de movimientos. Anteriormente, la interfaz era responsable de decidir qué clase instanciar mediante un bloque `switch`, lo cual dificultaba el mantenimiento y la adición de nuevas funcionalidades.

## Explicación de la Refactorización

Para solucionar el problema mencionado, se implementó el **Patrón de Diseño Factory (Fábrica Simple)**.

### ¿Por qué esta solución reduce el acoplamiento?
Antes de la refactorización, el componente `MovementList.jsx` necesitaba importar y conocer cada tipo de movimiento (`Deposit`, `Withdrawal`, etc.) para poder crearlos. Esto significaba que si la lógica de los movimientos cambiaba, o si queríamos agregar uno nuevo, estábamos obligados a modificar el código de la Interfaz de Usuario.

Al introducir `MovementFactory`:
1.  **Delegación de Responsabilidad:** La UI ya no se preocupa por "cómo" se crea un objeto, simplemente le pide a la fábrica que le entregue el movimiento correspondiente.
2.  **Código más Limpio:** Se eliminaron las múltiples sentencias `switch/case` y los operadores `new` dentro del componente visual.
3.  **Mayor Cohesión:** Ahora, toda la lógica relacionada con la creación de instancias vive en un solo lugar (`MovementFactory.js`), mientras que el componente visual se dedica únicamente a mostrar datos.

## Demostración del Principio Abierto/Cerrado (OCP)

El principio OCP establece que el software debe estar *"abierto a la extensión, pero cerrado a la modificación"*. Hemos demostrado esto agregando un nuevo requerimiento: el tipo de movimiento **"Comisión" (Fee)**.

### Pasos realizados para agregar el nuevo tipo sin tocar la UI:

Para integrar este nuevo tipo de movimiento, **no fue necesario modificar ni una sola línea de código en los componentes visuales (`MovementList.jsx` o `MovementCard.jsx`)**. El proceso fue puramente aditivo:

1.  **Creación del Modelo:** Se creó la nueva clase `Fee.js` en la carpeta `models`, definiendo su lógica propia (color gris, icono distintivo y cálculo de monto negativo).
2.  **Registro en la Fábrica:** Se agregó la referencia de `Fee` dentro del diccionario de tipos en `MovementFactory.js`.
3.  **Resultado:** El sistema reconoció automáticamente el nuevo tipo y la UI pudo renderizarlo correctamente utilizando la abstracción común.

## Estructura de Archivos Clave

* `src/models/MovementFactory.js`: Encargado de la lógica de creación centralizada.
* `src/models/Fee.js`: Nueva clase agregada para demostrar la extensibilidad.
* `src/components/MovementList.jsx`: Componente refactorizado que ahora consume la fábrica.

## Instrucciones de Ejecución

1.  Instalar dependencias:
    ```bash
    npm install
    ```

2.  Correr el servidor de desarrollo:
    ```bash
    npm run dev
    ```