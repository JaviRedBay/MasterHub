# Estándares de Arquitectura D&D 5.5 y BTRS

Reglas normativas para mantener la coherencia matemática, visual y de datos en la aplicación.

## 1. Sistema Canónico D&D 5.5 (PHB 2024 / Faerûn)
- **Maestría en Armas (Weapon Mastery)**: Todo ataque con arma debe computar su propiedad de maestría oficial (Empellón, Rasguño, Vex, Tajo, Derribo, etc.).
- **Dotes de Origen**: Se obtienen obligatoriamente por el trasfondo (o humano versátil) a nivel 1. No otorgan mejora de característica (+1/+2).
- **Dotes Generales (Nivel 4+)**: Otorgan un bonificador (+1) a una característica elegida de entre las permitidas por la dote.
- **Concentración del Monje**: Usa siempre la terminología oficial "Concentración" o "Puntos de Concentración" (no "Ki" o "Foco").
- **Herramientas de Clase y Trasfondo**: Las competencias en herramientas otorgadas por clase o trasfondo (`char.classTools`, herramientas fijas) están protegidas con candado `🔒` en la hoja interactiva y no se pueden eliminar manualmente.
- **Invocaciones Sobrenaturales del Brujo (PHB 2024)**: Los Pactos (*Pacto de la Cadena*, *Pacto de la Hoja*, *Pacto del Tomo*) se gestionan como invocaciones elegibles desde nivel 1 en `warlockInvocations`.
- **Iniciado en la Magia**: Permite elegir característica de lanzamiento, 2 trucos y 1 conjuro de nivel 1 sincronizados en `originFeatChoices`.
- **Poda de Subclase por Nivel**: Al reducir el nivel de una clase por debajo de `subclassAvailableAtLevel`, su subclase asociada se elimina automáticamente.

## 2. Sistema Métrico Estricto
- Distancias de movimiento, alcance de armas y conjuros: Siempre en **metros** (formateado con coma decimal: `1,5 m`, `9 m`, `18 m`, `36 m`).
- Pesos de inventario, objetos y capacidad de carga: Siempre en **kilogramos** (`kg`).

## 3. Responsividad, Breakpoints y Compacidad Multi-dispositivo (PC, Tablet y Móvil)
- **Diseño para PC, Tablet y Móvil**: La web se utiliza en sesiones en vivo desde ordenadores, tablets y móviles. Al crear o modificar elementos visuales (botones de acción, controles de experiencia/PG, selectores, etiquetas), utiliza tamaños reducidos y compactos (`py-0 px-1`, `font-size: 0.68rem-0.78rem`, `flex-wrap`, `gap-1`) para evitar que ocupen demasiado espacio o empujen el contenido en pantallas de móvil y tablet.
- **Móvil (< 768px)**: 1 columna secuencial (`col-12`). Barra superior recogida en botón de menú `[ ☰ ]`.
- **Tablet (768px a 1280px inclusive)**:
  - Fila superior de la Hoja Interactiva en **2 columnas**:
    - Columna 1 (Atributos y salvaciones): `33.33%`
    - Columna 2 (Combate y Ataques): `66.67%` (holgura amplia para la tabla de ataques)
    - Columna 3 (Habilidades): `100%` en la fila inferior.
- **Escritorio (> 1280px)**: 3 columnas lado a lado (`25%`, `41.67%`, `33.33%`).
- **Selects en Orden Alfabético**: Todos los `<select>` de catálogo (clases, especies, trasfondos, campañas, conjuros, etc.) deben ordenarse alfabéticamente en español (`localeCompare(..., 'es')`).

## 4. Gestión de Estado y Temas Visuales
- Todo cambio que deba guardarse en disco/localStorage debe ejecutarse a través de `store.saveCharacter(char)` o métodos reactivos de `store.js`.
- Las funciones `sanitizeCharacter`, `sanitizeCampaign` y `sanitizeBastion` preservan `updatedAt` al cargar (`{ touchUpdatedAt: false }`) y solo actualizan la marca de tiempo al guardar cambios del usuario (`{ touchUpdatedAt: true }`). En `syncMerge.js`, los metadatos propios de campaña (`stripCampaignToOwnFields`) se comparan y mezclan por separado de PJs y Baluartes.
- Utiliza siempre las variables temáticas `--rpg-*` para que la interfaz se adapte perfectamente a los 7 temas disponibles.

