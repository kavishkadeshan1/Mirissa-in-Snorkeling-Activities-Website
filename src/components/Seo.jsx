import { Helmet } from 'react-helmet-async'

export const siteMetadata = {
  siteUrl: 'https://mirissasnorkelingexperience.com',
  brand: 'Mirissa in Snorkeling Activities',
  locale: 'en_US',
  twitterHandle: '@mirissasnorkel',
  defaultImage: 'https://images.unsplash.com/photo-1678983438088-5fb00a5d1d49?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  email: 'mirissasnokerling@gmail.com',
  phone: '+94 77 241 8219',
  address: {
    streetAddress: 'Thalaramba Beach',
    addressLocality: 'Mirissa',
    addressRegion: 'Southern Province',
    postalCode: '81740',
    addressCountry: 'LK'
  },
  keywords: [
    'Mirissa in Snorkeling Activities',
    'mirissa snorkeling',
    'mirissa snorkeling experience',
    'turtle snorkeling mirissa',
    'snorkeling tours sri lanka',
    'mirissa whale watching',
    'mirissa dive trips',
    'mirissa water sports',
    'swim with turtles sri lanka',
    'best snorkeling mirissa 2025',
    'night snorkeling mirissa',
    'scuba diving mirissa',
    'mirissa beach activities',
    'sri lanka underwater tours',
    'mirissa fishing trips',
    'things to do in mirissa',
    'mirissa tour packages',
    'cheap snorkeling sri lanka',
    'family snorkeling mirissa',
    'mirissa coral reef'
  ]
}

const ensureAbsoluteUrl = (value) => {
  if (!value) return siteMetadata.siteUrl
  if (value.startsWith('http')) return value
  if (value.startsWith('/')) {
    return value === '/' ? siteMetadata.siteUrl : `${siteMetadata.siteUrl}${value}`
  }
  return `${siteMetadata.siteUrl}/${value}`
}

function Seo({
  title,
  description,
  keywords = siteMetadata.keywords,
  canonical = '/',
  image = siteMetadata.defaultImage,
  imageAlt = 'Mirissa Snorkeling Experience underwater tours',
  type = 'website',
  schema = [],
  noIndex = false,
  children
}) {
  const formattedKeywords = Array.isArray(keywords) ? keywords.join(', ') : keywords
  const canonicalUrl = ensureAbsoluteUrl(canonical)
  const ogImage = ensureAbsoluteUrl(image)
  const schemaEntries = Array.isArray(schema) ? schema.filter(Boolean) : [schema].filter(Boolean)

  return (
    <Helmet prioritizeSeoTags>
      <title>{title}</title>
      <meta name="description" content={description} />
      {formattedKeywords && <meta name="keywords" content={formattedKeywords} />}
      <meta name="author" content={siteMetadata.brand} />
      <meta name="publisher" content={siteMetadata.brand} />
      <meta name="robots" content={noIndex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large, max-snippet:-1'} />
      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:locale" content={siteMetadata.locale} />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:site_name" content={siteMetadata.brand} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:alt" content={imageAlt} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="twitter:image:alt" content={imageAlt} />
      <meta name="twitter:creator" content={siteMetadata.twitterHandle} />
      <meta name="twitter:site" content={siteMetadata.twitterHandle} />

      {/* Additional SEO Meta Tags */}
      <meta name="format-detection" content="telephone=yes" />
      <meta name="mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-status-bar-style" content="default" />
      <meta name="apple-mobile-web-app-title" content={siteMetadata.brand} />
      <meta property="og:image:type" content="image/jpeg" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta name="pinterest-rich-pin" content="true" />

      <meta name="contact:email" content={siteMetadata.email} />
      <meta name="contact:phone_number" content={siteMetadata.phone} />

      {schemaEntries.map((entry, index) => (
        <script key={index} type="application/ld+json">
          {JSON.stringify(entry)}
        </script>
      ))}

      {children}
    </Helmet>
  )
}

export default Seo
