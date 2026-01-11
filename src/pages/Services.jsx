import React from 'react';
import { Helmet } from 'react-helmet';
import { Box, Typography, Card, CardContent, Chip } from '@mui/material';

import WebIcon from '@mui/icons-material/Language';

import styles from '../styles/Services.module.css';

const Tech = ({ items }) => (
  <Box className={styles.tech}>
    {items.map((item, i) => (
      <Chip 
        key={i} 
        label={item} 
        size="small" 
        style={{color:'rgb(66, 201, 255)'}} 
        aria-label={`Technology: ${item}`}
      />
    ))}
  </Box>
);

function Services() {
  const services = [
    {
      title: "Web Developer",
      description: "Learning and building web applications covering both frontend and backend development.",
      frontend: ['HTML', 'CSS', 'JavaScript', 'React'],
      backend: ['Node.js', 'Express', 'Firebase', 'MongoDB'],
      icon: <WebIcon className={styles.icon} />,
      color: styles.blue,
      category: "Web Development"
    }
  ];

  const metaDescription = `Student web developer skilled in frontend (HTML, CSS, JS, React) and backend (Node.js, Express, Firebase, MongoDB) development.`;
  const allKeywords = [...services[0].frontend, ...services[0].backend].join(', ');

  return (
    <>
      <Helmet>
        <title>Services | Student Web Developer - Frontend & Backend</title>
        <meta name="description" content={metaDescription} />
        <meta name="keywords" content={`student web developer, ${allKeywords}, frontend, backend, web development`} />
        
        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://yourwebsite.com/services" />
        <meta property="og:title" content="Student Web Developer Services" />
        <meta property="og:description" content={metaDescription} />
        
        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:title" content="Student Web Developer Services" />
        <meta property="twitter:description" content={metaDescription} />

        <link rel="canonical" href="https://yourwebsite.com/services" />
      </Helmet>

      <Box className={styles.container}>
        <Typography variant="h3" className={styles.title}>
          Services
        </Typography>

        <Typography className={styles.subtitle}>
          Building web applications with both frontend and backend skills
        </Typography>

        <Box className={styles.cards}>
          {services.map((service, index) => (
            <Card 
              key={index} 
              className={`${styles.card} ${service.color}`}
              itemScope
              itemType="https://schema.org/Service"
              aria-labelledby={`service-title-${index}`}
            >
              <CardContent>
                <div aria-hidden="true">
                  {service.icon}
                </div>
                <Typography 
                  id={`service-title-${index}`}
                  className={styles.cardTitle}
                  itemProp="name"
                >
                  {service.title}
                </Typography>
                <Typography 
                  className={styles.text}
                  itemProp="description"
                >
                  {service.description}
                </Typography>

                <Typography variant="subtitle2" className={styles.techTitle}>
                  Frontend:
                </Typography>
                <Tech items={service.frontend} />

                <Typography variant="subtitle2" className={styles.techTitle}>
                  Backend:
                </Typography>
                <Tech items={service.backend} />

              </CardContent>
            </Card>
          ))}
        </Box>
      </Box>
    </>
  );
}

export default Services;
