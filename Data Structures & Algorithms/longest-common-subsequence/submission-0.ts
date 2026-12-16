class Solution {
    /**
     * @param {string} text1
     * @param {string} text2
     * @return {number}
     */
    longestCommonSubsequence(text1: string, text2: string): number {
        const graph = Array.from({ length: text2.length + 1 }, () =>
            new Array(text1.length + 1).fill(0),
        );
        const rowLength = graph.length;
        const colLength = graph[0].length

        for (let r = 1; r < rowLength; r++) {
            for (let c = 1; c < colLength; c++) {
                if (text1[c - 1] === text2[r - 1]) {
                    graph[r][c] = graph[r - 1][c - 1] + 1;
                } else {
                    graph[r][c] = Math.max(graph[r][c - 1], graph[r - 1][c])
                }
            }
        }

        return graph[rowLength - 1][colLength - 1]
    }
}
