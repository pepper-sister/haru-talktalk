import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

import send from '../assets/send.svg';
import '../styles/chat.css';

const Chat = () => {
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

    const sendMessage = async () => {
        if (!input.trim()) return;

        const userMessage = { sender: 'user', text: input };
        setMessages((prevMessages) => [...prevMessages, userMessage]);
        setInput('');
        setDialogueCount((prev) => prev + 1);

        try {
            const apiUrl = `https://harutalktalk.duckdns.org/api/chat/talk`;
            const response = await fetch(apiUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ message: input }),
            });

            const data = await response.json();

            if (response.ok && data?.response) {
                const botMessage = { sender: 'bot', text: data.response };
                setMessages((prevMessages) => [...prevMessages, botMessage]);
            } else {
                const errorMessage = {
                    sender: 'bot',
                    text: '죄송해요, 답장을 받을 수 없었어요. 다시 시도해 주세요.',
                };
                setMessages((prevMessages) => [...prevMessages, errorMessage]);
            }
        } catch (error) {
            const errorMessage = {
                sender: 'bot',
                text: '서버와의 연결 중 오류가 발생했어요. 나중에 다시 시도해 주세요.',
            };
            setMessages((prevMessages) => [...prevMessages, errorMessage]);
        }
    };

    const handleDiaryCompletion = async () => {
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

        const conversation = [];
        for (let i = 0; i < messages.length - 1; i++) {
            if (
                messages[i].sender === 'user' &&
                messages[i + 1].sender === 'bot'
            ) {
                conversation.push({
                    user: messages[i].text,
                    bot: messages[i + 1].text,
                });
            }
        }

        const token = localStorage.getItem('token');

        try {
            const apiUrl = `https://harutalktalk.duckdns.org/api/chat/save`;
            const response = await fetch(apiUrl, {
                method: 'POST',
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    conversation: [{ additionalProp1: conversation }],
                }),
            });

            if (!response.ok) {
                throw new Error('저장 실패');
            }
        } catch (error) {
            const errorMessage = {
                sender: 'bot',
                text: '대화를 저장하는 중 문제가 발생했어요. 다시 시도해 주세요.',
            };
            setMessages((prevMessages) => [...prevMessages, errorMessage]);
        }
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
                                className={`message ${msg.sender}`}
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
