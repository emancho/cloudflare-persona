//== React Libs
import React, { useEffect, useRef } from 'react';
import { animate, stagger } from 'animejs';

/*
Component Description:
    AnimatedText :- The component responsible for the Animated Titles on the webpage
*/

const AnimatedText = ({title}) => {
  const textRef = useRef(null);
  const isPlainText = typeof title === 'string';

  useEffect(() => {
    const textElement = textRef.current;
    if (!textElement) return undefined;

    let waveAnimation;

    const introAnimation = animate(textElement, {
      opacity: [0, 1],
      translateY: [-50, 0],
      duration: 1500,
      ease: 'out(2)',  // v4 uses different easing functions
      onComplete: () => {
        const letters = textElement.querySelectorAll('.animated-text-char');
        if (!letters.length) return;

        waveAnimation = animate(letters, {
          translateY: [0, -8, 0],
          duration: 800,
          delay: stagger(60),
          ease: 'inOutSine',
          loop: true,
        });
      },
    });

    return () => {
      introAnimation.revert();
      waveAnimation?.revert();
    };
  }, [title]);

  return (
    <div
      className="animated-text"
      ref={textRef}
      style={{ opacity: 0 }}
      aria-label={isPlainText ? title : undefined}
    >
      {isPlainText
        ? title.split(' ').map((word, wordIndex, words) => (
            <React.Fragment key={wordIndex}>
              <span style={{ display: 'inline-block', whiteSpace: 'nowrap' }}>
                {Array.from(word).map((char, charIndex) => (
                  <span
                    key={charIndex}
                    className="animated-text-char"
                    aria-hidden="true"
                    style={{ display: 'inline-block' }}
                  >
                    {char}
                  </span>
                ))}
              </span>
              {wordIndex < words.length - 1 && ' '}
            </React.Fragment>
          ))
        : title}
    </div>
  )
};

export default AnimatedText;
