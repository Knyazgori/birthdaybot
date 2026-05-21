import { useEffect, useState } from "react";
import { createBirthdayBot } from "../bot/createBirthdayBot";
import { Employee } from "../bot/types";

const BIRTHDAY_EVENT = "birthday_bot_msg";
const bot = createBirthdayBot(BIRTHDAY_EVENT);

bot.checkAndCongratulate();

export const BirthdayWidget = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);

  useEffect(() => {
    const handler = (event: Event) => {
      const detail = (event as CustomEvent<Employee[]>).detail;
      if (detail) setEmployees(detail);
    };
    window.addEventListener(BIRTHDAY_EVENT, handler);
    return () => window.removeEventListener(BIRTHDAY_EVENT, handler);
  }, []);

  return (
    <ul>
      {employees.map((emp) => (
        <li key={emp.id} className="wrapper">
          <h3>{emp.name}:</h3>
          <p>Поздравляем с Днем Рожденья!!!</p>
        </li>
      ))}
    </ul>
  );
};
