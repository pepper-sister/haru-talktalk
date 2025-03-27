import { useState } from "react";
import CalendarComponent from "react-calendar";
import "react-calendar/dist/Calendar.css";
import "../styles/calendar.css"

const Calendar = () => {
  const [date, setDate] = useState(new Date());

  return (
    <div className="calendar">
      <div className="calendar__title">월간 감정 캘린더</div>
      <div className="calendar__subtitle">날짜를 클릭하면 해당 일의 일기와 감정 분석을 볼 수 있습니다.</div>
      <div className="calendar__content">
        <div className="calendar__left">
          <CalendarComponent
            onChange={setDate}
            value={date}
            formatDay={(locale, date) => date.getDate()}
          />
        </div>
        <div className="calendar__right">
        {date && <p>선택한 날짜: {date.toLocaleDateString()}</p>}
        </div>
      </div>
    </div>
  );
}

export default Calendar;