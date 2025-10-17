import React, { useState } from "react";
import ImageUploader from "../../../components/ImageUploader";

const RegisterForm: React.FC = () => {
    // Стан для полів форми
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        image: null as File | null,
    });

    // Обробка зміни текстових інпутів
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // Отримання зображення з ImageUploader
    const handleImageUpload = (file: File | null) => {
        setFormData((prev) => ({
            ...prev,
            image: file,
        }));
    };

    // Відправка форми
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const dataToSend = new FormData();
        dataToSend.append("first_name", formData.firstName);
        dataToSend.append("last_name", formData.lastName);
        dataToSend.append("email", formData.email);
        dataToSend.append("password", formData.password);
        if (formData.image) {
            dataToSend.append("image_small", formData.image);
        }

        try {
            const response = await fetch("http://127.0.0.1:4099/users/register/", {
                method: "POST",
                body: dataToSend,
            });

            if (response.ok) {
                const data = await response.json();
                alert("✅ Реєстрація успішна!");
                console.log("User saved:", data);
            } else {
                const errorData = await response.json();
                console.error("❌ Помилка:", errorData);
                alert("Помилка при реєстрації!");
            }
        } catch (error) {
            console.error("❌ Помилка запиту:", error);
        }
    };

    return (
        <div className="w-full md:w-1/2 py-10 px-5 md:px-10">
            <div className="text-center mb-10">
                <h1 className="font-bold text-3xl text-gray-900">REGISTER</h1>
                <p>Enter your information to register</p>
            </div>

            {/* 👇 Додаємо onSubmit навколо всієї форми */}
            <form onSubmit={handleSubmit}>
                <div className="flex -mx-3">
                    <div className="w-1/2 px-3 mb-5">
                        <label className="text-xs font-semibold px-1">First name</label>
                        <input
                            type="text"
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleChange}
                            className="w-full pl-3 pr-3 py-2 rounded-lg border-2 border-gray-200 outline-none focus:border-indigo-500"
                            placeholder="John"
                        />
                    </div>
                    <div className="w-1/2 px-3 mb-5">
                        <label className="text-xs font-semibold px-1">Last name</label>
                        <input
                            type="text"
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleChange}
                            className="w-full pl-3 pr-3 py-2 rounded-lg border-2 border-gray-200 outline-none focus:border-indigo-500"
                            placeholder="Smith"
                        />
                    </div>
                </div>

                <div className="flex -mx-3">
                    <div className="w-full px-3 mb-5">
                        <label className="text-xs font-semibold px-1">Email</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full pl-3 pr-3 py-2 rounded-lg border-2 border-gray-200 outline-none focus:border-indigo-500"
                            placeholder="johnsmith@example.com"
                        />
                    </div>
                </div>

                <div className="flex -mx-3">
                    <div className="w-full px-3 mb-5">
                        <label className="text-xs font-semibold px-1">Password</label>
                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            className="w-full pl-3 pr-3 py-2 rounded-lg border-2 border-gray-200 outline-none focus:border-indigo-500"
                            placeholder="********"
                        />
                    </div>
                </div>

                {/* Компонент завантаження зображення */}
                <ImageUploader onImageUpload={handleImageUpload} />

                <div className="flex -mx-3">
                    <div className="w-full px-3 mb-5">
                        <button
                            type="submit"
                            className="block w-full max-w-xs mx-auto bg-indigo-500 hover:bg-indigo-700 text-white rounded-lg px-3 py-3 font-semibold"
                        >
                            REGISTER NOW
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
};

const RegisterPage: React.FC = () => {
    return (
        <div className="min-h-screen flex items-center justify-center py-5">
            <div className="bg-gray-100 text-gray-500 rounded-3xl shadow-xl w-full overflow-hidden max-w-4xl">
                <div className="md:flex w-full">
                    <div className="hidden md:block w-1/2 bg-indigo-500 py-10 px-10">
                        <h2 className="text-white font-bold text-2xl">Welcome!</h2>
                    </div>
                    <RegisterForm />
                </div>
            </div>
        </div>
    );
};

export default RegisterPage;