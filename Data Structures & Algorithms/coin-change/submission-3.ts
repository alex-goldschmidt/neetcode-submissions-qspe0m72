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
        let result = this.dfs(amount, coins);
        return result === Infinity ? -1 : result;
    }

    dfs(remainingAmount: number, coins: number[]): number {
        if (remainingAmount === 0) return 0;
        if (remainingAmount < 0) return Infinity;
        if (this.cache.has(remainingAmount)) {
            return this.cache.get(remainingAmount);
        }

        let minCoins = Infinity;
        for (let coin of coins) {
            let nextAmount = remainingAmount - coin;
            let nextCoinsRemaining = this.dfs(nextAmount, coins);
            minCoins = Math.min(minCoins, 1 + nextCoinsRemaining);
        }

        this.cache.set(remainingAmount, minCoins);
        return minCoins;
    }
}
