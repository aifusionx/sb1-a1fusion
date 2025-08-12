import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface TypewriterTextProps {
  text: string;
  typoText?: string;
  delay?: number;
  className?: string;
  oneTime?: boolean;
}

export default function TypewriterText({ 
  text, 
  typoText, 
  delay = 100, 
  className = '',
  oneTime = false
}: TypewriterTextProps) {
  const [displayText, setDisplayText] = useState('');
  const [cursorVisible, setCursorVisible] = useState(true);
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    if (oneTime) {
      let currentIndex = 0;
      const interval = setInterval(() => {
        if (currentIndex <= text.length) {
          setDisplayText(text.slice(0, currentIndex));
          currentIndex++;
        } else {
          clearInterval(interval);
          setIsTyping(false);
        }
      }, delay);

      return () => clearInterval(interval);
    }

    if (!typoText) {
      setDisplayText(text);
      setIsTyping(false);
      return;
    }

    let currentTimeout: NodeJS.Timeout;
    const timeouts: NodeJS.Timeout[] = [];

    const typeText = (textToType: string, startDelay: number = 0) => {
      return new Promise<void>((resolve) => {
        let index = 0;
        const type = () => {
          if (index <= textToType.length) {
            setDisplayText(textToType.slice(0, index));
            index++;
            currentTimeout = setTimeout(type, delay);
            timeouts.push(currentTimeout);
          } else {
            resolve();
          }
        };
        currentTimeout = setTimeout(type, startDelay);
        timeouts.push(currentTimeout);
      });
    };

    const deleteText = (startDelay: number = 0) => {
      return new Promise<void>((resolve) => {
        const deleteLetters = () => {
          setDisplayText(current => {
            if (current.length === 0) {
              resolve();
              return current;
            }
            return current.slice(0, -1);
          });
        };

        let letterIndex = displayText.length;
        const deleteNextLetter = () => {
          if (letterIndex > 0) {
            deleteLetters();
            letterIndex--;
            currentTimeout = setTimeout(deleteNextLetter, 75);
            timeouts.push(currentTimeout);
          }
        };

        currentTimeout = setTimeout(deleteNextLetter, startDelay);
        timeouts.push(currentTimeout);
      });
    };

    const animate = async () => {
      // Initial delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Type the typo text
      await typeText(typoText, 0);
      
      // Wait to show the typo
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Delete the typo text letter by letter
      await deleteText(0);
      
      // Pause before typing correct text
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Type the correct text
      await typeText(text, 0);
      
      setIsTyping(false);
    };

    animate();

    const cursorInterval = setInterval(() => {
      setCursorVisible(prev => !prev);
    }, 530);

    return () => {
      timeouts.forEach(timeout => clearTimeout(timeout));
      clearInterval(cursorInterval);
    };
  }, [text, typoText, delay, oneTime]);

  return (
    <span className={className}>
      {displayText}
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: cursorVisible && isTyping ? 1 : 0 }}
        transition={{ duration: 0.2 }}
        className="inline-block w-0.5 h-6 bg-primary ml-1 align-middle"
      />
    </span>
  );
}