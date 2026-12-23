/**
 * Motor puro de análisis y mezclado de sincronización entre el estado Web y un Repositorio (Local / Google Drive).
 * Compara cada entidad (Campañas, Personajes y Baluartes) de forma independiente por su `id` y `updatedAt`.
 * Al sobrescribir o mezclar una campaña, solo se tocan sus metadatos propios (nombre, DM, descripción,
 * hitos, notas de siguiente sesión y fechas); nunca se sobrescriben ni pierden sus PJs o Baluartes internos.
 */

import { sanitizeCharacter, sanitizeCampaign, sanitizeBastion } from './storage.js';

/**
 * Obtiene la marca de tiempo en milisegundos de una entidad (`updatedAt`, fallback `createdAt`).
 * @param {Object} entity
 * @returns {number}
 */
export function parseEntityTimestampMs(entity) {
  if (!entity || typeof entity !== 'object') return 0;
  const raw = entity.updatedAt || entity.createdAt;
  if (!raw) return 0;
  const ms = Date.parse(raw);
  return Number.isNaN(ms) ? 0 : ms;
}

/**
 * Extrae únicamente los metadatos propios de una campaña (excluyendo cualquier colección interna ajena).
 * @param {Object} camp
 * @returns {Object}
 */
export function stripCampaignToOwnFields(camp) {
  const s = sanitizeCampaign(camp, { touchUpdatedAt: false });
  return {
    id: s.id,
    name: s.name,
    description: s.description,
    gameMaster: s.gameMaster,
    milestones: s.milestones,
    nextSessionNotes: s.nextSessionNotes,
    createdAt: s.createdAt,
    updatedAt: s.updatedAt
  };
}

/**
 * Deduplica y ordena del más reciente al más antiguo el historial BTRS.
 * @param {Array} list
 * @returns {Array}
 */
export function normalizeBtrsHistory(list) {
  if (!Array.isArray(list)) return [];
  const seen = new Map();
  list.forEach((item) => {
    if (!item || typeof item !== 'object') return;
    const key = item.id
      ? `id:${item.id}`
      : `k:${item.timestamp || item.date || ''}|${item.itemName || item.name || ''}|${item.finalPrice ?? item.price ?? ''}`;
    if (!seen.has(key)) {
      seen.set(key, item);
    }
  });
  return Array.from(seen.values()).sort((a, b) => {
    const ta = Date.parse(a.timestamp || a.date || '') || 0;
    const tb = Date.parse(b.timestamp || b.date || '') || 0;
    return tb - ta;
  });
}

function stableEntityKey(obj) {
  if (!obj || typeof obj !== 'object') return JSON.stringify(obj);
  const sortKeys = (val) => {
    if (Array.isArray(val)) return val.map(sortKeys);
    if (val && typeof val === 'object') {
      const out = {};
      Object.keys(val).sort().forEach((k) => {
        if (val[k] !== undefined) out[k] = sortKeys(val[k]);
      });
      return out;
    }
    return val;
  };
  return JSON.stringify(sortKeys(obj));
}

function normalizeCollection(list, sanitizeFn) {
  if (!Array.isArray(list)) return [];
  const map = new Map();
  list.forEach((item) => {
    if (!item || typeof item !== 'object' || !item.id) return;
    const clean = sanitizeFn(item);
    map.set(clean.id, clean);
  });
  return Array.from(map.values());
}

/**
 * Compara una colección de entidades entre Web y Repositorio por `id` y `updatedAt`.
 * @param {Array} webList
 * @param {Array} repoList
 * @param {Function|null} stripFn
 */
export function compareCollection(webList = [], repoList = [], stripFn = null) {
  const prep = (item) => (stripFn ? stripFn(item) : item);
  const webMap = new Map();
  const repoMap = new Map();

  (Array.isArray(webList) ? webList : []).forEach((w) => {
    if (w && w.id) webMap.set(w.id, prep(w));
  });
  (Array.isArray(repoList) ? repoList : []).forEach((r) => {
    if (r && r.id) repoMap.set(r.id, prep(r));
  });

  const allIds = new Set([...webMap.keys(), ...repoMap.keys()]);
  let onlyInWeb = 0;
  let onlyInRepo = 0;
  let newerInWeb = 0;
  let newerInRepo = 0;
  let same = 0;
  let conflictTie = 0;

  allIds.forEach((id) => {
    const w = webMap.get(id);
    const r = repoMap.get(id);
    if (w && !r) {
      onlyInWeb++;
      return;
    }
    if (!w && r) {
      onlyInRepo++;
      return;
    }
    const wMs = parseEntityTimestampMs(w);
    const rMs = parseEntityTimestampMs(r);
    if (wMs > rMs) {
      newerInWeb++;
    } else if (rMs > wMs) {
      newerInRepo++;
    } else if (stableEntityKey(w) === stableEntityKey(r)) {
      same++;
    } else {
      conflictTie++;
    }
  });

  const hasDifferences = onlyInWeb > 0 || onlyInRepo > 0 || newerInWeb > 0 || newerInRepo > 0 || conflictTie > 0;
  return {
    webCount: webMap.size,
    repoCount: repoMap.size,
    onlyInWeb,
    onlyInRepo,
    newerInWeb,
    newerInRepo,
    same,
    conflictTie,
    hasDifferences
  };
}

/**
 * Analiza las diferencias completas entre el estado Web y el estado del Repositorio.
 * @param {Object} webState
 * @param {Object} repoState
 */
export function analyzeSyncDiff(webState = {}, repoState = {}) {
  const webCampaigns = normalizeCollection(webState.campaigns, stripCampaignToOwnFields);
  const repoCampaigns = normalizeCollection(repoState.campaigns, stripCampaignToOwnFields);
  const webChars = normalizeCollection(webState.characters, (c) => sanitizeCharacter(c, { touchUpdatedAt: false }));
  const repoChars = normalizeCollection(repoState.characters, (c) => sanitizeCharacter(c, { touchUpdatedAt: false }));
  const webBastions = normalizeCollection(webState.bastions, (b) => sanitizeBastion(b, { touchUpdatedAt: false }));
  const repoBastions = normalizeCollection(repoState.bastions, (b) => sanitizeBastion(b, { touchUpdatedAt: false }));

  const campaigns = compareCollection(webCampaigns, repoCampaigns);
  const characters = compareCollection(webChars, repoChars);
  const bastions = compareCollection(webBastions, repoBastions);

  const webBtrs = normalizeBtrsHistory(webState.btrsHistory);
  const repoBtrs = normalizeBtrsHistory(repoState.btrsHistory);
  const btrsChanged = stableEntityKey(webBtrs) !== stableEntityKey(repoBtrs);

  const isRepoEmpty = repoCampaigns.length === 0 && repoChars.length === 0 && repoBastions.length === 0;
  const isWebEmpty = webCampaigns.length === 0 && webChars.length === 0 && webBastions.length === 0;
  const hasDifferences = campaigns.hasDifferences || characters.hasDifferences || bastions.hasDifferences || btrsChanged;

  return {
    campaigns,
    characters,
    bastions,
    btrsChanged,
    webBtrsCount: webBtrs.length,
    repoBtrsCount: repoBtrs.length,
    hasDifferences,
    isRepoEmpty,
    isWebEmpty
  };
}

/**
 * Ejecuta una de las 3 estrategias de sincronización/mezclado:
 * - 'web_to_repo': Vuelca los datos de la Web sobrescribiendo el Repositorio.
 * - 'repo_to_web': Vuelca los datos del Repositorio sobrescribiendo la Web.
 * - 'merge_newest': Mantiene la versión más nueva de cada PJ, Baluarte y metadatos de Campaña por separado.
 *
 * @param {Object} webState
 * @param {Object} repoState
 * @param {'web_to_repo'|'repo_to_web'|'merge_newest'} mode
 */
export function mergeRepositoryStates(webState = {}, repoState = {}, mode = 'merge_newest') {
  const webCampaigns = normalizeCollection(webState.campaigns, stripCampaignToOwnFields);
  const repoCampaigns = normalizeCollection(repoState.campaigns, stripCampaignToOwnFields);
  const webChars = normalizeCollection(webState.characters, (c) => sanitizeCharacter(c, { touchUpdatedAt: false }));
  const repoChars = normalizeCollection(repoState.characters, (c) => sanitizeCharacter(c, { touchUpdatedAt: false }));
  const webBastions = normalizeCollection(webState.bastions, (b) => sanitizeBastion(b, { touchUpdatedAt: false }));
  const repoBastions = normalizeCollection(repoState.bastions, (b) => sanitizeBastion(b, { touchUpdatedAt: false }));
  const webBtrs = normalizeBtrsHistory(webState.btrsHistory);
  const repoBtrs = normalizeBtrsHistory(repoState.btrsHistory);

  if (mode === 'web_to_repo') {
    const mergedState = {
      campaigns: webCampaigns,
      characters: webChars,
      bastions: webBastions,
      btrsHistory: webBtrs
    };
    return {
      mode: 'web_to_repo',
      mergedState,
      applyToWeb: false,
      writeToRepo: true,
      pruneRemovedCharacters: true,
      writePlan: {
        writeCampaigns: true,
        writeBastions: true,
        writeBtrs: true,
        charsToWrite: webChars
      },
      stats: {
        campaignsFromWeb: webCampaigns.length,
        campaignsFromRepo: 0,
        charsFromWeb: webChars.length,
        charsFromRepo: 0,
        bastionsFromWeb: webBastions.length,
        bastionsFromRepo: 0
      }
    };
  }

  if (mode === 'repo_to_web') {
    const mergedState = {
      campaigns: repoCampaigns,
      characters: repoChars,
      bastions: repoBastions,
      btrsHistory: repoBtrs
    };
    return {
      mode: 'repo_to_web',
      mergedState,
      applyToWeb: true,
      writeToRepo: false,
      pruneRemovedCharacters: false,
      writePlan: null,
      stats: {
        campaignsFromWeb: 0,
        campaignsFromRepo: repoCampaigns.length,
        charsFromWeb: 0,
        charsFromRepo: repoChars.length,
        bastionsFromWeb: 0,
        bastionsFromRepo: repoBastions.length
      }
    };
  }

  // Modo 'merge_newest': cada colección se resuelve de forma estrictamente independiente por `id` y `updatedAt`
  const mergeListNewest = (wList, rList) => {
    const wMap = new Map(wList.map((x) => [x.id, x]));
    const rMap = new Map(rList.map((x) => [x.id, x]));
    const allIds = new Set([...wMap.keys(), ...rMap.keys()]);

    const merged = [];
    const fromWeb = [];
    const fromRepo = [];

    allIds.forEach((id) => {
      const w = wMap.get(id);
      const r = rMap.get(id);
      if (w && !r) {
        merged.push(w);
        fromWeb.push(w);
        return;
      }
      if (!w && r) {
        merged.push(r);
        fromRepo.push(r);
        return;
      }
      const wMs = parseEntityTimestampMs(w);
      const rMs = parseEntityTimestampMs(r);
      if (wMs > rMs) {
        merged.push(w);
        fromWeb.push(w);
      } else if (rMs > wMs) {
        merged.push(r);
        fromRepo.push(r);
      } else if (stableEntityKey(w) === stableEntityKey(r)) {
        merged.push(w);
      } else {
        // Empate exacto de timestamp con distinto contenido: prevalece Web
        merged.push(w);
        fromWeb.push(w);
      }
    });

    return { merged, fromWeb, fromRepo };
  };

  const campsRes = mergeListNewest(webCampaigns, repoCampaigns);
  const charsRes = mergeListNewest(webChars, repoChars);
  const bastionsRes = mergeListNewest(webBastions, repoBastions);

  const mergedBtrs = normalizeBtrsHistory([...webBtrs, ...repoBtrs]);
  const btrsKey = stableEntityKey(mergedBtrs);
  const writeBtrs = btrsKey !== stableEntityKey(repoBtrs);
  const webBtrsChanged = btrsKey !== stableEntityKey(webBtrs);

  const writeCampaigns = campsRes.fromWeb.length > 0;
  const writeBastions = bastionsRes.fromWeb.length > 0;
  const charsToWrite = charsRes.fromWeb;

  const writeToRepo = writeCampaigns || writeBastions || writeBtrs || charsToWrite.length > 0;
  const applyToWeb =
    campsRes.fromRepo.length > 0 ||
    charsRes.fromRepo.length > 0 ||
    bastionsRes.fromRepo.length > 0 ||
    webBtrsChanged;

  return {
    mode: 'merge_newest',
    mergedState: {
      campaigns: campsRes.merged,
      characters: charsRes.merged,
      bastions: bastionsRes.merged,
      btrsHistory: mergedBtrs
    },
    applyToWeb,
    writeToRepo,
    pruneRemovedCharacters: false,
    writePlan: {
      writeCampaigns,
      writeBastions,
      writeBtrs,
      charsToWrite
    },
    stats: {
      campaignsFromWeb: campsRes.fromWeb.length,
      campaignsFromRepo: campsRes.fromRepo.length,
      charsFromWeb: charsRes.fromWeb.length,
      charsFromRepo: charsRes.fromRepo.length,
      bastionsFromWeb: bastionsRes.fromWeb.length,
      bastionsFromRepo: bastionsRes.fromRepo.length
    }
  };
}
