import { useState } from "react";
import "../styles/chat.css";

import DIARY from "./diary"
import DREAM from "./dream"

const Chat = () => {
  const [activeTab, setActiveTab] = useState("diary");

  return (
    <div className="chat">
      <div className="chat__tap">
        <button 
          className={`chat__tap__btn ${activeTab === "diary" ? "active" : ""}`} 
          onClick={() => setActiveTab("diary")}
        >나의 하루 기록하기</button>
        {/* <button 
          className={`chat__tap__btn ${activeTab === "dream" ? "active" : ""}`} 
          onClick={() => setActiveTab("dream")}
        >나의 꿈 이야기</button> */}
      </div>

      <div className="chat__content">
        {activeTab === "diary" && <DIARY />}
        {activeTab === "dream" && <DREAM />}
      </div>
    </div>
  );
};

export default Chat;