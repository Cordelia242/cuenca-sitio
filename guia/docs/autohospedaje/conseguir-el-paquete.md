# Conseguir el paquete

El **paquete del servidor** es una carpeta con la configuración de Docker Compose y los scripts para instalar, actualizar, respaldar, restaurar y diagnosticar. Se llama `cuenca-selfhosted-<versión>`.

## Descargarlo

1. Entra en la página de [versiones publicadas](https://github.com/Cordelia242/cuenca-selfhosted/releases) y descarga los dos archivos de la última: `cuenca-selfhosted-<versión>.tar.gz` y `cuenca-selfhosted-<versión>.tar.gz.sha256`.
2. Comprueba la descarga, descomprímela y entra en su carpeta. Cambia `<versión>` por la que descargaste:

    ```sh
    sha256sum -c cuenca-selfhosted-<versión>.tar.gz.sha256
    tar -xzf cuenca-selfhosted-<versión>.tar.gz
    cd cuenca-selfhosted-<versión>
    ```

La **imagen del gateway** (el servicio que recibe los cambios de los dispositivos) está publicada en `ghcr.io/cordelia242/cuenca-gateway`. El instalador descarga la que corresponde a la versión de tu paquete.

## Qué trae el paquete

| Archivo | Para qué sirve |
| --- | --- |
| `instalar.sh` | Instala o cambia la configuración, y arranca el servidor. |
| `actualizar.sh` | Actualiza el servidor, con un respaldo antes. |
| `respaldar.sh` | Hace un respaldo cifrado de los datos. |
| `restaurar.sh` | Restaura un respaldo sin dejar el servidor sin datos. |
| `diagnostico.sh` | Imprime un informe del estado, sin secretos. |
| `generar-secretos.sh` | Crea el archivo `.env` con las contraseñas generadas (instalación manual). |
| `compose.yaml` y `env.example` | La configuración de los servicios y la plantilla de variables. |

Todos los scripts, salvo `generar-secretos.sh`, muestran su ayuda con `--ayuda`, por ejemplo `./instalar.sh --ayuda`.

## Siguiente paso

[Instalación guiada](instalacion.md).
