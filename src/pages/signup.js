import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import axios from 'axios';
import '../styles/signup.css';

const Signup = () => {
    const [email, setEmail] = useState('');
    const [name, setName] = useState('');
    const [pw1, setPw1] = useState('');
    const [pw2, setPw2] = useState('');
    const [emailError, setEmailError] = useState('');
    const [nameError, setNameError] = useState('');
    const [pw1Error, setPw1Error] = useState('');
    const [pw2Error, setPw2Error] = useState('');

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, []);

    const navigate = useNavigate();

    // 오류 체크
    const errorCheck = async () => {
        let error = false;

        // 이메일 입력 오류
        if (email.trim() === '') {
            setEmailError('이메일을 입력해 주세요.');
            error = true;
        } else if (!email.includes('@') || !email.includes('.')) {
            setEmailError('유효한 이메일이 아닙니다.');
            error = true;
        } else {
            setEmailError('');
        }

        // 아이디 입력 오류
        if (name.trim() === '') {
            setNameError('아이디를 입력해 주세요.');
            error = true;
        } else {
            setNameError('');
        }

        // 비밀번호 입력 오류
        if (pw1.trim() === '') {
            setPw1Error('비밀번호를 입력해 주세요.');
            error = true;
        } else {
            setPw1Error('');
        }

        // 비밀번호 재입력 오류
        if (pw2.trim() === '') {
            if (!pw2Error) setPw2Error('비밀번호를 다시 입력해 주세요.');
            error = true;
        } else if (pw1.trim() !== pw2.trim()) {
            setPw2Error('비밀번호가 일치하지 않습니다.');
            error = true;
        } else {
            setPw2Error('');
        }

        if (error) return;

        const apiUrl = `https://harutalktalk.duckdns.org/api/user/create`;
        try {
            const response = await axios.post(apiUrl, {
                username: name.trim(),
                password1: pw1.trim(),
                password2: pw2.trim(),
                email: email.trim(),
            });

            if (response.status === 204) {
                alert('회원가입이 완료되었습니다! 로그인 페이지로 이동합니다.');
                navigate('/signin');
            }
        } catch (err) {
            const status = err.response.status;

            if (status === 423) {
                setEmailError('중복된 이메일입니다');
            } else if (status === 422) {
                setNameError('중복된 아이디입니다');
            } else {
                const errorDetails = err.response.data.detail;
                alert('회원가입 실패: ' + errorDetails);
            }
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            errorCheck();
        }
    };

    return (
        <div className="signup">
            <div className="signup__top">회원가입</div>
            <div className="signup__middle">
                <input
                    className="signup__input"
                    type="text"
                    placeholder="이메일을 입력해 주세요."
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <div className="error">{emailError}</div>
                <input
                    className="signup__input"
                    type="text"
                    placeholder="아이디를 입력해 주세요."
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <div className="error">{nameError}</div>
                <input
                    className="signup__input"
                    type="password"
                    placeholder="비밀번호를 입력해 주세요."
                    value={pw1}
                    onChange={(e) => setPw1(e.target.value)}
                />
                <div className="error">{pw1Error}</div>
                <input
                    className="signup__input"
                    type="password"
                    placeholder="비밀번호를 다시 입력해 주세요."
                    value={pw2}
                    onChange={(e) => setPw2(e.target.value)}
                    onKeyPress={handleKeyPress}
                />
                <div className="error">{pw2Error}</div>
                <button className="signup__btn" onClick={errorCheck}>
                    회원가입
                </button>
            </div>
            <div className="signup__bottom">
                <div className="signup__bottom__info">
                    이미 계정이 있으신가요?
                </div>
                <Link to="/signin">
                    <button className="signin__bottom__btn">로그인</button>
                </Link>
            </div>
        </div>
    );
};

export default Signup;
