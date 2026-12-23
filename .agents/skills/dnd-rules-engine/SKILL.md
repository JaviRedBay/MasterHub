---
name: dnd-rules-engine
description: >-
  Guía y mapa de consulta rápida del motor matemático y reglas de D&D 5.5 (PHB 2024 / DMG 2024 / Faerûn) en js/constants/dnd55Rules.js, spellsAndItems.js, bastionsData.js, btrsData.js, storage.js y syncMerge.js.
  Activa esta habilidad cuando necesites consultar, calcular o modificar reglas de combate, Cansancio, Estados, CA, PG, salvaciones, habilidades, conjuros, Iniciado en la Magia, Invocaciones de Brujo, maestrías de armas, dotes, subclases, Baluartes (Bastions), sanitización, sincronización/mezclado o BTRS sin leer archivos masivos.
---

# Motor de Reglas D&D 5.5 (PHB 2024 / DMG 2024) y Datos Canónicos

Esta habilidad proporciona acceso directo por número de línea a todas las secciones, constantes y funciones matemáticas del sistema para evitar lecturas completas de archivos (~6980 líneas).

## 📍 1. Mapa Completo de `js/constants/dnd55Rules.js` (~6980 líneas)

### A. Cansancio, Estados y Listas Canónicas (L1 - L1315)
- **L10 `getAbilityShortName(key)` / L36 `getAbilityFullName(key)`**: Nombres de características (`FUE`, `Fuerza`, etc.).
- **L50 `DND55_EXHAUSTION_LEVELS`**: Niveles 0 a 6 de Cansancio D&D 2024 (`-2 × nivel` a Pruebas d20 y `-1,5 m × nivel` a Velocidad; Nv 6 = Muerte; Descanso Largo reduce 1 nivel) y helper **L203 `getCharacterExhaustionLevel(char)`**.
- **L60 `DND55_CONDITIONS`**: Los 14 estados canónicos de D&D 2024 (*Agarrado, Apresado, Asustado, Aturdido, Cegado, Derribado, Hechizado, Ensordecido, Envenenado, Incapacitado, Inconsciente, Invisible, Paralizado, Petrificado*) con icono y efectos detallados.
- **L207 `DND55_SKILLS`**: Las 18 habilidades oficiales y su característica asociada.
- **L227 `DND55_SPECIES`**: Especies oficiales y sus `sublineages`.
- **L379 `DND55_BACKGROUNDS`**: Trasfondos oficiales PHB 2024/Faerûn + entrada `"personalizado"` (con `originFeat: ""`).
- **L705 `DND55_CLASSES`**: Las 12 clases oficiales, dado de golpe, salvaciones, competencias y `featuresByLevel`.
- **L1199-L1202**: `DND55_SUBCLASSES`, `DND55_ORIGIN_FEATS`, `DND55_GENERAL_FEATS`, `DND55_FIGHTING_STYLES`.
- **L1204 `DND55_MULTICLASS_RULES`**: Requisitos y competencias obtenidas al multiclasear.

### B. Clases, Niveles, Multiclase y Equipo Inicial (L1321 - L1830)
- **L1321 `getCharacterClasses(char)`**, **L1363 `getClassLevel`**, **L1371 `getCharacterTotalLevel`**, **L1377 `getCharacterFullClassTitle`**.
- **L1410 `getCharacterHitDicePool(char)`** y **L1462 `checkMulticlassPrerequisites(char, targetClassId)`**.
- **L1495 `DND55_CLASS_STARTING_EQUIPMENT`** y **L1676 `getClassStartingEquipment(classId)`**.
- **L1681 `DND55_ARMORS`**, **L1701 `DND55_WEAPONS`**, **L1802 `findCanonicalWeapon(itemOrIdOrName)`**.

### C. Características, Modificadores, XP y Comprobación de Dotes (L1831 - L2265)
- **L1831 `getAbilityModifier(score)`** y **L1834 `formatModifier(mod)`**.
- **L1838 `DND55_XP_THRESHOLDS`**, **L1860 `getMinXpForLevel(level)`**, **L1864 `getNextLevelXp(level)`**.
- **L1869 `getProficiencyBonus(level)`** y **L1880 `getCharacterAsiLevels(classId)`**.
- **L1902 `characterQualifiesForFightingStyle(char)`** y **L1942 `characterHasFeat(char, query)`**.
- **L1994 `calculateFinalAbilityScores(char)`**, **L2088 `calculateAbilityScoresBreakdown(char)`**, **L2223 `getActiveStatModifiers(char)`**.

### D. Combate: CA, Puntos de Golpe, Iniciativa y Velocidad (L2268 - L2765)
- **L2268 `calculateArmorClass(char)`**: CA con armadura, escudos, Defensa sin Armadura (Bárbaro, Monje, Bardo Danza), Armadura de Mago y estilos.
- **L2555 `calculateHitPoints(char)`**: PG máximos (fijo o tiradas por nivel + CON + Dureza + Enano).
- **L2652 `calculateInitiative(char)`**: Mod. DES + Alerta (`+BC`) / Vigilante de Helm + objetos - Cansancio (`-2 × nivel`; en D&D 2024 *Aprendiz de Mucho* no aplica).
- **L2700 `calculateSpeed(char)`**: Velocidad en metros (especie + Monje/Bárbaro/Explorador + dotes - `1,5 m × Cansancio`; `0 m` en Nv 6).

### E. Salvaciones, Habilidades y Sentidos Pasivos (L2766 - L3170)
- **L2766 `calculateSavingThrows(char)`**: Salvaciones de clase inicial + Resiliente + objetos - Cansancio (`-2 × nivel`).
- **L2846 `getMaxAllowedExpertiseCount(char)`** y **L2867 `getMaxAllowedSkillsCount(char)`**.
- **L2907 `calculateSkills(char)`**: Cálculo de las 18 habilidades (incluye penalizador automático de Cansancio `-2 × nivel`).
- **L3054-L3110**: Percepción Pasiva (`calculatePassivePerception` L3054 / `Details`), Investigación Pasiva (`L3074`) y Perspicacia Pasiva (`L3094`).
- **L3111 `getCharacterVisionSense(char)`**.

### F. Iniciado en la Magia, Conjuros, Invocaciones de Brujo, Dotes y Rasgos (L3171 - L6980)
- **Iniciado en la Magia (Magic Initiate)**: **L3171 `getMagicInitiateClassFromFeat`**, **L3190 `getMagicInitiateSpellOptions`**, **L3362 `syncCharacterMagicInitiateSpells`**.
- **L3447 `getInnateSpellsForCharacter(character)`**.
- **L3654 `calculateSpellcasting(char)`**: CD de salvación (no alterada por cansancio) y ataque de conjuro (`-2 × Cansancio`).
- **L3760 `getCharacterSpellSlots(character, spellSlotsState)`**.
- **L3892 `calculateMonkSaveDc(char)`** y **L3927 `calculateCarryingCapacity(char)`** (en kg).
- **L3969 `getFeatById`**, **L4030 `getFeatName`**, **L4096 `getResolvedFeatsForCharacter`**.
- **L4471 `getBackgroundToolGroups`**.
- **Invocaciones Sobrenaturales de Brujo (PHB 2024 — 28 invocaciones, incluidos los Pactos de la Cadena/Hoja/Tomo desde Nv 1)**: **L4498 `DND55_WARLOCK_INVOCATIONS`**, **L4705 `getWarlockMaxInvocations`**, **L4724 `getCharacterWarlockInvocations`**, **L4771 `syncCharacterWarlockInvocationSpells`**.
- **L4899 `getClassFeatureChoices`**, **L4916 `sanitizeCharacterFeatureChoices`**, **L4939 `getScaledFeatureInfo`**, **L5181 `getResolvedCharacterFeatures`**.
- **L5375 `getCharacterProficiencies`**, **L5491 `getSpellAttackInfo`**.
- **L6241 `getConsumableTraitsForCharacter(character)`**.
- **L6821-L6875**: Resolutores de nombres (`getSpeciesName` L6821, `getSublineageName`, `getBackgroundName`, `getClassName`, `getSubclassName`, `getArmorName`, `getWeaponName` L6869).

---

## 📍 2. Mapa de `js/constants/bastionsData.js` (~701 líneas) - Baluartes DMG 2024
- **L7 `BASTION_SPACE_SIZES`**: *Estrecha* (4 cuadros), *Espaciosa* (16 cuadros) y *Vasta* (36 cuadros).
- **L46 `getSpecialFacilitySlotsForLevel(level)`**: Cupo oficial de instalaciones especiales por nivel (Nv 5–8: 2, 9–12: 4, 13–16: 5, 17–20: 6).
- **L55 `BASTION_ORDERS`**: Orden general *Mantener* + 6 órdenes de instalación (*Fabricar, Potenciar, Cosechar, Reclutar, Investigar, Comerciar*).
- **L107 `BASTION_BASIC_FACILITIES`** (9 básicas) y **L119 `BASTION_SPECIAL_FACILITIES`** (29 especiales oficiales de Nv 5, 9, 13 y 17).
- **L535 `BASTION_STAFF_ROLES`**: Roles de asalariados, defensores, lugartenientes, senescales y PNJs.
- **L544 `BASTION_EVENTS_TABLE`** y **L646 `resolveBastionEvent(manualRoll, options)`**: Tabla `1d100` oficial de sucesos con subtablas y tiradas de defensa (`6d6` / `6d8` con Armería, `-1d` por Lugarteniente).

---

## 📍 3. Mapa de `js/constants/spellsAndItems.js` (~7664 líneas), `btrsData.js` (~128 líneas), `storage.js` (~605 líneas) y `syncMerge.js` (~359 líneas)
- **`spellsAndItems.js`**: `DND55_ALL_48_SUBCLASSES` (L1), `DND55_ALL_ORIGIN_FEATS` (L1266), `DND55_ALL_GENERAL_FEATS` (L1281), `DND55_CANONICAL_SPELLS` (L1369 — **349 conjuros oficiales PHB 2024 Nv 0–9**), `DND55_TCE_XGE_ITEMS` (L5916), `DND55_PRESET_ITEMS` (L6053), `DND55_SCROLL_LEVEL_STATS` (L7468), `DND55_ARTIFACT_PROPERTIES` (L7481), `DND55_SAMPLE_SPECIAL_ABILITIES` (L7523).
- **`btrsData.js`**: Tablas BTRS y `BARGAIN_RULES` (L121).
- **`storage.js`**: `sanitizeCharacter` (L118: `{ touchUpdatedAt = false }`, preserva `updatedAt`, incluye `exhaustion`, `conditions`, `isActiveInMasterPanel`, `warlockInvocations`, `originFeatChoices`), `sanitizeCampaign` (L285: `{ touchUpdatedAt }`, `milestones`, `nextSessionNotes`), `sanitizeBastion` (L331: `{ touchUpdatedAt }`), `exportStateToJsonFile` (L423), `parseAndValidateBackup` (L441), `buildSingleCharacterFilename` (L491), `exportCharacterToJsonFile` (L521), `parseAndValidateSingleCharacter` (L535).
- **`syncMerge.js`**: `parseEntityTimestampMs` (L15), `stripCampaignToOwnFields` (L28: separa metadatos propios de campaña de PJs/Baluartes), `analyzeSyncDiff` (L162), `mergeRepositoryStates` (L205: modos `merge_newest`, `web_to_repo`, `repo_to_web`).

---

## 🚫 Regla de Control de Versiones (Commit y Push)
- **NUNCA realices `git commit`, `git push` ni subas el número de versión (`js/constants/version.js` / `index.html`) de forma autodeterminada.**
- Limítate a aplicar y validar los cambios con `esbuild`, y espera siempre a que el usuario indique explícitamente cuándo subir versión, hacer commit o hacer push.
