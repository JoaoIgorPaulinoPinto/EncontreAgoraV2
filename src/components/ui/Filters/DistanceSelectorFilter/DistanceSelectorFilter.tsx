"use client";
import { useState } from "react";
import styles from "@/components/ui/Filters/DistanceSelectorFilter/DistanceSelectorFilter.module.css";
import { Radius } from "lucide-react";

export default function DistanceSelectorFilter() {
    const [distance, setDistance] = useState(50);

    // Função que calcula a posição do label
    const getLabelPosition = () => {
        const min = 0;
        const max = 100;
        const percent = ((distance - min) / (max - min)) * 100;
        return `calc(${percent}% - 20px)`; // 20px para centralizar o texto no thumb
    };

    return (
        <div className={styles.container}>
            <label htmlFor="distanceRange"><Radius /></label>

            <div className={styles.sliderWrapper}>
                <div
                    className={styles.valueLabel}
                    style={{ left: getLabelPosition() }}
                >
                    {distance} km
                </div>


                <input
                    id="distanceRange"
                    type="range"
                    min="0"
                    max="100"
                    value={distance}
                    onChange={(e) => setDistance(Number(e.target.value))}
                    className={styles.rangeInput}
                />

            </div>
        </div>
    );
}
