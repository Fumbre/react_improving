import React from 'react';
import styles from './threadtitle.css';

interface IThreadTitleProps {
  children?: React.ReactNode;
}

export const ThreadTitle = ({ children }: IThreadTitleProps) => {
  return (
    <h1 className={styles.threadTitle}>Header</h1>
  );
};