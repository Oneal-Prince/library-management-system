
export function calculateFine(
  dueDate: Date,
  returnDate: Date,
  ratePerDay: number,
): number {
  const millisecondsPerDay = 1000 * 60 * 60 * 24;

  const due = new Date(dueDate);
  const returned = new Date(returnDate);

  // Compare calendar dates, ignoring the time of day.
  due.setHours(0, 0, 0, 0);
  returned.setHours(0, 0, 0, 0);

  const difference = returned.getTime() - due.getTime();

  const lateDays = Math.max(
    0,
    Math.ceil(difference / millisecondsPerDay),
  );

  return lateDays * ratePerDay;
}
