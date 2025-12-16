const math = require('./mathModule');

console.log("Math Module Examples:");
console.log("5 + 3 =", math.add(5, 3));
console.log("10 - 4 =", math.subtract(10, 4));
console.log("6 * 7 =", math.multiply(6, 7));
console.log("15 / 3 =", math.divide(15, 3));

const weight = 70;
const height = 1.75;
const bmi = math.calculateBMI(weight, height);
console.log(`\nBMI Calculation (weight: ${weight}kg, height: ${height}m):`);
console.log("BMI =", bmi.toFixed(2));

try {
  console.log("10 / 0 =", math.divide(10, 0));
} catch (error) {
  console.log("Error:", error.message);
}