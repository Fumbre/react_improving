import React from 'react';
import styles from './preview.css';

interface IPreviewProps {
  children?: React.ReactNode;
}

export const Preview = ({ children }: IPreviewProps) => {
  return (
    <div className={styles.preview}>
      <img className={styles.previewImg}
        src="https://cdn.dribbble.com/userupload/43704658/file/original-2d7d71dbf38a07e19f4d58acff29d9d7.jpg?resize=752x&vertical=center"
        alt="preview" />
    </div>
  );
};