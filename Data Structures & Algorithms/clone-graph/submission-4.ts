/**
 * // Definition for a Node.
 * class Node {
 *     constructor(val = 0, neighbors = []) {
 *       this.val = val;
 *       this.neighbors = neighbors;
 *     }
 * }
 */

class Solution {
    /**
     * @param {Node} node
     * @return {Node}
     */
    cloneGraph(node: Node | null): Node {
        if (!node) return null;

        let queue = [node];
        let clones = new Map<Node, Node>();
        clones.set(node, new Node(node.val));
        while (queue.length > 0) {
            let curr = queue.shift();
            for (let neighbor of curr.neighbors) {
                if (!clones.has(neighbor)) {
                    queue.push(neighbor);
                    clones.set(neighbor, new Node(neighbor.val));
                }

                let currentClone = clones.get(curr);
                let neighborClone = clones.get(neighbor);

                currentClone.neighbors.push(neighborClone);
            }
        }

        let deepCopy = clones.get(node);
        return deepCopy;
    }
}
