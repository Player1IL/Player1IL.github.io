// Content for the projects and skills sections.
// Edit this file to change what the site shows; main.js turns it into HTML.

window.PORTFOLIO = {
  projects: [
    {
      featured: true, // biggest project: always first, highlighted
      kind: "B.Sc. capstone with Emerson Spectronix · Machine learning · 2025",
      title: "Gas concentration detection with machine learning",
      description:
        "Industrial gas sensors read light absorption across the UV spectrum. With a teammate, I built the pipeline that turns those raw spectra into an accurate concentration reading (ppm) for hydrogen sulfide, in collaboration with the gas-detection company Emerson Spectronix.",
      points: [
        "Preprocessing pipeline in Python and Pandas for 256-point UV spectra (188 to 292 nm): offset and drift correction, smoothing, and normalisation based on the Beer-Lambert law",
        "Feature engineering: degree-2 polynomial terms on the 15 most correlated wavelengths, then Random Forest importance ranking to keep the 300 most useful features",
        "Two-phase tuning: 100 to 150 iterations of randomised search, then a focused grid search around the best values",
        "Compared six tuned regressors and a 5-fold stacking ensemble, each saved as a standalone model and judged by R², RMSE, residual plots and industry accuracy bounds",
        "Support Vector Regression won and was the only model inside industry accuracy limits; it also beat the ensemble",
        "Won the Final-Year Project Excellence Award. Tracked in Jira and GitHub with milestone-based sprints",
      ],
      stats: [
        { value: "0.997", label: "R² of the best model (SVR)" },
        { value: "13.1", label: "ppm RMSE, down from 41 with linear regression" },
      ],
      chart: {
        title: "Error by model, RMSE in ppm (lower is better)",
        rows: [
          { label: "SVR", value: 13.11 },
          { label: "MLP", value: 17.27 },
          { label: "Gradient boosting", value: 32.02 },
          { label: "Random forest", value: 36.25 },
          { label: "Ensemble", value: 39.02 },
          { label: "Ridge", value: 41.01 },
          { label: "Extra trees", value: 41.83 },
        ],
      },
      tech: ["Python", "scikit-learn", "Pandas", "NumPy", "Matplotlib", "joblib", "Jira"],
      note: "Source code is under NDA with Emerson Spectronix. Happy to walk through the design and results in an interview.",
      links: [],
    },
    {
      kind: "Personal project · Desktop app · 2026",
      title: "Instanslator: offline screen translator",
      description:
        "A Windows app that translates any text on screen. Press a hotkey, drag a box around text in any app, game, video or image, and it reads and translates it entirely on your PC, so nothing you capture is sent anywhere.",
      points: [
        "Global hotkey and a snip overlay that freezes the screen, so even text that vanishes on click can be captured",
        "OCR with Tesseract 5 and the OCR built into Windows, behind a shared engine interface that picks the best engine per language",
        "Neural translation with Opus-MT models I exported to ONNX and quantized, running on ONNX Runtime",
        "17 languages; pairs without a direct model are translated through English automatically, and Hebrew and Arabic are handled right-to-left",
        "Language packs download on demand from Hugging Face, are verified against published checksums, and can be removed or moved to another drive",
        "Layered .NET 10 solution: an engine-agnostic core with no package dependencies, separate OCR and translation engines, and xUnit tests",
      ],
      stats: [
        { value: "17", label: "languages, any pair via English pivot" },
        { value: "0", label: "bytes of your captures sent online" },
      ],
      tech: ["C#", ".NET 10", "WPF", "ONNX Runtime", "Tesseract OCR", "Windows OCR", "xUnit", "Python"],
      links: [{ label: "Code on GitHub", url: "https://github.com/Player1IL/Instanslator" }],
    },
    {
      kind: "Group project · Full-stack · 2025",
      title: "SkyBook: flight booking platform",
      description:
        "A full-stack web app for searching flights, booking seats and looking up reservations in real time, built by a team of three with a production-style delivery pipeline.",
      points: [
        "Modular REST API in Node.js and Express, with Sequelize models over PostgreSQL, health checks and a data seeder",
        "React 19 front end (Vite) for search, booking and booking lookup",
        "Docker Compose brings up Postgres, seeder, API and UI with one script, identical for the whole team",
        "Automated tests on both sides: Mocha and Chai against a live Postgres, React Testing Library with Vitest",
        "GitHub Actions pipeline runs lint, tests, integration checks and npm audit, then builds images and deploys to Google Cloud Run",
      ],
      stats: [
        { value: "63", label: "of 84 commits were mine, the most on the team" },
        { value: "6", label: "CI/CD jobs from lint to Cloud Run deploy" },
      ],
      tech: ["Node.js", "Express", "PostgreSQL", "Sequelize", "React", "Docker", "GitHub Actions", "Google Cloud Run", "Mocha", "Vitest"],
      links: [{ label: "Code on GitHub", url: "https://github.com/DavidMoa26/flights" }],
    },
    {
      kind: "Software Safety project · Security · 2025",
      title: "Two-factor authentication app",
      description:
        "A full-stack login system that adds time-based one-time passwords, so an account stays safe even when its password leaks. Works with Google Authenticator, Authy and similar apps.",
      points: [
        "Password step, then a 6-digit TOTP step; enrolment by scanning a QR code generated on the server",
        "bcrypt-hashed passwords, JWT sessions that expire after a day, Helmet secure headers",
        "Auth endpoints rate-limited to 10 requests per 15 minutes per IP against brute force",
        "Jest test suite running against an in-memory MongoDB, so tests need no external database",
      ],
      stats: [
        { value: "10/15m", label: "rate limit on login and 2FA endpoints" },
        { value: "16", label: "backend unit and integration tests" },
      ],
      tech: ["Node.js", "Express 5", "MongoDB", "Mongoose", "React", "Tailwind CSS", "JWT", "bcrypt", "Jest"],
      links: [{ label: "Code on GitHub", url: "https://github.com/Player1IL/2FA-Project" }],
    },
  ],

  skills: [
    { group: "Languages", items: ["JavaScript", "Python", "Java", "C#", "C++", "SQL"] },
    { group: "Back end and full-stack", items: ["Node.js", "Express", "REST APIs", "React", "Next.js", "HTML and CSS"] },
    { group: "Databases", items: ["PostgreSQL", "MySQL", "MongoDB", "Sequelize", "Mongoose"] },
    { group: "Machine learning", items: ["scikit-learn", "Pandas", "Regression and ensemble models", "Hyperparameter tuning"] },
    { group: "DevOps and cloud", items: ["Docker", "GitHub Actions", "CI/CD", "Google Cloud", "Postman"] },
    { group: "Ways of working", items: ["Agile", "Jira", "Confluence", "Git and GitHub", "Claude, ChatGPT and Copilot"] },
  ],

  // Devicon class for each tag (https://devicon.dev). "mono: true" marks
  // logos that are black by default, so they are drawn in the text colour.
  icons: {
    "JavaScript": { icon: "javascript-plain" },
    "Python": { icon: "python-plain" },
    "Java": { icon: "java-plain" },
    "C#": { icon: "csharp-plain" },
    ".NET 10": { icon: "dotnetcore-plain" },
    "WPF": { icon: "windows11-original" },
    "Windows OCR": { icon: "windows11-original" },
    "C++": { icon: "cplusplus-plain" },
    "Node.js": { icon: "nodejs-plain" },
    "Express": { icon: "express-original", mono: true },
    "Express 5": { icon: "express-original", mono: true },
    "React": { icon: "react-original" },
    "Next.js": { icon: "nextjs-plain", mono: true },
    "HTML and CSS": { icon: "html5-plain" },
    "PostgreSQL": { icon: "postgresql-plain" },
    "MySQL": { icon: "mysql-original" },
    "MongoDB": { icon: "mongodb-plain" },
    "Sequelize": { icon: "sequelize-plain" },
    "Mongoose": { icon: "mongoose-original" },
    "scikit-learn": { icon: "scikitlearn-plain" },
    "Pandas": { icon: "pandas-plain", mono: true },
    "NumPy": { icon: "numpy-plain" },
    "Matplotlib": { icon: "matplotlib-plain" },
    "Docker": { icon: "docker-plain" },
    "GitHub Actions": { icon: "githubactions-plain" },
    "CI/CD": { icon: "githubactions-plain" },
    "Google Cloud": { icon: "googlecloud-plain" },
    "Google Cloud Run": { icon: "googlecloud-plain" },
    "Postman": { icon: "postman-plain" },
    "Jira": { icon: "jira-plain" },
    "Confluence": { icon: "confluence-plain" },
    "Git and GitHub": { icon: "git-plain" },
    "Tailwind CSS": { icon: "tailwindcss-original" },
    "Mocha": { icon: "mocha-plain" },
    "Vitest": { icon: "vitest-plain" },
    "Jest": { icon: "jest-plain" },
  },
};
