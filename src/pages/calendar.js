import { useState, useRef } from 'react';
import CalendarComponent from 'react-calendar';
import html2canvas from 'html2canvas';
import 'react-calendar/dist/Calendar.css';
import '../styles/calendar.css';
import sea from '../assets/sea.png';
import city from '../assets/city.png';

const Calendar = () => {
    const [date, setDate] = useState(new Date());

    const formattedDate = date.toLocaleDateString('ko-KR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        weekday: 'long',
    });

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

    // 임시 일기
    const diaryData = {
        '2025년 5월 14일 수요일': {
            emotions: {
                기쁨: 90,
                슬픔: 10,
            },
            content: `오늘은 날씨가 정말 좋았다.
            그래서 친구들과 함께 바다에 놀러 갔다.
            시원한 바닷바람을 맞으며 앉아 있으니 기분이 너무 좋았다.
            여기서 살고 싶다는 생각이 절로 들었다.
            이런 날이 자주 있었으면 좋겠다! 🌊☀️😊`,
            image: sea,
        },
        '2025년 5월 19일 월요일': {
            emotions: {
                슬픔: 50,
                불안: 25,
                기쁨: 15,
                상처: 10,
            },
            content: `오늘은 뒷산에 올라가서 도시를 내려다봤다.
            하늘은 노을에 물들어 분홍빛과 주황빛이 어우러졌고, 멀리 빌딩 숲 사이로 시그니엘이 눈에 띄었다.
            참, 저 건물은 어디서 봐도 유난히 높고 번쩍인다.
            나는 아마 평생 저런 곳에선 살지 못하겠지. 아니, 그럴 일은 없을 거야.

            그런 생각이 들자 갑자기 마음이 쿵 내려앉는 기분이었다.
            그래도... 그 순간만큼은 참 예뻤다.
            도시는 시끄럽고 숨막히지만, 멀리서 보면 조용하고 반짝인다.
            나도 저 반짝임 속에서 언젠가는 작은 빛 하나쯤은 낼 수 있을까.

            일단은... 내일도 열심히 살아보자.`,
            image: city,
        },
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
