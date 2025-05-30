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

    const [, setDiaries] = useState([]);

    const completeRef = useRef(null);
    const sendBtnRef = useRef(null);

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

        sendBtnRef.current.disabled = true;

        const userMessage = {
            sender: 'user',
            text: input,
        };
        const newMessages = [...messages, userMessage];
        setMessages(newMessages);
        setMessages((prev) => [...prev, userMessage]);
        setInput('');
        setDialogueCount((prev) => prev + 1);

        try {
            const response = await fetch(
                'https://harutalktalk.duckdns.org/api/chat/talk',
                {
                    method: 'POST',
                    headers: {
                        accept: 'application/json',
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        message: input,
                        conversation: messages.map((msg) => ({
                            speaker: msg.sender === 'user' ? 'user' : 'ai',
                            message: msg.text,
                        })),
                    }),
                }
            );

            if (!response.ok) throw new Error('서버 응답 실패');

            const data = await response.json();

            const botMessage = {
                sender: 'bot',
                text: data.response || '응답을 받아올 수 없었어요 😢',
            };

            sendBtnRef.current.disabled = false;

            setMessages((prev) => [...prev, botMessage]);
        } catch (error) {
            const errorMessage = {
                sender: 'bot',
                text: '오류가 발생했어요. 잠시 후 다시 시도해 주세요. ⚠️',
            };
            setMessages((prev) => [...prev, errorMessage]);
            console.error(error);
        }
    };

    const handleDiaryCompletion = async () => {
        document.getElementById('diary__bottom__input').disabled = true;
        document.getElementById('diary__bottom__input').placeholder =
            '일기 요약 중...';
        sendBtnRef.current.disabled = true;

        const todayDiary = {
            conversation: messages.map((msg) => ({
                speaker: msg.sender === 'user' ? 'user' : 'ai',
                message: msg.text,
            })),
        };

        setDiaries((prev) => [...prev, todayDiary]);
        setDiaryComplete(true);

        const token = localStorage.getItem('token');

        try {
            const response = await fetch(
                'https://harutalktalk.duckdns.org/api/chat/save',
                {
                    method: 'POST',
                    headers: {
                        accept: 'application/json',
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify(todayDiary),
                }
            );

            if (!response.ok) throw new Error('요약 요청 실패');

            setSummaryDone(true);
            document.getElementById('diary__bottom__input').placeholder =
                '일기 작성 완료!';
            setMessages((prev) => [
                ...prev,
                {
                    sender: 'bot',
                    text: '일기 작성이 완료되었어! 일기를 확인해봐! 📘',
                },
            ]);
        } catch (error) {
            console.error(error);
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
                            id="diary__bottom__input"
                            className="diary__bottom__input"
                            placeholder={'메시지를 입력하세요.'}
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyPress={(e) => {
                                if (e.key === 'Enter' && !e.shiftKey) {
                                    e.preventDefault();
                                    sendMessage();
                                }
                            }}
                        />
                        <button
                            className="diary__bottom__send"
                            ref={sendBtnRef}
                            onClick={sendMessage}
                        >
                            <img
                                src={send}
                                className="diary__bottom__send__icon"
                                alt="전송"
                            />
                        </button>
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
                            onClick={() => navigate('/emotion')}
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
