import { Button, Card, Input, List, Modal, Form, Space, Typography, Popconfirm, Tag } from 'antd';
import { useState, useEffect } from 'react';
import {
	PlusOutlined,
	EditOutlined,
	DeleteOutlined,
	CheckCircleOutlined,
	ClockCircleOutlined,
} from '@ant-design/icons';

const { Title } = Typography;

interface Todo {
	id: number;
	title: string;
	description: string;
	completed: boolean;
	createdAt: string;
}

const Bai2 = () => {
	const [todos, setTodos] = useState<Todo[]>([]);
	const [isModalVisible, setIsModalVisible] = useState(false);
	const [editingTodo, setEditingTodo] = useState<Todo | null>(null);
	const [form] = Form.useForm();

	useEffect(() => {
		loadTodos();
	}, []);

	const loadTodos = () => {
		const storedTodos = localStorage.getItem('todoList');
		if (storedTodos) {
			setTodos(JSON.parse(storedTodos));
		}
	};

	const saveTodos = (newTodos: Todo[]) => {
		localStorage.setItem('todoList', JSON.stringify(newTodos));
		setTodos(newTodos);
	};

	const handleAdd = () => {
		setEditingTodo(null);
		form.resetFields();
		setIsModalVisible(true);
	};

	const handleEdit = (todo: Todo) => {
		setEditingTodo(todo);
		form.setFieldsValue({
			title: todo.title,
			description: todo.description,
		});
		setIsModalVisible(true);
	};

	const handleDelete = (id: number) => {
		const newTodos = todos.filter((todo) => todo.id !== id);
		saveTodos(newTodos);
	};

	const handleToggleComplete = (id: number) => {
		const newTodos = todos.map((todo) =>
			todo.id === id ? { ...todo, completed: !todo.completed } : todo
		);
		saveTodos(newTodos);
	};

	const handleSubmit = (values: { title: string; description: string }) => {
		if (editingTodo) {
			const newTodos = todos.map((todo) =>
				todo.id === editingTodo.id
					? { ...todo, title: values.title, description: values.description }
					: todo
			);
			saveTodos(newTodos);
		} else {
			const newTodo: Todo = {
				id: Date.now(),
				title: values.title,
				description: values.description,
				completed: false,
				createdAt: new Date().toLocaleString('vi-VN'),
			};
			saveTodos([newTodo, ...todos]);
		}
		setIsModalVisible(false);
		form.resetFields();
	};

	const handleCancel = () => {
		setIsModalVisible(false);
		form.resetFields();
		setEditingTodo(null);
	};

	return (
		<div style={{ maxWidth: 900, margin: '0 auto', padding: '20px' }}>
			<Card
				title={
					<Space>
						<Title level={3} style={{ margin: 0 }}>
							Danh Sách Công Việc
						</Title>
					</Space>
				}
				extra={
					<Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
						Thêm mới
					</Button>
				}
			>
				<List
					locale={{ emptyText: 'Chưa có công việc nào. Hãy thêm mới!' }}
					dataSource={todos}
					renderItem={(todo) => (
						<List.Item
							actions={[
								<Button
									icon={<EditOutlined />}
									onClick={() => handleEdit(todo)}
									type="link"
								>
									Sửa
								</Button>,
								<Popconfirm
									title="Bạn có chắc muốn xóa công việc này?"
									onConfirm={() => handleDelete(todo.id)}
									okText="Xóa"
									cancelText="Hủy"
								>
									<Button icon={<DeleteOutlined />} type="link" danger>
										Xóa
									</Button>
								</Popconfirm>,
							]}
						>
							<List.Item.Meta
								avatar={
									<Button
										type="text"
										icon={
											todo.completed ? (
												<CheckCircleOutlined
													style={{ fontSize: 24, color: '#52c41a' }}
												/>
											) : (
												<ClockCircleOutlined
													style={{ fontSize: 24, color: '#faad14' }}
												/>
											)
										}
										onClick={() => handleToggleComplete(todo.id)}
									/>
								}
								title={
									<Space>
										<span
											style={{
												textDecoration: todo.completed
													? 'line-through'
													: 'none',
												color: todo.completed ? '#999' : '#000',
											}}
										>
											{todo.title}
										</span>
										{todo.completed ? (
											<Tag color="success">Hoàn thành</Tag>
										) : (
											<Tag color="warning">Chưa hoàn thành</Tag>
										)}
									</Space>
								}
								description={
									<div>
										<div
											style={{
												color: todo.completed ? '#999' : '#666',
											}}
										>
											{todo.description}
										</div>
										<div style={{ fontSize: 12, color: '#999', marginTop: 8 }}>
											Tạo lúc: {todo.createdAt}
										</div>
									</div>
								}
							/>
						</List.Item>
					)}
				/>
			</Card>

			<Modal
				title={editingTodo ? 'Chỉnh sửa công việc' : 'Thêm công việc mới'}
				visible={isModalVisible}
				onCancel={handleCancel}
				footer={null}
				destroyOnClose
			>
				<Form form={form} layout="vertical" onFinish={handleSubmit}>
					<Form.Item
						label="Tiêu đề"
						name="title"
						rules={[{ required: true, message: 'Vui lòng nhập tiêu đề!' }]}
					>
						<Input placeholder="Nhập tiêu đề công việc" />
					</Form.Item>

					<Form.Item
						label="Mô tả"
						name="description"
						rules={[{ required: true, message: 'Vui lòng nhập mô tả!' }]}
					>
						<Input.TextArea rows={4} placeholder="Nhập mô tả chi tiết" />
					</Form.Item>

					<Form.Item style={{ marginBottom: 0 }}>
						<Space>
							<Button type="primary" htmlType="submit">
								{editingTodo ? 'Cập nhật' : 'Thêm mới'}
							</Button>
							<Button onClick={handleCancel}>Hủy</Button>
						</Space>
					</Form.Item>
				</Form>
			</Modal>
		</div>
	);
};

export default Bai2;
