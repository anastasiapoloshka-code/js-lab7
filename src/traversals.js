// 1. BFS — обход в ширину
function bfs(root) {
    if (!root) return [];

    const result = [];
    const queue = [root];
    let index = 0;

    while (index < queue.length) {
        const node = queue[index++];

        result.push(node.value);

        if (node.left) {
            queue.push(node.left);
        }

        if (node.right) {
            queue.push(node.right);
        }
    }

    return result;
}

// 2. DFS Preorder — корень, левый, правый
function dfsPreorder(root) {
    if (!root) return [];

    const result = [];
    const stack = [root];

    while (stack.length > 0) {
        const node = stack.pop();

        result.push(node.value);

        // Сначала правый, затем левый
        if (node.right) {
            stack.push(node.right);
        }

        if (node.left) {
            stack.push(node.left);
        }
    }

    return result;
}

// 3. DFS Inorder — левый, корень, правый
function dfsInorder(root) {
    const result = [];
    const stack = [];

    let current = root;

    while (current || stack.length > 0) {
        while (current) {
            stack.push(current);
            current = current.left;
        }

        current = stack.pop();

        result.push(current.value);

        current = current.right;
    }

    return result;
}

// 4. DFS Postorder — левый, правый, корень
function dfsPostorder(root) {
    if (!root) return [];

    const result = [];
    const stack = [];
    let current = root;
    let lastVisited = null;

    while (current || stack.length > 0) {
        if (current) {
            stack.push(current);
            current = current.left;
        } else {
            const peek = stack[stack.length - 1];

            if (peek.right && lastVisited !== peek.right) {
                current = peek.right;
            } else {
                result.push(peek.value);
                lastVisited = stack.pop();
            }
        }
    }

    return result;
}

module.exports = {
    bfs,
    dfsPreorder,
    dfsInorder,
    dfsPostorder
};