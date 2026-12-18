class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums: number[]): number {
        let longest = 0;
        let numsSet = new Set(nums);
        for (let num of nums) {
            if (numsSet.has(num - 1)) continue;
            let currentStreak = 1;
            while (numsSet.has(num + 1)) {
                currentStreak++;
                num++;
            }
            longest = Math.max(longest, currentStreak);
        }
        return longest;
    }
}
