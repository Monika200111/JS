// Find the maximum subarray sum OR Maximum subarray leetcode 53

let num = [-2,1,-3,4,-1,2,1,-5,4]

var maxSubArray = function(nums) {
    let i =0
    let maxSum = -Infinity
    let sum = 0
    if(nums.length === 1){
        return nums[0];
    }
    while(i<nums.length){
        sum = sum + nums[i]
        
        maxSum = Math.max(sum, maxSum)

        if(sum <= 0){
            sum = 0
        }

        i++
    }
    return maxSum;
};
console.log(maxSubArray(num))
