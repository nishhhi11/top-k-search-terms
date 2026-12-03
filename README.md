# Top-K Emerging Search Terms (Case Study No. 66)

Algorithmic investigation comparing approaches for finding the top-$k$ most frequent search terms with deterministic tie handling (descending frequency, then alphabetical order).

## Project Structure

- `core/normalization.py` — Input normalization (lowercasing, whitespace stripping, empty-term filtering, punctuation preservation).
- `algorithms/` — Four Top-K implementations:
  - `brute_force.py` (`O(N · u + u log u)`)
  - `full_sorting.py` (`O(N + u log u)`)
  - `quickselect.py` (`Expected O(N + u + k log k)`)
  - `min_heap.py` (`O(N + u log k + k log k)`)
- `tests/test_algorithms.py` — Unit tests validating correctness, tie-breaking, normalization, and edge cases.
- `benchmarks/` — Dataset generator, runtime (`time.perf_counter`), and memory (`tracemalloc`) benchmarks outputting to `benchmarks/results/experiment_results.csv`.
- `visualizations/` — Flask API (`backend/app.py`) and React + Vite dashboard (`frontend/`).
- `main.py` — Interactive CLI runner comparing all four algorithms.

## Setup

```bash
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

## Usage

### Run CLI
```bash
python main.py
```

### Run Unit Tests
```bash
python -m unittest discover -s tests -v
```

### Run Benchmarks
```bash
python -m benchmarks.run_experiments
```

### Run Visualization Dashboard
1. Start the Flask backend (port 5000):
   ```bash
   python visualizations/backend/app.py
   ```
2. Start the React frontend (port 5173):
   ```bash
   cd visualizations/frontend
   npm install
   npm run dev
   ```
