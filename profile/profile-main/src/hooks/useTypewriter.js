import { useEffect, useState } from 'react';

export function useTypewriter(words, { typeMs = 80, deleteMs = 50, holdMs = 300, pauseMs = 200 } = {}) {
  const [text, setText] = useState('');

  useEffect(() => {
    let i = 0;
    let j = 0;
    let deleting = false;
    let timer;

    function tick() {
      const word = words[i];
      setText(word.substring(0, j));
      if (!deleting) j++;
      else j--;

      if (j > word.length) {
        deleting = true;
        timer = setTimeout(tick, holdMs);
      } else if (j < 0) {
        deleting = false;
        i = (i + 1) % words.length;
        j = 0;
        timer = setTimeout(tick, pauseMs);
      } else {
        timer = setTimeout(tick, deleting ? deleteMs : typeMs);
      }
    }

    tick();
    return () => clearTimeout(timer);
  }, [words, typeMs, deleteMs, holdMs, pauseMs]);

  return text;
}
