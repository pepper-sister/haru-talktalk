import { useEffect, useState, useRef } from 'react';
import CalendarComponent from 'react-calendar';
import html2canvas from 'html2canvas';
import 'react-calendar/dist/Calendar.css';
import '../styles/calendar.css';

const Calendar = () => {
    const [date, setDate] = useState(new Date());
    const [selectedDiary, setSelectedDiary] = useState(null);
    const [diaryData, setDiaryData] = useState([]);
    const [resolvedImageUrl, setResolvedImageUrl] = useState('');
    const [isImageLoading, setIsImageLoading] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [messages, setMessages] = useState([]);
    const [emotionLabelFontSize, setEmotionLabelFontSize] = useState('11px');

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, []);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 380) {
                setEmotionLabelFontSize('9px');
            } else {
                setEmotionLabelFontSize('11px');
            }
        };

        handleResize();

        window.addEventListener('resize', handleResize);

        return () => window.removeEventListener('resize', handleResize);
    }, []);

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
        기타: '#cccccc',
    };

    const emotionLabels = ['분노', '기쁨', '불안', '당황', '슬픔', '상처'];

    const transformEmotion = (emotionArray) => {
        const result = {};
        emotionArray.forEach((value, idx) => {
            result[emotionLabels[idx]] = value;
        });
        return result;
    };

    const EmotionBar = ({ emotions }) => {
        if (!emotions || Object.keys(emotions).length === 0) return null;

        const MIN_PERCENT = 9;

        const emotionEntries = Object.entries(emotions);

        // 10% 이상 감정만 필터링
        const majorEmotions = emotionEntries.filter(
            ([, percent]) => percent >= MIN_PERCENT
        );
        const otherEmotions = emotionEntries.filter(
            ([, percent]) => percent < MIN_PERCENT
        );

        // 기타 감정 합산
        const otherTotal = otherEmotions.reduce(
            (acc, [, percent]) => acc + percent,
            0
        );

        // 최종 렌더링용 배열
        const displayEmotions = [...majorEmotions];
        if (otherTotal > 0) {
            displayEmotions.push(['기타', otherTotal]);
        }

        displayEmotions.sort((a, b) => {
            if (a[0] === '기타') return 1; // a가 기타 → 뒤로
            if (b[0] === '기타') return -1; // b가 기타 → 앞으로
            return b[1] - a[1]; // 퍼센트 기준 내림차순
        });

        return (
            <div
                style={{
                    marginTop: '10px',
                    marginBottom: '10px',
                    maxWidth: '97%',
                }}
            >
                {/* 위쪽 (홀수 인덱스) */}
                <div style={{ display: 'flex' }}>
                    {displayEmotions.map(([emotion, percent], index) => (
                        <div
                            key={`top-${index}`}
                            style={{
                                width: `${percent}%`,
                                textAlign: 'center',
                                fontSize: emotionLabelFontSize,
                                color: emotionColors[emotion],
                                whiteSpace: 'nowrap',
                                visibility:
                                    index % 2 === 1 ? 'visible' : 'hidden',
                            }}
                        >
                            {emotion} {percent.toFixed(1)}%
                        </div>
                    ))}
                </div>

                {/* 감정바 */}
                <div
                    style={{
                        display: 'flex',
                        height: '8px',
                        borderRadius: '11px',
                        overflow: 'hidden',
                        margin: '2px 0',
                    }}
                >
                    {displayEmotions.map(([emotion, percent], index) => (
                        <div
                            key={`bar-${index}`}
                            style={{
                                width: `${percent}%`,
                                backgroundColor:
                                    emotionColors[emotion] || '#ccc',
                            }}
                            title={`${emotion} ${percent.toFixed(1)}%`}
                        />
                    ))}
                </div>

                {/* 아래쪽 (짝수 인덱스) */}
                <div style={{ display: 'flex' }}>
                    {displayEmotions.map(([emotion, percent], index) => (
                        <div
                            key={`bottom-${index}`}
                            style={{
                                width: `${percent}%`,
                                textAlign: 'center',
                                fontSize: emotionLabelFontSize,
                                color: emotionColors[emotion],
                                whiteSpace: 'nowrap',
                                visibility:
                                    index % 2 === 0 ? 'visible' : 'hidden',
                            }}
                        >
                            {emotion} {percent.toFixed(1)}%
                        </div>
                    ))}
                </div>
            </div>
        );
    };

    // 가장 높은 감정 색
    const getDominantEmotionColorClass = (date) => {
        const diary = diaryData?.find((entry) => {
            const entryDate = new Date(entry.date);
            return (
                entryDate.getFullYear() === date.getFullYear() &&
                entryDate.getMonth() === date.getMonth() &&
                entryDate.getDate() === date.getDate()
            );
        });

        if (!diary) return '';

        const emotions = diary.emotion;
        const maxIndex = emotions.indexOf(Math.max(...emotions));
        const dominant = emotionLabels[maxIndex];

        return `emotion-${dominant}`;
    };

    const onDateChange = (selectedDate) => {
        const isSameDate =
            date.getFullYear() === selectedDate.getFullYear() &&
            date.getMonth() === selectedDate.getMonth() &&
            date.getDate() === selectedDate.getDate();

        setDate(selectedDate);
        setResolvedImageUrl('');

        const diary = diaryData.find((entry) => {
            const entryDate = new Date(entry.date);
            return (
                entryDate.getFullYear() === selectedDate.getFullYear() &&
                entryDate.getMonth() === selectedDate.getMonth() &&
                entryDate.getDate() === selectedDate.getDate()
            );
        });

        if (diary?.conversation) {
            const formatted = diary.conversation.map((msg) => ({
                sender: msg.speaker === 'user' ? 'user' : 'ai',
                text: msg.message,
            }));
            setMessages(formatted);
        } else {
            setMessages([]);
        }

        setSelectedDiary(diary || null);

        if (isSameDate && diary?.image_url) {
            fetchResolvedImage(diary.image_url);
        }
    };

    useEffect(() => {
        if (selectedDiary?.image_url) {
            fetchResolvedImage(selectedDiary.image_url);
        } else {
            setResolvedImageUrl('');
            setIsImageLoading(false);
        }
    }, [selectedDiary]);

    useEffect(() => {
        if (!resolvedImageUrl) return;

        const img = new Image();
        img.onload = () => {
            setIsImageLoading(false);
        };
        img.onerror = () => {
            setIsImageLoading(false);
        };
        img.src = resolvedImageUrl;

        return () => {
            img.onload = null;
            img.onerror = null;
        };
    }, [resolvedImageUrl]);

    const token = localStorage.getItem('token');

    useEffect(() => {
        const fetchDiaries = async () => {
            try {
                const response = await fetch(
                    'https://harutalktalk.duckdns.org/api/chat/diaries',
                    {
                        headers: {
                            accept: 'application/json',
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );
                if (!response.ok) throw new Error('서버 응답 실패');
                const data = await response.json();
                console.log(data);
                setDiaryData(data);

                const today = new Date();
                const todayDiary = data.find((entry) => {
                    const entryDate = new Date(entry.date);
                    return (
                        entryDate.getFullYear() === today.getFullYear() &&
                        entryDate.getMonth() === today.getMonth() &&
                        entryDate.getDate() === today.getDate()
                    );
                });

                const formattedMessages =
                    todayDiary?.conversation?.map((msg) => ({
                        sender: msg.speaker === 'user' ? 'user' : 'ai',
                        text: msg.message,
                    })) || [];

                setMessages(formattedMessages);

                setDate(today);
                setSelectedDiary(todayDiary || null);
            } catch (error) {
                console.error('오늘 데이터를 가져오는 중 오류 발생:', error);
            }
        };

        fetchDiaries();
    }, []);

    // 백엔드 이미지 표시 연결
    const fetchResolvedImage = async (rawImageUrl) => {
        setIsImageLoading(true);
        try {
            const response = await fetch(
                'https://harutalktalk.duckdns.org/api/chat/get-image',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({ imageurl: rawImageUrl }),
                }
            );

            if (!response.ok) throw new Error('이미지 요청 실패');

            const blob = await response.blob();
            const imageObjectUrl = URL.createObjectURL(blob);

            setResolvedImageUrl(imageObjectUrl);
        } catch (error) {
            console.error('이미지 가져오는 중 오류 발생:', error);
            setResolvedImageUrl('');
        }
    };

    // 이미지 저장하기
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
        link.download = `하루톡톡-${formattedDate}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
    };

    return (
        <div className="calendar">
            <div className="calendar__title">월간 감정 캘린더</div>
            <div className="calendar__subtitle">
                날짜를 클릭하면 해당 일의 대화와 요약, 감정 분석을 볼 수
                있습니다.
            </div>
            <div className="calendar__content">
                <div className="calendar__left">
                    <CalendarComponent
                        onChange={onDateChange}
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
                            <div className="calendar__diary__imgsection">
                                {isImageLoading ? (
                                    <div className="calendar__diary__loading">
                                        로딩 중...
                                    </div>
                                ) : (
                                    resolvedImageUrl && (
                                        <img
                                            className="calendar__diary__img"
                                            src={resolvedImageUrl}
                                            alt="이미지"
                                            onLoad={() =>
                                                setIsImageLoading(false)
                                            }
                                        />
                                    )
                                )}
                            </div>
                            <div className="calendar__diary__info">
                                <div className="calendar__diary__title">
                                    <div className="calendar__diary__date">
                                        {formattedDate}
                                    </div>
                                    <EmotionBar
                                        emotions={transformEmotion(
                                            selectedDiary.emotion
                                        )}
                                    />
                                </div>
                                <div className="calendar__diary__content">
                                    {selectedDiary.summary
                                        .split(/(?<=\.)\s+/) // 마침표 뒤 공백 기준 분리
                                        .map((sentence, index) => (
                                            <p key={index}>{sentence.trim()}</p>
                                        ))}
                                </div>
                                <div className="calendar__diary__btns">
                                    <button
                                        className="calendar__btn1"
                                        onClick={() => setIsModalOpen(true)}
                                    >
                                        대화보기
                                    </button>
                                    <button
                                        className="calendar__btn2"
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
                                날짜를 선택하면 해당 일의 요약을 볼 수 있어요.
                            </p>
                        </div>
                    )}
                </div>
            </div>

            {/* 대화 모달 */}
            {isModalOpen && (
                <div
                    className="calendar__modal__bg"
                    onClick={() => setIsModalOpen(false)}
                >
                    <div
                        className="calendar__modal__content"
                        onClick={(e) => e.stopPropagation()} // 모달 내부 클릭 시 닫히지 않게
                    >
                        <div className="calendar__modal__header">
                            <span>{formattedDate}의 대화 내용</span>
                            <button
                                className="calendar__modal__close"
                                onClick={() => setIsModalOpen(false)}
                            >
                                ×
                            </button>
                        </div>
                        <div
                            style={{
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '6px',
                            }}
                        >
                            {messages.length === 0 ? (
                                <div className="calendar__no__chat">
                                    <p
                                        style={{
                                            textAlign: 'center',
                                            color: '#666',
                                        }}
                                    >
                                        대화가 없습니다.
                                    </p>
                                </div>
                            ) : (
                                messages.map((msg, index) => (
                                    <div
                                        key={index}
                                        className={`calendar__message calendar__message-${msg.sender}`}
                                    >
                                        {msg.sender === 'ai' && (
                                            <img
                                                className="calendar__middle__logo"
                                                src="/logo.png"
                                                alt="ai"
                                            />
                                        )}
                                        <span>{msg.text}</span>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* 저장 레이아웃 */}
            {selectedDiary && (
                <div
                    ref={exportRef}
                    style={{
                        width: '300px',
                        padding: '20px',
                        backgroundColor: 'white',
                        display: 'none',
                    }}
                >
                    {resolvedImageUrl && (
                        <img
                            src={resolvedImageUrl}
                            alt="이미지"
                            style={{ width: '100%', borderRadius: '8px' }}
                        />
                    )}
                    <div style={{ marginTop: '10px' }}>
                        <h2
                            style={{
                                marginBottom: '8px',
                            }}
                        >
                            {formattedDate}
                        </h2>
                        <EmotionBar
                            emotions={transformEmotion(selectedDiary.emotion)}
                        />
                        <div
                            style={{
                                marginTop: '10px',
                                fontSize: '14px',
                                lineHeight: '1.6',
                            }}
                        >
                            {selectedDiary.summary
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
