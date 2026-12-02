
# Problem Definition

## Project Title
Top-K Emerging Search Terms

## Input
- A stream of search terms (strings).
- An integer K representing the number of top terms required.

## Output
A list of K most frequent search terms with their frequencies, ordered by:
1. Frequency in descending order.
2. Alphabetical order for equal frequencies.

## Assumptions
- Convert all terms to lowercase.
- Remove leading and trailing whitespace.
- Preserve punctuation as part of the search term.
- Ignore empty terms.
- K = 0 returns an empty list.
- Negative K is invalid.
- If K exceeds the number of unique terms, return all unique terms.

## Constraints
- Input may contain duplicate terms.
- Vocabulary size may be large.
- K may vary.
- All four approaches must produce identical results.

## Success Criteria
- Correct frequency counting.
- Deterministic tie handling.
- Correct Top-K selection.
- Accurate time and space complexity analysis.
- Reproducible runtime and memory benchmarks.
