import { useId, useState, type HTMLInputTypeAttribute, type InputHTMLAttributes } from "react";
import styles from "./DataInputs.module.css";

export interface DataInputsItem {
    id?: string;
    name?: string;
    upTitle?: string;
    insideTitle: string;
    maxSymbols?: number;
    initialValue?: string;
    value?: string;
    type?: HTMLInputTypeAttribute;
    required?: boolean;
    minLength?: number;
    pattern?: string;
    autoComplete?: string;
    inputMode?: InputHTMLAttributes<HTMLInputElement>["inputMode"];
    autoCapitalize?: string;
    spellCheck?: boolean;
    onChange?: (value: string) => void;
}

interface DataInputsProps {
    items: DataInputsItem[];
    className?: string;
}

function SingleInput({ item, inputId }: { item: DataInputsItem; inputId: string }) {
    const [uncontrolledText, setUncontrolledText] = useState(item.initialValue ?? "");
    const text = item.value ?? uncontrolledText;

    function handleChange(value: string) {
        if (item.value === undefined) setUncontrolledText(value);
        item.onChange?.(value);
    }

    return (
        <div className={styles["data-input-item"]}>
            <div className={styles["data-input-header"]}>
                <label className={styles["data-input-label"]} htmlFor={inputId}>
                    {item.upTitle ?? item.insideTitle}
                </label>
                {item.maxSymbols && (<span className={styles["data-input-counter"]}>
                    {item.maxSymbols - text.length}
                </span>)}
            </div>
            
            <input
                id={inputId}
                name={item.name}
                type={item.type ?? "text"}
                className={styles["data-input-field"]}
                placeholder={item.insideTitle}
                maxLength={item.maxSymbols}
                minLength={item.minLength}
                pattern={item.pattern}
                required={item.required}
                autoComplete={item.autoComplete}
                inputMode={item.inputMode}
                autoCapitalize={item.autoCapitalize}
                spellCheck={item.spellCheck}
                value={text}
                onChange={(event) => handleChange(event.target.value)}
            />
        </div>
    );
}

export default function DataInputs({ items, className = "" }: DataInputsProps) {
    const inputIdPrefix = useId();

    return (
        <div className={[styles["data-input-container"], className].filter(Boolean).join(" ")}>
            {items.map((item, index) => (
                <SingleInput
                    key={item.id ?? item.name ?? index}
                    item={item}
                    inputId={`${inputIdPrefix}-${item.id ?? item.name ?? index}`}
                />
            ))}
        </div>
    );
}
