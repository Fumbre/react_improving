import React from 'react';
import styles from './userlink.css';

interface IUserLinkProps {
  children?: React.ReactNode;
}

export const UserLink = ({ children }: IUserLinkProps) => {
  return (
    <div className={styles.userLink}>
      <img className={styles.avatar}
        src="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fsteamuserimages-a.akamaihd.net%2Fugc%2F872998386575050985%2F84BC2665965A3FF9F2E478C10A000B8DCFED22C6%2F&f=1&nofb=1&ipt=3db3b7c098a5cc0330319a41d8465c76fd13657bf92fe0833a562d13b497ce9b"
        alt="avatar" />
      <a href="#user-url" className={styles.username}>{children}</a>
    </div>
  );
};