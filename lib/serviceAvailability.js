const SUBSCRIPTION_CUTOFF = Date.parse("2027-06-01T00:00:00+02:00");

export function serviceCutoff() {
  if (process.env.NODE_ENV === "development") {
    const previewCutoff = Date.parse(process.env.HULL_MASTER_PREVIEW_CUTOFF);
    if (Number.isFinite(previewCutoff)) return previewCutoff;
  }

  return SUBSCRIPTION_CUTOFF;
}
