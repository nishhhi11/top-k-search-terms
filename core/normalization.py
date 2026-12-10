def normalize_terms(search_terms):

    for term in search_terms:
        normalized_term = term.strip().lower()

        if normalized_term:
            yield normalized_term
