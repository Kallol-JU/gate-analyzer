/**
 * FULL-LENGTH GATE CSE 2027 MOCK TEST 3 (65 Questions, 100 Marks, 180 Minutes).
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

const mcq = (subject, topic, marks, statement, texts, correct, explanation, { difficulty = 'very_hard', code, estimatedTimeSeconds } = {}) => ({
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

const msq = (subject, topic, marks, statement, texts, correct, explanation, { difficulty = 'very_hard', code, estimatedTimeSeconds } = {}) => ({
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

const nat = (subject, topic, marks, statement, [min, max], explanation, { difficulty = 'very_hard', code, estimatedTimeSeconds } = {}) => ({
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

export const MOCK_3_TEST_META = {
  title: 'GATE CSE 2027 Full-Length Mock 3',
  description:
    'Full-length GATE CSE 2027 official-pattern mock paper: 65 questions, 100 marks, 180 minutes (15 marks General Aptitude + 85 marks Core CS across MCQ, MSQ, and NAT).',
  kind: 'mock',
  mode: 'competitive',
  durationMinutes: 180,
};

export const MOCK_3_QUESTIONS = [
  // =========================================================================
  // SECTION 1: GENERAL APTITUDE (10 Questions = 15 Marks: 5 x 1m + 5 x 2m)
  // =========================================================================

  // --- GA 1-mark (5 questions) ---
  mcq(
    'General Aptitude',
    'Verbal Ability',
    1,
    'The architect’s otherwise ______ manifesto was marred by a few ______ digressions that obscured the central design thesis.',
    ['lucid ... desultory', 'pedantic ... cogent', 'cryptic ... incisive', 'turgid ... apposite'],
    0,
    'The contrast signaled by "otherwise ... marred by" pairs a clear, well-structured argument ("lucid") with aimless, disconnected tangents ("desultory"). Hence the correct option is A.',
  ),
  mcq(
    'General Aptitude',
    'Numerical Ability',
    1,
    String.raw`What are the last two digits of $3^{2027}$?`,
    ['27', '67', '87', '07'],
    2,
    String.raw`By Euler’s theorem, $\phi(100) = 40$, so $3^{40} \equiv 1 \pmod{100}$. Since $2027 = 40 \times 50 + 27$, we need $3^{27} \pmod{100}$. Note $3^{20} \equiv 1 \pmod{100}$ because $3^{10} = 59049 \equiv 49$ and $49^2 = 2401 \equiv 1$. Thus $3^{27} \equiv 3^7 = 2187 \equiv 87 \pmod{100}$. Hence the correct option is C.`,
  ),
  mcq(
    'General Aptitude',
    'Analytical Reasoning',
    1,
    'Six tasks J, K, L, M, N, and O are scheduled sequentially in slots 1 through 6. J precedes K, K precedes L, M is immediately before N, and O is in neither slot 1 nor slot 6. If L is in slot 4, which task MUST be in slot 6?',
    ['N', 'M', 'O', 'K'],
    0,
    'Since J < K < L and L = 4, the pair (J, K) occupies two of {1, 2, 3}. Because M is immediately before N, the adjacent pair (M, N) cannot fit inside {1, 2, 3} with two slots already used by J and K. Therefore (M, N) must occupy {5, 6}, forcing M in 5 and N in 6 (and O in the remaining slot of {1, 2, 3}). Hence the correct option is A.',
  ),
  nat(
    'General Aptitude',
    'Numerical Ability',
    1,
    String.raw`How many integers $n$ with $1 \le n \le 500$ are divisible by $2$ or $3$, but NOT by $5$?`,
    [266, 266],
    String.raw`Count divisible by 2 or 3: $\lfloor 500/2 \rfloor + \lfloor 500/3 \rfloor - \lfloor 500/6 \rfloor = 250 + 166 - 83 = 333$. Count divisible by (2 or 3) AND 5, i.e., 10 or 15: $\lfloor 500/10 \rfloor + \lfloor 500/15 \rfloor - \lfloor 500/30 \rfloor = 50 + 33 - 16 = 67$. Subtracting gives $333 - 67 = 266$.`,
  ),
  mcq(
    'General Aptitude',
    'Verbal Ability',
    1,
    'Which sentence exhibits the MOST precise and unambiguous modifier placement?',
    [
      'Only the reviewer flagged three edge cases in the final build.',
      'The reviewer flagged only three edge cases in the final build.',
      'The reviewer only flagged three edge cases in the final build.',
      'In the final build, the reviewer flagged three edge cases only.',
    ],
    1,
    'To restrict the quantity ("three edge cases") cleanly without implying that no one else acted or that no other action occurred, "only" should immediately precede "three edge cases". Hence the correct option is B.',
  ),

  // --- GA 2-mark (5 questions) ---
  nat(
    'General Aptitude',
    'Spatial Reasoning',
    2,
    'A regular octahedron has 6 vertices, 12 edges, and 8 equilateral triangular faces. If two distinct vertices are chosen uniformly at random, what is the probability (as a percentage, exact integer) that they are connected by an edge?',
    [80, 80],
    String.raw`Total pairs of distinct vertices = $\binom{6}{2} = 15$. Number of edges = 12. Probability = $12 / 15 = 0.8 = 80\%$.`,
  ),
  msq(
    'General Aptitude',
    'Analytical Reasoning',
    2,
    'In a round-robin chess tournament among 5 players, each pair plays exactly once; a win gives 1 point, a draw gives 0.5 points, and a loss gives 0 points. Which of the following final score tuples (sorted descending) are POSSIBLE?',
    [
      '3.5, 3, 2, 1.5, 0',
      '4, 2.5, 2, 1.5, 0',
      '3.5, 3.5, 2, 1, 0',
      '4, 3, 2, 1, 0',
    ],
    [0, 1, 2, 3],
    String.raw`Total games = $\binom{5}{2} = 10$, so total points = 10, and each subset of $k$ players earns at least $\binom{k}{2}$ points. Every tuple satisfies Landau’s theorem: all four are realizable (for example, C is realized when A and B draw, both beat C, D, E, C beats D and E, and D beats E). Hence the correct options are A, B, C and D.`,
  ),
  nat(
    'General Aptitude',
    'Numerical Ability',
    2,
    String.raw`A boat travels 24 km upstream and 36 km downstream in 6 hours. The same boat travels 36 km upstream and 24 km downstream in 6.5 hours. What is the speed of the stream (in km/h)?`,
    [2, 2],
    String.raw`Let $u = 1/(v - s)$ and $d = 1/(v + s)$. Then $24u + 36d = 6$ and $36u + 24d = 6.5$. Adding gives $60(u + d) = 12.5 \implies u + d = 5/24$. Subtracting gives $12(u - d) = 0.5 \implies u - d = 1/24$. Thus $u = 1/8 \implies v - s = 8$ and $d = 1/12 \implies v + s = 12$. Hence $s = (12 - 8)/2 = 2$ km/h.`,
  ),
  mcq(
    'General Aptitude',
    'Data Interpretation',
    2,
    'A cloud provider prices compute at 100 units/hour for the first 50 hours in a month, 80 units/hour for the next 100 hours, and 60 units/hour beyond 150 hours. If a team’s monthly compute bill is 16,600 units, how many total hours did they run?',
    ['180', '200', '210', '220'],
    2,
    'First 50 hours cost 50 × 100 = 5,000 units. Next 100 hours cost 100 × 80 = 8,000 units. Cumulative cost for 150 hours = 13,000 units. Remaining bill = 16,600 − 13,000 = 3,600 units at 60 units/hour = 60 hours. Total = 150 + 60 = 210 hours. Hence the correct option is C.',
  ),
  nat(
    'General Aptitude',
    'Numerical Ability',
    2,
    String.raw`A vessel contains 60 liters of pure milk. 12 liters of milk are removed and replaced with water. This operation is performed a total of 3 times. How many liters of milk remain in the vessel (rounded to two decimal places)?`,
    [30.7, 30.74],
    String.raw`Each step retains $(60 - 12)/60 = 4/5 = 0.8$ of the milk. After 3 operations, remaining milk = $60 \times (0.8)^3 = 60 \times 0.512 = 30.72$ liters.`,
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
    String.raw`Let $A$ be a $3 \times 3$ skew-symmetric real matrix ($A^T = -A$). What is the value of $\det(A)$?`,
    [0, 0],
    String.raw`For any odd-order skew-symmetric matrix, $\det(A) = \det(A^T) = \det(-A) = (-1)^3 \det(A) = -\det(A)$, so $2\det(A) = 0 \implies \det(A) = 0$.`,
  ),
  mcq(
    'Engineering Mathematics',
    'Probability and Statistics',
    1,
    String.raw`If $X$ and $Y$ are independent standard normal random variables, what is the probability $P(X^2 + Y^2 \le 2 \ln 4)$?`,
    ['1/4', '1/2', '3/4', '7/8'],
    2,
    String.raw`$R^2 = X^2 + Y^2$ follows a $\chi^2_2$ distribution, which is $\text{Exponential}(\lambda = 1/2)$. Thus $P(R^2 \le t) = 1 - e^{-t/2}$. Plugging $t = 2\ln 4$ gives $1 - e^{-\ln 4} = 1 - 1/4 = 3/4$. Hence the correct option is C.`,
  ),

  // 2. Discrete Mathematics (3 x 1m)
  nat(
    'Discrete Mathematics',
    'Graph Theory',
    1,
    'What is the chromatic polynomial evaluation $P(C_5, 3)$ — the number of proper 3-colorings of a 5-cycle graph $C_5$?',
    [30, 30],
    String.raw`For a cycle $C_n$, $P(C_n, k) = (k - 1)^n + (-1)^n (k - 1)$. With $n = 5$ and $k = 3$: $2^5 - 2 = 32 - 2 = 30$.`,
  ),
  mcq(
    'Discrete Mathematics',
    'Groups and Lattices',
    1,
    String.raw`How many generators does the cyclic group $(\mathbb{Z}_{36}, +)$ have?`,
    ['6', '10', '12', '18'],
    2,
    String.raw`The number of generators of $\mathbb{Z}_n$ is Euler’s totient $\phi(n)$. Here $\phi(36) = 36(1 - 1/2)(1 - 1/3) = 12$. Hence the correct option is C.`,
  ),
  msq(
    'Discrete Mathematics',
    'Sets, Relations and Functions',
    1,
    String.raw`Let $S = \{1, 2, 3, 4\}$. Which of the following statements about binary relations on $S$ are ALWAYS true?`,
    [
      'A relation can be both symmetric and antisymmetric.',
      'An irreflexive relation on a non-empty set cannot be reflexive.',
      'The empty relation on $S$ is transitive and symmetric.',
      'Every transitive and symmetric relation on $S$ is reflexive.',
    ],
    [0, 1, 2],
    'The identity relation is both symmetric and antisymmetric (A). Irreflexivity forbids all (x,x), contradicting reflexivity on non-empty S (B). The empty relation is vacuously transitive and symmetric (C), which also disproves (D) since it is not reflexive. Hence the correct options are A, B and C.',
  ),

  // 3. Digital Logic (2 x 1m)
  nat(
    'Digital Logic',
    'Number Representation',
    1,
    'What is the largest positive integer that can be represented in an 8-bit excess-127 (biased) unsigned integer format?',
    [128, 128],
    'Unsigned 8-bit range is 0 to 255. Subtracting bias 127 gives 255 − 127 = 128.',
  ),
  mcq(
    'Digital Logic',
    'Boolean Algebra and Minimization',
    1,
    'How many distinct self-dual Boolean functions exist on 3 variables?',
    ['8', '16', '32', '64'],
    1,
    String.raw`For $n$ variables, the $2^n$ input rows pair into $2^{n-1}$ complementary pairs. Choosing the output for one row in each pair uniquely determines its complement, giving $2^{2^{n-1}}$ self-dual functions. For $n = 3$, this is $2^{4} = 16$. Hence the correct option is B.`,
  ),

  // 4. Computer Organization and Architecture (2 x 1m)
  nat(
    'Computer Organization and Architecture',
    'Memory Hierarchy and Cache',
    1,
    'A byte-addressable CPU with a 40-bit physical address uses a 64 KB, 4-way set-associative cache with 128-byte blocks. How many bits are used for the cache tag?',
    [26, 26],
    'Block offset = log2(128) = 7 bits. Number of blocks = 64 KB / 128 B = 512. Number of sets = 512 / 4 = 128, so index = log2(128) = 7 bits. Tag = 40 − 7 − 7 = 26 bits.',
  ),
  mcq(
    'Computer Organization and Architecture',
    'ALU and Data Path',
    1,
    'In a 16-bit ripple-carry adder where each full adder produces its sum in 20 ns and carry-out in 10 ns, what is the worst-case total propagation delay to produce all valid sum bits and final carry-out?',
    ['160 ns', '170 ns', '180 ns', '320 ns'],
    1,
    'The carry must ripple through the first 15 full adders (15 × 10 = 150 ns) to reach the 16th full adder. Then the 16th full adder needs 20 ns to produce S15 (and 10 ns for C16). Worst-case total delay = 150 + 20 = 170 ns. Hence the correct option is B.',
  ),

  // 5. Programming and Data Structures (3 x 1m)
  nat(
    'Programming and Data Structures',
    'Trees and Binary Search Trees',
    1,
    'How many structurally distinct binary search trees can be formed using 5 distinct keys?',
    [42, 42],
    String.raw`The number of distinct BSTs on $n$ keys is the $n$-th Catalan number $C_n = \frac{1}{n+1}\binom{2n}{n}$. For $n = 5$, $C_5 = \frac{1}{6}\binom{10}{5} = \frac{252}{6} = 42$.`,
  ),
  mcq(
    'Programming and Data Structures',
    'Linked Lists',
    1,
    'What is the worst-case time complexity of deleting a given node pointed to by `ptr` (not guaranteed to be the tail) in a singly linked list of length $n$ WITHOUT a pointer to its predecessor?',
    [String.raw`$O(1)$`, String.raw`$O(\log n)$`, String.raw`$O(n)$`, String.raw`$O(n \log n)$`],
    0,
    'When `ptr` is not the tail, we copy `ptr->next->data` into `ptr->data`, adjust `ptr->next = ptr->next->next`, and free the next node — all in $O(1)$ time. Hence the correct option is A.',
  ),
  msq(
    'Programming and Data Structures',
    'Binary Heaps',
    1,
    'Which of the following statements about a binary min-heap containing $n$ distinct elements are ALWAYS true?',
    [
      'The second-smallest element is always a child of the root.',
      'The largest element must reside at a leaf node.',
      'Deleting the minimum element takes $O(\\log n)$ worst-case time.',
      'Building a min-heap from an unsorted array of $n$ elements takes $\\Theta(n \\log n)$ tight time using Floyd’s bottom-up algorithm.',
    ],
    [0, 1, 2],
    'The smallest element is at the root; the second-smallest cannot have any smaller non-root ancestor, so it must be at depth 1 (A). The largest element cannot have children (B). Delete-min sifts down height $O(\\log n)$ (C). Floyd’s bottom-up build-heap runs in $\\Theta(n)$, not $\\Theta(n \\log n)$ (D false). Hence the correct options are A, B and C.',
  ),

  // 6. Algorithms (2 x 1m)
  nat(
    'Algorithms',
    'Searching and Sorting',
    1,
    'What is the minimum number of comparisons required in the worst case to sort 4 distinct elements using any comparison-based sorting algorithm?',
    [5, 5],
    String.raw`The information-theoretic lower bound is $\lceil \log_2(4!) \rceil = \lceil \log_2 24 \rceil = 5$ comparisons, and merge-insertion sorting achieves 5.`,
  ),
  mcq(
    'Algorithms',
    'Graph Algorithms',
    1,
    'Running Bellman-Ford on a directed graph with $V = 6$ vertices and $E = 11$ edges relaxes every edge in $V - 1$ passes. How many total edge relaxations are attempted before the negative-cycle detection pass?',
    ['55', '60', '66', '121'],
    0,
    'Bellman-Ford performs $(V - 1) \times E = 5 \times 11 = 55$ edge relaxation attempts before checking for negative-weight cycles. Hence the correct option is A.',
  ),

  // 7. Theory of Computation (2 x 1m)
  mcq(
    'Theory of Computation',
    'Regular Languages and Finite Automata',
    1,
    String.raw`Let $L = \{a^n b^m \mid n \ge 0,\; m \ge 0,\; n + m \text{ is even}\}$. What is the minimum number of states in a DFA accepting $L$ over $\{a, b\}$?`,
    ['2', '3', '4', '5'],
    3,
    'The minimal DFA needs 5 pairwise distinguishable states: (even a-phase, accepting), (odd a-phase, rejecting), (even b-phase, accepting), (odd b-phase, rejecting), and a dead state reached on reading `a` during the `b`-phase. Hence the correct option is D.',
  ),
  msq(
    'Theory of Computation',
    'Context-Free Languages and Pushdown Automata',
    1,
    'Which of the following closure properties hold for deterministic context-free languages (DCFLs)?',
    [
      'Closed under complementation.',
      'Closed under intersection with regular languages.',
      'Closed under union.',
      'Closed under reversal.',
    ],
    [0, 1],
    'DCFLs are closed under complementation (A) and intersection with regular languages (B), but NOT closed under union (C) or reversal (D). Hence the correct options are A and B.',
  ),

  // 8. Compiler Design (2 x 1m)
  nat(
    'Compiler Design',
    'Lexical Analysis',
    1,
    'In a compiler, how many tokens are produced by a standard C lexical analyzer for the statement `int x=a+++b;`?',
    [8, 8],
    'Using maximal munch, the lexer emits 8 tokens: `int`, `x`, `=`, `a`, `++`, `+`, `b`, and `;`.',
  ),
  mcq(
    'Compiler Design',
    'Intermediate Code Generation',
    1,
    'Which intermediate representation property ensures that every variable is assigned exactly once, simplifying constant propagation and dead code elimination?',
    [
      'Three-address code (TAC)',
      'Static Single Assignment (SSA)',
      'Abstract Syntax Tree (AST)',
      'Postfix notation (RPN)',
    ],
    1,
    'In Static Single Assignment (SSA) form, every variable is defined statically only once (with $\\phi$-functions inserted at control-flow merge points). Hence the correct option is B.',
  ),

  // 9. Operating Systems (3 x 1m)
  nat(
    'Operating Systems',
    'Memory Management',
    1,
    'In a demand-paged system, TLB access takes 10 ns and main memory access takes 100 ns. With a single-level page table and a TLB hit ratio of 90%, what is the Effective Memory Access Time (in ns)?',
    [120, 120],
    'EMAT = 0.90 × (10 + 100) + 0.10 × (10 + 100 + 100) = 99 + 21 = 120 ns.',
  ),
  mcq(
    'Operating Systems',
    'Processes and Threads',
    1,
    'A process calls `fork()` three times consecutively inside `main()` with no conditionals. How many total processes (including the original parent) exist after all three calls complete?',
    ['4', '6', '8', '9'],
    2,
    String.raw`Each ` + '`fork()`' + String.raw` doubles the total number of processes: $2^3 = 8$ processes in total. Hence the correct option is C.`,
  ),
  msq(
    'Operating Systems',
    'Virtual Memory',
    1,
    'Which page replacement algorithms are immune to Belady’s anomaly?',
    ['FIFO', 'LRU', 'Optimal (Belady’s MIN)', 'Second-Chance (Clock)'],
    [1, 2],
    'Stack algorithms satisfy the inclusion property and never suffer Belady’s anomaly. Both LRU (B) and Optimal (C) are stack algorithms; FIFO (A) and Clock (D) are not. Hence the correct options are B and C.',
  ),

  // 10. Databases (2 x 1m)
  nat(
    'Databases',
    'ER Model',
    1,
    'Two strong entity sets $E_1$ and $E_2$ participate in a binary many-to-one relationship $R$ from $E_1$ to $E_2$, with total participation of $E_1$. What is the minimum number of relational tables required to represent this schema without redundancy or NULL foreign keys?',
    [2, 2],
    'Merge the relationship $R$ into the table for $E_1$ (the "many" side), storing $E_2$’s primary key as a NOT NULL foreign key in $E_1$. Thus only 2 tables ($E_1 \\cup R$ and $E_2$) are needed.',
  ),
  mcq(
    'Databases',
    'Transactions and Concurrency Control',
    1,
    'In a write-ahead logging (WAL) system with STEAL and NO-FORCE buffer management policies, which recovery actions are required after a sudden power failure?',
    [
      'Neither UNDO nor REDO',
      'UNDO only',
      'REDO only',
      'Both UNDO and REDO',
    ],
    3,
    'STEAL allows uncommitted dirty pages to hit disk (requiring UNDO), while NO-FORCE allows committed changes to remain only in RAM at crash time (requiring REDO). Hence the correct option is D.',
  ),

  // 11. Computer Networks (2 x 1m)
  nat(
    'Computer Networks',
    'Application Layer Protocols',
    1,
    'A web page consists of 1 base HTML file and 4 small embedded images on the same server. Assuming RTT = 50 ms and negligible transmission time, how many ms are required to fetch the complete page using HTTP/1.1 non-persistent connections (one at a time, after a single DNS lookup is already cached)?',
    [500, 500],
    'Each non-persistent HTTP connection takes 1 RTT for the TCP 3-way handshake plus 1 RTT for the request/response = 2 RTTs = 100 ms. For 5 objects sequentially: 5 × 100 = 500 ms.',
  ),
  mcq(
    'Computer Networks',
    'Layering and Network Models',
    1,
    'Which protocol maps a known IPv4 address to its corresponding link-layer (MAC) address on a local Ethernet segment?',
    ['DNS', 'DHCP', 'ARP', 'RARP'],
    2,
    'Address Resolution Protocol (ARP) broadcasts an IPv4 address on the local LAN to discover the corresponding MAC address. Hence the correct option is C.',
  ),

  // --- CS 2-mark (30 questions) ---
  // 1. Engineering Mathematics (3 x 2m)
  nat(
    'Engineering Mathematics',
    'Linear Algebra',
    2,
    String.raw`Let $A$ be a $3 \times 3$ matrix with $\text{trace}(A) = 6$, sum of principal $2 \times 2$ minors equal to $11$, and $\det(A) = 6$. What is the value of $\text{trace}(A^3)$?`,
    [36, 36],
    String.raw`The characteristic polynomial is $\lambda^3 - 6\lambda^2 + 11\lambda - 6 = (\lambda - 1)(\lambda - 2)(\lambda - 3) = 0$. The eigenvalues are $1, 2, 3$. Hence $\text{trace}(A^3) = 1^3 + 2^3 + 3^3 = 1 + 8 + 27 = 36$.`,
  ),
  nat(
    'Engineering Mathematics',
    'Calculus',
    2,
    String.raw`Evaluate the definite integral $\int_{0}^{\pi/2} \frac{\sqrt{\sin x}}{\sqrt{\sin x} + \sqrt{\cos x}}\,dx$ (rounded to two decimal places).`,
    [0.78, 0.79],
    String.raw`Using King’s property $x \mapsto \pi/2 - x$, let $I$ be the integral; then $I = \int_0^{\pi/2} \frac{\sqrt{\cos x}}{\sqrt{\cos x} + \sqrt{\sin x}}\,dx$. Adding gives $2I = \int_0^{\pi/2} 1\,dx = \pi/2 \implies I = \pi/4 \approx 0.7854$.`,
  ),
  mcq(
    'Engineering Mathematics',
    'Probability and Statistics',
    2,
    String.raw`A Poisson random variable $X$ satisfies $P(X = 1) = P(X = 2)$. What is the variance of $2X + 3$?`,
    ['4', '8', '11', '19'],
    1,
    String.raw`For Poisson($\lambda$), $e^{-\lambda}\lambda = e^{-\lambda}\lambda^2/2 \implies \lambda = 2$. So $\text{Var}(X) = 2$, and $\text{Var}(2X + 3) = 4\,\text{Var}(X) = 8$. Hence the correct option is B.`,
  ),

  // 2. Discrete Mathematics (3 x 2m)
  nat(
    'Discrete Mathematics',
    'Combinatorics',
    2,
    'How many derangements (permutations with no fixed points) exist of 5 distinct elements?',
    [44, 44],
    String.raw`$D_5 = 5!\left(1 - \frac{1}{1!} + \frac{1}{2!} - \frac{1}{3!} + \frac{1}{4!} - \frac{1}{5!}\right) = 60 - 20 + 5 - 1 = 44$.`,
  ),
  mcq(
    'Discrete Mathematics',
    'Propositional and First-Order Logic',
    2,
    String.raw`Which of the following propositional formulas is a tautology?`,
    [
      String.raw`$((p \to q) \land (q \to r)) \to (p \to r)$`,
      String.raw`$(p \to q) \to (q \to p)$`,
      String.raw`$(p \lor q) \to (p \land q)$`,
      String.raw`$(p \to (q \lor r)) \to ((p \to q) \land (p \to r))$`,
    ],
    0,
    'Option A is hypothetical syllogism, a classical tautology. Options B, C, and D each have simple counterexamples (e.g., p=F, q=T breaks B and C; p=T, q=T, r=F breaks D). Hence the correct option is A.',
  ),
  nat(
    'Discrete Mathematics',
    'Graph Theory',
    2,
    'How many labeled spanning trees does the complete bipartite graph $K_{3,4}$ have?',
    [432, 432],
    String.raw`By the generalized Cayley formula for complete bipartite graphs, $K_{m,n}$ has $m^{n-1} n^{m-1}$ labeled spanning trees. For $m = 3, n = 4$: $3^3 \cdot 4^2 = 27 \times 16 = 432$.`,
  ),

  // 3. Digital Logic (2 x 2m)
  nat(
    'Digital Logic',
    'Sequential Circuits',
    2,
    'A 4-bit ring counter initialized to `1000` and a 4-bit Johnson (twisted ring) counter initialized to `0000` are clocked repeatedly. What is the sum of the number of distinct states in their main counting cycles?',
    [12, 12],
    'A 4-bit ring counter has $n = 4$ states in its cycle. A 4-bit Johnson counter has $2n = 8$ states in its cycle. Total = $4 + 8 = 12$.',
  ),
  mcq(
    'Digital Logic',
    'Combinational Circuits',
    2,
    'What is the minimum number of 2-to-1 multiplexers required to implement a 16-to-1 multiplexer?',
    ['8', '14', '15', '16'],
    2,
    'A binary tree of 2-to-1 multiplexers requires $8 + 4 + 2 + 1 = 15$ multiplexers. Hence the correct option is C.',
  ),

  // 4. Computer Organization and Architecture (2 x 2m)
  nat(
    'Computer Organization and Architecture',
    'Pipelining',
    2,
    'A 5-stage pipelined processor has a branch penalty of 2 cycles. Branches make up 20% of all executed instructions, and 60% of branches are taken. If the processor stalls only on taken branches (predict-not-taken), what is the ideal CPI (assuming no other stalls, rounded to two decimal places)?',
    [1.24, 1.24],
    'Stall cycles per instruction = branch frequency × taken rate × branch penalty = 0.20 × 0.60 × 2 = 0.24. Ideal CPI = 1 + 0.24 = 1.24.',
  ),
  nat(
    'Computer Organization and Architecture',
    'Memory Hierarchy and Cache',
    2,
    'A cache has a write-back policy with a dirty bit per block. On a read or write miss, the miss penalty is 20 cycles if the evicted block is clean, and 40 cycles if the evicted block is dirty. If 30% of evicted blocks are dirty, the hit time is 1 cycle, and the miss rate is 5%, what is the AMAT (in cycles)?',
    [2.3, 2.3],
    'Average miss penalty = 0.70 × 20 + 0.30 × 40 = 14 + 12 = 26 cycles. AMAT = 1 + 0.05 × 26 = 1 + 1.3 = 2.3 cycles.',
  ),

  // 5. Programming and Data Structures (3 x 2m)
  nat(
    'Programming and Data Structures',
    'Programming in C',
    2,
    'What integer value is printed by the following 2D-array pointer traversal C program?',
    [15, 15],
    'The loop sums the anti-diagonal elements: `a[0][2] + a[1][1] + a[2][0] = 3 + 5 + 7 = 15`.',
    {
      code: `#include <stdio.h>
int main(void) {
    int a[3][3] = {
        {1, 2, 3},
        {4, 5, 6},
        {7, 8, 9}
    };
    int *p = &a[0][0];
    int sum = 0;
    for (int i = 0; i < 3; i++) {
        sum += *(p + i * 3 + (2 - i));
    }
    printf("%d", sum);
    return 0;
}`,
    },
  ),
  mcq(
    'Programming and Data Structures',
    'Graphs',
    2,
    'If DFS is run on a directed acyclic graph (DAG) with vertices $V$ and edges $E$, which type of edge can NEVER appear in the DFS classification?',
    ['Tree edge', 'Back edge', 'Forward edge', 'Cross edge'],
    1,
    'A directed graph is acyclic (a DAG) if and only if a depth-first search yields no back edges. Hence the correct option is B.',
  ),
  nat(
    'Programming and Data Structures',
    'Recursion',
    2,
    'How many times is `g` called in total (including the initial call `g(5)`) when evaluating the following C function?',
    [15, 15],
    'Call count $C(n) = 1 + C(n-1) + C(n-2)$ with $C(0)=1, C(1)=1$: $C(2)=3, C(3)=5, C(4)=9, C(5)=15$.',
    {
      code: `int g(int n) {
    if (n <= 1) return 1;
    return g(n - 1) + g(n - 2);
}`,
    },
  ),

  // 6. Algorithms (3 x 2m)
  nat(
    'Algorithms',
    'Dynamic Programming',
    2,
    'Consider the 0/1 knapsack problem with capacity $W = 7$ and 4 items given as (weight, value): `(1, 1)`, `(3, 4)`, `(4, 5)`, `(5, 7)`. What is the maximum achievable value?',
    [9, 9],
    'Picking items (3, 4) and (4, 5) gives total weight 7 and total value 9, which beats every other feasible subset (e.g., (1,1)+(5,7)=8).',
  ),
  mcq(
    'Algorithms',
    'Divide and Conquer',
    2,
    String.raw`In the deterministic median-of-medians (BFPRT) selection algorithm, elements are partitioned into groups of 5. What recurrence governs its worst-case running time $T(n)$?`,
    [
      String.raw`$T(n) \le T(n/5) + T(7n/10) + \Theta(n)$`,
      String.raw`$T(n) \le T(n/2) + T(n/2) + \Theta(n)$`,
      String.raw`$T(n) \le T(n/5) + T(4n/5) + \Theta(n)$`,
      String.raw`$T(n) \le T(2n/5) + T(3n/5) + \Theta(n)$`,
    ],
    0,
    'Finding the median of $n/5$ group medians takes $T(n/5)$, and the chosen pivot eliminates at least $3n/10$ elements, leaving at most $7n/10$ elements. Since $1/5 + 7/10 = 9/10 < 1$, the recurrence solves to $\\Theta(n)$. Hence the correct option is A.',
  ),
  msq(
    'Algorithms',
    'Graph Algorithms',
    2,
    'Which of the following statements about shortest-path algorithms are TRUE?',
    [
      'Dijkstra’s algorithm with a binary heap runs in $O((V + E) \\log V)$ time on non-negative weights.',
      'Floyd-Warshall can detect negative-weight cycles by checking if any diagonal entry $d[i][i] < 0$ after completion.',
      'Dijkstra’s algorithm always produces correct shortest paths on graphs with negative edge weights as long as there are no negative cycles.',
      'Bellman-Ford runs in $O(VE)$ time.',
    ],
    [0, 1, 3],
    'Binary-heap Dijkstra runs in $O((V+E)\\log V)$ (A), Floyd-Warshall detects negative cycles via $d[i][i] < 0$ (B), and Bellman-Ford runs in $O(VE)$ (D). Dijkstra can fail greedily even on negative-edge graphs with no negative cycles (C false). Hence the correct options are A, B and D.',
  ),

  // 7. Theory of Computation (3 x 2m)
  msq(
    'Theory of Computation',
    'Turing Machines and Undecidability',
    2,
    'Which of the following problems for context-free grammars (CFGs) are UNDECIDABLE?',
    [
      'Given a CFG $G$, is $L(G) = \\emptyset$?',
      'Given a CFG $G$, is $L(G) = \\Sigma^*$?',
      'Given two CFGs $G_1$ and $G_2$, is $L(G_1) = L(G_2)$?',
      'Given a CFG $G$, is $G$ ambiguous?',
    ],
    [1, 2, 3],
    'Emptiness of a CFG is decidable in polynomial time. Universality ($L(G) = \\Sigma^*$), equivalence, and ambiguity of CFGs are all undecidable. Hence the correct options are B, C and D.',
  ),
  nat(
    'Theory of Computation',
    'Regular Languages and Finite Automata',
    2,
    String.raw`How many strings of length 4 exist over $\Sigma = \{a, b\}$ that match the regular expression $(a + b)^* aa (a + b)^*$?`,
    [8, 8],
    'Total strings of length 4 = 16. Strings with NO consecutive `aa` satisfy Fibonacci counts: $f(1)=2, f(2)=3, f(3)=5, f(4)=8$. Thus strings containing `aa` = $16 - 8 = 8$.',
  ),
  mcq(
    'Theory of Computation',
    'Context-Free Languages and Pushdown Automata',
    2,
    String.raw`A context-free grammar in Chomsky Normal Form (CNF) generates a non-empty string $w$ of length $n = 15$. Exactly how many derivation steps are required?`,
    ['15', '28', '29', '30'],
    2,
    String.raw`Every non-empty string of length $n$ in CNF requires exactly $2n - 1$ derivation steps ($n - 1$ binary rules and $n$ terminal rules). For $n = 15$, $2(15) - 1 = 29$. Hence the correct option is C.`,
  ),

  // 8. Compiler Design (2 x 2m)
  nat(
    'Compiler Design',
    'Parsing',
    2,
    'Consider the grammar $S \\to A B$, $A \\to a A \\mid \\varepsilon$, $B \\to b B \\mid c$. How many distinct terminals are in `FIRST(S)`?',
    [3, 3],
    '`FIRST(A) = {a, ε}` and `FIRST(B) = {b, c}`. Since `A` is nullable, `FIRST(S) = (FIRST(A) \\ {ε}) ∪ FIRST(B) = {a, b, c}`, which has 3 terminals.',
  ),
  msq(
    'Compiler Design',
    'Code Optimization',
    2,
    'Which of the following data-flow analyses are BACKWARD analyses?',
    [
      'Live variable analysis',
      'Very busy expressions',
      'Reaching definitions',
      'Available expressions',
    ],
    [0, 1],
    'Live variables (A) and very busy expressions (B) propagate information backward from program exits to entries. Reaching definitions (C) and available expressions (D) are forward analyses. Hence the correct options are A and B.',
  ),

  // 9. Operating Systems (3 x 2m)
  nat(
    'Operating Systems',
    'File Systems and I/O',
    2,
    'A disk queue has pending requests at cylinders `98, 183, 37, 122, 14, 124, 65, 67`. The head is initially at cylinder `53` moving towards cylinder `0`. Using the SCAN (elevator) algorithm on a disk with cylinders `0` to `199`, what is the total head movement (in cylinders)?',
    [236, 236],
    'Moving down from 53 -> 37 -> 14 -> 0 (53 cylinders), then reversing up 0 -> 65 -> 67 -> 98 -> 122 -> 124 -> 183 (183 cylinders). Total head movement = 53 + 183 = 236 cylinders.',
  ),
  mcq(
    'Operating Systems',
    'CPU Scheduling',
    2,
    'Three processes arrive at time 0 with burst times P1 = 10, P2 = 5, P3 = 8 ms. Under Round-Robin scheduling with time quantum $q = 4$ ms, what is the turnaround time of P1?',
    ['18 ms', '21 ms', '23 ms', '25 ms'],
    2,
    'Gantt chart: P1 [0–4], P2 [4–8], P3 [8–12], P1 [12–16], P2 [16–17], P3 [17–21], P1 [21–23]. P1 completes at 23 ms, and since arrival time is 0, turnaround time = 23 ms. Hence the correct option is C.',
  ),
  nat(
    'Operating Systems',
    'Synchronization and Deadlock',
    2,
    'A system has 4 processes sharing 12 identical instances of a resource R. The maximum demands of the processes are 5, 4, 4, and 5 respectively. Is the system guaranteed deadlock-free? Compute the minimum number of instances needed to guarantee deadlock freedom.',
    [15, 15],
    String.raw`The worst-case holding without completion is $\sum (\text{max}_i - 1) = (5-1) + (4-1) + (4-1) + (5-1) = 4 + 3 + 3 + 4 = 14$. With one additional instance ($14 + 1 = 15$), at least one process can finish, guaranteeing deadlock freedom.`,
  ),

  // 10. Databases (3 x 2m)
  nat(
    'Databases',
    'Normalization',
    2,
    'How many candidate keys does the relation $R(A, B, C, D)$ have under the functional dependencies $AB \\to C$, $C \\to D$, $D \\to A$?',
    [3, 3],
    '`B` does not appear on any RHS, so every candidate key must contain `B`. Closures: `(AB)+ = ABCD`, `(CB)+ = ABCD`, `(DB)+ = ABCD`. All three are minimal, giving 3 candidate keys.',
  ),
  mcq(
    'Databases',
    'Transactions and Concurrency Control',
    2,
    'Consider the schedule $S: R_1(X), W_2(X), W_1(X), W_3(X)$. Which serializability property does $S$ satisfy?',
    [
      'Both conflict-serializable and view-serializable',
      'View-serializable but NOT conflict-serializable',
      'Conflict-serializable but NOT view-serializable',
      'Neither conflict-serializable nor view-serializable',
    ],
    1,
    'In the precedence graph, $R_1(X) \\to W_2(X)$ gives $T_1 \\to T_2$ and $W_2(X) \\to W_1(X)$ gives $T_2 \\to T_1$, a cycle — so NOT conflict-serializable. However, it is view-equivalent to serial order $T_1, T_2, T_3$ (initial read by $T_1$, final write by $T_3$). Hence the correct option is B.',
  ),
  nat(
    'Databases',
    'File Organization and Indexing',
    2,
    'A B+-tree leaf node stores search keys of size 10 bytes, record pointers of size 8 bytes, and one sibling block pointer of size 6 bytes. If the disk block size is 512 bytes, what is the maximum number of `(key, record pointer)` entries that can fit in a single leaf node?',
    [28, 28],
    String.raw`Available space for entries = $512 - 6 = 506$ bytes. Each entry uses $10 + 8 = 18$ bytes. Maximum entries = $\lfloor 506 / 18 \rfloor = 28$.`,
  ),

  // 11. Computer Networks (3 x 2m)
  nat(
    'Computer Networks',
    'Transport Layer',
    2,
    'In Selective Repeat ARQ, the sequence number field has 4 bits. What is the maximum sender window size?',
    [8, 8],
    String.raw`With $k$ sequence-number bits, Selective Repeat allows a maximum sender window size of $2^{k-1}$. For $k = 4$, $2^3 = 8$.`,
  ),
  nat(
    'Computer Networks',
    'Routing and IP',
    2,
    'A 4000-byte IPv4 datagram (20-byte header + 3980-byte payload) traverses a link with MTU = 1500 bytes. What is the fragment offset value (in 8-byte units) of the THIRD fragment?',
    [370, 370],
    'Each fragment carries max payload = floor((1500 − 20)/8) × 8 = 1480 bytes. Fragment 1 carries bytes 0–1479 (offset 0). Fragment 2 carries bytes 1480–2959 (offset 1480/8 = 185). Fragment 3 carries bytes 2960–3979 (offset 2960/8 = 370).',
  ),
  mcq(
    'Computer Networks',
    'Data Link and MAC',
    2,
    'In pure ALOHA with frame transmission time $T$ and offered load $G$ frames per frame-time, at what value of $G$ is throughput maximized?',
    ['0.5', '1.0', '1.5', '2.0'],
    0,
    String.raw`Pure ALOHA throughput is $S = G e^{-2G}$. Setting $dS/dG = e^{-2G}(1 - 2G) = 0$ yields $G = 0.5$ (with maximum throughput $1/(2e) \approx 18.4\%$). Hence the correct option is A.`,
  ),
];
