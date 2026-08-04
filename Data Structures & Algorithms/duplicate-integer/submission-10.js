class Solution {
    /**
     * 2 ways that i can think of to go through the list:
     * 
     * first: compare every number against another number, if a duplicate is found return true: O(n^2) time O(1) space
     * second: go through the list and keep track of what was seen using a hashmap: O(n) time O(n) space
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const map = new Map();

        // go through the items
        // if yes, return true
        // once done, return false
        for (let i = 0; i < nums.length; i++) {
            // check if we have seen the item before    
            if (map.has(nums[i])) {
                return true
            }
        
            // otherwise, store the value in a map, proceed to next
            map.set(nums[i]);
        }

        return false;
    }
}
