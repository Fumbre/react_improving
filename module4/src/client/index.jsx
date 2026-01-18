import 'react-hot-loader'
import * as React from 'react'
import * as ReactDOM from 'react-dom'
import { App } from '../App'

window.addEventListener('load', () => {
  ReactDOM.hydrate(<React.StrictMode><App /></React.StrictMode>, document.getElementById('react_root'));
})
