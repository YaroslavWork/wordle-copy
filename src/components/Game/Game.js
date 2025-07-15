import React, { useState } from 'react'
import Row from '../Row/Row'
import Keyboard from '../Keyboard/Keyboard'

export default function Game() {
  const [words, setWords] = useState(Array(6).fill(''))
  const [currentRow, setCurrentRow] = useState(0)

  const rightWord = 'hello'

  function handlePlay(letter) {
    const nextWords = [...words]
    if (nextWords[currentRow].length < 5) {
      nextWords[currentRow] += letter
    }
    setWords(nextWords)
  }

  return (
    <div>
      <Row word={words[0]}></Row>
      <Row word={words[1]}></Row>
      <Row word={words[2]}></Row>
      <Row word={words[3]}></Row>
      <Row word={words[4]}></Row>
      <Row word={words[5]}></Row>
      <Keyboard onPlay={handlePlay}></Keyboard>
    </div>
  )
}
