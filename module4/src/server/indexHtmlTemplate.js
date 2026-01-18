export function indexHtmlTemplate(content) {
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <title>React SSR App</title>
      </head>
      <body>
        <div id="react_root">${content}</div>
        <script src="/static/client.js"></script>
      </body>
    </html>
  `;
}