class Solution {
    /**
     * @param {string[]} tokens
     * @return {number}
     */
    evalRPN(tokens: string[]): number {
        let stack = [];
        let res: number;
        let opsSet = new Set(["+", "-", "/", "*"]);
        for (let token of tokens) {
            if (!opsSet.has(token)) {
                stack.push(Number(token));
                continue;
            }
            let first = stack.pop();
            let second = stack.pop();
            if (token === "*") {
                res = second * first;
            } else if (token === "+") {
                res = second + first;
            } else if (token === "-") {
                res = second - first;
            } else if (token === "/") {
                res = Math.trunc(second / first);
            }
            stack.push(res);
        }
        return stack.pop();
    }
}
