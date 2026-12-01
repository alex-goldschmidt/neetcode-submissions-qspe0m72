class Solution {
    /**
     * @param {number[]} coins
     * @param {number} amount
     * @return {number}
     */
    cache: Map<number, number>;
    constructor() {
        this.cache = new Map<number, number>();
    }
    coinChange(coins: number[], amount: number): number {
        this.cache.clear();
        let val = this.dfs(amount, coins);
        return val === Infinity ? -1: val;
    }

    dfs(remainingAmount: number, coins: number[]): number {
        if (remainingAmount === 0) return 0;
        if (remainingAmount < 0) return Infinity;
        if (this.cache.has(remainingAmount)) {
            return this.cache.get(remainingAmount);
        }

        let minCoinsNeeded = Infinity;
        for (let coin of coins) {
            let nextAmount = remainingAmount - coin;
            let nextCoinsNeeded = this.dfs(nextAmount, coins);
            minCoinsNeeded = Math.min(minCoinsNeeded, 1 + nextCoinsNeeded);
        }

        this.cache.set(remainingAmount, minCoinsNeeded);
        return minCoinsNeeded;
    }
}
