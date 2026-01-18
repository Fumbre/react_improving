import React from "react";

export function stopPropagation<T extends (e: any) => void>(fn: T) {
  return <E extends React.SyntheticEvent>(e: E) => {
    e.stopPropagation();
    console.log("fn: ", fn, "e: ", e)
    fn(e);
  }
}