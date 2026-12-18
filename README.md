# AMDA — Tiras Blanqueadoras GuruNanda (`ID 21131`)

Landing page + sistema de automatización de pedidos Pago Contra Entrega (solo retiro en agencia **MRW, Zoom y Tealca** en toda Venezuela).

## 1. Precios configurados (`app.js`)
- **1 Caja (14 tiras / 7 tratamientos):** `$31 USD` *(envío gratis)*
- **2 Cajas (14 tratamientos — Más vendido):** `$51 USD` *(ahorras `$11`)*
- **3 Cajas (21 tratamientos — Mejor precio):** `$68 USD` *(ahorras `$25`)*
- **Order Bump (+1 Caja Extra):** `+$22 USD`
- **Meta Pixel conectado:** `1886103602572856`

---

## 2. Automatización para que tú SOLO hagas la llamada de confirmación (3 minutos)

### Paso A: Activar Google Sheets + Correo automático
1. Crea una hoja nueva en Google Sheets llamada **`Pedidos AMDA`**.
2. Arriba ve a **Extensiones → Apps Script**.
3. Borra el código de ejemplo, pega todo el contenido de [google-apps-script.gs](automation/google-apps-script.gs) y guarda.
4. Clic en **Implementar → Nueva implementación → Aplicación web**:
   - **Ejecutar como:** Yo
   - **Quién tiene acceso:** Cualquier usuario
5. Copia la URL que termina en `/exec` y pégala dentro de `orderWebhookUrl: ''` en `app.js`, luego sube el cambio a GitHub (`git push`).

Desde ese momento, **aunque el cliente no presione "Enviar" en WhatsApp**, cada pedido queda guardado en tu Google Sheet en estado `PENDIENTE LLAMAR` y te llega un **correo al instante** con todos los datos listos para Dropanas + botones de **📞 Llamar ahora** y **💬 Confirmar por WhatsApp**.

### Paso B: Mensaje de bienvenida automático en WhatsApp Business
Configúralo en *Herramientas para empresa → Mensaje de bienvenida*:
> ¡Hola! Gracias por escribir a **AMDA** ✨ Recibimos tu solicitud de **Tiras Blanqueadoras GuruNanda (14 tiras / 7 tratamientos)** con envío gratis a MRW, Zoom o Tealca y **pago al retirar**. En breve te llamamos o escribimos para confirmar tu agencia y despachar tu guía hoy mismo.

### Paso C: Guion de llamada de confirmación (30 segundos)
> *"Hola [Nombre], te llamo de **AMDA** para confirmar tu pedido de [X] caja(s) de las **Tiras Blanqueadoras GuruNanda** por **\$[Total] USD** con envío gratis. Me confirmas que retiras en **[Agencia / Sucursal]** en [Ciudad], a nombre de [Nombre], cédula [Cédula], y que pagas por **[Pago Móvil BCV / Divisas]** al retirar, ¿correcto? Perfecto, te mando tu número de guía por WhatsApp apenas salga de Megabodega Caracas."*
