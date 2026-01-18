import React, { useEffect } from 'react';
import styles from './dropdown.css';

interface IDropdownProps {
  button: React.ReactNode;
  children: React.ReactNode;
  isOpen?: boolean;
  onOpen?: () => void;
  onClose?: () => void;
}

const NOOP = () => { };

export const Dropdown = ({ button, children, isOpen, onOpen = NOOP, onClose = NOOP }: IDropdownProps) => {
  const [isDropdownOpen, setIsDropdownOpen] = React.useState(isOpen);

  React.useEffect(() => setIsDropdownOpen(isOpen), [isOpen]);
  React.useEffect(() => isDropdownOpen ? onOpen() : onClose(), [isDropdownOpen]);


  function handleClick() {
    if (isOpen === undefined) {
      setIsDropdownOpen((c) => !c)
    }
  }

  return (
    <div className={styles.container}>
      <div onClick={handleClick}>
        {button}
      </div>
      {isDropdownOpen && (
        <div className={styles.listContainer}>
          <div onClick={() => setIsDropdownOpen(false)}>
            {children}
          </div>
        </div>
      )}
    </div>
  );
};