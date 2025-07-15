import React from 'react'
import styles from './Key.module.css'

export default function Key( {letter} ) {
  return (
    <button className={styles.key}>
      {letter}
    </button>
  )
}
