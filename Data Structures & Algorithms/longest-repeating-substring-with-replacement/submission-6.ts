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
        let longest = 0;
        let highest = 0;
        let left = 0;
        for (let right = 0; right < s.length; right++) {
            this.setCharFrequency(s[right], 1);
            highest = Math.max(this.freqMap.get(s[right]), highest)
            let windowSize = right - left + 1;
            let replacements = windowSize - highest;
            if (replacements > k) {
                this.setCharFrequency(s[left], -1);
                left++;
            }
            longest = Math.max(longest, right - left + 1);
        }
        return longest;
    }

    setCharFrequency(char: string, val: number) {
        this.freqMap.set(char, (this.freqMap.get(char) ?? 0) + val)
    }
}
