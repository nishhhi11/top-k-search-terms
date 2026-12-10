
from collections import Counter
from core.normalization import normalize_terms


def count_frequencies(search_terms):
    """
    Count normalized search terms using a hash map.
    """
    return Counter(normalize_terms(search_terms))
