/**
 * Gis City · Registro de urbanitos → Google Sheets (+ correo de bienvenida opcional)
 *
 * Este archivo NO se usa en la web: se pega en Google Apps Script.
 * Las instrucciones paso a paso están en el README.md (sección "Conectar el registro").
 *
 * Los registros caen en la pestaña "Urbanitos" de tu hoja.
 * La columna "#" indica el número de urbanito: del 1 al 100 son los Fundadores.
 */

// ---------- CONFIGURACIÓN ----------
// Enlace a tu carpeta de Google Drive con los recursos extra para urbanitos.
// Si lo dejas vacío, no se envía correo de bienvenida (solo se guarda el registro).
const LINK_RECURSOS_EXTRA = '';
const NOMBRE_REMITENTE = 'Alexander · Gis City';
// -----------------------------------

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const p = e.parameter || {};
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = hoja_(ss, 'Urbanitos', ['#', 'Fecha', 'Nombre', 'Email', 'Quiere lograr', 'Fundador', 'Página']);
    const email = limpio_(p.email).toLowerCase();
    const nombre = limpio_(p.nombre);

    // Evita duplicados: si el correo ya existe, no lo vuelve a añadir
    const correos = sh.getLastRow() > 1
      ? sh.getRange(2, 4, sh.getLastRow() - 1, 1).getValues().flat().map(String)
      : [];

    if (email && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) && correos.indexOf(email) === -1) {
      const n = sh.getLastRow(); // nº de urbanito (la fila 1 es la cabecera)
      const fundador = n <= 100;
      sh.appendRow([n, new Date(), nombre, email, limpio_(p.perfil), fundador ? 'Sí' : 'No', limpio_(p.pagina)]);
      if (LINK_RECURSOS_EXTRA) bienvenida_(email, nombre, n, fundador);
    }
    return ContentService.createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function bienvenida_(email, nombre, n, fundador) {
  const hola = nombre ? 'Hola, ' + nombre.split(' ')[0] : 'Hola';
  const extra = fundador
    ? '<p>Eres urbanito(a) <b>#' + n + '</b>, así que quedas como <b>fundador(a) de Gis City</b>. Gracias por llegar primero.</p>'
    : '<p>Ya eres urbanito(a) <b>#' + n + '</b> de Gis City.</p>';
  const html =
    '<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#0A1628;max-width:520px">' +
    '<p>' + hola + ' 👋</p>' + extra +
    '<p>Aquí tienes los recursos extra que solo envío a los urbanitos:</p>' +
    '<p><a href="' + LINK_RECURSOS_EXTRA + '" style="display:inline-block;background:#0A1628;color:#F5F8FC;' +
    'padding:12px 22px;border-radius:999px;text-decoration:none">Abrir recursos extra →</a></p>' +
    '<p>Cada vez que publique algo nuevo, serás de los primeros en enterarte.</p>' +
    '<p>Alexander<br><span style="color:#7D93A8">Alcalde de Gis City</span></p></div>';
  try {
    MailApp.sendEmail({ to: email, subject: 'Bienvenido(a) a Gis City 🛰️', htmlBody: html, name: NOMBRE_REMITENTE });
  } catch (err) {
    console.error('No se pudo enviar la bienvenida: ' + err); // p. ej., límite diario de correos alcanzado
  }
}

function hoja_(ss, nombre, cabecera) {
  let sh = ss.getSheetByName(nombre);
  if (!sh) sh = ss.insertSheet(nombre);
  if (sh.getLastRow() === 0) {
    sh.appendRow(cabecera);
    sh.getRange(1, 1, 1, cabecera.length).setFontWeight('bold');
    sh.setFrozenRows(1);
  }
  return sh;
}

// Recorta el texto y evita que alguien inyecte fórmulas en tu hoja
function limpio_(v) {
  let s = String(v || '').trim().slice(0, 500);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}
