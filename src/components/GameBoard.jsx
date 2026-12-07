//<!-- Quentin Jackson, 12/6/26 -->

import { useState } from 'react';

export default function GameBoard({
  guessedWordArray,
  validationMessage,
  isWon,
  onSubmitLetter,
}) {
  const [inputValue, setInputValue] = useState('');

    
  //<!-- runs when the letter is submitted and cleans it up before sending it to app.jsx-->
  const handleSubmit = (e) => {
    e.preventDefault();
    const letter = inputValue.toUpperCase();
    setInputValue('');
    onSubmitLetter(letter);
  };

   //<!-- checks if the word is too long -->
  const isLongWord = guessedWordArray.length >= 8;

  return (
    <>
      {/* Top Box, goes through the guesedWordArray and renders dashes or the revealed letters  */}
      <section className="flex-1 border-[3px] border-black bg-[#cfe0f3] p-6 min-h-[210px] flex flex-col justify-between">
        <h2 className="text-3xl sm:text-4xl font-bold italic text-[#ff00ff] leading-tight">
          Word
          <br />
          Progress:
        </h2>
        <div className="py-4 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {guessedWordArray.map((char, index) => (
            <span
              key={index}
                //<!-- shrinks the word array if its a bit big -->
              className={`font-bold italic text-[#ff00ff] inline-block text-center min-w-[1.1ch] ${
                isLongWord
                  ? 'text-2xl sm:text-3xl'
                  : 'text-3xl sm:text-5xl'
              }`}
            >
              {char === '_' ? '-' : char}
            </span>
          ))}
        </div>
      </section>

      {/* Middle Box: The code for our input box and enter button */}
      <section className="border-[3px] border-black bg-[#cfe0f3] px-6 py-5 flex flex-col gap-3">
        <h3 className="text-base sm:text-xl font-bold text-[#ff00ff]">
          Enter your chosen letter:
        </h3>

        <form
          className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
          onSubmit={handleSubmit}
        >
          <input
            type="text"
            placeholder="Insert Letter"
            maxLength={1}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            disabled={isWon}
            autoFocus
            className="flex-1 h-12 rounded-full border-[3px] border-black bg-[#cfe0f3] px-6 text-lg font-bold text-black uppercase placeholder:text-gray-400 placeholder:italic placeholder:font-sans placeholder:normal-case focus:outline-none focus:bg-white/60 disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={isWon}
            className="w-full sm:w-36 h-12 rounded-full bg-[#b6d7a8] border-[3px] border-black text-lg font-bold text-black uppercase cursor-pointer transition hover:brightness-95 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            ENTER
          </button>
        </form>

              
        {validationMessage && (
          <p
          //<!-- the code for the validation message that occasionally pops up if an error or if the user won -->
            className={`text-xs sm:text-sm font-bold pt-1 ${
              isWon ? 'text-green-700' : 'text-red-600'
            }`}
          >
            {validationMessage}
          </p>
        )}
      </section>
    </>
  );
}