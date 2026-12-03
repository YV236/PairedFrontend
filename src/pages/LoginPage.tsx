import { useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import DataInputs, { type DataInputsItem } from "@/components/ui/DataInputs";
import AppButton from "@/components/ui/AppButton";
import { MdArrowForward } from "react-icons/md";
import AuthLayout from "@/layouts/AuthLayout/AuthLayout";
import type { LoginUserRequest } from "@/contracts/Requests/LoginUserRequest";
import styles from "./AuthPage.module.css";

type LoginNavigationState = {
    registered?: boolean;
    email?: string;
};

export default function LoginPage() {
    const location = useLocation();
    const navigate = useNavigate();
    const navigationState = location.state as LoginNavigationState | null;
    const [email, setEmail] = useState(navigationState?.email ?? "");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const fields: DataInputsItem[] = [
        {
            name: "email",
            upTitle: "Email address",
            insideTitle: "you@example.com",
            type: "email",
            autoComplete: "email",
            required: true,
            value: email,
            onChange: setEmail,
        },
        {
            name: "password",
            upTitle: "Password",
            insideTitle: "At least 8 characters",
            type: "password",
            autoComplete: "current-password",
            minLength: 8,
            required: true,
            value: password,
            onChange: setPassword,
        },
    ];

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setError("");
        setIsSubmitting(true);

        const request: LoginUserRequest = {
            email: email.trim(),
            // The current API validator requires both fields; authentication itself looks up by email first.
            userName: email.trim(),
            password,
            device: navigator.userAgent,
        };

        try {
            //const response = await loginUser(request);
            //sessionStorage.setItem("paired-access-token", response.data.accessToken);
            navigate("/app", { replace: true });
        } catch (submitError) {
            //setError(getAuthErrorMessage(submitError));
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <AuthLayout
            eyebrow="GOOD MUSIC TRAVELS"
            heading="Your people."
            highlight="Your playlists."
            description="Pick up where the good songs left off. Sign in and get back to sharing music with your people."
            switchPrompt="New to Paired?"
            switchLabel="Create account"
            switchTo="/register"
        >
            <form className={styles["auth-form"]} onSubmit={handleSubmit}>
                <div className={styles["auth-form-header"]}>
                    <p className={styles["auth-kicker"]}>WELCOME BACK</p>
                    <h2>Sign in to Paired</h2>
                    <p>Use your email and password to continue.</p>
                </div>

                {navigationState?.registered && (
                    <p className={`${styles["auth-message"]} ${styles["auth-success"]}`} role="status">
                        Your account is ready. Sign in to start sharing.
                    </p>
                )}

                <DataInputs items={fields} className={styles["auth-fields"]} />

                {error && <p className={`${styles["auth-message"]} ${styles["auth-error"]}`} role="alert">{error}</p>}

                <AppButton
                    className={styles["auth-submit"]}
                    type="submit"
                    disabled={isSubmitting}
                    value={isSubmitting ? "Signing in…" : "Sign in"}
                    icon={<MdArrowForward />}
                />

                <p className={styles["auth-switch-copy"]}>
                    New here? <Link to="/register">Create your free account</Link>
                </p>
            </form>
        </AuthLayout>
    );
}
