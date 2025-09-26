import {ListMap} from "../src";


describe("ListMap", () => {
    it('should initialize entries with the constructor', () => {
        const map = new ListMap([[1, 'test'], [2, 'test2'], [3, 'test3']]);
        expect(map).toBeInstanceOf(ListMap);
        expect(map.size()).toBe(3);
    });

    it('should add an entry to the map', () => {
        const map = new ListMap([[1, 'test'], [2, 'test2']]);
        expect(map.size()).toBe(2);
        map.set(3, 'test3');
        expect(map.size()).toBe(3);
        expect(map.get(3)).toBe('test3');
    });

    it('should update an existing entry', () => {
        const map = new ListMap([[1, 'test'], [2, 'test2']]);
        map.set(2, 'updated');
        expect(map.get(2)).toBe('updated');
        expect(map.size()).toBe(2);
    });

    it('should push an entry to the map', () => {
        const map = new ListMap([[1, 'test'], [2, 'test2']]);
        map.push(3, 'test3');
        expect(map.get(3)).toBe('test3');
        const array = map.toArray();
        expect(array.length).toBe(3);
        expect(array[2]).toStrictEqual([3, 'test3']);
    });

    it('should push an existing entry to the tail of the map', () => {
        const map = new ListMap([[3, 'test3'], [1, 'test'], [2, 'test2']]);
        map.push(3, 'updated');
        expect(map.get(3)).toBe('updated');
        const array = map.toArray();
        expect(array.length).toBe(3);
        expect(array[0]).toStrictEqual([1, 'test']);
        expect(array[2]).toStrictEqual([3, 'updated']);
    });

    it('should unshift an entry to the map', () => {
        const map = new ListMap([[1, 'test'], [2, 'test2']]);
        map.unshift(0, 'test0');
        expect(map.size()).toBe(3);
        expect(map.get(0)).toBe('test0');
        const array = map.toArray();
        expect(array.length).toBe(3);
        expect(array[0]).toStrictEqual([0, 'test0']);
    });

    it('should unshift an existing entry to the head of the map', () => {
        const map = new ListMap([[2, 'test2'], [3, 'test3'], [1, 'test']]);
        map.unshift(1, 'updated');
        expect(map.get(1)).toBe('updated');
        const array = map.toArray();
        expect(array.length).toBe(3);
        expect(array[0]).toStrictEqual([1, 'updated']);
        expect(array[2]).toStrictEqual([3, 'test3']);
    });

    it('should get an entry', () => {
        const map = new ListMap([[1, 'test'], [2, 'test2']]);
        expect(map.get(1)).toBe('test');
    });

    it('should tell if an entry is in the map', () => {
        const map = new ListMap([[1, 'test'], [2, 'test2']]);
        expect(map.has(1)).toBe(true);
        expect(map.has(3)).toBe(false);
    });

    it('should properly delete an entry in the map', () => {
        const map = new ListMap([[1, 'test'], [2, 'test2'], [3, 'test3']]);
        map.delete(2);
        expect(map.size()).toBe(2);
        const array = map.toArray();
        expect(array.length).toBe(2);
        expect(array[0]).toStrictEqual([1, 'test']);
        expect(array[1]).toStrictEqual([3, 'test3']);
        map.delete(1);
        expect(map.size()).toBe(1);
        const array2 = map.toArray();
        expect(array2.length).toBe(1);
        expect(array2[0]).toStrictEqual([3, 'test3']);
        map.delete(3);
        expect(map.size()).toBe(0);
        const array3 = map.toArray();
        expect(array3.length).toBe(0);
    });

    it('should properly clear a map', () => {
        const map = new ListMap([[1, 'test'], [2, 'test2']]);
        expect(map.size()).toBe(2);
        map.clear();
        expect(map.size()).toBe(0);
        const array = map.toArray();
        expect(array.length).toBe(0);
    });

    it('should get the head of a map', () => {
        const map = new ListMap([[1, 'test'], [2, 'test2'], [3, 'test3']]);
        const [key, value] = map.first()!;
        expect(key).toBe(1);
        expect(value).toBe('test');
        map.clear();
        expect(map.first()).toBe(undefined);
    });

    it('should get the tail of a map', () => {
        const map = new ListMap([[1, 'test'], [2, 'test2'], [3, 'test3']]);
        const [key, value] = map.last()!;
        expect(key).toBe(3);
        expect(value).toBe('test3');
        map.clear();
        expect(map.last()).toBe(undefined);
    });

    it('should get an entry at a specific index', () => {
        const map = new ListMap([[1, 'test'], [2, 'test2'], [3, 'test3']]);
        const [key, value] = map.at(1)!;
        expect(key).toBe(2);
        expect(value).toBe('test2');
    });

    it('should get an entry at a negative index', () => {
        const map = new ListMap([[1, 'test'], [2, 'test2'], [3, 'test3']]);
        const [key, value] = map.at(-1)!;
        expect(key).toBe(3);
        expect(value).toBe('test3');
    })

    it('should pop from the map', () => {
        const map = new ListMap([[1, 'test'], [2, 'test2'], [3, 'test3']]);
        const [key, value] = map.pop()!;
        expect(key).toBe(3);
        expect(value).toBe('test3');
        expect(map.toArray().length).toBe(2);
        map.clear();
        expect(map.pop()).toBe(undefined);
    });

    it('should shift from the map', () => {
        const map = new ListMap([[1, 'test'], [2, 'test2'], [3, 'test3']]);
        const [key, value] = map.shift()!;
        expect(key).toBe(1);
        expect(value).toBe('test');
        expect(map.toArray().length).toBe(2);
        map.clear();
        expect(map.shift()).toBe(undefined);
    });

    it('should move an entry to the front', () => {
        const map = new ListMap([[2, 'test2'], [3, 'test3'], [1, 'test']]);
        map.moveToFront(1);
        const array = map.toArray();
        expect(array.length).toBe(3);
        expect(array[0]).toStrictEqual([1, 'test']);
    });

    it('should move an entry to the back', () => {
        const map = new ListMap([[3, 'test3'], [1, 'test'], [2, 'test2']]);
        map.moveToBack(3);
        const array = map.toArray();
        expect(array.length).toBe(3);
        expect(array[2]).toStrictEqual([3, 'test3']);
    });

    it('should insert an entry before another entry', () => {
        const map = new ListMap([[1, 'test'], [3, 'test3'], [4, 'test4']]);
        map.insertBefore(3, 2, 'test2');
        const array = map.toArray();
        expect(array.length).toBe(4);
        expect(array[0]).toStrictEqual([1, 'test']);
        expect(array[1]).toStrictEqual([2, 'test2']);
        expect(array[2]).toStrictEqual([3, 'test3']);
        expect(array[3]).toStrictEqual([4, 'test4']);
    });

    it('should insert before the head', () => {
        const map = new ListMap([[1, 'test'], [2, 'test2'], [3, 'test3']]);
        map.insertBefore(1, 0, 'test0');
        const array = map.toArray();
        expect(array.length).toBe(4);
        expect(array[0]).toStrictEqual([0, 'test0']);
        expect(array[1]).toStrictEqual([1, 'test']);
        expect(array[2]).toStrictEqual([2, 'test2']);
        expect(array[3]).toStrictEqual([3, 'test3']);
    });

    it('should insert after another entry', () => {
        const map = new ListMap([[1, 'test'], [3, 'test3'], [4, 'test4']]);
        map.insertAfter(1, 2, 'test2');
        const array = map.toArray();
        expect(array.length).toBe(4);
        expect(array[0]).toStrictEqual([1, 'test']);
        expect(array[1]).toStrictEqual([2, 'test2']);
        expect(array[2]).toStrictEqual([3, 'test3']);
        expect(array[3]).toStrictEqual([4, 'test4']);
    });

    it('should insert after the tail', () => {
        const map = new ListMap([[1, 'test'], [2, 'test2'], [3, 'test3']]);
        map.insertAfter(3, 4, 'test4');
        const array = map.toArray();
        expect(array.length).toBe(4);
        expect(array[0]).toStrictEqual([1, 'test']);
        expect(array[1]).toStrictEqual([2, 'test2']);
        expect(array[2]).toStrictEqual([3, 'test3']);
        expect(array[3]).toStrictEqual([4, 'test4']);
    });

    it('should swap adjacent entries, where a is before b', () => {
        const map = new ListMap([[1, 'test'], [3, 'test3'], [2, 'test2'], [4, 'test4']]);
        map.swap(3, 2);
        const array = map.toArray();
        expect(array.length).toBe(4);
        expect(array[0]).toStrictEqual([1, 'test']);
        expect(array[1]).toStrictEqual([2, 'test2']);
        expect(array[2]).toStrictEqual([3, 'test3']);
        expect(array[3]).toStrictEqual([4, 'test4']);
    });

    it('should swap adjacent entries, where a is after b', () => {
        const map = new ListMap([[1, 'test'], [3, 'test3'], [2, 'test2'], [4, 'test4']]);
        map.swap(2, 3);
        const array = map.toArray();
        expect(array.length).toBe(4);
        expect(array[0]).toStrictEqual([1, 'test']);
        expect(array[1]).toStrictEqual([2, 'test2']);
        expect(array[2]).toStrictEqual([3, 'test3']);
        expect(array[3]).toStrictEqual([4, 'test4']);
    });

    it('should swap non-adjacent entries where a is before b', () => {
        const map = new ListMap([[1, 'test'], [3, 'test3'], [4, 'test4'], [2, 'test2'], [5, 'test5']]);
        map.swap(3, 2);
        map.swap(3, 4);
        const array = map.toArray();
        expect(array.length).toBe(5);
        expect(array[0]).toStrictEqual([1, 'test']);
        expect(array[1]).toStrictEqual([2, 'test2']);
        expect(array[2]).toStrictEqual([3, 'test3']);
        expect(array[3]).toStrictEqual([4, 'test4']);
        expect(array[4]).toStrictEqual([5, 'test5']);
    });

    it('should swap non-adjacent entries where b is before a', () => {
        const map = new ListMap([[1, 'test'], [3, 'test3'], [4, 'test4'], [2, 'test2'], [5, 'test5']]);
        map.swap(2, 3);
        map.swap(4, 3);
        const array = map.toArray();
        expect(array.length).toBe(5);
        expect(array[0]).toStrictEqual([1, 'test']);
        expect(array[1]).toStrictEqual([2, 'test2']);
        expect(array[2]).toStrictEqual([3, 'test3']);
        expect(array[3]).toStrictEqual([4, 'test4']);
        expect(array[4]).toStrictEqual([5, 'test5']);
    });

    it('should swap non-adjacent entries when one of them is the head', () => {
        const map = new ListMap([[3, 'test3'], [2, 'test2'], [1, 'test'], [4, 'test4'], [5, 'test5']]);
        map.swap(3, 1);
        const array = map.toArray();
        expect(array.length).toBe(5);
        expect(array[0]).toStrictEqual([1, 'test']);
        expect(array[1]).toStrictEqual([2, 'test2']);
        expect(array[2]).toStrictEqual([3, 'test3']);
        expect(array[3]).toStrictEqual([4, 'test4']);
        expect(array[4]).toStrictEqual([5, 'test5']);
    });

    it('should swap non-adjacent entries when one of them is the tail', () => {
        const map = new ListMap([[1, 'test'], [2, 'test2'], [5, 'test5'], [4, 'test4'], [3, 'test3']]);
        map.swap(3, 5);
        const array = map.toArray();
        expect(array.length).toBe(5);
        expect(array[0]).toStrictEqual([1, 'test']);
        expect(array[1]).toStrictEqual([2, 'test2']);
        expect(array[2]).toStrictEqual([3, 'test3']);
        expect(array[3]).toStrictEqual([4, 'test4']);
        expect(array[4]).toStrictEqual([5, 'test5']);
    });


    it('should get the keys from the map', () => {
        const map = new ListMap([[1, 'test'], [2, 'test2'], [3, 'test3']]);
        const array = [];
        for (const key of map.keys()) {
            array.push(key);
        }
        expect(array).toEqual([1, 2, 3]);
    });

    it('should get the values from the map', () => {
        const map = new ListMap([[1, 'test'], [2, 'test2'], [3, 'test3']]);
        const array = []
        for (const value of map.values()) {
            array.push(value);
        }
        expect(array).toEqual(['test', 'test2', 'test3']);
    });

    it('should sort the map', () => {
        const map = new ListMap([[3, 'test3'], [1, 'test'], [2, 'test2']]);
        map.sort((a, b) => a[0] - b[0]);
        const array = map.toArray();
        expect(array.length).toBe(3);
        expect(array[0]).toStrictEqual([1, 'test']);
        expect(array[1]).toStrictEqual([2, 'test2']);
        expect(array[2]).toStrictEqual([3, 'test3']);
    });

    it('should sort the map by keys', () => {
        const map = new ListMap([[3, 'test3'], [1, 'test1'], [2, 'test2']]);
        map.sortByKey();
        const array = map.toArray();
        expect(array.length).toBe(3);
        expect(array[0]).toStrictEqual([1, 'test1']);
        expect(array[1]).toStrictEqual([2, 'test2']);
        expect(array[2]).toStrictEqual([3, 'test3']);
    });

    it('should sort the map by values', () => {
        const map = new ListMap([[3, 'test3'], [1, 'test1'], [2, 'test2']]);
        map.sortByValue();
        const array = map.toArray();
        expect(array.length).toBe(3);
        expect(array[0]).toStrictEqual([1, 'test1']);
        expect(array[1]).toStrictEqual([2, 'test2']);
        expect(array[2]).toStrictEqual([3, 'test3']);
    });

    it('should sort an empty list', () => {
        const map = new ListMap<number, string>();
        map.sort((a, b) => a[0] - b[0]);
        const array = map.toArray();
        expect(array.length).toBe(0);
        expect(array).toEqual([]);
    });

    it('should sort a list with a single element', () => {
        const map = new ListMap([[1, 'test']]);
        map.sort((a, b) => a[0] - b[0]);
        const array = map.toArray();
        expect(array.length).toBe(1);
        expect(array[0]).toStrictEqual([1, 'test']);
    });

    it('should sort a list with two elements', () => {
        const map = new ListMap([[2, 'test2'], [1, 'test']]);
        map.sort((a, b) => a[0] - b[0]);
        const array = map.toArray();
        expect(array.length).toBe(2);
        expect(array[0]).toStrictEqual([1, 'test']);
        expect(array[1]).toStrictEqual([2, 'test2']);
    });

    it('should process forEach with thisArg', () => {
        const map = new ListMap([[1, 10], [2, 20], [3, 30]]);
        const ctx = {sum: 0};
        map.forEach(function (v) {
            this.sum += v;
        }, ctx);
        expect(ctx.sum).toBe(60);
    });

    it('should process forEach without thisArg', () => {
        const map = new ListMap([[1, 10], [2, 20], [3, 30]]);
        let sum = 0;
        map.forEach(function (v) {
            sum += v;
        });
        expect(sum).toBe(60);
    });

    it('should serialize to JSON nicely', () => {
        const map = new ListMap([[1, 'test'], [2, 'test2'], [3, 'test3']]);
        const json = map.toJSON();
        expect(json).toStrictEqual([
            {
                key: 1,
                value: 'test',
            },
            {
                key: 2,
                value: 'test2',
            },
            {
                key: 3,
                value: 'test3',
            }
        ]);
    });
})