import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Box, Typography, TextField, Button, Link } from '@mui/material';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import EmailIcon from '@mui/icons-material/Email';
import styles from '../styles/Contact.module.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const mailto = `mailto:sapnathapa14nov@gmail.com?subject=${encodeURIComponent(
      formData.subject
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    )}`;

    window.location.href = mailto;
  };

  return (
    <>
      <Helmet>
        <title>Contact Sapnarani Thapa | Web Intern at AediaX</title>

        <meta
          name="description"
          content="Get in touch with Sapnarani Thapa, a student at G.M. University and Web Intern at AediaX Tech Private Limited."
        />
        <meta
          name="keywords"
          content="Sapnarani Thapa contact, web intern, GM University student, AediaX intern, web development"
        />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Contact Sapnarani Thapa" />
        <meta
          property="og:description"
          content="Contact Sapnarani Thapa – Student at G.M. University & Web Intern at AediaX Tech Private Limited."
        />

        {/* Canonical */}
        <link rel="canonical" href="https://amresh.aediax.com/contact" />

        <meta name="author" content="Sapnarani Thapa" />
        <meta name="robots" content="index, follow" />

        {/* Structured Data */}
        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@type": "ContactPage",
              "name": "Contact Sapnarani Thapa",
              "description": "Contact page for Sapnarani Thapa, student at G.M. University and Web Intern at AediaX Tech Private Limited",
              "author": {
                "@type": "Person",
                "name": "Sapnarani Thapa",
                "jobTitle": "Web Intern",
                "email": "sapnathapa14nov@gmail.com",
                "alumniOf": {
                  "@type": "CollegeOrUniversity",
                  "name": "G.M. University"
                },
                "worksFor": {
                  "@type": "Organization",
                  "name": "AediaX Tech Private Limited"
                }
              },
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+918280299598",
                "contactType": "personal",
                "availableLanguage": "English"
              }
            }
          `}
        </script>
      </Helmet>

      <Box className={styles.contactContainer}>
        <Typography variant="h2" className={styles.title}>
          Contact
        </Typography>

        <Typography className={styles.subtitle}>
          Student at G.M. University | Web Intern at AediaX Tech Private Limited
        </Typography>

        {/* Contact Info */}
        <Box className={styles.contactInfo}>
          <Typography>
            <EmailIcon fontSize="small" />{' '}
            <strong>Email:</strong> sapnathapa14nov@gmail.com
          </Typography>

          <Typography>
            <WhatsAppIcon fontSize="small" />{' '}
            <Link
              href="https://wa.me/918280299598"
              target="_blank"
              underline="none"
              aria-label="Contact via WhatsApp"
            >
              +91 82802 99598 (WhatsApp)
            </Link>
          </Typography>
        </Box>

        {/* Contact Form */}
        <Box className={styles.formWrapper}>
          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Name"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              className={styles.input}
            />

            <TextField
              fullWidth
              label="Email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              className={styles.input}
            />

            <TextField
              fullWidth
              label="Subject"
              name="subject"
              required
              value={formData.subject}
              onChange={handleChange}
              className={styles.input}
            />

            <TextField
              fullWidth
              label="Message"
              name="message"
              multiline
              rows={4}
              required
              value={formData.message}
              onChange={handleChange}
              className={styles.input}
            />

            <Button type="submit" className={styles.submitButton}>
              Send Message
            </Button>
          </form>
        </Box>
      </Box>
    </>
  );
}

export default Contact;
