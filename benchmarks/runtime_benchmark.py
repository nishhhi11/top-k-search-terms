import time
from statistics import mean, pstdev

def measure_runtime(algorithm, terms, k, repeats=10):
    times = []

    for _ in range(repeats):
        start = time.perf_counter()
        algorithm(terms, k)
        times.append(time.perf_counter() - start)

    return mean(times), pstdev(times)