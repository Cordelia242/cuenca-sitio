"""Publica en la guía los tokens de la landing sin `light-dark()`.

`landing/src/styles/tokens.css` es el único archivo con colores. En la landing, Vite convierte `light-dark()` para los navegadores
que no lo admiten (Safari anterior a 17.5 y Chrome anterior a 123); MkDocs copia el CSS tal cual, así que aquí se resuelve al
construir: el valor claro queda en `:root` y el oscuro en `[data-md-color-scheme="slate"]`, el tema oscuro de Material.
"""

import re
from pathlib import Path

from mkdocs.exceptions import PluginError
from mkdocs.structure.files import File

ORIGEN = Path(__file__).resolve().parents[2] / "landing/src/styles/tokens.css"
DESTINO = "stylesheets/tokens.css"
FUNCION = "light-dark("


def resolver(valor, tema):
    """Sustituye cada `light-dark(claro, oscuro)` por el argumento del tema (0 claro, 1 oscuro)."""
    while (inicio := valor.find(FUNCION)) >= 0:
        argumentos, nivel, desde = [], 0, inicio + len(FUNCION)
        for i in range(desde, len(valor)):
            c = valor[i]
            if nivel == 0 and c in ",)":
                argumentos.append(valor[desde:i].strip())
                desde = i + 1
                if c == ")":
                    break
            nivel += (c == "(") - (c == ")")
        if len(argumentos) != 2:
            raise PluginError(f"light-dark() mal formado en {ORIGEN}: {valor}")
        valor = valor[:inicio] + argumentos[tema] + valor[desde:]
    return valor


def convertir(css):
    css = re.sub(r"/\*.*?\*/\s*", "", css, flags=re.S)
    tokens = re.findall(r"(--[\w-]+):\s*([^;]+);", css)
    con_tema = {nombre: valor for nombre, valor in tokens if FUNCION in valor}
    if not con_tema:
        raise PluginError(f"No hay colores con light-dark() en {ORIGEN}")
    for nombre, valor in tokens:
        usados = set(re.findall(r"var\((--[\w-]+)", valor))
        # Un token de :root se calcula en :root: si usa un color con tema, se quedaría siempre con el claro.
        if nombre not in con_tema and usados & con_tema.keys():
            raise PluginError(f"{nombre} usa un color con tema sin light-dark(); la guía no lo vería en oscuro.")
    claro = re.sub(r"(--[\w-]+:\s*)([^;]+)(?=;)", lambda m: m[1] + resolver(m[2], 0), css)
    oscuro = "".join(f"  {nombre}: {resolver(valor, 1)};\n" for nombre, valor in con_tema.items())
    return (
        "/* Generado por guia/hooks/tokens.py desde landing/src/styles/tokens.css. */\n"
        f'{claro.rstrip()}\n\n[data-md-color-scheme="slate"] {{\n{oscuro}}}\n'
    )


def on_files(files, config):
    css = convertir(ORIGEN.read_text(encoding="utf-8"))
    files.append(File.generated(config, DESTINO, content=css))
    return files


def on_serve(server, config, builder):
    server.watch(str(ORIGEN))
    return server
