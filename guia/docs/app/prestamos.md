# Préstamos

En **Préstamos** llevas el seguimiento de lo que debes (un crédito del banco, una deuda con un familiar) y de lo que te deben (dinero que prestaste). Cuenca calcula las cuotas, te avisa cuál toca y registra cada pago como un movimiento.

En el teléfono está en **Más → Préstamos**. En la web, en **Organizar → Préstamos**, en el menú lateral.

## Qué ves

- Los totales: cuánto **Debes** y cuánto **Te deben**.
- Filtros: **Activos** y **Cerrados**. En la web también está **Atención**: los préstamos que necesitan que hagas algo.
- Cada préstamo con su avance y su próxima cuota.

## Antes de empezar: el perfil

Cada préstamo usa un **perfil** que define sus reglas: cómo se calcula el interés, cada cuánto se paga, qué pasa si te atrasas.

No te asustes: no necesitas armar uno desde cero. En el **Marketplace** hay perfiles listos. Busca el que se parece a tu préstamo y toca **Usar perfil**. Si necesitas ajustar algo, usa **Personalizar**.

Tus perfiles están en **Más → Ajustes → Perfiles de préstamo** en el teléfono, y en **Organizar → Perfiles de préstamo** en la web.

!!! tip "¿Un préstamo entre amigos, sin interés?"
    Crea un perfil sencillo con **Crear perfil nuevo** y una tasa fija de 0 %. Lo puedes reutilizar para todos tus préstamos entre amigos. Mira la receta [Presté dinero a un amigo](../recetas/preste-dinero-a-un-amigo.md).

## Índices de tasa

Algunos préstamos tienen una tasa que cambia con el tiempo porque sigue una tasa de referencia, como la TRE. En Cuenca, esa referencia se llama **índice**. Solo lo necesitas si tu contrato lo dice.

En el teléfono están en **Más → Ajustes → Índices de tasa**. En la web, en **Organizar → Índices de tasa**.

1. Toca **Nuevo índice** (en el teléfono, el botón **+**).
2. Escribe el **Nombre del índice**, por ejemplo "TRE". Deja elegido **Manual** y toca **Guardar índice**.
3. Abre el índice. Escribe desde qué fecha rige el valor y la **Tasa nominal anual (%)**, y toca **Agregar valor**.
4. Cada vez que cambie la tasa, agrega el valor nuevo. Los anteriores quedan en el **Historial de valores**.

Para que un préstamo lo use, su perfil tiene que tener una tasa **Indexada** a ese índice.

## Crear un préstamo

=== "En el teléfono"

    1. Toca **+** (**Nuevo préstamo**).
    2. Elige **Debo** (si te prestaron a ti) o **Me deben** (si prestaste tú). Escribe el **Nombre**, por ejemplo "Crédito de la moto", y el **Monto del préstamo**. Toca **Siguiente**.
    3. Elige el **Perfil**, o busca uno con **Explorar marketplace**. Escribe el **Número de cuotas** y la **Fecha de desembolso** (el día en que se entregó el dinero). Toca **Siguiente**.
    4. Revisa el resumen y las cuotas. Si todo está bien, toca **Crear préstamo**.

=== "En la web"

    1. Toca **Nuevo préstamo**.
    2. Escribe el nombre y, en **Dirección**, elige **Debo** (si te prestaron a ti) o **Me deben** (si prestaste tú).
    3. Elige el **Perfil**, y escribe el **Monto del préstamo**, el **Número de cuotas** y la **Fecha de desembolso** (el día en que se entregó el dinero).
    4. Mira las cuotas en la proyección. Si todo está bien, toca **Crear préstamo**.

!!! note "El dinero del préstamo se registra aparte"
    Crear el préstamo no registra el dinero que recibiste o que entregaste. Regístralo tú como un movimiento normal: un **Ingreso** si te prestaron, o un **Gasto** si prestaste.

## Ver un préstamo

Toca un préstamo para ver cuánto falta, la **Próxima cuota** y estas partes:

- **Cuotas**: cada una con su fecha, su monto y si ya la pagaste. Toca una para ver cuánto es capital, interés y otros cargos.
- **Movimientos**: los pagos que registraste.
- **Condiciones**: la tasa, el plazo y las demás reglas.

## Pagar una cuota (cuando tú debes)

=== "En el teléfono"

    1. Abre el préstamo y toca **Pagar**.
    2. En **Qué registrar**, deja elegido **Cuota**.
    3. Revisa el monto y la fecha, y elige la cuenta con la que pagas.
    4. Confirma el pago.

    Si pagaste un monto distinto, cámbialo. Con **Ajustar el desglose** puedes corregir cuánto fue a capital y cuánto a interés, si tu banco lo repartió de otra forma.

=== "En la web"

    1. Abre el préstamo y toca **Pagar cuota**.
    2. Se abre el formulario de movimiento ya completo. Elige la cuenta con la que pagas.
    3. Guarda.

Cuenca registra un gasto cargado al presupuesto propio del préstamo, en el grupo **Préstamos** de tu plan.

También puedes pagarla desde el formulario de movimiento: toca **+** y, en **¿Para qué es?**, elige el presupuesto del préstamo. Cuenca completa la cuota por ti.

<figure class="clip">
  <video autoplay muted loop playsinline preload="metadata" width="324" height="720" poster="../../videos/pagar-una-cuota.jpg" aria-label="En el teléfono: pagar la cuota 1 de 12 de un préstamo eligiendo su presupuesto en ¿Para qué es?.">
    <source src="../../videos/pagar-una-cuota.webm" type="video/webm">
    <source src="../../videos/pagar-una-cuota.mp4" type="video/mp4">
  </video>
  <figcaption>En el teléfono: pagar la cuota 1 de 12 de un préstamo eligiendo su presupuesto en ¿Para qué es?.</figcaption>
</figure>

!!! note "Si te equivocaste"
    Elimina el pago desde el préstamo o desde **Movimientos**. Cuenca vuelve a calcular el préstamo como si ese pago no hubiera existido.

    Revisa bien antes de confirmar: esta eliminación no se puede deshacer. Si te equivocas, tendrás que registrar el pago otra vez.

## Cobrar una cuota (cuando te deben)

1. Abre el préstamo y toca **Cobrar**. En la web, el botón es **Cobrar cuota**.
2. Elige la cuenta donde recibiste el dinero.
3. Guarda.

Cuenca registra un ingreso. Ese dinero entra en **Disponible para asignar**, listo para repartir.

También puedes registrar un ingreso normal con **+** y elegir el préstamo en **Préstamos por cobrar**.

## Compartir un comprobante

Al abrir un pago puedes ver su comprobante, con el monto, la fecha y el saldo que falta. En el teléfono, toca **Ver comprobante** y luego **Compartir comprobante** para enviarlo. En la web puedes copiarlo o imprimirlo.

## Adelantar dinero

Un abono extra baja tu deuda antes de tiempo.

=== "En el teléfono"

    1. Abre el préstamo y toca **Pagar**.
    2. En **Qué registrar**, elige **Abono extra** y escribe el monto.
    3. Elige **Bajar la cuota** o **Terminar antes**.
    4. Toca **Revisar el abono** para ver cómo quedan tus cuotas y confirma.

=== "En la web"

    1. Abre el préstamo y toca **Abono extraordinario**.
    2. Escribe el monto y elige si quieres bajar la cuota o terminar antes.
    3. Revisa cómo quedan tus cuotas y confirma.

Si tienes una cuota vencida, o que vence hoy, págala primero.

## Si cambian las condiciones

Si el banco te cambió la tasa o el plazo, usa **Modificar condiciones** (en el teléfono, en el menú **⋯** del préstamo). Eliges desde qué cuota rige el cambio y las anteriores no se tocan.

¿Te equivocaste? Usa **Deshacer el último cambio**. Si ya registraste pagos después del cambio, primero tienes que eliminarlos.

## Préstamos sin cuotas fijas

Algunos préstamos no tienen un número de cuotas: se paga cuando se puede. Elige un perfil de ese tipo y registra cada pago cuando ocurra. Cuenca descuenta la deuda y calcula el interés que corresponda.

## Tabla de amortización

La **Tabla de amortización** muestra todas las cuotas con su detalle. Puedes guardarla con **Exportar Excel** o **Exportar PDF**.

## Consejos

- Si debes, pon una meta en el presupuesto del préstamo para tener la cuota lista cada mes.
- Si te deben, registra cada cobro en cuanto llegue: así sabes siempre cuánto falta.
- En el teléfono puedes recibir un [aviso](configuracion-y-respaldo.md#avisos) tres días antes de cada cuota.
