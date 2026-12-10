class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    cache: Map<number, Set<number>>;
    constructor () {
        this.cache = new Map<number, Set<number>>();
    }
    canPartition(nums: number[]): boolean {
        this.cache.clear();

        let total = 0;
        for (let num of nums) {
            total += num;
        }

        if (total % 2 !== 0) return false;

        return this.dfs(0, nums).has(total / 2);
    }

    dfs(i: number, nums: number[]): Set<number> {
        if (i >= nums.length) return new Set([0]);
        if (this.cache.has(i)) {
            return this.cache.get(i);
        }

        const sumsFromNextIndex = this.dfs(i + 1, nums);
        const uniqueSums = new Set(sumsFromNextIndex);

        for (let sum of sumsFromNextIndex) {
            uniqueSums.add(sum + nums[i]);
        }

        this.cache.set(i, uniqueSums);
        return uniqueSums;
    }
}
