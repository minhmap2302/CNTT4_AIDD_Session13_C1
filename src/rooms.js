export function filterRoomsByPeople(rooms, input) {
  const text = input.trim();
  if (text === '') return {rooms, error: ''};
  if (!/^\d+$/.test(text) || Number(text) < 1) {
    return {rooms, error: 'Số người phải là số nguyên từ 1 trở lên.'};
  }
  return {rooms: rooms.filter((room) => room.capacity >= Number(text)), error: ''};
}
