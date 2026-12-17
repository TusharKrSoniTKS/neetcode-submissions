class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        nums.sort((a,b) => a-b);

        // console.log(nums)

        for(let i=0;i<nums.length-1;i++) {
            console.log(i);
            if(nums[i] === nums[i+1]){
                return true;
            }
        }

        return false
    }

    
}
