import React from 'react'
import Square from '../Square/Square'
import styles from './Row.module.css'

export default function Row( {word='', states=Array(5).fill(-1)} ) {
  const fill_word = word
  return (
    <div className={styles.row}>
      <Square letter={fill_word[0]} state={states[0]}></Square>
      <Square letter={fill_word[1]} state={states[1]}></Square>
      <Square letter={fill_word[2]} state={states[2]}></Square>
      <Square letter={fill_word[3]} state={states[3]}></Square>
      <Square letter={fill_word[4]} state={states[4]}></Square>
    </div>
  )
}
