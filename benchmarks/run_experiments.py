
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

sizes = [500, 1000, 2000]
dataset_types = ["unique", "duplicate", "mixed"]

results = []

for size in sizes:
    for dataset_type in dataset_types:
        terms = generate_dataset(size, dataset_type)
        unique_count = len(set(terms))

        k_values = sorted(set([
            1,
            min(5, unique_count),
            min(20, unique_count),
            unique_count
        ]))

        for k in k_values:
            expected = brute_force_top_k(terms, k)

            for name, algorithm in algorithms.items():

                output = algorithm(terms, k)

                if output != expected:
                    raise ValueError(f"{name} failed validation")

                avg_time, std_dev = measure_runtime(
                    algorithm, terms, k
                )

                peak_memory = measure_memory(
                    algorithm, terms, k
                )

                results.append([
                    size,
                    unique_count,
                    dataset_type,
                    k,
                    name,
                    avg_time,
                    std_dev,
                    peak_memory
                ])

                print(
                    name,
                    "Size:", size,
                    "K:", k,
                    "Time:", round(avg_time, 6),
                    "Memory:", round(peak_memory, 2), "KB"
                )


output_file = Path("benchmarks/results/experiment_results.csv")

with output_file.open("w", newline="") as file:
    writer = csv.writer(file)

    writer.writerow([
        "Input Size",
        "Unique Terms",
        "Dataset Type",
        "K",
        "Algorithm",
        "Average Time (seconds)",
        "Standard Deviation",
        "Peak Memory (KB)"
    ])

    writer.writerows(results)


print("\nAll experiments completed!")
print("Results saved to:", output_file)
