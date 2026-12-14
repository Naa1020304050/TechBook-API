// طبقة البيانات: تخزين مؤقت في الذاكرة (In-Memory).
let bookings = [
  { id: 1, studentName: 'أحمد محمد', deviceType: 'حاسب محمول' },
  { id: 2, studentName: 'سارة علي', deviceType: 'حاسب مكتبي' }
];

let nextId = 3;

function getAllBookings() {
  return bookings.map((booking) => ({ ...booking }));
}

function addBooking({ studentName, deviceType }) {
  const booking = { id: nextId++, studentName, deviceType };
  bookings.push(booking);
  return { ...booking };
}

function deleteBooking(id) {
  const index = bookings.findIndex((booking) => booking.id === id);
  if (index === -1) return null;
  const [deletedBooking] = bookings.splice(index, 1);
  return { ...deletedBooking };
}

module.exports = { getAllBookings, addBooking, deleteBooking };
