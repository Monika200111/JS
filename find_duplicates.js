
// This is O(n^3) time complexity code we can do this using sets also in that we can achieve O(n) time complexity
let num = [1,2,3,2,4,5,2,3,3,4,8]
let result = []
for(let i =0; i<num.length; i++){
  for(let j = i+1; j<num.length; j++ ){
    if(num[i] === num[j] && !result.includes(num[i])){
      result.push(num[i])
      break
    }
  }
}
console.log(result)

// Using sets

const num =[1,2,3,2,4,5,3,2,3,5,3,1];

const seen = new Set();
const duplicates = new Set();

for (const item of num) {
  if (seen.has(item)) {
    duplicates.add(item); // Already seen, so it's a duplicate
  } else {
    seen.add(item); // First time seeing this number
  }
}

const result = [...duplicates];
console.log(result); 
