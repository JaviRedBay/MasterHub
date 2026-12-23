# Guidelines y Arquitectura para Agentes e IA - Roleplay Master Hub

Este documento es la **fuente de verdad y mapa de acceso rápido** para cualquier agente de IA que trabaje en este repositorio. Su objetivo es **maximizar la velocidad de respuesta, evitar la lectura innecesaria de archivos completos y garantizar la consistencia técnica de D&D 5.5 y BTRS**.

---

## 🚫 Regla Crítica: Control de Versiones (Commit y Push)

- **NUNCA realices `git commit`, `git push` ni subas el número de versión (`js/constants/version.js` / `index.html`) de forma autodeterminada.**
- Aplica los cambios solicitados, verifica que compilen con `esbuild` y **espera siempre a que el usuario pida explícitamente** subir la versión o hacer commit y push.

---

## ⚡ Regla de Oro: Acceso Directo por Líneas (¡NO leas archivos completos!)

Varios archivos de este proyecto superan las 2700-6200 líneas. **NUNCA utilices `read_file` sin especificar `StartLine` y `EndLine`** en estos archivos. Utiliza este índice actualizado (y las skills en `.agents/skills/`) para saltar directamente a la línea exacta:

### 1. `js/constants/dnd55Rules.js` (~6980 líneas)
Motor matemático y reglas oficiales canónicas D&D 5.5 (PHB 2024).

| Sección / Función | Línea aprox. | Descripción |
| :--- | :--- | :--- |
| **Cansancio & Estados 2024** | L50 - L206 | `DND55_EXHAUSTION_LEVELS` (L50), `DND55_CONDITIONS` (L60), `getCharacterExhaustionLevel` (L203) |
| **Listas Canónicas** | L207 - L1315 | `DND55_SKILLS` (L207), `DND55_SPECIES` (L227), `DND55_BACKGROUNDS` (L379), `DND55_CLASSES` (L705), `DND55_MULTICLASS_RULES` (L1204) |
| **Clases & Multiclase** | L1321 - L1494 | `getCharacterClasses` (L1321), `getClassLevel` (L1363), `getCharacterTotalLevel` (L1371), `getCharacterHitDicePool` (L1410), `checkMulticlassPrerequisites` (L1462) |
| **Equipo Inicial de Clase** | L1495 - L1680 | `DND55_CLASS_STARTING_EQUIPMENT` (L1495), `getClassStartingEquipment` (L1676) |
| **Armas & Armaduras** | L1681 - L1830 | `DND55_ARMORS` (L1681), `DND55_WEAPONS` (L1701), `findCanonicalWeapon` (L1802) |
| **Modificadores, XP & Dotes** | L1831 - L1993 | `getAbilityModifier` (L1831), `getProficiencyBonus` (L1869), `getCharacterAsiLevels` (L1880), `characterQualifiesForFightingStyle` (L1902), `characterHasFeat` (L1942) |
| **Cálculo de Puntuaciones** | L1994 - L2267 | `calculateFinalAbilityScores` (L1994), `calculateAbilityScoresBreakdown` (L2088), `getActiveStatModifiers` (L2223) |
| **Clase de Armadura (CA)** | L2268 - L2554 | `calculateArmorClass` (L2268: armaduras, escudos, defensa sin armadura Bárbaro/Monje/Bardo Danza) |
| **Puntos de Golpe (PG)** | L2555 - L2651 | `calculateHitPoints` (L2555: fórmula fija o dados, bonos de dote y constitución) |
| **Iniciativa & Velocidad** | L2652 - L2765 | `calculateInitiative` (L2652), `calculateSpeed` (L2700) (aplican penalizadores de Cansancio 2024) |
| **Salvaciones & Habilidades** | L2766 - L3053 | `calculateSavingThrows` (L2766), `getMaxAllowedExpertiseCount` (L2846), `getMaxAllowedSkillsCount` (L2867), `calculateSkills` (L2907) |
| **Sentidos Pasivos & Visión** | L3054 - L3170 | `calculatePassivePerception/Details` (L3054), `calculatePassiveInvestigation/Details` (L3074), `calculatePassiveInsight/Details` (L3094), `getCharacterVisionSense` (L3111) |
| **Iniciado en la Magia** | L3171 - L3446 | `getMagicInitiateClassFromFeat` (L3171), `getMagicInitiateSpellOptions` (L3190), `syncCharacterMagicInitiateSpells` (L3362) |
| **Conjuros Innatos** | L3447 - L3653 | `getInnateSpellsForCharacter` (L3447: especie, trasfondo y linajes) |
| **Lanzamiento de Conjuros** | L3654 - L3891 | `calculateSpellcasting` (L3654), `getCharacterSpellSlots` (L3760) |
| **CD Monje & Carga** | L3892 - L3968 | `calculateMonkSaveDc` (L3892), `calculateCarryingCapacity` (L3927, capacidad en kg) |
| **Dotes & Resoluciones** | L3969 - L4497 | `getFeatById` (L3969), `getFeatName` (L4030), `getResolvedFeatsForCharacter` (L4096), `getBackgroundToolGroups` (L4471) |
| **Invocaciones de Brujo** | L4498 - L4898 | `DND55_WARLOCK_INVOCATIONS` (L4498: 28 PHB 2024 incl. Pactos Nv 1), `getWarlockMaxInvocations` (L4705), `getCharacterWarlockInvocations` (L4724), `syncCharacterWarlockInvocationSpells` (L4771) |
| **Rasgos Escalados & DC** | L4899 - L5374 | `getClassFeatureChoices` (L4899), `sanitizeCharacterFeatureChoices` (L4916), `getScaledFeatureInfo` (L4939), `getResolvedCharacterFeatures` (L5181) |
| **Competencias Consolidadas**| L5375 - L5490 | `getCharacterProficiencies` (L5375: armas, armaduras, escudos y herramientas) |
| **Ataques de Conjuros** | L5491 - L6240 | `getSpellAttackInfo` (L5491: ataque o salvación, daño, escala de ranura upcast) |
| **Consumibles & Descansos** | L6241 - L6820 | `getConsumableTraitsForCharacter` (L6241: rasgos con usos activos para Master Panel) |
| **Resolutores de Nombres** | L6821 - L6875 | `getSpeciesName` (L6821), `getSublineageName`, `getBackgroundName`, `getClassName`, `getSubclassName`, `getArmorName`, `getWeaponName` (L6869) |

---

### 2. `js/constants/spellsAndItems.js` (~7664 líneas)
Base de datos canónica de contenido expandido y catálogo de objetos/conjuros.

| Constante | Línea | Contenido |
| :--- | :--- | :--- |
| `DND55_ALL_48_SUBCLASSES` | L1 | Todas las 48 subclases oficiales (PHB 2024 y clásicas Faerûn) |
| `DND55_ALL_ORIGIN_FEATS` | L1266 | Dotes de origen |
| `DND55_ALL_GENERAL_FEATS` | L1281 | Dotes generales (nivel 4+) |
| `DND55_CANONICAL_SPELLS` | L1369 | Catálogo de 349 conjuros oficiales PHB 2024 (Nv 0–9) con escuela, nivel, daño y efectos |
| `DND55_TCE_XGE_ITEMS` | L5916 | Objetos mágicos y especiales de Tasha (TCoE) y Xanathar (XGtE) |
| `DND55_PRESET_ITEMS` | L6053 | Catálogo de equipo, paquetes iniciales, armas, armaduras, herramientas y consumibles |
| `DND55_SCROLL_LEVEL_STATS`| L7468 | Estadísticas de pergaminos mágicos por nivel |
| `DND55_ARTIFACT_PROPERTIES`| L7481 | Propiedades benéficas y perjudiciales de artefactos |
| `DND55_SAMPLE_SPECIAL_ABILITIES`| L7523 | Dones, bendiciones y rasgos sobrenaturales de ejemplo |

---

### 3. `js/modules/characterSheet.js` (~6665 líneas)
Hoja Interactiva de personaje, modales de edición y vista oficial imprimible A4.

| Método / Sección | Línea aprox. | Descripción |
| :--- | :--- | :--- |
| `isProtectedTool` | L107 | Comprueba si una herramienta proviene de clase o trasfondo para impedir borrarla |
| `renderInteractiveSheet` | L417 | Maquetación de la Hoja Interactiva principal (Exportar PJ JSON L542, Cabecera L557, Combate, Atributos) |
| **Breakpoints Top Row** | L625 - L1022 | `#sheet-top-col-1` (L627), `#sheet-top-col-2` (L738, Cansancio L807, ataques L854), `#sheet-top-col-3` (L966) |
| **Secciones Inferiores** | L1023 - L1665 | `#sheet-lower-row` (L1023), Rasgos clase (L1027), Dotes (L1170), Especie (L1256), Personalidad (L1279), Inventario (L1333), Conjuros (L1526), Apariencia (L1608) |
| **15 Modales `<dialog>`** | L1675 - L2772 | Objeto (L1675), Rasgo (L2036), Monedas (L2121), Idioma (L2159), Herramienta (L2186), Conjuro (L2213), PG Niveles (L2328), Apariencia (L2438), Personalidad (L2488), Habilidades (L2530), Identidad (L2580), Características (L2657), Elección Dote (L2723), Invocaciones Brujo (L2748), Lightbox (L2772) |
| `getEquippedWeapons` | L2795 | Obtención de armas equipadas en inventario |
| `calculateWeaponAttack` | L2848 | Cálculo dinámico de ataque, modificador (FUE/DES/CAR), daño, propiedades y maestría |
| `renderPrintableSheet` | L3190 | Generador de Hoja Oficial Imprimible/exportable A4 en HTML |
| `applyLowerSectionFilter`| L3614 | Filtros de pestañas inferiores (`all`, `features`, `inventory`, `spells`, `bio`) |
| `attachEventListeners` | L3709 | Eventos de combate, descanso, modales, exportación JSON, inventario y equipamiento |
| **Helpers Modales/Equipo**| L5120 - L6665 | `openEditInvocationsModal` (L5120), `openAbilitiesModal` (L5206), `openEditFeatChoiceModal` (L5372), `toggleEquipArmor/Shield/Weapon` (L5895-L5942), `saveNewInventoryItem` (L6314), `saveOrUpdateTrait` (L6614) |

---

### 4. `js/modules/characterWizard.js` (~3221 líneas)
Asistente guiado de creación y edición (7 Pasos).

| Paso / Método | Línea aprox. | Descripción |
| :--- | :--- | :--- |
| `loadCharacterForEdit` | L153 | Carga un personaje existente en `targetStep` (poda subclases por nivel en L125) |
| `updateStep4StatDisplays` / `render` | L365 / L378 | Actualizaciones in-place en Paso 4 y preservación de foco Tab |
| `renderStep1` | L580 | Paso 1: Campaña, nombre del PJ, jugador, alineamiento y retrato |
| `renderStep2` | L741 | Paso 2: Especie, linaje, truco elfo, dote y habilidad de humano |
| `renderStep3` | L847 | Paso 3: Trasfondo (oficiales o personalizado), dote de origen (Iniciado en la Magia L664), bonificadores (+2/+1 o +1/+1/+1) |
| `renderStep4` | L1074 | Paso 4: Puntuaciones de características (Estándar, Compra 27 pts, 4d6, Manual) |
| `renderStep5` | L1223 | Paso 5: Clase, nivel, multiclase, Invocaciones de Brujo, herramientas de clase, equipo inicial |
| `renderStep6` | L1795 | Paso 6: Subclases por clase, dotes de nivel y mejoras de características (ASI) |
| `renderStep7` | L1989 | Paso 7: Resumen final y validaciones |
| `attachEventListeners` | L2092 | Eventos interactivos de todos los pasos |
| `saveStepInputs` | L2674 | Sincroniza inputs del DOM con `wizardState` |
| `finishAndSaveCharacter` | L3124 | Guarda el personaje en el Store y redirige a la Hoja Interactiva |

---

### 5. Otros Módulos Frecuentes
- **`js/modules/bastionManager.js` (~1398 líneas)** y **`js/constants/bastionsData.js` (~701 líneas)**: Gestor integral de Baluartes DMG 2024 (`calculateSpaceMetrics` L53, `calculateTurnEconomy` L96, `render` L161, `renderBastionModals` L665, `attachEventListeners` L959).
- **`js/modules/dnd55Manager.js` (~502 líneas)**: Campañas & Roster (`render` L26, Importar/Exportar PJ JSON L91/L126, Hitos L146, Notas de siguiente sesión L218, `attachEventListeners` L236).
- **`js/modules/masterPanel.js` (~951 líneas)**: `render` (L66, iconos compactos en L158), `renderCharacterCard` (L223, Cansancio 0–6 y Estados D&D 2024 en L385), `attachEventListeners` (L650), `handleSecretPerceptionCheck` (L918).
- **`js/modules/btrsCalculator.js` (~981 líneas)**: `render` (L163), `renderCalculationResult` (L343), `renderShopResult` (L507), `attachEventListeners` (L586), `calculateBtrs` (L744), `generateShopInventory` (L880).
- **`js/utils/pdfExport.js` (~752 líneas)**: `applyTextFieldValue` (L179, parchea `/DA` en campo y widgets), `generateFilledDndPdfBytes` (L289).
- **`js/utils/storage.js` (~605 líneas)**: `sanitizeCharacter` (L118), `sanitizeCampaign` (L285), `sanitizeBastion` (L331), `exportStateToJsonFile` (L423), `parseAndValidateBackup` (L441), `buildSingleCharacterFilename` (L491), `exportCharacterToJsonFile` (L521), `parseAndValidateSingleCharacter` (L535).
- **`js/utils/fileRepository.js` (~1009 líneas)**: Sincronización Carpeta Local (`connectFolder` L260, `loadAllFromFolder` L907) y Google Drive (`connectGoogleDrive` L388, `saveCharacterDebounced` L647, `saveBastionsDebounced` L815).
- **`js/utils/syncMerge.js` (~359 líneas)**: Motor de sincronización por `updatedAt` (`parseEntityTimestampMs` L15, `stripCampaignToOwnFields` L28, `analyzeSyncDiff` L162, `mergeRepositoryStates` L205).
- **`js/utils/uiFeedback.js` (~696 líneas)**: Toasts y modales `<dialog>` (`showConfirmModal` L85, `showCampaignFormModal` L322, `showSyncMergeModal` L412, `showImportCharacterModal` L579).
- **`js/state.js` (~1107 líneas)**: `init` (L77), `saveCampaign` (L131), `saveCharacter` (L205), `saveBastion` (L262), `updateCharacterExhaustion` (L289), `toggleCharacterCondition` (L297), `applyLongRest` (L634), `importState` (L745), `applyMergedStateToWeb` (L780), `initRepository` (L912), `syncWithFileRepository` (L1021).
- **`js/main.js` (~668 líneas)**: `init` (L34), `switchTab` (L99), `setupFloatingTooltips` (L188), `closeResponsiveMenu` (L261), `syncWithFileRepository` (L451), `updateRepoUI` (L524).

---

## 🛠️ Herramientas de Verificación Rápida

### 1. Comprobación de Compilación y Sintaxis (Instantáneo)
Ejecuta el binario local de `esbuild` para validar el empaquetado y sintaxis en < 50ms:
```powershell
& "$env:USERPROFILE\source\repos\roleplay-master-utility-hub\package\esbuild.exe" js/main.js --bundle --outfile=nul --format=esm
```

### 2. Ejecución de Scripts de Prueba con Node.js
Usa el binario de Node disponible en el sistema para ejecutar pruebas unitarias o de integración:
```powershell
& "C:\Program Files\dotnet\packs\Microsoft.NET.Runtime.Emscripten.2.0.23.Node.win-x64\6.0.36\tools\bin\node.exe" -e "..."
```

---

## 📐 Convenciones Arquitectónicas Fundamentales

1. **Persistencia y Reactividad (`js/state.js`)**:
   - Todo cambio a un personaje DEBE persistirse mediante `store.saveCharacter(character)`.
   - El store emite eventos Pub/Sub (`character:saved`, `character:updated`, `campaign:selected`, `wizard:edit-character`).
   - Los módulos se suscriben en sus métodos `initListeners()` para auto-actualizarse.

2. **Estilo Visual y Variables CSS (`css/style.css` y `css/themes/`)**:
   - NUNCA uses colores fijos `#fff`, `#000` o clases estáticas de Bootstrap como `btn-dark` sin variables RPG en componentes del juego.
   - Usa siempre las variables semánticas:
     - Fondos: `var(--rpg-navbar-bg)`, `var(--rpg-dark-surface)`, `var(--rpg-dark-card)`
     - Texto: `var(--rpg-text)`, `var(--rpg-text-soft)`, `var(--rpg-navbar-fg)`
     - Acentos: `var(--rpg-gold)`, `var(--rpg-gold-light)`, `var(--rpg-crimson)`
     - Bordes: `var(--rpg-line)`, `var(--rpg-line-mid)`

3. **Sistema Métrico y Reglas D&D 5.5**:
   - Distancias en **metros** ($1,5\text{ m} = 5\text{ pies}$, $9\text{ m} = 30\text{ pies}$).
   - Pesos en **kilogramos** ($1\text{ lb} \approx 0,45\text{ kg}$).
   - Las herramientas fijas o elegidas por clase/trasfondo están protegidas de borrado accidental en la hoja.

4. **Diseño Multi-dispositivo (PC, Tablet y Móvil) y Compacidad de UI**:
   - La aplicación web está diseñada para utilizarse activamente tanto en **PCs como en tablets y teléfonos móviles**.
   - **Regla obligatoria al generar nuevos elementos de interfaz**: Cualquier botón, control, input, badge o bloque nuevo debe ser **compacto y contenido** (`py-0 px-1`, `btn-sm`, `form-control-sm`, `flex-wrap`, fuentes y márgenes ajustados) para **no ocupar demasiado espacio vertical ni horizontal en la vista móvil o tablet**. Evita botoneras grandes, paddings excesivos o anchos fijos que desborden en pantallas pequeñas.
   - Breakpoints de la Hoja Interactiva:
     - **Móvil (< 768px)**: 1 columna.
     - **Tablet (768px a 1280px inclusive)**: 2 columnas (Combate/Ataques ocupa el 66.7%).
     - **Escritorio (> 1280px)**: 3 columnas lado a lado.
