class Solution {
    /**
     * @param {character[][]} grid
     * @return {number}
     */
    numIslands(grid: string[][]): number {
        let count = 0;
        if (grid.length === 0) return 0;
        let rowLength = grid.length;
        let colLength = grid[0].length;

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

    dfs(r: number, c: number, grid: string[][]): void {
        if (
            this.isOutOfBounds(r, grid.length) ||
            this.isOutOfBounds(c, grid[0].length) ||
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

    isOutOfBounds(index: number, length: number) {
        return index < 0 || index >= length;
    }
}
