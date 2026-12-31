# Actualizar el servidor

`actualizar.sh` actualiza tu servidor de forma segura: primero hace un respaldo, después descarga las imágenes, recrea los servicios y comprueba que todo quedó sano.

## Pasar a una versión nueva

1. [Descarga el paquete nuevo](conseguir-el-paquete.md#descargarlo) y su `.sha256` en una carpeta aparte.
2. Comprueba la descarga y descomprímela sobre la carpeta de tu instalación. Tu `.env`, tus respaldos y tus datos se conservan:

    ```sh
    sha256sum -c cuenca-selfhosted-<versión>.tar.gz.sha256
    tar -xzf cuenca-selfhosted-<versión>.tar.gz --strip-components=1 -C <carpeta de tu instalación>
    ```

3. Actualiza y comprueba la versión:

    ```sh
    cd <carpeta de tu instalación>
    ./actualizar.sh
    curl -fsS https://cuenca.example.com/cuenca/v1/info
    ```

!!! tip "Actualiza primero el servidor y después la app"
    Si la app necesita una versión más nueva del servidor, te avisa con **Servidor desactualizado** en **Más → Servidores propios**. Nada se pierde: los cambios esperan en cada dispositivo y se suben solos cuando actualizas.

## Qué hace, en orden

1. **Respalda** con `./respaldar.sh`. Si el respaldo falla, se detiene sin cambiar nada. Te pedirá la frase de paso del respaldo, o puedes pasarla con `--frase-archivo` (mira [Respaldos](respaldos.md)).
2. **Anota** las imágenes que corren ahora, para poder volver atrás.
3. **Descarga** las imágenes otra vez y recrea los servicios. Al arrancar, el gateway actualiza la estructura de la base de datos.
4. **Reinicia** PowerSync y comprueba el servidor a través de Caddy.

Si algo falla, el script imprime **cómo volver atrás**: la imagen anterior del gateway y el respaldo que acaba de hacer, para usarlo con `./restaurar.sh`.

!!! warning "No te saltes el respaldo"
    `--sin-respaldo` actualiza sin respaldar antes. No se recomienda: los cambios en la estructura de la base de datos solo van hacia adelante, y si uno sale mal no tendrás un respaldo de antes de actualizar.

## Opciones

| Opción | Qué hace |
| --- | --- |
| `--imagen-gateway IMAGEN` | Otra imagen del gateway, mejor fijada por digest (`@sha256:...`). Se guarda en `.env`. Sin esta opción se usa la de tu paquete. |
| `--sin-respaldo` | No respalda antes (no recomendado). |
| `--frase-archivo ARCHIVO` | Archivo con la frase de paso del respaldo. |
| `--espera SEGUNDOS` | Tiempo máximo para que todo esté sano. Por defecto, 300. |

## Actualizar la base de datos, PowerSync o Caddy

Las versiones de Postgres, PowerSync y Caddy van fijas en `compose.yaml`. Para cambiarlas, trae antes la versión nueva del paquete y después ejecuta `./actualizar.sh`.
