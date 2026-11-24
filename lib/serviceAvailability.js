const DECEMBER_CUTOFF = Date.parse("2026-12-01T00:00:00+02:00");

export function serviceCutoff() {
  if (process.env.NODE_ENV === "development") {
    const previewCutoff = Date.parse(process.env.HULL_MASTER_PREVIEW_CUTOFF);
    if (Number.isFinite(previewCutoff)) return previewCutoff;
  }

  return DECEMBER_CUTOFF;
}
