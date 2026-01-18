const withIdKey = withKey('ida');
const withIndexKey = withKey();


function Feed(props: { blocks: IBlockProps[] }) {
  return (
    <div>
      {props.blocks.map(withIdKey(Block))}
    </div>
  )
}

interface IBlockProps {
  title: string;
  id: string;
}

function Block(props: IBlockProps) {
  return (
    <div>{props.title}</div>
  )
}

function withKey<K extends string>(key?: K) {
  return <E extends Record<K, React.Key>, T extends React.ComponentType<E>>(component: T) =>
    (props: E, index: number) =>
      React.createElement(
        component,
        { ...props, key: key ? props[key] : index },
        []
      )
}