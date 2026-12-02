
import random


def generate_dataset(size, dataset_type):
    vocabulary_size = size

    if dataset_type == "unique":
        return [f"term_{i}" for i in range(size)]

    if dataset_type == "duplicate":
        vocabulary_size = max(1, size // 20)

    elif dataset_type == "mixed":
        vocabulary_size = max(1, size // 2)

    else:
        raise ValueError("Invalid dataset type")

    rng = random.Random(42 + size)

    vocabulary = [
        f"term_{i}" for i in range(vocabulary_size)
    ]

    return [
        rng.choice(vocabulary) for _ in range(size)
    ]
