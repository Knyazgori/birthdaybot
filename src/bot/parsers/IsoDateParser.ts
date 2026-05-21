import { DateParser } from "./DateParser";

export class IsoDateParser implements DateParser {
  parse(raw: string): Date {
    const [year, month, day] = raw.split("-").map(Number);
    return new Date(year, month - 1, day);
  }
}
