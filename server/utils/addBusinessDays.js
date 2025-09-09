export function addBusinessDays(date, numDays) {
  const millisecondsPerDay = 24 * 60 * 60 * 1000;
  let remainingDays = numDays;

  while (remainingDays > 0) {
    date = new Date(date.getTime() + millisecondsPerDay);

    if (date.getDay() !== 0 && date.getDay() !== 6) {
      remainingDays--;
    }
  }

  return Math.floor(date.getTime() / 1000);
}
