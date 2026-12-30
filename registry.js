// THE REGISTRY
// This one file runs the whole site: the homepage, the site map and the visitor counts all read it.
// This site is public. Never put student names, SACs or answers in here.

const SITE = {
  name: "Maths Interactives",

  // Your GoatCounter code goes between the quotes, e.g. "mymaths" if your counter is mymaths.goatcounter.com
  // Leave it empty to switch counting off.
  counter: "lessismoore111",

  // Buttons at the top of every list page, such as { name: "Finance glossary", url: "https://example.com/" },
  // Don't link to anything with the school's name in its address.
  links: [],

  // The subject tabs in the top bar. The first one is the homepage.
  subjects: [
    { name: "Maths", title: "Maths Interactives", intro: "Pick your year level, or search for a topic." },
    { name: "Junior Maths", title: "Junior Maths", intro: "Play the games, win medals and earn a certificate for each belt." },
    { name: "Geography", title: "Geography", intro: "Flags, maps and capitals from around the world." },
  ],

  // Year levels that open onto subtopic cards. Each card gathers some of the topics below.
  // "picture" is the folder whose picture goes on the card.
  subtopics: {
    12: [
      { name: "Data", topics: ["Skills", "Univariate Data", "Bivariate Data", "Transformations", "Time Series"], picture: "skew-histogram" },
      { name: "Finance", topics: ["Finance Mathematics"], picture: "interest-calculations" },
      { name: "Matrices", topics: ["Matrices"], picture: "transition-matrices" },
      { name: "Networks", topics: ["Networks"], picture: "networks-explainer" },
    ],
  },

  // The order topics appear in.
  topics: [
    "Skills", "Number", "Fractions", "Algebraic fractions", "Decimals and surds",
    "Univariate Data", "Bivariate Data", "Transformations", "Time Series",
    "Sequences and finance", "Finance Mathematics", "Matrices", "Networks",
    "Maths belts",
    "Countries of the world",
  ],
};

// TO ADD A PAGE: 1. put it in its own folder as index.html   2. copy a block below and change it.
//   folder : the folder name. It is also the end of the link. Don't change it once students have it.
//   subject: which tab it goes under. Leave it out for Maths.
//   years  : one or more year levels, or [] for everyone
//   status : "live"  = students see it on the homepage
//            "draft" = only listed on the site map (anyone with the link can still open it)
//   picture: optional. A picture called thumb.jpg inside the folder. Set to false if there isn't one.
const PAGES = [
  {
    folder: "directed-numbers",
    title: "Directed numbers",
    about: "Hills and holes, number patterns, and when two negatives make a positive.",
    years: [8], topic: "Number", status: "live", picture: true, added: "2026-12-30",
  },
  {
    folder: "integer-dive",
    title: "The Integer Dive",
    about: "Clear five ocean zones of integer questions to reach the treasure.",
    years: [8], topic: "Number", status: "live", picture: true, added: "2026-12-30",
  },
  {
    folder: "fraction-heist",
    title: "The Fraction Heist",
    about: "Crack five fraction locks, collect the digits and open the vault.",
    years: [8], topic: "Fractions", status: "live", picture: true, added: "2026-12-30",
  },
  {
    folder: "skew-histogram",
    title: "Skew the histogram",
    about: "Pull the edge of a histogram and watch the mean and median move.",
    years: [12], topic: "Univariate Data", status: "live", picture: true, added: "2026-12-30",
  },
  {
    folder: "univariate-workbench",
    title: "Univariate Data Workbench",
    about: "Drag data points, build box plots and read back-to-back stem plots.",
    years: [12], topic: "Univariate Data", status: "live", picture: true, added: "2026-12-30",
  },
  {
    folder: "moving-mean-median",
    title: "Moving mean and median",
    about: "Slide the window along a time series and plot the smoothed points.",
    years: [12], topic: "Time Series", status: "live", picture: true, added: "2026-12-30",
  },
  {
    folder: "recurrence-relations",
    title: "Writing a recurrence relation",
    about: "Build a relation from a starting value and a rule, then practise writing them.",
    years: [11], topic: "Sequences and finance", status: "live", picture: true, added: "2026-12-30",
  },
  {
    folder: "arithmetic-sequences",
    title: "Arithmetic sequences",
    about: "Common difference, simple interest, and flat rate and unit cost depreciation.",
    years: [11], topic: "Sequences and finance", status: "live", picture: true, added: "2026-12-30",
  },
  {
    folder: "geometric-sequences",
    title: "Geometric sequences",
    about: "Common ratio, compound interest and reducing balance depreciation.",
    years: [11], topic: "Sequences and finance", status: "live", picture: true, added: "2026-12-30",
  },
  {
    folder: "interest-calculations",
    title: "Interest calculations",
    about: "Ten interest questions, a finance solver and a loan repayment explorer.",
    years: [12], topic: "Finance Mathematics", status: "live", picture: true, added: "2026-12-30",
  },
  {
    folder: "rounding",
    title: "Rounding",
    about: "Round to decimal places or significant figures, with worked examples at three levels.",
    years: [11, 12], topic: "Skills", status: "live", picture: true, added: "2026-12-30",
  },
  {
    folder: "significant-figures",
    title: "Significant figures",
    about: "Count the digits that matter, find the decider digit and round with confidence.",
    years: [11, 12], topic: "Skills", status: "live", picture: true, added: "2026-12-30",
  },
  {
    folder: "fraction-foundations",
    title: "Fraction foundations",
    about: "Recognise, make and simplify equivalent fractions.",
    years: [8], topic: "Fractions", status: "live", picture: true, added: "2026-12-30",
  },
  {
    folder: "fraction-operations",
    title: "Fraction operations",
    about: "Add and subtract fractions by making the pieces the same size.",
    years: [8], topic: "Fractions", status: "live", picture: true, added: "2026-12-30",
  },
  {
    folder: "negative-fractions",
    title: "Negative fractions",
    about: "Warm up with whole numbers, then use the same sign rules on fractions.",
    years: [8], topic: "Fractions", status: "live", picture: true, added: "2026-12-30",
  },
  {
    folder: "algebraic-fractions-simplifying",
    title: "Simplifying algebraic fractions",
    about: "Extension. Cancel common factors when there are letters involved.",
    years: [8], topic: "Algebraic fractions", status: "live", picture: true, added: "2026-12-30",
  },
  {
    folder: "algebraic-fractions-adding-subtracting",
    title: "Adding and subtracting algebraic fractions",
    about: "Extension. Find a common denominator, then combine.",
    years: [8], topic: "Algebraic fractions", status: "live", picture: true, added: "2026-12-30",
  },
  {
    folder: "algebraic-fractions-multiplying",
    title: "Multiplying algebraic fractions",
    about: "Extension. Multiply, then cancel common factors.",
    years: [8], topic: "Algebraic fractions", status: "live", picture: true, added: "2026-12-30",
  },
  {
    folder: "algebraic-fractions-dividing",
    title: "Dividing algebraic fractions",
    about: "Extension. Turn a division into a multiplication, then simplify.",
    years: [8], topic: "Algebraic fractions", status: "live", picture: true, added: "2026-12-30",
  },
  {
    folder: "algebraic-fractions-simplifying-long",
    title: "Simplifying algebraic fractions (30-minute version)",
    about: "Extension. A longer workshop that saves progress and makes a printable record.",
    years: [8], topic: "Algebraic fractions", status: "draft", picture: true, added: "2026-12-30",
  },
  {
    folder: "algebraic-fractions-adding-workshop",
    title: "Adding algebraic fractions (earlier workshop)",
    about: "Extension. An earlier workshop on adding with letters.",
    years: [8], topic: "Algebraic fractions", status: "draft", picture: true, added: "2026-12-30",
  },
  {
    folder: "algebraic-fractions-multiplying-dividing-workshop",
    title: "Multiplying and dividing algebraic fractions (earlier workshop)",
    about: "Extension. Both skills in one workshop.",
    years: [8], topic: "Algebraic fractions", status: "draft", picture: true, added: "2026-12-30",
  },
  {
    folder: "decimal-types",
    title: "When do decimals repeat?",
    about: "Follow the remainders in long division to see which decimals stop.",
    years: [8], topic: "Decimals and surds", status: "live", picture: true, added: "2026-12-30",
  },
  {
    folder: "surds-introduction",
    title: "What comes out of a square root?",
    about: "Split a square into tiles to see where surds come from.",
    years: [8], topic: "Decimals and surds", status: "live", picture: true, added: "2026-12-30",
  },
  {
    folder: "simplifying-surds",
    title: "Simplifying surds",
    about: "Find the largest square factor and write a root in simplest form.",
    years: [8], topic: "Decimals and surds", status: "live", picture: true, added: "2026-12-30",
  },
  {
    folder: "normal-distribution",
    title: "Normal distribution",
    about: "Explore the 68–95–99.7% rule, then work with z-scores.",
    years: [12], topic: "Univariate Data", status: "live", picture: true, added: "2026-12-30",
  },
  {
    folder: "logarithmic-scales",
    title: "Logarithmic scales",
    about: "Convert, locate and count on a base-10 log scale.",
    years: [12], topic: "Univariate Data", status: "live", picture: true, added: "2026-12-30",
  },
  {
    folder: "which-graph",
    title: "Which graph?",
    about: "Classify the variables, then choose the right display.",
    years: [12], topic: "Bivariate Data", status: "live", picture: true, added: "2026-12-30",
  },
  {
    folder: "pearsons-correlation",
    title: "Pearson's correlation",
    about: "Guess r, calculate it, interpret r² and see what an outlier does.",
    years: [12], topic: "Bivariate Data", status: "live", picture: true, added: "2026-12-30",
  },
  {
    folder: "transformation-explorer",
    title: "Transformation explorer",
    about: "Watch curved data straighten out, then compare fits and residuals.",
    years: [12], topic: "Transformations", status: "live", picture: true, added: "2026-12-30",
  },
  {
    folder: "transformation-lab",
    title: "Transformation lab",
    about: "Use the circle of transformations to choose one, then test it.",
    years: [11, 12], topic: "Transformations", status: "live", picture: true, added: "2026-12-30",
  },
  {
    folder: "time-series-features",
    title: "Time series features",
    about: "Build a time series, then spot trend, seasonality and outliers.",
    years: [12], topic: "Time Series", status: "live", picture: true, added: "2026-12-30",
  },
  {
    folder: "seasonal-adjustment",
    title: "Seasonal adjustment",
    about: "Calculate seasonal indices and reveal the trend underneath.",
    years: [12], topic: "Time Series", status: "live", picture: true, added: "2026-12-30",
  },
  {
    folder: "compound-interest",
    title: "Compound interest",
    about: "Go from an annual percentage to a final balance, one step at a time.",
    years: [11, 12], topic: "Finance Mathematics", status: "live", picture: true, added: "2026-12-30",
  },
  {
    folder: "finance-solver",
    title: "Finance solver",
    about: "Understand every field and sign, then solve on your CAS.",
    years: [12], topic: "Finance Mathematics", status: "live", picture: true, added: "2026-12-30",
  },
  {
    folder: "matrix-arithmetic",
    title: "Matrix arithmetic",
    about: "Add, subtract and scale matrices, one element at a time.",
    years: [11, 12], topic: "Matrices", status: "live", picture: true, added: "2026-12-30",
  },
  {
    folder: "matrix-multiplication",
    title: "Matrix multiplication",
    about: "Pick a row and a column and follow the multiplication.",
    years: [11, 12], topic: "Matrices", status: "live", picture: true, added: "2026-12-30",
  },
  {
    folder: "communication-matrices",
    title: "Communication matrices",
    about: "Trace one-step and two-step links on a network and in its matrix.",
    years: [11, 12], topic: "Matrices", status: "live", picture: true, added: "2026-12-30",
  },
  {
    folder: "transition-matrices",
    title: "Transition matrices",
    about: "Watch customers move each month and find the steady state.",
    years: [11, 12], topic: "Matrices", status: "live", picture: true, added: "2026-12-30",
  },
  {
    folder: "networks-explainer",
    title: "Networks explainer",
    about: "Every networks word shown on a graph, then walks and paths, Eulerian, Hamiltonian, shortest path, trees and flow.",
    years: [12], topic: "Networks", status: "live", picture: true, added: "2026-12-30",
  },
  {
    folder: "critical-path",
    title: "Critical path",
    about: "Scan forwards and backwards for EST, LST and float, and find the critical path.",
    years: [12], topic: "Networks", status: "live", picture: true, added: "2026-12-30",
  },
  {
    folder: "crashing",
    title: "Crashing",
    about: "Find every path, pay to shorten activities, and finish on time for less.",
    years: [12], topic: "Networks", status: "live", picture: true, added: "2026-12-30",
  },
  {
    folder: "hungarian-algorithm",
    title: "Hungarian algorithm",
    about: "Reduce the matrix, cover the zeros and match each worker to a job.",
    years: [12], topic: "Networks", status: "live", picture: true, added: "2026-12-30",
  },
  {
    folder: "leslie-matrices",
    title: "Leslie matrices",
    about: "Change birth and survival rates and watch a population grow or shrink.",
    years: [12], topic: "Matrices", status: "live", picture: true, added: "2026-12-30",
  },
  {
    folder: "dominance-matrices",
    title: "Dominance matrices",
    about: "Turn a round robin into a matrix, count two-step wins and rank the players.",
    years: [12], topic: "Matrices", status: "live", picture: true, added: "2026-12-30",
  },
  {
    folder: "yellow-belt",
    title: "Yellow Belt",
    about: "Seeing dots, counting to 20, tens mates and doubles.",
    subject: "Junior Maths", years: [], topic: "Maths belts", status: "live", picture: true, added: "2026-12-30",
  },
  {
    folder: "green-belt",
    title: "Green Belt",
    about: "Halving, skip counting, place value and ordering numbers.",
    subject: "Junior Maths", years: [], topic: "Maths belts", status: "live", picture: true, added: "2026-12-30",
  },
  {
    folder: "black-belt",
    title: "Black Belt",
    about: "Times tables, fractions, decimals and tricky problems.",
    subject: "Junior Maths", years: [], topic: "Maths belts", status: "live", picture: true, added: "2026-12-30",
  },
  {
    folder: "flag-map-quiz",
    title: "Flag, map and capital quiz",
    about: "Learn the world's countries by flag, shape, capital, neighbours and blank map.",
    subject: "Geography", years: [], topic: "Countries of the world", status: "live", picture: true, added: "2026-12-30",
  },
];
