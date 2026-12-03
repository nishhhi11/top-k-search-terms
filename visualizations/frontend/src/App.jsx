
import { useEffect, useState } from 'react'
import {
  Search, BarChart3, Code2, Trophy, Zap,
  LayoutDashboard, Play, LoaderCircle,
  Clock, MemoryStick, CheckCircle2, Pause, SkipBack, SkipForward, RotateCcw
} from 'lucide-react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend
} from 'recharts'

const pages = [
  { name: 'Dashboard', icon: LayoutDashboard },
  { name: 'Top-K Playground', icon: Search },
  { name: 'Algorithm Explorer', icon: Code2 },
  { name: 'Performance Lab', icon: BarChart3 },
]

const algorithms = [
  'Brute Force',
  'Hash Map + Full Sorting',
  'Hash Map + Quickselect',
  'Hash Map + Bounded Min-Heap'
]

const resultKeys = {
  'Brute Force': 'Brute Force',
  'Hash Map + Full Sorting': 'Full Sorting',
  'Hash Map + Quickselect': 'Quickselect',
  'Hash Map + Bounded Min-Heap': 'Bounded Min-Heap'
}

const benchmarkKeys = {
  'Brute Force': 'Brute Force',
  'Hash Map + Full Sorting': 'Full Sorting',
  'Hash Map + Quickselect': 'Quickselect',
  'Hash Map + Bounded Min-Heap': 'Min Heap'
}

const algorithmDetails = [
  {
    name: 'Brute Force',
    description: 'The straightforward approach to solving the Top-K problem.',
    structure: 'List, Set and Hash Map',
    working: [
      'Normalize the search terms.',
      'Find all unique search terms using a Set.',
      'For each unique term, scan the entire input and count its occurrences.',
      'Store the frequencies in a Hash Map.',
      'Sort all terms by frequency and return the first K.'
    ],
    time: 'O(N · u + u log u), worst-case O(N²)',
    space: 'O(N + u)',
    whyBetter: null
  },
  {
    name: 'Hash Map + Full Sorting',
    description: 'Counts all terms efficiently and sorts every unique term.',
    structure: 'Hash Map and Sorting',
    working: [
      'Normalize the search terms.',
      'Use a Hash Map (Counter) to count every term.',
      'Convert the frequency entries into a list.',
      'Sort all unique terms by descending frequency and alphabetical order for ties.',
      'Return the first K terms.'
    ],
    time: 'O(N + u log u)',
    space: 'O(N + u)',
    whyBetter: 'Unlike Brute Force, this approach counts all terms in one pass using a Hash Map instead of scanning the entire input separately for every distinct term. This reduces the counting work from quadratic to linear on average.'
  },
  {
    name: 'Hash Map + Quickselect',
    description: 'Uses partitioning to identify the Top-K without fully sorting all unique terms.',
    structure: 'Hash Map and Partitioning',
    working: [
      'Normalize the search terms.',
      'Count term frequencies using a Hash Map.',
      'Convert the frequency entries into a list.',
      'Choose a random pivot and partition entries according to their ranking.',
      'Continue partitioning only the relevant side until the K-th position is found.',
      'Sort the selected K terms before returning the result.'
    ],
    time: 'Expected O(N + u + K log K), worst-case O(N + u²)',
    space: 'O(N + u)',
    whyBetter: 'Unlike Full Sorting, Quickselect does not need to completely sort every distinct term. It partitions the entries to identify the best K terms, then sorts only those K results. This can save work when K is much smaller than the input size.'
  },
  {
    name: 'Hash Map + Bounded Min-Heap',
    description: 'Keeps only the best K candidates in a bounded Min-Heap.',
    structure: 'Hash Map and Min-Heap',
    working: [
      'Normalize the search terms.',
      'Count term frequencies using a Hash Map.',
      'Insert candidates into a Min-Heap until it contains K terms.',
      'For each remaining term, compare it with the worst selected candidate.',
      'Replace the root when a better candidate is found.',
      'Sort the final K candidates into the required ranking order.'
    ],
    time: 'O(N + u log(K + 1) + K log K)',
    space: 'O(N + u)',
    whyBetter: null
  }
]

const visualSteps = [
  [
    { title: 'Normalize the input', note: 'Convert each term to lowercase and remove surrounding spaces. Empty terms are ignored.', items: ['Python', 'Java', 'Python', 'AI', 'AI', 'Python', 'React', 'Java'], focus: [0, 1, 2, 3, 4, 5, 6, 7] },
    { title: 'Find unique terms', note: 'A Set gives us the four distinct terms that need frequency counts.', items: ['Python', 'Java', 'AI', 'React'], focus: [0, 1, 2, 3] },
    { title: 'Count Python', note: 'Scan the entire input and count every occurrence of Python. We find 3.', items: ['Python', 'Java', 'Python', 'AI', 'AI', 'Python', 'React', 'Java'], focus: [0, 2, 5], result: 'Python → 3' },
    { title: 'Count Java', note: 'Scan the entire input again. Java appears 2 times.', items: ['Python', 'Java', 'Python', 'AI', 'AI', 'Python', 'React', 'Java'], focus: [1, 7], result: 'Java → 2' },
    { title: 'Count remaining terms', note: 'Repeat the scan for AI and React, then store every count in the frequency map.', items: ['Python: 3', 'AI: 2', 'Java: 2', 'React: 1'], focus: [0, 1, 2, 3], result: 'Frequency map completed' },
    { title: 'Sort and select Top-K', note: 'Sort all unique terms by frequency (descending), alphabetically for ties, then take the first 2.', items: ['1. Python — 3', '2. AI — 2', '3. Java — 2', '4. React — 1'], focus: [0, 1], result: 'Top 2: Python, AI' }
  ],
  [
    { title: 'Normalize the input', note: 'Prepare the search terms by converting them to lowercase and removing empty terms.', items: ['Python', 'Java', 'Python', 'AI', 'AI', 'Python', 'React', 'Java'], focus: [0, 1, 2, 3, 4, 5, 6, 7] },
    { title: 'Count with a Hash Map', note: 'Visit each term and update its frequency in one pass. Counter performs this frequency counting.', items: ['Python: 3', 'Java: 2', 'AI: 2', 'React: 1'], focus: [0, 1, 2, 3], result: 'All frequencies counted' },
    { title: 'Convert entries into a list', note: 'The frequency map is converted into term-frequency pairs so they can be sorted.', items: ['(Python, 3)', '(Java, 2)', '(AI, 2)', '(React, 1)'], focus: [0, 1, 2, 3] },
    { title: 'Sort every unique term', note: 'Sort all four entries by descending frequency. For equal frequencies, alphabetical order comes first.', items: ['Python: 3', 'AI: 2', 'Java: 2', 'React: 1'], focus: [0, 1, 2, 3], result: 'All 4 unique terms sorted' },
    { title: 'Return the first K', note: 'K is 2, so take the first two entries from the sorted list.', items: ['1. Python — 3', '2. AI — 2', '3. Java — 2', '4. React — 1'], focus: [0, 1], result: 'Top 2: Python, AI' }
  ],
  [
    { title: 'Build the frequency map', note: 'Count all terms using a Hash Map before applying Quickselect.', items: ['Python: 3', 'Java: 2', 'AI: 2', 'React: 1'], focus: [0, 1, 2, 3] },
    { title: 'Prepare the ranking list', note: 'Convert the frequency map into a list. Better-ranked entries come first: higher frequency, then alphabetical order.', items: ['Python: 3', 'Java: 2', 'AI: 2', 'React: 1'], focus: [0, 1, 2, 3] },
    { title: 'Choose a pivot', note: 'Choose Java as the pivot for this teaching example. Quickselect uses a pivot to partition the list.', items: ['Python: 3', 'Java: 2  ← pivot', 'AI: 2', 'React: 1'], focus: [1], result: 'Pivot: Java' },
    { title: 'Partition the entries', note: 'Place entries ranked better than Java on the left, and entries ranked lower on the right. Python and AI rank before Java.', items: ['Python: 3', 'AI: 2', '| Java: 2 |', 'React: 1'], focus: [0, 1], result: 'Left side contains the Top 2 candidates' },
    { title: 'Continue on the relevant side', note: 'The target is position K − 1 (index 1). Since the target is in the left partition, Quickselect continues there instead of sorting everything.', items: ['Python: 3', 'AI: 2', 'Java: 2', 'React: 1'], focus: [0, 1], result: 'Selected candidates: Python, AI' },
    { title: 'Sort only the selected K', note: 'Sort the selected two entries into final ranking order and return them.', items: ['1. Python — 3', '2. AI — 2'], focus: [0, 1], result: 'Top 2: Python, AI' }
  ],
  [
    { title: 'Build the frequency map', note: 'Count all search terms using a Hash Map.', items: ['Python: 3', 'Java: 2', 'AI: 2', 'React: 1'], focus: [0, 1, 2, 3] },
    { title: 'Fill the bounded Min-Heap', note: 'K is 2, so insert the first two candidates. The heap keeps the worst selected candidate at its root.', items: ['Python: 3', 'Java: 2'], focus: [0, 1], result: 'Heap size: 2 / 2' },
    { title: 'Compare AI with the root', note: 'AI has frequency 2, equal to Java, but AI comes earlier alphabetically. AI is better, so replace Java at the root.', items: ['Python: 3', 'AI: 2'], focus: [0, 1], result: 'Java removed; AI inserted' },
    { title: 'Compare React with the root', note: 'React has frequency 1, which is lower than the root candidate. It cannot enter the Top 2, so ignore it.', items: ['Python: 3', 'AI: 2', 'React: 1  ✕'], focus: [2], result: 'Heap remains unchanged' },
    { title: 'Sort the selected candidates', note: 'The heap contains the two best candidates. Sort them into the required final ranking order.', items: ['1. Python — 3', '2. AI — 2'], focus: [0, 1], result: 'Top 2: Python, AI' }
  ]
]

function VisualWalkthrough({ algorithmIndex }) {
  const [stepIndex, setStepIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const steps = visualSteps[algorithmIndex]
  const step = steps[stepIndex]

  useEffect(() => {
    setStepIndex(0)
    setPlaying(false)
  }, [algorithmIndex])

  useEffect(() => {
    if (!playing) return
    if (stepIndex >= steps.length - 1) {
      setPlaying(false)
      return
    }
    const timer = setTimeout(() => setStepIndex(stepIndex + 1), 1600)
    return () => clearTimeout(timer)
  }, [playing, stepIndex, steps.length])

  return (
    <section className="mt-4 rounded-2xl border bg-slate-50 p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-blue-600">STEP-BY-STEP VISUALIZATION</p>
          <h3 className="mt-2 text-2xl font-bold">See how the algorithm works</h3>
          <p className="mt-1 text-base text-slate-500">Example input · K = 2</p>
        </div>
        <span className="rounded-full bg-blue-50 px-3 py-2 text-base font-semibold text-blue-700">
          Step {stepIndex + 1} of {steps.length}
        </span>
      </div>

      <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-100">
        <div className="h-full rounded-full bg-blue-600 transition-all duration-300" style={{ width: `${((stepIndex + 1) / steps.length) * 100}%` }} />
      </div>

      <div className="mt-6 rounded-xl bg-slate-50 p-5">
        <p className="text-base font-bold uppercase tracking-wide text-blue-600">{step.title}</p>
        <p className="mt-2 text-lg leading-8 text-slate-600">{step.note}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {step.items.map((item, index) => (
            <span key={`${stepIndex}-${index}`} className={`rounded-lg border px-3 py-2 text-base font-medium transition ${step.focus.includes(index) ? 'border-blue-300 bg-blue-100 text-blue-800' : 'border-slate-200 bg-white text-slate-500'}`}>
              {item}
            </span>
          ))}
        </div>

        {step.result && (
          <div className="mt-5 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-base font-semibold text-green-800">
            {step.result}
          </div>
        )}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <button onClick={() => { setStepIndex(0); setPlaying(false) }} className="flex items-center gap-2 rounded-lg border px-3 py-2 text-base font-medium text-slate-600 hover:bg-slate-50">
          <RotateCcw size={16} /> Reset
        </button>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => setStepIndex(value => Math.max(0, value - 1))} disabled={stepIndex === 0} className="flex items-center gap-2 rounded-lg border px-3 py-2 text-base font-medium disabled:opacity-40">
            <SkipBack size={16} /> Previous
          </button>
          <button onClick={() => setPlaying(value => !value)} className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-base font-semibold text-white hover:bg-blue-700">
            {playing ? <Pause size={16} /> : <Play size={16} />}{playing ? 'Pause' : 'Auto Play'}
          </button>
          <button onClick={() => { setPlaying(false); setStepIndex(value => Math.min(steps.length - 1, value + 1)) }} disabled={stepIndex === steps.length - 1} className="flex items-center gap-2 rounded-lg border px-3 py-2 text-base font-medium disabled:opacity-40">
            Next <SkipForward size={16} />
          </button>
        </div>
      </div>
      <p className="mt-4 text-base text-slate-400">This is a visual teaching walkthrough using a fixed example. Your actual algorithm execution remains available in the Top-K Playground.</p>
    </section>
  )
}

function App() {
  const [activePage, setActivePage] = useState('Dashboard')

  const [terms, setTerms] = useState(
    'Python, Java, Python, AI, AI, Python, React, Java'
  )
  const [k, setK] = useState(3)
  const [results, setResults] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const [selectedAlgorithm, setSelectedAlgorithm] = useState(0)

  const [benchmarks, setBenchmarks] = useState([])
  const [benchmarkLoading, setBenchmarkLoading] = useState(false)
  const [benchmarkError, setBenchmarkError] = useState('')
  const [dataset, setDataset] = useState('unique')
  const [inputSize, setInputSize] = useState('10000')
  const [benchmarkK, setBenchmarkK] = useState('1')

  useEffect(() => {
    if (activePage !== 'Performance Lab' || benchmarks.length > 0) return

    async function loadBenchmarks() {
      setBenchmarkLoading(true)
      setBenchmarkError('')

      try {
        const response = await fetch(
          'http://127.0.0.1:5000/api/benchmarks'
        )

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.error || 'Could not load benchmarks.')
        }

        setBenchmarks(data.results)
      } catch (err) {
        setBenchmarkError(err.message)
      } finally {
        setBenchmarkLoading(false)
      }
    }

    loadBenchmarks()
  }, [activePage, benchmarks.length])

  async function runAlgorithms() {
    const searchTerms = terms
      .split(/[,\s]+/)
      .map(term => term.trim())
      .filter(Boolean)

    if (!searchTerms.length) {
      setError('Please enter some search terms.')
      setResults(null)
      return
    }

    if (!Number.isInteger(Number(k)) || Number(k) < 0) {
      setError('Please enter a valid non-negative K value.')
      setResults(null)
      return
    }

    setLoading(true)
    setError('')
    setResults(null)

    try {
      const response = await fetch(
        'http://127.0.0.1:5000/api/top-k',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            terms: searchTerms,
            k: Number(k)
          })
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Something went wrong.')
      }

      setResults(data.results)
    } catch (err) {
      setError(err.message || 'Could not connect to Flask.')
    } finally {
      setLoading(false)
    }
  }

  const filteredBenchmarks = benchmarks.filter(item =>
    item['Dataset Type'] === dataset &&
    item['Input Size'] === inputSize &&
    item.K === benchmarkK
  )

  const runtimeData = algorithms.map(name => {
    const row = filteredBenchmarks.find(
      item => item.Algorithm === benchmarkKeys[name]
    )

    return {
      algorithm: name.replace('Hash Map + ', ''),
      runtime: row ? Number(row['Average Time (seconds)']) : 0
    }
  })

  const memoryData = algorithms.map(name => {
    const row = filteredBenchmarks.find(
      item => item.Algorithm === benchmarkKeys[name]
    )

    return {
      algorithm: name.replace('Hash Map + ', ''),
      memory: row ? Number(row['Peak Memory (KB)']) : 0
    }
  })

  const selectedDetails = algorithmDetails[selectedAlgorithm]

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">

      <aside className="fixed left-0 top-0 hidden h-screen w-64 border-r bg-white p-6 md:block">
        <h1 className="text-3xl font-bold text-blue-600">
          SearchScope
        </h1>

        <p className="mt-1 text-base text-slate-400">
          TOP-K ALGORITHM EXPLORER
        </p>

        <nav className="mt-12 space-y-2">
          {pages.map(({ name, icon: Icon }) => (
            <button
              key={name}
              onClick={() => setActivePage(name)}
              className={`flex w-full items-center gap-3 rounded-xl p-3 text-left transition ${activePage === name
                ? 'bg-blue-50 font-semibold text-blue-600'
                : 'text-slate-500 hover:bg-slate-50'
                }`}
            >
              <Icon size={19} />
              {name}
            </button>
          ))}
        </nav>
      </aside>

      <main className="p-7 text-lg md:ml-64 md:p-10">

        {activePage === 'Dashboard' && (
          <>
            <p className="text-base text-blue-600">
              WELCOME TO SEARCHSCOPE
            </p>

            <h2 className="mt-2 text-4xl font-bold">
              Explore the world of Top-K algorithms.
            </h2>

            <p className="mt-3 max-w-2xl text-lg text-slate-500">
              Find the most popular search terms and compare four algorithms.
            </p>

            <section className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {[
                { title: 'Algorithms', value: '04', icon: Code2 },
                { title: 'Test Cases', value: '12+', icon: Trophy },
                { title: 'Benchmark Sizes', value: '10K', icon: BarChart3 },
                { title: 'Core Data Structure', value: 'Hash Map', icon: Zap },
              ].map(({ title, value, icon: Icon }) => (
                <div
                  key={title}
                  className="rounded-2xl border bg-white p-6 shadow-sm"
                >
                  <Icon className="text-blue-500" size={24} />
                  <p className="mt-5 text-base text-slate-500">{title}</p>
                  <h3 className="mt-1 text-3xl font-bold">{value}</h3>
                </div>
              ))}
            </section>

            <section className="mt-8 rounded-2xl border border-blue-100 bg-white p-6 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-base font-semibold text-blue-600">
                    CASE STUDY NO. 66
                  </p>
                  <h3 className="mt-2 text-3xl font-bold">
                    Problem Statement: Top-K Emerging Search Terms
                  </h3>
                </div>
                <span className="rounded-full bg-blue-50 px-3 py-2 text-base font-semibold text-blue-700">
                  DSA Major Project
                </span>
              </div>

              <p className="mt-4 text-lg leading-8 text-slate-600">
                Find the K most frequent search terms and rank them by frequency. Ties are sorted alphabetically.
              </p>

              <div className="mt-6 grid gap-4 md:grid-cols-3">
                <div className="rounded-xl bg-slate-50 p-4">
                  <p className="text-base font-semibold text-slate-800">1. Input</p>
                  <p className="mt-2 text-lg leading-8 text-slate-600">
                    Search terms and the required K value.
                  </p>
                </div>
                <div className="rounded-xl bg-slate-50 p-4">
                  <p className="text-base font-semibold text-slate-800">2. Processing</p>
                  <p className="mt-2 text-lg leading-8 text-slate-600">
                    Count term frequencies and rank the results.
                  </p>
                </div>
                <div className="rounded-xl bg-slate-50 p-4">
                  <p className="text-base font-semibold text-slate-800">3. Output</p>
                  <p className="mt-2 text-lg leading-8 text-slate-600">
                    The K highest-frequency terms, alphabetically sorted on ties.
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">
                <span className="rounded-lg bg-white px-4 py-2 text-lg font-bold text-blue-700">4 algorithms</span>
                <span className="rounded-lg bg-white px-4 py-2 text-lg font-bold text-blue-700">12+ tests</span>
                <span className="rounded-lg bg-white px-4 py-2 text-lg font-bold text-blue-700">Runtime & memory benchmarks</span>
              </div>
            </section>

          </>
        )}

        {activePage === 'Top-K Playground' && (
          <>
            <p className="text-base font-medium text-blue-600">
              INTERACTIVE LAB
            </p>

            <h2 className="mt-2 text-4xl font-bold">
              Top-K Playground
            </h2>

            <p className="mt-3 text-slate-500">
              Enter search terms and compare all four approaches.
            </p>

            <section className="mt-8 rounded-2xl border bg-white p-7 shadow-sm">
              <label className="font-semibold">Search terms</label>

              <textarea
                value={terms}
                onChange={e => setTerms(e.target.value)}
                placeholder="Enter terms separated by commas, spaces or new lines..."
                className="mt-3 min-h-36 w-full rounded-xl border border-slate-200 p-4 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
              />

              <p className="mt-2 text-base text-slate-400">
                Separate terms using commas, spaces or new lines.
              </p>

              <div className="mt-5 flex flex-wrap items-end gap-5">
                <div>
                  <label className="text-base font-semibold">
                    Top-K value
                  </label>

                  <input
                    type="number"
                    min="0"
                    value={k}
                    onChange={e => setK(e.target.value)}
                    className="mt-2 block w-28 rounded-xl border border-slate-200 p-3 outline-none focus:border-blue-400"
                  />
                </div>

                <button
                  onClick={runAlgorithms}
                  disabled={loading}
                  className="flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60"
                >
                  {loading
                    ? <LoaderCircle size={18} className="animate-spin" />
                    : <Play size={18} />}
                  {loading ? 'Running...' : 'Run Algorithms'}
                </button>
              </div>

              {error && (
                <p className="mt-4 rounded-xl bg-red-50 p-3 text-base text-red-600">
                  {error}
                </p>
              )}
            </section>

            {results && (
              <section className="mt-10">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-2xl font-bold">
                    Algorithm Results
                  </h3>

                  <span className="rounded-full bg-green-50 px-4 py-2 text-base font-medium text-green-700">
                    All approaches executed successfully
                  </span>
                </div>

                <div className="mt-5 grid gap-5 lg:grid-cols-2">
                  {algorithms.map(name => (
                    <div
                      key={name}
                      className="rounded-2xl border bg-white p-6 shadow-sm"
                    >
                      <h4 className="font-bold text-blue-700">{name}</h4>

                      {results[resultKeys[name]]?.length ? (
                        <div className="mt-4 space-y-3">
                          {results[resultKeys[name]].map(
                            ([term, count], index) => (
                              <div
                                key={term}
                                className="flex items-center justify-between rounded-xl bg-slate-50 p-3"
                              >
                                <div className="flex items-center gap-3">
                                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 text-base font-bold text-blue-700">
                                    {index + 1}
                                  </span>

                                  <span className="font-medium">
                                    {term}
                                  </span>
                                </div>

                                <span className="text-base font-semibold text-slate-500">
                                  {count} searches
                                </span>
                              </div>
                            )
                          )}
                        </div>
                      ) : (
                        <p className="mt-4 text-base text-slate-400">
                          No results for this K value.
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}
          </>
        )}

        {activePage === 'Algorithm Explorer' && (
          <>
            <p className="text-base font-medium text-blue-600">
              LEARN THE APPROACHES
            </p>

            <h2 className="mt-2 text-4xl font-bold">
              Algorithm Explorer
            </h2>

            <p className="mt-3 text-slate-500">
              Explore how each approach solves the same Top-K problem.
            </p>

            <section className="mt-8 grid gap-3 sm:grid-cols-2">
              {algorithmDetails.map((item, index) => (
                <button
                  key={item.name}
                  onClick={() => setSelectedAlgorithm(index)}
                  className={`rounded-2xl border p-5 text-left transition ${selectedAlgorithm === index
                    ? 'border-blue-400 bg-blue-50'
                    : 'border-slate-200 bg-white hover:border-blue-300'
                    }`}
                >
                  <p className="text-base font-semibold text-blue-500">
                    APPROACH 0{index + 1}
                  </p>

                  <h3 className="mt-2 font-bold">{item.name}</h3>

                  <p className="mt-2 text-base text-slate-500">
                    {item.description}
                  </p>
                </button>
              ))}
            </section>

            <section className="mt-8 rounded-2xl border bg-white p-7 shadow-sm">
              <p className="text-base font-medium text-blue-600">
                APPROACH DETAILS
              </p>

              <h3 className="mt-2 text-3xl font-bold">
                {selectedDetails.name}
              </h3>

              <p className="mt-2 text-slate-500">
                {selectedDetails.description}
              </p>

              <div className="mt-6 rounded-xl bg-blue-50 p-4">
                <p className="text-base font-semibold text-blue-700">
                  Data structures and techniques
                </p>

                <p className="mt-2 text-blue-900">
                  {selectedDetails.structure}
                </p>
              </div>

              <h4 className="mt-8 font-bold">Visual step-by-step</h4>
              <VisualWalkthrough algorithmIndex={selectedAlgorithm} />

              <h4 className="mt-8 font-bold">Complexity analysis</h4>
              <p className="mt-2 text-base text-slate-500">
                N = total number of input search terms. K = number of top results requested.
                These expressions use N as a single input-size variable.
              </p>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl bg-slate-50 p-4">
                  <Clock className="text-blue-600" size={22} />
                  <p className="mt-3 text-base text-slate-500">
                    Time Complexity
                  </p>
                  <p className="mt-1 font-bold">
                    {selectedDetails.time}
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-4">
                  <MemoryStick className="text-blue-600" size={22} />
                  <p className="mt-3 text-base text-slate-500">
                    Auxiliary Space
                  </p>
                  <p className="mt-1 font-bold">
                    {selectedDetails.space}
                  </p>
                </div>
              </div>

              {selectedDetails.whyBetter && (
                <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50 p-5">
                  <h4 className="font-semibold text-blue-800">
                    Why is it better than the previous approach?
                  </h4>
                  <p className="mt-2 text-base leading-6 text-blue-900">
                    {selectedDetails.whyBetter}
                  </p>
                </div>
              )}
            </section>

            <div className="mt-6 flex justify-between">
              <button
                disabled={selectedAlgorithm === 0}
                onClick={() => setSelectedAlgorithm(value => value - 1)}
                className="rounded-xl border bg-white px-5 py-3 text-base font-medium disabled:opacity-40"
              >
                Previous
              </button>

              <button
                disabled={selectedAlgorithm === 3}
                onClick={() => setSelectedAlgorithm(value => value + 1)}
                className="rounded-xl bg-blue-600 px-5 py-3 text-base font-medium text-white disabled:opacity-40"
              >
                Next Approach
              </button>
            </div>
          </>
        )}

        {activePage === 'Performance Lab' && (
          <>
            <p className="text-base font-medium text-blue-600">
              BENCHMARK ANALYSIS
            </p>

            <h2 className="mt-2 text-4xl font-bold">
              Performance Lab
            </h2>

            <p className="mt-3 text-slate-500">
              Compare runtime and memory usage using your actual benchmark experiments.
            </p>

            {benchmarkLoading && (
              <div className="mt-12 flex items-center justify-center gap-3 text-blue-600">
                <LoaderCircle className="animate-spin" />
                Loading benchmark results...
              </div>
            )}

            {benchmarkError && (
              <p className="mt-6 rounded-xl bg-red-50 p-4 text-red-600">
                {benchmarkError}
              </p>
            )}

            {!benchmarkLoading && !benchmarkError && benchmarks.length > 0 && (
              <>
                <section className="mt-8 grid gap-4 rounded-2xl border bg-white p-6 shadow-sm sm:grid-cols-3">
                  <div>
                    <label className="text-base font-semibold">
                      Dataset type
                    </label>

                    <select
                      value={dataset}
                      onChange={e => {
                        setDataset(e.target.value)
                        setBenchmarkK('1')
                      }}
                      className="mt-2 w-full rounded-xl border p-3"
                    >
                      <option value="unique">Unique</option>
                      <option value="duplicate">Duplicate</option>
                      <option value="mixed">Mixed</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-base font-semibold">
                      Input size
                    </label>

                    <select
                      value={inputSize}
                      onChange={e => {
                        setInputSize(e.target.value)
                        setBenchmarkK('1')
                      }}
                      className="mt-2 w-full rounded-xl border p-3"
                    >
                      {[500, 1000, 2000, 5000, 10000].map(size => (
                        <option key={size} value={String(size)}>
                          {size.toLocaleString()}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-base font-semibold">
                      K value
                    </label>

                    <select
                      value={benchmarkK}
                      onChange={e => setBenchmarkK(e.target.value)}
                      className="mt-2 w-full rounded-xl border p-3"
                    >
                      {[...new Set(
                        benchmarks
                          .filter(item =>
                            item['Dataset Type'] === dataset &&
                            item['Input Size'] === inputSize
                          )
                          .map(item => item.K)
                      )]
                        .sort((a, b) => Number(a) - Number(b))
                        .map(value => (
                          <option key={value} value={value}>
                            {Number(value).toLocaleString()}
                          </option>
                        ))}
                    </select>
                  </div>
                </section>

                {filteredBenchmarks.length === 4 ? (
                  <>
                    <section className="mt-8 grid gap-5 sm:grid-cols-2">
                      <div className="rounded-2xl border bg-white p-6 shadow-sm">
                        <Clock className="text-blue-600" size={24} />
                        <p className="mt-3 text-base text-slate-500">
                          Fastest execution
                        </p>
                        <h3 className="mt-2 text-2xl font-bold">
                          {runtimeData.reduce((a, b) =>
                            a.runtime < b.runtime ? a : b
                          ).algorithm}
                        </h3>
                      </div>

                      <div className="rounded-2xl border bg-white p-6 shadow-sm">
                        <MemoryStick className="text-blue-600" size={24} />
                        <p className="mt-3 text-base text-slate-500">
                          Lowest peak memory
                        </p>
                        <h3 className="mt-2 text-2xl font-bold">
                          {memoryData.reduce((a, b) =>
                            a.memory < b.memory ? a : b
                          ).algorithm}
                        </h3>
                      </div>
                    </section>

                    <section className="mt-8 rounded-2xl border bg-white p-7 shadow-sm">
                      <h3 className="text-2xl font-bold">
                        Runtime Comparison
                      </h3>

                      <p className="mt-2 text-base text-slate-500">
                        Average execution time in seconds. Lower is better.
                      </p>

                      <div className="mt-6 h-80">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={runtimeData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="algorithm" tick={{ fontSize: 11 }} />
                            <YAxis />
                            <Tooltip />
                            <Bar
                              dataKey="runtime"
                              name="Runtime (seconds)"
                              fill="#3B82F6"
                              radius={[6, 6, 0, 0]}
                            />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </section>

                    <section className="mt-8 rounded-2xl border bg-white p-7 shadow-sm">
                      <h3 className="text-2xl font-bold">
                        Memory Comparison
                      </h3>

                      <p className="mt-2 text-base text-slate-500">
                        Peak memory usage in KB. Lower is better.
                      </p>

                      <div className="mt-6 h-80">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={memoryData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="algorithm" tick={{ fontSize: 11 }} />
                            <YAxis />
                            <Tooltip />
                            <Bar
                              dataKey="memory"
                              name="Peak Memory (KB)"
                              fill="#818CF8"
                              radius={[6, 6, 0, 0]}
                            />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </section>

                    <section className="mt-8 overflow-x-auto rounded-2xl border bg-white p-6 shadow-sm">
                      <h3 className="text-2xl font-bold">
                        Detailed Results
                      </h3>

                      <table className="mt-5 w-full text-left text-base">
                        <thead className="border-b text-slate-500">
                          <tr>
                            <th className="p-3">Algorithm</th>
                            <th className="p-3">Average Time</th>
                            <th className="p-3">Std. Deviation</th>
                            <th className="p-3">Peak Memory</th>
                          </tr>
                        </thead>

                        <tbody>
                          {filteredBenchmarks.map(row => (
                            <tr
                              key={row.Algorithm}
                              className="border-b last:border-0"
                            >
                              <td className="p-3 font-medium">
                                {row.Algorithm === 'Brute Force'
                                  ? 'Brute Force'
                                  : `Hash Map + ${row.Algorithm === 'Min Heap'
                                    ? 'Bounded Min-Heap'
                                    : row.Algorithm
                                  }`}
                              </td>
                              <td className="p-3">
                                {Number(row['Average Time (seconds)']).toFixed(6)} s
                              </td>
                              <td className="p-3">
                                {Number(row['Standard Deviation']).toFixed(6)}
                              </td>
                              <td className="p-3">
                                {Number(row['Peak Memory (KB)']).toFixed(2)} KB
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </section>
                  </>
                ) : (
                  <p className="mt-6 rounded-xl bg-orange-50 p-4 text-orange-700">
                    No complete benchmark results found for this selection.
                  </p>
                )}
              </>
            )}
          </>
        )}



      </main>
    </div>
  )
}

export default App
