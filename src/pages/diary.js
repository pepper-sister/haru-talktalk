import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/diary.css';

import send from '../assets/send.svg';

const Diary = () => {
    const navigate = useNavigate();

    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [dialogueCount, setDialogueCount] = useState(0);
    const [isSummarizing, setIsSummarizing] = useState(false);
    const [summaryDone, setSummaryDone] = useState(false);

    const [date, setDate] = useState('');
    const [mood] = useState('행복 😊');
    const [diaries, setDiaries] = useState([]);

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

    const sendMessage = () => {
        if (!input.trim()) return;

        const userMessage = { sender: 'user', text: input };
        const botResponse = { sender: 'bot', text: generateBotResponse(input) };

        let updatedMessages = [...messages, userMessage, botResponse];

        const newDialogueCount = dialogueCount + 1;

        if (newDialogueCount >= 4) {
            updatedMessages = updatedMessages.filter(
                (msg) =>
                    msg.text !==
                    "오늘 일기를 다 작성했어? '일기 작성 완료'를 입력해봐! ✨"
            );
            updatedMessages.push({
                sender: 'bot',
                text: "오늘 일기를 다 작성했어? '일기 작성 완료'를 입력해봐! ✨",
            });
        }

        if (input.trim() === '일기 작성 완료') {
            updatedMessages = updatedMessages.filter(
                (msg) =>
                    msg.text !==
                    "오늘 일기를 다 작성했어? '일기 작성 완료'를 입력해봐! ✨"
            );

            setMessages(updatedMessages);
            setIsSummarizing(true);

            setTimeout(() => {
                const summaryCompleteMsg = {
                    sender: 'bot',
                    text: '요약이 완료됐어! 📘 해당 메시지를 눌러서 오늘의 일기를 확인해봐! ➔',
                    button: true,
                    clickable: true,
                };
                setMessages((prev) => [...prev, summaryCompleteMsg]);

                // 일기 요약이 완료된 후 배열에 추가
                const todayDiary = {
                    date: date,
                    messages: messages.filter((msg) => msg.sender === 'user'),
                    mood: mood,
                };

                setDiaries((prev) => [...prev, todayDiary]);
                setSummaryDone(true);
            }, 3000);
        }
        setMessages(updatedMessages);
        setInput('');
        setDialogueCount(newDialogueCount);
    };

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

    const handleMessageClick = () => {
        window.scrollTo(0, 0);
        navigate('/emotion', { state: { date: date } }); // /calendar 경로로 이동
    };

    return (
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
                />
                <div className="diary__bottom__send" onClick={sendMessage}>
                    <img
                        src={send}
                        className="diary__bottom__send__icon"
                        alt="전송"
                    />
                </div>
            </div>
        </div>
    );
};

export default Diary;
