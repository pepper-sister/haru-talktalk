import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import '../styles/home.css';

import diary from '../assets/diary.png';
import calendar from '../assets/calendar.png';

const Home = () => {
    const navigate = useNavigate();
    const { isLoggedIn } = useAuth();
    const [showModal, setShowModal] = useState(false);

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, []);

    const handleWriteDiary = async () => {
        if (!isLoggedIn) {
            alert('로그인을 먼저 해주세요!');
            navigate('/signin');
            return;
        }

        try {
            const token = localStorage.getItem('token');
            const response = await fetch(
                'https://harutalktalk.duckdns.org/api/chat/diaries',
                {
                    headers: {
                        accept: 'application/json',
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            if (!response.ok) throw new Error('데이터 조회 실패');

            const data = await response.json();

            const today = new Date();
            const hasWrittenToday = data.some((entry) => {
                const entryDate = new Date(entry.date);
                return (
                    entryDate.getFullYear() === today.getFullYear() &&
                    entryDate.getMonth() === today.getMonth() &&
                    entryDate.getDate() === today.getDate()
                );
            });

            if (hasWrittenToday) {
                // setShowModal(true); // 모달 표시
                navigate('/chat'); // 나중에 지우기 (하루 일기 제한 없앰)
            } else {
                navigate('/chat');
            }
        } catch (error) {
            console.error('오늘 기록 여부 확인 중 오류:', error);
        }
    };

    const handleCloseModal = () => {
        setShowModal(false);
    };

    const handleSeeDiary = () => {
        if (!isLoggedIn) {
            alert('로그인을 먼저 해주세요!');
            navigate('/signin');
        } else {
            navigate('/emotion');
        }
    };

    return (
        <div className="home">
            <div className="home__top">
                <div className="home__top__title">
                    하루를 정리해주는
                    <br />
                    나만의 AI 친구
                </div>
                <div className="home__top__subtitle">
                    당신의 하루를 위로하고, <br />
                    분석하여 기록해주는 AI 서비스
                </div>
                <div className="home__top__list">
                    <button
                        className="home__top__write"
                        onClick={handleWriteDiary}
                    >
                        대화 시작하기
                    </button>
                    <button className="home__top__see" onClick={handleSeeDiary}>
                        기록 보기
                    </button>
                </div>

                <motion.div
                    className="bubble pastel-pink bubble-1"
                    animate={{ y: [0, -15, 0] }}
                    transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: 'easeInOut',
                    }}
                />
                <motion.div
                    className="bubble pastel-blue bubble-2"
                    animate={{ y: [0, -10, 0] }}
                    transition={{
                        duration: 2.5,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: 0.5,
                    }}
                />
                <motion.div
                    className="bubble pastel-yellow bubble-3"
                    animate={{ y: [0, -20, 0] }}
                    transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: 1,
                    }}
                />
                <motion.div
                    className="bubble pastel-green bubble-4"
                    animate={{ y: [0, -12, 0] }}
                    transition={{
                        duration: 3.5,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: 1.5,
                    }}
                />
            </div>

            <div className="home__middle">
                <div className="home__middle__title">주요 기능</div>
                <div className="home__middle__list">
                    <div className="home__middle__info">
                        <img
                            className="home__middle__info__img"
                            src={diary}
                            alt="RIkas Dzihab - Flaticon"
                        />
                        <div className="home__middle__info__title">
                            나의 하루 기록하기
                        </div>
                        <div className="home__middle__info__subtitle">
                            AI와 대화하며 오늘을 기록하고, <br />
                            하루 요약과 감정 분석, 오늘의 이미지를 받을 수
                            있습니다.
                        </div>
                    </div>
                    <div className="home__middle__info">
                        <img
                            className="home__middle__info__img"
                            src={calendar}
                            alt="smashingstocks - Flaticon"
                        />
                        <div className="home__middle__info__title">
                            감정으로 보는 나의 하루
                        </div>
                        <div className="home__middle__info__subtitle">
                            달력에서 감정 색상으로 매일매일의 감정변화를 확인할
                            수 있고, <br />
                            나의 기록을 보고 저장할 수 있습니다.
                        </div>
                    </div>
                </div>
            </div>

            <div className="home__bottom">
                <div className="home__bottom__title">
                    지금 바로 하루톡톡을 시작해보세요!
                </div>
                <div className="home__bottom__subtitle">
                    당신의 하루와 감정을 AI와 함께 기록하고 분석하며 더 나은
                    내일을 만들어보세요.
                </div>

                <motion.div
                    className="bubble gray bubble-5"
                    animate={{ y: [0, -15, 0] }}
                    transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: 'easeInOut',
                    }}
                />
                <motion.div
                    className="bubble gray bubble-6"
                    animate={{ y: [0, -10, 0] }}
                    transition={{
                        duration: 2.5,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: 0.5,
                    }}
                />
                <motion.div
                    className="bubble gray bubble-7"
                    animate={{ y: [0, -20, 0] }}
                    transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: 1,
                    }}
                />
                <motion.div
                    className="bubble gray bubble-8"
                    animate={{ y: [0, -12, 0] }}
                    transition={{
                        duration: 3.5,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: 1.5,
                    }}
                />
            </div>

            {showModal && (
                <div
                    className="home__modal__overlay"
                    onClick={handleCloseModal}
                >
                    <div
                        className="home__modal"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <p>오늘은 이미 일기를 작성했어요!</p>
                        <div className="home__modal__btn">
                            <button
                                className="home__modal__okbtn"
                                onClick={handleCloseModal}
                            >
                                확인
                            </button>
                            <button
                                className="home__modal__seebtn"
                                onClick={handleSeeDiary}
                            >
                                일기 보기
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Home;
