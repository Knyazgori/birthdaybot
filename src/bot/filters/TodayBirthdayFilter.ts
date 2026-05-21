import { Employee } from "../types";

// 5. Поиск именинников
// const today = dayjs();
// const birthdays = all.filter((emp) => {
//   let date: dayjs.Dayjs;

//   if (emp.birthDate.includes("-")) {
//     date = dayjs(emp.birthDate, "YYYY-MM-DD");
//   } else if (emp.birthDate.includes(".")) {
//     date = dayjs(emp.birthDate, "DD.MM.YYYY");
//   } else {
//     date = dayjs(emp.birthDate, "YYYYMMDD");
//   }

//   return date.date() === today.date() && date.month() === today.month();
// });


export class TodayBirthdayFilter {
  constructor(private readonly today: Date = new Date()) { }

  apply(employees: Employee[]): Employee[] {
    const month = this.today.getMonth();
    const day = this.today.getDate();
    return employees.filter(
      (emp) =>
        emp.birthDate.getMonth() === month && emp.birthDate.getDate() === day
    );
  }
}
