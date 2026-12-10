from core.frequency import count_frequencies

def select_top_k_sorting(frequencies, k):
    if k < 0:
        raise ValueError("K cannot be negative")

    if k == 0:
        return []

    return sorted(frequencies.items(), key=lambda x: (-x[1], x[0]))[:k]


def full_sorting_top_k(search_terms, k):
    if k < 0:
        raise ValueError("K cannot be negative")

    if k == 0:
        return []

    return select_top_k_sorting(count_frequencies(search_terms), k)