// This way take O(n^2) time complexity in wrost case we can do this using sum of n numbers
let a = [1, 2, 3, 5, 6]
let missingNum
let n = a.length+1

for(let i =1; i<=n; i++){
    if(!a.includes(i)){
      missingNum = i
        break
    }
}
console.log(b)

// This way use sum of n Numbers 

let num = [1,2,3,4,6]
let n = num.length+1
let expectedSum = (n*(n+1))/2

let actualSum = num.reduce((sum, val) => sum+val, 0)

let missingNum = expectedSum - actualSum
console.log(missingNum)
