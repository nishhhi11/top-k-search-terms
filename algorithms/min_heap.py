
import heapq
from collections import Counter
from core.normalization import normalize_terms


class ReverseLex:
    def __init__(self, value):
        self.value = value

    def __lt__(self, other):
        return self.value > other.value


def min_heap_top_k(search_terms, k):
    if k < 0:
        raise ValueError("K cannot be negative")

    if k == 0:
        return []

    terms = normalize_terms(search_terms)
    frequencies = Counter(terms)

    heap = []

    for term, count in frequencies.items():
        entry = (count, ReverseLex(term), term)

        if len(heap) < k:
            heapq.heappush(heap, entry)

        else:
            worst_count = heap[0][0]
            worst_term = heap[0][2]

            if count > worst_count or (
                count == worst_count and term < worst_term
            ):
                heapq.heapreplace(heap, entry)

    result = [
        (entry[2], entry[0])
        for entry in heap
    ]

    return sorted(
        result,
        key=lambda item: (-item[1], item[0])
    )
