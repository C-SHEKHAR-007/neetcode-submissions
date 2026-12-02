class Solution {
    /**
     * @param {number[]} numsorted
     * @return {number[][]}
     */
    threeSum(nums) {
        // let map = new Map();
        let l = nums.length;
        let res = [];
        let rs = new Set();

        for (let i = 0; i < l; i++) {
            let s = new Set();
            for (let j = i + 1; j < l; j++) {
                let r = - nums[i] - nums[j];

                if (s.has(r)) {
                    let f = [nums[i], nums[j], r].sort((a,b)=> a-b)
                    let fStr = f.join();
                    if (!rs.has(fStr)) {
                        rs.add(fStr);
                        res.push(f)
                    }
                    // map.set(fStr, f);
                }
                s.add(nums[j]);
            }
        }

        return res
    }
}