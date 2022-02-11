import React, { useEffect } from "react";
import { Form, Input, Button, Checkbox } from 'antd';

import styles from './SignInForm.module.css'
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useSelector } from "../../redux/hooks";
import { signIn } from "../../redux/slice/userSlice";

export const SignInForm: React.FC = () => {

    const navigate = useNavigate()
    const dispatch = useDispatch()

    const loading = useSelector(s => s.signIn.loading)
    const error = useSelector(s => s.signIn.error)
    const jwt = useSelector(s => s.signIn.token)

    useEffect(() => {
        if (jwt !== null) {
            navigate('/', { replace: true })
        }
    }, [jwt])

    const onFinish = (values: any) => {
        console.log('Success:', values);
        dispatch(signIn({
            email: values.username,
            password: values.password
        }))
    };

    const onFinishFailed = (errorInfo: any) => {
        console.log('Failed:', errorInfo);
    };

    return (
        <Form
            className={styles["signin-form"]}
            name="basic"
            labelCol={{ span: 8 }}
            wrapperCol={{ span: 16 }}
            initialValues={{ remember: true }}
            onFinish={onFinish}
            onFinishFailed={onFinishFailed}
            autoComplete="off"
        >
            <Form.Item
                label="Username"
                name="username"
                rules={[{ required: true, message: 'Please input your username!' }]}
            >
                <Input />
            </Form.Item>

            <Form.Item
                label="Password"
                name="password"
                rules={[{ required: true, message: 'Please input your password!' }]}
            >
                <Input.Password />
            </Form.Item>

            <Form.Item name="remember" valuePropName="checked" wrapperCol={{ offset: 8, span: 16 }}>
                <Checkbox>Remember me</Checkbox>
            </Form.Item>

            <Form.Item wrapperCol={{ offset: 8, span: 16 }}>
                <Button type="primary" htmlType="submit" loading={loading}>
                    Submit
                </Button>
            </Form.Item>
        </Form>
    )
}