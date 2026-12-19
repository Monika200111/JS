// check if an array is sorted or not O(n) time complexity

let num = [-9,0,9,10,56]

let min = -Infinity
let ans = true
for(let i =0; i<num.length; i++){
  if(num[i] < min){
    ans = false
  }
  else{
    min = num[i]
  }
}

console.log(ans)
