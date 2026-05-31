import React from 'react'
import styles from'./Header.module.css'
const Header = () => {
  return (
    <div className={styles.header}>
      <h3 className={styles.logo}>this is a header</h3>
      <button className={styles.btn}>click me </button>
    </div>
  )
}

export default Header
