import {describe, it} from 'node:test';
import assert from 'node:assert/strict';
import {filterRoomsByPeople} from '../src/rooms.js';

const rooms = [{capacity: 6}, {capacity: 10}, {capacity: 20}];
const capacities = (input) => filterRoomsByPeople(rooms, input).rooms.map((room) => room.capacity);

describe('filterRoomsByPeople', () => {
  it('keeps rooms that hold at least the given number of people', () => {
    assert.deepEqual(capacities('8'), [10, 20]);
    assert.deepEqual(capacities(' 10 '), [10, 20]);
    assert.deepEqual(capacities('21'), []);
  });

  it('keeps every room when the input is empty', () => {
    assert.deepEqual(filterRoomsByPeople(rooms, '  '), {rooms, error: ''});
  });

  it('reports invalid input and still keeps every room', () => {
    for (const input of ['-1', '0', 'abc', '8.5', '8 người', '1e1']) {
      const result = filterRoomsByPeople(rooms, input);
      assert.ok(result.error, input);
      assert.equal(result.rooms, rooms);
    }
  });
});
