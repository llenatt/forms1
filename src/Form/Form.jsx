import { useState } from "react";
import styles from "./form.module.css";

export const Form = () => {
    const [formData, setFormData] = useState({
        email: "",
        password: "",
        repeatedPassword: "",
    });

    const sendFormData = ({ email, password }) => {
        alert(
            `Вы зарегистрировались под почтовым ящиком: ${email}, запомните ваш пароль: ${password}`
        );
    };

    const [errorText, setErrorText] = useState("");

    const { email, password, repeatedPassword } = formData;

    const isValid = () => {
        return email !== "" && password !== "" && repeatedPassword !== "";
    };

    const handleBlur = (name, value) => {
        switch (name) {
            case "email":
                if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
                    setErrorText("email is incorrect");
                } else if (value === "") {
                    setErrorText("email field is empty");
                } else {
                    setErrorText("");
                }
                break;
            case "password":
                if (value.length < 4) {
                    setErrorText("password is short");
                } else if (value.length > 20) {
                    setErrorText("password is too long");
                } else if (value === "") {
                    setErrorText("password field is empty");
                } else if (
                    repeatedPassword !== "" &&
                    value !== repeatedPassword
                ) {
                    setErrorText("password field is empty");
                } else {
                    setErrorText("");
                }
                break;
            case "repeatedPassword":
                if (password !== value) {
                    setErrorText("passwords do not match");
                } else if (value === "") {
                    setErrorText("repeat your password");
                } else {
                    setErrorText("");
                }
                break;
            default:
        }
    };
    const onSubmit = (event) => {
        event.preventDefault();
        sendFormData(formData);
    };
    return (
        <div className={styles.formContainer}>
            <form className={styles.form} onSubmit={onSubmit}>
                <input
                    className={styles.input}
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={email}
                    onChange={({ target }) =>
                        setFormData({ ...formData, email: target.value })
                    }
                    onBlur={({ target }) =>
                        handleBlur(target.name, target.value)
                    }
                />
                <input
                    className={styles.input}
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={password}
                    onChange={({ target }) =>
                        setFormData({ ...formData, password: target.value })
                    }
                    onBlur={({ target }) =>
                        handleBlur(target.name, target.value)
                    }
                />
                <input
                    className={styles.input}
                    type="password"
                    name="repeatedPassword"
                    placeholder="Repeat password"
                    value={repeatedPassword}
                    onChange={({ target }) =>
                        setFormData({
                            ...formData,
                            repeatedPassword: target.value,
                        })
                    }
                    onBlur={({ target }) =>
                        handleBlur(target.name, target.value)
                    }
                />
                {errorText != "" && (
                    <div className={styles.error}>Error: {errorText}</div>
                )}
                <button type="submit" disabled={errorText !== "" || !isValid()}>
                    Зарегистрироваться
                </button>
            </form>
        </div>
    );
};
