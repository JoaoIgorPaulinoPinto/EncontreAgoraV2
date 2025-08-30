"use client";
import React, { useState } from "react";
import styles from "@/components/ui/Filters/DropdownFilter/DropdownFilter.module.css"; // importa o CSS
import { ChevronDown, ChevronUp } from "lucide-react";

interface DropdownProps {
    options: string[];
    placeholder?: string;
    onSelect?: (value: string) => void;
}

export default function DropdownFilter({ options, placeholder = "Serviços", onSelect }: DropdownProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [selected, setSelected] = useState<string | null>(null);

    const handleSelect = (value: string) => {
        setSelected(value);
        setIsOpen(false);
        if (onSelect) onSelect(value);
    };

    return (
        <div className={styles.dropdown}>
            {/* Cabeçalho */}
            <div
                className={styles.dropdownHeader}
                onClick={() => setIsOpen(!isOpen)}
            >
                {selected || placeholder}
                {isOpen ? <ChevronUp /> : <ChevronDown />}

            </div>

            {/* Lista de opções */}
            {isOpen && (
                <>
                    <ul className={styles.dropdownList}>
                        {options.map((opt, i) => (

                            <li
                                key={i}
                                className={styles.dropdownItem}
                                onClick={() => handleSelect(opt)}
                            >
                                {opt}
                            </li>
                        ))}

                    </ul>
                </>

            )}
        </div>
    );
}
