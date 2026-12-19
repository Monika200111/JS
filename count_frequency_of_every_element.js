// this is O(n^2) approach, we can do this with O(n) approach also

let num = [1,2,2,3,1,1]

let ans = new Map()

for(let i =0; i<num.length; i++){
  let freq = 1
  if(ans.has(num[i])){
    continue
  }
  for(let j = i+1; j<num.length; j++){
    if(num[i] === num[j]){
      freq = freq + 1
    }
    ans.set(num[i], freq)
  }
}

console.log([...ans])

another way to solve this problem using get set and bitwise OR operator

let num = [1,2,2,3,1,1]

let ans = new Map();

for (let n of num) {
  ans.set(n, (ans.get(n) | 0) + 1);
}

console.log([...ans]); 

