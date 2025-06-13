import { useState } from 'react';
import '../styles/emotion.css';

import Calendar from './calendar';
import Analyze from './analyze';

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
                <button
                    className={`emotion__tap__btn ${activeTab === 'analyze' ? 'active' : ''}`}
                    onClick={() => setActiveTab('analyze')}
                >
                    감정 분석
                </button>
            </div>

            <div className="emotion__content">
                {activeTab === 'calendar' && <Calendar />}
                {activeTab === 'analyze' && <Analyze />}
            </div>
        </div>
    );
};

export default Emotion;
