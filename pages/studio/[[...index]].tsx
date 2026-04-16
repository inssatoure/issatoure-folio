/**
 * Embeds Sanity Studio v3 directly inside the Next.js app.
 * Accessible at /studio once `next-sanity` is installed.
 *
 * Prerequisites:
 *   npm install next-sanity
 *   Set NEXT_PUBLIC_SANITY_PROJECT_ID in .env.local
 */
import {NextStudio} from 'next-sanity/studio'
import config from '../../studio/sanity.config'

export default function StudioPage() {
  return <NextStudio config={config} />
}
