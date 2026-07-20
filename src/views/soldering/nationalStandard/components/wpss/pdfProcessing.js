export async function processWpsPdf({ wpsId, createPdfFile, uploadPdfFile, bindPdf }) {
  const pdfFile = await createPdfFile()
  const pdfUrl = await uploadPdfFile(pdfFile)
  await bindPdf({ wpsId, pdfUrl })
  return pdfUrl
}
