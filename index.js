const { BinaryTree } = require('./src/binaryTree');

console.log('Лабораторная работа №7');
console.log('Обходы бинарного дерева');

// Создаём дерево
const tree = new BinaryTree(1);

// Первый уровень
const node2 = tree.addLeft(tree.root, 2);
const node3 = tree.addRight(tree.root, 3);

// Второй уровень
tree.addLeft(node2, 4);
tree.addRight(node2, 5);

tree.addLeft(node3, 6);
tree.addRight(node3, 7);

console.log('\nКорень дерева:', tree.root.value);
console.log('Левый потомок:', tree.root.left.value);
console.log('Правый потомок:', tree.root.right.value);
console.log('\nДерево успешно создано!');

// Подключаем алгоритмы обхода
const {
    bfs,
    dfsPreorder,
    dfsInorder,
    dfsPostorder
} = require('./src/traversals');

console.log('\nОбходы дерева:');

console.log('BFS:', bfs(tree.root));

console.log('DFS Preorder:', dfsPreorder(tree.root));

console.log('DFS Inorder:', dfsInorder(tree.root));

console.log('DFS Postorder:', dfsPostorder(tree.root));