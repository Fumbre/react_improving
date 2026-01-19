import React, { useState } from 'react';
import "./main.global.css"

import { hot } from 'react-hot-loader/root';

import { Layout } from './shared/Layout';
import { Header } from './shared/Header';
import { Content } from './shared/Content';
import { CardsList } from './shared/CardsList';
import { MyList } from './shared/MyList';

import { generateId, generateRandomString } from './utils/react/generateRandomIndex';

import { merge } from './utils/js/merge';
import { Dropdown } from './shared/Dropdown';
import { preventDefault } from './utils/react/preventDefault';
import { getValue } from './utils/react/pickFromSyntheticEvent';
import { stopPropagation } from './utils/react/stopPropagation';


const LIST = [
  { text: 'first text' },
  { text: 'second text' },
  { text: 'third text' },
].map(generateId);


function AppComponent() {
  const [dropdownStateds, setdropdownState] = React.useState(false);

  const [list, setList] = React.useState(LIST);


  const handleClick = (id: string) => {
    const test = list.filter((item) => {
      return item.id != id
    })

    //doesn't work without
    setList(test);
    console.log(test);

  }

  const handleAdd = () => {
    setList(list.concat(generateId({ text: generateRandomString() })))
  }

  const [value, setValue] = React.useState('');

  // Now do a Generic List By your self
  // if you can't do it
  // use the video ! 
  // time code: 54:01 
  // const handleChange = (value: string) => setValue(value);

  const noop = () => { };
  React.useEffect(() => {
    console.log(value)
  }, [value])

  const something = (e: any) => {
    return getValue(setValue)(e);
  }

  return (
    <Layout>
      <Header />
      <Content>
        <CardsList />
        <button onClick={handleAdd}>add something</button>
        <input
          value={value}
          onChange={preventDefault(getValue(setValue))}
          // onChange={composeHandlers(stopPropagation, preventDefault, getValue)(setValue)}
          // onChange={pipe(getValue, stopPropagation, preventDefault)(setValue)}
          type="text"
        />

        <Dropdown
          onOpen={() => console.log('op')}
          onClose={() => console.log('cl')}
          isOpen={dropdownStateds}
          button={<button onClick={() => setdropdownState(!dropdownStateds)}>click mem</button>}>
          <MyList list={list.map(merge({ onClick: handleClick }))} />
        </Dropdown>
      </Content>
    </Layout >
  );
}

export const App = hot(() => <AppComponent />);


type HandlerFactory = (fn: (e: any) => void) => (e: any) => void;

function composeHandlers(...fns: HandlerFactory[]) {
  return (final: (e: any) => void) =>
    fns.reduceRight((acc, fn) => fn(acc), final);
}

// function compose<U>(...fns: Function[]) {
//   return <E,>(initialWho: any): U => {
//     return fns.reduceRight((prevValue, fn): E => fn(prevValue), initialWho);
//   }
// }

function pipe(...fns: HandlerFactory[]) {
  return (initialWho: (e: any) => void) => {
    return fns.reduce((prevValue, fn) => fn(prevValue), initialWho);
  }
}

// const toNumber = (s: string) => Number(s);
// const mulit3 = (n: number) => n * 3;

// const parseAndHuj = pipe(toNumber, mulit3)
// console.log(parseAndHuj('2'));
