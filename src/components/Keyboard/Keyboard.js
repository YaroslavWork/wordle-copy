import React from 'react'
import Key from '../Key/Key'
import styles from './Keyboard.module.css'

export default function Keyboard() {
  return (
    <div className={styles.keyboard}>
      <div className={styles.row}>
        <Key letter='q'></Key>
        <Key letter='w'></Key>
        <Key letter='e'></Key>
        <Key letter='r'></Key>
        <Key letter='t'></Key>
        <Key letter='y'></Key>
        <Key letter='u'></Key>
        <Key letter='i'></Key>
        <Key letter='o'></Key>
        <Key letter='p'></Key>
      </div>
      <div className={styles.row}>
        <Key letter='a'></Key>
        <Key letter='s'></Key>
        <Key letter='d'></Key>
        <Key letter='f'></Key>
        <Key letter='g'></Key>
        <Key letter='h'></Key>
        <Key letter='j'></Key>
        <Key letter='k'></Key>
        <Key letter='l'></Key>
      </div>
      <div className={styles.row}>
        <Key letter='enter' isSmall={false} ></Key>
        <Key letter='z'></Key>
        <Key letter='x'></Key>
        <Key letter='c'></Key>
        <Key letter='v'></Key>
        <Key letter='b'></Key>
        <Key letter='n'></Key>
        <Key letter='m'></Key>
        <Key letter='back' isSmall={false} ></Key>
      </div>
    </div>
  )
}
