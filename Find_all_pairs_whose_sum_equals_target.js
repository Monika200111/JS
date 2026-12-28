// Find all pairs whose sum equals target

let num = [2,4,3,5,7,8]
let target = 10
let checker = new Map
let result = []
for(let i =0; i<num.length; i++){
  let comp = target - num[i]
  
  if(checker.has(comp)){
    result.push([checker.get(comp), i])
  }
  checker.set(num[i], i)
}
console.log(result)
