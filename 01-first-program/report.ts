const errors: number = 42
const requests: number = 1000
console.log(`checkout | ${(100 * errors / requests).toFixed(1)}% | M1`)
