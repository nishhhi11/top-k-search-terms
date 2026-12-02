
import tracemalloc


def measure_memory(algorithm, terms, k):
    tracemalloc.start()

    try:
        algorithm(terms, k)
        current, peak = tracemalloc.get_traced_memory()
    finally:
        tracemalloc.stop()

    return peak / 1024
