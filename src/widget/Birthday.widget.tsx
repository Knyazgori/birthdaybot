import { useEffect, useState } from "react";
import { BadBirthdayBot } from "../bot/Birthday.bot";

const bot = new BadBirthdayBot();

bot.checkAndCongratulate();

export const BirthdayWidget = () => {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    window.addEventListener("birthday_bot_msg", (event: any) => {
      if (event.detail) setEmployees(event.detail);
    });
  }, [bot]);

  return (
    <ul>
      {employees.map((emp: any) => (
        <li className="wrapper">
          <h3>{emp.name}:</h3>
          <p>Поздравляем с Днем Рожденья!!!</p>
        </li>
      ))}
    </ul>
  );
};
