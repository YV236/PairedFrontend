import type { MouseEventHandler, ReactNode } from "react";
import { MdArrowOutward } from "react-icons/md";
import { Link } from "react-router-dom";
import styles from "./AppButton.module.css";

type SharedProps = {
    value: string;
    variant?: "primary" | "outline";
    size?: "default" | "compact";
    className?: string;
    ariaLabel?: string;
    icon?: ReactNode;
};

type LinkAppButtonProps = SharedProps & {
    to: string;
    type?: never;
    disabled?: never;
    onClick?: never;
};

type NativeAppButtonProps = SharedProps & {
    to?: never;
    type?: "button" | "submit" | "reset";
    disabled?: boolean;
    onClick?: MouseEventHandler<HTMLButtonElement>;
};

type AppButtonProps = LinkAppButtonProps | NativeAppButtonProps;

export default function AppButton(props: AppButtonProps) {
    const variant = props.variant ?? "primary";
    const size = props.size ?? "default";
    const classes = [
        styles["app-button"],
        styles[`app-button--${variant}`],
        styles[`app-button--${size}`],
        props.className,
    ].filter(Boolean).join(" ");
    const icon = props.icon ?? <MdArrowOutward />;
    const content = (
        <>
            <span className={styles["app-button-value"]}>{props.value}</span>
            <span className={styles["app-button-icon"]} aria-hidden="true">{icon}</span>
        </>
    );

    if (props.to) {
        return (
            <Link className={classes} to={props.to} aria-label={props.ariaLabel}>
                {content}
            </Link>
        );
    }

    return (
        <button
            className={classes}
            type={props.type ?? "button"}
            disabled={props.disabled}
            onClick={props.onClick}
            aria-label={props.ariaLabel}
        >
            {content}
        </button>
    );
}
