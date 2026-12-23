---
name: fast-codebase-navigator
description: >-
  Herramientas de navegación ultrarrápida, mapa de archivos del proyecto y comandos de PowerShell para inspeccionar el repositorio en milisegundos sin consumir contexto ni leer archivos completos.
  Activa esta habilidad cuando necesites localizar código, buscar constantes, validar sintaxis con esbuild, ejecutar tests rápidos con Node o gestionar versiones/git cuando el usuario lo solicite.
---

# Navegación Ultrarrápida, Mapa del Proyecto y Verificación

Esta habilidad permite localizar cualquier sección del repositorio en milisegundos sin lecturas masivas.

## 🗺️ Índice Rápido de Archivos del Proyecto

| Archivo | Líneas aprox. | Contenido y Secciones Clave |
| :--- | :--- | :--- |
| `index.html` | ~498 | Cabecera `.rpg-navbar` (L65), badge `#app-version-badge` (L72), toggle/menú colapsable vertical `<=1280px` `#btn-responsive-menu-toggle` (L76) / `#rpg-responsive-menu` (L111), pestañas `#app-tabs` (L147), secciones de vistas y `#repo-busy-loader` (L362). |
| `js/main.js` | ~668 | `init()` (L34), router de pestañas (`switchTab` L99), tooltips flotantes globales `setupFloatingTooltips()` (L188), `closeResponsiveMenu()` (L261), botón único `Sincronizar / Mezclar` (`syncWithFileRepository` L451) y `updateRepoUI` (L524). |
| `js/state.js` | ~1107 | Store Pub/Sub: `init()` (L77), campañas (`saveCampaign` L131), personajes (`saveCharacter` L205), baluartes (`saveBastion` L262), Cansancio/Estados (`updateCharacterExhaustion` L289, `toggleCharacterCondition` L297), descansos (`applyLongRest` L634 reduce 1 cansancio), `exportState`/`importState` (L733/L745), `applyMergedStateToWeb` (L780), `initRepository` (L912) y `syncWithFileRepository` (L1021). |
| `js/constants/version.js` | ~7 | `APP_VERSION` (L5) y `APP_VERSION_LABEL` (L6). |
| `js/constants/dnd55Rules.js` | ~6980 | Motor D&D 5.5: Cansancio (L50), 14 Estados (L60), Iniciado en la Magia (L3171), Invocaciones de Brujo PHB 2024 (L4498), listas canónicas, combate, habilidades, conjuros y consumibles (ver mapa en `dnd-rules-engine`). |
| `js/constants/bastionsData.js` | ~701 | Catálogo DMG 2024 de Baluartes: espacios (L7), cupos por nivel (L46), órdenes (L55), 9 básicas (L107), 29 especiales (L119), roles PNJ (L535) y sucesos `1d100` (`resolveBastionEvent` L646). |
| `js/constants/spellsAndItems.js` | ~7664 | 48 subclases (L1), dotes de origen (L1266), dotes generales (L1281), 349 conjuros oficiales PHB 2024 Nv 0–9 (L1369), objetos Tasha/Xanathar (L5916), equipo preset (L6053). |
| `js/constants/btrsData.js` | ~128 | Tablas BTRS y `BARGAIN_RULES` (L121). |
| `js/modules/characterSheet.js` | ~6665 | Hoja Interactiva (L417), Exportar PJ JSON (L542), Cansancio/Estados (L807), 15 Modales (L1675–L2772, Invocaciones L2748), Armas (L2848), Hoja A4 (L3190), Eventos (L3709). |
| `js/modules/characterWizard.js` | ~3221 | Asistente 7 pasos: poda de subclases por nivel (L125), `loadCharacterForEdit` (L153), `updateStep4StatDisplays` (L365), `render` con preservación de foco Tab (L378), Pasos 1–7 (L580–L1989), Eventos (L2092), `saveStepInputs` (L2674), `finishAndSaveCharacter` (L3124). |
| `js/modules/masterPanel.js` | ~951 | Master Panel: `render` tabla resumen compacta (L66), `renderCharacterCard` (L223, Cansancio/Estados en L385), `attachEventListeners` (L650), `handleSecretPerceptionCheck` (L918). |
| `js/modules/dnd55Manager.js` | ~502 | Campañas & Roster: `render` (L26), Importar/Exportar PJ JSON (L91/L126), Hitos de campaña (L146), Notas siguiente sesión (L218) y `attachEventListeners` (L236). |
| `js/modules/bastionManager.js` | ~1398 | Módulo de Baluartes DMG 2024: espacios (`calculateSpaceMetrics` L53), economía (`calculateTurnEconomy` L96), `render` (L161), modales (L665) y eventos/planos (L959). |
| `js/modules/btrsCalculator.js` | ~981 | Calculadora BTRS: `render` (L163), `renderCalculationResult` (L343), `renderShopResult` (L507), `calculateBtrs` (L744). |
| `js/utils/pdfExport.js` | ~752 | Exportador AcroForm PDF: `applyTextFieldValue` (L179), `generateFilledDndPdfBytes` (L289). |
| `js/utils/storage.js` | ~605 | `sanitizeCharacter` (L118), `sanitizeCampaign` (L285), `sanitizeBastion` (L331), `parseAndValidateBackup` (L441), `exportCharacterToJsonFile` (L521), `parseAndValidateSingleCharacter` (L535). |
| `js/utils/fileRepository.js` | ~1009 | Sincronización Carpeta Local (`connectFolder` L260, `loadAllFromFolder` L907) y Google Drive (`connectGoogleDrive` L388, `saveCharacterDebounced` L647, `saveBastionsDebounced` L815). |
| `js/utils/syncMerge.js` | ~359 | Motor de sincronización por `updatedAt`: `parseEntityTimestampMs` (L15), `stripCampaignToOwnFields` (L28), `analyzeSyncDiff` (L162), `mergeRepositoryStates` (L205). |
| `js/utils/uiFeedback.js` | ~696 | Toasts y modales `<dialog>`: `showConfirmModal` (L85), `showCampaignFormModal` (L322), `showSyncMergeModal` (L412), `showImportCharacterModal` (L579). |
| `css/style.css` | ~1757 | Variables base, `.rpg-navbar` y menú vertical `<=1280px` (L159), `#rpg-floating-tooltip` (L976), `.sheet-identity-grid` y breakpoints Hoja (L1470). |

---

## ⚡ Comandos de Búsqueda Quirúrgica (PowerShell)

```powershell
# Localizar cualquier función y su número de línea:
Select-String -Path 'js/**/*.js' -Pattern 'function calculateArmorClass' | Select-Object Filename, LineNumber, Line

# Ver métodos principales de un módulo:
Select-String -Path 'js/modules/bastionManager.js' -Pattern '^\s{2}[a-zA-Z0-9_]+\s*\(' | Select-Object LineNumber, Line
```

---

## 🚀 Verificación Inmediata con `esbuild` (< 80 ms) y Pruebas Unitarias con Node

```powershell
& "$env:USERPROFILE\source\repos\roleplay-master-utility-hub\package\esbuild.exe" js/main.js --bundle --outfile=nul --format=esm 2>&1 | Select-String "error|Done"
```

> **Notas de Windows PowerShell 5.1 y Node.js:**
> - En PowerShell 5.1 usa `;` (nunca `&&` ni `||`) y comprueba `$LASTEXITCODE`.
> - El repo no tiene `"type": "module"` en `package.json`: para probar módulos ES con Node (`C:\Program Files\dotnet\packs\Microsoft.NET.Runtime.Emscripten.2.0.23.Node.win-x64\6.0.36\tools\bin\node.exe`), empaqueta primero el módulo objetivo a un `.cjs` temporal con `esbuild --bundle --format=cjs --outfile=_tmp_test.cjs`, ejecuta las aserciones con `node.exe` y elimina el archivo temporal en un bloque `finally`.

---

## 🚫 Política Estricta de Versionado, Commit y Push

- **PROHIBIDO hacer `git commit`, `git push` o incrementar la versión de forma automática o autodeterminada.**
- Solo debes subir la versión (`js/constants/version.js` e `index.html`), crear un commit o hacer push **cuando el usuario lo pida explícitamente en su mensaje**.
