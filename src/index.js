const messages = [
    "¡Funciona en mi máquina! 🤷",
    "No es un bug, es una feature no documentada 🐛",
    "Si funciona, no lo toques.",
    "El café es mi lenguaje de programación favorito ☕",
    "Mi código no tiene errores, solo sorpresas inesperadas.",
    "Hay 10 tipos de personas: las que entienden binario y las que no.",
    "Ctrl + C, Ctrl + V: el verdadero full stack 💻",
    "git commit -m 'arreglado' (spoiler: no estaba arreglado)",
    "Mi gato pisó el teclado y ahora el código compila 🐱",
    "Hice push un viernes a las 6pm. Recuérdenme con cariño 🪦",
    "99 bugs en el código... arreglo uno... 127 bugs en el código.",
    "Este commit fue patrocinado por Stack Overflow.",
    "Borré node_modules y ahora tengo 40 GB libres 🎉",
    "Funcionaba hace 5 minutos, lo juro.",
    "Comentario del pasado: 'esto lo arreglo luego'. Spoiler: nunca.",
]

const funnyCommit = () => {
    const message = messages[Math.floor(Math.random()* messages.length)]
    console.log(`\x1b[34m${message}\x1b[89m`);
}

module.exports = {
    funnyCommit
}
