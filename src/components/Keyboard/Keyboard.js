import React from 'react'
import Key from '../Key/Key'
import styles from './Keyboard.module.css'

export default function Keyboard( {onProvideText, onRemoveText, onSubmitText} ) {

  return (
    <div className={styles.keyboard}>
      <div className={styles.row}>
        <Key letter='q' onKeyClick={() => onProvideText('q')}></Key>
        <Key letter='w' onKeyClick={() => onProvideText('w')}></Key>
        <Key letter='e' onKeyClick={() => onProvideText('e')}></Key>
        <Key letter='r' onKeyClick={() => onProvideText('r')}></Key>
        <Key letter='t' onKeyClick={() => onProvideText('t')}></Key>
        <Key letter='y' onKeyClick={() => onProvideText('y')}></Key>
        <Key letter='u' onKeyClick={() => onProvideText('u')}></Key>
        <Key letter='i' onKeyClick={() => onProvideText('i')}></Key>
        <Key letter='o' onKeyClick={() => onProvideText('o')}></Key>
        <Key letter='p' onKeyClick={() => onProvideText('p')}></Key>
      </div>
      <div className={styles.row}>
        <Key letter='a' onKeyClick={() => onProvideText('a')}></Key>
        <Key letter='s' onKeyClick={() => onProvideText('s')}></Key>
        <Key letter='d' onKeyClick={() => onProvideText('d')}></Key>
        <Key letter='f' onKeyClick={() => onProvideText('f')}></Key>
        <Key letter='g' onKeyClick={() => onProvideText('g')}></Key>
        <Key letter='h' onKeyClick={() => onProvideText('h')}></Key>
        <Key letter='j' onKeyClick={() => onProvideText('j')}></Key>
        <Key letter='k' onKeyClick={() => onProvideText('k')}></Key>
        <Key letter='l' onKeyClick={() => onProvideText('l')}></Key>
      </div>
      <div className={styles.row}>
        <Key letter='enter' isSmall={false} onKeyClick={() => onSubmitText()}></Key>
        <Key letter='z' onKeyClick={() => onProvideText('z')}></Key>
        <Key letter='x' onKeyClick={() => onProvideText('x')}></Key>
        <Key letter='c' onKeyClick={() => onProvideText('c')}></Key>
        <Key letter='v' onKeyClick={() => onProvideText('v')}></Key>
        <Key letter='b' onKeyClick={() => onProvideText('b')}></Key>
        <Key letter='n' onKeyClick={() => onProvideText('n')}></Key>
        <Key letter='m' onKeyClick={() => onProvideText('m')}></Key>
        <Key letter='back' isSmall={false} onKeyClick={() => onRemoveText()}></Key>
      </div>
    </div>
  )
}
