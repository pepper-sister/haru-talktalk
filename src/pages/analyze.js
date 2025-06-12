import { useEffect, useState, useRef } from 'react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
} from 'recharts';
import '../styles/analyze.css';

const emotionLabels = ['분노', '기쁨', '불안', '당황', '슬픔', '상처'];
const emotionColors = {
    분노: '#d65f5f',
    기쁨: '#f4c95d',
    불안: '#6a8caf',
    당황: '#bca0dc',
    슬픔: '#76b5c5',
    상처: '#e3a8b2',
    기타: '#cccccc',
};

const Analyze = () => {
    const [selectedMonth, setSelectedMonth] = useState(new Date());
    const [monthlyData, setMonthlyData] = useState([]);
    const token = localStorage.getItem('token');
    const chartContainerRef = useRef(null);
    const [chartWidth, setChartWidth] = useState(0);

    const currentMonthNumber = selectedMonth.getMonth() + 1;

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, []);

    useEffect(() => {
        const handleResize = () => {
            if (chartContainerRef.current) {
                setChartWidth(chartContainerRef.current.offsetWidth);
            }
        };

        handleResize();

        window.addEventListener('resize', handleResize);

        return () => window.removeEventListener('resize', handleResize);
    }, []);

    useEffect(() => {
        const fetchData = async () => {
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
                if (!response.ok) throw new Error('서버 오류');
                const data = await response.json();

                const filtered = data.filter((entry) => {
                    const entryDate = new Date(entry.date);
                    return (
                        entryDate.getFullYear() ===
                            selectedMonth.getFullYear() &&
                        entryDate.getMonth() === selectedMonth.getMonth()
                    );
                });

                setMonthlyData(filtered);
            } catch (error) {
                console.error('데이터 로드 실패:', error);
            }
        };

        fetchData();
    }, [selectedMonth]);

    const getEmotionSummary = () => {
        const totals = new Array(6).fill(0);
        monthlyData.forEach((entry) => {
            entry.emotion.forEach((val, idx) => {
                totals[idx] += val;
            });
        });
        const sum = totals.reduce((a, b) => a + b, 0);

        const normalizedTotals = totals.map((total) =>
            sum === 0 ? 0 : (total / sum) * 100
        );

        return emotionLabels.map((label, idx) => ({
            name: label,
            value: normalizedTotals[idx],
            percent: sum === 0 ? 0 : (totals[idx] / sum) * 100,
        }));
    };

    const getDominantEmotion = () => {
        const summary = getEmotionSummary();
        if (summary.length === 0) return null;
        const validSummary = summary.filter((item) => item.value > 0);
        if (validSummary.length === 0) return null;
        return validSummary.reduce((a, b) => (a.value > b.value ? a : b)).name;
    };

    const getAIFeedback = () => {
        const dominant = getDominantEmotion();
        if (!dominant) return '이번 달도 수고 많으셨어요.';
        const msg = {
            기쁨: '이번 달은 행복한 일이 많았던 한 달이네요! 계속해서 긍정적인 에너지를 유지해봐요.',
            슬픔: '조금은 감정적으로 힘든 시기를 보내셨군요. 자신을 잘 돌보는 시간이 필요해요.',
            분노: '스트레스를 많이 받으셨을 수도 있어요. 여유를 갖고 감정을 풀어보는 것도 좋아요.',
            불안: '불안감이 자주 느껴졌어요. 스스로를 안심시키는 방법을 찾아보는 건 어때요?',
            상처: '마음에 상처가 있었던 달이네요. 회복을 위한 시간을 가져보세요.',
            당황: '예상치 못한 상황이 많았던 것 같아요. 그래도 잘 이겨내셨을 거예요!',
        };
        return msg[dominant] || '이번 달도 수고 많으셨어요.';
    };

    const pieData = getEmotionSummary();

    const CustomTick = (props) => {
        const { x, y, payload } = props;
        const emotionName = payload.value;
        const color = emotionColors[emotionName] || '#ccc';

        return (
            <g transform={`translate(${x},${y})`}>
                <text x={0} y={0} dy={16} textAnchor="middle" fill={color}>
                    {emotionName}
                </text>
            </g>
        );
    };

    const getPieOuterRadius = () => {
        if (chartWidth === 0) return '80%';
        return chartWidth < 480 ? '50%' : '80%';
    };

    return (
        <div className="analyze">
            <div className="analyze__month">
                <input
                    type="month"
                    value={`${selectedMonth.getFullYear()}-${(
                        selectedMonth.getMonth() + 1
                    )
                        .toString()
                        .padStart(2, '0')}`}
                    onChange={(e) => {
                        const [year, month] = e.target.value.split('-');
                        setSelectedMonth(
                            new Date(Number(year), Number(month) - 1, 1)
                        );
                    }}
                />
            </div>

            {monthlyData.length === 0 ? (
                <div className="analyze__no__data">
                    <p>아직 {currentMonthNumber}월 기록이 없어요.</p>
                </div>
            ) : (
                <>
                    <div className="analyze__top">
                        <p>
                            {currentMonthNumber}월에는{' '}
                            <strong>
                                {getDominantEmotion()
                                    ? getDominantEmotion()
                                    : '아직 기록된 감정이 없어요.'}{' '}
                            </strong>
                            감정을 가장 많이 느꼈어요.
                        </p>
                    </div>
                    <div className="analyze__middle">
                        <div
                            className="analyze__section"
                            ref={chartContainerRef}
                        >
                            <h2>감정 비율</h2>
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={pieData}
                                        dataKey="value"
                                        nameKey="name"
                                        cx="50%"
                                        cy="50%"
                                        outerRadius={getPieOuterRadius()}
                                        label={({ name, percent }) =>
                                            `${name} ${percent.toFixed(1)}%`
                                        }
                                    >
                                        {pieData.map((entry, index) => (
                                            <Cell
                                                key={`cell-${index}`}
                                                fill={
                                                    emotionColors[entry.name] ||
                                                    '#ccc'
                                                }
                                            />
                                        ))}
                                    </Pie>
                                </PieChart>
                            </ResponsiveContainer>
                        </div>

                        <div className="analyze__section">
                            <h2>감정 점수</h2>
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={pieData}>
                                    <XAxis
                                        dataKey="name"
                                        tick={<CustomTick />}
                                    />
                                    <YAxis hide={true} />
                                    <Tooltip
                                        formatter={(value) =>
                                            `${value.toFixed(1)} 점`
                                        }
                                    />
                                    <Bar dataKey="value">
                                        {pieData.map((entry, index) => (
                                            <Cell
                                                key={`bar-${index}`}
                                                fill={
                                                    emotionColors[entry.name] ||
                                                    '#ccc'
                                                }
                                            />
                                        ))}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                    <div className="analyze__feed">
                        <p>{getAIFeedback()}</p>
                    </div>
                </>
            )}
        </div>
    );
};

export default Analyze;
