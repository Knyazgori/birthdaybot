import { Employee } from "../types";
import { DateParser } from "../parsers/DateParser";
import { EmployeeSource } from "./EmployeeSource";

interface RawEmployee {
  id: string;
  name: string;
  birthDate: string;
  email: string;
}

interface RawResponse {
  response: RawEmployee[];
}

export class JsonEmployeeSource implements EmployeeSource {
  constructor(
    private readonly url: string,
    private readonly dateParser: DateParser
  ) {}

  async fetch(): Promise<Employee[]> {
    const res = await window.fetch(this.url);
    const data: RawResponse = await res.json();
    return data.response.map((item) => ({
      id: item.id,
      name: item.name,
      email: item.email,
      birthDate: this.dateParser.parse(item.birthDate),
    }));
  }
}
