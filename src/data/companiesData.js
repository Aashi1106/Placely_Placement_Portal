// Central data store for all company-specific placement preparation
// Each company has Aptitude, Coding, Technical CS, and HR round data.

export const COMPANIES = [
  {
    id: 'tcs',
    icon: '🏢',
    name: 'TCS',
    title: 'Ninja & Digital Challenge',
    category: 'Service-Based',
    difficulty: 'Easy',
    packageRange: '3.5 - 7 LPA',
    rounds: ['Round 1: Aptitude', 'Round 2: Coding', 'Round 3: Technical CS', 'Round 4: HR Interview'],
    focusTopics: ['Percentages & Time-Work', 'Arrays & Strings', 'C / Java / Python Basics', 'OOPS & SQL'],
    prepTips: [
      'Practice speed-based Quantitative Aptitude for the NQT Foundation section.',
      'Focus on string manipulation, palindromes, and basic array problems.',
      'Revise core DBMS normalization, SQL joins, and 4 pillars of OOPS.'
    ],
    reward: 300,
    color: 'purple',
    aptitudeQuestions: [
      {
        question: 'In a TCS NQT exam, a student scores 30% and fails by 15 marks, while another scores 40% and gets 35 marks above passing marks. What are the total marks?',
        options: ['400', '500', '600', '450'],
        answer: '500',
        explanation: '10% difference = 35 + 15 = 50 marks, so 100% = 500 marks.'
      },
      {
        question: 'A train 150m long passes a pole in 15 seconds. What is its speed in km/hr?',
        options: ['32 km/hr', '36 km/hr', '40 km/hr', '45 km/hr'],
        answer: '36 km/hr',
        explanation: 'Speed = 150 / 15 = 10 m/s = 10 * (18/5) = 36 km/hr.'
      }
    ],
    codingProblems: [
      {
        id: 'tcs-palindrome',
        title: 'Check Palindrome String',
        topic: 'Strings',
        difficulty: 'Easy',
        description: 'Return true if the given lowercase string reads the same forwards and backwards, otherwise return false.',
        example: 'solve("madam") -> true, solve("hello") -> false',
        starterCode: `function solve(str) {\n  // Return true if str is palindrome, else false\n  \n}`,
        hint: 'Reverse the string using split("").reverse().join("") or compare characters from both ends.',
        solution: `function solve(str) {\n  const reversed = str.split('').reverse().join('');\n  return str === reversed;\n}`,
        testCases: [
          { label: '"madam"', args: ['madam'], expected: true },
          { label: '"racecar"', args: ['racecar'], expected: true },
          { label: '"coding"', args: ['coding'], expected: false }
        ]
      },
      {
        id: 'tcs-second-largest',
        title: 'Second Largest in Array',
        topic: 'Arrays',
        difficulty: 'Easy',
        description: 'Given an array of distinct numbers, return the second largest number.',
        example: 'solve([10, 25, 8, 30]) -> 25',
        starterCode: `function solve(nums) {\n  // Return the second largest number in nums\n  \n}`,
        hint: 'Track two variables: largest and secondLargest while looping once through nums.',
        solution: `function solve(nums) {\n  let first = -Infinity;\n  let second = -Infinity;\n  for (const n of nums) {\n    if (n > first) {\n      second = first;\n      first = n;\n    } else if (n > second && n !== first) {\n      second = n;\n    }\n  }\n  return second;\n}`,
        testCases: [
          { label: '[10, 25, 8, 30]', args: [[10, 25, 8, 30]], expected: 25 },
          { label: '[5, 1, 9, 3]', args: [[5, 1, 9, 3]], expected: 5 },
          { label: '[100, 200]', args: [[100, 200]], expected: 100 }
        ]
      }
    ],
    bossQuestions: [
      {
        question: 'Which SQL command removes all rows from a table without logging individual row deletions?',
        options: ['DELETE', 'DROP', 'TRUNCATE', 'REMOVE'],
        answer: 'TRUNCATE',
        explanation: 'TRUNCATE removes all rows quickly as a DDL operation, while DROP deletes the entire table structure.'
      },
      {
        question: 'What is the time complexity of binary search on a sorted array of size n?',
        options: ['O(n)', 'O(log n)', 'O(n log n)', 'O(1)'],
        answer: 'O(log n)',
        explanation: 'Binary search halves the search space in every step, taking O(log n) time.'
      },
      {
        question: 'Which OOPS concept allows a child class to provide a specific implementation of a parent class method?',
        options: ['Encapsulation', 'Method Overriding', 'Abstraction', 'Constructor Chaining'],
        answer: 'Method Overriding',
        explanation: 'Runtime polymorphism in Java/C++ is achieved through method overriding.'
      }
    ],
    escapeHrQuestions: [
      'Tell me about yourself and why you want to join TCS.',
      'Are you comfortable relocating or working in rotational shifts?',
      'Explain a college project you built and your exact role in it.',
      'How do you handle tight deadlines during exams or project submissions?',
      'Why should TCS hire you over other candidates?'
    ]
  },
  {
    id: 'infosys',
    icon: '💼',
    name: 'Infosys',
    title: 'Systems & Power Programmer',
    category: 'Service-Based',
    difficulty: 'Medium',
    packageRange: '3.6 - 9.5 LPA',
    rounds: ['Round 1: Aptitude', 'Round 2: Coding', 'Round 3: Technical CS', 'Round 4: HR Interview'],
    focusTopics: ['Pseudocode Tracing', 'Greedy & Recursion', 'DBMS & SQL Queries', 'Logical Puzzles'],
    prepTips: [
      'Practice predicting output of pseudocode snippets with loops and bitwise operators.',
      'Prepare medium-level array, hashing, and sorting problems for Specialist Programmer.',
      'Be ready to explain your resume projects clearly from start to finish.'
    ],
    reward: 500,
    color: 'blue',
    aptitudeQuestions: [
      {
        question: 'Find the missing number in the series: 2, 6, 12, 20, 30, ?',
        options: ['40', '42', '44', '38'],
        answer: '42',
        explanation: 'Differences are +4, +6, +8, +10, so next is +12 -> 30 + 12 = 42.'
      },
      {
        question: 'In pseudocode, what is the output of: x = 5; y = 3; print(x ^ y)? (bitwise XOR)',
        options: ['2', '6', '8', '1'],
        answer: '6',
        explanation: '5 (101) XOR 3 (011) = 6 (110).'
      }
    ],
    codingProblems: [
      {
        id: 'infosys-missing-num',
        title: 'Find Missing Number (1 to N)',
        topic: 'Math & Arrays',
        difficulty: 'Easy',
        description: 'Given an array containing n distinct numbers taken from 0, 1, 2, ..., n, return the one number missing from the array.',
        example: 'solve([3, 0, 1]) -> 2',
        starterCode: `function solve(nums) {\n  // Find the missing number from 0 to nums.length\n  \n}`,
        hint: 'Use the formula n * (n + 1) / 2 and subtract the sum of elements in nums.',
        solution: `function solve(nums) {\n  const n = nums.length;\n  const expected = (n * (n + 1)) / 2;\n  const actual = nums.reduce((a, b) => a + b, 0);\n  return expected - actual;\n}`,
        testCases: [
          { label: '[3, 0, 1]', args: [[3, 0, 1]], expected: 2 },
          { label: '[0, 1]', args: [[0, 1]], expected: 2 },
          { label: '[9,6,4,2,3,5,7,0,1]', args: [[9, 6, 4, 2, 3, 5, 7, 0, 1]], expected: 8 }
        ]
      },
      {
        id: 'infosys-count-vowels',
        title: 'Count Vowels in String',
        topic: 'Strings',
        difficulty: 'Easy',
        description: 'Given a string s, return the total number of vowels (a, e, i, o, u, case-insensitive) in it.',
        example: 'solve("Infosys") -> 2',
        starterCode: `function solve(s) {\n  // Count total vowels in string s\n  \n}`,
        hint: 'Convert s to lowercase and check each character against "aeiou".',
        solution: `function solve(s) {\n  let count = 0;\n  for (const ch of s.toLowerCase()) {\n    if ('aeiou'.includes(ch)) count++;\n  }\n  return count;\n}`,
        testCases: [
          { label: '"Infosys"', args: ['Infosys'], expected: 2 },
          { label: '"Placement"', args: ['Placement'], expected: 3 },
          { label: '"rhythm"', args: ['rhythm'], expected: 0 }
        ]
      }
    ],
    bossQuestions: [
      {
        question: 'Which data structure is best suited for implementing recursion internally?',
        options: ['Queue', 'Stack', 'Linked List', 'Hash Table'],
        answer: 'Stack',
        explanation: 'The call stack stores function frames in Last-In-First-Out (LIFO) order.'
      },
      {
        question: 'Which normal form eliminates transitive dependency in a relational database?',
        options: ['1NF', '2NF', '3NF', 'BCNF'],
        answer: '3NF',
        explanation: 'Third Normal Form (3NF) removes transitive dependencies between non-key attributes.'
      },
      {
        question: 'What is the worst-case time complexity of Quick Sort?',
        options: ['O(n log n)', 'O(n)', 'O(n^2)', 'O(log n)'],
        answer: 'O(n^2)',
        explanation: 'When the pivot is always the smallest or largest element, Quick Sort degrades to O(n^2).'
      }
    ],
    escapeHrQuestions: [
      'Why do you want to start your career at Infosys?',
      'Describe a challenge you faced while learning a new technology.',
      'Do you prefer working in a team or independently? Give an example.',
      'What are your strengths and one area you are currently improving?',
      'Where do you see yourself growing in the next 3 years?'
    ]
  },
  {
    id: 'accenture',
    icon: '⚡',
    name: 'Accenture',
    title: 'Associate Software Engineer',
    category: 'Service-Based',
    difficulty: 'Easy',
    packageRange: '4.5 - 6.5 LPA',
    rounds: ['Round 1: Aptitude', 'Round 2: Coding', 'Round 3: Technical CS', 'Round 4: HR Interview'],
    focusTopics: ['Pseudocode & Cloud Basics', 'Arrays & Strings Coding', 'Networking Basics', 'Communication Skills'],
    prepTips: [
      'Practice common pseudocode & computer fundamentals MCQs (OS, Networking, Cloud).',
      'Solve 2 clean coding questions (usually easy-medium strings/arrays) within 45 mins.',
      'Keep your spoken English clear and structured for the communication round.'
    ],
    reward: 400,
    color: 'purple',
    aptitudeQuestions: [
      {
        question: 'If 6 workers can finish a task in 12 days, how many days will 9 workers take?',
        options: ['6 days', '8 days', '9 days', '10 days'],
        answer: '8 days',
        explanation: 'Total work = 6 * 12 = 72 worker-days. For 9 workers: 72 / 9 = 8 days.'
      },
      {
        question: 'What is the output of (10 > 5) && (3 < 1) in Java/C++?',
        options: ['true', 'false', '10', 'Error'],
        answer: 'false',
        explanation: 'Logical AND (&&) requires both conditions to be true; 3 < 1 is false.'
      }
    ],
    codingProblems: [
      {
        id: 'accenture-anagram',
        title: 'Check Valid Anagram',
        topic: 'Strings & Hashing',
        difficulty: 'Easy',
        description: 'Given two lowercase strings a and b, return true if b is an anagram of a (same letters in any order), else false.',
        example: 'solve("listen", "silent") -> true',
        starterCode: `function solve(a, b) {\n  // Return true if a and b are anagrams\n  \n}`,
        hint: 'If lengths differ, return false. Otherwise sort both strings and compare.',
        solution: `function solve(a, b) {\n  if (a.length !== b.length) return false;\n  return a.split('').sort().join('') === b.split('').sort().join('');\n}`,
        testCases: [
          { label: '"listen", "silent"', args: ['listen', 'silent'], expected: true },
          { label: '"anagram", "nagaram"', args: ['anagram', 'nagaram'], expected: true },
          { label: '"rat", "car"', args: ['rat', 'car'], expected: false }
        ]
      },
      {
        id: 'accenture-even-sum',
        title: 'Sum of Even Numbers',
        topic: 'Arrays',
        difficulty: 'Easy',
        description: 'Given an array of integers, return the sum of all even numbers.',
        example: 'solve([1, 2, 3, 4, 6]) -> 12',
        starterCode: `function solve(nums) {\n  // Return sum of even numbers in nums\n  \n}`,
        hint: 'Check num % 2 === 0 and accumulate into a sum variable.',
        solution: `function solve(nums) {\n  return nums.filter((n) => n % 2 === 0).reduce((a, b) => a + b, 0);\n}`,
        testCases: [
          { label: '[1, 2, 3, 4, 6]', args: [[1, 2, 3, 4, 6]], expected: 12 },
          { label: '[1, 3, 5]', args: [[1, 3, 5]], expected: 0 },
          { label: '[10, 20, 3]', args: [[10, 20, 3]], expected: 30 }
        ]
      }
    ],
    bossQuestions: [
      {
        question: 'Which layer of the OSI model is responsible for routing packets across networks?',
        options: ['Data Link Layer', 'Network Layer', 'Transport Layer', 'Session Layer'],
        answer: 'Network Layer',
        explanation: 'Layer 3 (Network Layer) handles IP addressing and packet routing.'
      },
      {
        question: 'In Cloud Computing, what does SaaS stand for?',
        options: ['Software as a Service', 'System as a Server', 'Storage as a Service', 'Security as a Software'],
        answer: 'Software as a Service',
        explanation: 'SaaS delivers ready-to-use applications over the internet (like Gmail or Docs).'
      },
      {
        question: 'Which sorting algorithm is stable and always runs in O(n log n) worst-case time?',
        options: ['Quick Sort', 'Heap Sort', 'Merge Sort', 'Selection Sort'],
        answer: 'Merge Sort',
        explanation: 'Merge Sort consistently takes O(n log n) time and preserves the relative order of equal elements.'
      }
    ],
    escapeHrQuestions: [
      'Why Accenture, and what excites you about technology consulting?',
      'Tell me about a time you helped a teammate solve a problem.',
      'How do you adapt when project requirements suddenly change?',
      'What makes you a good fit for a fast-paced team?',
      'Ask one thoughtful question to the Accenture interviewer.'
    ]
  },
  {
    id: 'amazon',
    icon: '🚀',
    name: 'Amazon',
    title: 'SDE Tech Titan',
    category: 'Product-Based',
    difficulty: 'Hard',
    packageRange: '18 - 45 LPA',
    rounds: ['Round 1: Aptitude', 'Round 2: Coding (DSA)', 'Round 3: Technical CS', 'Round 4: Bar Raiser HR'],
    focusTopics: ['Sliding Window & Two Pointers', 'Trees, Graphs & BFS/DFS', 'Dynamic Programming', 'Amazon Leadership Principles'],
    prepTips: [
      'Always optimize from brute force to O(n) or O(n log n) and explain space complexity.',
      'Master Binary Trees, Graph traversals, Priority Queue (Heaps), and DP patterns.',
      'Prepare real STAR-method stories aligned with Customer Obsession & Ownership.'
    ],
    reward: 800,
    color: 'orange',
    aptitudeQuestions: [
      {
        question: 'If an algorithm runs in O(n log n) and takes 2ms for n=1000, roughly how fast does it grow compared to O(n^2)?',
        options: ['Much slower growth (faster)', 'Same speed', 'Always slower than O(n^2)', 'Constant time'],
        answer: 'Much slower growth (faster)',
        explanation: 'O(n log n) scales way better than O(n^2) for large n.'
      },
      {
        question: 'Which Amazon Leadership Principle focuses on thinking long-term and never saying "that is not my job"?',
        options: ['Ownership', 'Frugality', 'Bias for Action', 'Invent and Simplify'],
        answer: 'Ownership',
        explanation: 'Leaders are owners who act on behalf of the entire company.'
      }
    ],
    codingProblems: [
      {
        id: 'amazon-two-sum',
        title: 'Two Sum',
        topic: 'Arrays & Hashing',
        difficulty: 'Medium',
        description: 'Given an array of integers nums and an integer target, return indices [i, j] of the two numbers such that they add up to target.',
        example: 'solve([2, 7, 11, 15], 9) -> [0, 1]',
        starterCode: `function solve(nums, target) {\n  // Return [index1, index2] whose values add up to target\n  \n}`,
        hint: 'Use a Map/object to store seen values and their indices for O(n) lookup.',
        solution: `function solve(nums, target) {\n  const seen = {};\n  for (let i = 0; i < nums.length; i++) {\n    const need = target - nums[i];\n    if (seen[need] !== undefined) return [seen[need], i];\n    seen[nums[i]] = i;\n  }\n  return [];\n}`,
        testCases: [
          { label: '[2,7,11,15], 9', args: [[2, 7, 11, 15], 9], expected: [0, 1] },
          { label: '[3,2,4], 6', args: [[3, 2, 4], 6], expected: [1, 2] },
          { label: '[3,3], 6', args: [[3, 3], 6], expected: [0, 1] }
        ]
      },
      {
        id: 'amazon-max-subarray',
        title: 'Maximum Subarray Sum (Kadane)',
        topic: 'Dynamic Programming',
        difficulty: 'Medium',
        description: 'Given an integer array nums, find the contiguous subarray with the largest sum and return its sum.',
        example: 'solve([-2, 1, -3, 4, -1, 2, 1, -5, 4]) -> 6',
        starterCode: `function solve(nums) {\n  // Return maximum contiguous subarray sum\n  \n}`,
        hint: 'Track currentSum = Math.max(num, currentSum + num) and update maxSum.',
        solution: `function solve(nums) {\n  let cur = nums[0];\n  let best = nums[0];\n  for (let i = 1; i < nums.length; i++) {\n    cur = Math.max(nums[i], cur + nums[i]);\n    best = Math.max(best, cur);\n  }\n  return best;\n}`,
        testCases: [
          { label: '[-2,1,-3,4,-1,2,1,-5,4]', args: [[-2, 1, -3, 4, -1, 2, 1, -5, 4]], expected: 6 },
          { label: '[1]', args: [[1]], expected: 1 },
          { label: '[5,4,-1,7,8]', args: [[5, 4, -1, 7, 8]], expected: 23 }
        ]
      }
    ],
    bossQuestions: [
      {
        question: 'Which data structure is most commonly used to find the Kth largest element in an array in O(n log k) time?',
        options: ['Queue', 'Min-Heap of size k', 'Stack', 'Doubly Linked List'],
        answer: 'Min-Heap of size k',
        explanation: 'Maintaining a Min-Heap of size k keeps the k largest elements, with the kth largest at the root.'
      },
      {
        question: 'What traversal of a Binary Search Tree (BST) gives elements in sorted ascending order?',
        options: ['Preorder', 'Postorder', 'Inorder', 'Level Order'],
        answer: 'Inorder',
        explanation: 'Inorder traversal visits Left -> Root -> Right, yielding sorted values for a BST.'
      },
      {
        question: 'Which algorithm finds the shortest path in an unweighted graph?',
        options: ['DFS', 'BFS', 'Kruskal Algorithm', 'Topological Sort'],
        answer: 'BFS',
        explanation: 'Breadth-First Search explores nodes level by level, guaranteeing the shortest path in unweighted graphs.'
      }
    ],
    escapeHrQuestions: [
      'Tell me about a time you took ownership of a difficult problem (STAR method).',
      'Describe a situation where you had to make a quick decision with incomplete data.',
      'Tell me about a mistake you made in a project and how you fixed it.',
      'How do you prioritize user experience when building an application?',
      'Describe a time you disagreed with a teammate and how you resolved it.'
    ]
  },
  {
    id: 'microsoft',
    icon: '🪟',
    name: 'Microsoft',
    title: 'SDE Cloud & Systems',
    category: 'Product-Based',
    difficulty: 'Hard',
    packageRange: '16 - 42 LPA',
    rounds: ['Round 1: Aptitude', 'Round 2: Coding (DSA)', 'Round 3: Technical CS', 'Round 4: Hiring Manager HR'],
    focusTopics: ['Linked Lists & Trees', 'Recursion & Backtracking', 'Operating Systems & Concurrency', 'Clean Modular Code'],
    prepTips: [
      'Write bug-free, edge-case-tested code (null checks, empty arrays, single element).',
      'Revise OS concepts like processes vs threads, deadlocks, and virtual memory.',
      'Communicate your thought process clearly before typing code.'
    ],
    reward: 800,
    color: 'blue',
    aptitudeQuestions: [
      {
        question: 'Which condition is NOT one of the four Coffman conditions required for a deadlock in an OS?',
        options: ['Mutual Exclusion', 'Hold and Wait', 'Preemption', 'Circular Wait'],
        answer: 'Preemption',
        explanation: 'Deadlock requires "No Preemption" (not Preemption).'
      },
      {
        question: 'Which HTTP status code indicates that a new resource was successfully created?',
        options: ['200 OK', '201 Created', '204 No Content', '400 Bad Request'],
        answer: '201 Created',
        explanation: '201 Created confirms that the request succeeded and created a new resource.'
      }
    ],
    codingProblems: [
      {
        id: 'microsoft-valid-parens',
        title: 'Valid Parentheses',
        topic: 'Stack & Strings',
        difficulty: 'Medium',
        description: 'Given a string s containing only "(", ")", "{", "}", "[" and "]", determine if the brackets are closed in the correct order.',
        example: 'solve("()[]{}") -> true, solve("(]") -> false',
        starterCode: `function solve(s) {\n  // Return true if brackets are valid, else false\n  \n}`,
        hint: 'Push opening brackets onto a stack, and pop to verify matching pairs when you see a closing bracket.',
        solution: `function solve(s) {\n  const stack = [];\n  const pairs = { ')': '(', '}': '{', ']': '[' };\n  for (const ch of s) {\n    if ('({['.includes(ch)) {\n      stack.push(ch);\n    } else if (stack.pop() !== pairs[ch]) {\n      return false;\n    }\n  }\n  return stack.length === 0;\n}`,
        testCases: [
          { label: '"()[]{}"', args: ['()[]{}'], expected: true },
          { label: '"({[]})"', args: ['({[]})'], expected: true },
          { label: '"(]"', args: ['(]'], expected: false }
        ]
      },
      {
        id: 'microsoft-move-zeros',
        title: 'Move Zeros to End',
        topic: 'Two Pointers',
        difficulty: 'Easy',
        description: 'Given an integer array nums, return a new array (or modify in-place) with all 0s moved to the end while keeping the order of non-zero elements.',
        example: 'solve([0, 1, 0, 3, 12]) -> [1, 3, 12, 0, 0]',
        starterCode: `function solve(nums) {\n  // Move all zeros to the end and return the array\n  \n}`,
        hint: 'Collect non-zero elements first, then fill the remaining slots with 0.',
        solution: `function solve(nums) {\n  let pos = 0;\n  for (let i = 0; i < nums.length; i++) {\n    if (nums[i] !== 0) {\n      [nums[pos], nums[i]] = [nums[i], nums[pos]];\n      pos++;\n    }\n  }\n  return nums;\n}`,
        testCases: [
          { label: '[0,1,0,3,12]', args: [[0, 1, 0, 3, 12]], expected: [1, 3, 12, 0, 0] },
          { label: '[0]', args: [[0]], expected: [0] },
          { label: '[1,2,0,4]', args: [[1, 2, 0, 4]], expected: [1, 2, 4, 0] }
        ]
      }
    ],
    bossQuestions: [
      {
        question: 'How can you detect a cycle in a singly linked list using O(1) extra space?',
        options: ['Hash Set', 'Floyd’s Tortoise and Hare (Slow & Fast pointers)', 'Recursion', 'Sorting the list'],
        answer: 'Floyd’s Tortoise and Hare (Slow & Fast pointers)',
        explanation: 'Moving slow by 1 step and fast by 2 steps detects a cycle in O(n) time and O(1) space.'
      },
      {
        question: 'What is the average-case lookup time complexity in a well-implemented Hash Map?',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
        answer: 'O(1)',
        explanation: 'Hash maps offer O(1) average lookup using a hash function.'
      },
      {
        question: 'In React, which hook is used to run side effects like fetching data after rendering?',
        options: ['useState', 'useEffect', 'useRef', 'useMemo'],
        answer: 'useEffect',
        explanation: 'useEffect handles side effects such as API calls, subscriptions, and timers.'
      }
    ],
    escapeHrQuestions: [
      'Why do you want to work at Microsoft and which product inspires you?',
      'Tell me about a project where you focused deeply on code quality.',
      'How do you learn from feedback when a code review suggests changes?',
      'Describe how you handle multiple competing priorities.',
      'What technical topic are you most excited to learn next?'
    ]
  },
  {
    id: 'google',
    icon: '🌟',
    name: 'Google',
    title: 'SWE Problem Solver',
    category: 'Product-Based',
    difficulty: 'Hard',
    packageRange: '22 - 50 LPA',
    rounds: ['Round 1: Aptitude', 'Round 2: Coding (DSA)', 'Round 3: Technical CS', 'Round 4: Googleyness HR'],
    focusTopics: ['Graphs & Shortest Paths', 'Dynamic Programming & Tries', 'Time/Space Trade-offs', 'Googleyness & Ambiguity'],
    prepTips: [
      'Clarify constraints and input sizes first before choosing an algorithm.',
      'Practice Graphs, Tries, Union-Find, and DP on strings/trees.',
      'Demonstrate "Googleyness": curiosity, teamwork, and handling ambiguity calmly.'
    ],
    reward: 900,
    color: 'orange',
    aptitudeQuestions: [
      {
        question: 'If an algorithm has recurrence T(n) = 2T(n/2) + O(n), what is its time complexity?',
        options: ['O(n)', 'O(n log n)', 'O(n^2)', 'O(log n)'],
        answer: 'O(n log n)',
        explanation: 'By Master Theorem (Case 2), T(n) = 2T(n/2) + n resolves to O(n log n).'
      },
      {
        question: 'What does Union by Rank + Path Compression achieve per Disjoint Set operation (amortized)?',
        options: ['O(log n)', 'O(n)', 'O(alpha(n)) ~ almost O(1)', 'O(n log n)'],
        answer: 'O(alpha(n)) ~ almost O(1)',
        explanation: 'Inverse Ackermann time complexity alpha(n) is effectively constant.'
      }
    ],
    codingProblems: [
      {
        id: 'google-longest-unique',
        title: 'Longest Substring Without Repeating Characters',
        topic: 'Sliding Window',
        difficulty: 'Medium',
        description: 'Given a string s, return the length of the longest substring without repeating characters.',
        example: 'solve("abcabcbb") -> 3',
        starterCode: `function solve(s) {\n  // Return length of longest substring with all unique chars\n  \n}`,
        hint: 'Use a Set and two pointers (left & right) to maintain a sliding window of unique characters.',
        solution: `function solve(s) {\n  const set = new Set();\n  let left = 0;\n  let best = 0;\n  for (let right = 0; right < s.length; right++) {\n    while (set.has(s[right])) {\n      set.delete(s[left]);\n      left++;\n    }\n    set.add(s[right]);\n    best = Math.max(best, right - left + 1);\n  }\n  return best;\n}`,
        testCases: [
          { label: '"abcabcbb"', args: ['abcabcbb'], expected: 3 },
          { label: '"bbbbb"', args: ['bbbbb'], expected: 1 },
          { label: '"pwwkew"', args: ['pwwkew'], expected: 3 }
        ]
      },
      {
        id: 'google-binary-search',
        title: 'Binary Search Target Index',
        topic: 'Binary Search',
        difficulty: 'Easy',
        description: 'Given a sorted array nums and target value, return target index if found, otherwise return -1.',
        example: 'solve([-1, 0, 3, 5, 9, 12], 9) -> 4',
        starterCode: `function solve(nums, target) {\n  // Return index of target using binary search, or -1\n  \n}`,
        hint: 'Keep left = 0, right = nums.length - 1, and check mid = Math.floor((left + right) / 2).',
        solution: `function solve(nums, target) {\n  let l = 0, r = nums.length - 1;\n  while (l <= r) {\n    const mid = Math.floor((l + r) / 2);\n    if (nums[mid] === target) return mid;\n    if (nums[mid] < target) l = mid + 1;\n    else r = mid - 1;\n  }\n  return -1;\n}`,
        testCases: [
          { label: '[-1,0,3,5,9,12], 9', args: [[-1, 0, 3, 5, 9, 12], 9], expected: 4 },
          { label: '[-1,0,3,5,9,12], 2', args: [[-1, 0, 3, 5, 9, 12], 2], expected: -1 },
          { label: '[5], 5', args: [[5], 5], expected: 0 }
        ]
      }
    ],
    bossQuestions: [
      {
        question: 'Which data structure is ideal for implementing autocomplete prefix searches efficiently?',
        options: ['Binary Heap', 'Trie (Prefix Tree)', 'Stack', 'Circular Queue'],
        answer: 'Trie (Prefix Tree)',
        explanation: 'A Trie stores characters by prefix, allowing O(L) lookup where L is word length.'
      },
      {
        question: 'Which algorithm finds a Minimum Spanning Tree (MST) using Union-Find?',
        options: ['Dijkstra Algorithm', 'Kruskal Algorithm', 'Bellman-Ford', 'Floyd-Warshall'],
        answer: 'Kruskal Algorithm',
        explanation: 'Kruskal sorts edges by weight and uses Disjoint Set (Union-Find) to avoid cycles.'
      },
      {
        question: 'Which technique avoids recomputing overlapping subproblems in recursion?',
        options: ['Backtracking', 'Memoization', 'Greedy Choice', 'Brute Force'],
        answer: 'Memoization',
        explanation: 'Memoization caches already solved subproblem results in top-down Dynamic Programming.'
      }
    ],
    escapeHrQuestions: [
      'How do you approach an open-ended problem where requirements are unclear?',
      'Tell me about a time you learned something completely outside your comfort zone.',
      'How do you ensure every team member feels heard in a group project?',
      'What is a cool optimization you made in one of your projects?',
      'Why does engineering at Google scale excite you?'
    ]
  }
];

export function getCompanyById(companyId) {
  return (
    COMPANIES.find((c) => c.id === companyId?.toLowerCase()) || COMPANIES[0]
  );
}

// Extra shared placement question pools so retries show fresh questions
export const EXTRA_APTITUDE_POOL = [
  {
    question: 'A shopkeeper buys an item for Rs 400 and sells it for Rs 500. What is the profit percentage?',
    options: ['20%', '25%', '30%', '15%'],
    answer: '25%',
    explanation: 'Profit = 100 on Cost Price 400 -> (100/400)*100 = 25%.'
  },
  {
    question: 'If A can finish a job in 10 days and B in 15 days, in how many days can they finish it together?',
    options: ['5 days', '6 days', '8 days', '12 days'],
    answer: '6 days',
    explanation: '1/10 + 1/15 = 5/30 = 1/6, so together they take 6 days.'
  },
  {
    question: 'What is the probability of getting a sum of 7 when rolling two fair dice?',
    options: ['1/6', '1/12', '5/36', '7/36'],
    answer: '1/6',
    explanation: '6 favorable pairs out of 36 outcomes: (1,6),(2,5),(3,4),(4,3),(5,2),(6,1) = 6/36 = 1/6.'
  },
  {
    question: 'The average of 5 numbers is 20. If one number is excluded, the average becomes 18. What is the excluded number?',
    options: ['24', '26', '28', '30'],
    answer: '28',
    explanation: 'Total of 5 = 100. Total of 4 = 72. Excluded number = 100 - 72 = 28.'
  },
  {
    question: 'A car covers 240 km in 4 hours. If its speed increases by 20 km/hr, how much time will it take for the same distance?',
    options: ['2.5 hours', '3 hours', '3.5 hours', '2 hours'],
    answer: '3 hours',
    explanation: 'Original speed = 60 km/hr. New speed = 80 km/hr. Time = 240/80 = 3 hours.'
  }
];

export const EXTRA_TECH_POOL = [
  {
    question: 'Which data structure is used to implement Breadth-First Search (BFS) on a graph?',
    options: ['Stack', 'Queue', 'Priority Queue', 'Binary Tree'],
    answer: 'Queue',
    explanation: 'BFS explores level by level using a First-In-First-Out (FIFO) Queue.'
  },
  {
    question: 'Which OOP feature bundles data and methods together into a single unit (class)?',
    options: ['Polymorphism', 'Inheritance', 'Encapsulation', 'Overloading'],
    answer: 'Encapsulation',
    explanation: 'Encapsulation wraps data (variables) and code (methods) together and restricts direct access.'
  },
  {
    question: 'What does ACID stand for in DBMS transactions?',
    options: [
      'Atomicity, Consistency, Isolation, Durability',
      'Accuracy, Concurrency, Integrity, Data',
      'Atomicity, Concurrency, Isolation, Dependency',
      'Access, Control, Index, Database'
    ],
    answer: 'Atomicity, Consistency, Isolation, Durability',
    explanation: 'ACID properties guarantee reliable database transactions.'
  },
  {
    question: 'Which protocol is connection-oriented and guarantees reliable data delivery?',
    options: ['UDP', 'TCP', 'IP', 'ICMP'],
    answer: 'TCP',
    explanation: 'TCP uses a 3-way handshake, acknowledgments, and retransmissions for reliability.'
  },
  {
    question: 'What is the space complexity of recursive DFS on a balanced binary tree of N nodes?',
    options: ['O(1)', 'O(log N)', 'O(N)', 'O(N log N)'],
    answer: 'O(log N)',
    explanation: 'Call stack height equals the height of the balanced tree, which is O(log N).'
  }
];

export const EXTRA_CODING_POOL = [
  {
    id: 'extra-reverse-array',
    title: 'Reverse an Array',
    topic: 'Arrays & Two Pointers',
    difficulty: 'Easy',
    description: 'Given an array of integers, return the reversed array.',
    example: 'solve([1, 2, 3, 4]) -> [4, 3, 2, 1]',
    starterCode: `function solve(arr) {\n  // Return a new array with elements in reverse order\n  \n}`,
    hint: 'Loop from end to start or use two pointers swapping left and right.',
    solution: `function solve(arr) {\n  let l = 0, r = arr.length - 1;\n  while (l < r) {\n    [arr[l], arr[r]] = [arr[r], arr[l]];\n    l++;\n    r--;\n  }\n  return arr;\n}`,
    testCases: [
      { label: '[1, 2, 3, 4]', args: [[1, 2, 3, 4]], expected: [4, 3, 2, 1] },
      { label: '[10, 20]', args: [[10, 20]], expected: [20, 10] },
      { label: '[7]', args: [[7]], expected: [7] }
    ]
  },
  {
    id: 'extra-check-prime',
    title: 'Check Prime Number',
    topic: 'Math & Logic',
    difficulty: 'Easy',
    description: 'Given an integer n, return true if n is a prime number, otherwise return false.',
    example: 'solve(7) -> true, solve(9) -> false',
    starterCode: `function solve(n) {\n  // Return true if n is prime, else false\n  \n}`,
    hint: 'Numbers <= 1 are not prime. Check divisibility from 2 up to Math.sqrt(n).',
    solution: `function solve(n) {\n  if (n <= 1) return false;\n  for (let i = 2; i * i <= n; i++) {\n    if (n % i === 0) return false;\n  }\n  return true;\n}`,
    testCases: [
      { label: '7', args: [7], expected: true },
      { label: '9', args: [9], expected: false },
      { label: '2', args: [2], expected: true }
    ]
  }
];

// Pick fresh unseen questions first so retrying gives new questions
export function pickFreshQuestions(pool, count, storageKey) {
  let seen = [];
  try {
    seen = JSON.parse(localStorage.getItem(storageKey) || '[]');
  } catch {
    seen = [];
  }

  const unseen = pool.filter((q) => !seen.includes(q.question));
  const shuffledUnseen = [...unseen].sort(() => Math.random() - 0.5);
  const shuffledAll = [...pool].sort(() => Math.random() - 0.5);

  const chosen = [];
  for (const item of [...shuffledUnseen, ...shuffledAll]) {
    if (chosen.length >= count) break;
    if (!chosen.some((c) => c.question === item.question)) {
      chosen.push(item);
    }
  }

  // Save seen question texts (reset automatically once entire pool is seen)
  const nextSeen = [...new Set([...seen, ...chosen.map((c) => c.question)])];
  localStorage.setItem(
    storageKey,
    JSON.stringify(nextSeen.length >= pool.length ? chosen.map((c) => c.question) : nextSeen)
  );

  return chosen.map((q) => ({
    ...q,
    options: [...q.options].sort(() => Math.random() - 0.5)
  }));
}

// Rotate through coding problems so each retry gives a different problem
export function pickNextCodingProblem(companyProblems, storageKey) {
  const allProblems = [...companyProblems, ...EXTRA_CODING_POOL];
  const lastIndex = Number(localStorage.getItem(storageKey));
  const nextIndex = Number.isNaN(lastIndex) ? 0 : (lastIndex + 1) % allProblems.length;
  localStorage.setItem(storageKey, String(nextIndex));
  return allProblems[nextIndex];
}
