const add = function(a,b) {
	return a + b
};

const subtract = function(a,b) {
	return a - b
};

const sum = function(array) {
	let sum = 0;
  for(const a of array){
    sum += a
  }
  return sum;
};

const multiply = function(array) {
	let sum = 1;
  for(const a of array){
    sum *= a
  }
  return sum;
};

const power = function(x,exp) {
	if(exp == 0)return 1;
  else {
    let result = x;
    while(exp > 1){
      result *= x;
      exp --;
    }
    return result;
  }
};

const factorial = function(num) {
  let x = num -1
  if(num == 0) return 1;
  else if(num == 1) return 1;
  else{
    while(x > 1){
      num *= x;
      x--; 
    }
    return num;
  }

};

// Do not edit below this line
module.exports = {
  add,
  subtract,
  sum,
  multiply,
  power,
  factorial
};
