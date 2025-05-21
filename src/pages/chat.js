import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

import send from '../assets/send.svg';
import '../styles/chat.css';

const Chat = () => {
    window.scrollTo({ top: 0 });

    const navigate = useNavigate();

    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [dialogueCount, setDialogueCount] = useState(0);
    const [summaryDone, setSummaryDone] = useState(false);
    const [diaryComplete, setDiaryComplete] = useState(false);

    const [date, setDate] = useState('');
    const [mood] = useState('행복 😊');
    const [, setDiaries] = useState([]);

    const completeRef = useRef(null);

    useEffect(() => {
        const today = new Date();
        const formattedDate = today.toLocaleDateString('ko-KR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            weekday: 'long',
        });
        setDate(formattedDate);
    }, []);

    useEffect(() => {
        const welcomeMessage = {
            sender: 'bot',
            text: '안녕! 오늘 하루는 어땠어? 😊',
        };
        setMessages([welcomeMessage]);
    }, []);

    useEffect(() => {
        completeRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'end',
            inline: 'nearest',
        });
    }, [messages, input]);

    const sendMessage = () => {
        if (!input.trim()) return;

        const userMessage = { sender: 'user', text: input };
        const botResponse = { sender: 'bot', text: generateBotResponse(input) };

        let updatedMessages = [...messages, userMessage, botResponse];
        const newDialogueCount = dialogueCount + 1;

        setMessages(updatedMessages);
        setInput('');
        setDialogueCount(newDialogueCount);
    };

    // TODO: 백엔드 연결로 챗봇 기능 추가

    const generateBotResponse = (message) => {
        if (message.includes('날씨')) {
            return '그랬구나! 날씨가 좋으면 기분도 좋지~ 그래서 오늘 무슨 일을 했어? ☀️';
        } else if (message.includes('바다')) {
            return '와~ 바다에 갔구나! 바닷바람이 기분 좋았겠다. 가장 즐거웠던 순간은 언제였어? 🌊';
        } else if (message.includes('바람')) {
            return '시원한 바람이 기분을 날아가게 했겠네! 어떤 생각이 들었어? 🌬️';
        } else if (message.includes('살고싶다')) {
            return '그만큼 마음에 들었나 보네! 거기서 살면 어떤 하루를 보내고 싶어? 🏖️';
        } else if (message.includes('일기 작성 완료')) {
            return '일기 요약을 준비하고 있어! 잠시만 기다려 봐 📝';
        }
        return '계속 이야기해 줘! 더 기억에 남는 일이 있어? 😊';
    };

    const handleDiaryCompletion = () => {
        const todayDiary = {
            date: date,
            messages: messages.filter((msg) => msg.sender === 'user'),
            mood: mood,
        };

        setDiaries((prev) => [...prev, todayDiary]);
        setDiaryComplete(true);

        setTimeout(() => {
            setSummaryDone(true);
            setMessages((prev) => [
                ...prev,
                {
                    sender: 'bot',
                    text: '일기 작성이 완료되었어! 일기를 확인해봐! 📘',
                },
            ]);
        }, 3000);
    };

    return (
        <div className="chat">
            <div className="chat__title">오늘 하루를 기록해보세요.</div>
            <div className="chat__tap">
                <button className="chat__tap__btn">나의 하루 기록하기</button>
            </div>

            <div className="chat__content">
                <div className="diary">
                    <div className="diary__middle">
                        {messages.map((msg, index) => (
                            <div
                                key={index}
                                className={`message ${msg.sender} ${msg.clickable ? 'clickable' : ''}`}
                                onClick={() => {
                                    msg.clickable && handleMessageClick();
                                }}
                            >
                                {msg.sender === 'bot' && (
                                    <img
                                        className="diary__middle__logo"
                                        src="/logo.png"
                                        alt="bot"
                                    />
                                )}
                                <span>{msg.text}</span>
                            </div>
                        ))}
                    </div>

                    <div className="diary__bottom">
                        <textarea
                            className="diary__bottom__input"
                            placeholder="메시지를 입력하세요."
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyPress={(e) => {
                                if (e.key === 'Enter' && !e.shiftKey) {
                                    e.preventDefault();
                                    sendMessage();
                                }
                            }}
                        />
                        <div
                            className="diary__bottom__send"
                            onClick={sendMessage}
                        >
                            <img
                                src={send}
                                className="diary__bottom__send__icon"
                                alt="전송"
                            />
                        </div>
                    </div>

                    <div className="diary__complete" ref={completeRef}>
                        <button
                            className="complete__write"
                            onClick={handleDiaryCompletion}
                            disabled={dialogueCount < 4 || diaryComplete}
                        >
                            일기 작성 완료
                        </button>
                        <button
                            className="complete__view"
                            onClick={() =>
                                navigate('/emotion', { state: { date: date } })
                            }
                            disabled={!summaryDone}
                        >
                            일기 보러가기
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Chat;
