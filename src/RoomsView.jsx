import {useEffect, useState} from 'react';
import DateField from './DateField.jsx';
import {filterRoomsByPeople} from './rooms.js';

export default function RoomsView({onBookRoom}) {
  const [date, setDate] = useState('2027-03-15');
  const [people, setPeople] = useState('');
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError('');

    fetch(`/api/rooms?date=${encodeURIComponent(date)}`)
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json();
      })
      .then((data) => {
        if (!Array.isArray(data)) throw new Error('Phản hồi không phải danh sách');
        if (!cancelled) setRooms(data);
      })
      .catch(() => {
        if (!cancelled) setError('Không tải được danh sách phòng');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [date]);

  const {rooms: visibleRooms, error: peopleError} = filterRoomsByPeople(rooms, people);

  return (
    <section className="page-section">
      <h1 className="page-title">Phòng họp</h1>

      <div className="filter-bar">
        <DateField
          value={date}
          onChange={setDate}
          prefix="Ngày: "
          className="date-pill"
          ariaLabel="Lọc theo ngày"
        />
        <label className="people-filter">
          <span>Số người:</span>
          {/* type="text" vì type="number" trả về chuỗi rỗng khi gõ chữ, không báo lỗi được */}
          <input
            type="text"
            inputMode="numeric"
            className="form-control"
            placeholder="Tất cả"
            value={people}
            onChange={(event) => setPeople(event.target.value)}
            aria-invalid={peopleError !== ''}
            aria-describedby="people-filter-error"
          />
        </label>
      </div>

      <p id="people-filter-error" className="feedback error" role="alert">
        {peopleError}
      </p>

      {error && <p className="feedback error">{error}</p>}

      {loading ? (
        <p className="muted-text">Đang tải danh sách phòng...</p>
      ) : error ? null : visibleRooms.length === 0 ? (
        <p className="muted-text">Không có phòng nào phù hợp.</p>
      ) : (
        <div className="card-grid">
          {visibleRooms.map((room) => {
            const slots = room.bookedSlots || [];
            return (
              <article key={room.id} className="card">
                <h2 className="card-title">{room.name}</h2>
                <p className="card-meta">Sức chứa: {room.capacity} người</p>
                <div className="slot-list">
                  {slots.length === 0 ? (
                    <p className="slot-empty">Còn trống cả ngày</p>
                  ) : (
                    slots.map((slot, index) => (
                      <p key={`${slot.startTime}-${slot.endTime}-${index}`} className="slot-booked">
                        {slot.startTime}–{slot.endTime} đã đặt
                      </p>
                    ))
                  )}
                </div>
                <div className="card-actions">
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => onBookRoom(String(room.id), date)}
                  >
                    Đặt phòng này
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
