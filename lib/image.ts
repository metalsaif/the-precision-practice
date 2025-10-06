// D:/the-precision-practice/lib/image.ts
import createImageUrlBuilder from '@sanity/image-url'

const imageBuilder = createImageUrlBuilder({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || '',
})

export const urlFor = (source: any) => {
  return imageBuilder.image(source).auto('format').fit('max')
}