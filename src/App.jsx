import styles from "./app.module.css";
import { Form } from "./Form/Form.jsx";

export const App = () => {
    return (
        <div className={styles.app}>
            Регистрация
            <Form />
        </div>
    );
};
