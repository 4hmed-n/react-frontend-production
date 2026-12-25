export const projects = [
  {
    name: 'Repo City', slug: 'repo-city', category: '3D & games',
    type: 'Three.js · TypeScript', demo: 'repo-city/?a=4hmed-n/repo-city', action: 'Explore city',
    description: 'Walk through a GitHub repository as a city. Folders become neighborhoods and each building opens its source file.',
  },
  {
    name: 'Retrieval Lab', slug: 'retrieval-lab', category: 'Data & AI',
    type: 'Python · NumPy', path: '#methods', action: 'Methods',
    description: 'Compare keyword, vector and hybrid search on the same queries, with ranking algorithms built from scratch.',
  },
  {
    name: 'Tinyworld', slug: 'tinyworld', category: '3D & games',
    type: 'Three.js · WebSockets', demo: 'tinyworld/', action: 'Play online',
    description: 'Race up to three friends for gold on a procedural island. Each round starts with a new shared map.',
  },
  {
    name: 'Pollstack', slug: 'pollstack', category: 'Browser tools',
    type: 'Next.js · Cloudflare D1', demo: 'pollstack/new/', action: 'Create survey',
    description: 'Share a survey, collect one vote per account or invitation, and see the results update across devices.',
  },
  {
    name: 'Myo-AI', slug: 'Myo-AI', category: 'Data & AI',
    type: 'Python · Jupyter', url: 'https://colab.research.google.com/github/4hmed-n/Myo-AI/blob/main/Myo%20AI.ipynb', action: 'Notebook',
    description: 'A research notebook exploring how combining different types of patient data affects cardiovascular risk estimates.',
  },
  {
    name: 'Pitchline', slug: 'pitchline', category: 'Browser tools',
    type: 'Web Audio · TypeScript', demo: 'pitchline/', action: 'Try it',
    description: 'Trace the pitch of a recording against a reference and see where the two diverge, even at different tempos.',
  },
  {
    name: 'Seven Days', slug: 'sevendays', category: '3D & games',
    type: 'Three.js · Shaders', demo: 'sevendays/', action: 'View scenes',
    description: 'Explore 13 interactive graphics studies, from light bending through glass to the motion of a flock.',
  },
  {
    name: 'ReliaBench', slug: 'reliabench', category: 'Data & AI',
    type: 'Python · Statistics', path: '#readme', action: 'Read overview',
    description: 'Measure how often a language model changes its answer when a question is reworded.',
  },
  {
    name: 'Filebox', slug: 'filebox', category: 'Browser tools',
    type: 'TypeScript · Web Workers', demo: 'filebox/', action: 'Open tools',
    description: 'Merge PDFs, resize images and compare text locally. Your files stay in the browser.',
  },
  {
    name: 'MeshDiet', slug: 'meshdiet', category: '3D & games',
    type: 'Three.js · glTF', demo: 'meshdiet/', action: 'Inspect model',
    description: 'Inspect geometry and textures, then compress a 3D model before shipping it to the web.',
  },
  {
    name: 'MCPScan', slug: 'mcpscan', category: 'Developer tools',
    type: 'TypeScript · SARIF', path: '#readme', action: 'Read overview',
    description: 'Check MCP server code for configuration and input-handling problems and export findings to GitHub code scanning.',
  },
  {
    name: 'Consolor', slug: 'Consolor', category: 'Developer tools',
    type: 'Python · Windows', path: '#readme', action: 'Read overview',
    description: 'Customize Windows Terminal, PowerShell and Command Prompt with themes, transparency and blur.',
  },
].map(project => {
  const github = 'https://github.com/4hmed-n/' + project.slug;
  const live = project.demo ? 'https://4hmed-n.github.io/' + project.demo : project.url || github + project.path;
  return { ...project, github, live };
});
