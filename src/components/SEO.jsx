import React from 'react';
import { Helmet } from 'react-helmet-async';
import { profileData } from '../data/mockData';

export default function SEO({ title, description, keywords, ogType = 'website', canonicalUrl }) {
  const defaultTitle = `ScholarSpace | ${profileData.name} - Academic Portfolio`;
  const defaultDescription = `Academic website of ${profileData.name}, ${profileData.title}. Research interests: ${profileData.researchInterests.join(', ')}. View publications, projects, and CV.`;
  
  const siteTitle = title ? `${title} | ${profileData.name}` : defaultTitle;
  const siteDescription = description || defaultDescription;
  
  const defaultKeywords = [
    'academic portfolio', 'research website', 'phd candidate', 'scholarship cv',
    'medical imaging', 'deep learning', 'computer science researcher',
    profileData.name, ...profileData.researchInterests
  ];
  
  const siteKeywords = keywords 
    ? [...new Set([...defaultKeywords, ...keywords])].join(', ') 
    : defaultKeywords.join(', ');

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{siteTitle}</title>
      <meta name="description" content={siteDescription} />
      <meta name="keywords" content={siteKeywords} />
      
      {/* Academic specific tags */}
      <meta name="author" content={profileData.name} />
      <meta name="citation_author" content={profileData.name} />
      
      {/* Open Graph / Facebook */}
      <meta property="og:title" content={siteTitle} />
      <meta property="og:description" content={siteDescription} />
      <meta property="og:type" content={ogType} />
      {canonicalUrl && <meta property="og:url" content={canonicalUrl} />}
      
      {/* Twitter Cards */}
      <meta name="twitter:card" content="summary" />
      <meta name="twitter:title" content={siteTitle} />
      <meta name="twitter:description" content={siteDescription} />
      
      {/* Google Scholar Specific Tags (Meta indexing support) */}
      <meta name="robots" content="index, follow" />
      
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}
    </Helmet>
  );
}
