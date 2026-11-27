const weekdayFormat = new Intl.DateTimeFormat('ko-KR', { weekday: 'short', timeZone: 'UTC' })

export function formatScreeningDate(date, includeWeekday = false) {
  const [, month, day] = date.split('-')
  const label = `${Number(month)}월 ${Number(day)}일`
  return includeWeekday ? `${label} (${weekdayFormat.format(new Date(date))})` : label
}

export function formatScreeningTime({ startTime, endTime }) {
  return `${startTime.slice(0, 5)} ~ ${endTime.slice(0, 5)}`
}
