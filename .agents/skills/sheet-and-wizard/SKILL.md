---
name: sheet-and-wizard
description: >-
  Guía técnica y mapa de líneas para modificar la Hoja Interactiva (characterSheet.js), el Asistente de Creación (characterWizard.js), el Master Panel (masterPanel.js), Campañas & Roster (dnd55Manager.js), Baluartes (bastionManager.js), Calculadora BTRS (btrsCalculator.js), Exportador PDF (pdfExport.js) y los modales compartidos (uiFeedback.js).
  Activa esta habilidad cuando vayas a implementar cambios de interfaz, modales, tooltips flotantes, responsividad de columnas, controles táctiles compactos para móvil/tablet, visualización de ataques, baluartes o exportación PDF.
---

# Guía de Interfaz y Mapa de Módulos UI

Esta habilidad contiene las convenciones de maquetación, breakpoints responsivos y el mapa exacto de líneas de cada módulo visual para evitar búsquedas a ciegas.

## 📱 Diseño Multi-dispositivo (PC, Tablet y Móvil) y Breakpoints Canónicos

> **Regla de Compacidad para Móvil y Tablet**: La web se utiliza en PCs, tablets y móviles. Cualquier elemento nuevo (botones, inputs, píldoras o barras de herramientas) debe diseñarse compacto (`py-0 px-1`, `btn-sm`, `form-control-sm`, `font-size: 0.68rem - 0.78rem`, `flex-wrap`, `gap-1`) para no ocupar espacio excesivo ni desbordar en móvil/tablet.
> - **Cabecera y menú colapsable vertical (`<= 1280px`, `css/style.css` L159)**: En móvil y tablet el menú `#rpg-responsive-menu` se despliega en **vertical**, incluye selector de tema (`#mobile-theme-switcher`) y cierra automáticamente (`closeResponsiveMenu()` en `js/main.js` L261).
> - **Tooltips Flotantes Globales (`#rpg-floating-tooltip`, `js/main.js` L188, `css/style.css` L976)**: Cualquier píldora `.rpg-condition-pill` con un `<span class="rpg-condition-tooltip">` interno proyecta su contenido en `document.body` con `position: fixed` (sin usar atributo `title` nativo para no duplicar y sin recortarse nunca por `overflow` de tablas o tarjetas).
> - **Ordenación Alfabética de `<select>`**: Los desplegables de opciones/catálogo (clases, especies, trasfondos, campañas, conjuros, etc.) deben ordenarse alfabéticamente en español (`localeCompare(..., 'es')`).

Política de 3 fases responsivas en la Hoja Interactiva (`css/style.css` L1470):
1. **Móvil (`< 768px`)**: 1 columna secuencial; encabezado `.sheet-identity-grid` en cuadrícula `2×4`.
2. **Tablet (`768px a 1280px inclusive`)**: 2 columnas arriba (`33.33%` / `66.67%`) y Habilidades `100%` abajo; `.sheet-identity-grid` en cuadrícula `4×2`.
3. **Escritorio (`> 1280px`, desde 1281px)**: 3 columnas lado a lado (`25%`, `41.67%`, `33.33%`); `.sheet-identity-grid` en 1 sola fila horizontal.

---

## 📜 1. Hoja Interactiva (`js/modules/characterSheet.js` ~6665 líneas)

- **L107 `isProtectedTool(toolName, char)`** y **L167 `render()`**.
- **L417 `renderInteractiveSheet(char, campaignChars)`**:
  - **L542 `#btn-export-char-json`**: Exportación individual del PJ actual en formato JSON.
  - **L557 `#sheet-identity-header`**: Retrato con lightbox, nombre, clase, nivel + botón `▲`, PX, especie, trasfondo, tamaño, alineamiento e inspiración.
  - **L625 `#sheet-top-row`**:
    - **L627 `#sheet-top-col-1`**: Características, salvaciones, sentidos pasivos e `#sheet-box-languages-tools`.
    - **L738 `#sheet-top-col-2`**: CA, Iniciativa, Velocidad, Puntos de Golpe + **Cansancio (0–6) y Estados D&D 2024 sincronizados** (L807), y `#sheet-box-attacks` (L854).
    - **L966 `#sheet-top-col-3`**: 18 Habilidades oficiales.
  - **L1023-L1665**: Pestañas inferiores (`all`, `features`, `inventory`, `spells`, `bio`; `#sheet-box-personality` L1279, `#sheet-box-inventory` L1333, `#sheet-box-magic` L1526, `#sheet-box-appearance` L1608).
  - **L1675-L2772**: Los **15 modales `<dialog>`** de edición (incluyendo `#modal-sheet-edit-feat-choice` L2723 e `#modal-sheet-edit-invocations` L2748 para Invocaciones Sobrenaturales de Brujo, y `#modal-sheet-image-lightbox` L2772).
- **L2795 `getEquippedWeapons`** y **L2848 `calculateWeaponAttack`** (aplica `-2 × Cansancio` al ataque).
- **L3190 `renderPrintableSheet`** (vista A4 HTML) y **L3614 `applyLowerSectionFilter`**.
- **L3709 `attachEventListeners(char)`** y **L5120-L6665**: Helpers de modales, inventario y rasgos (`openEditInvocationsModal` L5120, `openAbilitiesModal` L5206, `openEditFeatChoiceModal` L5372, `saveNewInventoryItem` L6314, `saveOrUpdateTrait` L6614).

---

## 🛡️ 2. Master Panel (`js/modules/masterPanel.js` ~951 líneas)

- **L66 `render()`**:
  - **L158**: Tabla resumen compacta (`Personaje` con iconos compactos `.rpg-cond-icon-only` de estados/cansancio, `Vida (PG)` en vivo, `CA`, `Percepción Pasiva`, `Iniciativa`, `CD Conjuros`, switch `Activo` y botón icono `Hoja`).
- **L223 `renderCharacterCard(char)`**:
  - Botonera unificada de vida (`-PG`, `+PG`, `+Temp`), Dados de Golpe compactos, Tiradas de Muerte de tamaño fijo (`22×22px`), bloque de **Cansancio (0–6) y Estados D&D 2024** (L385) y recursos consumibles sin descripciones largas.
- **L650 `attachEventListeners()`** y **L918 `handleSecretPerceptionCheck()`** (solo PJs activos).

---

## 🗺️ 3. Campañas & Roster (`js/modules/dnd55Manager.js` ~502 líneas)

- **L26 `render()`**: Lista de campañas, roster de héroes de la campaña activa, **Importar PJ JSON** (`#btn-import-character-for-camp` L91) y **Exportar PJ JSON** por tarjeta (`.btn-export-char-json` L126), **🏆 Hitos de la Campaña** (L146: crear/editar/borrar logros con sesión/fecha) y **📝 Notas para la Siguiente Sesión** (L218: autoguardado y vaciado).
- **L236 `attachEventListeners()`**.

---

## 🏰 4. Baluartes DMG 2024 (`js/modules/bastionManager.js` ~1398 líneas)

- **L53 `calculateSpaceMetrics(bastion, campaignChars)`**: Calcula espacios especiales disponibles/usados sumando los niveles de todos los PJs propietarios (baluartes individuales o combinados) + ajuste manual del DM, e instalaciones básicas/cuadros de `1,5 m` ($\text{m}^2$).
- **L96 `calculateTurnEconomy(bastion)`**: Calcula costes de instalaciones, salarios de PNJs, ingresos, balance neto, defensores, lugartenientes y órdenes desbloqueadas.
- **L161 `render()`**: Selector de baluarte, avance de turno, paneles de Espacios, Economía/Tesorería y Órdenes Generales (*Mantener* vs *Por Instalación*), tarjetas de Instalaciones (Especiales/Básicas con estado dañada), Personal/Defensores, Generador de Sucesos `1d100` (automático y manual) y Galería de Planos verificados (*Magic Bytes* + Lightbox).
- **L665 `renderBastionModals`** y **L959 `attachEventListeners`**.

---

## 🧙‍♂️ 5. Asistente (`characterWizard.js`), BTRS (`btrsCalculator.js`), PDF (`pdfExport.js`) y Modales Compartidos (`uiFeedback.js`)

- **`characterWizard.js` (~3221 líneas)**: poda automática de subclases por nivel (L125), `loadCharacterForEdit` (L153), `updateStep4StatDisplays` (L365), `render` con preservación de foco al tabular (L378), `renderMagicInitiatePickerHtml` (L664), Pasos 1–7 (L580–L1989; Paso 5 incluye Invocaciones de Brujo), `attachEventListeners` (L2092), `saveStepInputs` (L2674), `finishAndSaveCharacter` (L3124).
- **`btrsCalculator.js` (~981 líneas)**: `render` (L163), `renderCalculationResult` (L343), `renderShopResult` (L507), `attachEventListeners` (L586), `calculateBtrs` (L744).
- **`pdfExport.js` (~752 líneas)**: `applyTextFieldValue` (L179), `generateFilledDndPdfBytes` (L289).
- **`uiFeedback.js` (~696 líneas)**: Toasts y modales `<dialog>` reutilizables (`showConfirmModal` L85, `showCampaignFormModal` L322, `showSyncMergeModal` L412, `showImportCharacterModal` L579).

---

## 🚫 Regla de Control de Versiones (Commit y Push)
- **NUNCA realices `git commit`, `git push` ni subas la versión de la aplicación de forma autodeterminada.**
- Espera siempre a que el usuario lo pida expresamente.
