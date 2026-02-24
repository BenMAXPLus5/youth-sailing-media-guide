import React, { useState, useCallback } from 'react';
import Icon from './Icon';
import { speak, stopSpeaking, isSpeaking } from '../lib/tts';

interface ReadAloudButtonProps {
  text: string;
  label?: string;
}

export default function ReadAloudButton({ text, label = 'Read aloud' }: ReadAloudButtonProps) {
  const [speaking, setSpeaking] = useState(false);

  const handleClick = useCallback(() => {
    if (speaking || isSpeaking()) {
      stopSpeaking();
      setSpeaking(false);
    } else {
      speak(text, {
        onEnd: () => setSpeaking(false),
        onError: () => setSpeaking(false),
      });
      setSpeaking(true);
    }
  }, [text, speaking]);

  return (
    <button
      onClick={handleClick}
      className="btn-secondary text-sm"
      aria-label={speaking ? 'Stop reading' : label}
    >
      <Icon name={speaking ? 'x' : 'volume'} size={16} />
      <span className="hidden sm:inline">{speaking ? 'Stop' : label}</span>
    </button>
  );
}
