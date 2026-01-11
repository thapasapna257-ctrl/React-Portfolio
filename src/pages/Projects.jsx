import React from 'react';
import { Helmet } from 'react-helmet';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Chip,
  Button
} from '@mui/material';

import LanguageIcon from '@mui/icons-material/Language';
import ArticleIcon from '@mui/icons-material/Article';
import StorageIcon from '@mui/icons-material/Storage';
import SchoolIcon from '@mui/icons-material/School';

import styles from '../styles/Projects.module.css';

const TechStack = ({ tech }) => (
  <Box className={styles.tech}>
    {tech.map((t, i) => (
      <Chip key={i} label={t} size="small" />
    ))}
  </Box>
);

function Projects() {
  const projects = [
    {
      title: "Personal Portfolio Website",
      description:
        "A responsive personal portfolio website showcasing my profile, skills, projects, and contact information.",
      tech: ['HTML', 'CSS', 'JavaScript', 'React'],
      icon: <LanguageIcon className={styles.icon} />,
      link: "https://thapasapna257-ctrl.github.io/My-Protfolio/"
    },
    {
      title: "Resume Website",
      description:
        "An online resume project created to present academic background, skills, and internship experience.",
      tech: ['HTML', 'CSS', 'React'],
      icon: <ArticleIcon className={styles.icon} />,
      link: "https://thapasapna257-ctrl.github.io/My-Resume/"
    },
    {
      title: "University Admission Portal (Frontend)",
      description:
        "Frontend development project for the University Admission Portal at Aediax Tech Pvt. Ltd.",
      tech: ['HTML', 'CSS', 'JavaScript', 'React'],
      icon: <LanguageIcon className={styles.icon} />,
      link: "https://thapasapna257-ctrl.github.io/universitry-admission-portal-/"
    },
    {
      title: "College Practical Projects",
      description:
        "Academic practical projects developed as part of B.Sc IST coursework, focusing on programming fundamentals and web basics.",
      tech: ['C', 'Python', 'HTML', 'CSS'],
      icon: <SchoolIcon className={styles.icon} />
    },
    {
      title: "FMOB Projects",
      description:
        "Projects completed under FMOB subject, focusing on understanding mobile application concepts and basic implementations.",
      tech: ['Java', 'Android Basics'],
      icon: <StorageIcon className={styles.icon} />
    },
    {
      title: "ECEB Projects",
      description:
        "Academic projects under ECEB subject involving electronics concepts, documentation, and basic system understanding.",
      tech: ['Electronics Basics', 'Documentation'],
      icon: <StorageIcon className={styles.icon} />
    }
  ];

  return (
    <>
      {/* ===== SEO ===== */}
      <Helmet>
        <title>Projects | Sapnarani Thapa</title>

        <meta
          name="description"
          content="Student projects by Sapnarani Thapa including portfolio websites, resume projects, University Admission Portal, FMOB, and ECEB academic work."
        />

        <meta
          name="keywords"
          content="Sapnarani Thapa projects, student projects, portfolio website, resume project, university admission portal, FMOB, ECEB"
        />

        <meta name="author" content="Sapnarani Thapa" />
        <meta name="robots" content="index, follow" />
      </Helmet>

      {/* ===== CONTENT ===== */}
      <Box className={styles.container}>
        <Typography variant="h3" className={styles.title}>
          Projects
        </Typography>

        <Typography className={styles.subtitle}>
          Academic work, practical projects, and personal development
        </Typography>

        <Box className={styles.cards}>
          {projects.map((project, index) => (
            <Card key={index} className={styles.card}>
              <CardContent>
                {project.icon}
                <Typography className={styles.cardTitle}>
                  {project.title}
                </Typography>
                <Typography className={styles.text}>
                  {project.description}
                </Typography>
                <TechStack tech={project.tech} />
                {/* Add link if available */}
                {project.link && (
                  <Box mt={2}>
                    <Button
                      variant="contained"
                      color="primary"
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View Project
                    </Button>
                  </Box>
                )}
              </CardContent>
            </Card>
          ))}
        </Box>
      </Box>
    </>
  );
}

export default Projects;
