class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height) {

        let n = height.length;

        let lMax = []
        let rMax = []


        let temp = 0;

        for (let i = 0; i < n; i++) {
            if (i === 0) {
                temp = height[i]
                lMax.push(temp)
                continue;
            }

            if (temp < height[i]) {
                temp = height[i]
            }

            lMax.push(temp);
        }

        let temp2 = 0;
        for (let i = n - 1; i >= 0; i--) {
            if (i === n - 1) {
                temp2 = height[i]
                rMax[i] = temp2
                continue;
            }

            if (temp2 < height[i]) {
                temp2 = height[i]
            }

            rMax[i] = temp2;
        }


        let result = 0;
        for (let i = 0; i < n; i++) {
            result += (Math.min(lMax[i], rMax[i]) - height[i])
        }

        return result;
    }
}
