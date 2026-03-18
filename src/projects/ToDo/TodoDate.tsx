import { useState } from "react";

const TodoDate = () => {
  //date time
  const [dateTime, setDateTime] = useState<string>("");
  //set time for todo list
  setTimeout(() => {
    const dateTime = new Date();
    const formateTime = dateTime.toLocaleTimeString();
    const formateDate = dateTime.toLocaleDateString();
    setDateTime(` ${formateDate}  - ${formateTime}`);
  }, 1000);
  return (
    <>
      <h2 className="date-time">{dateTime}</h2>
    </>
  );
};

export default TodoDate;
