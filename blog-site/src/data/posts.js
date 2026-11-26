const posts = [
  // PROBLEM
  {
    id: 1,
    slug: 'react-state',
    category: 'Problem',
    title: 'React state not updating immediately',
    author: 'Tunde',
    createdAt: '2026-10-27',
    likes: 5, dislikes: 1, comments: 8,
    image: null,
    body: [
      'I am having trouble understanding why my React state does not update immediately after calling setState. Is there a better way to handle this?'
    ],
  },
  {
    id: 2,
    slug: 'database-connection',
    category: 'Problem',
    title: 'Database connection keeps failing',
    author: 'Chinedu',
    createdAt: '2026-10-28',
    likes: 3, dislikes: 0, comments: 6,
    image: null,
    body: [
      'My application keeps losing its connection to MySQL whenever I restart the server. I have checked my credentials but cannot figure out what is wrong.'
    ],
  },
  {
    id: 3,
    slug: 'css-layout',
    category: 'Problem',
    title: 'Flexbox layout looks different on mobile',
    author: 'Amara',
    createdAt: '2026-10-29',
    likes: 7, dislikes: 0, comments: 4,
    image: null,
    body: [
      'My website looks perfectly fine on desktop, but the layout becomes messy on smaller screens. How do you usually approach responsive design?'
    ],
  },
  {
    id: 4,
    slug: 'github-conflict',
    category: 'Problem',
    title: 'Git keeps showing merge conflicts',
    author: 'David',
    createdAt: '2026-10-30',
    likes: 2, dislikes: 0, comments: 5,
    image: null,
    body: [
      'I tried pulling the latest changes from GitHub, but now several files have merge conflicts. I do not want to accidentally delete someone else’s work.'
    ],
  },
  {
    id: 5,
    slug: 'api-error',
    category: 'Problem',
    title: 'API returns undefined even with valid data',
    author: 'Fatima',
    createdAt: '2026-10-31',
    likes: 4, dislikes: 1, comments: 7,
    image: null,
    body: [
      'I am fetching data from an API and the response seems correct in the console, but my component keeps displaying undefined. What could I be missing?'
    ],
  },

  // THOUGHTS
  {
    id: 6,
    slug: 'ai-future',
    category: 'Thoughts',
    title: 'Is AI changing what it means to be a developer?',
    author: 'Tunde',
    createdAt: '2026-11-01',
    likes: 12, dislikes: 1, comments: 15,
    image: null,
    body: [
      'With AI tools becoming more capable every month, I have been thinking about what skills developers should focus on. I believe understanding how things work will become even more important than memorising syntax. What do you think?'
    ],
  },
  {
    id: 7,
    slug: 'self-taught',
    category: 'Thoughts',
    title: 'Does a computer science degree really matter?',
    author: 'Amara',
    createdAt: '2026-11-02',
    likes: 9, dislikes: 2, comments: 11,
    image: null,
    body: [
      'I have noticed that some successful developers are self-taught while others have formal degrees. Is the degree becoming less important, or does it still make a significant difference when applying for jobs?'
    ],
  },
  {
    id: 8,
    slug: 'coding-consistency',
    category: 'Thoughts',
    title: 'Consistency matters more than long coding sessions',
    author: 'David',
    createdAt: '2026-11-03',
    likes: 15, dislikes: 0, comments: 6,
    image: null,
    body: [
      'I used to think I needed to spend five hours coding every day to improve. Lately, I have realised that even one focused hour of practice can make a difference if you stay consistent.'
    ],
  },
  {
    id: 9,
    slug: 'developer-specialisation',
    category: 'Thoughts',
    title: 'Is it better to specialise or know a little of everything?',
    author: 'Fatima',
    createdAt: '2026-11-04',
    likes: 8, dislikes: 1, comments: 13,
    image: null,
    body: [
      'There are so many areas in tech, from frontend and backend development to cybersecurity, AI and data science. Would you rather become an expert in one field or have a broad understanding of several?'
    ],
  },
  {
    id: 10,
    slug: 'open-source',
    category: 'Thoughts',
    title: 'More beginners should contribute to open source',
    author: 'Chinedu',
    createdAt: '2026-11-05',
    likes: 11, dislikes: 0, comments: 9,
    image: null,
    body: [
      'I think contributing to open-source projects is one of the most underrated ways to learn development. You get to read real code, collaborate with others and understand how larger projects work.'
    ],
  },

  // UPDATE
  {
    id: 11,
    slug: 'portfolio-launch',
    category: 'Update',
    title: 'Finally launched my developer portfolio!',
    author: 'Amara',
    createdAt: '2026-11-06',
    likes: 18, dislikes: 0, comments: 7,
    image: null,
    body: [
      'After weeks of designing, coding and fixing small bugs, I have finally launched my personal portfolio website. It is not perfect yet, but I am happy with how far it has come.'
    ],
  },
  {
    id: 12,
    slug: 'first-react-project',
    category: 'Update',
    title: 'Completed my first React project',
    author: 'Tunde',
    createdAt: '2026-11-07',
    likes: 14, dislikes: 0, comments: 5,
    image: null,
    body: [
      'I finally completed my first React project without following a step-by-step tutorial. I struggled with props and state initially, but building something myself helped everything make more sense.'
    ],
  },
  {
    id: 13,
    slug: 'internship',
    category: 'Update',
    title: 'Got accepted for my first internship!',
    author: 'Fatima',
    createdAt: '2026-11-08',
    likes: 25, dislikes: 0, comments: 12,
    image: null,
    body: [
      'I am excited to share that I have been accepted for my first software development internship. I have been applying for months, and it finally paid off!'
    ],
  },
  {
    id: 14,
    slug: 'javascript-progress',
    category: 'Update',
    title: 'Finished learning JavaScript fundamentals',
    author: 'David',
    createdAt: '2026-11-09',
    likes: 10, dislikes: 0, comments: 4,
    image: null,
    body: [
      'I have finally gone through variables, functions, arrays, objects, loops and DOM manipulation. My next goal is to get comfortable with asynchronous JavaScript and APIs.'
    ],
  },
  {
    id: 15,
    slug: 'team-project',
    category: 'Update',
    title: 'Our team project is finally coming together',
    author: 'Chinedu',
    createdAt: '2026-11-10',
    likes: 13, dislikes: 1, comments: 8,
    image: null,
    body: [
      'After a few weeks of planning and dividing responsibilities, our team has finally started making real progress. We have completed the main interface and are now working on backend integration.'
    ],
  },

  // JOKES
  {
    id: 16,
    slug: 'debugging',
    category: 'Jokes',
    title: 'It works on my machine',
    author: 'David',
    createdAt: '2026-11-10',
    likes: 32, dislikes: 0, comments: 10,
    image: null,
    body: [
      'Developer: It works on my machine.\n\nManager: Then deploy your machine.'
    ],
  },
  {
    id: 17,
    slug: 'semicolon',
    category: 'Jokes',
    title: 'The missing semicolon',
    author: 'Tunde',
    createdAt: '2026-11-11',
    likes: 21, dislikes: 1, comments: 6,
    image: null,
    body: [
      'Spent three hours debugging my code just to discover I forgot a semicolon. At this point, I think the semicolon is my biggest enemy.'
    ],
  },
  {
    id: 18,
    slug: 'stackoverflow',
    category: 'Jokes',
    title: 'My entire programming career',
    author: 'Amara',
    createdAt: '2026-11-11',
    likes: 27, dislikes: 0, comments: 8,
    image: null,
    body: [
      'Step 1: Write code.\nStep 2: Encounter error.\nStep 3: Google error.\nStep 4: Find Stack Overflow answer from 2014.\nStep 5: It works.\nStep 6: Pretend I knew what I was doing.'
    ],
  },
  {
    id: 19,
    slug: 'developer-sleep',
    category: 'Jokes',
    title: 'Just one more bug before bed',
    author: 'Fatima',
    createdAt: '2026-11-12',
    likes: 19, dislikes: 0, comments: 5,
    image: null,
    body: [
      'Me at 11 PM: Just one more bug and I am going to sleep.\n\nMe at 4 AM: Why is the entire application broken?'
    ],
  },
  {
    id: 20,
    slug: 'console-log',
    category: 'Jokes',
    title: 'Professional debugging techniques',
    author: 'Chinedu',
    createdAt: '2026-11-12',
    likes: 24, dislikes: 0, comments: 9,
    image: null,
    body: [
      'Some developers use advanced debugging tools. Others use console.log(). I am others.'
    ],
  },
];