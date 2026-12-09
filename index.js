const data = require("./data/us-state-legal-benchmarks.json");

function getStateBenchmarks(codeOrSlug) {
  if (!codeOrSlug) return null;
  const q = String(codeOrSlug).trim().toLowerCase();
  return data.find((r) => r.code.toLowerCase() === q || r.slug === q || r.state.toLowerCase() === q) || null;
}

function getRecordingOffice(codeOrSlug) {
  const row = getStateBenchmarks(codeOrSlug);
  return row ? row.recordingOfficeTitle : null;
}

function getAllStateBenchmarks() {
  return data;
}

module.exports = { data, getStateBenchmarks, getRecordingOffice, getAllStateBenchmarks };
