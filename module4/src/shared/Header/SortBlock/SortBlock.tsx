import React from 'react';
import styles from './sortblock.css';

interface ISortBlockProps {
  children?: React.ReactNode;
}

export const SortBlock = ({ children }: ISortBlockProps) => {
  return (
    <div className={styles.sortBlock}>
      sorting dropdown
    </div>
  );
};