import React from 'react';
import styles from './cardslist.css';
import { Card } from './Card/Card';

interface ICardsListProps {
  children?: React.ReactNode;
}

export const CardsList = ({ children }: ICardsListProps) => {
  return (
    <ul className={styles.cardsList}>
      <Card />
    </ul>
  );
};