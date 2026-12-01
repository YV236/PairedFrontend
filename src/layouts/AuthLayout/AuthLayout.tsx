import type { ReactNode } from "react";
import BrandButton from "@/components/ui/BrandButton";
import LinkButton from "@/components/ui/LinkButton";
import styles from "./AuthLayout.module.css";

type AuthLayoutProps = {
    eyebrow: string;
    heading: string;
    highlight: string;
    description: string;
    switchPrompt: string;
    switchLabel: string;
    switchTo: string;
    children: ReactNode;
};

export default function AuthLayout({
    eyebrow,
    heading,
    highlight,
    description,
    switchPrompt,
    switchLabel,
    switchTo,
    children,
}: AuthLayoutProps) {
    return (
        <div className={styles["auth-page"]}>
            <header className={styles["auth-nav"]}>
                <BrandButton to="/" />
                <div className={styles["auth-switch"]}>
                    <span>{switchPrompt}</span>
                    <LinkButton to={switchTo} value={switchLabel} variant="outline" size="compact" />
                </div>
            </header>

            <main className={styles["auth-main"]}>
                <section className={styles["auth-copy"]}>
                    <div className={styles.eyebrow}><span />{eyebrow}</div>
                    <h1>{heading}<br /><span>{highlight}</span></h1>
                    <p>{description}</p>
                    <div className={styles["auth-note"]}><span>♪</span> Made for the songs that make you think of someone.</div>
                </section>

                <section className={styles["auth-card"]}>
                    <span className={`${styles.spark} ${styles["spark-one"]}`} aria-hidden="true">✳</span>
                    <span className={`${styles.spark} ${styles["spark-two"]}`} aria-hidden="true">✦</span>
                    {children}
                </section>
            </main>
        </div>
    );
}
