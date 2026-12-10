from core.normalization import normalize_terms

def brute_force_top_k(search_terms, k):
    if k < 0:
        raise ValueError("K cannot be negative")

    if k == 0:
        return []

    terms = list(normalize_terms(search_terms))
    unique_terms = set(terms)

    frequencies = {}

    for term in unique_terms:
        count = 0

        for item in terms:
            if item == term:
                count += 1

        frequencies[term] = count

    sorted_terms = sorted(
        frequencies.items(),
        key=lambda item: (-item[1], item[0])
    )

    return sorted_terms[:k]
