import { BirthdayBot } from "./Birthday.bot";
import { JsonEmployeeSource } from "./sources/JsonEmployeeSource";
import { CompactDateParser } from "./parsers/CompactDateParser";
import { IsoDateParser } from "./parsers/IsoDateParser";
import { DottedDateParser } from "./parsers/DottedDateParser";
import { TodayBirthdayFilter } from "./filters/TodayBirthdayFilter";
import { EventNotifier } from "./notifiers/EventNotifier";

export function createBirthdayBot(eventName: string): BirthdayBot {
  const sources = [
    new JsonEmployeeSource("/1c.json", new CompactDateParser()),
    new JsonEmployeeSource("/yandex.json", new IsoDateParser()),
    new JsonEmployeeSource("/1c_2.json", new DottedDateParser()),
  ];

  return new BirthdayBot(
    sources,
    new TodayBirthdayFilter(),
    new EventNotifier(eventName)
  );
}
