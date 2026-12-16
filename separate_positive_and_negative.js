let num = [-2, 5, -8, 10, -3, 4];
let i = 0;
let temp;

while (i < num.length ) {
  if (num[i] >= 0 && num[i + 1] < 0) {
    temp = num[i];
    num[i] = num[i + 1];
    num[i + 1] = temp;

    if (i > 0) {
      i--;
    }
    
  } 
  else {
     i++;
  }
  
}

console.log(num); 
