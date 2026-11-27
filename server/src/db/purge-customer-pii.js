import { C, FieldValue, initFirestore } from './firestore.js';
import { isEntryPoint } from '../core/is-entry-point.js';
import { reportFailure } from './report-failure.js';

const PII_FIELDS = [
  'date_of_birth',
  'phone',
  'address_line1',
  'address_line2',
  'city',
  'state_region',
  'postal_code',
  'country',
];

const BATCH = 450;

export async function purgeCustomerPii({ yes = false, silent = false } = {}) {
  const log = silent ? () => {} : (...args) => console.log(...args);
  const firestore = initFirestore();
  const emulating = Boolean(process.env.FIRESTORE_EMULATOR_HOST);
  const projectId =
    process.env.FIREBASE_PROJECT_ID || process.env.GCLOUD_PROJECT || 'northbridge-local';

  const snapshot = await firestore.collection(C.customers).get();
  const counts = Object.fromEntries(PII_FIELDS.map((field) => [field, 0]));
  const targets = [];

  for (const document of snapshot.docs) {
    const present = PII_FIELDS.filter((field) => document.data()[field] !== undefined);
    if (present.length === 0) continue;
    for (const field of present) counts[field] += 1;
    targets.push({ ref: document.ref, fields: present });
  }

  const fieldCount = Object.values(counts).reduce((total, count) => total + count, 0);

  log(`Target: ${projectId} (${emulating ? 'EMULATOR' : 'real project'})`);
  log(`Customers scanned: ${snapshot.size}`);
  log(`Customers with legacy PII: ${targets.length}`);
  log(`Fields to delete: ${fieldCount}`);
  for (const field of PII_FIELDS) {
    log(`  ${field.padEnd(16)} ${counts[field]}`);
  }

  if (!yes) {
    log('\nDry-run only: no fields were deleted.');
    log('Re-run with --yes once the counts above look right.');
    return { dryRun: true, scanned: snapshot.size, customers: targets.length, fields: fieldCount };
  }

  for (let i = 0; i < targets.length; i += BATCH) {
    const batch = firestore.batch();
    for (const { ref, fields } of targets.slice(i, i + BATCH)) {
      const patch = {};
      for (const field of fields) patch[field] = FieldValue.delete();
      batch.update(ref, patch);
    }
    await batch.commit();
  }

  const remaining = [];
  const verify = await firestore.collection(C.customers).get();
  for (const document of verify.docs) {
    if (PII_FIELDS.some((field) => document.data()[field] !== undefined)) remaining.push(document.id);
  }

  if (remaining.length) {
    console.error(`\nVerification failed: ${remaining.length} customer(s) still hold legacy PII.`);
    process.exitCode = 1;
    return { ok: false, remaining: remaining.length };
  }

  log(
    `\nPurged ${fieldCount} field(s) from ${targets.length} customer(s) in ${Math.ceil(
      targets.length / BATCH,
    )} batch(es). Verified: none remaining.`,
  );
  return { ok: true, scanned: snapshot.size, customers: targets.length, fields: fieldCount };
}

if (isEntryPoint(import.meta.url)) {
  try {
    await purgeCustomerPii({ yes: process.argv.includes('--yes') });
  } catch (error) {
    reportFailure('purge:pii', error);
    process.exitCode = 1;
  }
}
