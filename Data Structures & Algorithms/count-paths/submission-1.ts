class Solution {
    /**
     * @param {number} m
     * @param {number} n
     * @return {number}
     */
    uniquePaths(m: number, n: number): number {
        let possiblePaths = new Array(n).fill(1);

        for (let r = 1; r < m; r++) {
            for (let c = 1; c < n; c++) {
                possiblePaths[c] += possiblePaths[c - 1];
            }
        }

        return possiblePaths[n - 1];
    }
}
