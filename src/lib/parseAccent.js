/**
 * Turns "Move money\n*without borders.*" into lines of words, flagging the
 * words wrapped in *asterisks* as accent words.
 * @returns {{ text: string, accent: boolean }[][]}
 */
export function parseAccent(text) {
  let accent = false;
  return text.split('\n').map((line) =>
    line
      .split(' ')
      .filter(Boolean)
      .map((token) => {
        let word = token;
        if (word.startsWith('*')) {
          accent = true;
          word = word.slice(1);
        }
        const isAccent = accent;
        const closing = word.match(/^(.*)\*([.,!?;:]*)$/);
        if (closing) {
          word = closing[1] + closing[2];
          accent = false;
        }
        return { text: word, accent: isAccent };
      }),
  );
}
