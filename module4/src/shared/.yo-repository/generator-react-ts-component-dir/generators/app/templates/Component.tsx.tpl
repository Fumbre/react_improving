import React from 'react';
import styles from './<%= componentName %>.css';

interface I<%= componentFLUName %>Props {
  children?: React.ReactNode;
}

export const <%= componentFLUName %> = ({ children }: I<%= componentFLUName %>Props) => {
  return (
    <>
      <div>{children}</div>
    </>
  );
};