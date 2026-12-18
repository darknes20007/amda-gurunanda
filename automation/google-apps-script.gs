/**
 * AUTOMATIZACIÓN DE PEDIDOS AMDA — GOOGLE SHEETS + ALERTA POR CORREO
 * -----------------------------------------------------------------
 * Cada vez que un cliente confirme un pedido en https://amda-gurunanda.pages.dev:
 * 1. Se guarda automáticamente una fila nueva en tu hoja "Pedidos AMDA".
 * 2. Te llega un correo inmediato a NOTIFY_EMAIL con los datos exactos para
 *    cargar la guía en Dropanas + botones de 1 toque para llamar o escribirle.
 *
 * CÓMO INSTALARLO (3 minutos, gratis):
 * 1. Crea una Google Sheet nueva llamada "Pedidos AMDA".
 * 2. Ve a Extensiones -> Apps Script.
 * 3. Borra todo y pega este archivo completo. Haz clic en Guardar.
 * 4. Haz clic en Implementar -> Nueva implementación -> Tipo: "Aplicación web".
 *    - Ejecutar como: Yo (tu cuenta Google)
 *    - Quién tiene acceso: Cualquier usuario
 * 5. Copia la URL que te da (termina en /exec) y pégala en AMDA_CONFIG.orderWebhookUrl
 *    dentro de app.js. ¡Listo!
 */

const SHEET_NAME = 'Pedidos AMDA';
const NOTIFY_EMAIL = 'andresmigueldiazarismendi@gmail.com';

const HEADERS = [
  'Fecha',
  'Estado',
  'Nombre',
  'Cédula',
  'Teléfono',
  'Link Llamada / WhatsApp',
  'Estado VE',
  'Ciudad',
  'Agencia',
  'Sucursal / Referencia',
  'Pack',
  'Cantidad (Cajas)',
  'Total USD',
  'Método de Pago',
  'Notas / Guía Dropanas'
];

function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold').setBackground('#0E6B7E').setFontColor('#FFFFFF');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function normalizePhoneVE(rawPhone) {
  const digits = String(rawPhone || '').replace(/\D/g, '');
  if (digits.startsWith('58')) return digits;
  if (digits.startsWith('0')) return '58' + digits.slice(1);
  if (digits.length === 10) return '58' + digits;
  return digits;
}

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const sheet = getOrCreateSheet();

    const phoneIntl = normalizePhoneVE(data.telefono);
    const waLink = phoneIntl
      ? `https://wa.me/${phoneIntl}?text=${encodeURIComponent(
          `Hola ${data.nombre || ''}! Te escribimos de AMDA para confirmar tu pedido de ${data.cantidad || 1} caja(s) de Tiras Blanqueadoras GuruNanda por $${data.totalUsd || 0} USD (envío gratis a ${data.agencia || 'tu agencia'} - ${data.sucursal || ''}). ¿Confirmamos tu despacho hoy?`
        )}`
      : '';

    const fechaCaracas = Utilities.formatDate(
      new Date(),
      'America/Caracas',
      'dd/MM/yyyy HH:mm'
    );

    const row = [
      fechaCaracas,
      'PENDIENTE LLAMAR',
      data.nombre || '',
      data.cedula || '',
      data.telefono || '',
      waLink,
      data.estado || '',
      data.ciudad || '',
      data.agencia || '',
      data.sucursal || '',
      data.pack || '',
      data.cantidad || 1,
      data.totalUsd || 0,
      data.metodoPago || '',
      ''
    ];

    sheet.appendRow(row);

    // Alerta instantánea por correo para llamar al cliente en segundos
    const subject = `🛒 Nuevo Pedido AMDA: ${data.nombre} — $${data.totalUsd} USD (${data.cantidad} caja/s)`;
    const htmlBody = `
      <div style="font-family:Arial,sans-serif;max-width:560px;color:#122026;">
        <h2 style="color:#0E6B7E;margin-bottom:8px;">Nuevo pedido por confirmar (Pago al retirar)</h2>
        <p style="margin-top:0;color:#5b6b73;">Solo haz la llamada de confirmación y carga la guía en Dropanas (ID 21131).</p>
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          <tr><td style="padding:6px 0;font-weight:bold;">Pack:</td><td>${data.pack} (${data.cantidad} caja/s)</td></tr>
          <tr><td style="padding:6px 0;font-weight:bold;">Total a cobrar:</td><td><strong style="color:#0A4D5C;">$${data.totalUsd} USD</strong> (${data.metodoPago})</td></tr>
          <tr><td style="padding:6px 0;font-weight:bold;">Nombre:</td><td>${data.nombre}</td></tr>
          <tr><td style="padding:6px 0;font-weight:bold;">Cédula:</td><td>${data.cedula}</td></tr>
          <tr><td style="padding:6px 0;font-weight:bold;">Teléfono:</td><td>${data.telefono}</td></tr>
          <tr><td style="padding:6px 0;font-weight:bold;">Ubicación:</td><td>${data.ciudad}, ${data.estado}</td></tr>
          <tr><td style="padding:6px 0;font-weight:bold;">Agencia:</td><td>${data.agencia} — ${data.sucursal}</td></tr>
        </table>
        <div style="margin-top:18px;">
          <a href="tel:+${phoneIntl}" style="display:inline-block;background:#0A4D5C;color:#fff;padding:11px 18px;border-radius:8px;text-decoration:none;font-weight:bold;margin-right:8px;">📞 Llamar ahora</a>
          <a href="${waLink}" style="display:inline-block;background:#1E7B55;color:#fff;padding:11px 18px;border-radius:8px;text-decoration:none;font-weight:bold;">💬 Confirmar por WhatsApp</a>
        </div>
      </div>
    `;

    MailApp.sendEmail({
      to: NOTIFY_EMAIL,
      subject,
      htmlBody
    });

    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(
      ContentService.MimeType.JSON
    );
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService.createTextOutput('AMDA Order Webhook activo ✅');
}
