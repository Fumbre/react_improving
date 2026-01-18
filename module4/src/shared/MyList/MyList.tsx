import React from 'react';
import { GenericList } from '../GenericList';
import styles from './mylist.css';

interface IItem {
  id: string;
  text: string;
  onClick?: (id: string) => void
}

interface IMyListProps {
  list: IItem[];
}

export const MyList = ({ list }: IMyListProps) => {
  return (
    <ul>
      <GenericList list={list} ItemTag='li'></GenericList>

      {/* {list.map((item) => ( */}
      {/* <li key={item.id} onClick={() => item.onClick(item.id)}>{item.value}</li> */}
      {/* ))} */}
    </ul>
  );
};