class Solution {
    /**
     * @param {string} s
     * @param {string[]} wordDict
     * @return {boolean}
     */
    cache: Map<number, boolean>;
    constructor() {
        this.cache = new Map<number, boolean>();
    }
    wordBreak(s: string, wordDict: string[]): boolean {
        this.cache.clear();
        const isFullySegmented = this.dfs(0, s, wordDict);
        return isFullySegmented;
    }

    dfs(i: number, s: string, wordDict: string[]): boolean {
        if (i === s.length) return true;
        if (i > s.length) return false;
        if (this.cache.has(i)) {
            return this.cache.get(i);
        }

        for (let word of wordDict) {
            let isMatch = s.substring(i, i + word.length) === word;
            if (!isMatch) {
                continue;
            }

            let isFullySegmented = this.dfs(i + word.length, s, wordDict);
            if (isFullySegmented) {
                this.cache.set(i, isFullySegmented);
                return true;
            }
        }

        this.cache.set(i, false);
        return false;
    }
}
