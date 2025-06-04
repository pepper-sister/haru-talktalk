import { useState } from 'react';
import '../styles/emotion.css';

import Calendar from './calendar';

const Emotion = () => {
    const [activeTab, setActiveTab] = useState('calendar');

    return (
        <div className="emotion">
            <div className="emotion__title">감정으로 보는 나의 하루</div>
            <div className="emotion__tap">
                <button
                    className={`emotion__tap__btn ${activeTab === 'calendar' ? 'active' : ''}`}
                    onClick={() => setActiveTab('calendar')}
                >
                    감정 캘린더
                </button>
            </div>

            <div className="emotion__content">
                {activeTab === 'calendar' && <Calendar />}
            </div>
        </div>
    );
};

export default Emotion;
