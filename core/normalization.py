def normalize_terms(search_terms):
    for term in search_terms:
        term = term.strip().lower()
        if term:
            yield term