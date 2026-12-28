class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1: string, s2: string): boolean {
        let targetFreq = {};
        let windowFreq = {};

        for (let i = 0; i < s1.length; i++) {
            targetFreq[s1[i]] = (targetFreq[s1[i]] || 0) + 1;
        }

        let left = 0;
        let right = 0;
        while (right < s2.length) {
            windowFreq[s2[right]] = (windowFreq[s2[right]] || 0) + 1;
            right++;

            if (right - left > s1.length) {
                windowFreq[s2[left]]--;

                if (windowFreq[s2[left]] === 0) {
                    delete windowFreq[s2[left]];
                }

                left++;
            }

            if (right - left === s1.length) {
                let isMatch = Object.keys(targetFreq).every(
                    (char) => targetFreq[char] === windowFreq[char],
                );

                if (isMatch) {
                    return true;
                }
            }
        }

        return false;
    }
}
