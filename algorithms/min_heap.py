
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

        else:
            worst_count = heap[0][0]
            worst_term = heap[0][2]

            # Replace the weakest candidate if the new one is better.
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


def min_heap_top_k(search_terms, k):

    if k < 0:
        raise ValueError("K cannot be negative")

    if k == 0:
        return []

    frequencies = count_frequencies(search_terms)

    return select_top_k_heap(frequencies, k)
