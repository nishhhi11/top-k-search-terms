
import random
from collections import Counter
from core.normalization import normalize_terms


def quickselect_top_k(search_terms, k):
    if k < 0:
        raise ValueError("K cannot be negative")

    if k == 0:
        return []

    terms = normalize_terms(search_terms)
    frequencies = Counter(terms)

    items = list(frequencies.items())

    if k >= len(items):
        return sorted(
            items,
            key=lambda item: (-item[1], item[0])
        )

    def rank(item):
        return (-item[1], item[0])

    left = 0
    right = len(items) - 1
    target = k - 1

    while left <= right:
        pivot_index = random.randrange(left, right + 1)
        items[pivot_index], items[right] = (
            items[right],
            items[pivot_index]
        )

        pivot = items[right]
        store_index = left

        for i in range(left, right):
            if rank(items[i]) < rank(pivot):
                items[i], items[store_index] = (
                    items[store_index],
                    items[i]
                )
                store_index += 1

        items[store_index], items[right] = (
            items[right],
            items[store_index]
        )

        if store_index == target:
            break
        elif store_index < target:
            left = store_index + 1
        else:
            right = store_index - 1

    top_k = items[:k]

    return sorted(
        top_k,
        key=lambda item: (-item[1], item[0])
    )
