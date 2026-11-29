import { Label } from "@cake/field";
import { Fieldset } from "@cake/fieldset";
import { Slider } from "@cake/slider";
import { NumberField } from '@cake/number-field';
import './slider-stepper.css';
import { useId } from "react";

interface SliderStepperProps {
    label: string;
    value: number;
    onChange: any;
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
                    onChange={onChange}
                    aria-labelledby={labelId}
                />
                <NumberField
                    id={inputId}
                    steppers="stacked"
                    min={min}
                    max={max}
                    step={step}
                    value={value}
                    onValueChange={onChange}
                />
            </div>
        </Fieldset.Root>
    )
}

/* 
<Label htmlFor="playbackRange">Playback speed</Label>
          <div id="controls" className="controls">
            <Slider
              id="playbackRange"
              type="range"
              min={0.1}
              max={2}
              step={0.1}
              value={playbackSpeed}
              onChange={handlePlaybackSpeedChange}
            />
          </div>

          <div className="backgroundColor">
            <label htmlFor="changeColor">Background colour</label>
            <input
              id="changeColor"
              type="color"
              value={backgroundColor}
              style={{ backgroundColor }}
              onChange={handleColorChange}
            />
          </div>
*/