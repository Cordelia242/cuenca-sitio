# Importar movimientos

Si tu banco te deja descargar tus movimientos, puedes traerlos a Cuenca en lugar de escribirlos uno por uno. Hay dos formas:

| | Archivos | Dónde |
|---|---|---|
| **Importar CSV** | CSV (una hoja de cálculo sencilla). | Teléfono y web |
| **Cargar extracto** | PDF con texto, Excel o CSV. Lo compara con lo que ya registraste. | Solo en la web |

Si nunca registraste esos movimientos, cualquiera sirve. Si ya registraste una parte, usa [Cargar extracto](#cargar-extracto-en-la-web).

## Antes de empezar

- Descarga el extracto desde la banca por internet de tu banco.
- Ten a mano la cuenta de Cuenca donde quieres importarlos.

## Importar un CSV paso a paso

El proceso tiene tres pasos: elegir el archivo, indicar qué columna es cada dato y revisar el resumen. **No se guarda nada hasta el botón final.**

=== "En el teléfono"

    1. Abre la cuenta y, en su menú **⋯**, toca **Importar**.
    2. Toca **Elegir archivo CSV** y busca el archivo.

=== "En la web"

    1. En **Movimientos**, abre **Más acciones** y elige **Importar CSV**.
    2. Elige la **Cuenta de destino** y el **Archivo CSV**.

### 1. Indica las columnas

En **Columnas del archivo**, dile a Cuenca qué es cada columna:

- Marca **La primera fila es un encabezado** si la primera fila tiene títulos como "Fecha" o "Monto".
- Elige la **Columna de la fecha**. Si el archivo las trae, elige también las columnas de la persona, la descripción, las notas y el presupuesto.
- En **Cómo viene el monto**, elige **Una columna con signo** (los gastos en negativo) o **Débito y crédito** (dos columnas separadas).
- Elige el **Formato de la fecha** y el **Formato del monto** (por ejemplo, `1.234,56`).

Verás una muestra de las primeras filas, como las entiende Cuenca. Si se ve bien, toca **Continuar** en el teléfono o **Revisar** en la web.

### 2. Revisa el resumen

El resumen te dice:

- Cuántos **movimientos nuevos** se van a importar.
- Cuántos **posibles duplicados** encontró: movimientos con la misma fecha y monto que uno que ya tienes. No se importan, salvo que marques **Incluir duplicados**.
- Qué **filas con problemas** hay y por qué.

### 3. Importa

Toca **Importar** (el botón dice cuántos movimientos son). Los movimientos llegan como **Pendiente**, listos para que les pongas presupuesto y los concilies.

!!! tip "La web lo hace más fácil"
    En la web, Cuenca adivina las columnas, recuerda cómo las elegiste para cada cuenta y aplica tus [reglas](herramientas.md#reglas) para poner el presupuesto, las etiquetas o la persona.

!!! warning "Si ves letras raras"
    Si las tildes o la ñ aparecen mal, el archivo tiene otra codificación. En la web elige **Windows-1252 (Excel en Windows)** en **Codificación del archivo**. En el teléfono, el archivo debe estar en UTF-8: ábrelo en una hoja de cálculo y guárdalo como "CSV UTF-8".

## Cargar extracto (en la web)

**Cargar extracto** compara el archivo de tu banco, fila por fila, con lo que ya tienes en la cuenta. Así completas lo que falta sin repetir nada. El archivo se lee en tu computadora y no se envía a ningún lado.

1. En **Movimientos**, abre **Más acciones** y elige **Cargar extracto**.
2. Elige la **Cuenta del extracto** y el archivo: un PDF con texto, un Excel o un CSV, de una sola cuenta.
3. Revisa qué trae cada columna. La próxima vez, Cuenca recordará lo que elegiste para esa cuenta.
4. Revisa las filas en la tabla. Cuenca te propone qué hacer con cada una:
    - Si **ya está registrada**, no hay nada que hacer.
    - Si **no existe**, te propone crearla, ya con lo que digan tus [reglas](herramientas.md#reglas). Puedes ponerle presupuesto ahí mismo.
    - Si **existe con algún dato distinto**, te muestra qué cambiaría.
    - Si **se parece a un movimiento tuyo**, tú decides: toca **Es este**, **Crear aparte** o **Asociar con otro**.
5. Toca **Guardar**. Antes de confirmar verás cuántos movimientos se crean y cuántos se modifican.

Si no decides sobre una fila dudosa, esa fila no guarda nada. Si te equivocaste, puedes deshacer la carga con **Ctrl+Z**.

!!! note "Si los saldos no cierran"
    Cuando el extracto trae saldos, Cuenca comprueba que cuadren. Si te avisa que **no cierran**, puede faltar una fila o haberse leído mal un monto. Compara esas filas con el extracto antes de guardar.

!!! warning "PDF escaneados"
    Un PDF que es solo una foto del extracto no se puede leer. Descarga el PDF original de tu banco, o el Excel o CSV.

## Después de importar

1. Revisa los movimientos **Sin presupuesto** desde el aviso del plan y asígnales uno.
2. Compara el saldo de la cuenta con el de tu banco.
3. Concilia.

## Otras importaciones

- **Un solo comprobante**: en el teléfono puedes [escanearlo](comprobantes.md).
- **Respaldo**: para pasar todos tus datos de un teléfono a otro, usa el [respaldo](configuracion-y-respaldo.md#respaldo).
- **Eventos de Google Calendar**: en el [Calendario](calendario.md).
