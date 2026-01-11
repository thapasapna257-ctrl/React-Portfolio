import { Helmet } from 'react-helmet';
import { Box, Typography, LinearProgress, Chip } from '@mui/material';
import CodeIcon from '@mui/icons-material/Code';
import StorageIcon from '@mui/icons-material/Storage';
import WebIcon from '@mui/icons-material/Web';
import SmartphoneIcon from '@mui/icons-material/Smartphone';
import EmojiObjectsIcon from '@mui/icons-material/EmojiObjects';
import BuildIcon from '@mui/icons-material/Build';

import styles from '../styles/Skills.module.css';

const technicalSkills = [
  { name: 'HTML', level: 95, icon: <CodeIcon className={styles.skillIcon} />, category: 'Frontend' },
  { name: 'CSS', level: 90, icon: <CodeIcon className={styles.skillIcon} />, category: 'Frontend' },
  { name: 'JavaScript', level: 88, icon: <CodeIcon className={styles.skillIcon} />, category: 'Frontend' },
  { name: 'TypeScript', level: 75, icon: <CodeIcon className={styles.skillIcon} />, category: 'Frontend' },
  { name: 'React', level: 88, icon: <WebIcon className={styles.skillIcon} />, category: 'Frontend' },
  { name: 'React Native', level: 85, icon: <SmartphoneIcon className={styles.skillIcon} />, category: 'Mobile' },
  { name: 'Node.js', level: 85, icon: <CodeIcon className={styles.skillIcon} />, category: 'Backend' },
  { name: 'Express.js', level: 82, icon: <CodeIcon className={styles.skillIcon} />, category: 'Backend' },
  { name: 'Python', level: 88, icon: <CodeIcon className={styles.skillIcon} />, category: 'Backend' },
  { name: 'MySQL', level: 82, icon: <StorageIcon className={styles.skillIcon} />, category: 'Database' },
  { name: 'MongoDB', level: 78, icon: <StorageIcon className={styles.skillIcon} />, category: 'Database' },
  { name: 'Firebase', level: 80, icon: <WebIcon className={styles.skillIcon} />, category: 'Backend' },
  { name: 'Bootstrap', level: 90, icon: <WebIcon className={styles.skillIcon} />, category: 'Frontend' },
  { name: 'Material UI', level: 85, icon: <WebIcon className={styles.skillIcon} />, category: 'Frontend' },
  { name: 'Git/GitHub', level: 90, icon: <CodeIcon className={styles.skillIcon} />, category: 'Tools' },
];

const professionalSkills = [
  { name: 'Creativity', level: 90, icon: <EmojiObjectsIcon className={styles.skillIcon} /> },
  { name: 'Problem Solving', level: 85, icon: <CodeIcon className={styles.skillIcon} /> },
  { name: 'Teamwork', level: 88, icon: <BuildIcon className={styles.skillIcon} /> },
  { name: 'Communication', level: 80, icon: <EmojiObjectsIcon className={styles.skillIcon} /> },
  { name: 'Time Management', level: 85, icon: <BuildIcon className={styles.skillIcon} /> },
  { name: 'Leadership', level: 80, icon: <BuildIcon className={styles.skillIcon} /> },
  { name: 'Adaptability', level: 90, icon: <EmojiObjectsIcon className={styles.skillIcon} /> },
];

const toolsAndPlatforms = [
  { name: 'VS Code', icon: <CodeIcon className={styles.toolIcon} /> },
  { name: 'Postman', icon: <WebIcon className={styles.toolIcon} /> },
  { name: 'Git', icon: <CodeIcon className={styles.toolIcon} /> },
  { name: 'Linux', icon: <WebIcon className={styles.toolIcon} /> },
];

function Skills() {
  
  const metaDescription = `Sapnarani Thapa's technical skills include ${technicalSkills.slice(0, 5).map(s => s.name).join(', ')} and more. Professional skills: ${professionalSkills.slice(0, 3).map(s => s.name).join(', ')}.`;


  return (
    <>
      <Helmet>
        <title>Skills | Sapnarani Thapa - Technical & Professional Expertise</title>
        <meta name="description" content={metaDescription} />
        <meta name="keywords" content={`Sapnarani Thapa skills, ${technicalSkills.map(s => s.name).join(', ')}, web development skills, programming skills, professional skills`} />
        <meta name="author" content="Sapnarani Thapa" />
        <meta name="robots" content="index, follow" />
      </Helmet>

      <Box className={styles.container}>
        <Typography variant="h2" className={styles.title}>My Skills</Typography>
        <Typography className={styles.subtitle}>Technical expertise, professional abilities, and tools proficiency</Typography>

        {/* Frontend Skills */}
        <Box className={styles.section}>
          <Typography variant="h4" className={styles.sectionTitle}><CodeIcon aria-hidden="true" /> Frontend Skills</Typography>
          <Box className={styles.skillsList}>
            {technicalSkills.filter(skill => skill.category === 'Frontend').map((skill, i) => (
              <Box key={i} className={styles.skillItem}>
                <Box className={styles.skillNameIcon}>
                  <span aria-hidden="true">{skill.icon}</span>
                  <Typography className={styles.skillName}>{skill.name}</Typography>
                </Box>
                <LinearProgress variant="determinate" value={skill.level} className={styles.progressBar} aria-label={`${skill.name} proficiency: ${skill.level}%`} />
                <Typography className={styles.skillLevel} aria-hidden="true">{skill.level}%</Typography>
              </Box>
            ))}
          </Box>
        </Box>

        {/* Backend & Database Skills */}
        <Box className={styles.section}>
          <Typography variant="h4" className={styles.sectionTitle}><StorageIcon aria-hidden="true" /> Backend & Database Skills</Typography>
          <Box className={styles.skillsList}>
            {technicalSkills.filter(skill => ['Backend', 'Database'].includes(skill.category)).map((skill, i) => (
              <Box key={i} className={styles.skillItem}>
                <Box className={styles.skillNameIcon}>
                  <span aria-hidden="true">{skill.icon}</span>
                  <Typography className={styles.skillName}>{skill.name}</Typography>
                </Box>
                <LinearProgress variant="determinate" value={skill.level} className={styles.progressBar} aria-label={`${skill.name} proficiency: ${skill.level}%`} />
                <Typography className={styles.skillLevel} aria-hidden="true">{skill.level}%</Typography>
              </Box>
            ))}
          </Box>
        </Box>

        {/* Mobile Skills */}
        <Box className={styles.section}>
          <Typography variant="h4" className={styles.sectionTitle}><SmartphoneIcon aria-hidden="true" /> Mobile Development Skills</Typography>
          <Box className={styles.skillsList}>
            {technicalSkills.filter(skill => skill.category === 'Mobile').map((skill, i) => (
              <Box key={i} className={styles.skillItem}>
                <Box className={styles.skillNameIcon}>
                  <span aria-hidden="true">{skill.icon}</span>
                  <Typography className={styles.skillName}>{skill.name}</Typography>
                </Box>
                <LinearProgress variant="determinate" value={skill.level} className={styles.progressBar} aria-label={`${skill.name} proficiency: ${skill.level}%`} />
                <Typography className={styles.skillLevel} aria-hidden="true">{skill.level}%</Typography>
              </Box>
            ))}
          </Box>
        </Box>

        {/* Professional Skills */}
        <Box className={styles.section}>
          <Typography variant="h4" className={styles.sectionTitle}><EmojiObjectsIcon aria-hidden="true" /> Professional Skills</Typography>
          <Box className={styles.skillsList}>
            {professionalSkills.map((skill, i) => (
              <Box key={i} className={styles.skillItem}>
                <Box className={styles.skillNameIcon}>
                  <span aria-hidden="true">{skill.icon}</span>
                  <Typography className={styles.skillName}>{skill.name}</Typography>
                </Box>
                <LinearProgress variant="determinate" value={skill.level} className={styles.progressBar} aria-label={`${skill.name} proficiency: ${skill.level}%`} />
                <Typography className={styles.skillLevel} aria-hidden="true">{skill.level}%</Typography>
              </Box>
            ))}
          </Box>
        </Box>

        {/* Tools & Platforms */}
        <Box className={styles.section}>
          <Typography variant="h4" className={styles.sectionTitle}><BuildIcon aria-hidden="true" /> Tools & Platforms</Typography>
          <Box className={styles.tools}>
            {toolsAndPlatforms.map((tool, i) => (
              <Chip key={i} label={tool.name} icon={<span aria-hidden="true">{tool.icon}</span>} color="primary" className={styles.toolChip} aria-label={`Tool: ${tool.name}`} />
            ))}
          </Box>
        </Box>
      </Box>
    </>
  );
}

export default Skills;
