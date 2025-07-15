import React from 'react'
import styles from './Key.module.css'

export default function Key( {letter, isSmall=true, onKeyClick} ) {
  const keySizeClass = isSmall ? styles.small : styles.large;
  return (
    <button 
      className={`${styles.key} ${keySizeClass}`}
      onClick={onKeyClick}
    >
      {letter}
    </button>
  )
}
