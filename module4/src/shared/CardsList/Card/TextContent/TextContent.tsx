import React from 'react';
import styles from './textcontent.css';
import { Title } from './Title';
import { UserLink } from '../../../UserLink';

interface ITextContentProps {
  children?: React.ReactNode;
}

export const TextContent = ({ children }: ITextContentProps) => {
  return (
    <div className={styles.textContent}>
      <div className={styles.metaData}>
        <UserLink>
          Dmytro Grygorii
        </UserLink>
        <span className={styles.createdAt}>
          <span className={styles.publishedLabel}>published </span>
          4 hours ago
        </span>
      </div>
      <Title>
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Alias quisquam suscipit libero expedita reprehenderit obcaecati, omnis eaque! Assumenda, accusamus maiores. Iure omnis maiores dolor explicabo voluptatem eos obcaecati reiciendis optio?
      </Title>
    </div>
  );
};