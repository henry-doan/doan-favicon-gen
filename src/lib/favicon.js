/* Canvas-based favicon rendering. Fully client-side. */

const generateCanvas = (img, size) => {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  ctx.drawImage(img, 0, 0, size, size);
  return canvas;
};

const generateFavicons = (img, sizes) =>
  [...sizes]
    .sort((a, b) => a - b)
    .map((size) => ({ size, dataUrl: generateCanvas(img, size).toDataURL("image/png") }));

export { generateCanvas, generateFavicons };
