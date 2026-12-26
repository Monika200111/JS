// Best Time to Buy and Sell a stock OR find Maximum diff

let num = [7,1,5,3,6,14]

let minNum = Infinity
let maxProfit = 0

for(let i =0; i<num.length; i++){
    minNum = Math.min(minNum, num[i])

    let profit = num[i] - minNum

    maxProfit = Math.max(maxProfit, profit)
    
}
console.log(maxProfit)
