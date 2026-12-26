export const me = {
  name: 'Avinash K.', email: 'avi79155@gmail.com', phone: '+91 7094857447',
  github: 'https://github.com/avi79155',
  linkedin: '',          // paste your LinkedIn profile URL to show the links
  formEndpoint: '',      // optional: Formspree URL; empty opens the visitor's email app
};
export const skills = {
  'Programming': 'Python, Java, C, C++, JavaScript, SQL',
  'Machine learning': 'Scikit-learn, Regression, Classification, Clustering, Model evaluation',
  'Data science': 'NumPy, Pandas, Matplotlib, Seaborn, EDA, Feature engineering',
  'Deep learning': 'TensorFlow, Keras, Neural networks',
  'NLP and generative AI': 'NLP, LLMs, RAG, Prompt engineering, AI agents',
  'Frontend': 'React.js, HTML5, CSS3',
  'Backend': 'Flask, FastAPI, Node.js, Express.js',
  'Databases': 'MySQL, MongoDB, Supabase',
  'Tools': 'Git, GitHub, VS Code, Google Colab, Postman',
};
// Add a screenshot with image: '/images/name.webp'; add a live link with demo: 'https://…'
export const projects = [
  { title: 'Quotation Approval Management System', type: 'Full-stack development',
    text: 'Streamlines quotation creation, tracking, PDF export and manager approval.',
    features: ['Quotation creation and editing','JWT authentication','Role-based access control','Employee dashboards','Manager approval workflows','PDF export'],
    tech: ['React','Vite','Node.js','Express.js','Supabase','PostgreSQL'], repo: 'Quotation-Approval-Management-System' },
  { title: 'AI Fresh Fruit Detector', type: 'AI and computer vision',
    text: 'Identifies fresh and rotten fruit using deep-learning image classification.',
    features: ['MobileNetV2 architecture','17,816 training images','8 fruit categories','99.52% reported test accuracy','4,970-image held-out test set','Streamlit interface and FastAPI endpoint'],
    tech: ['MobileNetV2','Streamlit','FastAPI'], repo: 'AI_Fresh_Fruit_Detector' },
  { title: 'Deuron Technologies Website', type: 'Web development',
    text: 'A business website that establishes an online presence and showcases digital services.',
    features: ['Modern responsive UI','Service presentation','Business branding','Easy navigation'],
    tech: ['React.js','Supabase'], demo: 'https://deurontech.com' },
];
