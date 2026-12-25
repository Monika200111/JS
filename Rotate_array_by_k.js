let num = [1,2,3,4,5]
let k = 2
var rotate = function(nums, k) {
    k = k%nums.length
    let i = 0
    let j = nums.length-1
    while(i<j){
        let temp = nums[i]
        nums[i] = nums[j]
        nums[j] = temp
        i++
        j--
    }
    let e = 0
    let f = k-1
    while(e<f){
        let temp = nums[e]
        nums[e] = nums[f]
        nums[f] = temp
        e++
        f--
    }
    let a = k
    let b = nums.length-1
    while(a<b){
        let temp = nums[a]
        nums[a] = nums[b]
        nums[b] = temp
        a++
        b--
    }
    return nums;
};
console.log(rotate(nums, k ))
