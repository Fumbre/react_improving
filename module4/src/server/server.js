import express from "express";
import ReactDOM from "react-dom/server";
import { indexHtmlTemplate } from './indexHtmlTemplate';
import { App } from '../App';

const app = express();

app.use('/static', express.static('./dist/client'));

app.get('/', (res, req) => {
  req.send(
    indexHtmlTemplate(ReactDOM.renderToString(App()))
  )
});

app.listen(3000, () => {
  console.log('Server started at http://localhost:3000');
})