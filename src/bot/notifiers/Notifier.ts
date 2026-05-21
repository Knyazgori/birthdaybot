import { Employee } from "../types";

export interface Notifier {
  notify(employees: Employee[]): Promise<void>;
}
