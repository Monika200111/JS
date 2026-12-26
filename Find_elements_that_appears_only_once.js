\\ Find elements that appears only once OR single Element in both sorted nd unsorted array

let num = [4,1,2,1,2,4,7]
let uniqueNum = 0
for(let i =0; i<num.length; i++){
    uniqueNum = num[i] ^ uniqueNum
}
console.log(uniqueNum)
