import { useState, useEffect } from 'react';

const TypeWriter = ({ words = [], speed = 80, deleteSpeed = 50, pauseTime = 2000 }) => {
  const [text, setText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (words.length === 0) return;

    const currentWord = words[wordIndex];
    let timeout;

    if (!isDeleting) {
      if (text.length < currentWord.length) {
        timeout = setTimeout(() => {
          setText(currentWord.slice(0, text.length + 1));
        }, speed);
      } else {
        timeout = setTimeout(() => setIsDeleting(true), pauseTime);
      }
    } else {
      if (text.length > 0) {
        timeout = setTimeout(() => {
          setText(currentWord.slice(0, text.length - 1));
        }, deleteSpeed);
      } else {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
      }
    }

    return () => clearTimeout(timeout);
  }, [text, wordIndex, isDeleting, words, speed, deleteSpeed, pauseTime]);

  return (
    <span className="inline-flex items-center">
      <span>{text}</span>
      <span 
        className="inline-block w-[3px] h-[1.2em] ml-1 bg-cyan animate-pulse"
        style={{ animation: 'typing-cursor 0.8s step-end infinite' }}
      />
    </span>
  );
};

export default TypeWriter;
