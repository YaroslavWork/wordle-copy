import React from 'react'
import Square from '../Square/Square'
import styles from './Row.module.css'

export default function Row( {word=''} ) {
  const fill_word = word
  return (
    <div className={styles.row}>
      <Square letter={fill_word[0]}></Square>
      <Square letter={fill_word[1]}></Square>
      <Square letter={fill_word[2]}></Square>
      <Square letter={fill_word[3]}></Square>
      <Square letter={fill_word[4]}></Square>
    </div>
  )
}
