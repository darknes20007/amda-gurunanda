# AMDA — Tiras Blanqueadoras GuruNanda (`ID 21131`)

Landing page + automatización Nivel 1 (`$0/mes`) para Pago Contra Entrega con retiro exclusivo en agencia **MRW, Zoom y Tealca** en toda Venezuela.

## 1. Precios configurados (`app.js`)
- **1 Caja (14 tiras / 7 tratamientos):** `$31 USD` *(envío gratis)*
- **2 Cajas (14 tratamientos — Más vendido):** `$51 USD` *(ahorras `$11`)*
- **3 Cajas (21 tratamientos — Mejor precio):** `$68 USD` *(ahorras `$25`)*
- **Order Bump (+1 Caja Extra):** `+$22 USD`
- **Meta Pixel conectado:** `1886103602572856`

---

## 2. Activar Automatización Nivel 1 (`$0/mes` — 4 pasos, 3 minutos)

1. Crea una hoja nueva en Google Sheets llamada **`Pedidos AMDA`**.
2. Ve a **Extensiones → Apps Script**, borra todo, pega completo [google-apps-script.gs](automation/google-apps-script.gs) y guarda.
3. Arriba selecciona la función **`instalarTodoAMDA`** y haz clic en **Ejecutar** (acepta los permisos de tu cuenta Google):
   - Crea la hoja **`Pedidos AMDA`** con menú desplegable de estados y 3 enlaces de WhatsApp de 1 toque.
   - Crea el tablero automático **`Rentabilidad Real`** (tasa de confirmación, entrega efectiva, CPA real y ganancia neta real en USD).
   - Activa el correo diario automático de las **9:00 a.m.** con pendientes por llamar, paquetes +3 días sin retirar y clientes del **Día 7 para recompra**.
4. Haz clic en **Implementar → Nueva implementación → Aplicación web**:
   - **Ejecutar como:** Yo
   - **Quién tiene acceso:** Cualquier usuario
   - Copia la URL que termina en **`/exec`** y pégala en `orderWebhookUrl` dentro de `app.js`, luego sube el cambio (`git push`).

---

## 3. Plantillas WhatsApp Business + Guion de llamada
Todo listo para copiar y pegar en [whatsapp-business-plantillas.md](automation/whatsapp-business-plantillas.md) (bienvenida, ausencia, `/confirmar`, `/no-contesta`, `/guia`, `/llego`, `/recompra` y guion de llamada de 30 seg).
