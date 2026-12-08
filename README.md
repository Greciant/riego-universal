<div align="center">

# 🌱 Procesador Universal de Informes de Riego

**Convierte carpetas completas de dataloggers agrícolas + planillas Scholander en informes ejecutivos Excel con gráficos nativos en 1 clic.**

[![Versión](https://img.shields.io/badge/Versi%C3%B3n-v1.0.19-059669?style=for-the-badge)](#vista-general-del-programa)
[![Plataforma](https://img.shields.io/badge/Windows_10_%2F_11-64--bit_(.exe)-0284C7?style=for-the-badge)](#vista-general-del-programa)
[![Modo](https://img.shields.io/badge/Datos-100%25_locales-0F172A?style=for-the-badge)](#privacidad-y-actualizaciones)
[![Integridad](https://img.shields.io/badge/Verificaci%C3%B3n-SHA--256-F59E0B?style=for-the-badge)](#privacidad-y-actualizaciones)
[![Estado](https://img.shields.io/badge/Estado-En_pruebas_de_terreno-D97706?style=for-the-badge)](#estado-del-proyecto-y-avances-recientes)

<br>

> 🚧 **En validación activa y pruebas de terreno con asesores agrícolas (`v1.0.19` · diciembre 2026).**
> Aún **no hay descarga pública habilitada** mientras completamos las pruebas de control de calidad en predios reales. Próximamente: Versión Demo + Licencias de Temporada.

</div>

---

## 🛠️ Estado del proyecto y avances recientes

El programa se encuentra en mejora continua a partir de las pruebas semanales en terreno:

- **Más equipos y formatos de descarga:** lectura directa de comprimidos `.zip` / `.rar` semanales (sin sobrescribir semanas previas de un mismo campo), dataloggers clásicos Decagon `Em50` / `Em50G` / `Em5b` (`.xls`) y `.csv` exportados desde Excel en español (`UTF-8`, `UTF-16`, `Windows-1252`).
- **Ficha de Visita y Programación Semanal en Excel:** fórmulas vivas para programar el riego, fila de **riego real medido en los últimos 7 días** y curvas de **Capacidad de Campo**, **Marchitez** y **Umbral automático (50 %)**.
- **Umbrales configurables por cuartel:** soporte para umbral Scholander y **presión mínima de riego en `bar`** (con sensores en `kPag`, `bar` o `PSI`, ajustable o desactivable con `0` en sectores que operan a menor presión compensando con más horas).
- **Mayor precisión y estabilidad en Windows:** detección de rotación de equipos entre predios, cambio de sensores por puerto con fijación manual o por temporada, limpieza de relojes desajustados y sondas desconectadas, guardado atómico e interfaz adaptativa para pantallas con escalado HiDPI en Windows 10/11.

---

## 🖥️ Vista general del programa

![Interfaz principal del Procesador Universal de Riego](imagenes/01_ventana_principal.png)

---

## 🚀 Mini-Tutorial: Cómo generar tus informes en 3 pasos

### Paso 1 — Abre el programa
1. Guarda `ProcesadorRiegoUniversal_Windows.exe` en tu Escritorio o en tu carpeta de trabajo.
2. Haz doble clic para abrirlo (no requiere instalación ni conexión a internet).

> [!NOTE]
> **Primera ejecución en Windows:** Como es un ejecutable autónomo independiente, la primera vez que lo abras Windows puede mostrar una ventana azul (*"Windows protegió su PC"*). Solo haz clic en **«Más información»** → **«Ejecutar de todas formas»** (ocurre únicamente la primera vez).

### Paso 2 — Selecciona tu carpeta de descargas
1. En **`1. Carpeta, .zip o Excel`**, elige con **`Carpeta…`** la carpeta donde guardaste los archivos `.xlsx`, `.xls` o `.csv` descargados de tus equipos (incluso si están organizados dentro de subcarpetas por fundo o campo), o con **`Archivo…`** un `.zip`/`.rar` o un Excel suelto.
   La primera vez que aparece un equipo, el programa te pregunta **a qué campo pertenece** (puedes escribirlo una vez para todos); queda guardado y no vuelve a preguntar.
2. *(Opcional)* En **`2. Planilla Scholander`**, selecciona tu Excel o CSV con mediciones manuales de bomba Scholander (`Fecha`, `Cuartel` o `Serie`, `Potencial`).
3. Elige el **`Período a graficar`** (*Todo el historial*, *Últimos 7*, *14*, *21* o *30 días*) y si prefieres **1 libro consolidado** o **1 archivo Excel separado por cada Agrícola / Campo**.

### Paso 3 — Procesa en 1 clic
Haz clic en el botón verde **⚡ `Generar informe Excel con gráficos`** (o `Ctrl+Enter`). En **menos de 2 segundos** tendrás tus libros `.xlsx` terminados, con **Ficha de Visita y Programación Semanal de Riego** (fórmulas Excel vivas), formateados en horizontal A4 y listos para enviar o imprimir en PDF.

---

## 📊 ¿Qué incluye el informe Excel generado?

### 1. Portada de Resumen Ejecutivo interactiva
Consolida todos los cuarteles en una sola vista con hipervínculos directos a cada hoja, lecturas actuales de humedad por profundidad, **tendencia hídrica de las últimas 72 h** (`▲`, `▼`, `→`), **conteo real de eventos de riego** (descartando purgas breves de tubería), presión media en línea, lluvia acumulada, último Scholander, batería y **alertas automáticas** destacables con autofiltros:

![Hoja de Resumen Ejecutivo](imagenes/02_resumen_ejecutivo.png)

---

### 2. Curvas horarias de Humedad, Riego, Umbrales y Presión de Línea
Cada cuartel incluye la **Ficha de Visita y Programación Semanal** (fórmulas vivas + riego real medido los últimos 7 días), una franja superior de indicadores (KPIs) y gráficos nativos editables de Excel a ancho completo, alineando al minuto los pulsos de riego/lluvia con la respuesta de las sondas de humedad, líneas de **Capacidad de Campo, Umbral de Riego y Marchitez (`PMP`)**, y transductores de presión (`kPag`):

![Gráficos de Humedad, Riego y Presión](imagenes/03_graficos_humedad_presion.png)

---

### 3. Adaptación automática a sensores de 3 pinchos (`TEROS 12`) y Bomba Scholander
Si un datalogger tiene sensores multiparámetro o planilla Scholander asociada, el programa agrega automáticamente los paneles de **Conductividad Eléctrica + Temperatura de Suelo** y **Potencial Hídrico Xilemático**, seguidos de la tabla horaria completa con autofiltros:

![Paneles TEROS 12 Salinidad, Temperatura y Scholander](imagenes/04_teros12_salinidad_scholander.png)

---

## 🔌 Sensores y configuraciones compatibles sin programar nada

El motor identifica cada canal por **magnitud física** (sin importar en qué puerto esté conectado ni si hay puertos vacíos entre medio):

| Categoría | Sensores / Formatos reconocidos automáticamente | Salida en el informe |
| :--- | :--- | :--- |
| **Humedad de suelo** | `GS1`, `TEROS 10`, `TEROS 11`, `TEROS 12`, `EC-5`, `10HS`, `5TE`, `GS3` y sondas perfiladoras | Conversión `m³/m³` → `%` y curvas por profundidad |
| **Salinidad y Temp. suelo** | Sensores de 3 pinchos (`TEROS 12`, `GS3`, `5TE`) | Gráfico adicional de `CE` (`mS/cm` o `dS/m`) + `°C` |
| **Potencial mátrico** | `TEROS 21`, `MPS-6` | Curva de tensión mátrica en `kPa` |
| **Tiempo y presión de riego** | Presostatos `PS-1` y transductores `PT100` | Barras de riego en horas (`h`), gráfico `kPag`/`bar`/`PSI` y alerta configurable de presión mínima (`1 bar` por defecto o `0` para desactivar) |
| **Agua aplicada / Lluvia** | Caudalímetros (`L`, `mm`, pulsos) y pluviómetros `ECRN-50` / `ECRN-100` | Barras secundarias y lluvia compartible entre cuarteles vecinos |
| **Potencial xilemático** | Planillas manuales `.xlsx`, `.xls` o `.csv` de **Bomba Scholander** (tablas, matrices o repeticiones `R1..R5`) | Emparejamiento automático por cuartel/serie, gráfico `bar`/`MPa` y línea de umbral |
| **Cambios a mitad de temporada** | Múltiples hojas `Processed Data Config 1`, `Config 2`… | Detección de cambio de sensores por puerto, opción de fijar sensor por temporada y limpieza de errores (`-999`) |

---

## ⚙️ Personalización y Ficha de Visita por Número de Serie (se guarda sola)

Desde el botón **`⚙ Equipos y umbrales`** puedes asignar una sola vez para cada número de serie de datalogger:
- **Campo / Agrícola**, **Nombre del cuartel** y **Variedad / Cultivo**.
- **Profundidades reales de cada sonda** (ej. `30 cm, 60 cm`) y **fijación de sensores** para toda la temporada.
- **Capacidad de Campo (`CC %`)**, **Punto de Marchitez (`PMP %`)** y **Umbral de Riego (`%`)** (calculado solo al 50 % si indicas `CC` y `PMP`), **Umbral Scholander**, **Presión mínima en `bar`** (`1 bar` por defecto o `0` para desactivar el aviso en sectores de baja presión) y datos hidráulicos (`L/h`, `mm/h`, `Kc`) para la **Ficha de Programación Semanal** con fórmulas vivas en cada hoja.

Toda esta configuración queda guardada localmente en `config_loggers.json` junto a tu `.exe` para todas las semanas siguientes.

![Configuración por equipo y umbrales](imagenes/05_equipos_umbrales.png)

---

## 🔒 Privacidad y Actualizaciones

- **100% Privacidad Local:** Ningún archivo Excel, nombre de campo, serie ni dato agronómico sale de tu computador. El programa funciona completamente **sin internet** en terreno.
- **Actualizaciones durante la validación cerrada:** cada versión nueva se entrega directamente a los asesores participantes junto con su huella `SHA-256` para verificarla. Basta con reemplazar el `.exe`: todas tus configuraciones en `config_loggers.json` se conservan.
- **Próximamente:** actualización en 1 clic desde el propio programa (botón **`⬇ Actualizar`** con verificación criptográfica), disponible junto con las Licencias de Temporada.
