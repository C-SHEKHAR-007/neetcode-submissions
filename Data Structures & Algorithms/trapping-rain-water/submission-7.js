class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height) {

        // Tow Pointer Approch

        let n = height.length;
        let left = 0
        let right = n - 1

        let leftMax = 0;
        let rightMax = 0

        let result = 0;

        /*

        Lets start with the 2 Pointer technique, so we will take one point at start (n) and another at the end of the length (n-1)
        Will create 2 helper variable that will track the max height of both pointer (leftMax, rightMax)
        Create a variable (result) that will store the result

        */

        while (left < right) {

            /*
            Part 1: 
                When the left pointer height is less than the right pointer height
            As this condition already passed that left pointer's height is smaller that the right pointer, so it is passed to have in rage to calculate value
            
            Now we have to check from the left side only
                if height of the left pointer is greater than or equal of the leftMax hight, it is overflowed so no volume could be taken in considaration,
                    so we can replace the left max with this height and move pointer ahead
                but if height of left pointer is less than the max height, then it is a valid (qualified) area for trap and can be count in result
                    we can get it by leftMax val  - height and add in result And then move left pointer ahead
            */

            if (height[left] < height[right]) {

                if (height[left] >= leftMax) {
                    leftMax = height[left]
                } else {
                    result += leftMax - height[left];
                }

                left++;
            }

            /*
            Part 2:
                If right pointer height is smaller than left pointer height
                In this case the we will take calculation of the right pointer 

            Now we check the right pointer height to compair with the right max height
                If right pointer height is greater than the right max height then it will spell the water and could not be calculated in the result
                    so replace the maxhight with the right pointer height and move ahade the pointer (right--)
                Else caculate the diffrence of the pointer height with the max right height and sum in the result
            */

            else {

                if (height[right] >= rightMax) {
                    rightMax = height[right];
                } else {
                    result += rightMax - height[right]
                }

                right--
            }
        }


        // Return the final result
        return result;

    }
}
