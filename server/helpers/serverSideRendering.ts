import createCache from "@emotion/cache";

export const createEmotionCache = () => {
  return createCache({
    key: "css", 
    
  });
};

export const renderFullPage = (html: string, css: string) => `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>MERN Skeleton</title>
    ${css}
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      rel="stylesheet"
      href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap"
    />
    <link
      rel="stylesheet"
      href="https://fonts.googleapis.com/icon?family=Material+Icons"
    />
  </head>
  <body>
    <div id="root">${html}</div>
    <script src="/dist/bundle.js"></script>
  </body>
</html>`;
