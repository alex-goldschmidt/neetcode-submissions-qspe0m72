class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    constructor() {
    }
    canPartition(nums: number[]): boolean {
        let total = 0;
        for (let num of nums) {
            total += num;
        }

        if (total % 2 !== 0) return false;
        return this.dfs(0, nums).has(total / 2);
    }

    dfs(i: number, nums: number[]): Set<number> {
        if (i >= nums.length) return new Set([0]);

        let sumsAtNextIndex = this.dfs(i + 1, nums);
        let uniqueSums = new Set(sumsAtNextIndex);

        for (let sum of sumsAtNextIndex) {
            uniqueSums.add(nums[i] + sum);
        }

        return uniqueSums;
    }
}
