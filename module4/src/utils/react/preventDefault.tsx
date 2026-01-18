import React from "react";

export function preventDefault<T extends (e: any) => void>(fn: T) {
  return <E extends React.SyntheticEvent<any>>(e: E) => {
    e.preventDefault();
    console.log("fn: ", fn, "e: ", e)
    fn(e);
  }
}