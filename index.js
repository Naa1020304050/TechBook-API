const express = require('express');
const { getAllBookings, addBooking, deleteBooking } = require('./data/bookings');

const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/api/bookings', (req, res) => {
  return res.status(200).json(getAllBookings());
});

app.post('/api/bookings', (req, res) => {
  const { studentName, deviceType } = req.body || {};

  if (
    typeof studentName !== 'string' ||
    typeof deviceType !== 'string' ||
    studentName.trim() === '' ||
    deviceType.trim() === ''
  ) {
    return res.status(400).json({
      error: 'يجب إدخال اسم المتدرب (studentName) ونوع الجهاز (deviceType).'
    });
  }

  const booking = addBooking({
    studentName: studentName.trim(),
    deviceType: deviceType.trim()
  });

  return res.status(201).json(booking);
});

app.delete('/api/bookings/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(404).json({ error: 'الحجز غير موجود.' });
  }

  const deletedBooking = deleteBooking(id);
  if (!deletedBooking) {
    return res.status(404).json({ error: 'الحجز غير موجود.' });
  }

  return res.status(200).json({
    message: 'تم حذف الحجز بنجاح.',
    booking: deletedBooking
  });
});

app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ error: 'صيغة JSON غير صالحة.' });
  }
  return next(err);
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`TechBook API is running on http://localhost:${PORT}`);
  });
}

module.exports = app;
