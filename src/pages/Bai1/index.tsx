import { Button, Card, Input, Space, Typography, Alert, List, Tag } from 'antd';
import { useState, useEffect } from 'react';
import { ReloadOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

const Bai1 = () => {
	const [targetNumber, setTargetNumber] = useState<number>(0);
	const [guess, setGuess] = useState<string>('');
	const [attempts, setAttempts] = useState<number>(0);
	const [message, setMessage] = useState<string>('');
	const [gameStatus, setGameStatus] = useState<'playing' | 'won' | 'lost'>('playing');
	const [history, setHistory] = useState<Array<{ guess: number; result: string }>>([]);

	const initGame = () => {
		const randomNum = Math.floor(Math.random() * 100) + 1;
		setTargetNumber(randomNum);
		setGuess('');
		setAttempts(0);
		setMessage('');
		setGameStatus('playing');
		setHistory([]);
	};

	useEffect(() => {
		initGame();
	}, []);

	const handleGuess = () => {
		const guessNum = parseInt(guess);

		if (isNaN(guessNum) || guessNum < 1 || guessNum > 100) {
			setMessage('Vui lòng nhập số từ 1 đến 100!');
			return;
		}

		const newAttempts = attempts + 1;
		setAttempts(newAttempts);

		let result = '';
		if (guessNum < targetNumber) {
			result = 'Bạn đoán quá thấp!';
			setMessage(result);
			setHistory([...history, { guess: guessNum, result }]);
		} else if (guessNum > targetNumber) {
			result = 'Bạn đoán quá cao!';
			setMessage(result);
			setHistory([...history, { guess: guessNum, result }]);
		} else {
			result = 'Chúc mừng! Bạn đã đoán đúng!';
			setMessage(result);
			setGameStatus('won');
			setHistory([...history, { guess: guessNum, result }]);
		}

		if (newAttempts >= 10 && guessNum !== targetNumber) {
			setMessage(`Bạn đã hết lượt! Số đúng là ${targetNumber}.`);
			setGameStatus('lost');
		}

		setGuess('');
	};

	const handleKeyPress = (e: React.KeyboardEvent) => {
		if (e.key === 'Enter' && gameStatus === 'playing') {
			handleGuess();
		}
	};

	return (
		<div style={{ maxWidth: 800, margin: '0 auto', padding: '20px' }}>
			<Card
				title={
					<Space>
						<Title level={3} style={{ margin: 0 }}>
							Trò Chơi Đoán Số
						</Title>
					</Space>
				}
				extra={
					<Button icon={<ReloadOutlined />} onClick={initGame} type="primary">
						Chơi lại
					</Button>
				}
			>
				<Space direction="vertical" size="large" style={{ width: '100%' }}>
					<div>
						<Text strong>Số lượt còn lại: </Text>
						<Tag color={attempts >= 8 ? 'red' : 'green'} style={{ fontSize: 16 }}>
							{10 - attempts}
						</Tag>
					</div>

					{gameStatus === 'playing' && (
						<Input.Group compact style={{ display: 'flex' }}>
							<Input
								size="large"
								placeholder="Nhập số dự đoán của bạn (1-100)"
								value={guess}
								onChange={(e) => setGuess(e.target.value)}
								onKeyPress={handleKeyPress}
								type="number"
								min={1}
								max={100}
								style={{ flex: 1 }}
							/>
							<Button size="large" type="primary" onClick={handleGuess}>
								Đoán
							</Button>
						</Input.Group>
					)}

					{message && (
						<Alert
							message={message}
							type={
								gameStatus === 'won'
									? 'success'
									: gameStatus === 'lost'
									? 'error'
									: 'warning'
							}
							showIcon
						/>
					)}

					{history.length > 0 && (
						<Card title="Lịch sử đoán" size="small">
							<List
								dataSource={history}
								renderItem={(item, index) => (
									<List.Item>
										<Space>
											<Tag color="blue">Lần {index + 1}</Tag>
											<Text>Số đoán: {item.guess}</Text>
											<Text type="secondary">→ {item.result}</Text>
										</Space>
									</List.Item>
								)}
							/>
						</Card>
					)}
				</Space>
			</Card>
		</div>
	);
};

export default Bai1;
