
const comments = [
  // POST 1: React state not updating immediately (4)
  {
    id: 1,
    postSlug: 'react-state',
    author: 'Emeka',
    time: 'Oct 27, 2026',
    text: 'This is because React batches state updates. Try using the functional form of setState when the new value depends on the previous one.',
    likes: 4,
  },
  {
    id: 2,
    postSlug: 'react-state',
    author: 'Sarah',
    time: 'Oct 27, 2026',
    text: 'I had this exact problem when I started learning React. Understanding how rendering works made everything clearer.',
    likes: 2,
  },
  {
    id: 3,
    postSlug: 'react-state',
    author: 'Tunde',
    time: 'Oct 27, 2026',
    text: 'Thanks! I think I was expecting the state to change immediately like a normal variable.',
    likes: 1,
  },
  {
    id: 4,
    postSlug: 'react-state',
    author: 'Daniel',
    time: 'Oct 28, 2026',
    text: 'You can also use useEffect if you need to perform an action after the state has changed.',
    likes: 3,
  },

  // POST 2: Database connection keeps failing (1)
  {
    id: 5,
    postSlug: 'database-connection',
    author: 'Ibrahim',
    time: 'Oct 28, 2026',
    text: 'Check whether your MySQL service is actually running after restarting your computer. That caught me out before.',
    likes: 2,
  },

  // POST 3: Flexbox layout looks different on mobile (3)
  {
    id: 6,
    postSlug: 'css-layout',
    author: 'Chioma',
    time: 'Oct 29, 2026',
    text: 'Media queries are your best friend here. Also check whether you have set a fixed width on any of your containers.',
    likes: 5,
  },
  {
    id: 7,
    postSlug: 'css-layout',
    author: 'Michael',
    time: 'Oct 29, 2026',
    text: 'Try using flex-wrap and a max-width instead of giving every element a fixed width.',
    likes: 3,
  },
  {
    id: 8,
    postSlug: 'css-layout',
    author: 'Amara',
    time: 'Oct 29, 2026',
    text: 'I eventually started testing my websites on mobile as I build them instead of waiting until the end.',
    likes: 2,
  },

  // POST 4: Git keeps showing merge conflicts (2)
  {
    id: 9,
    postSlug: 'github-conflict',
    author: 'Peter',
    time: 'Oct 30, 2026',
    text: 'Before resolving anything, make sure you understand which changes belong to you and which belong to the other person. Do not just accept all incoming changes.',
    likes: 6,
  },
  {
    id: 10,
    postSlug: 'github-conflict',
    author: 'David',
    time: 'Oct 30, 2026',
    text: 'That is exactly what I was worried about. I will make a backup before trying to resolve them.',
    likes: 1,
  },

  // POST 5: API returns undefined (1)
  {
    id: 11,
    postSlug: 'api-error',
    author: 'Grace',
    time: 'Oct 31, 2026',
    text: 'Are you accessing the correct property from the response? Sometimes the actual data is nested inside response.data.',
    likes: 4,
  },

  // POST 6: AI changing development (4)
  {
    id: 12,
    postSlug: 'ai-future',
    author: 'Samuel',
    time: 'Nov 1, 2026',
    text: 'I agree. AI can generate code, but understanding why that code works is still incredibly important.',
    likes: 7,
  },
  {
    id: 13,
    postSlug: 'ai-future',
    author: 'Nneka',
    time: 'Nov 1, 2026',
    text: 'I think problem-solving is going to become an even bigger part of software development. Knowing syntax alone was never enough anyway.',
    likes: 5,
  },
  {
    id: 14,
    postSlug: 'ai-future',
    author: 'Tunde',
    time: 'Nov 2, 2026',
    text: 'Exactly! I have started using AI to explain unfamiliar code rather than just asking it to write everything for me.',
    likes: 3,
  },
  {
    id: 15,
    postSlug: 'ai-future',
    author: 'Kelvin',
    time: 'Nov 2, 2026',
    text: 'I still think junior developers have a lot to worry about, though. Companies might prefer one experienced developer with AI tools over several beginners.',
    likes: 8,
  },

  // POST 7: Does a computer science degree matter? (2)
  {
    id: 16,
    postSlug: 'self-taught',
    author: 'Olamide',
    time: 'Nov 2, 2026',
    text: 'A degree definitely helps, especially when applying to companies with strict hiring requirements. But your portfolio and practical skills matter too.',
    likes: 5,
  },
  {
    id: 17,
    postSlug: 'self-taught',
    author: 'Sarah',
    time: 'Nov 2, 2026',
    text: 'I think the best combination is having both. A degree gives you structure while personal projects show what you can actually do.',
    likes: 4,
  },

  // POST 8: Consistency matters (1)
  {
    id: 18,
    postSlug: 'coding-consistency',
    author: 'Emeka',
    time: 'Nov 3, 2026',
    text: 'This is so true. I made more progress coding for one focused hour every day than spending an entire Saturday trying to learn everything.',
    likes: 6,
  },

  // POST 9: Specialise or know everything? (3)
  {
    id: 19,
    postSlug: 'developer-specialisation',
    author: 'Daniel',
    time: 'Nov 4, 2026',
    text: 'I would say become good at one thing first, then gradually expand. Trying to learn everything simultaneously can be overwhelming.',
    likes: 4,
  },
  {
    id: 20,
    postSlug: 'developer-specialisation',
    author: 'Fatima',
    time: 'Nov 4, 2026',
    text: 'Full-stack development is interesting because you get to understand how the different parts of an application work together.',
    likes: 3,
  },
  {
    id: 21,
    postSlug: 'developer-specialisation',
    author: 'Michael',
    time: 'Nov 5, 2026',
    text: 'I think it depends on your goals. You do not need to know everything, but understanding the basics of related fields is useful.',
    likes: 2,
  },

  // POST 10: Open source contributions (1)
  {
    id: 22,
    postSlug: 'open-source',
    author: 'Peter',
    time: 'Nov 5, 2026',
    text: 'Finding beginner-friendly repositories can be difficult sometimes. Does anyone have recommendations for projects accepting new contributors?',
    likes: 5,
  },

  // POST 11: Portfolio launch (3)
  {
    id: 23,
    postSlug: 'portfolio-launch',
    author: 'Nneka',
    time: 'Nov 6, 2026',
    text: 'Congratulations! Launching your first portfolio is a big milestone. Keep updating it as you build more projects.',
    likes: 6,
  },
  {
    id: 24,
    postSlug: 'portfolio-launch',
    author: 'Samuel',
    time: 'Nov 6, 2026',
    text: 'What stack did you use? I am planning to build mine soon.',
    likes: 2,
  },
  {
    id: 25,
    postSlug: 'portfolio-launch',
    author: 'Amara',
    time: 'Nov 6, 2026',
    text: 'Thank you! I used React and CSS. Still have a few things I want to improve.',
    likes: 3,
  },

  // POST 12: First React project (1)
  {
    id: 26,
    postSlug: 'first-react-project',
    author: 'Kelvin',
    time: 'Nov 7, 2026',
    text: 'That moment when you finally build something without following a tutorial hits differently. Well done!',
    likes: 7,
  },

  // POST 13: First internship (2)
  {
    id: 27,
    postSlug: 'internship',
    author: 'David',
    time: 'Nov 8, 2026',
    text: 'Congratulations! Getting that first opportunity is usually the hardest part. Wishing you the best!',
    likes: 9,
  },
  {
    id: 28,
    postSlug: 'internship',
    author: 'Ibrahim',
    time: 'Nov 8, 2026',
    text: 'Please share some tips on how you approached the applications and interviews. A lot of us are trying to get our first internship too.',
    likes: 5,
  },

  // POST 14: JavaScript fundamentals (1)
  {
    id: 29,
    postSlug: 'javascript-progress',
    author: 'Grace',
    time: 'Nov 9, 2026',
    text: 'Definitely move on to promises, async/await and fetch. Building a small weather app is a great way to practise them.',
    likes: 4,
  },

  // POST 15: Team project (2)
  {
    id: 30,
    postSlug: 'team-project',
    author: 'Olamide',
    time: 'Nov 10, 2026',
    text: 'Team projects really teach you things that solo projects cannot, especially communication and Git collaboration.',
    likes: 3,
  },
  {
    id: 31,
    postSlug: 'team-project',
    author: 'Chinedu',
    time: 'Nov 10, 2026',
    text: 'True! We had a few disagreements about how to structure the project, but things are finally coming together.',
    likes: 2,
  },

  // POST 16: It works on my machine (3)
  {
    id: 32,
    postSlug: 'debugging',
    author: 'Michael',
    time: 'Nov 10, 2026',
    text: 'The developer equivalent of saying the problem is not my problem 😂',
    likes: 12,
  },
  {
    id: 33,
    postSlug: 'debugging',
    author: 'Sarah',
    time: 'Nov 10, 2026',
    text: 'Until you discover your machine has a completely different environment from production.',
    likes: 8,
  },
  {
    id: 34,
    postSlug: 'debugging',
    author: 'David',
    time: 'Nov 11, 2026',
    text: 'Docker has entered the conversation.',
    likes: 10,
  },

  // POST 17: Missing semicolon (1)
  {
    id: 35,
    postSlug: 'semicolon',
    author: 'Emeka',
    time: 'Nov 11, 2026',
    text: 'Wait until you spend two hours looking for a missing closing bracket. That is a different level of pain.',
    likes: 7,
  },

  // POST 18: Stack Overflow (2)
  {
    id: 36,
    postSlug: 'stackoverflow',
    author: 'Fatima',
    time: 'Nov 11, 2026',
    text: 'And then you discover the answer was in the official documentation all along 😭',
    likes: 11,
  },
  {
    id: 37,
    postSlug: 'stackoverflow',
    author: 'Peter',
    time: 'Nov 11, 2026',
    text: 'The worst part is finding a Stack Overflow answer that is exactly your problem but the accepted solution does not work anymore.',
    likes: 9,
  },

  // POST 19: One more bug before bed (1)
  {
    id: 38,
    postSlug: 'developer-sleep',
    author: 'Nneka',
    time: 'Nov 12, 2026',
    text: 'The sun comes up and suddenly you realise you have been debugging the wrong file the entire time.',
    likes: 8,
  },

  // POST 20: Professional debugging (2)
  {
    id: 39,
    postSlug: 'console-log',
    author: 'Samuel',
    time: 'Nov 12, 2026',
    text: 'console.log() is not just a debugging technique. It is a lifestyle.',
    likes: 10,
  },
  {
    id: 40,
    postSlug: 'console-log',
    author: 'Chinedu',
    time: 'Nov 12, 2026',
    text: 'I once added so many console.logs that I started debugging my console.logs.',
    likes: 6,
  },
];

export default comments;
