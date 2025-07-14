import React from 'react'
import styles from './Square.module.css'

export default function Square( {letter} ) {
  return (
    <div className={styles.square}>
      {letter}
    </div>
  )
}
