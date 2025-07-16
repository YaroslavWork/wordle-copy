import React, { useState } from 'react'
import Row from '../Row/Row'
import Keyboard from '../Keyboard/Keyboard'

export default function Game() {
  const [words, setWords] = useState(Array(6).fill(''))
  const [states, setStates] = useState(Array(6).fill(-1))
  const [currentRow, setCurrentRow] = useState(0)
  const correctWord = 'hello'

  function handleProvideText(letter) {
    const nextWords = [...words];
    if (nextWords[currentRow].length < 5) {
      nextWords[currentRow] += letter;
      setWords(nextWords);
    }
  }

  function handleRemoveText() {
    const nextWords = [...words];
    if (nextWords[currentRow].length > 0) {
      nextWords[currentRow] = nextWords[currentRow].slice(0, -1);
      setWords(nextWords);
    }
  }

  function handleSubmitText() {
    const nextStates = [...states];
    if (words[currentRow].length === 5) {
      const states = getState(words[currentRow], correctWord);
      nextStates[currentRow] = states;
      setStates(nextStates);
      setCurrentRow(currentRow + 1);
    }
  }

  return (
    <div>
      <Row word={words[0]} states={states[0]}></Row>
      <Row word={words[1]} states={states[1]}></Row>
      <Row word={words[2]} states={states[2]}></Row>
      <Row word={words[3]} states={states[3]}></Row>
      <Row word={words[4]} states={states[4]}></Row>
      <Row word={words[5]} states={states[5]}></Row>
      <Keyboard
        onProvideText={handleProvideText}
        onRemoveText={handleRemoveText} 
        onSubmitText={handleSubmitText}
      ></Keyboard>
    </div>
  )
}


function getState(word, correctWord) {
  const letterAmount = new Map();
  const states = new Array(5).fill(0);

  for (let i=0; i<correctWord.length; i++) {
    const letter = correctWord[i];
    if (letterAmount.has(letter)) {
      letterAmount.set(letter, letterAmount.get(letter) + 1);
    } else {
      letterAmount.set(letter, 1)
    }
  }
  
  // Check for correct letters
  for (let i=0; i<word.length; i++) {
    const letter = word[i];
    const correctLetter= correctWord[i];
    if (letterAmount.has(letter) && letterAmount.get(letter) > 0 && letter === correctLetter) {
      states[i] = 2;
      letterAmount.set(letter, letterAmount.get(letter) - 1);
    }
  }

  // Check for not in place letters
  for (let i=0; i<word.length; i++) {
    const letter = word[i];
    const correctLetter= correctWord[i];
    if (letterAmount.has(letter) && letterAmount.get(letter) > 0 && letter !== correctLetter) {
      states[i] = 1;
      letterAmount.set(letter, letterAmount.get(letter) - 1);
    }
  }

  return states;
}