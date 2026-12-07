// <!-- Quentin Jackson, 12/6/26 -->

export default function Sidebar({ letterCount, attempts, guessedLetters }) {
    return (
      <aside className="bg-[#ff00ff] border-[3px] border-black flex flex-col text-white h-full">
        {/* Top Title Box */}
        <div className="border-b-[3px] border-black px-4 py-4 text-center">
          <h1 className="text-2xl sm:text-3xl font-bold italic leading-tight tracking-wide">
            Word
            <br />
            Guesser
          </h1>
        </div>
  
        {/* Middle Instructions Box, displays how many letters in the secret word */}
        <div className="border-b-[3px] border-black px-4 py-4 flex flex-col gap-2.5 text-center">
          <h2 className="text-base sm:text-lg font-bold italic underline underline-offset-4">
            Instructions:
          </h2>
          <p className="text-xs leading-snug">
            Guess what the secret word is one letter at a time
          </p>
          <p className="text-xs leading-snug">
            The amount of attempts before finding the word will be tracked.
          </p>
          
          <p className="text-xs font-bold pt-0.5">
            Secret word length: {letterCount} letters
          </p>
        </div>
  
        {/* Bottom Stats Box, displays the number of failed attempts and displays the wrong letters */}
        <div className="px-4 py-4 flex-1 flex flex-col justify-center gap-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold leading-tight">
              Number of
              <br />
              Attempts:
            </span>
            <div className="w-24 h-9 bg-[#f3f3f3] border-[3px] border-black text-black flex items-center justify-center text-base font-bold">
              {attempts}
            </div>
          </div>
  
          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-bold">Guessed Letters:</span>
            <div className="w-full min-h-[56px] bg-[#f3f3f3] border-[3px] border-black text-black p-2 text-xs font-bold tracking-wider break-words">
              {guessedLetters.join(', ')}
            </div>
          </div>
        </div>
      </aside>
    );
  }