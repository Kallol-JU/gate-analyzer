/**
 * FULL-LENGTH GATE CSE 2027 MOCK TEST 4 (65 Questions, 100 Marks, 180 Minutes).
 * Pure data module, no database access.
 *
 * Structure matches GATE_FULL_MOCK in modules/content/testBuilder.js:
 *  - Section 1: General Aptitude — 10 questions (5 x 1 mark + 5 x 2 marks = 15 marks)
 *  - Section 2: Computer Science and Information Technology — 55 questions (25 x 1 mark + 30 x 2 marks = 85 marks)
 *
 * All questions are original (source: 'ADVANCED') with step-by-step explanations.
 */
const KEYS = 'ABCDEF';
const options = (texts) => texts.map((text, i) => ({ key: KEYS[i], text }));

const mcq = (subject, topic, marks, statement, texts, correct, explanation, { difficulty = 'medium', code, estimatedTimeSeconds } = {}) => ({
  subject,
  topic,
  type: 'MCQ',
  marks,
  difficulty,
  statement,
  ...(code ? { code } : {}),
  options: options(texts),
  correctOptions: [KEYS[correct]],
  explanation,
  ...(estimatedTimeSeconds ? { estimatedTimeSeconds } : {}),
});

const msq = (subject, topic, marks, statement, texts, correct, explanation, { difficulty = 'medium', code, estimatedTimeSeconds } = {}) => ({
  subject,
  topic,
  type: 'MSQ',
  marks,
  difficulty,
  statement,
  ...(code ? { code } : {}),
  options: options(texts),
  correctOptions: correct.map((i) => KEYS[i]),
  explanation,
  ...(estimatedTimeSeconds ? { estimatedTimeSeconds } : {}),
});

const nat = (subject, topic, marks, statement, [min, max], explanation, { difficulty = 'medium', code, estimatedTimeSeconds } = {}) => ({
  subject,
  topic,
  type: 'NAT',
  marks,
  difficulty,
  statement,
  ...(code ? { code } : {}),
  natAnswer: { min, max },
  explanation,
  ...(estimatedTimeSeconds ? { estimatedTimeSeconds } : {}),
});

export const MOCK_4_TEST_META = {
  title: 'GATE CSE 2027 Full-Length Mock 4',
  description:
    'Full-length GATE CSE 2027 official-pattern mock paper: 65 questions, 100 marks, 180 minutes (15 marks General Aptitude + 85 marks Core CS across MCQ, MSQ, and NAT).',
  kind: 'mock',
  mode: 'competitive',
  durationMinutes: 180,
};

export const MOCK_4_QUESTIONS = [
  // =========================================================================
  // SECTION 1: GENERAL APTITUDE (10 Questions = 15 Marks: 5 x 1m + 5 x 2m)
  // =========================================================================

  // --- GA 1-mark (5 questions) ---
  mcq(
    'General Aptitude',
    'Verbal Ability',
    1,
    'Choose the word that is CLOSEST in meaning to "pragmatic".',
    ['Idealistic', 'Practical', 'Ambiguous', 'Reluctant'],
    1,
    '"Pragmatic" means dealing with things sensibly and realistically, i.e., practical. Hence the correct option is B.',
  ),
  mcq(
    'General Aptitude',
    'Numerical Ability',
    1,
    'If the price of a textbook increases by 25%, by what percentage must a student reduce consumption of similar books to keep the total expenditure unchanged?',
    ['15%', '20%', '25%', '30%'],
    1,
    String.raw`Required percentage reduction = $\frac{25}{100 + 25} \times 100 = \frac{25}{125} \times 100 = 20\%$. Hence the correct option is B.`,
  ),
  mcq(
    'General Aptitude',
    'Analytical Reasoning',
    1,
    'Find the missing term in the sequence: `3, 8, 15, 24, 35, ?`',
    ['44', '46', '48', '50'],
    2,
    String.raw`The terms follow $n^2 - 1$ for $n = 2, 3, 4, 5, 6, 7$. For $n = 7$, $7^2 - 1 = 48$. Hence the correct option is C.`,
  ),
  nat(
    'General Aptitude',
    'Numerical Ability',
    1,
    'A pipe can fill a tank in 6 hours, and another pipe can empty the full tank in 12 hours. If both pipes are opened together when the tank is empty, how many hours will it take to fill the tank completely?',
    [12, 12],
    String.raw`Net filling rate per hour = $\frac{1}{6} - \frac{1}{12} = \frac{1}{12}$ of the tank. Thus the tank fills in 12 hours.`,
  ),
  mcq(
    'General Aptitude',
    'Verbal Ability',
    1,
    'Select the grammatically correct sentence.',
    [
      'Neither the students nor the teacher were present.',
      'Neither the students nor the teacher was present.',
      'Neither the teacher nor the students was present.',
      'Neither the teacher nor the students is present.',
    ],
    1,
    'With "neither ... nor", the verb agrees with the nearer subject. Here "the teacher" is singular, so "was" is correct. Hence the correct option is B.',
  ),

  // --- GA 2-mark (5 questions) ---
  nat(
    'General Aptitude',
    'Numerical Ability',
    2,
    'In a class of 60 students, 35 play cricket, 30 play football, and 15 play both games. How many students play NEITHER cricket nor football?',
    [10, 10],
    'Students playing at least one game = 35 + 30 − 15 = 50. Students playing neither = 60 − 50 = 10.',
  ),
  mcq(
    'General Aptitude',
    'Data Interpretation',
    2,
    'A company’s quarterly revenues (in lakh rupees) are 40, 50, 60, and 90. What percentage of the total annual revenue was generated in the fourth quarter?',
    ['32.5%', '35%', '37.5%', '40%'],
    2,
    'Total annual revenue = 40 + 50 + 60 + 90 = 240. Fourth-quarter share = (90 / 240) × 100 = 37.5%. Hence the correct option is C.',
  ),
  msq(
    'General Aptitude',
    'Analytical Reasoning',
    2,
    'All laptops in Lab A have SSDs. Some laptops in Lab A run Linux. Which of the following conclusions MUST be true?',
    [
      'Some laptops with SSDs run Linux.',
      'All laptops running Linux have SSDs.',
      'If a laptop in Lab A does not have an SSD, it does not exist.',
      'Every laptop with an SSD is in Lab A.',
    ],
    [0, 2],
    'Since some Lab A laptops run Linux and all Lab A laptops have SSDs, some SSD laptops run Linux (A). Also no Lab A laptop lacks an SSD (C). B and D reverse the quantifiers improperly. Hence the correct options are A and C.',
  ),
  nat(
    'General Aptitude',
    'Spatial Reasoning',
    2,
    'A rectangular sheet of paper of dimensions 22 cm by 10 cm is rolled along its length (22 cm forming the circumference) to form a hollow right circular cylinder of height 10 cm. Taking $\\pi = 22/7$, what is the volume of this cylinder (in cubic cm)?',
    [385, 385],
    String.raw`Circumference $2\pi r = 22 \implies 2 \cdot \frac{22}{7} \cdot r = 22 \implies r = 3.5$ cm. Volume = $\pi r^2 h = \frac{22}{7} \times (3.5)^2 \times 10 = 22 \times 0.5 \times 3.5 \times 10 = 385\text{ cm}^3$.`,
  ),
  mcq(
    'General Aptitude',
    'Numerical Ability',
    2,
    'A sum of money doubles itself in 8 years at simple interest. In how many years will it triple itself at the same annual rate of simple interest?',
    ['12 years', '16 years', '18 years', '24 years'],
    1,
    'To double, interest earned equals principal P in 8 years (rate = 12.5% p.a.). To triple, interest needed is 2P, which takes 2 × 8 = 16 years. Hence the correct option is B.',
  ),

  // =========================================================================
  // SECTION 2: COMPUTER SCIENCE & IT (55 Questions = 85 Marks: 25 x 1m + 30 x 2m)
  // =========================================================================

  // --- CS 1-mark (25 questions) ---
  // 1. Engineering Mathematics (2 x 1m)
  nat(
    'Engineering Mathematics',
    'Linear Algebra',
    1,
    String.raw`What is the trace of the matrix $A = \begin{pmatrix} 4 & -2 & 1 \\ 0 & 7 & 3 \\ 5 & 2 & -3 \end{pmatrix}$?`,
    [8, 8],
    'Trace is the sum of the main diagonal entries: 4 + 7 + (−3) = 8.',
  ),
  mcq(
    'Engineering Mathematics',
    'Calculus',
    1,
    String.raw`What is the value of $\lim_{x \to 0} \frac{\sin(5x)}{x}$?`,
    ['0', '1', '5', '1/5'],
    2,
    String.raw`$\lim_{x \to 0} \frac{\sin(5x)}{x} = 5 \lim_{x \to 0} \frac{\sin(5x)}{5x} = 5$. Hence the correct option is C.`,
  ),

  // 2. Discrete Mathematics (3 x 1m)
  nat(
    'Discrete Mathematics',
    'Combinatorics',
    1,
    'How many subsets does a finite set containing 6 distinct elements have (including the empty set and the set itself)?',
    [64, 64],
    String.raw`A set of size $n$ has $2^n$ subsets. For $n = 6$, $2^6 = 64$.`,
  ),
  mcq(
    'Discrete Mathematics',
    'Graph Theory',
    1,
    'What is the chromatic number of a cycle graph $C_6$ with 6 vertices?',
    ['2', '3', '4', '6'],
    0,
    'Every even-length cycle is bipartite and therefore 2-colorable (chromatic number 2). Hence the correct option is A.',
  ),
  msq(
    'Discrete Mathematics',
    'Sets, Relations and Functions',
    1,
    'An equivalence relation on a non-empty set $S$ MUST be which of the following?',
    ['Reflexive', 'Symmetric', 'Antisymmetric', 'Transitive'],
    [0, 1, 3],
    'By definition, an equivalence relation is reflexive, symmetric, and transitive. It need not be antisymmetric. Hence the correct options are A, B and D.',
  ),

  // 3. Digital Logic (2 x 1m)
  nat(
    'Digital Logic',
    'Number Representation',
    1,
    'What is the decimal equivalent of the octal number `(157)_8`?',
    [111, 111],
    String.raw`$1 \times 64 + 5 \times 8 + 7 \times 1 = 64 + 40 + 7 = 111$.`,
  ),
  mcq(
    'Digital Logic',
    'Combinational Circuits',
    1,
    'How many select lines are required for an 8-to-1 multiplexer?',
    ['2', '3', '4', '8'],
    1,
    String.raw`An $2^k$-to-1 multiplexer requires $k$ select lines. Since $8 = 2^3$, 3 select lines are needed. Hence the correct option is B.`,
  ),

  // 4. Computer Organization and Architecture (2 x 1m)
  nat(
    'Computer Organization and Architecture',
    'Memory Hierarchy and Cache',
    1,
    'A direct-mapped cache has 512 lines and a block size of 64 bytes. What is the total data capacity of this cache in KB?',
    [32, 32],
    'Capacity = 512 × 64 bytes = 32,768 bytes = 32 KB.',
  ),
  mcq(
    'Computer Organization and Architecture',
    'Machine Instructions and Addressing Modes',
    1,
    'In which addressing mode is the operand itself contained directly inside the instruction field?',
    ['Direct addressing', 'Immediate addressing', 'Indirect addressing', 'Indexed addressing'],
    1,
    'Immediate addressing stores the constant operand value directly within the instruction word. Hence the correct option is B.',
  ),

  // 5. Programming and Data Structures (3 x 1m)
  nat(
    'Programming and Data Structures',
    'Arrays, Stacks and Queues',
    1,
    'What is the value of the postfix expression `6 2 3 + - 3 8 2 / + *`?',
    [7, 7],
    'Evaluate left to right: `2 3 +` -> 5; `6 5 -` -> 1; `8 2 /` -> 4; `3 4 +` -> 7; `1 7 *` -> 7.',
  ),
  mcq(
    'Programming and Data Structures',
    'Trees and Binary Search Trees',
    1,
    'Which traversal of a binary search tree (BST) always visits keys in sorted ascending order?',
    ['Preorder', 'Inorder', 'Postorder', 'Level-order'],
    1,
    'Inorder traversal (Left, Root, Right) of a BST produces keys in non-decreasing sorted order. Hence the correct option is B.',
  ),
  msq(
    'Programming and Data Structures',
    'Programming in C',
    1,
    'Which of the following statements about C arrays and pointers are TRUE?',
    [
      'In most expressions, an array name decays to a pointer to its first element.',
      'Pointer arithmetic scales offsets by `sizeof` the pointed-to type.',
      'The `sizeof` operator applied to an array in its declaring scope returns only the size of a pointer.',
      'A `void *` pointer cannot be dereferenced directly without casting.',
    ],
    [0, 1, 3],
    'Arrays decay to pointers to element 0 in most expressions (A), pointer arithmetic scales by element size (B), and `void *` requires a cast before dereferencing (D). Within its declaring scope, `sizeof(arr)` returns the full array byte size (C false). Hence the correct options are A, B and D.',
  ),

  // 6. Algorithms (2 x 1m)
  mcq(
    'Algorithms',
    'Searching and Sorting',
    1,
    'Which sorting algorithm has $\\Theta(n \\log n)$ worst-case time complexity and does NOT require auxiliary $\\Theta(n)$ array space?',
    ['Merge sort', 'Quick sort', 'Heap sort', 'Insertion sort'],
    2,
    'Heap sort runs in-place in $\\Theta(n \\log n)$ worst-case time. Merge sort uses $\\Theta(n)$ extra space, and Quick sort/Insertion sort have $\\Theta(n^2)$ worst-case time. Hence the correct option is C.',
  ),
  nat(
    'Algorithms',
    'Asymptotic Analysis',
    1,
    'A balanced binary search tree contains 1023 nodes. Assuming the root is at depth 0, what is the height of this complete binary tree?',
    [9, 9],
    String.raw`A complete binary tree of height $h$ has $2^{h+1} - 1$ nodes. Setting $2^{h+1} - 1 = 1023 \implies 2^{h+1} = 1024 \implies h + 1 = 10 \implies h = 9$.`,
  ),

  // 7. Theory of Computation (2 x 1m)
  mcq(
    'Theory of Computation',
    'Regular Languages and Finite Automata',
    1,
    'Which class of automata is strictly required to recognize the language $L = \\{a^n b^n \\mid n \\ge 0\\}$?',
    ['Finite Automaton (DFA)', 'Pushdown Automaton (PDA)', 'Linear Bounded Automaton only', 'Turing Machine only'],
    1,
    'The language $\\{a^n b^n\\}$ is deterministic context-free (not regular), so a PDA suffices and a DFA cannot accept it. Hence the correct option is B.',
  ),
  msq(
    'Theory of Computation',
    'Regular Languages and Finite Automata',
    1,
    'Regular languages are closed under which of the following operations?',
    ['Union', 'Intersection', 'Complementation', 'Kleene star'],
    [0, 1, 2, 3],
    'Regular languages are closed under union, intersection, complementation, concatenation, and Kleene star. Hence the correct options are A, B, C and D.',
  ),

  // 8. Compiler Design (2 x 1m)
  mcq(
    'Compiler Design',
    'Lexical Analysis',
    1,
    'Which phase of a compiler groups characters from the source program into meaningful lexemes and produces tokens?',
    ['Syntax analysis', 'Lexical analysis', 'Semantic analysis', 'Code generation'],
    1,
    'The lexical analyzer (scanner) converts the input character stream into a stream of tokens. Hence the correct option is B.',
  ),
  mcq(
    'Compiler Design',
    'Parsing',
    1,
    'Which of the following is a top-down parsing method?',
    ['SLR(1)', 'LALR(1)', 'Recursive-descent parsing', 'Canonical LR(1)'],
    2,
    'Recursive-descent parsing builds the parse tree top-down from the start symbol; SLR, LALR, and LR(1) are bottom-up shift-reduce parsers. Hence the correct option is C.',
  ),

  // 9. Operating Systems (3 x 1m)
  mcq(
    'Operating Systems',
    'CPU Scheduling',
    1,
    'Which CPU scheduling algorithm can suffer from indefinite blocking (starvation) for long processes?',
    ['Round-Robin', 'First-Come, First-Served (FCFS)', 'Shortest Remaining Time First (SRTF)', 'None of the above'],
    2,
    'Under SRTF, a continuous stream of short incoming processes can starve a long process indefinitely. Hence the correct option is C.',
  ),
  nat(
    'Operating Systems',
    'Memory Management',
    1,
    'A paging system uses a 16-bit logical address space and a page size of 1 KB. How many pages are in the logical address space?',
    [64, 64],
    String.raw`Number of pages = $2^{16} / 2^{10} = 2^6 = 64$.`,
  ),
  msq(
    'Operating Systems',
    'Synchronization and Deadlock',
    1,
    'Which of the following are among Coffman’s four necessary conditions for deadlock?',
    ['Mutual exclusion', 'Hold and wait', 'Preemption', 'Circular wait'],
    [0, 1, 3],
    'The four necessary conditions are mutual exclusion, hold and wait, NO preemption, and circular wait. Hence the correct options are A, B and D.',
  ),

  // 10. Databases (2 x 1m)
  mcq(
    'Databases',
    'SQL',
    1,
    'Which SQL clause is used to filter grouped rows produced by a `GROUP BY` clause?',
    ['WHERE', 'HAVING', 'ORDER BY', 'DISTINCT'],
    1,
    '`WHERE` filters individual rows before grouping, whereas `HAVING` filters groups after aggregation. Hence the correct option is B.',
  ),
  nat(
    'Databases',
    'Relational Model and Algebra',
    1,
    'Relation $R$ has 4 attributes and 10 tuples; relation $S$ has 3 attributes and 6 tuples. How many tuples are in the Cartesian product $R \\times S$?',
    [60, 60],
    'Cardinality of the Cartesian product is $|R| \\times |S| = 10 \\times 6 = 60$ tuples.',
  ),

  // 11. Computer Networks (2 x 1m)
  mcq(
    'Computer Networks',
    'Transport Layer',
    1,
    'Which port number is reserved by default for HTTPS?',
    ['21', '22', '80', '443'],
    3,
    'HTTPS uses TCP port 443 by default (HTTP uses 80, SSH uses 22, FTP control uses 21). Hence the correct option is D.',
  ),
  nat(
    'Computer Networks',
    'Routing and IP',
    1,
    'How many total IPv4 addresses (including network and broadcast addresses) belong to a `/26` subnet?',
    [64, 64],
    String.raw`Host bits = $32 - 26 = 6$, giving $2^6 = 64$ total addresses.`,
  ),

  // --- CS 2-mark (30 questions) ---
  // 1. Engineering Mathematics (3 x 2m)
  nat(
    'Engineering Mathematics',
    'Linear Algebra',
    2,
    String.raw`What is the determinant of the matrix $\begin{pmatrix} 1 & 2 & 3 \\ 0 & 4 & 5 \\ 0 & 0 & 6 \end{pmatrix}$?`,
    [24, 24],
    'The determinant of an upper triangular matrix is the product of its diagonal entries: 1 × 4 × 6 = 24.',
  ),
  mcq(
    'Engineering Mathematics',
    'Probability and Statistics',
    2,
    'Two fair six-sided dice are rolled simultaneously. What is the probability that the sum of the two faces is 8?',
    ['1/9', '5/36', '1/6', '7/36'],
    1,
    'Favorable pairs: (2,6), (3,5), (4,4), (5,3), (6,2) — 5 outcomes out of 36. Probability = 5/36. Hence the correct option is B.',
  ),
  nat(
    'Engineering Mathematics',
    'Calculus',
    2,
    String.raw`Evaluate the definite integral $\int_{0}^{2} (3x^2 + 2x)\,dx$.`,
    [12, 12],
    String.raw`Antiderivative is $x^3 + x^2$. Evaluating from 0 to 2 gives $(8 + 4) - 0 = 12$.`,
  ),

  // 2. Discrete Mathematics (3 x 2m)
  nat(
    'Discrete Mathematics',
    'Graph Theory',
    2,
    'A simple connected graph has 9 vertices and 15 edges. How many regions (including the unbounded outer region) does a planar embedding of this graph have?',
    [8, 8],
    'By Euler’s formula $v - e + f = 2$: $f = 2 - 9 + 15 = 8$ regions.',
  ),
  mcq(
    'Discrete Mathematics',
    'Combinatorics',
    2,
    'In how many ways can the letters of the word `LEVEL` be arranged distinctly?',
    ['20', '30', '60', '120'],
    1,
    String.raw`There are 5 letters with ` + '`L`' + String.raw` repeated twice and ` + '`E`' + String.raw` repeated twice: $\frac{5!}{2!\,2!} = \frac{120}{4} = 30$. Hence the correct option is B.`,
  ),
  msq(
    'Discrete Mathematics',
    'Propositional and First-Order Logic',
    2,
    String.raw`Which of the following are logically equivalent to $\neg(p \lor q)$?`,
    [
      String.raw`$\neg p \land \neg q$`,
      String.raw`$\neg p \lor \neg q$`,
      String.raw`$p \to \neg q$`,
      String.raw`$\neg(\neg(\neg p \land \neg q))$`,
    ],
    [0, 3],
    'By De Morgan’s law, $\\neg(p \\lor q) \\equiv \\neg p \\land \\neg q$ (A), and double negation leaves it unchanged (D). Option B is $\\neg(p \\land q)$, and C is also $\\neg p \\lor \\neg q$. Hence the correct options are A and D.',
  ),

  // 3. Digital Logic (2 x 2m)
  nat(
    'Digital Logic',
    'Boolean Algebra and Minimization',
    2,
    String.raw`How many minterms are present in the canonical sum-of-products form of $f(A, B, C) = A + \overline{B}C$?`,
    [5, 5],
    'Term $A$ covers 4 minterms: `100, 101, 110, 111`. Term $\\overline{B}C$ covers 2 minterms: `001, 101`. Union = `{1, 4, 5, 6, 7}`, which has 5 minterms.',
  ),
  mcq(
    'Digital Logic',
    'Sequential Circuits',
    2,
    'What is the minimum number of flip-flops required to construct a mod-25 counter?',
    ['4', '5', '6', '25'],
    1,
    String.raw`We need $2^n \ge 25$. Since $2^4 = 16 < 25$ and $2^5 = 32 \ge 25$, 5 flip-flops are required. Hence the correct option is B.`,
  ),

  // 4. Computer Organization and Architecture (2 x 2m)
  nat(
    'Computer Organization and Architecture',
    'Memory Hierarchy and Cache',
    2,
    'A cache has a hit time of 1 ns, a hit rate of 95%, and a miss penalty of 40 ns. What is the Average Memory Access Time (AMAT) in ns?',
    [3, 3],
    'Miss rate = 1 − 0.95 = 0.05. AMAT = 1 + 0.05 × 40 = 1 + 2 = 3 ns.',
  ),
  nat(
    'Computer Organization and Architecture',
    'Pipelining',
    2,
    'A 6-stage pipeline (1 cycle per stage) executes 20 independent instructions with no stalls. How many total clock cycles are required?',
    [25, 25],
    'Total cycles = $k + n - 1 = 6 + 20 - 1 = 25$ cycles.',
  ),

  // 5. Programming and Data Structures (3 x 2m)
  nat(
    'Programming and Data Structures',
    'Programming in C',
    2,
    'What value does the following C program print?',
    [15, 15],
    'The loop adds i = 1, 2, 3, 4, 5, giving 1 + 2 + 3 + 4 + 5 = 15.',
    {
      code: `#include <stdio.h>
int main(void) {
    int sum = 0;
    for (int i = 1; i <= 5; i++) {
        sum += i;
    }
    printf("%d", sum);
    return 0;
}`,
    },
  ),
  mcq(
    'Programming and Data Structures',
    'Recursion',
    2,
    'What is the worst-case time complexity of recursive binary search on a sorted array of $n$ elements?',
    [String.raw`$O(1)$`, String.raw`$O(\log n)$`, String.raw`$O(n)$`, String.raw`$O(n \log n)$`],
    1,
    'Each recursive call halves the search range: $T(n) = T(n/2) + O(1) = O(\\log n)$. Hence the correct option is B.',
  ),
  nat(
    'Programming and Data Structures',
    'Binary Heaps',
    2,
    'In a 1-indexed binary heap stored in an array, what is the index of the right child of the node stored at index `7`?',
    [15, 15],
    'In a 1-indexed heap, left child of node `i` is `2i` and right child is `2i + 1`. For `i = 7`, right child is `2(7) + 1 = 15`.',
  ),

  // 6. Algorithms (3 x 2m)
  nat(
    'Algorithms',
    'Divide and Conquer',
    2,
    String.raw`Solve the recurrence $T(n) = 4T(n/2) + n$ using the Master Theorem. What is the exponent $k$ in the tight bound $T(n) = \Theta(n^k)$?`,
    [2, 2],
    String.raw`Here $a = 4, b = 2, f(n) = n$, so $n^{\log_b a} = n^{\log_2 4} = n^2$. By Case 1 of the Master Theorem, $T(n) = \Theta(n^2)$, so $k = 2$.`,
  ),
  mcq(
    'Algorithms',
    'Greedy Method',
    2,
    'Which algorithm finds a Minimum Spanning Tree by repeatedly adding the globally lightest edge that does not create a cycle?',
    ['Prim’s algorithm', 'Kruskal’s algorithm', 'Dijkstra’s algorithm', 'Bellman-Ford algorithm'],
    1,
    'Kruskal’s algorithm sorts edges by weight and adds the lightest edge that connects two distinct components (checked via Union-Find). Hence the correct option is B.',
  ),
  nat(
    'Algorithms',
    'Hashing',
    2,
    'Using linear probing with hash function $h(k) = k \\bmod 7$ on an initially empty table of size 7, the keys `10, 17, 24` are inserted in order. At what index is `24` placed?',
    [5, 5],
    '`10 mod 7 = 3` (placed at index 3). `17 mod 7 = 3` (collision -> placed at index 4). `24 mod 7 = 3` (collision at 3, 4 -> placed at index 5).',
  ),

  // 7. Theory of Computation (3 x 2m)
  mcq(
    'Theory of Computation',
    'Regular Languages and Finite Automata',
    2,
    'What is the minimum number of states in a DFA over $\\{0, 1\\}$ that accepts all strings ending with `01`?',
    ['2', '3', '4', '5'],
    1,
    'Three states track the longest suffix matching a prefix of `01`: start (no match), saw `0`, and saw `01` (accepting). Hence the correct option is B.',
  ),
  msq(
    'Theory of Computation',
    'Context-Free Languages and Pushdown Automata',
    2,
    'Which of the following closure properties hold for context-free languages (CFLs)?',
    ['Closed under union', 'Closed under concatenation', 'Closed under intersection', 'Closed under Kleene star'],
    [0, 1, 3],
    'CFLs are closed under union, concatenation, and Kleene star, but NOT closed under intersection (e.g., $\\{a^n b^n c^m\\} \\cap \\{a^m b^n c^n\\} = \\{a^n b^n c^n\\}$). Hence the correct options are A, B and D.',
  ),
  mcq(
    'Theory of Computation',
    'Turing Machines and Undecidability',
    2,
    'Which of the following statements about the Halting Problem for Turing machines is TRUE?',
    [
      'It is decidable.',
      'It is recursively enumerable (semi-decidable) but not decidable.',
      'It is not even recursively enumerable.',
      'It is context-free.',
    ],
    1,
    'We can accept halting pairs $(M, w)$ by simulating $M$ on $w$ (so it is RE), but no Turing machine can decide it in general. Hence the correct option is B.',
  ),

  // 8. Compiler Design (2 x 2m)
  nat(
    'Compiler Design',
    'Intermediate Code Generation',
    2,
    'Consider the expression `a + b * c - d / e`. How many minimum three-address code (TAC) instructions are needed to compute it (one binary operator per instruction)?',
    [4, 4],
    'There are 4 binary operators (`*`, `/`, `+`, `-`), requiring 4 TAC instructions: `t1 = b * c`, `t2 = d / e`, `t3 = a + t1`, `t4 = t3 - t2`.',
  ),
  mcq(
    'Compiler Design',
    'Code Optimization',
    2,
    'Replacing `x = 2 * 10` at compile time with `x = 20` is an example of which optimization?',
    ['Strength reduction', 'Constant folding', 'Loop unrolling', 'Dead code elimination'],
    1,
    'Evaluating constant expressions at compile time is known as constant folding. Hence the correct option is B.',
  ),

  // 9. Operating Systems (3 x 2m)
  nat(
    'Operating Systems',
    'CPU Scheduling',
    2,
    'Three processes arrive at time 0 with burst times P1 = 4, P2 = 6, P3 = 8 ms. Under FCFS scheduling in the order P1, P2, P3, what is the average waiting time (in ms)?',
    [4.66, 4.68],
    'Waiting times: P1 = 0, P2 = 4, P3 = 10. Average = (0 + 4 + 10) / 3 = 14 / 3 ≈ 4.67 ms.',
  ),
  nat(
    'Operating Systems',
    'Virtual Memory',
    2,
    'For the page reference string `1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5` with 3 empty frames, how many page faults occur under LRU replacement?',
    [10, 10],
    'Trace LRU (3 frames): 1(F), 2(F), 3(F), 4(F)[1], 1(F)[2], 2(F)[3], 5(F)[4], 1(H), 2(H), 3(F)[5], 4(F)[1], 5(F)[2]. Total page faults = 10.',
  ),
  mcq(
    'Operating Systems',
    'File Systems and I/O',
    2,
    'Which disk allocation method suffers from external fragmentation?',
    ['Contiguous allocation', 'Linked allocation', 'Indexed allocation', 'All of the above'],
    0,
    'Contiguous allocation requires consecutive free disk blocks and therefore suffers from external fragmentation. Hence the correct option is A.',
  ),

  // 10. Databases (3 x 2m)
  mcq(
    'Databases',
    'Normalization',
    2,
    'Which normal form eliminates all partial functional dependencies on composite candidate keys (assuming the table is already in 1NF)?',
    ['1NF', '2NF', '3NF', 'BCNF'],
    1,
    'Second Normal Form (2NF) removes partial dependencies of non-prime attributes on any proper subset of a candidate key. Hence the correct option is B.',
  ),
  nat(
    'Databases',
    'SQL',
    2,
    'Table `Orders` contains 5 rows with `amount` values `10, NULL, 20, 30, NULL`. What does `SELECT COUNT(amount) FROM Orders;` return?',
    [3, 3],
    '`COUNT(column)` ignores NULL values, so it counts only `10, 20, 30`, returning 3.',
  ),
  msq(
    'Databases',
    'Transactions and Concurrency Control',
    2,
    'Which of the following belong to the ACID properties of a database transaction?',
    ['Atomicity', 'Consistency', 'Availability', 'Durability'],
    [0, 1, 3],
    'ACID stands for Atomicity, Consistency, Isolation, and Durability. Availability is part of CAP, not ACID. Hence the correct options are A, B and D.',
  ),

  // 11. Computer Networks (3 x 2m)
  nat(
    'Computer Networks',
    'Data Link and MAC',
    2,
    'A 1000-byte packet is transmitted over a 10 Mbps link with a propagation delay of 5 ms. What is the total time (in ms) from the start of transmission until the last bit arrives at the receiver?',
    [5.8, 5.8],
    'Transmission delay = (1000 × 8) / (10 × 10^6) = 0.8 ms. Total delay = 0.8 + 5 = 5.8 ms.',
  ),
  mcq(
    'Computer Networks',
    'Application Layer Protocols',
    2,
    'Which transport-layer protocol is primarily used by standard DNS lookup queries?',
    ['TCP only', 'UDP', 'ICMP', 'ARP'],
    1,
    'Standard DNS queries use UDP port 53 for low-latency request/response messages (falling back to TCP for large responses or zone transfers). Hence the correct option is B.',
  ),
  nat(
    'Computer Networks',
    'Transport Layer',
    2,
    'A TCP sender has a congestion window (`cwnd`) of 8 MSS and is in the congestion avoidance phase (above `ssthresh`). Assuming every ACK arrives cleanly with no packet loss, what will `cwnd` (in MSS) be after 4 RTTs?',
    [12, 12],
    'In congestion avoidance, `cwnd` increases linearly by approximately 1 MSS per RTT. After 4 RTTs: 8 + 4 = 12 MSS.',
  ),
];
