/**
 * ============================================================================
 * Karunya Jayakumar — Editable Portfolio Data & Configuration
 * ============================================================================
 * Update the placeholders below as your projects, certificates, and college
 * details evolve. Keep all URLs accurate and avoid placeholder strings once
 * you are ready to publish.
 */

window.PORTFOLIO_CONFIG = {
  personal: {
    name: 'Karunya Jayakumar',
    role: 'Engineering Student | Python Developer | Aspiring AI/ML Engineer',
    email: 'karunyajayakumar08@gmail.com',
    phone: '7904590700',
    linkedin: 'https://www.linkedin.com/in/karunya-jayakumar-7b0160426',
    githubUsername: 'karunyajayakumar08',
    githubProfile: 'https://github.com/karunyajayakumar08',
    // When you have a final PDF resume, place it at assets/Karunya_Jayakumar_Resume.pdf
    // and set resumePdfPath to that path.
    resumePdfPath: '',
    resumeTemplatePath: 'assets/resume-placeholder.html',
  },

  typingPhrases: [
    'Engineering Student',
    'Python Developer',
    'Aspiring AI/ML Engineer',
    'Web Development Enthusiast',
  ],

  /**
   * Project details shown in the interactive Project Modal.
   * Leave githubUrl empty ('') until you publish the repository —
   * the UI will clearly display an editable placeholder notice instead of
   * inventing a fake URL.
   */
  projects: {
    'study-planner': {
      title: 'Student Study Planner',
      category: 'Web & Productivity',
      image: 'assets/images/project-study-planner.jpg',
      summary:
        'A structured planning application designed to help students organize subjects, schedule study sessions, track deadlines, and stay consistent with academic goals.',
      highlights: [
        'Clean task and subject organization workflow for daily and weekly study planning.',
        'Focused interface built to make tracking pending assignments and revision targets effortless.',
        'Modular structure designed to support future enhancements such as reminders and analytics.',
      ],
      technologies: ['Python', 'HTML5', 'CSS3', 'JavaScript', 'Database Management'],
      githubUrl: '', // TODO: Paste your real GitHub repository URL here
      liveUrl: '',   // TODO: Optional live demo URL
    },
    'bus-tracker': {
      title: 'Bus Tracker',
      category: 'Web & Tracking',
      image: 'assets/images/project-bus-tracker.jpg',
      summary:
        'A commuter-focused tracking concept aimed at improving visibility of bus routes, stops, and schedule updates for a smoother and more predictable daily commute.',
      highlights: [
        'Route- and stop-oriented interface designed for quick mobile and desktop lookups.',
        'Focused on presenting transit status clearly without cluttering the commuter view.',
        'Extensible design ready for live GPS feed and backend API integration.',
      ],
      technologies: ['Python', 'JavaScript', 'HTML5', 'CSS3', 'Database Management'],
      githubUrl: '', // TODO: Paste your real GitHub repository URL here
      liveUrl: '',   // TODO: Optional live demo URL
    },
    'truthlens-ai': {
      title: 'TruthLens AI – AI-based Fake News Verification',
      category: 'AI / Machine Learning',
      image: 'assets/images/project-truthlens-ai.jpg',
      summary:
        'An AI-based verification project exploring how machine learning and natural language processing can assist users in evaluating the credibility of news claims and online information.',
      highlights: [
        'Applies AI/ML concepts to analyze textual news content for potential misinformation signals.',
        'Designed with a clear verification workflow that communicates findings responsibly.',
        'Built as an applied learning project connecting Python, Machine Learning, and web interfaces.',
      ],
      technologies: ['Python', 'Artificial Intelligence', 'Machine Learning', 'HTML5', 'CSS3', 'JavaScript'],
      githubUrl: '', // TODO: Paste your real GitHub repository URL here
      liveUrl: '',   // TODO: Optional live demo URL
    },
  },
};
