import React from "react";
import { Form, Input, Button, Checkbox } from 'antd';

import styles from './RegisterForm.module.css'
import axios from "axios";
import { useNavigate } from "react-router-dom";

export const RegisterForm: React.FC = () => {

    const navigate = useNavigate()

    const onFinish = async (values: any) => {
        console.log('Success:', values);
        try {
            await axios.post("http://123.56.149.216:8080/auth/register", {
                email: values.username,
                password: values.password,
                confirmPassword: values.confirm,
            })
            navigate('/signin', { replace: true })
        } catch (error) {
            alert("注册失败!");
        }
    };

    const onFinishFailed = (errorInfo: any) => {
        console.log('Failed:', errorInfo);
    };

    const [form] = Form.useForm();
    const usernameRequire = [
        { required: true, whitespace: true, message: '用户名必须输入' },
        { min: 4, message: '用户名至少4位' },
        { max: 12, message: '用户名最多12位' },
        { pattern: /^[a-zA-Z0-9_]+$/, message: '用户名必须是英文、数字或下划线组成' },
    ];

    const passwordRequire = [
        { required: true, whitespace: true, message: '用户名必须输入' },
        { min: 4, message: '用户名至少4位' },
        { max: 12, message: '用户名最多12位' },
        { pattern: /^[a-zA-Z0-9_]+$/, message: '用户名必须是英文、数字或下划线组成' },
    ];

    const validatePsw = ({ getFieldValue }) => {
        return {
            validator: (_, value) => {
                if (!value || getFieldValue("password") === value) {
                    return Promise.resolve();
                }
                return Promise.reject(new Error("两次输入密码不一致，请重新输入!"));
            },
        };
    };

    return (
        <Form
            className={styles["register-form"]}
            name="basic"
            labelCol={{ span: 8 }}
            wrapperCol={{ span: 16 }}
            initialValues={{ remember: true }}
            onFinish={onFinish}
            onFinishFailed={onFinishFailed}
            autoComplete="off"
            form={form}
        >
            <Form.Item
                label="Username"
                name="username"
                rules={usernameRequire}
            >
                <Input />
            </Form.Item>

            <Form.Item
                label="Password"
                name="password"
                rules={passwordRequire}
            >
                <Input.Password />
            </Form.Item>

            <Form.Item
                label="Confirm Password"
                name="confirm"
                // dependencies={["password"]}
                validateTrigger="onBlur"
                // hasFeedback
                rules={[validatePsw]}
            >
                <Input.Password />
            </Form.Item>

            <Form.Item name="remember" valuePropName="checked" wrapperCol={{ offset: 8, span: 16 }}>
                <Checkbox>Remember me</Checkbox>
            </Form.Item>

            <Form.Item wrapperCol={{ offset: 8, span: 16 }}>
                <Button type="primary" htmlType="submit">
                    Submit
                </Button>
            </Form.Item>
        </Form>
    )
}