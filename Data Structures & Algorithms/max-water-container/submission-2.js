class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
        // Tow pointer Approach
        let n = heights.length
        let rLeft = 0, rRight = n - 1, rVal = 0

        while (rLeft < rRight) {
            let h = Math.min(heights[rLeft], heights[rRight]);
            let w = rRight - rLeft;
            let val = h * w;

            if(val > rVal) rVal = val;

            if(heights[rLeft] < heights[rRight]) rLeft ++
            else rRight --
        }
        return rVal
    }
}
