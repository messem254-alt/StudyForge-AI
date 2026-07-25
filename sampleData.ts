export interface SampleTopic {
  id: string;
  category: string;
  title: string;
  topicName: string;
  snippet: string;
  fullText: string;
}

export const SAMPLE_STUDY_MATERIALS: SampleTopic[] = [
  {
    id: 'cs-data-structures',
    category: 'Computer Science',
    title: 'Data Structures: Hash Tables & Collisions',
    topicName: 'Hash Table Collision Resolution Strategies',
    snippet: 'Explains hash functions, load factors, chaining with linked lists, and open addressing (linear probing, quadratic probing, double hashing).',
    fullText: `DATA STRUCTURES & ALGORITHMS - LECTURE 7: HASH TABLES & COLLISION RESOLUTION

A Hash Table is a data structure that implements an associative array abstract data type, a structure that can map keys to values. A hash table uses a hash function to compute an index, also called a hash code, into an array of buckets or slots, from which the desired value can be found.

1. HASH FUNCTIONS & PROPERTIES
- Uniform Distribution: Distributes keys uniformly across all slots.
- Deterministic: Equal keys must always yield equal hash values.
- Fast Computation: Hash computation should be O(1).
- Load Factor (alpha) = n / m, where n is total elements inserted and m is array capacity.

2. COLLISION RESOLUTION
A collision occurs when two distinct keys hash to the same index (h(k1) == h(k2)).

A. Chaining (Separate Chaining)
- Each bucket stores a linked list (or balanced BST) of key-value pairs that hash to the same slot.
- Search Time: O(1 + alpha) average, O(n) worst case if all keys hash to 1 bucket.
- Advantages: Never fills up completely; simple deletion.
- Disadvantages: Cache memory performance is worse due to pointers.

B. Open Addressing
All elements are stored directly within the hash array itself.
- Linear Probing: h(k, i) = (h'(k) + i) mod m. Suffers from Primary Clustering.
- Quadratic Probing: h(k, i) = (h'(k) + c1*i + c2*i^2) mod m. Suffers from Secondary Clustering.
- Double Hashing: h(k, i) = (h1(k) + i * h2(k)) mod m. Best open addressing method; h2(k) must be coprime to m.

3. REHASHING & DYNAMIC RESIZING
When load factor alpha exceeds a threshold (e.g. 0.75 for chaining, 0.5 for open addressing), create a new array of double size (or next prime) and re-insert all keys. Rehashing takes O(n) time overall, but amortized insertion remains O(1).`
  },
  {
    id: 'bio-photosynthesis',
    category: 'Biology & Biochemistry',
    title: 'Biochemistry: Photosynthesis & Calvin Cycle',
    topicName: 'Light-Dependent Reactions and RuBisCO Carbon Fixation',
    snippet: 'Details Photosystem II and I, electron transport chains, proton gradient ATP generation, and Calvin cycle stages.',
    fullText: `CELLULAR BIOLOGY - PHOTOSYNTHESIS & CARBON FIXATION

Photosynthesis converts solar energy into chemical energy stored in glucose molecules. Equation: 6CO2 + 6H2O + Light Energy -> C6H12O6 + 6O2.

1. LIGHT-DEPENDENT REACTIONS (Thylakoid Membrane)
- Photosystem II (P680): Absorbs light photon, excites electrons. Photolysis of water (2H2O -> O2 + 4H+ + 4e-) replaces lost electrons and releases oxygen gas.
- Electron Transport Chain (ETC): Electrons travel through Plastoquinone, Cytochrome b6f complex, and Plastocyanin. Protons (H+) are pumped into thylakoid lumen creating a electrochemical gradient.
- Photosystem I (P700): Re-energizes electrons with light. Electrons reduce NADP+ to NADPH via Ferredoxin and NADP+ reductase.
- ATP Synthase: Protons flow down concentration gradient from lumen into stroma, driving photophosphorylation to synthesize ATP from ADP + Pi.

2. LIGHT-INDEPENDENT REACTIONS / CALVIN CYCLE (Stroma)
Stage 1: Carbon Fixation
CO2 combines with 5-carbon Ribulose-1,5-bisphosphate (RuBP) catalyzed by the enzyme RuBisCO (Ribulose-1,5-bisphosphate carboxylase-oxygenase). Yields an unstable 6C intermediate that splits into two 3-phosphoglycerate (3-PGA) molecules.

Stage 2: Reduction
ATP and NADPH convert 3-PGA into Glyceraldehyde-3-phosphate (G3P). For every 6 G3P produced, 1 G3P exits to form glucose/sucrose.

Stage 3: Regeneration of RuBP
5 remaining G3P molecules are rearranged using 3 ATP to regenerate 3 RuBP molecules, completing the cycle.`
  },
  {
    id: 'econ-macro',
    category: 'Economics',
    title: 'Macroeconomics: Fiscal & Monetary Policy',
    topicName: 'Central Bank Interest Rates & Inflation Control',
    snippet: 'Covers Keynesian fiscal policy, open market operations, reserve requirements, reserve ratios, and the IS-LM framework.',
    fullText: `MACROECONOMICS 101 - FISCAL & MONETARY POLICY INTERACTION

1. MONETARY POLICY (Central Bank / Federal Reserve)
Monetary policy controls money supply and interest rates to achieve target inflation (typically 2%) and maximum sustainable employment.

Key Tools:
- Policy Interest Rate (Federal Funds Rate): Lowering interest rates stimulates borrowing and investment (Expansionary); raising interest rates cools over-heating demand and inflation (Contractionary).
- Open Market Operations (OMO): Buying government bonds injects liquidity into commercial bank reserves (increases money supply); selling bonds absorbs cash.
- Reserve Requirement Ratio (RRR): Percentage of deposits banks must hold in reserve and cannot lend out.
- Quantitative Easing (QE): Unconventional monetary policy where central bank purchases long-term assets to lower long-term yields when policy rate is at zero lower bound.

2. FISCAL POLICY (Government Spending & Taxation)
Fiscal policy uses taxation (T) and government spending (G) to influence aggregate demand (AD = C + I + G + NX).

- Expansionary Fiscal Policy: Increase G or decrease T to boost aggregate demand during economic recessions. Results in higher budget deficit.
- Crowding-Out Effect: Increased government borrowing raises real interest rates, which may reduce private sector investment.
- Fiscal Multiplier: Multiplier = 1 / (1 - MPC), where MPC is Marginal Propensity to Consume.`
  }
];
