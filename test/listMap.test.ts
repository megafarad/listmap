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

    it('should get the index of a key', () => {
        const map = new ListMap([[1, 'test'], [2, 'test2'], [3, 'test3']]);
        expect(map.indexOfKey(3)).toBe(2);
    });

    it('should return -1 if the key is not in the map', () => {
        const map = new ListMap([[1, 'test'], [2, 'test2'], [3, 'test3']]);
        expect(map.indexOfKey(4)).toBe(-1);
    });

    it('should return the nth key', () => {
        const map = new ListMap([[1, 'test'], [2, 'test2'], [3, 'test3']]);
        expect(map.nthKey(1)).toBe(2);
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

    it('should map values', () => {
        const map = new ListMap([[1, 'test'], [2, 'test2'], [3, 'test3']]);
        const newMap = map.mapValues(v => v.toUpperCase());
        expect(newMap.size()).toBe(3);
        expect(newMap.get(1)).toBe('TEST');
        expect(newMap.get(2)).toBe('TEST2');
        expect(newMap.get(3)).toBe('TEST3');
    });

    it('should filter entries', () => {
        const map = new ListMap([[1, 'test'], [2, 'test2'], [3, 'test3']]);
        const newMap = map.filter((_, k) => k >= 2);
        expect(newMap.size()).toBe(2);
        expect(newMap.get(2)).toBe('test2');
        expect(newMap.get(3)).toBe('test3');
    });

    it('should reduce a list', () => {
        const map = new ListMap([[1, 'test'], [2, 'test2'], [3, 'test3']]);
        const sum = map.reduce((acc, v) => acc + v.length, 0);
        expect(sum).toBe(14);
    });

    it('should concatenate two lists', () => {
        const map1 = new ListMap([[1, 'test'], [2, 'test2'], [3, 'test3']]);
        const map2 = new ListMap([[4, 'test4'], [5, 'test5'], [6, 'test6']]);
        const map3 = map1.concat(map2);
        expect(map3.size()).toBe(6);
        expect(map3.get(1)).toBe('test');
        expect(map3.get(2)).toBe('test2');
        expect(map3.get(3)).toBe('test3');
        expect(map3.get(4)).toBe('test4');
        expect(map3.get(5)).toBe('test5');
        expect(map3.get(6)).toBe('test6');
    });

    it('should concatenate two lists with the same key', () => {
        const map1 = new ListMap([[1, 'test'], [2, 'test2'], [3, 'test3'], [4, 'test4'], [5, 'test5'], [6, 'test6']]);
        const map2 = new ListMap([[1, 'test7'], [2, 'test8'], [3, 'test9']]);
        const moved = map1.concat(map2, {moveExisting: true});
        expect(moved.size()).toBe(6);
        const movedArray = moved.toArray();
        expect(movedArray[0]).toStrictEqual([4, 'test4']);
        expect(movedArray[1]).toStrictEqual([5, 'test5']);
        expect(movedArray[2]).toStrictEqual([6, 'test6']);
        expect(movedArray[3]).toStrictEqual([1, 'test7']);
        expect(movedArray[4]).toStrictEqual([2, 'test8']);
        expect(movedArray[5]).toStrictEqual([3, 'test9']);

        const notMoved = map1.concat(map2, {moveExisting: false});
        expect(notMoved.size()).toBe(6);
        const notMovedArray = notMoved.toArray();
        expect(notMovedArray[0]).toStrictEqual([1, 'test7']);
        expect(notMovedArray[1]).toStrictEqual([2, 'test8']);
        expect(notMovedArray[2]).toStrictEqual([3, 'test9']);
        expect(notMovedArray[3]).toStrictEqual([4, 'test4']);
        expect(notMovedArray[4]).toStrictEqual([5, 'test5']);
        expect(notMovedArray[5]).toStrictEqual([6, 'test6']);
    });

    it('should clone a list', () => {
        const map = new ListMap([[1, 'test'], [2, 'test2'], [3, 'test3']]);
        const clone = map.clone();
        expect(clone.size()).toBe(3);
        expect(map.toArray()).toStrictEqual(clone.toArray());
    });

    it('should report a two of the same lists as equal', () => {
        const map1 = new ListMap([[1, 'test'], [2, 'test2'], [3, 'test3']]);
        const map2 = new ListMap([[1, 'test'], [2, 'test2'], [3, 'test3']]);
        expect(map1.equals(map2)).toBe(true);
    });

    it('should report two lists with different keys as unequal', () => {
        const map1 = new ListMap([[1, 'test'], [2, 'test2'], [3, 'test3']]);
        const map2 = new ListMap([[1, 'test'], [2, 'test2'], [4, 'test4']]);
        expect(map1.equals(map2)).toBe(false);
    });

    it('should report two lists with different values as unequal', () => {
        const map1 = new ListMap([[1, 'test'], [2, 'test2'], [3, 'test3']]);
        const map2 = new ListMap([[1, 'test'], [2, 'test2'], [3, 'test4']]);
        expect(map1.equals(map2)).toBe(false);
    });

    it('should report two lists with different lengths as unequal', () => {
        const map1 = new ListMap([[1, 'test'], [2, 'test2'], [3, 'test3']]);
        const map2 = new ListMap([[1, 'test'], [2, 'test2']]);
        expect(map1.equals(map2)).toBe(false);
    });

    it('should set all entries', () => {
        const map = new ListMap([[1, 'test'], [2, 'test2'], [3, 'test3']]);
        map.setAll([[4, 'test4'], [5, 'test5'], [6, 'test6']]);
        expect(map.size()).toBe(6);
        const array = map.toArray();
        expect(array[0]).toStrictEqual([1, 'test']);
        expect(array[1]).toStrictEqual([2, 'test2']);
        expect(array[2]).toStrictEqual([3, 'test3']);
        expect(array[3]).toStrictEqual([4, 'test4']);
        expect(array[4]).toStrictEqual([5, 'test5']);
        expect(array[5]).toStrictEqual([6, 'test6']);

        map.setAll([[1, 'test7'], [2, 'test8'], [3, 'test9']]);
        expect(map.size()).toBe(6);
        const array2 = map.toArray();
        expect(array2[0]).toStrictEqual([1, 'test7']);
        expect(array2[1]).toStrictEqual([2, 'test8']);
        expect(array2[2]).toStrictEqual([3, 'test9']);
        expect(array2[3]).toStrictEqual([4, 'test4']);
        expect(array2[4]).toStrictEqual([5, 'test5']);
        expect(array2[5]).toStrictEqual([6, 'test6']);
    });

    it('should delete all keys', () => {
        const map = new ListMap([[1, 'test'], [2, 'test2'], [3, 'test3'], [4, 'test4'], [5, 'test5'], [6, 'test6'] ]);
        expect(map.deleteAll([1, 2, 3])).toBe(3);
        expect(map.size()).toBe(3);
        const array = map.toArray();
        expect(array[0]).toStrictEqual([4, 'test4']);
        expect(array[1]).toStrictEqual([5, 'test5']);
        expect(array[2]).toStrictEqual([6, 'test6']);
    });

    it('should update a value', () => {
        const map = new ListMap([[1, 'test'], [2, 'test2'], [3, 'test3']]);
        map.update(1, (v) => v.toUpperCase());
        expect(map.get(1)).toBe('TEST');
    });

    it('should ensure a value for a key is set IF it does not exist', () => {
        const map = new ListMap([[1, 'test'], [2, 'test2'], [3, 'test3']]);
        map.ensure(4, () => 'test4');
        expect(map.get(4)).toBe('test4');
        map.ensure(4, () => 'test5');
        expect(map.get(4)).toBe('test4');
    });

    it('should sort a large list', () => {
        const map = new ListMap<number, number>();
        for (let i = 1; i <= 100_000; i++) {
            map.set(i, getRandomInt(0, 100000));
        }
        map.sortByValue();
        const array = map.toArray();
        expect(array.length).toBe(100_000);

        for (let i = 0; i < 100_000 - 1; i++) {
            expect(array[i][1]).toBeLessThanOrEqual(array[i + 1][1]);
        }

    });
});

function getRandomInt(min: number, max: number) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min;
}