def normalize_terms(search_terms):
    normalized = []

    for term in search_terms:
        term = term.strip().lower()

        if term:
            normalized.append(term)

    return normalized