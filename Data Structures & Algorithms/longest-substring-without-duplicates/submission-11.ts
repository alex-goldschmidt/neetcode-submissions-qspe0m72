class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s: string): number {
        let longest = 0;
        let left = 0;
        let right = 0;
        let set = new Set();
        while (right < s.length) {
            if (!set.has(s[right])) {
                set.add(s[right]);
                let windowSize = right - left + 1;
                longest = Math.max(windowSize, longest);
                right++;
            } else {
                set.delete(s[left]);
                left++;
            }
        }
        return longest;
    }
}
