/**
 * Jogopines — Puente Bidireccional Google Sheets ↔ Editores ↔ Web
 *
 * Funciones:
 *  - doGet()  : Devuelve la pestaña pública `Catalogo_Web` en CSV (~1-2 s).
 *  - doPost(e): Recibe los cambios desde editor.html / editor-movil.html
 *               y actualiza `Inventario` y `Piezas` sin borrar Ventas,
 *               Costos ni fórmulas. Protegido con LockService para evitar
 *               choques si editas desde teléfono y PC al mismo tiempo.
 *
 * Cómo actualizar SIN cambiar tu URL `/exec`:
 *  1. Abre tu Google Sheet -> Extensiones -> Apps Script.
 *  2. Reemplaza TODO el código por este archivo y guarda (Ctrl+S).
 *  3. Implementar -> Gestionar implementaciones -> lápiz (Editar)
 *     -> Versión: "Nueva versión" -> Implementar.
 */

var BASE_WEB = 'https://jogopines.github.io/';

function doGet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Catalogo_Web');
  if (!sheet) {
    return ContentService
      .createTextOutput('nombre,cantidad,precio\n')
      .setMimeType(ContentService.MimeType.CSV);
  }
  var values = sheet.getDataRange().getDisplayValues();
  var lines = values
    .filter(function(row) { return row[0] && String(row[0]).trim() !== ''; })
    .map(function(row) {
      return row.map(function(cell) {
        var s = String(cell == null ? '' : cell).replace(/\r?\n/g, ' ').trim();
        if (s.indexOf(',') !== -1 || s.indexOf('"') !== -1) {
          s = '"' + s.replace(/"/g, '""') + '"';
        }
        return s;
      }).join(',');
    });
  return ContentService
    .createTextOutput(lines.join('\n'))
    .setMimeType(ContentService.MimeType.CSV);
}

function normNombre_(s) {
  return String(s == null ? '' : s)
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

function imgUrl_(ruta) {
  var s = String(ruta || '').trim();
  if (!s) return '';
  if (/^https?:\/\//i.test(s)) return s;
  return BASE_WEB + encodeURI(s.replace(/^\/+/, ''));
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) {
    return jsonResp_({ ok: false, error: 'Hoja ocupada por otra actualización. Intenta en unos segundos.' });
  }
  try {
    var raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    var payload = JSON.parse(raw);
    if (!payload || payload.action !== 'syncCatalog') {
      return jsonResp_({ ok: false, error: 'Acción desconocida' });
    }

    // La clave se guarda en Configuración del proyecto -> Propiedades de la secuencia de comandos
    var clave = PropertiesService.getScriptProperties().getProperty('CLAVE');
    if (clave && payload.clave !== clave) {
      return jsonResp_({ ok: false, error: 'Clave incorrecta' });
    }

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var shInv = ss.getSheetByName('Inventario');
    var shPie = ss.getSheetByName('Piezas');
    var shWeb = ss.getSheetByName('Catalogo_Web');
    if (!shInv) return jsonResp_({ ok: false, error: 'No existe la pestaña Inventario' });

    var invVals = shInv.getDataRange().getValues();
    var mapaInv = {};
    for (var r = 1; r < invVals.length; r++) {
      var nom = normNombre_(invVals[r][1]);
      if (nom) mapaInv[nom] = r + 1; // 1-indexed row
    }

    var updated = 0, added = 0;
    var items = Array.isArray(payload.items) ? payload.items : [];

    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      var key = normNombre_(it.nombre);
      if (!key) continue;

      var urlImg = imgUrl_(it.imagen);
      var cat = String(it.categoria || 'Otros');
      var esPack = Array.isArray(it.piezas) && it.piezas.length > 0;
      var tipo = esPack ? 'Pack' : (cat === 'Ropa' ? 'Ropa' : 'Suelto');
      var precio = Number(it.precio) >= 0 ? Number(it.precio) : 0;
      var cantDes = esPack ? null : Math.max(0, Math.floor(Number(it.cantidad) || 0));
      var enCam = it.enCamino ? 'SI' : 'NO';

      if (mapaInv[key]) {
        var row = mapaInv[key];
        // Actualiza solo campos de catálogo sin tocar Costo, Ventas ni fórmulas
        shInv.getRange(row, 3).setValue(urlImg);       // URL Imagen
        shInv.getRange(row, 4).setValue(cat);          // Categoría
        shInv.getRange(row, 5).setValue(tipo);         // Tipo
        shInv.getRange(row, 7).setValue(precio);       // Precio venta ($)
        shInv.getRange(row, 16).setValue(enCam);       // En camino?

        if (!esPack && cantDes !== null) {
          var cantIni = Number(shInv.getRange(row, 8).getValue()) || 0;
          var vendidos = Number(shInv.getRange(row, 10).getValue()) || 0;
          var nuevoAjuste = cantDes - cantIni + vendidos;
          shInv.getRange(row, 9).setValue(nuevoAjuste); // Ajuste (+/−)
        }
        updated++;
      } else {
        // Artículo nuevo: lo añade al final de Inventario con todas sus fórmulas
        var newRow = shInv.getLastRow() + 1;
        shInv.getRange(newRow, 1, 1, 18).setValues([[
          '=IF(C' + newRow + '="","",IMAGE(C' + newRow + '))',
          it.nombre,
          urlImg,
          cat,
          tipo,
          'Auto',
          precio,
          esPack ? 0 : cantDes,
          0,
          '=SUMIFS(Ventas!$D$2:$D$500,Ventas!$B$2:$B$500,B' + newRow + ')',
          '=MAX(0,H' + newRow + '+I' + newRow + '-J' + newRow + ')',
          '',
          '=IF(L' + newRow + '="","",G' + newRow + '-L' + newRow + ')',
          '=IF(L' + newRow + '="","",K' + newRow + '*L' + newRow + ')',
          '=K' + newRow + '*G' + newRow,
          enCam,
          '=IF(P' + newRow + '="SI","En camino",IF(K' + newRow + '<=0,"Agotado",IF(K' + newRow + '<=3,"Pocas","Disponible")))',
          'Agregado desde el editor'
        ]]);
        mapaInv[key] = newRow;

        // También lo agrega en Catalogo_Web para que salga en vivo
        if (shWeb) {
          var wr = shWeb.getLastRow() + 1;
          shWeb.getRange(wr, 1, 1, 6).setValues([[
            '=Inventario!B' + newRow,
            '=Inventario!K' + newRow,
            '=Inventario!G' + newRow,
            '=Inventario!Q' + newRow,
            '=Inventario!D' + newRow,
            '=Inventario!C' + newRow
          ]]);
        }
        added++;
      }
    }

    // Actualizar Broche de seguridad si viene incluido
    if (payload.broche && payload.broche.cantidad != null) {
      var bRow = mapaInv[normNombre_('Broche de seguridad')];
      if (bRow) {
        var bIni = Number(shInv.getRange(bRow, 8).getValue()) || 0;
        var bVen = Number(shInv.getRange(bRow, 10).getValue()) || 0;
        var bDes = Math.max(0, Math.floor(Number(payload.broche.cantidad) || 0));
        shInv.getRange(bRow, 9).setValue(bDes - bIni + bVen);
      }
    }

    // Actualizar pestaña Piezas
    var piezasUpdated = 0;
    if (shPie) {
      var pVals = shPie.getDataRange().getValues();
      var mapaPie = {};
      for (var pr = 1; pr < pVals.length; pr++) {
        var pKey = normNombre_(pVals[pr][0]) + '|' + normNombre_(pVals[pr][1]);
        if (pKey !== '|') mapaPie[pKey] = pr + 1;
      }
      for (var j = 0; j < items.length; j++) {
        var pack = items[j];
        if (!Array.isArray(pack.piezas) || !pack.piezas.length) continue;
        for (var k = 0; k < pack.piezas.length; k++) {
          var pz = pack.piezas[k];
          var pk = normNombre_(pack.nombre) + '|' + normNombre_(pz.nombre);
          var pzCant = Math.max(0, Math.floor(Number(pz.cantidad) || 0));
          var pzPre = Number(pz.precio) >= 0 ? Number(pz.precio) : Number(pack.precio) || 0;
          if (mapaPie[pk]) {
            var rPie = mapaPie[pk];
            var pVend = Number(shPie.getRange(rPie, 6).getValue()) || 0;
            shPie.getRange(rPie, 3).setValue(String(pz.medidas || ''));
            shPie.getRange(rPie, 4).setValue(pzCant + pVend);
            shPie.getRange(rPie, 5).setValue(pzPre);
            piezasUpdated++;
          } else {
            var npr = shPie.getLastRow() + 1;
            shPie.getRange(npr, 1, 1, 8).setValues([[
              pack.nombre,
              pz.nombre,
              String(pz.medidas || ''),
              pzCant,
              pzPre,
              '=SUMIFS(Ventas!$D$2:$D$500,Ventas!$B$2:$B$500,A' + npr + ',Ventas!$C$2:$C$500,B' + npr + ')',
              '=MAX(0,D' + npr + '-F' + npr + ')',
              '=IF(G' + npr + '<=0,"Agotada","Disponible")'
            ]]);
            mapaPie[pk] = npr;
            if (shWeb) {
              var wr2 = shWeb.getLastRow() + 1;
              shWeb.getRange(wr2, 1, 1, 6).setValues([[
                '=Piezas!A' + npr + '&" | "&Piezas!B' + npr,
                '=Piezas!G' + npr,
                '=Piezas!E' + npr,
                '=Piezas!H' + npr,
                'Pieza',
                ''
              ]]);
            }
            piezasUpdated++;
          }
        }
      }
    }

    SpreadsheetApp.flush();
    return jsonResp_({ ok: true, updated: updated, added: added, piezasUpdated: piezasUpdated });
  } catch (err) {
    return jsonResp_({ ok: false, error: err && err.message ? err.message : String(err) });
  } finally {
    lock.releaseLock();
  }
}

function jsonResp_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
