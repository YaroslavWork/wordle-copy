import React from 'react'
import Square from '../Square/Square'
import styles from './Row.module.css'

export default function Row() {
  return (
    <div className={styles.row}>
      <Square letter=''></Square>
      <Square letter=''></Square>
      <Square letter=''></Square>
      <Square letter=''></Square>
      <Square letter=''></Square>
    </div>
  )
}
