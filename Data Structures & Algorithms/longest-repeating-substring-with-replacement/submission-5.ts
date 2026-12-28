class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    freqMap: Map<string, number>;
    constructor() {
        this.freqMap = new Map<string, number>();
    }
    characterReplacement(s: string, k: number): number {
        let highest = 0;
        let left = 0;
        let longest = 0;
        for (let right = 0; right < s.length; right++) {
            this.setCharFreq(s[right], 1)
            highest = Math.max(highest, this.freqMap.get(s[right]))
            let windowSize = right - left + 1;
            let replacementsNeeded = windowSize - highest;
            if (replacementsNeeded > k) {
                this.setCharFreq(s[left], -1);
                left++;
            }
            longest = Math.max(longest, right - left + 1);
        }
        return longest;
    }

    setCharFreq(curr: string, val: number) {
        this.freqMap.set(curr, (this.freqMap.get(curr) ?? 0) + val)
    }
}
