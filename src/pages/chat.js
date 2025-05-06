import { useState } from 'react';
import '../styles/chat.css';

import DIARY from './diary';
// import Dream from './dream';

const Chat = () => {
    window.scrollTo({ top: 0 });

    const [activeTab, setActiveTab] = useState('diary');

    return (
        <div className="chat">
            <div className="chat__title">오늘 하루를 기록해보세요.</div>
            <div className="chat__tap">
                <button
                    className={`chat__tap__btn ${activeTab === 'diary' ? 'active' : ''}`}
                    onClick={() => setActiveTab('diary')}
                >
                    나의 하루 기록하기
                </button>
                {/* TODO: 해몽 기능 */}
                {/* <button 
          className={`chat__tap__btn ${activeTab === "dream" ? "active" : ""}`} 
          onClick={() => setActiveTab("dream")}
        >나의 꿈 이야기</button> */}
            </div>

            <div className="chat__content">
                {activeTab === 'diary' && <DIARY />}
                {/* {activeTab === "dream" && <Dream />} */}
            </div>
        </div>
    );
};

export default Chat;
