//<!-- Quentin Jackson, 12/6/26 -->

import { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  fetchRandomWord,
  saveCurrentSession,
  loadCurrentSession,
  clearSession,
} from './services/wordService';
import Sidebar from './components/Sidebar';
import GameBoard from './components/GameBoard';
import Footer from './components/Footer';

const POSSIBLE_LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

// <!-- updates the screen when one of these are changed -->
export default function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [guessedLetters, setGuessedLetters] = useState([]);
  const [guessedWordArray, setGuessedWordArray] = useState([]); // <!-- our progress -->
  const [selectedWordArray, setSelectedWordArray] = useState([]);// <!-- the actual secret word -->
  const [guesses, setGuesses] = useState(0);
  const [validationMessage, setValidationMessage] = useState('');
  const [isWon, setIsWon] = useState(false);


  //<!-- checks if a game is in Local Storage -->
  useEffect(() => {
    const savedSession = loadCurrentSession();
    if (savedSession) {
      setGuessedLetters(savedSession.guessedLetters);
      setGuessedWordArray(savedSession.guessedWordArray);
      setSelectedWordArray(savedSession.selectedWordArray);
      setGuesses(savedSession.guesses);
      setIsPlaying(true);
    }
  }, []);

    //<!-- Setting up new round, getting new random word, sets the letters to _'s in another array -->

  const startNewRound = async () => {
    setValidationMessage('');
    setIsWon(false);
    setGuessedLetters([]);
    setGuesses(0);

    const word = await fetchRandomWord();
    const wordLetters = word.split('');

    setSelectedWordArray(wordLetters);
    setGuessedWordArray(Array(wordLetters.length).fill('_'));
    setIsPlaying(true);
  };

    //<!-- Input validation -->
  const handleSubmitLetter = (inputLetter) => {
    setValidationMessage('');

    if (!POSSIBLE_LETTERS.includes(inputLetter)) {
      setValidationMessage('Please enter an available letter');
      return;
    }

    if (guessedLetters.includes(inputLetter)) {
      setValidationMessage('This letter has already been guessed');
      return;
    }
      

      //<!-- updates the arrays with the newly inputed letter -->
    const updatedGuessedLetters = [...guessedLetters, inputLetter];
    const updatedWordArray = [...guessedWordArray];
    let updatedGuesses = guesses + 1;

    // <!-- iterates through the secret word looking for a match -->
    for (let i = 0; i < selectedWordArray.length; i++) {
      if (inputLetter === selectedWordArray[i].toUpperCase()) {
        updatedWordArray[i] = selectedWordArray[i];
        updatedGuesses--;
      }
    }

    setGuessedLetters(updatedGuessedLetters);
    setGuessedWordArray(updatedWordArray);
    setGuesses(updatedGuesses);

  //<!-- Win Check, iterates through the array looking for _'s -->

    if (!updatedWordArray.includes('_')) {
      setValidationMessage('🎉 You Got It!');
      setIsWon(true);
      clearSession();
      confetti();
      confetti({
        particleCount: 1000,
        spread: 500,
        origin: { y: 0.6 },
      });
    } else {
        //<!-- Local Storage -->
      saveCurrentSession({
        guessedLetters: updatedGuessedLetters,
        guessedWordArray: updatedWordArray,
        selectedWordArray,
        guesses: updatedGuesses,
      });
    }
  };

    //<!-- Resets the word and game -->
  const handleReset = async () => {
    clearSession();
    await startNewRound();
  };

  // <!-- checks if we are playing or not and returns the corresponding screen -->
  return (
    <div className="min-h-screen bg-[#cfe0f3] flex flex-col items-center justify-center p-4 md:p-6 font-pixel">
      {!isPlaying ? (
        /* ===== Starting Screen ===== */
        <div className="flex flex-col items-center justify-center gap-12">
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold italic text-[#ff00ff] tracking-wider text-center select-none">
            Word Guesser
          </h1>
          <button
            onClick={startNewRound}
            className="w-64 h-16 rounded-full bg-[#b6d7a8] border-[3px] border-black text-2xl sm:text-3xl font-bold italic text-black cursor-pointer transition hover:brightness-95 active:scale-95"
          >
            Play
          </button>
        </div>
      ) : (
        /* ===== Main Game Screen ===== */
        <div className="w-full max-w-[1020px] grid grid-cols-1 md:grid-cols-[290px_1fr] gap-5">
          <Sidebar
            letterCount={selectedWordArray.length}
            attempts={guesses}
            guessedLetters={guessedLetters}
          />

          <div className="flex flex-col gap-4">
            <GameBoard
              guessedWordArray={guessedWordArray}
              validationMessage={validationMessage}
              isWon={isWon}
              onSubmitLetter={handleSubmitLetter}
            />
            <Footer onReset={handleReset} />
          </div>
        </div>
      )}
    </div>
  );
}