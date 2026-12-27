/**
 * FULL-LENGTH GATE CSE 2027 MOCK TEST 6 (65 Questions, 100 Marks, 180 Minutes).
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

export const MOCK_6_TEST_META = {
  title: 'GATE CSE 2027 Full-Length Mock 6',
  description:
    'Full-length GATE CSE 2027 official-pattern mock paper: 65 questions, 100 marks, 180 minutes (15 marks General Aptitude + 85 marks Core CS across MCQ, MSQ, and NAT).',
  kind: 'mock',
  mode: 'competitive',
  durationMinutes: 180,
};

export const MOCK_6_QUESTIONS = [
  // =========================================================================
  // SECTION 1: GENERAL APTITUDE (10 Questions = 15 Marks: 5 x 1m + 5 x 2m)
  // =========================================================================

  // --- GA 1-mark (5 questions) ---
  mcq(
    'General Aptitude',
    'Verbal Ability',
    1,
    'Choose the word that is OPPOSITE in meaning to "lucid".',
    ['Clear', 'Obscure', 'Articulate', 'Coherent'],
    1,
    '"Lucid" means expressed clearly and easy to understand; its antonym is "obscure" (unclear or difficult to understand). Hence the correct option is B.',
  ),
  mcq(
    'General Aptitude',
    'Verbal Ability',
    1,
    'Identify the grammatically correct sentence among the following.',
    [
      'Each of the candidates have submitted their form.',
      'Each of the candidates has submitted his or her form.',
      'Neither of the two reports are complete.',
      'The committee were divided in its final verdict.',
    ],
    1,
    '"Each" is singular and takes the singular verb "has". Hence the correct option is B.',
  ),
  mcq(
    'General Aptitude',
    'Numerical Ability',
    1,
    'If the ratio of boys to girls in a coaching batch is 5 : 3 and there are 24 girls, how many total students are in the batch?',
    ['40', '56', '64', '72'],
    2,
    '3 parts correspond to 24 girls, so 1 part = 8 students. Total parts = $5 + 3 = 8$, giving $8 \\times 8 = 64$ students. Hence the correct option is C.',
  ),
  mcq(
    'General Aptitude',
    'Analytical Reasoning',
    1,
    'Find the missing term in the sequence: `3, 8, 18, 38, 78, ?`.',
    ['118', '148', '158', '168'],
    2,
    'Each term is formed by doubling the previous term and adding 2: $3\\cdot 2+2=8$, $8\\cdot 2+2=18$, $18\\cdot 2+2=38$, $38\\cdot 2+2=78$, $78\\cdot 2+2=158$. Hence the correct option is C.',
  ),
  mcq(
    'General Aptitude',
    'Spatial Reasoning',
    1,
    'A person walks 6 km North, turns right and walks 8 km East, and then stops. What is the shortest straight-line distance (in km) from the starting point?',
    ['10', '12', '14', '9'],
    0,
    'By the Pythagorean theorem, $\\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = \\sqrt{100} = 10$ km. Hence the correct option is A.',
  ),

  // --- GA 2-mark (5 questions) ---
  nat(
    'General Aptitude',
    'Numerical Ability',
    2,
    'A train 180 m long crosses a platform 220 m long in 20 seconds while travelling at a uniform speed. What is the speed of the train in km/h?',
    [72, 72],
    'Total distance covered $= 180 + 220 = 400$ m. Speed $= 400 / 20 = 20$ m/s. Convert to km/h: $20 \\times 18/5 = 72$ km/h.',
  ),
  mcq(
    'General Aptitude',
    'Data Interpretation',
    2,
    'In a survey of 200 students, 120 study Algorithms, 110 study Databases, and 50 study both subjects. How many students study NEITHER Algorithms nor Databases?',
    ['10', '20', '30', '40'],
    1,
    'By inclusion-exclusion, $|A \\cup D| = 120 + 110 - 50 = 180$. Students studying neither $= 200 - 180 = 20$. Hence the correct option is B.',
  ),
  mcq(
    'General Aptitude',
    'Analytical Reasoning',
    2,
    'Five developers P, Q, R, S, and T sit in a single row facing north. R sits at the exact middle. P sits immediately to the left of Q, and T sits at the extreme right end. Who sits immediately to the left of T?',
    ['P', 'Q', 'R', 'S'],
    3,
    'Positions 1 to 5: R is at 3 and T is at 5. Since P sits immediately to the left of Q, the adjacent pair (P, Q) must occupy positions (1, 2). That leaves position 4 (immediately left of T) for S. Hence the correct option is D.',
  ),
  nat(
    'General Aptitude',
    'Numerical Ability',
    2,
    'At what angle (in degrees, taking the smaller angle) are the hour hand and minute hand of an analog clock inclined at 3:30?',
    [75, 75],
    'Minute hand is at $30 \\times 6 = 180^\\circ$. Hour hand is at $3 \\times 30 + 30 \\times 0.5 = 105^\\circ$. Difference $= |180 - 105| = 75^\\circ$.',
  ),
  mcq(
    'General Aptitude',
    'Spatial Reasoning',
    2,
    'If the day on 1st January of a non-leap year is Wednesday, what day of the week is 1st March of the SAME year?',
    ['Friday', 'Saturday', 'Sunday', 'Monday'],
    1,
    'Remaining days in January = 30, February = 28 (non-leap), plus 1 day in March: total shift $= 31 + 28 = 59$ days. $59 \\bmod 7 = 3$. Wednesday + 3 days = Saturday. Hence the correct option is B.',
  ),

  // =========================================================================
  // SECTION 2: COMPUTER SCIENCE & IT (55 Questions = 85 Marks: 25x1m + 30x2m)
  // =========================================================================

  // --- Engineering Mathematics (3x1m + 3x2m) ---
  nat(
    'Engineering Mathematics',
    'Linear Algebra',
    1,
    'Let $A = \\begin{bmatrix} 3 & 1 \\\\ 2 & 4 \\end{bmatrix}$. What is the determinant of $2A$?',
    [40, 40],
    '$\\det(A) = 3(4) - 1(2) = 10$. For a $2 \\times 2$ matrix, $\\det(2A) = 2^2 \\det(A) = 4 \\times 10 = 40$.',
  ),
  mcq(
    'Engineering Mathematics',
    'Calculus',
    1,
    'What is the value of the definite integral $\\int_0^{\\pi} \\sin^2(x)\\,dx$?',
    ['$\\pi/4$', '$\\pi/2$', '$\\pi$', '$2\\pi$'],
    1,
    'Using $\\sin^2 x = \\frac{1 - \\cos 2x}{2}$, the integral is $\\left[\\frac{x}{2} - \\frac{\\sin 2x}{4}\\right]_0^{\\pi} = \\frac{\\pi}{2}$. Hence the correct option is B.',
  ),
  mcq(
    'Engineering Mathematics',
    'Probability and Statistics',
    1,
    'Two independent events $E$ and $F$ have probabilities $P(E) = 0.4$ and $P(F) = 0.5$. What is $P(E \\cup F)$?',
    ['$0.6$', '$0.7$', '$0.8$', '$0.9$'],
    1,
    'Since $E$ and $F$ are independent, $P(E \\cap F) = 0.4 \\times 0.5 = 0.2$. Thus $P(E \\cup F) = 0.4 + 0.5 - 0.2 = 0.7$. Hence the correct option is B.',
  ),
  nat(
    'Engineering Mathematics',
    'Linear Algebra',
    2,
    'For what real value of $k$ is the system $x + 2y = 5$ and $3x + ky = 15$ infinitely many solutions?',
    [6, 6],
    'For infinitely many solutions, the equations must be proportional: $\\frac{3}{1} = \\frac{k}{2} = \\frac{15}{5} = 3$, giving $k = 6$.',
  ),
  nat(
    'Engineering Mathematics',
    'Probability and Statistics',
    2,
    'A box contains 3 red and 5 blue balls. Two balls are drawn at random WITHOUT replacement. What is the probability (rounded to 3 decimal places) that both balls are red?',
    [0.107, 0.108],
    'Probability $= \\frac{3}{8} \\times \\frac{2}{7} = \\frac{6}{56} = \\frac{3}{28} \\approx 0.1071$.',
  ),
  mcq(
    'Engineering Mathematics',
    'Calculus',
    2,
    'Which of the following is the value of $\\lim_{x \\to \\infty} \\left(1 + \\frac{3}{x}\\right)^{2x}$?',
    ['$e^3$', '$e^5$', '$e^6$', '$e^9$'],
    2,
    'Rewrite as $\\left[\\left(1 + \\frac{3}{x}\\right)^{x/3}\\right]^6 \\to e^6$ as $x \\to \\infty$. Hence the correct option is C.',
  ),

  // --- Discrete Mathematics (3x1m + 3x2m) ---
  mcq(
    'Discrete Mathematics',
    'Propositional and First-Order Logic',
    1,
    'Which of the following is the contrapositive of the implication "If a graph is a tree, then it is bipartite"?',
    [
      'If a graph is bipartite, then it is a tree.',
      'If a graph is not bipartite, then it is not a tree.',
      'If a graph is not a tree, then it is not bipartite.',
      'If a graph is a tree, then it is not bipartite.',
    ],
    1,
    'The contrapositive of $P \\to Q$ is $\\neg Q \\to \\neg P$: "If a graph is not bipartite, then it is not a tree." Hence the correct option is B.',
  ),
  nat(
    'Discrete Mathematics',
    'Graph Theory',
    1,
    'How many edges does a complete bipartite graph $K_{4, 7}$ contain?',
    [28, 28],
    'Every vertex in the partition of size 4 connects to every vertex in the partition of size 7, giving $4 \\times 7 = 28$ edges.',
  ),
  nat(
    'Discrete Mathematics',
    'Combinatorics',
    1,
    'How many distinct permutations can be formed using all letters of the word `LEVEL`?',
    [30, 30],
    'The word has 5 letters with `L` repeated twice and `E` repeated twice: $\\frac{5!}{2!\\,2!} = \\frac{120}{4} = 30$.',
  ),
  nat(
    'Discrete Mathematics',
    'Sets, Relations and Functions',
    2,
    'How many onto (surjective) functions exist from a set of size 4 to a set of size 2?',
    [14, 14],
    'Total functions from size 4 to size 2 is $2^4 = 16$. Excluding the 2 constant functions leaves $16 - 2 = 14$ surjective functions.',
  ),
  nat(
    'Discrete Mathematics',
    'Graph Theory',
    2,
    'A connected planar simple graph has 8 vertices and 13 edges. How many faces (including the unbounded outer face) does its planar embedding have?',
    [7, 7],
    'By Euler\'s formula $V - E + F = 2$, we have $8 - 13 + F = 2 \\implies F = 7$.',
  ),
  msq(
    'Discrete Mathematics',
    'Groups and Lattices',
    2,
    'Which of the following statements about finite groups and posets are TRUE?',
    [
      'Every group of prime order is cyclic.',
      'By Lagrange\'s theorem, the order of any subgroup divides the order of the finite group.',
      'Every group of order 4 is isomorphic to $\\mathbb{Z}_4$.',
      'Every finite total order forms a distributive lattice.',
    ],
    [0, 1, 3],
    'Groups of prime order are cyclic, Lagrange\'s theorem holds for all finite groups, and every finite chain is a distributive lattice. Order 4 has two non-isomorphic groups: $\\mathbb{Z}_4$ and the Klein four-group $V_4$. Hence the correct options are A, B and D.',
  ),

  // --- Digital Logic (2x1m + 2x2m) ---
  nat(
    'Digital Logic',
    'Number Representation',
    1,
    'How many distinct unsigned integers can be represented using 10 bits?',
    [1024, 1024],
    'With $n = 10$ bits, there are $2^{10} = 1024$ distinct bit patterns (representing $0$ through $1023$).',
  ),
  mcq(
    'Digital Logic',
    'Boolean Algebra and Minimization',
    1,
    'What is the dual of the Boolean expression $A + B \\cdot C$?',
    ['$A \\cdot (B + C)$', '$\\overline{A} + \\overline{B} \\cdot \\overline{C}$', '$A \\oplus B \\oplus C$', '$A + (B \\cdot C) + 1$'],
    0,
    'To take the dual, swap `+` and `·` (and `0` and `1`) while preserving precedence: $A \\cdot (B + C)$. Hence the correct option is A.',
  ),
  nat(
    'Digital Logic',
    'Sequential Circuits',
    2,
    'What is the minimum number of flip-flops required to construct a synchronous counter that counts through 13 distinct states (mod-13)?',
    [4, 4],
    'We need $2^k \\ge 13$. Since $2^3 = 8 < 13$ and $2^4 = 16 \\ge 13$, the minimum number of flip-flops is 4.',
  ),
  mcq(
    'Digital Logic',
    'Combinational Circuits',
    2,
    'A 1-to-8 demultiplexer has how many select lines?',
    ['2', '3', '4', '8'],
    1,
    'To route 1 input to $2^n = 8$ outputs, the number of select lines is $n = \\log_2(8) = 3$. Hence the correct option is B.',
  ),

  // --- Computer Organization and Architecture (2x1m + 3x2m) ---
  mcq(
    'Computer Organization and Architecture',
    'Memory Hierarchy and Cache',
    1,
    'Which cache write policy updates main memory ONLY when a modified cache block is evicted?',
    ['Write-through', 'Write-back', 'Write-around', 'Direct-mapped'],
    1,
    'Write-back caches track modifications using a dirty bit and defer main-memory writes until eviction. Hence the correct option is B.',
  ),
  mcq(
    'Computer Organization and Architecture',
    'Machine Instructions and Addressing Modes',
    1,
    'In which addressing mode is the operand embedded directly inside the instruction word itself?',
    ['Immediate addressing', 'Direct addressing', 'Indirect addressing', 'Indexed addressing'],
    0,
    'Immediate addressing encodes the constant operand value directly in the instruction. Hence the correct option is A.',
  ),
  nat(
    'Computer Organization and Architecture',
    'Memory Hierarchy and Cache',
    2,
    'A CPU has a cache hit rate of 95%, a cache access time of 2 ns, and a main memory access time of 40 ns (checked sequentially on a miss). What is the average memory access time (AMAT) in ns?',
    [4, 4],
    '$\\text{AMAT} = \\text{Hit time} + \\text{Miss rate} \\times \\text{Miss penalty} = 2 + 0.05 \\times 40 = 2 + 2 = 4$ ns.',
  ),
  nat(
    'Computer Organization and Architecture',
    'Pipelining',
    2,
    'An ideal 4-stage pipeline runs at 1 ns per cycle, while a non-pipelined processor executes each instruction in 4 ns. Neglecting hazards and stalls, how many clock cycles are required to finish 20 instructions on the pipelined processor?',
    [23, 23],
    'For $k = 4$ stages and $n = 20$ instructions, total cycles $= k + n - 1 = 4 + 20 - 1 = 23$.',
  ),
  mcq(
    'Computer Organization and Architecture',
    'I/O Interface',
    2,
    'Compared to programmed I/O (polling), what is the primary advantage of Direct Memory Access (DMA)?',
    [
      'DMA removes the need for main memory entirely.',
      'DMA transfers blocks directly between I/O device and memory with minimal CPU intervention.',
      'DMA guarantees zero bus contention during transfers.',
      'DMA eliminates interrupt controllers from the motherboard.',
    ],
    1,
    'DMA offloads per-word data movement to a dedicated controller, interrupting the CPU only when a block transfer completes. Hence the correct option is B.',
  ),

  // --- Programming and Data Structures (3x1m + 3x2m) ---
  nat(
    'Programming and Data Structures',
    'Trees and Binary Search Trees',
    1,
    'In a strictly binary tree (every internal node has exactly 2 children), if there are 15 leaf nodes, how many total nodes are in the tree?',
    [29, 29],
    'A full (strictly) binary tree with $L$ leaves has $L - 1$ internal nodes, so total nodes $= 2L - 1 = 2(15) - 1 = 29$.',
  ),
  mcq(
    'Programming and Data Structures',
    'Arrays, Stacks and Queues',
    1,
    'Which data structure is most naturally used to evaluate a postfix (Reverse Polish Notation) expression in a single left-to-right scan?',
    ['Queue', 'Stack', 'Min-heap', 'Circular linked list'],
    1,
    'Operands are pushed onto a stack; when an operator is encountered, the top two operands are popped, evaluated, and the result is pushed back. Hence the correct option is B.',
  ),
  mcq(
    'Programming and Data Structures',
    'Graphs',
    1,
    'What is the space complexity of storing a graph with $V$ vertices and $E$ edges using an adjacency matrix?',
    ['$O(V + E)$', '$O(V^2)$', '$O(E)$', '$O(V \\log V)$'],
    1,
    'An adjacency matrix allocates a $V \\times V$ grid regardless of edge density, requiring $\\Theta(V^2)$ space. Hence the correct option is B.',
  ),
  nat(
    'Programming and Data Structures',
    'Programming in C',
    2,
    'What integer value is printed by the following C program that uses bitwise shifts and static local state?',
    [14, 14],
    'Static `s` starts at `1` and persists across calls, left-shifting by 1 (multiplying by 2) on each call. The three calls return `2`, `4`, and `8`, so `total = 2 + 4 + 8 = 14`.',
    {
      code: {
        language: 'c',
        source: `#include <stdio.h>
int nextVal(void) {
    static int s = 1;
    s = s << 1;
    return s;
}
int main(void) {
    int total = 0;
    for (int i = 0; i < 3; i++) total += nextVal();
    printf("%d", total);
    return 0;
}`,
      },
    },
  ),
  nat(
    'Programming and Data Structures',
    'Binary Heaps',
    2,
    'If a binary max-heap is stored in a 1-indexed array `A[1..12]`, what is the index of the RIGHT child of the node stored at index `4`?',
    [9, 9],
    'In a 1-indexed binary heap, the children of index $i$ are at $2i$ (left) and $2i + 1$ (right). For $i = 4$, the right child is at $2(4) + 1 = 9$.',
  ),
  mcq(
    'Programming and Data Structures',
    'Recursion',
    2,
    'How many total times is `fun(n)` invoked when `fun(4)` is called for `int fun(int n) { if (n <= 1) return 1; return fun(n-1) + fun(n-2); }`?',
    ['5', '7', '9', '11'],
    2,
    'Call count satisfies $C(0)=C(1)=1$, $C(n)=1+C(n-1)+C(n-2)$: $C(2)=3$, $C(3)=5$, $C(4)=1+5+3=9$. Hence the correct option is C.',
  ),

  // --- Algorithms (2x1m + 3x2m) ---
  mcq(
    'Algorithms',
    'Divide and Conquer',
    1,
    'What is the worst-case time complexity of binary search on a sorted array of $n$ elements?',
    ['$O(1)$', '$O(\\log n)$', '$O(n)$', '$O(n \\log n)$'],
    1,
    'Each comparison halves the search interval, giving $T(n) = T(n/2) + O(1) = O(\\log n)$. Hence the correct option is B.',
  ),
  mcq(
    'Algorithms',
    'Greedy Method',
    1,
    'Which of the following algorithms follows the greedy paradigm to find a Minimum Spanning Tree?',
    ['Floyd-Warshall', 'Kruskal\'s algorithm', 'Bellman-Ford', 'Matrix Chain Multiplication'],
    1,
    'Kruskal\'s algorithm greedily picks the globally lightest edge that does not form a cycle. Hence the correct option is B.',
  ),
  nat(
    'Algorithms',
    'Dynamic Programming',
    2,
    'For the 0/1 Knapsack problem with capacity $W = 7$ and items (weight, value): `(2, 3)`, `(3, 4)`, `(4, 5)`, `(5, 6)`, what is the maximum achievable value?',
    [9, 9],
    'Best subset within weight 7: items `(3, 4)` + `(4, 5)` give weight $7$ and value $9$. (Pair `(2,3)+(5,6)` also gives weight 7 and value 9.)',
  ),
  nat(
    'Algorithms',
    'Graph Algorithms',
    2,
    'Using Breadth-First Search (BFS) from a single source vertex on an unweighted connected graph with $V = 10$ vertices and $E = 15$ edges stored as an adjacency list, how many edges are in the resulting BFS tree?',
    [9, 9],
    'Any spanning tree (including a BFS tree) of a connected graph on $V$ vertices contains exactly $V - 1 = 10 - 1 = 9$ edges.',
  ),
  mcq(
    'Algorithms',
    'Searching and Sorting',
    2,
    'Which sorting algorithm guarantees $O(n \\log n)$ worst-case time complexity AND is stable in its standard implementation?',
    ['Heap sort', 'Quick sort', 'Merge sort', 'Selection sort'],
    2,
    'Merge sort always runs in $\\Theta(n \\log n)$ time and preserves the relative order of equal keys during merging. Hence the correct option is C.',
  ),

  // --- Theory of Computation (2x1m + 3x2m) ---
  mcq(
    'Theory of Computation',
    'Regular Languages and Finite Automata',
    1,
    'Which closure property holds for ALL regular languages?',
    [
      'Closed under union, intersection, and complementation',
      'Closed under union only',
      'Closed under intersection but not complementation',
      'Not closed under Kleene star',
    ],
    0,
    'Regular languages are closed under union, intersection, complementation, concatenation, Kleene star, reversal, and set difference. Hence the correct option is A.',
  ),
  mcq(
    'Theory of Computation',
    'Context-Free Languages and Pushdown Automata',
    1,
    'Which automaton model recognizes exactly the class of Context-Free Languages (CFLs)?',
    ['Deterministic Finite Automaton (DFA)', 'Non-deterministic Pushdown Automaton (NPDA)', 'Deterministic Pushdown Automaton (DPDA)', 'Linear Bounded Automaton (LBA)'],
    1,
    'NPDAs recognize precisely the CFLs; DPDAs recognize only the strict subclass of DCFLs. Hence the correct option is B.',
  ),
  nat(
    'Theory of Computation',
    'Regular Languages and Finite Automata',
    2,
    'What is the minimum number of states in a DFA over $\\Sigma = \\{a, b\\}$ that accepts all strings ending with `aba`?',
    [4, 4],
    'States track the longest suffix matched so far: empty, `a`, `ab`, and `aba` (accept). That requires 4 minimal states.',
  ),
  msq(
    'Theory of Computation',
    'Turing Machines and Undecidability',
    2,
    'Which of the following statements are TRUE according to computability theory?',
    [
      'If both $L$ and its complement $\\overline{L}$ are recursively enumerable, then $L$ is decidable.',
      'The set of all valid C programs that halt on input 0 is decidable.',
      'Every decidable language is recursively enumerable.',
      'Rice\'s theorem applies to all non-trivial semantic properties of recursively enumerable languages.',
    ],
    [0, 2, 3],
    'A language is decidable iff both it and its complement are RE. Every decidable language is RE, and Rice\'s theorem classifies non-trivial semantic properties of RE languages as undecidable. Halting on input 0 is undecidable. Hence the correct options are A, C and D.',
  ),
  mcq(
    'Theory of Computation',
    'Context-Free Languages and Pushdown Automata',
    2,
    'The intersection of a Context-Free Language $L_1$ and a Regular Language $R$ is ALWAYS:',
    ['Regular', 'Context-Free', 'Not Context-Free', 'Undecidable'],
    1,
    'By the product construction between an NPDA for $L_1$ and a DFA for $R$, $L_1 \\cap R$ is always context-free. Hence the correct option is B.',
  ),

  // --- Compiler Design (2x1m + 2x2m) ---
  mcq(
    'Compiler Design',
    'Syntax-Directed Translation',
    1,
    'Which type of attribute depends ONLY on the attribute values of the node\'s children (and itself) in a parse tree?',
    ['Inherited attribute', 'Synthesized attribute', 'Global attribute', 'Dynamic attribute'],
    1,
    'Synthesized attributes propagate values bottom-up from children to parent in a parse tree. Hence the correct option is B.',
  ),
  mcq(
    'Compiler Design',
    'Runtime Environments',
    1,
    'Which memory segment holds activation records (stack frames) for active function calls?',
    ['Static data segment', 'Heap segment', 'Call stack segment', 'Text (code) segment'],
    2,
    'Local variables, return addresses, and saved registers for active calls live in activation records on the runtime call stack. Hence the correct option is C.',
  ),
  mcq(
    'Compiler Design',
    'Parsing',
    2,
    'Which parser class has the LARGEST recognition power among the following?',
    ['LL(1)', 'SLR(1)', 'LALR(1)', 'CLR(1) / LR(1)'],
    3,
    'The strict hierarchy of grammar classes is $\\text{SLR}(1) \\subset \\text{LALR}(1) \\subset \\text{CLR}(1)$. Hence the correct option is D.',
  ),
  msq(
    'Compiler Design',
    'Code Optimization',
    2,
    'Which of the following are classic machine-independent compiler optimizations?',
    [
      'Common subexpression elimination',
      'Dead-code elimination',
      'Loop-invariant code motion',
      'Physical register allocation for a specific CPU ISA',
    ],
    [0, 1, 2],
    'CSE, dead-code elimination, and loop-invariant code motion operate on IR independent of target hardware. Register allocation targets a specific CPU register file. Hence the correct options are A, B and C.',
  ),

  // --- Operating Systems (2x1m + 3x2m) ---
  mcq(
    'Operating Systems',
    'CPU Scheduling',
    1,
    'Which CPU scheduling algorithm minimizes average waiting time for a fixed set of processes arriving simultaneously (assuming burst times are known)?',
    ['First-Come First-Served (FCFS)', 'Shortest Job First (SJF)', 'Round Robin', 'Priority Scheduling'],
    1,
    'Non-preemptive SJF is provably optimal in minimizing average waiting time when all processes arrive at time 0. Hence the correct option is B.',
  ),
  mcq(
    'Operating Systems',
    'File Systems and I/O',
    1,
    'In a Unix-like inode file system, what is stored inside an inode?',
    ['The file\'s actual data bytes', 'The file\'s metadata and block pointers (not its filename)', 'The complete directory hierarchy', 'The password hash table'],
    1,
    'An inode stores permissions, owner, timestamps, size, link count, and pointers to data blocks; filenames are mapped to inode numbers in directory entries. Hence the correct option is B.',
  ),
  nat(
    'Operating Systems',
    'Virtual Memory',
    2,
    'Using the LRU page replacement algorithm with 3 frames (initially empty), how many page faults occur for the reference string `1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5`?',
    [10, 10],
    'Trace LRU (3 frames): 1(F), 2(F), 3(F), 4(F: evict 1), 1(F: evict 2), 2(F: evict 3), 5(F: evict 4), 1(H), 2(H), 3(F: evict 5), 4(F: evict 1), 5(F: evict 2). Total = 10 page faults.',
  ),
  nat(
    'Operating Systems',
    'Memory Management',
    2,
    'A paging system has 16 KB pages and 32-bit virtual addresses. How many bits are used for the page offset?',
    [14, 14],
    'Page size $= 16\\text{ KB} = 16 \\times 1024 = 2^{14}$ bytes, so the page offset requires 14 bits.',
  ),
  msq(
    'Operating Systems',
    'Synchronization and Deadlock',
    2,
    'Which four Coffman conditions must hold SIMULTANEOUSLY for a deadlock to occur?',
    [
      'Mutual exclusion',
      'Hold and wait',
      'No preemption',
      'Circular wait',
    ],
    [0, 1, 2, 3],
    'Deadlock occurs only when mutual exclusion, hold and wait, no preemption, and circular wait all hold simultaneously. Hence the correct options are A, B, C and D.',
  ),

  // --- Databases (2x1m + 3x2m) ---
  mcq(
    'Databases',
    'SQL',
    1,
    'Which SQL operator removes duplicate rows automatically when combining results of two compatible `SELECT` queries?',
    ['`UNION ALL`', '`UNION`', '`CROSS JOIN`', '`NATURAL JOIN`'],
    1,
    '`UNION` eliminates duplicate tuples in the combined result set, whereas `UNION ALL` preserves duplicates. Hence the correct option is B.',
  ),
  mcq(
    'Databases',
    'Normalization',
    1,
    'Which normal form eliminates transitive dependencies of non-prime attributes on candidate keys?',
    ['1NF', '2NF', '3NF', 'Unnormalized form'],
    2,
    '3NF forbids non-trivial functional dependencies $X \\to A$ where $X$ is not a superkey and $A$ is not a prime attribute, removing transitive dependencies. Hence the correct option is C.',
  ),
  nat(
    'Databases',
    'Relational Model and Algebra',
    2,
    'Relation $R$ has 5 tuples and relation $S$ has 4 tuples. What is the maximum possible number of tuples in the natural join $R \\bowtie S$?',
    [20, 20],
    'If all tuples share identical values on the common join attribute(s), the natural join behaves like a Cartesian product, yielding at most $5 \\times 4 = 20$ tuples.',
  ),
  mcq(
    'Databases',
    'Transactions and Concurrency Control',
    2,
    'Which property of ACID transactions guarantees that once a transaction commits, its effects persist even after a system crash?',
    ['Atomicity', 'Consistency', 'Isolation', 'Durability'],
    3,
    'Durability ensures committed changes survive subsequent power failures or crashes, typically using write-ahead logging (WAL). Hence the correct option is D.',
  ),
  mcq(
    'Databases',
    'File Organization and Indexing',
    2,
    'What is the key structural difference between a $B^+$-tree and a classic $B$-tree?',
    [
      'A $B^+$-tree stores all data record pointers in internal nodes only.',
      'A $B^+$-tree keeps all data pointers at leaf nodes and links leaves sequentially for fast range scans.',
      'A $B$-tree cannot support equality lookups.',
      'A $B^+$-tree is always deeper than a $B$-tree for the same fanout.',
    ],
    1,
    'In a $B^+$-tree, internal nodes hold only routing keys/pointers, while leaves store all data pointers and are linked into a list for efficient range queries. Hence the correct option is B.',
  ),

  // --- Computer Networks (2x1m + 2x2m) ---
  mcq(
    'Computer Networks',
    'Network Security',
    1,
    'In RSA public-key cryptography, which mathematical problem underlies the security of deriving the private key from the public key?',
    ['Discrete logarithm over binary strings', 'Integer factorization of a large semiprime $n = p \\cdot q$', 'Graph isomorphism', 'Shortest path in negative graphs'],
    1,
    'Recovering $\\phi(n) = (p-1)(q-1)$ from $n$ reduces to factoring the large semiprime $n$. Hence the correct option is B.',
  ),
  mcq(
    'Computer Networks',
    'Transport Layer',
    1,
    'In TCP, which flag initiates the three-way handshake from the client?',
    ['`FIN`', '`RST`', '`SYN`', '`PSH`'],
    2,
    'The client begins the TCP three-way handshake by sending a segment with the `SYN` flag set. Hence the correct option is C.',
  ),
  nat(
    'Computer Networks',
    'Routing and IP',
    2,
    'A subnet mask is `255.255.255.224`. How many usable host IP addresses are available inside a single subnet with this mask?',
    [30, 30],
    '`255.255.255.224` corresponds to `/27`, leaving $32 - 27 = 5$ host bits. Total addresses $= 2^5 = 32$; usable host addresses $= 32 - 2 = 30$.',
  ),
  nat(
    'Computer Networks',
    'Transport Layer',
    2,
    'A TCP sender has a congestion window (`cwnd`) of 4 MSS and enters the Slow Start phase (with `ssthresh = 32` MSS). Assuming every transmitted segment is acknowledged successfully and no timeout occurs, what is `cwnd` (in MSS) after 3 round-trip times (RTTs)?',
    [32, 32],
    'During Slow Start, `cwnd` doubles every RTT: after 1 RTT $\\to 8$, after 2 RTTs $\\to 16$, after 3 RTTs $\\to 32$ MSS (reaching `ssthresh`).',
  ),
];
