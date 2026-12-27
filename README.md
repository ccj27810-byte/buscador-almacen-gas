# buscador-almacen-gas
Aplicación web para consultar ubicaciones de almacén en tiempo real conectada a Google Sheets mediante Google Apps Script.
# 📦 Buscador de Almacén (Web App)

Aplicación web diseñada para consultar y filtrar el inventario de un almacén en tiempo real, conectada directamente a una base de datos en **Google Sheets** mediante **Google Apps Script**.

🔗 **[Probar la aplicación en vivo aquí](https://script.google.com/macros/s/AKfycbzGiks_pZrnJBVTFW5x5XQx9Bw_jLlGPoSguxJMC5qOTOfeCb5CtNHBjG99P0YHjNUx/exec)**

---

## 🚀 Características principales
* **Consulta en tiempo real:** Extrae automáticamente los encabezados y registros actualizados desde la pestaña `Inventario` de Google Sheets.
* **Limpieza de datos:** Filtra filas vacías antes de enviar la información a la interfaz para evitar errores visuales.
* **Interfaz web ligera:** Renderiza los resultados directamente en el navegador mediante `HtmlService`.

## 🛠️ Tecnologías utilizadas
* **Backend:** Google Apps Script (JavaScript)
* **Base de datos:** Google Sheets
* **Frontend:** HTML5 / CSS3 / JavaScript

## 📂 Estructura del proyecto
* `Code.gs`: Lógica del servidor (`doGet` y extracción de datos con `SpreadsheetApp`).
* `Index.html`: Interfaz visual y buscador del lado del cliente.
