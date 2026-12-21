// Intersection of two arrays using map with O(m+n) time complexity and o(m, n) space complexity need every element of intersection no need of unique element leetcode problem number 350

let num1 = [1,2,2,3]
let num2 = [2,2,4]

function intersection(num1, num2){
  let counts = new Map
  
  let ans = []
  
  for(let num of num1){
    counts.set(num, (counts.get(num)|0) + 1)
  }
  
  for(let num of num2){
    if(counts.get(num) > 0){
      ans.push(num)
      counts.set(num, (counts.get(num) -1))
    }
  }
  return ans
}

console.log(intersection(num1, num2))

// intersection can be unique and leetcode problem number 349

let num1 = [1,2,2,3]
let num2 = [2,2,4]

function intersection(num1, num2){
  let set1 = new Set(num1);
  let ans = new Set();
  
  for(let num of num2){
    if(set1.has(num)){
      ans.add(num)
    }
  }
  return [...ans];
}

console.log(intersection(num1, num2))
