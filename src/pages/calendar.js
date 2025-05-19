import { useState, useRef } from 'react';
import CalendarComponent from 'react-calendar';
import html2canvas from 'html2canvas';
import 'react-calendar/dist/Calendar.css';
import '../styles/calendar.css';
import sea from '../assets/sea.png';
import city from '../assets/city.png';

const Calendar = () => {
    const [date, setDate] = useState(new Date());
    const [diaryData, setDiaryData] = useState({});

    const formatKoreanDate = (date) =>
        date.toLocaleDateString('ko-KR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            weekday: 'long',
        });

    const formattedDate = formatKoreanDate(date);

    useEffect(() => {
        const storedData = JSON.parse(
            localStorage.getItem('diaryData') || '[]'
        );

        const mappedData = {};
        storedData.forEach((entry) => {
            const dateKey = formatKoreanDate(new Date(entry.date));
            mappedData[dateKey] = {
                emotions: { [entry.emotion]: 100 },
                content: entry.summary,
                image: entry.imageurl,
            };
        });

        setDiaryData(mappedData);
    }, []);

    // 감정 색 매핑
    const emotionColors = {
        분노: '#d65f5f',
        기쁨: '#f4c95d',
        불안: '#6a8caf',
        당황: '#bca0dc',
        슬픔: '#76b5c5',
        상처: '#e3a8b2',
    };

    const EmotionBar = ({ emotions }) => {
        if (!emotions || Object.keys(emotions).length === 0) return null;

        const emotionEntries = Object.entries(emotions);

        return (
            <div
                style={{
                    marginTop: '10px',
                    marginBottom: '8px',
                    maxWidth: '100%',
                }}
            >
                {/* 위쪽 (홀수 인덱스) */}
                <div style={{ display: 'flex' }}>
                    {emotionEntries.map(([emotion, percent], index) => (
                        <div
                            key={`top-${index}`}
                            style={{
                                width: `${percent}%`,
                                textAlign: 'center',
                                fontSize: '11px',
                                color: emotionColors[emotion],
                                whiteSpace: 'nowrap',
                                visibility:
                                    index % 2 === 1 ? 'visible' : 'hidden',
                                height: '14px',
                            }}
                        >
                            {emotion} {percent}%
                        </div>
                    ))}
                </div>

                {/* 감정바 */}
                <div
                    style={{
                        display: 'flex',
                        height: '8px',
                        borderRadius: '10px',
                        overflow: 'hidden',
                        margin: '2px 0',
                    }}
                >
                    {emotionEntries.map(([emotion, percent], index) => (
                        <div
                            key={`bar-${index}`}
                            style={{
                                width: `${percent}%`,
                                backgroundColor:
                                    emotionColors[emotion] || '#ccc',
                            }}
                            title={`${emotion} ${percent}%`}
                        />
                    ))}
                </div>

                {/* 아래쪽 (짝수 인덱스) */}
                <div style={{ display: 'flex' }}>
                    {emotionEntries.map(([emotion, percent], index) => (
                        <div
                            key={`bottom-${index}`}
                            style={{
                                width: `${percent}%`,
                                textAlign: 'center',
                                fontSize: '11px',
                                color: emotionColors[emotion],
                                whiteSpace: 'nowrap',
                                visibility:
                                    index % 2 === 0 ? 'visible' : 'hidden',
                                height: '14px',
                            }}
                        >
                            {emotion} {percent}%
                        </div>
                    ))}
                </div>
            </div>
        );
    };

    // 가장 높은 감정 색
    const getDominantEmotionColorClass = (date) => {
        const dateString = date.toLocaleDateString('ko-KR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            weekday: 'long',
        });

        const diary = diaryData[dateString];
        if (!diary || !diary.emotions) return '';

        const dominantEmotion = Object.entries(diary.emotions).sort(
            (a, b) => b[1] - a[1]
        )[0][0];

        return `emotion-${dominantEmotion}`;
    };

    const selectedDiary = diaryData[formattedDate];

    // 일기 이미지 저장하기
    const diaryRef = useRef(null);
    const exportRef = useRef(null);

    const handleSaveImage = async () => {
        if (!exportRef.current) return;

        exportRef.current.style.display = 'block';

        // 이미지 캡처
        const canvas = await html2canvas(exportRef.current, {
            backgroundColor: '#ffffff',
            useCORS: true,
        });

        exportRef.current.style.display = 'none';

        const link = document.createElement('a');
        link.download = `하루톡톡-${formattedDate} 일기.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
    };

    return (
        <div className="calendar">
            <div className="calendar__title">월간 감정 캘린더</div>
            <div className="calendar__subtitle">
                날짜를 클릭하면 해당 일의 일기와 감정 분석을 볼 수 있습니다.
            </div>
            <div className="calendar__content">
                <div className="calendar__left">
                    <CalendarComponent
                        onChange={setDate}
                        value={date}
                        formatDay={(locale, date) => date.getDate()}
                        tileClassName={({ date }) =>
                            getDominantEmotionColorClass(date)
                        }
                    />
                </div>

                <div className="calendar__right" ref={diaryRef}>
                    {selectedDiary ? (
                        <div className="calendar__diary">
                            <img
                                className="calendar__diary__img"
                                src={selectedDiary.image}
                                alt="일기 이미지"
                            />
                            <div className="calendar__diary__info">
                                <div className="calendar__diary__title">
                                    <div className="calendar__diary__date">
                                        {formattedDate}
                                    </div>
                                    <EmotionBar
                                        emotions={selectedDiary.emotions}
                                    />
                                </div>
                                <div className="calendar__diary__content">
                                    {selectedDiary.content
                                        .split('\n')
                                        .map((line, index) => (
                                            <p key={index}>{line}</p>
                                        ))}
                                </div>
                                <div className="calendar__diary__btns">
                                    <button
                                        className="calendar__btn"
                                        onClick={handleSaveImage}
                                    >
                                        저장하기
                                    </button>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="calendar__msg">
                            <p>
                                날짜를 선택하면 해당 일의 일기를 볼 수 있어요.
                            </p>
                        </div>
                    )}
                </div>
            </div>

            {/* 일기 저장 레이아웃 */}
            {selectedDiary && (
                <div
                    ref={exportRef}
                    style={{
                        width: '300px',
                        padding: '20px',
                        backgroundColor: 'white',
                        fontFamily: 'Pretendard, sans-serif',
                        display: 'none',
                    }}
                >
                    <img
                        src={selectedDiary.image}
                        alt="일기이미지"
                        style={{ width: '100%', borderRadius: '8px' }}
                    />
                    <div style={{ marginTop: '10px' }}>
                        <h2 style={{ marginBottom: '8px' }}>{formattedDate}</h2>
                        <EmotionBar emotions={selectedDiary.emotions} />
                        <div
                            style={{
                                marginTop: '10px',
                                fontSize: '14px',
                                lineHeight: '1.6',
                            }}
                        >
                            {selectedDiary.content
                                .split('\n')
                                .map((line, idx) => (
                                    <p key={idx} style={{ margin: '4px 0' }}>
                                        {line}
                                    </p>
                                ))}
                        </div>
                        <div
                            style={{
                                display: 'flex',
                                justifyContent: 'end',
                                alignItems: 'center',
                            }}
                        >
                            <img
                                src="/logo.png"
                                alt="Designed by Freepik"
                                width="24px"
                            />
                            <div
                                style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    fontFamily: 'Pretendard, sans-serif',
                                    fontSize: '12px',
                                    fontWeight: '700',
                                    lineHeight: '12px',
                                }}
                            >
                                <p>하루</p>
                                <p>톡톡</p>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Calendar;
