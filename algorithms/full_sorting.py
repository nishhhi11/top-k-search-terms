from core.frequency import count_frequencies
def select_top_k_sorting(frequencies, k):

    if k < 0:
        raise ValueError("K cannot be negative")

    if k == 0:
        return []

    sorted_terms = sorted(
        frequencies.items(),
        key=lambda item: (-item[1], item[0])
    )

    return sorted_terms[:k]


def full_sorting_top_k(search_terms, k):

    if k < 0:
        raise ValueError("K cannot be negative")

    if k == 0:
        return []

    frequencies = count_frequencies(search_terms)

    return select_top_k_sorting(frequencies, k)