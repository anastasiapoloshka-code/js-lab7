const test = require('node:test');
const assert = require('node:assert/strict');

const { BinaryTree } = require('../src/binaryTree');

const {
    bfs,
    dfsPreorder,
    dfsInorder,
    dfsPostorder
} = require('../src/traversals');

// Создание тестового дерева
function createTree() {
    const tree = new BinaryTree(1);

    const node2 = tree.addLeft(tree.root, 2);
    const node3 = tree.addRight(tree.root, 3);

    tree.addLeft(node2, 4);
    tree.addRight(node2, 5);

    tree.addLeft(node3, 6);
    tree.addRight(node3, 7);

    return tree;
}

// 1. BFS
test('BFS — обход в ширину', () => {
    const tree = createTree();

    assert.deepEqual(
        bfs(tree.root),
        [1, 2, 3, 4, 5, 6, 7]
    );
});

// 2. DFS Preorder
test('DFS Preorder — прямой обход', () => {
    const tree = createTree();

    assert.deepEqual(
        dfsPreorder(tree.root),
        [1, 2, 4, 5, 3, 6, 7]
    );
});

// 3. DFS Inorder
test('DFS Inorder — симметричный обход', () => {
    const tree = createTree();

    assert.deepEqual(
        dfsInorder(tree.root),
        [4, 2, 5, 1, 6, 3, 7]
    );
});

// 4. DFS Postorder
test('DFS Postorder — обратный обход', () => {
    const tree = createTree();

    assert.deepEqual(
        dfsPostorder(tree.root),
        [4, 5, 2, 6, 7, 3, 1]
    );
});

// 5. Пустое дерево
test('Обход пустого дерева', () => {
    assert.deepEqual(bfs(null), []);
    assert.deepEqual(dfsPreorder(null), []);
    assert.deepEqual(dfsInorder(null), []);
    assert.deepEqual(dfsPostorder(null), []);
});

// 6. Дерево из одного узла
test('Обход дерева из одного узла', () => {
    const tree = new BinaryTree(10);

    assert.deepEqual(bfs(tree.root), [10]);
    assert.deepEqual(dfsPreorder(tree.root), [10]);
    assert.deepEqual(dfsInorder(tree.root), [10]);
    assert.deepEqual(dfsPostorder(tree.root), [10]);
});

// 7. Дерево с левыми потомками
test('Дерево с левыми потомками', () => {
    const tree = new BinaryTree(1);

    const node2 = tree.addLeft(tree.root, 2);
    tree.addLeft(node2, 3);

    assert.deepEqual(
        bfs(tree.root),
        [1, 2, 3]
    );

    assert.deepEqual(
        dfsPreorder(tree.root),
        [1, 2, 3]
    );

    assert.deepEqual(
        dfsInorder(tree.root),
        [3, 2, 1]
    );

    assert.deepEqual(
        dfsPostorder(tree.root),
        [3, 2, 1]
    );
});

// 8. Дерево с правыми потомками
test('Дерево с правыми потомками', () => {
    const tree = new BinaryTree(1);

    const node2 = tree.addRight(tree.root, 2);
    tree.addRight(node2, 3);

    assert.deepEqual(
        bfs(tree.root),
        [1, 2, 3]
    );

    assert.deepEqual(
        dfsPreorder(tree.root),
        [1, 2, 3]
    );

    assert.deepEqual(
        dfsInorder(tree.root),
        [1, 2, 3]
    );

    assert.deepEqual(
        dfsPostorder(tree.root),
        [3, 2, 1]
    );
});