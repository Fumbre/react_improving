import React from 'react';
import styles from './title.css';

interface ITitleProps {
  children?: React.ReactNode;
}

export const Title = ({ children }: ITitleProps) => {
  return (
    <h2 className={styles.title}>
      <a href="#post-url" className={styles.postLink}>{children}</a>
    </h2>
  );
};