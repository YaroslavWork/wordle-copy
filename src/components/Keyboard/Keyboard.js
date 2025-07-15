import React from 'react'
import Key from '../Key/Key'
import styles from './Keyboard.module.css'

export default function Keyboard( {onPlay} ) {

  return (
    <div className={styles.keyboard}>
      <div className={styles.row}>
        <Key letter='q' onKeyClick={() => onPlay('q')}></Key>
        <Key letter='w' onKeyClick={() => onPlay('w')}></Key>
        <Key letter='e' onKeyClick={() => onPlay('e')}></Key>
        <Key letter='r' onKeyClick={() => onPlay('r')}></Key>
        <Key letter='t' onKeyClick={() => onPlay('t')}></Key>
        <Key letter='y' onKeyClick={() => onPlay('y')}></Key>
        <Key letter='u' onKeyClick={() => onPlay('u')}></Key>
        <Key letter='i' onKeyClick={() => onPlay('i')}></Key>
        <Key letter='o' onKeyClick={() => onPlay('o')}></Key>
        <Key letter='p' onKeyClick={() => onPlay('p')}></Key>
      </div>
      <div className={styles.row}>
        <Key letter='a' onKeyClick={() => onPlay('a')}></Key>
        <Key letter='s' onKeyClick={() => onPlay('s')}></Key>
        <Key letter='d' onKeyClick={() => onPlay('d')}></Key>
        <Key letter='f' onKeyClick={() => onPlay('f')}></Key>
        <Key letter='g' onKeyClick={() => onPlay('g')}></Key>
        <Key letter='h' onKeyClick={() => onPlay('h')}></Key>
        <Key letter='j' onKeyClick={() => onPlay('j')}></Key>
        <Key letter='k' onKeyClick={() => onPlay('k')}></Key>
        <Key letter='l' onKeyClick={() => onPlay('l')}></Key>
      </div>
      <div className={styles.row}>
        <Key letter='enter' isSmall={false} ></Key>
        <Key letter='z' onKeyClick={() => onPlay('z')}></Key>
        <Key letter='x' onKeyClick={() => onPlay('x')}></Key>
        <Key letter='c' onKeyClick={() => onPlay('c')}></Key>
        <Key letter='v' onKeyClick={() => onPlay('v')}></Key>
        <Key letter='b' onKeyClick={() => onPlay('b')}></Key>
        <Key letter='n' onKeyClick={() => onPlay('n')}></Key>
        <Key letter='m' onKeyClick={() => onPlay('m')}></Key>
        <Key letter='back' isSmall={false} ></Key>
      </div>
    </div>
  )
}
