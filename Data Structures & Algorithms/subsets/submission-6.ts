class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    subsets(nums: number[]): number[][] {
        let res: number[][] = [];
        let subset: number[] = [];
        this.dfs(0, res, subset, nums);
        return res;
    }

    dfs(i: number, res: number[][], subset: number[], nums: number[]) {
        if (i >= nums.length) {
            res.push([...subset]);
            return;
        }
        subset.push(nums[i]);
        this.dfs(i + 1, res, subset, nums);
        subset.pop();
        this.dfs(i + 1, res, subset, nums)
    }
}
