function mapIterator<T, U>(inner: Iterator<T>, f: (t: T) => U): IterableIterator<U> {
    return {
        next(): IteratorResult<U> {
            const n = inner.next()
            return n.done ? {value: undefined as any, done: true}
                : {value: f(n.value), done: false}
        },
        [Symbol.iterator]() {
            return this
        }
    }
}

interface ListMapNode<K, V> {
    key: K;
    value: V;
    prev?: K;
    next?: K;
}

export class ListMap<K, V> implements Iterable<[K, V]> {
    private nodes = new Map<K, ListMapNode<K, V>>();
    private head?: K;
    private tail?: K;

    public size() {
        return this.nodes.size;
    }

    constructor(entries?: Iterable<[K, V]>) {
        if (entries) {
            for (const [key, value] of entries) this.set(key, value);
        }
    }

    public set(key: K, value: V) {
        if (this.has(key)) {
            const node = this.nodes.get(key)!;
            node.value = value;
            this.nodes.set(key, node);
        } else {
            this.push(key, value);
        }
        return this;
    }

    public push(key: K, value: V) {
        if (this.has(key)) {
            this.delete(key);
        }
        if (this.head === undefined) {
            this.head = key;
        }
        const currentTail = this.tail !== undefined ? this.nodes.get(this.tail) : undefined;
        this.nodes.set(key, {key, value, prev: currentTail?.key});
        if (currentTail) {
            currentTail.next = key;
            this.nodes.set(currentTail.key, currentTail);
        }
        this.tail = key;
        return this;
    }

    public unshift(key: K, value: V) {
        if (this.has(key)) {
            this.delete(key);
        }
        const headNode = this.head !== undefined ? this.nodes.get(this.head) : undefined;
        const newNode: ListMapNode<K, V> = {
            key,
            value,
            next: headNode?.key
        }
        if (headNode) {
            headNode.prev = newNode.key;
            this.nodes.set(headNode.key, headNode);
        }
        this.nodes.set(newNode.key, newNode);
        this.head = newNode.key;
        if (this.tail === undefined) {
            this.tail = key;
        }
        return this;
    }

    public get(key: K) {
        return this.nodes.get(key)?.value;
    }

    public has(key: K) {
        return (this.nodes.has(key))
    }

    public delete(key: K) {
        const node = this.nodes.get(key);
        const prevNode = node?.prev !== undefined ? this.nodes.get(node.prev) : undefined;
        const nextNode = node?.next !== undefined ? this.nodes.get(node.next) : undefined;
        if (prevNode) {
            prevNode.next = nextNode?.key;
            this.nodes.set(prevNode.key, prevNode);
        }
        if (nextNode) {
            nextNode.prev = prevNode?.key
            this.nodes.set(nextNode.key, nextNode);
        }
        if (node?.key === this.head) {
            this.head = nextNode?.key;
        }
        if (node?.key === this.tail) {
            this.tail = prevNode?.key;
        }
        return this.nodes.delete(key);
    }

    public clear(): void {
        this.nodes.clear()
        this.head = undefined;
        this.tail = undefined;
    }

    public first(): [K, V] | undefined {
        const headNode = this.head !== undefined ? this.nodes.get(this.head) : undefined;
        if (headNode) {
            return [headNode.key, headNode.value];
        } else return undefined;
    }

    public last(): [K, V] | undefined {
        const tailNode = this.tail !== undefined ? this.nodes.get(this.tail) : undefined
        if (tailNode) {
            return [tailNode.key, tailNode.value];
        } else return undefined;
    }

    public at(index: number): [K, V] | undefined {
        if (index < 0) {
            index = this.size() + index;
        }
        if (index < 0 || index >= this.size()) {
            return undefined;
        }
        let currentNode = this.head !== undefined ? this.nodes.get(this.head) : undefined;
        for (let i = 0; i < index; i++) {
            currentNode = currentNode?.next !== undefined ? this.nodes.get(currentNode.next) : undefined;
        }
        if (currentNode) {
            return [currentNode.key, currentNode.value];
        } else return undefined;
    }

    public pop(): [K, V] | undefined {
        const tailNode = this.tail !== undefined ? this.nodes.get(this.tail) : undefined;
        if (tailNode) {
            const prevNode = tailNode.prev !== undefined ? this.nodes.get(tailNode.prev) : undefined;
            this.tail = prevNode?.key;
            if (!prevNode) {
                this.head = undefined;
            }
            this.nodes.delete(tailNode.key);
            return [tailNode.key, tailNode.value];
        } else return undefined;

    }

    public shift(): [K, V] | undefined {
        const headNode = this.head !== undefined ? this.nodes.get(this.head) : undefined;
        if (headNode) {
            const nextNode = headNode.next !== undefined ? this.nodes.get(headNode.next)
                : undefined;
            this.head = nextNode?.key;
            if (!nextNode) {
                this.tail = undefined;
            }
            this.nodes.delete(headNode.key);
            return [headNode.key, headNode.value];
        } else return undefined;
    }

    public moveToFront(key: K) {
        const node = this.nodes.get(key);
        if (node) {
            this.delete(node.key);
            this.unshift(node.key, node.value);
            return true;
        } else return false;
    }

    public moveToBack(key: K) {
        const node = this.nodes.get(key);
        if (node) {
            this.delete(node.key);
            this.push(node.key, node.value);
            return true;
        } else return false;
    }

    public insertBefore(targetKey: K, key: K, value: V) {
        const targetNode = this.nodes.get(targetKey);
        if (targetNode) {
            const prevNode = targetNode.prev !== undefined ? this.nodes.get(targetNode.prev)
                : undefined;
            const newNode: ListMapNode<K, V> = {
                key,
                value,
                prev: prevNode?.key,
                next: targetNode.key
            }
            this.nodes.set(key, newNode);
            if (prevNode) {
                prevNode.next = key;
                this.nodes.set(prevNode.key, prevNode);
            }
            targetNode.prev = newNode.key;
            this.nodes.set(targetNode.key, targetNode);
            if (newNode.prev === undefined) {
                this.head = key;
            }
            if (newNode.next === undefined) {
                this.tail = key;
            }
            return true;
        } else return false;
    }

    public insertAfter(targetKey: K, key: K, value: V) {
        const targetNode = this.nodes.get(targetKey);
        if (targetNode) {
            const nextNode = targetNode.next !== undefined ? this.nodes.get(targetNode.next)
                : undefined;
            const newNode: ListMapNode<K, V> = {
                key,
                value,
                prev: targetNode.key,
                next: nextNode?.key
            }
            this.nodes.set(key, newNode);
            if (nextNode) {
                nextNode.prev = key;
                this.nodes.set(nextNode.key, nextNode);
            }
            targetNode.next = newNode.key;
            this.nodes.set(targetNode.key, targetNode);
            if (newNode.prev === undefined) {
                this.head = key;
            }
            if (newNode.next === undefined) {
                this.tail = key;
            }
            return true;
        } else return false;
    }

    public swap(a: K, b: K) {
        if (a === b) {
            return true;
        } else {
            const nodeA = this.nodes.get(a);
            const nodeB = this.nodes.get(b);
            if (nodeA && nodeB) {

                const prevA = nodeA.prev !== undefined ? this.nodes.get(nodeA.prev) : undefined;
                const nextA = nodeA.next !== undefined ? this.nodes.get(nodeA.next) : undefined;
                const prevB = nodeB.prev !== undefined ? this.nodes.get(nodeB.prev) : undefined;
                const nextB = nodeB.next !== undefined ? this.nodes.get(nodeB.next) : undefined;

                if (nodeA.next === nodeB.key && nodeB.prev === nodeA.key) {
                    if (prevA) {
                        prevA.next = nodeB.key;
                        this.nodes.set(prevA.key, prevA);
                    } else {
                        this.head = nodeB.key;
                    }
                    nodeB.prev = prevA?.key;
                    nodeB.next = nodeA.key;
                    nodeA.prev = nodeB.key;
                    nodeA.next = nextB?.key;
                    this.nodes.set(nodeB.key, nodeB);
                    this.nodes.set(nodeA.key, nodeA);
                    if (nextB) {
                        nextB.prev = nodeA.key;
                        this.nodes.set(nextB.key, nextB);
                    } else {
                        this.tail = nodeA.key;
                    }
                } else if (nodeA.prev === nodeB.key && nodeB.next === nodeA.key) {
                    if (prevB) {
                        prevB.next = nodeA.key;
                        this.nodes.set(prevB.key, prevB);
                    } else {
                        this.head = nodeA.key;
                    }
                    nodeA.prev = prevB?.key;
                    nodeA.next = nodeB.key;
                    nodeB.prev = nodeA.key;
                    nodeB.next = nextA?.key;
                    this.nodes.set(nodeA.key, nodeA);
                    this.nodes.set(nodeB.key, nodeB);
                    if (nextA) {
                        nextA.prev = nodeB.key;
                        this.nodes.set(nextA.key, nextA);
                    } else {
                        this.tail = nodeB.key;
                    }
                } else {
                    if (prevA) {
                        prevA.next = nodeB.key;
                        this.nodes.set(prevA.key, prevA);
                    }
                    if (nextA) {
                        nextA.prev = nodeB.key;
                        this.nodes.set(nextA.key, nextA);
                    }
                    if (prevB) {
                        prevB.next = nodeA.key;
                        this.nodes.set(prevB.key, prevB);
                    }
                    if (nextB) {
                        nextB.prev = nodeA.key;
                        this.nodes.set(nextB.key, nextB);
                    }
                    nodeA.prev = prevB?.key;
                    nodeA.next = nextB?.key;
                    nodeB.prev = prevA?.key;
                    nodeB.next = nextA?.key;
                    this.nodes.set(nodeA.key, nodeA);
                    this.nodes.set(nodeB.key, nodeB);
                    if (nodeA.prev === undefined) {
                        this.head = nodeA.key;
                    }
                    if (nodeA.next === undefined) {
                        this.tail = nodeA.key;
                    }
                    if (nodeB.prev === undefined) {
                        this.head = nodeB.key;
                    }
                    if (nodeB.next === undefined) {
                        this.tail = nodeB.key;
                    }
                }
                return true;
            } else return false;
        }
    }

    * entries(): IterableIterator<[K, V]> {
        let currentNode = this.head !== undefined ? this.nodes.get(this.head) : undefined;
        while (currentNode) {
            yield [currentNode.key, currentNode.value];
            currentNode = currentNode?.next !== undefined ? this.nodes.get(currentNode.next) : undefined;
        }
    }

    [Symbol.iterator]() {
        return this.entries()
    }

    public keys(): IterableIterator<K> {
        return mapIterator(this.entries(), ([key]) => key)
    }

    public values(): IterableIterator<V> {
        return mapIterator(this.entries(), ([, v]) => v)
    }

    public forEach<T>(
        f: (this: T, v: V, k: K, m: this) => void, thisArg?: T): void {
        for (const [k, v] of this.entries()) {
            f.call(thisArg as T, v, k, this);
        }
    }


    public toArray(): [K, V][] {
        const array: [K, V][] = [];
        for (const [k, v] of this.entries()) {
            array.push([k, v]);
        }
        return array;
    }

    public toJSON(): { key: K, value: V }[] {
        const array: { key: K, value: V }[] = [];
        for (const [k, v] of this.entries()) {
            array.push({key: k, value: v});
        }
        return array;
    }

}