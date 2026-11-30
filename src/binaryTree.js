class TreeNode {
    constructor(value) {
        this.value = value;
        this.left = null;
        this.right = null;
    }
}

class BinaryTree {
    constructor(rootValue = null) {
        this.root = rootValue === null
            ? null
            : new TreeNode(rootValue);
    }

    // Добавление левого потомка
    addLeft(parent, value) {
        if (!parent) {
            throw new Error('Родительский узел не найден');
        }

        parent.left = new TreeNode(value);

        return parent.left;
    }

    // Добавление правого потомка
    addRight(parent, value) {
        if (!parent) {
            throw new Error('Родительский узел не найден');
        }

        parent.right = new TreeNode(value);

        return parent.right;
    }
}

module.exports = {
    TreeNode,
    BinaryTree
};