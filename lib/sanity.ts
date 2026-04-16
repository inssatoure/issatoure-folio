import {createClient} from '@sanity/client'
import imageUrlBuilder from '@sanity/image-url'
import type {SanityImageSource} from '@sanity/image-url/lib/types/types'

export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2024-01-01',
  useCdn: true,
})

const builder = imageUrlBuilder(client)

export const urlFor = (source: SanityImageSource) => builder.image(source)

// GROQ query helpers

export async function getSiteSettings() {
  return client.fetch(`*[_type == "siteSettings"][0]`)
}

export async function getProjects() {
  return client.fetch(
    `*[_type == "project"] | order(order asc) {
      name,
      description,
      url,
      gradient,
      tech,
      image,
      order
    }`,
  )
}

export async function getSkills() {
  return client.fetch(
    `*[_type == "skill"] | order(order asc) {
      category,
      name,
      svgName,
      order
    }`,
  )
}

export async function getTimeline() {
  return client.fetch(
    `*[_type == "timelineItem"] | order(order asc) {
      title,
      subtitle,
      year,
      size,
      nodeType,
      alignment,
      image,
      slideImage,
      shouldDrawLine,
      order
    }`,
  )
}
