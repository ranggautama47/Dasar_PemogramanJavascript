import test from 'node:test';
import assert from 'node:assert';
import sum from './index.js';

// 1. Menguji penjumlahan normal
test('sum() menjumlahkan dua angka positif', () => {
  assert.strictEqual(sum(2, 3), 5);
});

// 2. Menguji jika salah satu argumen bukan angka
test('sum() mengembalikan 0 jika a bukan number', () => {
  assert.strictEqual(sum('2', 3), 0);
});

test('sum() mengembalikan 0 jika b bukan number', () => {
  assert.strictEqual(sum(2, '3'), 0);
});

test('sum() mengembalikan 0 jika kedua argumen bukan number', () => {
  assert.strictEqual(sum('2', '3'), 0);
});

// 3. Menguji jika salah satu angka negatif
test('sum() mengembalikan 0 jika a negatif', () => {
  assert.strictEqual(sum(-1, 5), 0);
});

test('sum() mengembalikan 0 jika b negatif', () => {
  assert.strictEqual(sum(5, -1), 0);
});

test('sum() mengembalikan 0 jika kedua angka negatif', () => {
  assert.strictEqual(sum(-5, -10), 0);
});

// 4. Menguji angka nol
test('sum() bekerja dengan angka nol', () => {
  assert.strictEqual(sum(0, 5), 5);
  assert.strictEqual(sum(5, 0), 5);
  assert.strictEqual(sum(0, 0), 0);
});

// 5. Menguji angka pecahan
test('sum() menjumlahkan angka pecahan', () => {
  assert.strictEqual(sum(2.5, 3.1), 5.6);
});

// 6. Menguji angka besar
test('sum() bekerja pada angka besar', () => {
  assert.strictEqual(sum(1000000, 2000000), 3000000);
});
