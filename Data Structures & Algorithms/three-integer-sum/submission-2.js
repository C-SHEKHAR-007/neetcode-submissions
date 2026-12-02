class Solution {
    /**
     * @param {number[]} numsorted
     * @return {number[][]}
     */
    threeSum(nums) {
        let map = new Map();
        let l = nums.length;

        for (let i = 0; i < l; i++) {
            let s = new Set();
            for (let j = i + 1; j < l; j++) {
                let r = - nums[i] - nums[j];

                if (s.has(r)) {
                    let f = [nums[i], nums[j], r].sort()
                    let fStr = f.join("");
                    if (!map.has(fStr)) map.set(fStr, f);
                }
                s.add(nums[j]);
            }
        }

        return [...map.values()]
    }
}