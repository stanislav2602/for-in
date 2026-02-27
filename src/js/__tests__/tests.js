import orderByProps from '../app';

test ('sorting specified order', () => {
    const obj = {name: 'мечник', health: 10, level: 2, attack: 80, defence: 40};
    const result = orderByProps(obj, ['name', 'level']);

    expect(result).toEqual([
        {key: "name", value: "мечник"},
        {key: "level", value: 2},
        {key: "attack", value: 80},
        {key: "defence", value: 40},
        {key: "health", value: 10}
    ]);
});

test ('alphabetical order', () => {
    const obj = {name: 'мечник', health: 10, level: 2, attack: 80, defence: 40};
    const result = orderByProps(obj, ['name']);

    expect(result[1].key).toBe('attack');
    expect(result[2].key).toBe('defence');
    expect(result[3].key).toBe('health');
    expect(result[4].key).toBe('level');
});

test ('processing an empty array', () => {
    const obj = { c: 3, a: 1, b: 2 };
    const result = orderByProps(obj, []);

    expect(result).toEqual([
        { key: 'a', value: 1 },
        { key: 'b', value: 2 },
        { key: 'c', value: 3 },
    ]);
});

test ('ignoring nonexistent keys', () => {
    const obj = { name: 'мечник', health: 10 };
    const result = orderByProps(obj, ['invalid', 'name', 'nonexistent']);

  expect(result).toEqual([
    { key: 'name', value: 'мечник' },
    { key: 'health', value: 10 },
  ]);
});

test ('empty object', () => {
    const result = orderByProps({}, ['name', 'level']);
    expect(result).toEqual([]);
});