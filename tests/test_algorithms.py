
import unittest

from algorithms.brute_force import brute_force_top_k
from algorithms.full_sorting import full_sorting_top_k
from algorithms.quickselect import quickselect_top_k
from algorithms.min_heap import min_heap_top_k


algorithms = [
    brute_force_top_k,
    full_sorting_top_k,
    quickselect_top_k,
    min_heap_top_k
]


test_cases = [
    ([], 3, []),
    (["Python", "Java", "Python"], 0, []),
    (["Python", "Java", "Python"], 1, [("python", 2)]),
    (["Python", "Java", "Python"], 5,
     [("python", 2), ("java", 1)]),

    (["AI", "AI", "AI"], 1, [("ai", 3)]),

    (["a", "b", "c"], 3,
     [("a", 1), ("b", 1), ("c", 1)]),

    (["java", "python", "java", "python"], 2,
     [("java", 2), ("python", 2)]),

    (["Python", "python", "PYTHON"], 1,
     [("python", 3)]),

    ([" AI ", "AI", " ML "], 2,
     [("ai", 2), ("ml", 1)]),

    (["c++", "c++", "python"], 2,
     [("c++", 2), ("python", 1)]),

    (["a", "b", "a", "b", "c"], 2,
     [("a", 2), ("b", 2)]),

    (["   ", "", "\t", "AI", " ai "], 2,
     [("ai", 2)]),

    (["delta", "alpha", "charlie", "bravo"], 4,
     [("alpha", 1), ("bravo", 1), ("charlie", 1), ("delta", 1)]),

    (["z", "y", "x", "w", "v", "z", "y", "x", "w", "v"], 3,
     [("v", 2), ("w", 2), ("x", 2)])
]


class TestTopKAlgorithms(unittest.TestCase):

    def test_all_algorithms(self):
        for algorithm in algorithms:
            for terms, k, expected in test_cases:
                with self.subTest(
                    algorithm=algorithm.__name__,
                    terms=terms,
                    k=k
                ):
                    self.assertEqual(
                        algorithm(terms, k),
                        expected
                    )

    def test_negative_k(self):
        for algorithm in algorithms:
            with self.subTest(algorithm=algorithm.__name__):
                with self.assertRaises(ValueError):
                    algorithm(["python", "java"], -1)


if __name__ == "__main__":
    unittest.main()
