class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    maxAreaOfIsland(grid: number[][]): number {
        if (grid.length === 0) return 0;
        let rowLength = grid.length;
        let colLength = grid[0].length;
        let largestArea = 0;
        for (let r = 0; r < rowLength; r++) {
            for (let c = 0; c < colLength; c++) {
                if (grid[r][c] === 1) {
                    let currentArea = this.dfs(r, c, grid);
                    largestArea = Math.max(largestArea, currentArea);
                }
            }
        }
        return largestArea;
    }

    dfs(r: number, c: number, grid: number[][]): number {
        if (
            this.isOutOfRange(r, grid.length) ||
            this.isOutOfRange(c, grid[0].length) ||
            grid[r][c] === 0
        ) {
            return 0;
        }

        grid[r][c] = 0;

        let area =
            1 +
            this.dfs(r + 1, c, grid) +
            this.dfs(r - 1, c, grid) +
            this.dfs(r, c + 1, grid) +
            this.dfs(r, c - 1, grid);
        return area;
    }

    isOutOfRange(index: number, length: number) {
        return index < 0 || index >= length;
    }
}
