class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {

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

        // for (let i = 0; i < n - 1; i++) {

        //     for (let j = i + 1; j < n; j++) {
        //         let h = Math.min(heights[i], heights[j]);
        //         let w = j - i;
        //         let val = h * w

        //         if (val > rVal) {
        //             rLeft = i;
        //             rRight = j;
        //             rVal = val
        //         }
        //     }
        // }

        return rVal
    }
}
