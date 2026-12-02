
from collections import Counter
from core.normalization import normalize_terms


def full_sorting_top_k(search_terms, k):
    if k < 0:
        raise ValueError("K cannot be negative")

    if k == 0:
        return []

    terms = normalize_terms(search_terms)

    frequencies = Counter(terms)

    sorted_terms = sorted(
        frequencies.items(),
        key=lambda item: (-item[1], item[0])
    )

    return sorted_terms[:k]
