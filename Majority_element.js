// Majority element
let num = [3,3,3,2,2,2,1,1,1]
    
  var majorityElement = function(nums) {
  let ans = new Map
  let count = 1
  for(let i =0; i<nums.length; i++){
    if(ans.has(nums[i])){
       count =  ans.get(nums[i]) + 1
    }
    ans.set(nums[i], count)
  }  
  for(let [key, value] of ans){
    if(value > (nums.length/2)){
        return key;
    }
  }
  return ;
};
console.log(majorityElement(num))
