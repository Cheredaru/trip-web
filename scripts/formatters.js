import { transportObject } from "./constants.js";

export function cardDateNormalizer(date) {
  const dateArray = date.split("-");
  const fullDate = new Date(Number(dateArray[0]), Number(dateArray[1] - 1), Number(dateArray[2]));
  const normalized = new Intl.DateTimeFormat("ru-RU", {
    weekday: "short",
    month: "short",
    day: "numeric",
  }).formatToParts(fullDate);
  const weekday = normalized.find((part) => part.type === "weekday")?.value.toUpperCase() ?? "";
  const day = normalized.find((part) => part.type === "day")?.value ?? "";
  const month = normalized.find((part) => part.type === "month")?.value ?? "";
  const normalizedMonth = month[0].toUpperCase() + month.slice(1).replace(".", "");
  const resultString = weekday + ", " + day + " " + normalizedMonth;
  return resultString;
}

export function timeNormalizer(time) {
  if (!time) return "";
  if (time.startsWith("00")) return time;
  if (time[0] === "0") return time.slice(1);
  return time;
}

export function duration(dDate, dTime, aDate, aTime) {
  const departureDate = fullDateConstructor(dDate, dTime);
  const arrivalDate = fullDateConstructor(aDate, aTime);
  const diffMs = arrivalDate - departureDate;
  const minutes = Math.floor(diffMs / 1000 / 60);
  return Math.floor(minutes / 60) + "ч " + (minutes % 60) + "мин";
}

function fullDateConstructor(date, time) {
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
