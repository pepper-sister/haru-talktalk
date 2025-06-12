import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import '../styles/signin.css';

const Signin = () => {
    const [name, setName] = useState('');
    const [pw, setPw] = useState('');
    const [nameError, setNameError] = useState('');
    const [pwError, setPwError] = useState('');
    const [loginError, setLoginError] = useState('');

    const navigate = useNavigate();
    const { login } = useAuth();

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, []);

    // 오류 체크
    const errorCheck = async () => {
        let error = false;
        setLoginError('');

        // 아이디 입력 오류
        if (name.trim() === '') {
            setNameError('아이디를 입력해 주세요.');
            error = true;
        } else {
            setNameError('');
        }

        // 비밀번호 입력 오류
        if (pw.trim() === '') {
            setPwError('비밀번호를 입력해 주세요.');
            error = true;
        } else {
            setPwError('');
        }

        if (error) return;

        const formData = new URLSearchParams();
        formData.append('grant_type', 'password');
        formData.append('username', name);
        formData.append('password', pw);

        const apiUrl = `https://harutalktalk.duckdns.org/api/user/login`;

        try {
            const response = await fetch(apiUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: formData,
            });

            const data = await response.json();

            if (response.ok) {
                login(data.access_token); // 로그인 true, token 저장
                navigate('/');
            } else {
                setLoginError(data.message || '로그인에 실패했습니다.');
            }
        } catch (error) {
            setLoginError('서버와의 통신 중 오류가 발생했습니다.');
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            errorCheck();
        }
    };

    return (
        <div className="signin">
            <div className="signin__top">로그인</div>
            <div className="signin__middle">
                <input
                    className="signin__input"
                    type="text"
                    placeholder="아이디를 입력해 주세요."
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <div className="error">{nameError}</div>
                <input
                    className="signin__input"
                    type="password"
                    placeholder="비밀번호를 입력해 주세요."
                    value={pw}
                    onChange={(e) => setPw(e.target.value)}
                    onKeyPress={handleKeyPress}
                />
                <div className="error">{pwError}</div>
                <button className="signin__btn" onClick={errorCheck}>
                    로그인
                </button>
                <div className="error">{loginError}</div>
            </div>
            <div className="signin__bottom">
                <div className="signin__bottom__info">계정이 없으신가요?</div>
                <Link to="/signup">
                    <button className="signin__bottom__btn">회원가입</button>
                </Link>
            </div>
        </div>
    );
};

export default Signin;
