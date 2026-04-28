const KEY = "bookings";

export const getBookings = () => {
  return JSON.parse(localStorage.getItem(KEY)) || [];
};

export const saveBooking = (booking) => {
  const old = getBookings();

  // ❌ duplicate check (same lawyer + same date + same user)
  const isExist = old.find(
    (b) =>
      b.lawyerName === booking.lawyerName &&
      b.date === booking.date &&
      b.userName === booking.userName
  );

  if (isExist) {
    return false; // already exists
  }

  const updated = [...old, booking];
  localStorage.setItem(KEY, JSON.stringify(updated));
  return true; // success
};

export const deleteBooking = (id) => {
  const old = getBookings();
  const filtered = old.filter((b) => b.id !== id);
  localStorage.setItem(KEY, JSON.stringify(filtered));
};