
from algorithms.brute_force import brute_force_top_k
from algorithms.full_sorting import full_sorting_top_k
from algorithms.quickselect import quickselect_top_k
from algorithms.min_heap import min_heap_top_k


algorithms = {
    "Brute Force": brute_force_top_k,
    "Full Sorting": full_sorting_top_k,
    "Quickselect": quickselect_top_k,
    "Min Heap": min_heap_top_k
}


def main():
    print("\nTOP-K EMERGING SEARCH TERMS")
    print("-" * 35)

    search_terms = input(
        "\nEnter search terms separated by commas: "
    ).split(",")

    try:
        k = int(input("Enter K: "))

        if k < 0:
            raise ValueError("K cannot be negative")

    except ValueError as error:
        print("Invalid K:", error)
        return

    print("\nTOP-K RESULTS")
    print("-" * 35)

    for name, algorithm in algorithms.items():
        result = algorithm(search_terms, k)

        print(f"\n{name}:")
        print(result)


if __name__ == "__main__":
    main()
