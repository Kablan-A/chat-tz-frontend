import * as React from 'react';

const TYPING_SPEED_MS = 50;
const STATUS_DURATION_MS = 2000;
const PAUSE_BETWEEN_STATUSES_MS = 300;

interface UseTypedTextProps {
  textList?: string[];
}

export function useTypedText({ textList = [''] }: UseTypedTextProps) {
  const [displayText, setDisplayText] = React.useState('');
  const [statusIndex, setStatusIndex] = React.useState(0);
  const [charIndex, setCharIndex] = React.useState(0);

  React.useEffect(() => {
    const currentStatus = textList[statusIndex];
    let timeout;

    if (charIndex < currentStatus.length) {
      timeout = setTimeout(() => {
        setDisplayText(currentStatus.slice(0, charIndex + 1));
        setCharIndex((prev) => prev + 1);
      }, TYPING_SPEED_MS);
    } else {
      timeout = setTimeout(() => {
        setStatusIndex((prev) => (prev + 1) % textList.length);
        setCharIndex(0);
        setDisplayText('');
      }, STATUS_DURATION_MS + PAUSE_BETWEEN_STATUSES_MS);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, statusIndex, textList]);

  return displayText;
}
