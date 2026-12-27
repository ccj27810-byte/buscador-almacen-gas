
function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Buscador de Almacén');
}

function obtenerInventario() {
  const archivo = SpreadsheetApp.openById(
    '14I2E1t9RAVbnd8dA71fuFOMmjErXslhAZ1GUjGkEwuU'
  );

  const hoja = archivo.getSheetByName('Inventario');

  if (!hoja) {
    throw new Error(
      'No existe una pestaña llamada Inventario. Revisa el nombre de la pestaña en Google Sheets.'
    );
  }

  const datos = hoja.getDataRange().getDisplayValues();

  if (datos.length === 0) {
    return { encabezados: [], productos: [] };
  }

  return {
    encabezados: datos[0],
    productos: datos.slice(1).filter(fila =>
      fila.some(celda => celda !== '')
    )
  };
}
