import React from 'react';
import styles from './menu.css';
import { MenuButton } from './MenuButton';

interface IMenuProps {
  children?: React.ReactNode;
}

export const Menu = ({ children }: IMenuProps) => {
  return (
    <div className={styles.menu}>
      <MenuButton className={styles.menuButton} />
    </div>
  );
};