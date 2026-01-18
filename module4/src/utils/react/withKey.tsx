import React from "react";

export function withKey<K extends string>(key?: K) {
  return <E extends Record<K, React.Key>, T extends React.ComponentType<E>>(component: T) =>
    (props: E, index: number) =>
      React.createElement(
        component,
        { ...props, key: key ? props[key] : index },
        []
      )
}