function factorial(n) {
  if (n < 0) return undefined; // tidak berlaku untuk negatif
  if (n === 0 || n === 1) return 1; // base case

  return n * factorial(n - 1); // recursive case
}

export default factorial;
