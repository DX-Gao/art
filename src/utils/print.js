export default function printHtml(
    html,
    zoom,
    overrideStyle
  ) {
    const style = getStyle(zoom, overrideStyle);
    const container = getContainer(html);
    document.body.appendChild(style);
    document.body.appendChild(container);
   
    getLoadPromise(container).then(() => {
      window.print();
      document.body.removeChild(style);
      document.body.removeChild(container);
    });
  }
  function getStyle(zoom, overrideStyle) {
    const styleContent =
      `
      #print-container {
        display: none;
        zoom:${zoom ?? "normal"};
      }
    
      @media print {
          body > :not(.print-container) {
              display: none;
          }
          html,
          body {
              display: block !important;
          }
          body {
            height:auto;
          }
          #print-container {
              display: block;
          }
    
      }` + overrideStyle;
    const style = document.createElement("style");
    style.innerHTML = styleContent;
    return style;
  }
  function cleanPrint() {
    const div = document.getElementById("print-container");
    if (!!div) {
      document.querySelector("body")?.removeChild(div);
    }
  }
  function getContainer(html) {
    cleanPrint();
    const container = document.createElement("div");
    container.setAttribute("id", "print-container");
    container.innerHTML = html;
    return container;
  }
  function getLoadPromise(dom) {
    let imgs = dom.querySelectorAll("img");
    imgs = [].slice.call(imgs);
   
    if (imgs.length === 0) {
      return Promise.resolve();
    }
   
    let finishedCount = 0;
    return new Promise((resolve) => {
      function check() {
        finishedCount++;
        if (finishedCount === imgs.length) {
          resolve({});
        }
      }
      imgs.forEach((img) => {
        img.addEventListener("load", check);
        img.addEventListener("error", check);
      });
    });
  }