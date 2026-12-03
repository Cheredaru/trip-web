import { transportObject } from "./constants.js";

export function cardDateNormalizer(date) {
  const dateArray = date.split("-");
  const fullDate = new Date(Number(dateArray[0]), Number(dateArray[1] - 1), Number(dateArray[2]));
  const normalized = getDateParts(fullDate, {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
  const weekday = normalized.weekday;
  const day = normalized.day;
  const month = normalized.month;
  const normalizedMonth = month[0].toUpperCase() + month.slice(1).replace(".", "");
  const normalizedWeekday = weekday[0].toUpperCase() + weekday.slice(1);
  const resultString = normalizedWeekday + ", " + day + " " + normalizedMonth;
  return resultString;
}

export function getDateParts(date, options) {
  const dateArray = new Intl.DateTimeFormat("ru-RU", options).formatToParts(date);
  const result = {};
  for (let i = 0; i < dateArray.length; i++) {
    result[dateArray[i].type] = dateArray[i].value;
  }
  return result;
}

export function timeNormalizer(time) {
  if (!time) return "";
  if (time.startsWith("00")) return time;
  if (time[0] === "0") return time.slice(1);
  return time;
}

export function duration(dDate, dTime, aDate, aTime) {
  const departure = fullDateConstructor(dDate, dTime);
  const arrival = fullDateConstructor(aDate, aTime);
  const diffMs = arrival - departure;
  if (diffMs >= 0 && !Number.isNaN(diffMs)) {
    const minutes = Math.floor(diffMs / 1000 / 60);
    return Math.floor(minutes / 60) + "ч " + (minutes % 60) + "мин";
  } else return "-";
}

export function fullDateConstructor(date, time) {
  const dateArray = date.split("-");
  const timeArray = time.split(":");
  const fullDate = new Date(
    Number(dateArray[0]),
    Number(dateArray[1] - 1),
    Number(dateArray[2]),
    Number(timeArray[0]),
    Number(timeArray[1])
  );
  return fullDate;
}

export function transportNormalize(type) {
  return transportObject[type] ?? "";
}

export function formatTripNumber(index) {
  return String(index + 1).padStart(2, "0");
}

export function helperNightsCount(prevTrip, currentTrip) {
  const prevDate = fullDateConstructor(prevTrip.arrivalDate, prevTrip.arrivalTime);
  const currentDate = fullDateConstructor(currentTrip.departureDate, currentTrip.departureTime);
  if (currentDate < prevDate) return 0;
  const daysDiff = Math.floor(
    (currentDate.setHours(0, 0, 0, 0) - prevDate.setHours(0, 0, 0, 0)) / (1000 * 60 * 60 * 24)
  );
  return daysDiff;
}
