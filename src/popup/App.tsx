import { useState } from 'react';
import type { ChangeEvent } from 'react';
import {
  clearHighlightedVideosOnPage,
  highlightVideoOnPage,
  replacePageWithVideoOnPage,
  setBackgroundColorOnPage,
  setPlaybackSpeedOnPage,
} from './pageScripts';
import './popup.css';
import { Button } from '@cake/react';
import { Field } from '@cake/field';
import { ColorInput } from '@cake/color-input';
import { SliderStepper } from '../components/slider-stepper';
import { Fieldset } from '@cake/fieldset';
import { RadioGroup, Radio } from '@cake/radio';


interface AppProps {
  videoCount: number;
  hasBody: boolean;
  playbackSpeed: number;
  backgroundColor: string;
}

export function App({
  videoCount,
  hasBody: initialHasBody,
  playbackSpeed: initialPlaybackSpeed,
  backgroundColor: initialBackgroundColor,
}: AppProps) {
  const [hasBody, setHasBody] = useState(initialHasBody);
  const [selectedVideoId, setSelectedVideoId] = useState<number | null>(null);
  const [playbackSpeed, setPlaybackSpeed] = useState(initialPlaybackSpeed);
  const [backgroundColor, setBackgroundColor] = useState(
    initialBackgroundColor
  );

  const handleVideoSelect = (videoId: number | null) => {
    if (videoId === null) {
      handleClearOutline();
      return;
    }
    setSelectedVideoId(videoId);
    highlightVideoOnPage(videoId);
  };

  const handleClearOutline = () => {
    setSelectedVideoId(null);
    clearHighlightedVideosOnPage();
  };

  const handleSubmitVideo = async () => {
    if (selectedVideoId === null) {
      return;
    }

    const replaced = await replacePageWithVideoOnPage(selectedVideoId);
    if (replaced) {
      setHasBody(false);
    }
  };

  const handlePlaybackSpeedChange = (event: ChangeEvent<HTMLInputElement>) => {
    const nextSpeed = Number(event.target.value);
    if (Number.isNaN(nextSpeed) || nextSpeed <= 0) {
      return;
    }

    setPlaybackSpeed(nextSpeed);
    chrome.storage.sync.set({ playbackSpeed: nextSpeed });
    setPlaybackSpeedOnPage(nextSpeed);
  };

  const handleColorChange = (event: ChangeEvent<HTMLInputElement>) => {
    const nextColor = event.target.value;
    setBackgroundColor(nextColor);
    chrome.storage.sync.set({ color: nextColor });
    setBackgroundColorOnPage(nextColor);
  };

  if (videoCount < 1) {
    return (
      <div id="noVideoText">
        <p>Cannot find video elements in this page</p>
      </div>
    );
  }

  return (
    <div id="videosAvailable">
      <Field.Root>
        <Fieldset.Root>
          <Fieldset.Legend>Video selection</Fieldset.Legend>
          <RadioGroup
            value={selectedVideoId}
            onValueChange={(value) => handleVideoSelect(value)}
          >
            {Array.from({ length: videoCount }, (_, videoId) => (
              <Field.Item key={videoId}>
                <Radio value={videoId}>{`video ${videoId + 1}`}</Radio>
              </Field.Item>
            ))}
          </RadioGroup>
        </Fieldset.Root>
        <Field.Description>Choose which video to replace the page with.</Field.Description>
      </Field.Root>
      <div className="actions">
        <div className="buttons">
          <Button
            id="clearBtn"
            type="button"
            onClick={handleClearOutline}
            variant="neutral"
            size="sm"
          >
            Clear outline
          </Button>
          <Button
            id="submitBtn"
            type="button"
            disabled={!hasBody || selectedVideoId === null}
            onClick={handleSubmitVideo}
            variant="primary"
            size="sm"
          >
            Select video
          </Button>
        </div>
        <div>
          <SliderStepper
            label="Playback speed"
            value={playbackSpeed}
            onChange={handlePlaybackSpeedChange}
            min={0.1}
            max={2}
            step={0.1}
          />
        </div>
        <Field.Root>
          <Field.Label>Background colour</Field.Label>
          <ColorInput
            id="changeColor"
            value={backgroundColor}
            onChange={handleColorChange} />
        </Field.Root>
      </div>
    </div>
  );
}
