// <!-- Quentin Jackson, 12/6/26 -->

//<!-- The API that I used when I originally made the early version of the program, its been shut down since then but I wanted to keep it just in case I find a new one in the future -->
const API_URL =
  'https://random-words-api.kushcreates.com/api?language=en&category=wordle&length=5&words=30';

const FALLBACK_WORDS = [
  'Input', 'Java', 'Script', 'Process', 'Function', 'Sharp', 'Code',
  'Array', 'Variable', 'Document', 'Update', 'Output', 'Parameter',
  'Event', 'Constant', 'Object', 'Computer', 'Server', 'Element',
  'Button', 'Sequence', 'Selection', 'Repetition', 'Expression',
  'Studio', 'Method',
];

// <!-- local storage key -->
const SESSION_KEY = 'wordGuesserSession';

// <!-- tries to run the API, uses the fallback words if failure -->
export async function fetchRandomWord() {
  let words = [];

  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    const data = await response.json();
    words = data.map((item) => (typeof item === 'string' ? item : item.word));
  } catch (error) {
    console.error('Error fetching words:', error);
    words = FALLBACK_WORDS;
  }


  const randomIndex = Math.floor(Math.random() * words.length);
  return words[randomIndex];
}

// <!-- saves, loads, and clears local storage -->


export function saveCurrentSession(sessionData) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(sessionData));
}

export function loadCurrentSession() {
  const savedSession = localStorage.getItem(SESSION_KEY);
  return savedSession ? JSON.parse(savedSession) : null;
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}