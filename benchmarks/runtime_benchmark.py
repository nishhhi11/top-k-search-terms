
import time


def measure_runtime(algorithm, terms, k, repeats=10):
    times = []

    for _ in range(repeats):
        start = time.perf_counter()
        algorithm(terms, k)
        times.append(time.perf_counter() - start)

    average = sum(times) / repeats

    variance = sum(
        (t - average) ** 2 for t in times
    ) / repeats

    return average, variance ** 0.5
