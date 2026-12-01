class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    maxProduct(nums: number[]): number {
        if (nums.length === 1) return nums[0];
        let prevMin = nums[0];
        let prevMax = nums[0];
        let best = nums[0];
        for (let i = 1; i < nums.length; i++) {
            let newMin = nums[i] * prevMin;
            let newMax = nums[i] * prevMax;
            prevMin = Math.min(nums[i], newMin, newMax);
            prevMax = Math.max(nums[i], newMin, newMax);
            best = Math.max(best, prevMax);
        }
        return best;
    }
}
