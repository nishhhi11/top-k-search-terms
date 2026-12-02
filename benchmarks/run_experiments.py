
import csv
from pathlib import Path

from algorithms.brute_force import brute_force_top_k
from algorithms.full_sorting import full_sorting_top_k
from algorithms.quickselect import quickselect_top_k
from algorithms.min_heap import min_heap_top_k

from benchmarks.dataset_generator import generate_dataset
from benchmarks.runtime_benchmark import measure_runtime
from benchmarks.memory_benchmark import measure_memory


algorithms = {
    "Brute Force": brute_force_top_k,
    "Full Sorting": full_sorting_top_k,
    "Quickselect": quickselect_top_k,
    "Min Heap": min_heap_top_k
}

results = []

for size in [500, 1000, 2000, 5000, 10000]:
    for dataset in ["unique", "duplicate", "mixed"]:
        terms = generate_dataset(size, dataset)
        unique_count = len(set(terms))

        for k in sorted({1, min(5, unique_count),
                         min(20, unique_count), unique_count}):

            expected = brute_force_top_k(terms, k)

            for name, algorithm in algorithms.items():
                if algorithm(terms, k) != expected:
                    raise ValueError(f"{name} failed validation")

                avg, std = measure_runtime(algorithm, terms, k)
                memory = measure_memory(algorithm, terms, k)

                results.append([
                    size, unique_count, dataset, k,
                    name, avg, std, memory
                ])

                print(
                    name, "Size:", size, "K:", k,
                    "Time:", round(avg, 6),
                    "Memory:", round(memory, 2), "KB"
                )


file = Path("benchmarks/results/experiment_results.csv")

with file.open("w", newline="") as f:
    writer = csv.writer(f)
    writer.writerow([
        "Input Size", "Unique Terms", "Dataset Type", "K",
        "Algorithm", "Average Time (seconds)",
        "Standard Deviation", "Peak Memory (KB)"
    ])
    writer.writerows(results)

print("\nAll experiments completed!")
print("Results saved to:", file)
