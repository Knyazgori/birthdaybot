import { Employee } from "../types";
import { Notifier } from "./Notifier";

  // async sendCongratulation(emp: Employees[]) {
  //   window.dispatchEvent(new CustomEvent("birthday_bot_msg", { detail: emp }));
  // }

export class EventNotifier implements Notifier {
  constructor(private readonly eventName: string) {}

  async notify(employees: Employee[]): Promise<void> {
    window.dispatchEvent(
      new CustomEvent(this.eventName, { detail: employees })
    );
  }
}
