import { Helmet } from 'react-helmet-async'
import { personalInfo } from '../../data/portfolioData'

/**
 * Reusable SEO head. Falls back to sensible site defaults.
 */
export default function Seo({ title, description, path = '/' }) {
  const fullTitle = title
    ? `${title} — ${personalInfo.name}`
    : `${personalInfo.name} — ${personalInfo.headline}`
  const desc = description || personalInfo.summary
  const url = `https://dawarabbas.dev${path}`

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <link rel="canonical" href={url} />

      <meta property="og:type" content="website" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={personalInfo.avatar} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />
      <meta name="twitter:image" content={personalInfo.avatar} />
    </Helmet>
  )
}
