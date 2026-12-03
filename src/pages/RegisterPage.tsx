import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import DataInputs, { type DataInputsItem } from "@/components/ui/DataInputs";
import AppButton from "@/components/ui/AppButton";
import { MdArrowForward } from "react-icons/md";
import AuthLayout from "@/layouts/AuthLayout/AuthLayout";
import { getAuthErrorMessage, registerUser } from "@/api/auth";
import type { RegisterUserRequest } from "@/contracts/Requests/RegisterUserRequest";
import styles from "./AuthPage.module.css";

type RegistrationFormValues = {
    email: string;
    password: string;
    phoneNumber: string;
    firstName: string;
    lastName: string;
    nickname: string;
};

type RegistrationField = Omit<DataInputsItem, "value" | "onChange"> & {
    valueKey: keyof RegistrationFormValues;
};

type RegistrationStep = {
    title: string;
    shortTitle: string;
    description: string;
    fields: RegistrationField[];
    canSkip?: boolean;
    isFinal?: boolean;
    submitLabel: string;
};

function makeUserName(email: string, nickname: string) {
    const chosenNickname = nickname.trim().replace(/^@/, "");
    if (chosenNickname) return chosenNickname;

    const emailPrefix = email.split("@")[0].toLowerCase().replace(/[^a-z0-9._+-]/g, "");
    return emailPrefix.length >= 3 ? emailPrefix : `paired${emailPrefix}`;
}

function createRegisterRequest(values: RegistrationFormValues): RegisterUserRequest {
    return {
        email: values.email.trim(),
        userName: makeUserName(values.email, values.nickname),
        firstName: values.firstName.trim(),
        lastName: values.lastName.trim(),
        phoneNumber: values.phoneNumber.trim(),
        password: values.password,
    };
}

export default function RegisterPage() {
    const navigate = useNavigate();
    const [step, setStep] = useState(0);
    const [values, setValues] = useState<RegistrationFormValues>({
        email: "",
        password: "",
        phoneNumber: "",
        firstName: "",
        lastName: "",
        nickname: "",
    });
    const [error, setError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    function updateValue(field: keyof RegistrationFormValues, value: string) {
        setValues((current) => ({ ...current, [field]: value }));
    }

    const steps: RegistrationStep[] = [
        {
            title: "Your login details",
            shortTitle: "Account",
            description: "Start with the email and password you’ll use to sign in.",
            submitLabel: "Continue",
            fields: [
                {
                    valueKey: "email",
                    name: "email",
                    upTitle: "Email address",
                    insideTitle: "you@example.com",
                    type: "email",
                    autoComplete: "email",
                    required: true,
                },
                {
                    valueKey: "password",
                    name: "password",
                    upTitle: "Password",
                    insideTitle: "At least 8 characters",
                    type: "password",
                    autoComplete: "new-password",
                    minLength: 8,
                    required: true,
                },
            ],
        },
        {
            title: "Add your number",
            shortTitle: "Phone",
            description: "Add a phone number so friends can find you. You can do this later.",
            submitLabel: "Continue",
            canSkip: true,
            fields: [{
                valueKey: "phoneNumber",
                name: "phoneNumber",
                upTitle: "Phone number",
                insideTitle: "+1 555 123 4567",
                type: "tel",
                autoComplete: "tel",
                inputMode: "tel",
            }],
        },
        {
            title: "What should we call you?",
            shortTitle: "Your name",
            description: "Let your friends know who they’re sharing music with. Both fields are optional.",
            submitLabel: "Continue",
            canSkip: true,
            fields: [
                {
                    valueKey: "firstName",
                    name: "firstName",
                    upTitle: "First name",
                    insideTitle: "Your first name",
                    autoComplete: "given-name",
                },
                {
                    valueKey: "lastName",
                    name: "lastName",
                    upTitle: "Last name",
                    insideTitle: "Your last name",
                    autoComplete: "family-name",
                },
            ],
        },
        {
            title: "Pick a nickname",
            shortTitle: "Username",
            description: "Choose a username for your profile, or skip and we’ll make one from your email.",
            submitLabel: "Create account",
            canSkip: true,
            isFinal: true,
            fields: [{
                valueKey: "nickname",
                name: "nickname",
                upTitle: "Username",
                insideTitle: "Choose a username",
                autoComplete: "username",
                autoCapitalize: "none",
                spellCheck: false,
                minLength: 3,
                pattern: "[A-Za-z0-9._+@-]+",
            }],
        },
    ];
    const currentStep = steps[step];
    const fields: DataInputsItem[] = currentStep.fields.map(({ valueKey, ...field }) => ({
        ...field,
        value: values[valueKey],
        onChange: (value) => updateValue(valueKey, value),
    }));

    async function completeRegistration(skipNickname = false) {
        if (isSubmitting) return;

        setError("");
        setIsSubmitting(true);
        const request = createRegisterRequest({
            ...values,
            nickname: skipNickname ? "" : values.nickname,
        });

        try {
            //await registerUser(request);
            navigate("/login", {
                replace: true,
                state: { registered: true, email: request.email },
            });
        } catch (submitError) {
            setError(getAuthErrorMessage(submitError));
        } finally {
            setIsSubmitting(false);
        }
    }

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (currentStep.isFinal) {
            await completeRegistration();
            return;
        }

        setError("");
        setStep((current) => current + 1);
    }

    async function skipStep() {
        if (!currentStep.canSkip || isSubmitting) return;

        if (currentStep.isFinal) {
            await completeRegistration(true);
            return;
        }

        setError("");
        setStep((current) => current + 1);
    }

    return (
        <AuthLayout
            eyebrow="GOOD MUSIC TRAVELS"
            heading="Your song."
            highlight="Your people."
            description="Make a Paired account and make it easier to send the songs that remind you of someone."
            switchPrompt="Already paired?"
            switchLabel="Sign in"
            switchTo="/login"
        >
            <form className={styles["auth-form"]} onSubmit={handleSubmit}>
                <div className={styles["auth-form-header"]}>
                    <p className={styles["auth-kicker"]}>CREATE YOUR ACCOUNT</p>
                    <div className={styles["step-meta"]}>
                        <strong>Step {step + 1} of {steps.length}</strong>
                        <span>{currentStep.shortTitle}</span>
                    </div>
                    <div className={styles["step-progress"]} aria-hidden="true">
                        {steps.map((registrationStep, index) => (
                            <span key={registrationStep.shortTitle} className={index <= step ? styles["step-active"] : undefined} />
                        ))}
                    </div>
                    <h2>{currentStep.title}</h2>
                    <p>{currentStep.description}</p>
                </div>

                <DataInputs items={fields} className={styles["auth-fields"]} />

                {error && <p className={`${styles["auth-message"]} ${styles["auth-error"]}`} role="alert">{error}</p>}

                <div className={styles["auth-form-actions"]}>
                    {step > 0 ? (
                        <button className={styles["auth-back"]} type="button" onClick={() => setStep((current) => current - 1)} disabled={isSubmitting}>
                            ← Back
                        </button>
                    ) : <span />}

                    <div className={styles["auth-form-actions-end"]}>
                        {currentStep.canSkip && (
                            <button className={styles["auth-skip"]} type="button" onClick={skipStep} disabled={isSubmitting}>
                                Skip
                            </button>
                        )}
                        <AppButton
                            className={styles["auth-submit"]}
                            type="submit"
                            disabled={isSubmitting}
                            value={isSubmitting ? "Creating…" : currentStep.submitLabel}
                            icon={<MdArrowForward />}
                        />
                    </div>
                </div>
            </form>
        </AuthLayout>
    );
}
