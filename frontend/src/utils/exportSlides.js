import { toPng } from "html-to-image";
import JSZip from "jszip";
import { saveAs } from "file-saver";

async function dataUrlToBlob(dataUrl) {
  const response = await fetch(dataUrl);
  return response.blob();
}

export async function exportSlideAsPng(node, name) {
  if (!node) return;
  const dataUrl = await toPng(node, { cacheBust: true, pixelRatio: 2 });
  const blob = await dataUrlToBlob(dataUrl);
  saveAs(blob, `${name}.png`);
}

export async function exportAllSlidesAsZip(slides, nodeMap) {
  const zip = new JSZip();
  for (const slide of slides) {
    const node = nodeMap.get(slide.id);
    if (!node) continue;
    const dataUrl = await toPng(node, { cacheBust: true, pixelRatio: 2 });
    const blob = await dataUrlToBlob(dataUrl);
    zip.file(`slide-${slide.order}.png`, blob);
  }
  const zipBlob = await zip.generateAsync({ type: "blob" });
  saveAs(zipBlob, "social-media-studio-carousel.zip");
}
