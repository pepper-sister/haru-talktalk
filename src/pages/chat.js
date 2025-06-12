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

    const [, setDiaries] = useState([]);

    const completeRef = useRef(null);
    const sendBtnRef = useRef(null);

    useEffect(() => {
        window.scrollTo({ top: 0 });

        const welcomeMessage = {
            sender: 'bot',
            text: '안녕! 오늘 하루는 어땠어? 😊',
        };
        setMessages([welcomeMessage]);
    }, []);

    useEffect(() => {
        if (completeRef.current) {
            completeRef.current.scrollIntoView({
                behavior: 'smooth',
                block: 'end',
            });
        }
    }, [messages]);

    // 메시지 전송 & 챗봇 대답 받아오기
    const sendMessage = async () => {
        if (!input.trim()) return;

        sendBtnRef.current.disabled = true;

        const userMessage = { sender: 'user', text: input };
        setMessages((prev) => [...prev, userMessage]);
        setInput('');
        setDialogueCount((prev) => prev + 1);

        // 메시지 전송 후 스크롤을 명시적으로 호출
        setTimeout(() => {
            if (completeRef.current) {
                completeRef.current.scrollIntoView({
                    behavior: 'smooth',
                    block: 'end',
                });
            }
        }, 100); // DOM 업데이트를 기다릴 약간의 지연 시간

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
            // 봇 메시지 추가 후에도 스크롤
            setTimeout(() => {
                if (completeRef.current) {
                    completeRef.current.scrollIntoView({
                        behavior: 'smooth',
                        block: 'end',
                    });
                }
            }, 100);
        } catch (error) {
            const errorMessage = {
                sender: 'bot',
                text: '오류가 발생했어요. 잠시 후 다시 시도해 주세요. ⚠️',
            };
            setMessages((prev) => [...prev, errorMessage]);
            console.error(error);
        }
    };

    // 대화 요약중 표시
    const handleDiaryCompletion = async () => {
        document.getElementById('diary__bottom__input').disabled = true;
        document.getElementById('diary__bottom__input').placeholder =
            '대화 요약 중...';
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
                '대화 요약 완료!';
            setMessages((prev) => [
                ...prev,
                {
                    sender: 'bot',
                    text: '대화 요약이 완료되었어! 오늘 요약을 확인해봐! 📘',
                },
            ]);
            // 요약 완료 메시지 추가 후에도 스크롤
            setTimeout(() => {
                if (completeRef.current) {
                    completeRef.current.scrollIntoView({
                        behavior: 'smooth',
                        block: 'end',
                    });
                }
            }, 100);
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

                    <div className="diary__complete">
                        <button
                            className="complete__write"
                            onClick={handleDiaryCompletion}
                            disabled={dialogueCount < 3 || diaryComplete}
                        >
                            대화 완료
                        </button>
                        <button
                            className="complete__view"
                            onClick={() => navigate('/emotion')}
                            disabled={!summaryDone}
                        >
                            요약 보러가기
                        </button>
                    </div>

                    <div ref={completeRef}></div>
                </div>
            </div>
        </div>
    );
};

export default Chat;
