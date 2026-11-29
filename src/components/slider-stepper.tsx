import { Label } from "@cake/field";
import { Fieldset } from "@cake/fieldset";
import { Slider } from "@cake/slider";
import { NumberField } from '@cake/number-field';
import './slider-stepper.css';
import { useId } from "react";

interface SliderStepperProps {
    label: string;
    value: number;
    onChange: (value: number) => void;
    min: number;
    max: number;
    step: number;
}

export function SliderStepper({ label, value, onChange, min, max, step }: SliderStepperProps) {
    const labelId = useId();
    const inputId = useId();
    return (
        <Fieldset.Root>
            <Label htmlFor={inputId} id={labelId}>
                {label}
            </Label>
            <div className="slider-stepper">
                <Slider
                    min={min}
                    max={max}
                    step={step}
                    value={value}
                    onValueChange={onChange}
                    aria-labelledby={labelId}
                />
                <NumberField
                    id={inputId}
                    steppers="stacked"
                    min={min}
                    max={max}
                    step={step}
                    value={value}
                    onValueChange={(nextValue) => {
                        if (nextValue !== null) {
                            onChange(nextValue);
                        }
                    }}
                />
            </div>
        </Fieldset.Root>
    )
}
