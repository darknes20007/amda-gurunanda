/**
 * AUTOMATIZACIÓN NIVEL 1 — AMDA (Tiras Blanqueadoras GuruNanda, ID 21131)
 * ----------------------------------------------------------------------
 * Incluye todo gratis ($0/mes):
 * 1. CRM automático en la pestaña "Pedidos AMDA" con menú desplegable de estados
 *    y 3 enlaces de WhatsApp de 1 toque (Confirmar, Llegó a agencia, Recompra Día 7).
 * 2. Tablero automático "Rentabilidad Real" (tasa de confirmación, entrega efectiva,
 *    CPA real por pedido cobrado y ganancia neta real descontando Dropanas, fletes y Meta Ads).
 * 3. Alerta instantánea por correo al entrar cada pedido (con botón 📞 Llamar ahora).
 * 4. Recordatorio automático diario a las 9:00 a.m. (hora Caracas) con:
 *    - Pedidos pendientes por llamar
 *    - Pedidos despachados / en agencia con +3 días sin retirar
 *    - Clientes entregados hace 6–8 días (recompra natural de GuruNanda)
 *
 * CÓMO INSTALARLO (3 minutos, una sola vez):
 * 1. Crea una hoja nueva en Google Sheets llamada "Pedidos AMDA".
 * 2. Ve a Extensiones -> Apps Script, borra todo y pega este archivo completo. Guarda.
 * 3. En la barra superior de Apps Script elige la función `instalarTodoAMDA` y pulsa Ejecutar
 *    (acepta los permisos de tu cuenta Google la primera vez).
 * 4. Clic en Implementar -> Nueva implementación -> Aplicación web:
 *    - Ejecutar como: Yo
 *    - Quién tiene acceso: Cualquier usuario
 *    Copia la URL que termina en /exec y pégala en AMDA_CONFIG.orderWebhookUrl (app.js).
 */

const SHEET_ORDERS = 'Pedidos AMDA';
const SHEET_FINANCE = 'Rentabilidad Real';
const NOTIFY_EMAIL = 'andresmigueldiazarismendi@gmail.com';
const TIMEZONE = 'America/Caracas';

const STATUS_OPTIONS = [
  'PENDIENTE LLAMAR',
  'CONFIRMADO',
  'DESPACHADO',
  'EN AGENCIA',
  'ENTREGADO',
  'DEVUELTO',
  'CANCELADO'
];

const ORDER_HEADERS = [
  'Fecha Pedido',
  'Estado',
  'Nombre',
  'Cédula',
  'Teléfono',
  'WA Confirmar',
  'WA Llegó Agencia',
  'WA Recompra Día 7',
  'Estado VE',
  'Ciudad',
  'Agencia',
  'Sucursal / Referencia',
  'Pack',
  'Cajas',
  'Total USD',
  'Método Pago',
  'Guía Dropanas',
  'Fecha Entrega',
  'Flete Real USD'
];

/**
 * Inicializador de 1 clic: crea ambas pestañas y programa el resumen diario 9:00 a.m.
 * Es idempotente: no borra pedidos existentes ni duplica disparadores.
 */
function instalarTodoAMDA() {
  getOrCreateOrdersSheet();
  getOrCreateFinanceSheet();

  // Evitar disparadores duplicados de enviarResumenDiario
  const existing = ScriptApp.getProjectTriggers();
  existing.forEach((trigger) => {
    if (trigger.getHandlerFunction() === 'enviarResumenDiario') {
      ScriptApp.deleteTrigger(trigger);
    }
  });

  ScriptApp.newTrigger('enviarResumenDiario')
    .timeBased()
    .everyDays(1)
    .atHour(9)
    .inTimezone(TIMEZONE)
    .create();

  Logger.log('AMDA Nivel 1 instalado correctamente: hojas y resumen diario 9:00 a.m.');
}

function getOrCreateOrdersSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_ORDERS);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_ORDERS);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(ORDER_HEADERS);
    sheet
      .getRange(1, 1, 1, ORDER_HEADERS.length)
      .setFontWeight('bold')
      .setBackground('#0E6B7E')
      .setFontColor('#FFFFFF');
    sheet.setFrozenRows(1);
    sheet.setColumnWidth(1, 130);
    sheet.setColumnWidth(2, 155);
    sheet.setColumnWidth(3, 175);
    sheet.setColumnWidth(12, 220);
    sheet.setColumnWidth(13, 210);
  }

  // Validación desplegable de estados en la columna B
  const statusRule = SpreadsheetApp.newDataValidation()
    .requireValueInList(STATUS_OPTIONS, true)
    .setAllowInvalid(false)
    .build();
  sheet.getRange('B2:B1000').setDataValidation(statusRule);

  // Formato moneda USD en Total USD (O) y Flete Real USD (S)
  sheet.getRange('O2:O1000').setNumberFormat('$#,##0.00');
  sheet.getRange('S2:S1000').setNumberFormat('$#,##0.00');
  sheet.getRange('R2:R1000').setNumberFormat('dd/MM/yyyy');

  return sheet;
}

function getOrCreateFinanceSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_FINANCE);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_FINANCE);
  }

  if (sheet.getLastRow() === 0) {
    sheet.getRange('A1:C1').merge().setValue('AMDA — TABLERO DE RENTABILIDAD REAL (GURUNANDA)')
      .setFontWeight('bold')
      .setFontSize(13)
      .setBackground('#0A4D5C')
      .setFontColor('#FFFFFF');

    // Parámetros editables (B3:B6)
    sheet.getRange('A2:B2').setValues([['PARÁMETRO EDITABLE', 'VALOR']]).setFontWeight('bold').setBackground('#EBF6F8');
    sheet.getRange('A3:C6').setValues([
      ['Costo Proveedor por Caja (USD)', 10, 'Dropanas ID 21131'],
      ['Comisión Dropanas por Pedido (USD)', 0.5, 'Tarifa fija por orden'],
      ['Flete Promedio Estimado (USD)', 5, 'Se copia a nuevos pedidos (col S)'],
      ['Gasto Meta Ads Acumulado (USD)', 0, 'Actualiza con tu gasto real en Meta']
    ]);
    sheet.getRange('B3:B6').setNumberFormat('$#,##0.00').setBackground('#FFFBEA').setFontWeight('bold');

    // Embudo operativo (B9:B17)
    sheet.getRange('A8:B8').setValues([['MÉTRICA OPERATIVA', 'TOTAL']]).setFontWeight('bold').setBackground('#EBF6F8');
    sheet.getRange('A9:A17').setValues([
      ['Total Pedidos Recibidos'],
      ['Pendientes por Llamar'],
      ['Confirmados (por despachar)'],
      ['Despachados + En Agencia'],
      ['Entregados (Cobrados)'],
      ['Devueltos'],
      ['Cancelados'],
      ['Tasa de Confirmación (%)'],
      ['Tasa de Entrega Efectiva (%)']
    ]);
    sheet.getRange('B9:B17').setFormulas([
      [`=COUNTA('${SHEET_ORDERS}'!C2:C)`],
      [`=COUNTIF('${SHEET_ORDERS}'!B2:B,"PENDIENTE LLAMAR")`],
      [`=COUNTIF('${SHEET_ORDERS}'!B2:B,"CONFIRMADO")`],
      [`=COUNTIF('${SHEET_ORDERS}'!B2:B,"DESPACHADO")+COUNTIF('${SHEET_ORDERS}'!B2:B,"EN AGENCIA")`],
      [`=COUNTIF('${SHEET_ORDERS}'!B2:B,"ENTREGADO")`],
      [`=COUNTIF('${SHEET_ORDERS}'!B2:B,"DEVUELTO")`],
      [`=COUNTIF('${SHEET_ORDERS}'!B2:B,"CANCELADO")`],
      [`=IFERROR((B11+B12+B13+B14)/B9,0)`],
      [`=IFERROR(B13/(B13+B14),0)`]
    ]);
    sheet.getRange('B16:B17').setNumberFormat('0.0%').setFontWeight('bold');

    // Resultados financieros reales (B20:B25)
    sheet.getRange('A19:B19').setValues([['FINANZAS REALES (SOLO ENTREGADOS)', 'USD']]).setFontWeight('bold').setBackground('#EBF6F8');
    sheet.getRange('A20:A25').setValues([
      ['Facturación Cobrada Real'],
      ['Costo Producto Entregado'],
      ['Comisiones Dropanas'],
      ['Fletes Totales (Entregados + Devueltos)'],
      ['CPA Real por Pedido Entregado'],
      ['GANANCIA NETA REAL (USD)']
    ]);
    sheet.getRange('B20:B25').setFormulas([
      [`=SUMIF('${SHEET_ORDERS}'!B2:B,"ENTREGADO",'${SHEET_ORDERS}'!O2:O)`],
      [`=SUMIF('${SHEET_ORDERS}'!B2:B,"ENTREGADO",'${SHEET_ORDERS}'!N2:N)*B3`],
      [`=B13*B4`],
      [`=SUMIF('${SHEET_ORDERS}'!B2:B,"ENTREGADO",'${SHEET_ORDERS}'!S2:S)+SUMIF('${SHEET_ORDERS}'!B2:B,"DEVUELTO",'${SHEET_ORDERS}'!S2:S)`],
      [`=IFERROR(B6/B13,0)`],
      [`=B20-B21-B22-B23-B6`]
    ]);
    sheet.getRange('B20:B25').setNumberFormat('$#,##0.00');
    sheet.getRange('A25:B25').setFontWeight('bold').setFontSize(12).setBackground('#EAF6F1').setFontColor('#166041');

    sheet.setColumnWidth(1, 290);
    sheet.setColumnWidth(2, 130);
    sheet.setColumnWidth(3, 250);
  }

  return sheet;
}

/**
 * Estampa automáticamente la Fecha de Entrega (col R) cuando cambias el Estado (col B) a ENTREGADO.
 */
function onEdit(e) {
  if (!e || !e.range) return;
  const sheet = e.range.getSheet();
  if (sheet.getName() !== SHEET_ORDERS) return;
  if (e.range.getColumn() !== 2 || e.range.getRow() < 2) return;

  const newStatus = String(e.value || '').trim().toUpperCase();
  if (newStatus === 'ENTREGADO') {
    const dateCell = sheet.getRange(e.range.getRow(), 18); // Columna R: Fecha Entrega
    if (!dateCell.getValue()) {
      dateCell.setValue(Utilities.formatDate(new Date(), TIMEZONE, 'dd/MM/yyyy'));
    }
  }
}

function normalizePhoneVE(rawPhone) {
  const digits = String(rawPhone || '').replace(/\D/g, '');
  if (digits.startsWith('58')) return digits;
  if (digits.startsWith('0')) return '58' + digits.slice(1);
  if (digits.length === 10) return '58' + digits;
  return digits;
}

function buildWaLink(phoneIntl, text) {
  if (!phoneIntl) return '';
  return `https://wa.me/${phoneIntl}?text=${encodeURIComponent(text)}`;
}

function parseSheetDate(val) {
  if (val instanceof Date) return val;
  const str = String(val || '').trim();
  const match = str.match(/^(\d{2})\/(\d{2})\/(\d{4})/);
  if (!match) return null;
  return new Date(Number(match[3]), Number(match[2]) - 1, Number(match[1]));
}

function daysBetween(olderDate, newerDate) {
  const msPerDay = 1000 * 60 * 60 * 24;
  return Math.floor((newerDate.getTime() - olderDate.getTime()) / msPerDay);
}

/**
 * Recibe cada pedido desde https://amda-gurunanda.pages.dev.
 */
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const sheet = getOrCreateOrdersSheet();
    const finSheet = getOrCreateFinanceSheet();

    const defaultFreight = Number(finSheet.getRange('B5').getValue()) || 5;
    const phoneIntl = normalizePhoneVE(data.telefono);
    const nombre = data.nombre || '';
    const cantidad = Number(data.cantidad) || 1;
    const totalUsd = Number(data.totalUsd) || 0;
    const agencia = data.agencia || 'tu agencia';
    const sucursal = data.sucursal || '';

    const waConfirmar = buildWaLink(
      phoneIntl,
      `Hola ${nombre}! Te escribimos de AMDA para confirmar tu pedido de ${cantidad} caja(s) de Tiras Blanqueadoras GuruNanda por $${totalUsd} USD (envío gratis a ${agencia} - ${sucursal}). ¿Confirmamos tu despacho hoy?`
    );
    const waLlego = buildWaLink(
      phoneIntl,
      `Hola ${nombre}! Tu pedido de Tiras Blanqueadoras GuruNanda ya llegó a ${agencia} (${sucursal}) 📦. Recuerda llevar tu cédula y $${totalUsd} USD (${data.metodoPago || 'Pago Móvil BCV o divisas'}). ¡Avísanos apenas retires!`
    );
    const waRecompra = buildWaLink(
      phoneIntl,
      `Hola ${nombre}! ¿Cómo te fue con tu semana de Tiras Blanqueadoras GuruNanda? 😁 Como cliente AMDA tienes precio especial en tu próxima caja para mantener tu sonrisa luminosa. ¿Te apartamos una con envío gratis?`
    );

    const fechaCaracas = Utilities.formatDate(new Date(), TIMEZONE, 'dd/MM/yyyy HH:mm');

    sheet.appendRow([
      fechaCaracas,
      'PENDIENTE LLAMAR',
      nombre,
      data.cedula || '',
      data.telefono || '',
      waConfirmar,
      waLlego,
      waRecompra,
      data.estado || '',
      data.ciudad || '',
      agencia,
      sucursal,
      data.pack || '',
      cantidad,
      totalUsd,
      data.metodoPago || '',
      '',
      '',
      defaultFreight
    ]);

    const subject = `🛒 Nuevo Pedido AMDA: ${nombre} — $${totalUsd} USD (${cantidad} caja/s)`;
    const htmlBody = `
      <div style="font-family:Arial,sans-serif;max-width:560px;color:#122026;">
        <h2 style="color:#0E6B7E;margin-bottom:6px;">Nuevo pedido por confirmar (Pago al retirar)</h2>
        <p style="margin-top:0;color:#5b6b73;">Solo haz la llamada de confirmación y carga la guía en Dropanas (ID 21131).</p>
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          <tr><td style="padding:5px 0;font-weight:bold;">Pack:</td><td>${data.pack || ''} (${cantidad} caja/s)</td></tr>
          <tr><td style="padding:5px 0;font-weight:bold;">Total a cobrar:</td><td><strong style="color:#0A4D5C;">$${totalUsd} USD</strong> (${data.metodoPago || ''})</td></tr>
          <tr><td style="padding:5px 0;font-weight:bold;">Nombre:</td><td>${nombre}</td></tr>
          <tr><td style="padding:5px 0;font-weight:bold;">Cédula:</td><td>${data.cedula || ''}</td></tr>
          <tr><td style="padding:5px 0;font-weight:bold;">Teléfono:</td><td>${data.telefono || ''}</td></tr>
          <tr><td style="padding:5px 0;font-weight:bold;">Ubicación:</td><td>${data.ciudad || ''}, ${data.estado || ''}</td></tr>
          <tr><td style="padding:5px 0;font-weight:bold;">Agencia:</td><td>${agencia} — ${sucursal}</td></tr>
        </table>
        <div style="margin-top:18px;">
          <a href="tel:+${phoneIntl}" style="display:inline-block;background:#0A4D5C;color:#fff;padding:11px 18px;border-radius:8px;text-decoration:none;font-weight:bold;margin-right:8px;">📞 Llamar ahora</a>
          <a href="${waConfirmar}" style="display:inline-block;background:#1E7B55;color:#fff;padding:11px 18px;border-radius:8px;text-decoration:none;font-weight:bold;">💬 Confirmar por WhatsApp</a>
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

/**
 * Resumen automático diario a las 9:00 a.m. (hora Caracas) con pendientes, retiros rezagados y recompras Día 7.
 */
function enviarResumenDiario() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_ORDERS);
  if (!sheet || sheet.getLastRow() < 2) return;

  const rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, ORDER_HEADERS.length).getValues();
  const today = new Date();

  const pendientes = [];
  const sinRetirar = [];
  const recompraDia7 = [];

  rows.forEach((row) => {
    const fechaPedido = parseSheetDate(row[0]);
    const estado = String(row[1] || '').trim().toUpperCase();
    const nombre = row[2];
    const telefono = row[4];
    const waConfirmar = row[5];
    const waLlego = row[6];
    const waRecompra = row[7];
    const agencia = row[10];
    const totalUsd = row[14];
    const fechaEntrega = parseSheetDate(row[17]);

    if (estado === 'PENDIENTE LLAMAR') {
      pendientes.push(`<li><strong>${nombre}</strong> (${telefono}) — $${totalUsd} USD · ${agencia} · <a href="${waConfirmar}">WhatsApp</a></li>`);
    } else if ((estado === 'DESPACHADO' || estado === 'EN AGENCIA') && fechaPedido) {
      const dias = daysBetween(fechaPedido, today);
      if (dias >= 3) {
        sinRetirar.push(`<li><strong>${nombre}</strong> — ${dias} días en tránsito/agencia (${agencia}, $${totalUsd}) · <a href="${waLlego}">Recordar retiro</a></li>`);
      }
    } else if (estado === 'ENTREGADO' && fechaEntrega) {
      const dias = daysBetween(fechaEntrega, today);
      if (dias >= 6 && dias <= 8) {
        recompraDia7.push(`<li><strong>${nombre}</strong> — entregado hace ${dias} días · <a href="${waRecompra}">Ofrecer recompra</a></li>`);
      }
    }
  });

  if (pendientes.length === 0 && sinRetirar.length === 0 && recompraDia7.length === 0) {
    return;
  }

  let html = '<div style="font-family:Arial,sans-serif;max-width:600px;color:#122026;">';
  html += '<h2 style="color:#0E6B7E;">Resumen diario AMDA — Acciones de hoy</h2>';

  if (pendientes.length > 0) {
    html += `<h3>📞 Pendientes por llamar (${pendientes.length})</h3><ul>${pendientes.join('')}</ul>`;
  }
  if (sinRetirar.length > 0) {
    html += `<h3>📦 En agencia / despacho hace +3 días (${sinRetirar.length})</h3><ul>${sinRetirar.join('')}</ul>`;
  }
  if (recompraDia7.length > 0) {
    html += `<h3>🔁 Clientes Día 7 listos para recompra (${recompraDia7.length})</h3><ul>${recompraDia7.join('')}</ul>`;
  }

  html += `<p style="color:#5b6b73;font-size:12px;">Abre tu hoja "Pedidos AMDA" y actualiza la columna Estado para mantener al día el tablero "Rentabilidad Real".</p></div>`;

  MailApp.sendEmail({
    to: NOTIFY_EMAIL,
    subject: `📋 Resumen AMDA hoy: ${pendientes.length} llamar · ${sinRetirar.length} retiro · ${recompraDia7.length} recompra`,
    htmlBody: html
  });
}

function doGet() {
  return ContentService.createTextOutput('AMDA Order Webhook Nivel 1 activo ✅');
}
