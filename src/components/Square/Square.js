import React from 'react'
import styles from './Square.module.css'

export default function Square( {letter, state=-1} ) {
  let squareStateClass = styles.notFill
  if (state === 0)
    squareStateClass = styles.wrong
  else if (state === 1)
    squareStateClass = styles.present
  else if (state === 2)
    squareStateClass = styles.correct

  return (
    <div className={`${styles.square} ${squareStateClass}`}>
      {letter}
    </div>
  )
}
