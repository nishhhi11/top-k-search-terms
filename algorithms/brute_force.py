from core.normalization import normalize_terms

def brute_force_top_k(search_terms, k):
    if k < 0:
        raise ValueError("K cannot be negative")

    if k == 0:
        return []

    terms = list(normalize_terms(search_terms))

    frequencies = {term: terms.count(term) for term in set(terms)}

    return sorted(frequencies.items(), key=lambda x: (-x[1], x[0]))[:k]