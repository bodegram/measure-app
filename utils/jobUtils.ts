export function getJobTotals(job) {
    const allPanes = (job.windows || []).flatMap(w => w.panes || []);
    const totalSqM = allPanes.reduce((s, p) => s + ((p.widthMm || 0) / 1000) * ((p.heightMm || 0) / 1000), 0);
    return { totalSqM };
}