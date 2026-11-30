class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    cache: Map<number, number>;
    constructor() {
        this.cache = new Map<number, number>();
    }
    numDecodings(s: string): number {
        this.cache.clear();
        let val = this.dfs(0, s);
        return val;
    }

    dfs(i: number, str: string): number {
        if (i >= str.length) return 1;
        if (str[i] === "0") return 0;
        if (this.cache.has(i)) {
            return this.cache.get(i);
        }
        let nextIndex = i + 1;
        let waysToDecode = this.dfs(nextIndex, str);
        if (nextIndex < str.length) {
            let nextPair = Number(str.substring(i, i + 2));
            if (nextPair >= 10 && nextPair <= 26) {
                waysToDecode += this.dfs(i + 2, str)
            }
        }

        this.cache.set(i, waysToDecode);
        return waysToDecode;
    }
}
