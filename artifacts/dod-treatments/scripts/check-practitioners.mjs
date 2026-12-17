import { fileURLToPath, pathToFileURL } from 'node:url';
import { runnerImport } from 'vite';

// Use the app's TypeScript loader even on build hosts without native TS support.
export async function loadPractitioners() {
  const file = fileURLToPath(new URL('../src/data/practitioners.ts', import.meta.url));
  const { module } = await runnerImport(file, { configFile: false });
  return module.practitioners;
}

function normalizeName(name) {
  return name.normalize('NFKC').toLowerCase().replaceAll('&', 'and').replace(/[^\p{L}\p{M}\p{N}]/gu, '');
}

export function checkPractitioners(listings) {
  const ids = new Map();
  const identities = new Map();
  const errors = [];
  const warnings = [];

  for (const [index, listing] of listings.entries()) {
    const { fullName, clinicName, cityStateCountry } = listing;
    const id = listing.id?.trim();
    const label = `row ${index + 1} (${id || 'no ID'}: ${fullName}, ${clinicName}, ${cityStateCountry})`;

    if (!id) {
      errors.push(`Missing ID: ${label}.`);
    } else if (ids.has(id)) {
      errors.push(`Duplicate ID "${id}": ${ids.get(id)} and ${label}.`);
    } else {
      ids.set(id, label);
    }

    // Locations and contact details may be shared or change between submissions.
    const name = normalizeName(fullName);
    const clinic = normalizeName(clinicName);
    if (!name || !clinic) continue;
    const identity = JSON.stringify([name, clinic]);
    if (identities.has(identity)) {
      warnings.push(`Potential repeated submission (matching practitioner and clinic): ${identities.get(identity)} and ${label}.`);
    } else {
      identities.set(identity, label);
    }
  }
  return { errors, warnings };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const practitioners = await loadPractitioners();
  const { errors, warnings } = checkPractitioners(practitioners);
  for (const message of errors) console.error(`Error: ${message}`);
  for (const message of warnings) console.warn(`Review: ${message}`);
  console.log(`Checked ${practitioners.length} practitioner listings: ${errors.length} ID errors, ${warnings.length} potential duplicates.`);
  if (errors.length) process.exitCode = 1;
}
