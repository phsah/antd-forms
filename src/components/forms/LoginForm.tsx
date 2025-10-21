import { Form, Input, Button, type FormProps, message } from "antd";
import { useLoginMutation, useGoogleLoginMutation } from "../../services/userService.ts";
import { useDispatch } from "react-redux";
import { setTokens } from "../../store/authSlice.ts";
import { Link, useNavigate } from "react-router";
import type { ILoginRequest } from "../../types/users/ILoginRequest.ts";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";
import { GoogleLogin } from "@react-oauth/google";

const LoginForm: React.FC = () => {
    const [form] = Form.useForm();
    const [login, { isLoading }] = useLoginMutation();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { executeRecaptcha } = useGoogleReCaptcha();

    // Стандартний логін (username/password)
    const onFinish: FormProps<ILoginRequest>["onFinish"] = async (values) => {
        try {
            if (!executeRecaptcha) return;

            const recaptchaToken = await executeRecaptcha("login");

            const result = await login({ 
                ...values, 
                recaptcha_token: recaptchaToken 
            }).unwrap();

            dispatch(setTokens(result));
            navigate("/");
        } catch (err: any) {
            const errorMessage = err?.data?.detail || "Login failed";
            console.error(errorMessage);
            message.error(errorMessage);
        }
    };

    // Google Login
    const [googleLogin] = useGoogleLoginMutation();

    const handleGoogleSuccess = async (credentialResponse: any) => {
        if (!credentialResponse.credential) return;
        if (!executeRecaptcha) return;

        try {
            const recaptchaToken = await executeRecaptcha("login");

            const result = await googleLogin({
            id_token: credentialResponse.credential,
            recaptcha_token: recaptchaToken,
            }).unwrap();

            dispatch(setTokens(result));
            navigate("/");
        } catch (err) {
            console.error(err);
            message.error("Не вдалося увійти через Google");
        }
    };

    return (
        <Form
            form={form}
            layout="vertical"
            onFinish={onFinish}
            style={{ width: "100%" }}
        >
            <Form.Item
                label="User name"
                name="username"
                rules={[{ required: true, message: "Please enter your email" }]}
            >
                <Input placeholder="johnsmith" />
            </Form.Item>

            <Form.Item
                label="Password"
                name="password"
                rules={[{ required: true, message: "Please enter your password" }]}
            >
                <Input.Password placeholder="********" />
            </Form.Item>

            <Link to="/forgot-password">Forgot password?</Link>

            <Form.Item>
                <Button
                    type="primary"
                    htmlType="submit"
                    loading={isLoading}
                    block
                    style={{ height: "40px", fontWeight: 600 }}
                >
                    Login
                </Button>
            </Form.Item>

            {/* Кнопка Google Login без One Tap */}
            <div style={{ display: "flex", justifyContent: "center" }}>
                <GoogleLogin
                    onSuccess={handleGoogleSuccess}
                    onError={() => message.error("Помилка входу через Google")}
                />
            </div>
        </Form>
    );
};

export default LoginForm;