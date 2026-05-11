🍕 Restaurante de Promesas - Ily 🥤
¡Bienvenido al Restaurante de Ily! Este es un proyecto educativo desarrollado para practicar el manejo de Asincronía en JavaScript, específicamente el uso de Promesas, la sintaxis Async/Await y la manipulación del DOM.

El objetivo es simular el flujo de un pedido en un restaurante, asegurando que cada platillo se entregue en una secuencia rigurosa y manejando posibles errores en la cocina.
<img width="759" height="722" alt="image" src="https://github.com/user-attachments/assets/9f7f8673-3b6a-479e-9a17-98378e56c649" />


🚀 Características
Encadenamiento de Promesas: Uso de async y await para garantizar el orden de entrega.

Manejo de Errores: Implementación de bloques try...catch para capturar pedidos fallidos.
<img width="672" height="722" alt="image" src="https://github.com/user-attachments/assets/9936f11f-a081-4d0e-b8a6-d77cfe240518" />


Simulación de Probabilidades: Uso de Math.random() para decidir si un pedido es aceptado o rechazado.

Interfaz Dinámica: Uso de document.createElement() y appendChild para mostrar el progreso en tiempo real sin recargar la página.

Estética Soft-Tech: Diseño moderno con tonos morados y cian.

🛠️ Tecnologías Utilizadas
HTML5: Estructura semántica.

CSS3: Estilos personalizados con efectos de brillo (glow) y diseño responsivo.

JavaScript (ES6+): Lógica de promesas y manipulación del DOM.

📋 Cómo funciona el código
Validación: Al hacer clic en "Hacer Pedido", se ejecuta una promesa inicial que decide si la cocina recibe la orden (80% de éxito).

Preparación: Si la orden es aceptada, se encadenan las promesas de los platillos (Bebida -> Pizza -> Postre).

Entrega: Cada paso utiliza un setTimeout para simular el tiempo de espera real.

Finalización: Se muestra un mensaje de éxito o, en caso de error, se captura en el bloque catch y se informa al usuario.
👩‍💻 Desarrollado por
Eileen Valera
Estudiante de Programación Full Stack 💻


"Aprendiendo a manejar el tiempo en el código, una promesa a la vez." 💜
