function instalar() {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const props = PropertiesService.getScriptProperties();
    if (!props.getProperty('book')) {
      const ss = SpreadsheetApp.getActiveSpreadsheet() || SpreadsheetApp.create('EPIS404 - Partida');
      check_(!ss.getSheetByName('EPIS404'), 'Usa un libro nuevo.');
      const s = ss.insertSheet('EPIS404', 0);
      s.getRange(1, 1, 1, 7)
        .setValues([
          ['Puesto', 'Apodo', 'Puntos', 'Misiones', 'ID', 'Sorteos ganados', 'Registro privado'],
        ])
        .setBackground('#161633')
        .setFontColor('#ceff45')
        .setFontWeight('bold');
      s.setFrozenRows(1);
      s.setColumnWidth(2, 190);
      s.setColumnWidth(6, 155);
      s.hideColumns(7);
      s.getRange(2, 7).setValue(JSON.stringify(fresh_()));
      props.setProperties({
        book: ss.getId(),
        room: Utilities.getUuid().slice(0, 6).toUpperCase(),
        pin: Utilities.getUuid().slice(0, 8),
      });
      SpreadsheetApp.flush();
    }
    console.log('Hoja de la partida: https://docs.google.com/spreadsheets/d/' + props.getProperty('book') + '/edit');
    console.log('PIN privado de organización: ' + props.getProperty('pin'));
  } finally {
    lock.releaseLock();
  }
}
function doGet(e) {
  const room = PropertiesService.getScriptProperties().getProperty('room');
  if (!room) return HtmlService.createHtmlOutput('Falta ejecutar instalar en Apps Script.');
  // Cada implementación tiene una sola sala. El enlace directo usa la sala actual.
  const sala = e && e.parameter && e.parameter.sala;
  if (sala !== undefined && sala !== room) {
    return HtmlService.createHtmlOutput(
      'Esta invitación no corresponde a la partida. Pide el QR actual a la organización.',
    );
  }
  const page = HtmlService.createTemplateFromFile('index');
  page.serviceUrl = ScriptApp.getService().getUrl();
  page.room = room;
  return page
    .evaluate()
    .setTitle('Misión 404 · EPIS')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}
function libro_(props) {
  return SpreadsheetApp.openById(props.getProperty('book')).getSheetByName('EPIS404');
}
function save_(s, g) {
  const meta = Object.assign({}, g, { players: [] });
  const rows = ranking_(g).map((x, i) => [
    i + 1,
    x.name,
    x.score,
    x.n,
    x.id,
    g.draws.filter((d) => d.id === x.id).length,
    JSON.stringify(g.players.find((y) => y.id === x.id)),
  ]);
  s.getRange(2, 1, rows.length + 1, 7).setValues([
    ['', g.phase, '', '', '', '', JSON.stringify(meta)],
    ...rows,
  ]);
  SpreadsheetApp.flush();
}
function api(r) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const props = PropertiesService.getScriptProperties();
    check_(props.getProperty('book'), 'Falta ejecutar instalar.');
    const join = r.a === 'join';
    if (join)
      check_(
        r.room && r.room === props.getProperty('room'),
        'Invitación inválida. Escanea el QR actual.',
      );
    const token = join ? Utilities.getUuid() : String(r.token);
    check_(/^[0-9a-f-]{36}$/.test(token), 'Sesión inválida.');
    let id = join ? 0 : Number(props.getProperty('user_' + token));
    check_(join || id, 'Sesión inválida.');
    const admin = !!r.pin && r.pin === props.getProperty('pin');
    if (r.pin || r.a === 'auth') check_(admin, 'PIN incorrecto.');
    const s = libro_(props),
      data = s
        .getRange(2, 7, s.getLastRow() - 1, 1)
        .getValues()
        .map((row) => JSON.parse(row[0]));
    const g = data.shift();
    g.players = data.sort((a, b) => a.id - b.id);
    const before = JSON.stringify(g),
      t = Date.now();
    tick_(g, t);
    if (r.a === 'picture') {
      const owner = g.players.find((p) => p.id === id),
        d = owner && Number.isInteger(r.index) && owner.done[r.index];
      check_(d && d.photo, 'Foto no disponible.');
      return { jpeg: Utilities.base64Encode(DriveApp.getFileById(d.photo).getBlob().getBytes()) };
    }
    id = play_(g, id, r, t, admin, storePic_);
    if (before !== JSON.stringify(g)) save_(s, g);
    if (join) props.setProperty('user_' + token, String(id));
    const result = view_(g, id, admin, t);
    result.token = token;
    if (r.a === 'end') {
      try {
        result.excel = exportarExcel_();
      } catch (e) {
        result.warning = 'La partida se guardó en Sheets. Descarga Excel desde Archivo → Descargar.';
      }
    }
    return result;
  } finally {
    lock.releaseLock();
  }
}
// También se puede ejecutar desde el editor para crear una copia adicional.
function exportarExcel_() {
  const props = PropertiesService.getScriptProperties(),
    s = libro_(props);
  const rows = s
      .getRange(2, 7, s.getLastRow() - 1, 1)
      .getValues()
      .map((row) => JSON.parse(row[0])),
    meta = rows.shift();
  const ss = s.getParent();
  function write(name, values) {
    const tab = ss.getSheetByName(name) || ss.insertSheet(name);
    tab.clearContents();
    tab.getRange(1, 1, values.length, values[0].length).setValues(values);
    tab
      .getRange(1, 1, 1, values[0].length)
      .setBackground('#181b38')
      .setFontColor('#ceff45')
      .setFontWeight('bold');
    tab.setFrozenRows(1);
    tab.autoResizeColumns(1, values[0].length);
  }
  const date = (t) => Utilities.formatDate(new Date(t), 'America/Lima', 'dd/MM/yyyy HH:mm:ss');
  write('Misiones EPIS', [
    ['Apodo', 'Misión validada', 'Puntos', 'Hora de Lima', 'Testigos'],
    ...rows.flatMap((p) =>
      p.done.map((d) => [
        p.name,
        d.text,
        d.pts,
        date(d.time),
        d.photo ? 'Foto' : d.w.map((id) => rows.find((x) => x.id === id).name).join(', '),
      ]),
    ),
  ]);
  write('Sorteos EPIS', [
    ['N.º', 'Ganador', 'Hora de Lima', 'Ticket', 'Tickets del ganador', 'Total', 'Tipo'],
    ...meta.draws.map((d, i) => [
      i + 1,
      d.name,
      date(d.time),
      d.ticket || '',
      d.count || '',
      d.total || '',
      d.kind || '',
    ]),
  ]);
  SpreadsheetApp.flush();
  const url =
    'https://www.googleapis.com/drive/v3/files/' +
    ss.getId() +
    '/export?mimeType=' +
    encodeURIComponent('application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
  const blob = UrlFetchApp.fetch(url, {
    headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() },
  }).getBlob();
  const file = DriveApp.createFile(blob.setName('EPIS404_' + Date.now() + '.xlsx'));
  console.log(file.getUrl());
  return file.getUrl();
}
function storePic_(data, key) {
  check_(
    typeof data === 'string' && data.length <= 1400000 && data.startsWith('/9j/'),
    'Elige una foto válida.',
  );
  const bytes = Utilities.base64Decode(data),
    n = bytes.length;
  check_(n > 100 && bytes[n - 2] === -1 && bytes[n - 1] === -39, 'Foto incompleta.');
  const props = PropertiesService.getScriptProperties(),
    dir = props.getProperty('photos');
  const folder = dir
    ? DriveApp.getFolderById(dir)
    : DriveApp.createFolder('EPIS404 Fotos ' + props.getProperty('book').slice(-6));
  if (!dir) props.setProperty('photos', folder.getId());
  const f = folder.createFile(Utilities.newBlob(bytes, 'image/jpeg', 'Mision-' + key + '.jpg'));
  check_(f.getSize() === n, 'No se guardó la foto completa.');
  return f.getId();
}

function incluir_(nombre) {
  return HtmlService.createHtmlOutputFromFile(nombre).getContent();
}
