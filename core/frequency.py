from collections import Counter
from core.normalization import normalize_terms

def count_frequencies(search_terms):
    return Counter(normalize_terms(search_terms))