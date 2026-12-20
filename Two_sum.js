// Two sum using map with O(n) time and space complexity

var twoSum = function(nums, target) {
    let ans = new Map
    let result 
    for(let i =0; i<nums.length; i++){
        let comp = target - nums[i]

        if(ans.has(comp)){
            return[ans.get(comp), i]
        }
        
        ans.set(nums[i], i)
    }
};
