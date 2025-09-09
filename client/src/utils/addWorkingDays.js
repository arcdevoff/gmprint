export function addWorkingDays(startDate, numDays, showHour = false) {
  const workingDays = [];
  const currentDate = new Date(startDate);

  while (workingDays.length < numDays) {
    currentDate.setDate(currentDate.getDate() + 1);
    const dayOfWeek = currentDate.getDay();
    if (dayOfWeek !== 0 && dayOfWeek !== 6) {
      workingDays.push(new Date(currentDate));
    }
  }

  const date = new Date(workingDays[workingDays.length - 1]);
  const minutes = Math.round(date.getMinutes() / 10) * 10;
  date.setMinutes(minutes);

  let options = {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  };

  if (showHour) {
    options = {
      ...options,
      hour: '2-digit',
      minute: '2-digit',
    };
  }

  const formattedDate = date.toLocaleDateString('ru-RU', options);

  const formattedDateTime = `${formattedDate.replace(',', '')}`;

  return formattedDateTime;
}
