import dayjs from "dayjs";

interface Employees {
  id: string;
  name: string;
  birthDate: string;
  email: string;
}

export class BadBirthdayBot {
  async checkAndCongratulate() {
    // 1. Загружаем из 1c.json
    const res1 = await fetch("/1c.json");
    const data1 = await res1.json();
    const employees1 = data1.response.map((item: any) => ({
      id: item.id,
      name: item.name,
      birthDate: item.birthDate, // "19901225"
      email: item.email,
    }));

    // 2. Загружаем из yandex.json
    const res2 = await fetch("/yandex.json");
    const data2 = await res2.json();
    const employees2 = data2.response.map((item: any) => ({
      id: item.id,
      name: item.name,
      birthDate: item.birthDate, // "1990-12-25"
      email: item.email,
    }));

    // 3. Загружаем из 1c_2.json
    const res3 = await fetch("/1c_2.json");
    const data3 = await res3.json();
    const employees3 = data3.response.map((item: any) => ({
      id: item.id,
      name: item.name,
      birthDate: item.birthDate, // "25.12.1990"
      email: item.email,
    }));

    // 4. Обьединяет списки сотрудников
    const all = [...employees1, ...employees2, ...employees3];

    // 5. Поиск именинников
    const today = dayjs();
    const birthdays = all.filter((emp) => {
      let date: dayjs.Dayjs;

      if (emp.birthDate.includes("-")) {
        date = dayjs(emp.birthDate, "YYYY-MM-DD");
      } else if (emp.birthDate.includes(".")) {
        date = dayjs(emp.birthDate, "DD.MM.YYYY");
      } else {
        date = dayjs(emp.birthDate, "YYYYMMDD");
      }

      return date.date() === today.date() && date.month() === today.month();
    });

    // 6. Отправляем поздравления

    await this.sendCongratulation(birthdays);
  }

  async sendCongratulation(emp: Employees[]) {
    window.dispatchEvent(new CustomEvent("birthday_bot_msg", { detail: emp }));
  }
}
