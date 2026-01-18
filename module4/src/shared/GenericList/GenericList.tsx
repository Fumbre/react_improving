import React from 'react';

interface IListProps {
  list: IItemProps[],
  ItemTag?: React.ElementType,
}

interface IItemProps {
  id: string,
  text?: string,
  onClick?: (id: string) => void,
  className?: string,
  href?: string
}

const noop = () => { }

export function GenericList({ list, ItemTag }: IListProps) {
  const ItemEl = ItemTag ? ItemTag : 'li';

  return (
    <>
      {list.map(({ id, text, className, onClick = noop, href }) => (
        <ItemEl
          key={id}
          className={className}
          onClick={() => onClick(id)}
          href={href}
        >
          {text}
        </ItemEl>
      ))}
    </>
  )
}