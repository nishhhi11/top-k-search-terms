import heapq
from core.frequency import count_frequencies


class ReverseLex:
    def __init__(self, value):
        self.value = value

    def __lt__(self, other):
        return self.value > other.value


def select_top_k_heap(frequencies, k):
    if k < 0:
        raise ValueError("K cannot be negative")

    if k == 0:
        return []

    heap = []

    for term, count in frequencies.items():
        entry = (count, ReverseLex(term), term)

        if len(heap) < k:
            heapq.heappush(heap, entry)
        elif entry > heap[0]:
            heapq.heapreplace(heap, entry)

    return sorted(
        [(term, count) for count, _, term in heap],
        key=lambda x: (-x[1], x[0])
    )


def min_heap_top_k(search_terms, k):
    if k < 0:
        raise ValueError("K cannot be negative")

    if k == 0:
        return []

    return select_top_k_heap(count_frequencies(search_terms), k)