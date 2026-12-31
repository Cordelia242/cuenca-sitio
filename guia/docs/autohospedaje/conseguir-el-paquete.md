# Conseguir el paquete

El **paquete del servidor** es una carpeta con la configuración de Docker Compose y los scripts para instalar, actualizar, respaldar, restaurar y diagnosticar. Se llama `cuenca-selfhosted-<versión>`.

## Cómo se entrega

<!-- EDITAR: cuando el autohospedaje se anuncie como disponible, reemplaza este bloque con la dirección de descarga del paquete. -->
!!! info "Dónde descargar"
    **Todavía no está disponible.** Los enlaces de descarga aparecerán aquí cuando lo esté.

El paquete se entrega en un archivo `cuenca-selfhosted-<versión>.tar.gz`, junto con su `.sha256` para comprobarlo. Con los dos archivos en la misma carpeta, y con tu versión en lugar de `<versión>`:

```sh
sha256sum -c cuenca-selfhosted-<versión>.tar.gz.sha256
tar -xzf cuenca-selfhosted-<versión>.tar.gz
cd cuenca-selfhosted-<versión>
```

El instalador descarga la **imagen del gateway** (el servicio que recibe los cambios de los dispositivos) que corresponde a la versión de tu paquete.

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
