class Solution {
    /**
     * @param {number} m
     * @param {number} n
     * @return {number}
     */
    uniquePaths(m: number, n: number): number {
        let possibleWays = new Array<number>(n).fill(1);
        for (let r = 1; r < m; r++) {
            for (let c = 1; c < n; c++) {
                possibleWays[c] += possibleWays[c - 1];
            }
        }

        let pathsToBottomRight = possibleWays[n - 1];
        return pathsToBottomRight;
    }
}
