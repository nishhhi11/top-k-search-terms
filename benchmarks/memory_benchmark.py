import tracemalloc

def measure_memory(algorithm, terms, k):
    tracemalloc.start()

    try:
        algorithm(terms, k)
        return tracemalloc.get_traced_memory()[1] / 1024
    finally:
        tracemalloc.stop()