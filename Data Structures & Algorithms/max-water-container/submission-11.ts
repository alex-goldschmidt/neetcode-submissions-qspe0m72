class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights: number[]): number {
        let max = 0;
        let left = 0;
        let right = heights.length - 1;
        while (left <= right) {
            let base = right - left;
            let height = Math.min(heights[right], heights[left]);
            let area = base * height;
            max = Math.max(area, max);
            if (heights[left] <= heights[right]) {
                left++;
            } else {
                right--;
            }
        }
        return max;
    }
}
