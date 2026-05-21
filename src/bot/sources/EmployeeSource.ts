import { Employee } from "../types";

export interface EmployeeSource {
  fetch(): Promise<Employee[]>;
}
