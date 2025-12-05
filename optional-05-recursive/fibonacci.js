function fibonacci(n) {
  if (n === 0) return [0];        // base case
  if (n === 1) return [0, 1];     // base case

  const prev = fibonacci(n - 1);  // rekursi: ambil deret sebelumnya
  const nextValue = prev[prev.length - 1] + prev[prev.length - 2];

  return [...prev, nextValue];    // kembalikan array dengan nilai baru
}

export default fibonacci;
