export function packFilm(panes, filmWidthsCm, forcedWidthCm = null) {
    // panes: [{widthCm, heightCm}]
    // returns allocation per film width: { widthCm: [{rowWidths:[], rowHeights:[]}, ...] }
    const panesSorted = [...panes].sort((a, b) => b.widthCm - a.widthCm);
    const widthsToTry = forcedWidthCm ? [forcedWidthCm] : filmWidthsCm.slice().sort((a, b) => b - b);
    const result = {};
    widthsToTry.forEach(w => result[w] = []);


    for (const pane of panesSorted) {
        let placed = false;
        for (const w of widthsToTry) {
            const rows = result[w];
            // try to place in an existing row
            for (const row of rows) {
                const used = row.items.reduce((s, i) => s + i.widthCm, 0);
                if (used + pane.widthCm <= w) { row.items.push(pane); placed = true; break; }
            }
            if (!placed) {
                // create new row if pane fits
                if (pane.widthCm <= w) { rows.push({ items: [pane] }); placed = true; break; }
            }
            if (placed) break;
        }
        if (!placed) {
            // pane too wide for available film widths -> mark as manual cut
            result['manual'] = result['manual'] || []; result['manual'].push(pane);
        }
    }


    // compute linear metres per width
    const out = {};
    for (const w of widthsToTry) {
        const rows = result[w];
        const totalLinearMetres = rows.reduce((s, row) => s + (Math.max(...row.items.map(i => i.heightCm)) / 100), 0);
        out[w] = { rows, totalLinearMetres };
    }
    if (result['manual']) out.manual = result['manual'];
    return out;
}