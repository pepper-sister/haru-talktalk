import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Link } from 'react-router-dom';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMoon, faSun } from '@fortawesome/free-solid-svg-icons';
import '../styles/header.css';

const Header = () => {
    const [isDarkMode, setIsDarkMode] = useState(false);
    const { isLoggedIn, logout } = useAuth();

    useEffect(() => {
        document.body.classList.add('light__mode'); // 기본값: 라이트 모드
    }, []);

    const toggleDarkMode = () => {
        setIsDarkMode(!isDarkMode);
        if (!isDarkMode) {
            document.body.classList.add('dark__mode');
            document.body.classList.remove('light__mode');
        } else {
            document.body.classList.add('light__mode');
            document.body.classList.remove('dark__mode');
        }
    };

    return (
        <header>
            <div className="header__left">
                <Link to="/">
                    <img
                        className="header__left__logo"
                        src="/logo.png"
                        alt="Designed by Freepik"
                    />
                </Link>
                <div className="header__left__name">하루톡톡</div>
            </div>
            <div className="header__right">
                <FontAwesomeIcon
                    icon={isDarkMode ? faSun : faMoon}
                    className={`header__right__mode ${isDarkMode ? 'visible' : ''}`}
                    onClick={toggleDarkMode}
                />
                {isLoggedIn ? (
                    <button className="header__right__logout" onClick={logout}>
                        로그아웃
                    </button>
                ) : (
                    <>
                        <Link to="/signin">
                            <button className="header__right__signin">
                                로그인
                            </button>
                        </Link>
                        <Link to="/signup">
                            <button className="header__right__signup">
                                회원가입
                            </button>
                        </Link>
                    </>
                )}
            </div>
        </header>
    );
};

export default Header;
