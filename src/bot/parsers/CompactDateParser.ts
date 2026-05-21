import { DateParser } from "./DateParser";

export class CompactDateParser implements DateParser {
  parse(raw: string): Date {
    const year = Number(raw.slice(0, 4));
    const month = Number(raw.slice(4, 6));
    const day = Number(raw.slice(6, 8));
    return new Date(year, month - 1, day);
  }
}
