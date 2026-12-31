# Cuentas y tarjetas

Una **cuenta** es cualquier lugar donde tienes dinero o deuda: tu cuenta del banco, tu billetera, tu tarjeta de crédito.

En el teléfono están en **Más → Cuentas**. En la web, en **Cuentas**, en el menú lateral.

Arriba verás tu **Patrimonio neto**: lo que **Tienes** menos lo que **Debes**. Tus [préstamos](prestamos.md) también aparecen en esta lista.

## Tipos de cuenta

| Tipo | Para qué sirve | ¿Entra al plan? |
|---|---|:---:|
| **Cuenta corriente** | Dinero del día a día en el banco. | Sí |
| **Caja de ahorro** | Ahorros en el banco que quieres presupuestar. | Sí |
| **Efectivo** | Billetes y monedas que llevas encima. | Sí |
| **Tarjeta de crédito** | La deuda de tu tarjeta. Sus pagos salen de un presupuesto propio. | Sí |
| **Otro activo** | Bienes o inversiones que solo quieres ver en tu patrimonio. | No |
| **Otro pasivo** | Deudas que solo quieres ver en tu patrimonio. Solo se crea en la web. | No |

Las cuentas que **entran al plan** son el dinero que repartes en presupuestos. Las de **seguimiento** (Otro activo y Otro pasivo) no entran: solo suman o restan a tu patrimonio.

!!! note "Transferencias con cuentas de seguimiento"
    Si mueves dinero entre una cuenta del plan y una de seguimiento, ese monto entra o sale de **Disponible para asignar**. Cuenca te lo avisa al registrar.

## Crear una cuenta

=== "En el teléfono"

    1. En **Cuentas**, toca **+** (**Nueva cuenta**).
    2. Completa **Nombre**, **Tipo** y **Saldo inicial**. Si quieres, también el **Número de cuenta** y la **Fecha de apertura**.
    3. Toca **Crear cuenta**.

    Si lo que quieres anotar es una deuda con cuotas, elige **Préstamo o deuda**: se abre el formulario de [préstamos](prestamos.md).

=== "En la web"

    1. En **Cuentas**, toca **Nueva cuenta**.
    2. Completa los mismos datos y guarda.

El **Saldo inicial** es lo que tiene hoy la cuenta. En una tarjeta de crédito, es **lo que debes**.

Si escribes el **Número de cuenta**, el [escaneo de comprobantes](comprobantes.md) puede reconocer cuál es tu cuenta.

## Ver una cuenta

Toca una cuenta para ver sus movimientos y cuánto tiene ahora. También puedes ver:

- Lo **Conciliado**: lo que ya confirmaste con tu banco.
- El **Saldo proyectado** (en el teléfono): incluye lo programado hasta fin de mes. En las tarjetas dice **Deuda proyectada**.

Desde aquí puedes [conciliar](movimientos.md#conciliar-comparar-con-tu-banco). En el teléfono, el menú **⋯** de la cuenta también tiene **Importar**, para [traer el extracto del banco](importar.md).

## Editar una cuenta

Abre la cuenta y toca **Editar**. En el teléfono está en el menú **⋯**. Puedes cambiar el nombre, el número, la fecha de apertura y el saldo inicial. El tipo y la moneda no se pueden cambiar.

## Cerrar o eliminar una cuenta

- **Cerrar cuenta**: guarda todo su historial, pero ya no acepta movimientos nuevos. Solo puedes cerrarla si su saldo es 0, y después no se puede volver a abrir.
- **Eliminar cuenta**: solo se puede si la cuenta no tiene movimientos. Si los tiene, ciérrala en lugar de eliminarla.

!!! tip
    Cerrar es mejor que eliminar: tus reportes siguen mostrando lo que pasó con esa cuenta.

## Tarjetas de crédito

### Cómo funciona

Cuando compras con tarjeta de crédito, eliges el presupuesto del gasto como siempre ("Comida", "Ropa"). Cuenca hace dos cosas:

1. Descuenta el gasto de ese presupuesto.
2. Pasa ese dinero al presupuesto de pago de la tarjeta, en el grupo **Pagos de tarjetas de crédito**.

Así, el dinero para pagar la tarjeta se va juntando con cada compra.

!!! example "Ejemplo"
    Tienes Bs 1.000 en "Comida" y pagas **Bs 200** del mercado con la tarjeta. "Comida" queda en **Bs 800** y el presupuesto de la tarjeta sube a **Bs 200**. Cuando pagues la tarjeta, esos Bs 200 ya están apartados.

### Pagar la tarjeta

Pagar la tarjeta es una **transferencia** desde tu cuenta del banco a la tarjeta.

1. Registra una **Transferencia**.
2. **Cuenta de origen**: tu banco. **Cuenta de destino**: la tarjeta.
3. Escribe el monto que pagaste y guarda.

La deuda de la tarjeta baja y su presupuesto de pago también.

### Si ya debías antes

Si la tarjeta tenía deuda cuando la agregaste, su presupuesto de pago dirá **Le falta dinero**. Asígnale dinero desde **Disponible para asignar** hasta cubrir esa deuda.

### Gastar de más con la tarjeta

Si gastas con tarjeta más de lo que tenía un presupuesto, verás **Sobregasto con tarjeta**. Ese monto se suma a la deuda de la tarjeta. Lee más en [Cuando gastas de más](../presupuestar/sobregasto.md).

## Consejos

- Crea una cuenta por cada lugar real donde tienes dinero, ni más ni menos.
- Si casi no usas efectivo, una sola cuenta **Efectivo** para la billetera alcanza.
- Concilia tus cuentas del banco una vez al mes.
