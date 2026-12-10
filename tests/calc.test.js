const test = require('node:test');
const assert = require('node:assert');
const { add } = require('../src/calc');




test('add', () => assert.strictEqual(add(2, 3), 5));


test('add3-valide', () => assert.strictEqual(add(2, 4), 6));
