import random
from core.frequency import count_frequencies

def quickselect_top_k(search_terms, k):
    if k < 0:
        raise ValueError("K cannot be negative")

    if k == 0:
        return []

    items = list(count_frequencies(search_terms).items())

    def rank(item):
        return (-item[1], item[0])

    if k >= len(items):
        return sorted(items, key=rank)

    left, right = 0, len(items) - 1
    target = k - 1

    while left < right:
        p = random.randint(left, right)
        items[p], items[right] = items[right], items[p]

        pivot = rank(items[right])
        store = left

        for i in range(left, right):
            if rank(items[i]) < pivot:
                items[i], items[store] = items[store], items[i]
                store += 1

        items[store], items[right] = items[right], items[store]

        if store == target:
            break
        elif store < target:
            left = store + 1
        else:
            right = store - 1

    return sorted(items[:k], key=rank)