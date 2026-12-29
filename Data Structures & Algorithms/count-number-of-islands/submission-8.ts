class Solution {
    /**
     * @param {character[][]} grid
     * @return {number}
     */
    numIslands(grid: string[][]): number {
        if (grid.length === 0) return 0;
        let rowLength = grid.length;
        let colLength = grid[0].length;
        let count = 0;
        for (let r = 0; r < rowLength; r++) {
            for (let c = 0; c < colLength; c++) {
                if (grid[r][c] === "1") {
                    count++;
                    this.dfs(r, c, grid);
                }
            }
        }
        return count;
    }

    dfs(r: number, c: number, grid: string[][]) {
        if (
            this.isOutOfRange(r, grid.length) ||
            this.isOutOfRange(c, grid[0].length) ||
            grid[r][c] === "0"
        ) {
            return;
        }

        grid[r][c] = "0";
        this.dfs(r + 1, c, grid);
        this.dfs(r - 1, c, grid);
        this.dfs(r, c + 1, grid);
        this.dfs(r, c - 1, grid);
    }

    isOutOfRange(index: number, length: number) {
        return index < 0 || index >= length;
    } 
}
