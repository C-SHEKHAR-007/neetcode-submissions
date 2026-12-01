class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        let zeros = 0;
        let multi = nums.reduce((acc, it) => {
            if (it === 0) {
                zeros++;
                return acc;
            }
            else return acc * it
        }, 1);

        return nums.map(it => {
            if(zeros > 1) return 0;
            else if (zeros === 1) {
                return it === 0 ?  multi : 0;
            }
            else return multi / it
        })
    }
}
