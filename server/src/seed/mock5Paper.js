/**
 * FULL-LENGTH GATE CSE 2027 MOCK TEST 5 (65 Questions, 100 Marks, 180 Minutes).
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

const mcq = (subject, topic, marks, statement, texts, correct, explanation, { difficulty = 'hard', code, estimatedTimeSeconds } = {}) => ({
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

const msq = (subject, topic, marks, statement, texts, correct, explanation, { difficulty = 'hard', code, estimatedTimeSeconds } = {}) => ({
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

const nat = (subject, topic, marks, statement, [min, max], explanation, { difficulty = 'hard', code, estimatedTimeSeconds } = {}) => ({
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

export const MOCK_5_TEST_META = {
  title: 'GATE CSE 2027 Full-Length Mock 5',
  description:
    'Full-length GATE CSE 2027 official-pattern mock paper: 65 questions, 100 marks, 180 minutes (15 marks General Aptitude + 85 marks Core CS across MCQ, MSQ, and NAT).',
  kind: 'mock',
  mode: 'competitive',
  durationMinutes: 180,
};

export const MOCK_5_QUESTIONS = [
  // =========================================================================
  // SECTION 1: GENERAL APTITUDE (10 Questions = 15 Marks: 5 x 1m + 5 x 2m)
  // =========================================================================

  // --- GA 1-mark (5 questions) ---
  mcq(
    'General Aptitude',
    'Verbal Ability',
    1,
    'Choose the word that is CLOSEST in meaning to "ephemeral" as used in technical writing.',
    ['Permanent', 'Short-lived', 'Transparent', 'Redundant'],
    1,
    '"Ephemeral" describes something lasting for a very short time, such as an ephemeral port or container. Hence the correct option is B.',
  ),
  mcq(
    'General Aptitude',
    'Verbal Ability',
    1,
    'Select the option that best completes the sentence: "Neither the primary replica nor the backup nodes _____ responding to the heartbeat probe."',
    ['is', 'was', 'are', 'has been'],
    2,
    'With "neither ... nor", the verb agrees with the nearer subject ("backup nodes", plural), so "are" is correct. Hence the correct option is C.',
  ),
  mcq(
    'General Aptitude',
    'Numerical Ability',
    1,
    'A server cluster reduces its average latency by 20% after an upgrade and then by another 25% after caching. What is the net percentage reduction in latency?',
    ['40%', '45%', '35%', '50%'],
    0,
    'Let initial latency be 100. After 20% drop: 80. After 25% drop: $80 \\times 0.75 = 60$. Net reduction is $100 - 60 = 40\\%$. Hence the correct option is A.',
  ),
  mcq(
    'General Aptitude',
    'Analytical Reasoning',
    1,
    'In a row of 19 students waiting for lab viva, Rohan is 7th from the left and Meera is 5th from the right. How many students stand strictly between Rohan and Meera?',
    ['6', '7', '8', '5'],
    1,
    'Meera is at position $19 - 5 + 1 = 15$ from the left. Strictly between positions 7 and 15 are $15 - 7 - 1 = 7$ students. Hence the correct option is B.',
  ),
  mcq(
    'General Aptitude',
    'Spatial Reasoning',
    1,
    'A standard fair die has opposite faces summing to 7. If 3 is on the top face and 5 is on the front face, which number is on the bottom face?',
    ['2', '4', '6', '1'],
    1,
    'Opposite faces sum to 7, so the face opposite 3 is $7 - 3 = 4$. Hence the correct option is B.',
  ),

  // --- GA 2-mark (5 questions) ---
  nat(
    'General Aptitude',
    'Numerical Ability',
    2,
    'Two automated build agents A and B can complete a full regression suite alone in 12 hours and 18 hours, respectively. They work together for 4 hours, after which agent A stops. How many additional hours does agent B alone need to finish the remaining suite?',
    [8, 8],
    'Combined rate is $1/12 + 1/18 = 5/36$ per hour. In 4 hours they finish $20/36 = 5/9$. Remaining work is $4/9$. Agent B finishes it in $(4/9) \\times 18 = 8$ hours.',
  ),
  mcq(
    'General Aptitude',
    'Data Interpretation',
    2,
    'A startup reported quarterly active users (in thousands) as: Q1 = 40, Q2 = 50, Q3 = 65, Q4 = 78. In which quarter was the percentage growth over the immediately preceding quarter the HIGHEST?',
    ['Q2', 'Q3', 'Q4', 'Q2 and Q3 tied'],
    1,
    'Q2 growth: $(50-40)/40 = 25\\%$. Q3 growth: $(65-50)/50 = 30\\%$. Q4 growth: $(78-65)/65 = 20\\%$. Thus Q3 had the highest percentage growth. Hence the correct option is B.',
  ),
  mcq(
    'General Aptitude',
    'Analytical Reasoning',
    2,
    'All compilers in suite X support static typing. Some tools that support static typing are written in Rust. Which of the following conclusions MUST logically follow?',
    [
      'Some compilers in suite X are written in Rust.',
      'All tools written in Rust support static typing.',
      'Every compiler in suite X supports static typing.',
      'No compiler in suite X is written in Rust.',
    ],
    2,
    'The second premise connects only "some" static-typing tools to Rust, so we cannot guarantee overlap with suite X nor exclude it. Only the direct restatement that every compiler in suite X supports static typing necessarily follows. Hence the correct option is C.',
  ),
  nat(
    'General Aptitude',
    'Numerical Ability',
    2,
    'What is the smallest positive integer that leaves a remainder of 2 when divided by 5, a remainder of 3 when divided by 7, and a remainder of 1 when divided by 3?',
    [52, 52],
    'From $n \\equiv 3 \\pmod 7$ and $n \\equiv 2 \\pmod 5$: check $3, 10, 17, \\dots$; $n = 17$ satisfies both, so $n = 35k + 17$. Need $35k + 17 \\equiv 1 \\pmod 3 \\implies 2k + 2 \\equiv 1 \\implies 2k \\equiv 2 \\implies k \\equiv 1 \\pmod 3$. Smallest is $k = 1$, giving $n = 52$.',
  ),
  mcq(
    'General Aptitude',
    'Spatial Reasoning',
    2,
    'A solid cube of side 5 cm is painted blue on all six faces and then sliced into 125 unit cubes of side 1 cm. How many unit cubes have EXACTLY two faces painted blue?',
    ['24', '36', '48', '54'],
    1,
    'Cubes with exactly two painted faces lie along the 12 edges excluding the 2 corner cubes per edge. So each edge has $5 - 2 = 3$ such cubes, giving $12 \\times 3 = 36$ cubes. Hence the correct option is B.',
  ),

  // =========================================================================
  // SECTION 2: COMPUTER SCIENCE & IT (55 Questions = 85 Marks: 25x1m + 30x2m)
  // =========================================================================

  // --- Engineering Mathematics (3x1m + 3x2m) ---
  nat(
    'Engineering Mathematics',
    'Linear Algebra',
    1,
    'For a $3 \\times 3$ real matrix $A$ with eigenvalues $2, -1, 4$, what is the trace of $A^2 + I$?',
    [24, 24],
    'The eigenvalues of $A^2 + I$ are $2^2 + 1 = 5$, $(-1)^2 + 1 = 2$, and $4^2 + 1 = 17$. The trace equals their sum: $5 + 2 + 17 = 24$.',
  ),
  mcq(
    'Engineering Mathematics',
    'Calculus',
    1,
    'What is the value of $\\lim_{x \\to 0} \\frac{e^{3x} - 1 - 3x}{x^2}$?',
    ['$3/2$', '$9/2$', '$3$', '$9$'],
    1,
    'Using the Taylor expansion $e^{3x} = 1 + 3x + \\frac{9x^2}{2} + \\cdots$, the numerator is $\\frac{9x^2}{2} + O(x^3)$. Dividing by $x^2$ gives limit $9/2$. Hence the correct option is B.',
  ),
  mcq(
    'Engineering Mathematics',
    'Probability and Statistics',
    1,
    'If $X$ follows a Poisson distribution with parameter $\\lambda = 4$, what is $E[X^2]$?',
    ['$12$', '$16$', '$20$', '$24$'],
    2,
    'For a Poisson($\\lambda$) random variable, $E[X] = \\lambda = 4$ and $\\mathrm{Var}(X) = \\lambda = 4$. Therefore $E[X^2] = \\mathrm{Var}(X) + (E[X])^2 = 4 + 16 = 20$. Hence the correct option is C.',
  ),
  nat(
    'Engineering Mathematics',
    'Linear Algebra',
    2,
    'Let $M = \\begin{bmatrix} 1 & 2 & 3 \\\\ 2 & 4 & 6 \\\\ 1 & 1 & 1 \\end{bmatrix}$. What is the nullity of the matrix $M$?',
    [1, 1],
    'Row 2 is $2 \\times$ Row 1, so Row 2 reduces to zeros. Row 1 $(1,2,3)$ and Row 3 $(1,1,1)$ are linearly independent, so $\\mathrm{rank}(M) = 2$. By rank-nullity, $\\mathrm{nullity}(M) = 3 - 2 = 1$.',
  ),
  nat(
    'Engineering Mathematics',
    'Probability and Statistics',
    2,
    'A fair coin is tossed repeatedly until two consecutive heads (HH) appear. What is the expected number of tosses required?',
    [6, 6],
    'Let $E$ be the expected tosses from start, and $E_H$ from seeing one H. Then $E = 1 + 0.5E + 0.5E_H$ and $E_H = 1 + 0.5(0) + 0.5E$. Substituting $E_H = 1 + 0.5E$ gives $E = 1 + 0.5E + 0.5 + 0.25E \\implies 0.25E = 1.5 \\implies E = 6$.',
  ),
  msq(
    'Engineering Mathematics',
    'Calculus',
    2,
    'Consider the function $f(x) = x^3 - 3x^2 + 4$ on the closed interval $[-1, 3]$. Which of the following statements are TRUE?',
    [
      '$f$ attains a local maximum at $x = 0$.',
      '$f$ attains a local minimum at $x = 2$.',
      'The global maximum value on $[-1, 3]$ is $4$.',
      'The global minimum value on $[-1, 3]$ is $0$.',
    ],
    [0, 1, 2, 3],
    '$f\'(x) = 3x^2 - 6x = 3x(x-2) = 0$ at $x = 0, 2$. $f\'\'(x) = 6x - 6$, so $x=0$ is a local max ($f(0)=4$) and $x=2$ is a local min ($f(2)=0$). Endpoints: $f(-1)=0$ and $f(3)=4$. Global max is $4$ and global min is $0$. Hence the correct options are A, B, C and D.',
  ),

  // --- Discrete Mathematics (3x1m + 3x2m) ---
  mcq(
    'Discrete Mathematics',
    'Propositional and First-Order Logic',
    1,
    'Which of the following propositional formulas is logically equivalent to $(p \\to q) \\land (\\neg p \\to q)$?',
    ['$p \\lor q$', '$q$', '$p \\land q$', '$\\neg q$'],
    1,
    '$(p \\to q) \\land (\\neg p \\to q) \\equiv (\\neg p \\lor q) \\land (p \\lor q) \\equiv (\\neg p \\land p) \\lor q \\equiv q$. Hence the correct option is B.',
  ),
  nat(
    'Discrete Mathematics',
    'Combinatorics',
    1,
    'How many non-negative integer solutions exist to the equation $x_1 + x_2 + x_3 + x_4 = 9$ with $x_1 \\ge 2$?',
    [120, 120],
    'Substitute $y_1 = x_1 - 2 \\ge 0$. Then $y_1 + x_2 + x_3 + x_4 = 7$. By stars and bars, the number of solutions is $\\binom{7 + 4 - 1}{4 - 1} = \\binom{10}{3} = 120$.',
  ),
  nat(
    'Discrete Mathematics',
    'Graph Theory',
    1,
    'What is the chromatic number of the wheel graph $W_6$ (a 5-cycle $C_5$ with a central hub adjacent to all 5 cycle vertices)?',
    [4, 4],
    'An odd cycle $C_5$ requires 3 colors. The central hub is adjacent to every vertex of $C_5$, so it needs a 4th color. Thus $\\chi(W_6) = 4$.',
  ),
  nat(
    'Discrete Mathematics',
    'Sets, Relations and Functions',
    2,
    'Let $A$ be a set with 4 elements. How many relations on $A$ are BOTH reflexive and symmetric?',
    [64, 64],
    'There are $n = 4$ diagonal pairs that must all be included (1 choice). There are $\\binom{4}{2} = 6$ unordered off-diagonal pairs, each either included as both $(a,b),(b,a)$ or excluded. Total is $2^6 = 64$.',
  ),
  mcq(
    'Discrete Mathematics',
    'Groups and Lattices',
    2,
    'How many generators does the cyclic group $(\\mathbb{Z}_{36}, +_{36})$ have?',
    ['$6$', '$12$', '$18$', '$9$'],
    1,
    'The number of generators of $\\mathbb{Z}_n$ is $\\phi(n)$. Here $\\phi(36) = \\phi(2^2 \\cdot 3^2) = 36(1 - 1/2)(1 - 1/3) = 12$. Hence the correct option is B.',
  ),
  nat(
    'Discrete Mathematics',
    'Combinatorics',
    2,
    'In how many ways can 5 distinct tasks be assigned to 3 distinct servers such that EVERY server receives at least one task?',
    [150, 150],
    'The number of surjections from a 5-element set to a 3-element set is $3^5 - \\binom{3}{1}2^5 + \\binom{3}{2}1^5 = 243 - 96 + 3 = 150$.',
  ),

  // --- Digital Logic (2x1m + 2x2m) ---
  nat(
    'Digital Logic',
    'Number Representation',
    1,
    'In an 8-bit two\'s-complement representation, what is the decimal value of the bit pattern `11010110`?',
    [-42, -42],
    'The MSB is 1, so it is negative. Invert bits: `00101001`, add 1: `00101010` $= 32 + 8 + 2 = 42$. Thus the signed value is $-42$.',
  ),
  mcq(
    'Digital Logic',
    'Boolean Algebra and Minimization',
    1,
    'The Boolean function $F(A, B, C) = \\sum m(0, 2, 4, 6)$ simplifies to:',
    ['$C$', '$\\overline{C}$', '$\\overline{A}$', '$\\overline{B}$'],
    1,
    'All minterms 0, 2, 4, 6 are the even indices, meaning $C = 0$. Therefore $F(A, B, C) = \\overline{C}$. Hence the correct option is B.',
  ),
  nat(
    'Digital Logic',
    'Sequential Circuits',
    2,
    'A synchronous mod-12 counter is built using the minimum number of flip-flops. If it runs with a 24 MHz input clock and a 4-stage ripple counter is cascaded after it, what is the output frequency in kHz of the final flip-flop?',
    [125, 125],
    'The mod-12 counter divides by 12, giving $24\\text{ MHz} / 12 = 2\\text{ MHz}$. The 4-stage ripple counter divides by $2^4 = 16$, giving $2000\\text{ kHz} / 16 = 125\\text{ kHz}$.',
  ),
  msq(
    'Digital Logic',
    'Combinational Circuits',
    2,
    'Which of the following statements about multiplexers and universal gates are TRUE?',
    [
      'Any 3-variable Boolean function can be implemented using a single 4:1 multiplexer and at most one NOT gate.',
      'A 2-input XNOR gate is functionally complete by itself.',
      'A 2-input NOR gate can implement any Boolean function without needing constants.',
      'A full adder can be constructed using two half adders and one OR gate.',
    ],
    [0, 2, 3],
    'With two select lines, a 4:1 MUX maps the third variable (or its complement, 0, or 1) to data inputs, covering any 3-variable function. NOR is universal, and two half adders plus an OR gate form a full adder. XNOR is affine and not universal alone. Hence the correct options are A, C and D.',
  ),

  // --- Computer Organization and Architecture (2x1m + 3x2m) ---
  nat(
    'Computer Organization and Architecture',
    'Pipelining',
    1,
    'A 5-stage instruction pipeline has stage delays of 18, 22, 16, 25, and 19 ns, with a pipeline register overhead of 5 ns per stage. What is the clock period (in ns) of this pipeline?',
    [30, 30],
    'The clock period is determined by the slowest stage plus register overhead: $\\max(18, 22, 16, 25, 19) + 5 = 25 + 5 = 30$ ns.',
  ),
  mcq(
    'Computer Organization and Architecture',
    'Machine Instructions and Addressing Modes',
    1,
    'Which addressing mode is MOST suitable for implementing position-independent code (relocatable branch targets)?',
    ['Direct addressing', 'PC-relative addressing', 'Register indirect addressing', 'Immediate addressing'],
    1,
    'PC-relative addressing computes the target as $PC + \\text{offset}$, so the branch offset remains valid regardless of where the program is loaded in memory. Hence the correct option is B.',
  ),
  nat(
    'Computer Organization and Architecture',
    'Memory Hierarchy and Cache',
    2,
    'A byte-addressable system uses 36-bit physical addresses and a 64 KB, 4-way set-associative cache with 64-byte blocks. How many bits are used for the tag field?',
    [22, 22],
    'Block offset: $\\log_2(64) = 6$ bits. Number of lines: $64\\text{ KB} / 64\\text{ B} = 1024$. Number of sets: $1024 / 4 = 256$, so index is $\\log_2(256) = 8$ bits. Tag bits: $36 - 8 - 6 = 22$ bits.',
  ),
  nat(
    'Computer Organization and Architecture',
    'I/O Interface',
    2,
    'An I/O device generates data at 4000 KB/s and transfers it via DMA in 4 KB blocks over a bus where each cycle-stealing transfer takes 50 cycles of a 100 MHz CPU. What percentage of CPU cycles is lost to DMA overhead if the CPU spends 400 cycles per block setting up and servicing the DMA interrupt?',
    [0.45, 0.45],
    'Blocks per second: $4000 / 4 = 1000$ blocks/s. Each block uses $50 + 400 = 450$ cycles, so total overhead is $450 \\times 1000 = 4.5 \\times 10^5$ cycles/s. Out of $10^8$ cycles/s, that is $0.45\\%$.',
  ),
  mcq(
    'Computer Organization and Architecture',
    'ALU and Data Path',
    2,
    'In a single-cycle datapath vs a 5-stage pipelined datapath, which hazard arises specifically because an instruction writes to a register that a subsequent instruction reads before write-back completes?',
    ['Structural hazard', 'RAW data hazard', 'WAR data hazard', 'Control hazard'],
    1,
    'Reading a register in ID before an earlier instruction writes it in WB is a Read-After-Write (RAW) true data hazard. Hence the correct option is B.',
  ),

  // --- Programming and Data Structures (3x1m + 3x2m) ---
  nat(
    'Programming and Data Structures',
    'Arrays, Stacks and Queues',
    1,
    'A circular queue is implemented in an array of size 8 with indices 0 to 7, where `front == rear` indicates empty and one slot is kept unused to distinguish full from empty. What is the maximum number of elements it can hold?',
    [7, 7],
    'With one slot sacrificed to differentiate full from empty, an array of capacity $N = 8$ holds at most $N - 1 = 7$ elements.',
  ),
  mcq(
    'Programming and Data Structures',
    'Binary Heaps',
    1,
    'What is the worst-case time complexity to build a binary max-heap from an unsorted array of $n$ elements using the bottom-up heapify method?',
    ['$O(\\log n)$', '$O(n)$', '$O(n \\log n)$', '$O(n^2)$'],
    1,
    'Floyd\'s bottom-up build-heap runs in $\\sum_{h=0}^{\\lfloor\\log n\\rfloor} \\lceil n / 2^{h+1} \\rceil O(h) = O(n)$ time. Hence the correct option is B.',
  ),
  mcq(
    'Programming and Data Structures',
    'Trees and Binary Search Trees',
    1,
    'The preorder traversal of a binary search tree is `30, 20, 14, 24, 42, 36, 50`. Which of the following is its postorder traversal?',
    [
      '14, 24, 20, 36, 50, 42, 30',
      '14, 20, 24, 36, 42, 50, 30',
      '24, 14, 20, 50, 36, 42, 30',
      '14, 24, 36, 50, 20, 42, 30',
    ],
    0,
    'Left subtree of 30 has root 20 (left 14, right 24) giving postorder `14, 24, 20`. Right subtree has root 42 (left 36, right 50) giving postorder `36, 50, 42`. Finally root 30. Hence the correct option is A.',
  ),
  nat(
    'Programming and Data Structures',
    'Recursion',
    2,
    'What integer value is printed by the following C program that computes a recursive alternating sum?',
    [13, 13],
    'Trace: `g(0)=1`, `g(1)=2`, `g(2)=g(1)+g(0)=3`, `g(3)=g(2)+g(1)=5`, `g(4)=g(3)+g(2)=8`, `g(5)=g(4)+g(3)=13`. Thus it prints `13`.',
    {
      code: {
        language: 'c',
        source: `#include <stdio.h>
int g(int n) {
    if (n <= 1) return n + 1;
    return g(n - 1) + g(n - 2);
}
int main(void) {
    printf("%d", g(5));
    return 0;
}`,
      },
    },
  ),
  nat(
    'Programming and Data Structures',
    'Programming in C',
    2,
    'Consider the C program using pointer arithmetic over a 2D array below. What exact integer does it print?',
    [50, 50],
    '`p` points to row 0 (`{10,20,30}`). `*(p + 1)` is row 1 (`{40,50,60}`), and `*(p + 1) + 1` points to `a[1][1]`, which is `50`.',
    {
      code: {
        language: 'c',
        source: `#include <stdio.h>
int main(void) {
    int a[2][3] = {{10, 20, 30}, {40, 50, 60}};
    int (*p)[3] = a;
    printf("%d", *(*(p + 1) + 1));
    return 0;
}`,
      },
    },
  ),
  msq(
    'Programming and Data Structures',
    'Linked Lists',
    2,
    'Which of the following operations take $O(1)$ worst-case time on a singly linked list with ONLY a `head` pointer (no `tail` pointer)?',
    [
      'Insert a new node at the beginning.',
      'Delete the first node (head).',
      'Delete the last node of the list.',
      'Insert a new node immediately after a given node pointer `p`.',
    ],
    [0, 1, 3],
    'Inserting at head, deleting head, and inserting after a known pointer `p` only adjust a constant number of pointers ($O(1)$). Deleting the last node requires finding its predecessor by traversing from `head`, which takes $O(n)$. Hence the correct options are A, B and D.',
  ),

  // --- Algorithms (2x1m + 3x2m) ---
  mcq(
    'Algorithms',
    'Asymptotic Analysis',
    1,
    'What is the tight asymptotic solution to the recurrence $T(n) = 4T(n/2) + n^2 \\log n$?',
    ['$\\Theta(n^2)$', '$\\Theta(n^2 \\log n)$', '$\\Theta(n^2 \\log^2 n)$', '$\\Theta(n^3)$'],
    2,
    'Here $n^{\\log_2 4} = n^2$ and $f(n) = n^2 \\log^1 n$. By the extended Master Theorem (Case 2 with $k=1$), $T(n) = \\Theta(n^2 \\log^2 n)$. Hence the correct option is C.',
  ),
  mcq(
    'Algorithms',
    'Hashing',
    1,
    'In open addressing with linear probing, which of the following statements is TRUE regarding a high load factor $\\alpha \\to 1$?',
    [
      'Unsuccessful search time stays $O(1)$ regardless of $\\alpha$.',
      'Primary clustering causes expected search time to degrade sharply.',
      'Deletion can simply set the slot to EMPTY without breaking searches.',
      'Secondary clustering is eliminated by using a constant probe step of 2.',
    ],
    1,
    'Linear probing suffers from primary clustering: long contiguous runs of occupied slots grow faster and sharply increase search costs as $\\alpha$ approaches 1. Deletion requires tombstones. Hence the correct option is B.',
  ),
  nat(
    'Algorithms',
    'Dynamic Programming',
    2,
    'What is the length of the Longest Common Subsequence (LCS) of the strings `ABCBDAB` and `BDCABA`?',
    [4, 4],
    'The longest common subsequences include `BCBA`, `BDAB`, and `BCAB`, each of length 4. No common subsequence of length 5 exists.',
  ),
  nat(
    'Algorithms',
    'Graph Algorithms',
    2,
    'Consider a connected undirected graph with 6 vertices and distinct edge weights where all edges have weight $w \\in \\{1, 2, 3, \\dots, 10\\}$. If the graph has 9 edges and the 4 smallest edges are 1, 2, 3, 4 and form no cycle, while edges 5 and 6 each close a cycle with smaller edges, and the remaining edges are 7, 8, 9, what is the minimum possible weight of a spanning tree?',
    [17, 17],
    'A spanning tree on 6 vertices needs 5 edges. By Kruskal\'s algorithm we pick 1, 2, 3, 4 (4 edges, sum = 10). Edges 5 and 6 create cycles, so we skip them and pick edge 7 (completing 5 edges). Total weight = $10 + 7 = 17$.',
  ),
  mcq(
    'Algorithms',
    'Searching and Sorting',
    2,
    'When quicksort runs on an array of $n$ elements using the first element as pivot, which input arrangement causes $O(n^2)$ comparisons?',
    ['Random permutation', 'Already sorted array', 'Balanced median-first permutation', 'All distinct elements shuffled'],
    1,
    'Choosing the first element on an already sorted array produces partitions of size $0$ and $n-1$ at every step, yielding $\\Theta(n^2)$ time. Hence the correct option is B.',
  ),

  // --- Theory of Computation (2x1m + 3x2m) ---
  nat(
    'Theory of Computation',
    'Regular Languages and Finite Automata',
    1,
    'What is the minimum number of states in a DFA over $\\Sigma = \\{0, 1\\}$ that accepts all binary strings divisible by 5 (interpreting $\\epsilon$ as 0)?',
    [5, 5],
    'The remainders modulo 5 form 5 equivalence classes ($0, 1, 2, 3, 4$), each pairwise distinguishable under right-concatenation of bits. Thus the minimal DFA has 5 states.',
  ),
  mcq(
    'Theory of Computation',
    'Turing Machines and Undecidability',
    1,
    'Which of the following decision problems is DECIDABLE?',
    [
      'Whether two context-free grammars generate the same language.',
      'Whether a given DFA accepts a finite language.',
      'Whether a given Turing machine halts on empty input.',
      'Whether a given context-free grammar is ambiguous.',
    ],
    1,
    'Finiteness of a regular language $L(M)$ is decidable (check whether any reachable state that can reach an accept state lies on a directed cycle). The other three are undecidable. Hence the correct option is B.',
  ),
  msq(
    'Theory of Computation',
    'Context-Free Languages and Pushdown Automata',
    2,
    'Which of the following languages are Context-Free Languages (CFLs)?',
    [
      '$L_1 = \\{a^n b^n c^m \\mid n, m \\ge 0\\}$',
      '$L_2 = \\{a^n b^n c^n \\mid n \\ge 0\\}$',
      '$L_3 = \\{w w^R \\mid w \\in \\{0,1\\}^*\\}$',
      '$L_4 = \\{a^i b^j c^k \\mid i = j \\text{ or } j = k\\}$',
    ],
    [0, 2, 3],
    '$L_1$ matches $a^n$ with $b^n$ and accepts any $c^m$. $L_3$ is even-length palindromes (CFL via NPDA). $L_4$ is a union of two CFLs, hence CFL. $L_2$ is famously not context-free by the pumping lemma. Hence the correct options are A, C and D.',
  ),
  mcq(
    'Theory of Computation',
    'Regular Languages and Finite Automata',
    2,
    'If $L_1$ is a regular language and $L_2$ is a non-regular language, which of the following statements is ALWAYS true?',
    [
      '$L_1 \\cup L_2$ is non-regular.',
      '$L_1 \\cap L_2$ is non-regular.',
      'If $L_1 = \\emptyset$, then $L_1 \\cup L_2$ is non-regular.',
      '$L_2 \\setminus L_1$ is regular.',
    ],
    2,
    'When $L_1 = \\emptyset$, $L_1 \\cup L_2 = L_2$, which is non-regular. In general $L_1 = \\Sigma^*$ makes $L_1 \\cup L_2 = \\Sigma^*$ (regular), and $L_1 = \\emptyset$ makes $L_1 \\cap L_2 = \\emptyset$ (regular). Hence the correct option is C.',
  ),
  mcq(
    'Theory of Computation',
    'Turing Machines and Undecidability',
    2,
    'Which of the following problems is recursively enumerable (semi-decidable) but NOT decidable?',
    [
      'Membership problem for a Turing machine: given $\\langle M, w \\rangle$, does $M$ accept $w$?',
      'Complement of the halting problem: given $\\langle M, w \\rangle$, does $M$ NOT halt on $w$?',
      'Emptiness problem for regular expressions.',
      'Equality problem for two DFAs.',
    ],
    0,
    'A universal Turing machine simulates $M$ on $w$ and accepts if $M$ accepts, so $A_{TM}$ is recursively enumerable but undecidable. The complement of halting is not even RE. Hence the correct option is A.',
  ),

  // --- Compiler Design (2x1m + 2x2m) ---
  mcq(
    'Compiler Design',
    'Lexical Analysis',
    1,
    'Which data structure or automaton is primarily used by lexical analyzers like `lex`/`flex` to recognize tokens in linear time?',
    ['Deterministic Finite Automaton (DFA)', 'Pushdown Automaton (PDA)', 'LL(1) Parsing Table', 'Control Flow Graph (CFG)'],
    0,
    'Lexical rules are specified as regular expressions, converted to NFAs and then minimized DFAs to scan input in $O(n)$ time. Hence the correct option is A.',
  ),
  mcq(
    'Compiler Design',
    'Code Optimization',
    1,
    'Replacing `x = 2 * 8;` with `x = 16;` at compile time is an example of which optimization?',
    ['Strength reduction', 'Constant folding', 'Loop unrolling', 'Dead-code elimination'],
    1,
    'Evaluating expressions whose operands are known constants at compile time is called constant folding. Hence the correct option is B.',
  ),
  msq(
    'Compiler Design',
    'Parsing',
    2,
    'Which of the following statements about LL(1) and LR(1) parsers are TRUE?',
    [
      'Every LL(1) grammar is unambiguous.',
      'Every left-recursive grammar fails to be LL(1).',
      'Every LR(1) grammar can also be parsed by an LL(1) parser.',
      'Shift-reduce parsers construct a rightmost derivation in reverse.',
    ],
    [0, 1, 3],
    'LL(1) grammars are strictly unambiguous and cannot be left-recursive. Bottom-up shift-reduce (LR) parsers produce a reverse rightmost derivation. LR(1) is strictly more powerful than LL(1), so not every LR(1) grammar is LL(1). Hence the correct options are A, B and D.',
  ),
  nat(
    'Compiler Design',
    'Intermediate Code Generation',
    2,
    'How many basic blocks are formed by the following three-address code sequence (statements numbered 1 to 6)?\n1. `i = 1`\n2. `t1 = a[i]`\n3. `if t1 < 0 goto 6`\n4. `i = i + 1`\n5. `if i < 10 goto 2`\n6. `halt`',
    [4, 4],
    'Leaders are: statement 1 (first instruction), statement 2 (target of goto at 5), statement 4 (immediately follows conditional goto at 3), and statement 6 (target of goto at 3 and immediately follows conditional goto at 5). Thus there are 4 basic blocks: {1}, {2,3}, {4,5}, {6}.',
  ),

  // --- Operating Systems (2x1m + 3x2m) ---
  mcq(
    'Operating Systems',
    'Processes and Threads',
    1,
    'Which of the following resources is NOT shared between two user threads belonging to the same process?',
    ['Open file descriptors', 'Heap memory', 'Thread stack and registers', 'Global static variables'],
    2,
    'Threads within a process share address space (code, data, heap) and open files, but each thread keeps its own private stack, program counter, and registers. Hence the correct option is C.',
  ),
  nat(
    'Operating Systems',
    'Synchronization and Deadlock',
    1,
    'A system has 3 processes, each needing a maximum of 4 instances of a single resource type to finish. What is the minimum number of resource instances required to guarantee the system is deadlock-free?',
    [10, 10],
    'In the worst case, each process holds $4 - 1 = 3$ instances (total 9) and still waits for 1 more. One extra instance guarantees completion: $3(4 - 1) + 1 = 10$.',
  ),
  nat(
    'Operating Systems',
    'CPU Scheduling',
    2,
    'Three processes arrive at time 0 with burst times P1 = 6, P2 = 4, and P3 = 2. Under Round Robin scheduling with a time quantum of 2 (in order P1, P2, P3), what is the turnaround time of P1?',
    [12, 12],
    'Execution timeline: P1(0-2), P2(2-4), P3(4-6, done), P1(6-8), P2(8-10, done), P1(10-12, done). Turnaround time of P1 = $12 - 0 = 12$.',
  ),
  nat(
    'Operating Systems',
    'Virtual Memory',
    2,
    'A demand-paged system has a page-fault service time of 8 ms and a memory access time of 200 ns. What is the effective memory access time (in ns) if the page fault rate is $p = 0.0001$?',
    [999.98, 1000],
    '$\\text{EAT} = (1 - p) \\times 200 + p \\times 8\\times 10^6 = 0.9999 \\times 200 + 800 = 199.98 + 800 = 999.98$ ns.',
  ),
  nat(
    'Operating Systems',
    'Memory Management',
    2,
    'A system uses 32-bit virtual addresses, 4 KB pages, and 4-byte page table entries. What is the size (in MB) of a single-level page table for one process?',
    [4, 4],
    'Number of pages $= 2^{32} / 2^{12} = 2^{20}$ (1M entries). Multiply by 4 bytes per entry: $4\\text{ MB}$.',
  ),

  // --- Databases (2x1m + 3x2m) ---
  mcq(
    'Databases',
    'ER Model',
    1,
    'In an ER diagram, a weak entity set is always connected to its identifying strong entity set via a relationship with which constraint?',
    ['Many-to-many with partial participation', 'Total participation of the weak entity', 'Total participation of the strong entity', 'One-to-one with partial participation'],
    1,
    'Every instance of a weak entity must be uniquely identified through an owner instance, requiring total participation of the weak entity in the identifying relationship. Hence the correct option is B.',
  ),
  mcq(
    'Databases',
    'SQL',
    1,
    'Which SQL clause filters groups AFTER aggregation (`GROUP BY`) has been performed?',
    ['`WHERE`', '`HAVING`', '`ORDER BY`', '`DISTINCT`'],
    1,
    '`WHERE` filters individual rows before grouping; `HAVING` filters groups after `GROUP BY` and aggregate functions are computed. Hence the correct option is B.',
  ),
  nat(
    'Databases',
    'File Organization and Indexing',
    2,
    'A $B^+$-tree uses 4096-byte blocks, 12-byte search keys, and 8-byte block pointers. What is the maximum order (maximum number of block pointers) $p$ of an internal node?',
    [205, 205],
    'An internal node holds $p$ block pointers and $p - 1$ keys: $8p + 12(p - 1) \\le 4096 \\implies 20p \\le 4108 \\implies p \\le 205.4$. So $p = 205$.',
  ),
  msq(
    'Databases',
    'Normalization',
    2,
    'Consider relation $R(A, B, C, D)$ with functional dependencies $A \\to B$, $B \\to C$, and $C \\to A$. Which of the following statements are TRUE?',
    [
      '$AD$ is a candidate key of $R$.',
      '$BD$ is a candidate key of $R$.',
      '$CD$ is a candidate key of $R$.',
      '$R$ is already in BCNF.',
    ],
    [0, 1, 2],
    'Closures: $(AD)^+ = ABCD$, $(BD)^+ = ABCD$, $(CD)^+ = ABCD$, so AD, BD, CD are all candidate keys. However $A \\to B$ has determinant $A$ which is not a superkey, so $R$ is NOT in BCNF. Hence the correct options are A, B and C.',
  ),
  mcq(
    'Databases',
    'Transactions and Concurrency Control',
    2,
    'Which concurrency control protocol guarantees BOTH conflict-serializability AND freedom from cascading rollbacks?',
    ['Basic 2PL', 'Strict 2PL', 'Basic Timestamp Ordering', 'Read Uncommitted isolation'],
    1,
    'Strict 2PL holds all exclusive (write) locks until the transaction commits or aborts, ensuring schedules are conflict-serializable and strict (hence cascadeless). Hence the correct option is B.',
  ),

  // --- Computer Networks (2x1m + 2x2m) ---
  mcq(
    'Computer Networks',
    'Layering and Network Models',
    1,
    'Which OSI layer is primarily responsible for end-to-end reliable byte-stream delivery and congestion control?',
    ['Network Layer', 'Transport Layer', 'Data Link Layer', 'Session Layer'],
    1,
    'TCP operates at the Transport Layer and provides reliable, ordered delivery along with flow and congestion control. Hence the correct option is B.',
  ),
  mcq(
    'Computer Networks',
    'Application Layer Protocols',
    1,
    'By default, which transport protocol and port number does DNS use for standard client-to-resolver queries?',
    ['TCP port 53', 'UDP port 53', 'TCP port 80', 'UDP port 67'],
    1,
    'Standard DNS queries use UDP port 53 for low-latency request/response exchange (TCP 53 is used for zone transfers and oversized responses). Hence the correct option is B.',
  ),
  nat(
    'Computer Networks',
    'Routing and IP',
    2,
    'An organization is allocated the CIDR block `192.168.16.0/22`. How many usable host IP addresses are available across this block if it is kept as a single subnet (excluding network and broadcast addresses)?',
    [1022, 1022],
    'A `/22` prefix leaves $32 - 22 = 10$ host bits, giving $2^{10} = 1024$ total addresses. Excluding the network and broadcast addresses leaves $1024 - 2 = 1022$ usable host addresses.',
  ),
  nat(
    'Computer Networks',
    'Data Link and MAC',
    2,
    'A 100 Mbps Stop-and-Wait link has a round-trip propagation delay of 2 ms and uses 1000-byte frames. Neglecting processing and ACK transmission delays, what is the link efficiency in percentage (rounded to 1 decimal place)?',
    [3.8, 3.9],
    'Transmission time $T_t = (1000 \\times 8) / 10^8 = 0.08$ ms. Efficiency $= \\frac{T_t}{T_t + RTT} = \\frac{0.08}{2.08} \\approx 0.03846 = 3.85\\%$.',
  ),
];
