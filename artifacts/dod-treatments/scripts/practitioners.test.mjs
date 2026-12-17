import assert from 'node:assert/strict';
import test from 'node:test';
import { checkPractitioners, loadPractitioners } from './check-practitioners.mjs';

const listing = {
  id: 'a',
  fullName: 'Sam Lee',
  clinicName: 'North Health & Wellness',
  cityStateCountry: 'Calgary, AB, Canada',
};

test('all map listings have unique, nonblank IDs', async () => {
  const practitioners = await loadPractitioners();
  assert.ok(practitioners.length > 0);
  assert.deepEqual(checkPractitioners(practitioners).errors, []);
});

test('distinct same-city listings can share either a practitioner or a clinic name', () => {
  const result = checkPractitioners([
    listing,
    { ...listing, id: 'b', fullName: 'Alex Green' },
    { ...listing, id: 'c', clinicName: 'River Clinic' },
  ]);
  assert.deepEqual(result, { errors: [], warnings: [] });
});

test('a repeated submission with a new ID and formatting changes flags both listings', () => {
  const { warnings, errors } = checkPractitioners([
    listing,
    { ...listing, id: 'b', fullName: ' SAM  Lee ', clinicName: 'North Health and Wellness.' },
  ]);
  assert.deepEqual(errors, []);
  assert.equal(warnings.length, 1);
  assert.match(warnings[0], /row 1 \(a:/);
  assert.match(warnings[0], /row 2 \(b:/);
});

test('reused and blank IDs are errors even for different practitioners', () => {
  const { warnings, errors } = checkPractitioners([
    listing,
    { ...listing, id: 'a', fullName: 'Alex Green' },
    { ...listing, id: ' ', fullName: 'Jules Watts' },
  ]);
  assert.deepEqual(warnings, []);
  assert.equal(errors.length, 2);
  assert.match(errors[0], /Duplicate ID "a": row 1 .* and row 2 /);
  assert.match(errors[1], /Missing ID: row 3 /);
});
