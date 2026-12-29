import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

const source = await readFile('src/data/article-experiences.ts', 'utf8');
const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 } }).outputText;
const { recommendedPlan, processAdvice, workflowStages, whatsappLink, taskHours, funnelCounts, downloadSeconds, businessPrompt } = await import(`data:text/javascript;base64,${Buffer.from(compiled).toString('base64')}`);

assert.equal(recommendedPlan('landing', false), 'basica');
assert.equal(recommendedPlan('extended', false), 'profesional');
assert.equal(recommendedPlan('corporate', false), 'negocio');
assert.equal(recommendedPlan('custom', false), 'avanzada');
for (const scope of ['landing', 'extended', 'corporate', 'custom']) assert.equal(recommendedPlan(scope, true), 'avanzada', 'Integrated payments and inventory require a scoped quote');

const initial = { repeated: false, shared: false, integrations: false, permissions: false };
assert.match(processAdvice(initial).title, /problema/);
assert.match(processAdvice({ ...initial, shared: true }).title, /compartida/);
assert.match(processAdvice({ ...initial, repeated: true }).title, /comprobar/);
assert.match(processAdvice({ ...initial, repeated: true, integrations: true }).title, /integración/);
assert.match(processAdvice({ ...initial, repeated: true, integrations: true, permissions: true }).title, /roles/);

const valid = workflowStages('valid');
assert.equal(valid.length, 4);
assert.match(valid[3].outcome, /completado/);
const missing = workflowStages('incomplete');
assert.match(missing[1].outcome, /revisión/);
assert.equal(missing[2].outcome, 'Sin ejecutar');
assert.notEqual(missing[3].outcome, valid[3].outcome);
const duplicate = workflowStages('duplicate');
assert.match(duplicate[2].detail, /no se crea otro/);
assert.equal(duplicate[3].outcome, 'Sin aviso duplicado');
const unavailable = workflowStages('unavailable');
assert.match(unavailable[2].outcome, /1 registro/);
assert.equal(unavailable[3].outcome, 'Aviso no entregado');
assert.equal(whatsappLink('+51 924-488-034', 'Hola, ¿qué tal?'), 'https://wa.me/51924488034?text=Hola%2C%20%C2%BFqu%C3%A9%20tal%3F');
for (const invalid of ['', '051924488034', '51924A488034', 'https://example.com', '1234567', '1234567890123456']) assert.equal(whatsappLink(invalid, 'hola'), null);
assert.deepEqual(taskHours(60, 5, 50), { total: 5, saved: 2.5, remaining: 2.5 });
assert.deepEqual(taskHours(0, 5, 100), { total: 0, saved: 0, remaining: 0 });
assert.deepEqual(taskHours(60, 5, 0), { total: 5, saved: 0, remaining: 5 });
assert.deepEqual(funnelCounts(1000, [60, 20, 50, 60]), [1000, 600, 120, 60, 36]);
assert.deepEqual(funnelCounts(100, [0, 100, 100]), [100, 0, 0, 0]);
assert.deepEqual(funnelCounts(100, [100, 100]), [100, 100, 100]);
assert.equal(downloadSeconds(4, 10), 3.2);
assert.equal(downloadSeconds(0, 10), 0);
assert.match(businessPrompt('', '', '', 'Una tabla'), /\[describe la tarea\]/);
assert.match(businessPrompt('Responder', 'Clientes', 'Atención en Lima', '80 palabras'), /Atención en Lima/);
assert.match(businessPrompt('Responder', 'Clientes', 'Atención en Lima', '80 palabras'), /no inventes precios/);
console.log('Interactive article rules OK: existing workflows and plans, WhatsApp encoding/validation, time estimates, sequential funnel rounding, transfer units and prompt boundaries.');
