# random-logs-str

Muestra en la terminal un mensaje divertido al azar sobre programación. 🎲

```text
$ random-logs-str
Hice push un viernes a las 6pm. Recuérdenme con cariño 🪦
```

## Instalación

Instálalo de forma global para tener el comando disponible en cualquier carpeta:

```bash
npm install -g random-logs-str
```

## Uso

```bash
random-logs-str
```

Cada vez que lo ejecutes verás un mensaje distinto, en color azul.

### Sin instalar

Si solo quieres probarlo, ejecútalo con `npx`. El paquete se descarga temporalmente y no queda instalado:

```bash
npx random-logs-str
```

### Desinstalar

```bash
npm uninstall -g random-logs-str
```

## Requisitos

- [Node.js](https://nodejs.org/) instalado (incluye `npm` y `npx`).

## Estructura del proyecto

```text
random-logs-str/
├── bin/
│   └── global.js     # Comando de terminal: llama a funnyCommit()
├── src/
│   └── index.js      # Arreglo de mensajes y función funnyCommit()
└── package.json      # El campo "bin" registra el comando random-logs-str
```

## Desarrollo local

Para probar cambios sin publicar:

```bash
git clone https://github.com/MigueloHTS/random-logs-str.git
cd random-logs-str
npm link            # crea el comando global apuntando a esta carpeta
random-logs-str     # prueba tus cambios
npm unlink -g random-logs-str   # quita el enlace al terminar
```

¿Quieres agregar más mensajes? Edítalos en el arreglo `messages` de `src/index.js`.

## Licencia

ISC
