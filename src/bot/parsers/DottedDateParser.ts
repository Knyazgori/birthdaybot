import { DateParser } from "./DateParser";

export class DottedDateParser implements DateParser {
  parse(raw: string): Date {
    const [day, month, year] = raw.split(".").map(Number);
    return new Date(year, month - 1, day);
  }
}
