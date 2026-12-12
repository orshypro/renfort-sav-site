/**
 * Deterministic acceptance test for the synthetic Renfort SAV review exercise.
 * Fixed scenario date: 2026-12-11 (DEMO-005 is due today).
 * Run with: node research/check-synthetic-cases.mjs
 * No network, customer data, or automatic record mutation.
 */
import assert from 'node:assert/strict';

const exerciseDate = '2026-12-11';
const cases = [
  { ref: 'DEMO-001', owner: 'Équipe A', nextAction: 'Confirmer réception pièce', due: '2026-12-12', status: 'En attente' },
  { ref: 'DEMO-002', owner: '', nextAction: '', due: '2026-12-08', status: 'Nouveau' },
  { ref: 'DEMO-003', owner: 'Équipe B', nextAction: 'Vérifier disponibilité technicien', due: '2026-12-15', status: 'Planifié' },
  { ref: 'DEMO-004', owner: 'Équipe A', nextAction: '', due: '2026-12-09', status: 'En cours' },
  { ref: 'DEMO-005', owner: '', nextAction: 'Demander validation interne', due: '2026-12-11', status: 'En attente' },
];

function review(record, today) {
  const reasons = [];
  if (!record.owner) reasons.push('responsable absent');
  if (!record.nextAction) reasons.push('prochaine action absente');
  if (record.due && record.due < today) reasons.push('échéance dépassée');
  return reasons;
}

const actual = cases
  .map(({ ref, ...record }) => ({ ref, reasons: review(record, exerciseDate) }))
  .filter((item) => item.reasons.length > 0);

assert.deepEqual(actual, [
  { ref: 'DEMO-002', reasons: ['responsable absent', 'prochaine action absente', 'échéance dépassée'] },
  { ref: 'DEMO-004', reasons: ['prochaine action absente', 'échéance dépassée'] },
  { ref: 'DEMO-005', reasons: ['responsable absent'] },
]);

// Boundary and safety checks: due today is not overdue; no record is mutated.
assert.deepEqual(review(cases[0], exerciseDate), []);
assert.deepEqual(review(cases[2], exerciseDate), []);
assert.equal(cases[1].owner, '');
assert.equal(cases[1].nextAction, '');

console.log('PASS: 3 expected alerts, 2 clean records, date boundary and no-mutation checks.');
