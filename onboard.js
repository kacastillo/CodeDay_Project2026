// Method to determine what to print for a given number
function fizzBuzzCheck(num) {
  let output = num.toString();
  
  if (num % 3 === 0 && num % 5 === 0) {
    output += " fizzbuzz";
  } else if (num % 3 === 0) {
    output += " fizz";
  } else if (num % 5 === 0) {
    output += " buzz";
  }
  
  return output;
}

// Loop through numbers 1-100 and print using the method
for (let i = 1; i <= 100; i++) {
  console.log(fizzBuzzCheck(i));
}