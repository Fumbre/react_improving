import React from 'react';
import styles from './searchblock.css';

interface ISearchBlockProps {
  children?: React.ReactNode;
}

export const SearchBlock = ({ children }: ISearchBlockProps) => {
  return (
    <div className={styles.searchBlock}>
      searchblock
    </div>
  );
};