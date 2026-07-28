class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    // hasDuplicate(nums) {
    //     // brute force way
    //     for (let i = 0; i < nums.length; i++) {
    //         for (let x = 0; x < nums.length; x++) {
    //             // if it's the same index, skip the iteration and move to the next
    //             if (i === x) continue;

    //             console.log({ i: nums[i], x: nums[x] })
    //             if (nums[i] === nums[x]) return true;
    //         }
    //     }

    //     return false;
    // }

    hasDuplicate(nums) {
        const map = {}

        for (let i = 0; i < nums.length; i++) {
            // the following syntax has problems because it is checking for truthiness/falsiness
            // the 21 at index 0 was stored in the map as having the value 0
            // so essentially, the if becomes if (0) return true, which never runs because we're saying:
            // if (false) return true - so it just skip it and moves to the next phase which is the return false
            // if (map[nums[i]]) return true;
            // check the map if we've seen the current number
            if (nums[i] in map) return true;
            // if not, we save it to the map and go to the next
            map[nums[i]] = i;
        }

        // if by the end we don't see anything, return false
        return false;
    }
}
