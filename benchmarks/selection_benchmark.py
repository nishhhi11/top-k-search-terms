import csv
from pathlib import Path
from core.frequency import count_frequencies
from algorithms.full_sorting import select_top_k_sorting
from algorithms.min_heap import select_top_k_heap
from benchmarks.dataset_generator import generate_dataset
from benchmarks.runtime_benchmark import measure_runtime
from benchmarks.memory_benchmark import measure_memory

def main():

    algorithms = {
        "Full Sorting": select_top_k_sorting,
        "Min Heap": select_top_k_heap
    }

    results = []

    for size in [500, 1000, 2000, 5000, 10000]:

        for dataset_type in ["unique", "duplicate", "mixed"]:

            terms = generate_dataset(size, dataset_type)

            # Count frequencies only once, outside measurements.
            frequencies = count_frequencies(terms)
            u = len(frequencies)

            k_values = sorted({
                1,
                min(5, u),
                min(20, u),
                max(1, u // 10),
                max(1, u // 2),
                u
            })

            for k in k_values:

                expected = select_top_k_sorting(frequencies, k)

                for name, algorithm in algorithms.items():

                    actual = algorithm(frequencies, k)

                    if actual != expected:
                        raise ValueError(f"{name} failed validation")

                    average, std = measure_runtime(
                        algorithm, frequencies, k
                    )

                    memory = measure_memory(
                        algorithm, frequencies, k
                    )

                    results.append([
                        size, u, dataset_type, k,
                        name, average, std, memory
                    ])

    output = Path("benchmarks/results/selection_results.csv")
    output.parent.mkdir(parents=True, exist_ok=True)

    with output.open("w", newline="") as file:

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

    print("Selection-only benchmarks completed.")
    print("Results saved to:", output)

if __name__ == "__main__":
    main()