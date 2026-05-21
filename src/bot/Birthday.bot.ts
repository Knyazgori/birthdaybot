import { EmployeeSource } from "./sources/EmployeeSource";
import { TodayBirthdayFilter } from "./filters/TodayBirthdayFilter";
import { Notifier } from "./notifiers/Notifier";

export class BirthdayBot {
  constructor(
    private readonly sources: EmployeeSource[],
    private readonly filter: TodayBirthdayFilter,
    private readonly notifier: Notifier
  ) {}

  async checkAndCongratulate(): Promise<void> {
    const batches = await Promise.all(this.sources.map((s) => s.fetch())); // Promise.allSettled() https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/allSettled
    const employees = batches.flat();
    const birthdays = this.filter.apply(employees);
    await this.notifier.notify(birthdays);
  }
}
