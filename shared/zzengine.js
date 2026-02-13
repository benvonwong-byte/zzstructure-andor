/* ═══════════════════════════════════════════════════════════
   ZZStructure Engine — Core data structure + utilities
   Performance-optimized with caching and debouncing
   ═══════════════════════════════════════════════════════════ */

class ZZStructure {
  constructor() {
    this.cells = new Map();
    this.links = [];
    this.dimensions = new Map();
    this.positionCache = new Map();
    this._cache = new Map();
  }

  addCell(cell) { this.cells.set(cell.id, cell); }
  addDimension(dim) { this.dimensions.set(dim.id, dim); }
  addLink(link) { this.links.push(link); }

  clearCache() { this._cache.clear(); }

  // ── Active cells at a given time ──
  getActiveCells(time) {
    const key = `cells:${time}`;
    if (this._cache.has(key)) return this._cache.get(key);
    const result = [];
    for (const [id, cell] of this.cells) {
      const state = cell.states[time];
      if (state && state.active) {
        result.push({
          id: cell.id,
          name: cell.name,
          subtitle: cell.subtitle || '',
          location: state.location,
          faction: state.faction,
          locationName: ZZ_LOCATIONS[state.location] || state.location,
          factionColor: ZZ_FACTION_COLORS[state.faction] || '#95a5a6',
        });
      }
    }
    this._cache.set(key, result);
    return result;
  }

  // ── Active links, filtered by time and dimension set ──
  getActiveLinks(time, activeDims) {
    const dimKey = activeDims ? [...activeDims].sort().join(',') : 'all';
    const key = `links:${time}:${dimKey}`;
    if (this._cache.has(key)) return this._cache.get(key);
    const result = this.links.filter(link => {
      if (activeDims && !activeDims.has(link.dimension)) return false;
      if (!link.timeRange) return true;
      return time >= link.timeRange[0] && time <= link.timeRange[1];
    });
    this._cache.set(key, result);
    return result;
  }

  // ── Neighbors of a cell along one dimension ──
  getNeighbors(cellId, dimId, time) {
    const links = this.getActiveLinks(time, new Set([dimId]));
    let posward = null, negward = null;
    for (const l of links) {
      if (l.source === cellId && !posward) posward = l.target;
      if (l.target === cellId && !negward) negward = l.source;
    }
    return { posward, negward };
  }

  // ── All dimensional neighbors for a cell ──
  getAllDimensionLinks(cellId, time) {
    const result = {};
    for (const [dimId] of this.dimensions) {
      result[dimId] = this.getNeighbors(cellId, dimId, time);
    }
    return result;
  }

  // ── Set of all cells directly connected to a cell ──
  getConnected(cellId, time, activeDims) {
    const links = this.getActiveLinks(time, activeDims);
    const connected = new Set();
    for (const l of links) {
      if (l.source === cellId) connected.add(l.target);
      if (l.target === cellId) connected.add(l.source);
    }
    return connected;
  }

  // ── Get ranks (chains) along a dimension at a time ──
  getRanks(dimId, time) {
    const key = `ranks:${dimId}:${time}`;
    if (this._cache.has(key)) return this._cache.get(key);

    const links = this.getActiveLinks(time, new Set([dimId]));
    const fwd = new Map(), rev = new Map(), ids = new Set();
    for (const l of links) {
      if (!fwd.has(l.source)) fwd.set(l.source, l.target);
      if (!rev.has(l.target)) rev.set(l.target, l.source);
      ids.add(l.source);
      ids.add(l.target);
    }

    const visited = new Set();
    const ranks = [];
    for (const startId of ids) {
      if (visited.has(startId)) continue;
      // Find headcell
      let head = startId;
      const seen = new Set();
      while (rev.has(head) && !seen.has(head)) { seen.add(head); head = rev.get(head); }
      // Follow posward
      const rank = [head];
      visited.add(head);
      let cur = head;
      const trail = new Set([head]);
      while (fwd.has(cur) && !trail.has(fwd.get(cur))) {
        cur = fwd.get(cur);
        rank.push(cur);
        visited.add(cur);
        trail.add(cur);
      }
      const isCycle = fwd.has(cur) && fwd.get(cur) === head;
      ranks.push({ cells: rank, isCycle });
    }
    this._cache.set(key, ranks);
    return ranks;
  }

  // ── Cells grouped by location ──
  getCellsByLocation(time) {
    const cells = this.getActiveCells(time);
    const g = {};
    for (const c of cells) { (g[c.location] = g[c.location] || []).push(c); }
    return g;
  }

  // ── Cells grouped by faction ──
  getCellsByFaction(time) {
    const cells = this.getActiveCells(time);
    const g = {};
    for (const c of cells) { (g[c.faction] = g[c.faction] || []).push(c); }
    return g;
  }

  // ── Find which rank a cell belongs to in a dimension ──
  getRankForCell(cellId, dimId, time) {
    const ranks = this.getRanks(dimId, time);
    for (const rank of ranks) {
      if (rank.cells.includes(cellId)) return rank;
    }
    return null;
  }
}

// ── Factory: create a fully populated ZZStructure from global data ──
function createZZ() {
  const zz = new ZZStructure();
  ZZ_DIMENSIONS.forEach(d => zz.addDimension(d));
  ZZ_CHARACTERS.forEach(c => zz.addCell(c));
  ZZ_LINKS.forEach(l => zz.addLink(l));
  return zz;
}

// ── Utility: debounce ──
function zzDebounce(fn, ms) {
  let timer;
  return function(...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), ms);
  };
}

// ── Utility: throttle with rAF ──
function zzThrottle(fn) {
  let frame;
  return function(...args) {
    if (frame) return;
    frame = requestAnimationFrame(() => { fn.apply(this, args); frame = null; });
  };
}
