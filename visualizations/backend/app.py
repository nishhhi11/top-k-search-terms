
import csv
import sys
from pathlib import Path

from flask import Flask, jsonify, request
from flask_cors import CORS

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT))

from algorithms.brute_force import brute_force_top_k
from algorithms.full_sorting import full_sorting_top_k
from algorithms.quickselect import quickselect_top_k
from algorithms.min_heap import min_heap_top_k

app = Flask(__name__)
CORS(app, resources={r"/api/*": {"origins": "http://localhost:5173"}})

algorithms = {
    "Brute Force": brute_force_top_k,
    "Full Sorting": full_sorting_top_k,
    "Quickselect": quickselect_top_k,
    "Bounded Min-Heap": min_heap_top_k
}


@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({"status": "running"})


@app.route("/api/top-k", methods=["POST"])
def get_top_k():
    data = request.get_json(silent=True) or {}

    terms = data.get("terms")
    k = data.get("k")

    if not isinstance(terms, list) or not all(
        isinstance(term, str) for term in terms
    ):
        return jsonify({"error": "Terms must be a list of strings"}), 400

    if isinstance(k, bool) or not isinstance(k, int) or k < 0:
        return jsonify({"error": "K must be a non-negative integer"}), 400

    results = {}

    try:
        for name, algorithm in algorithms.items():
            results[name] = algorithm(terms, k)

        return jsonify({
            "results": results,
            "total_terms": len(terms)
        })

    except Exception as error:
        return jsonify({"error": str(error)}), 500


@app.route("/api/benchmarks", methods=["GET"])
def get_benchmarks():
    file = ROOT / "benchmarks" / "results" / "experiment_results.csv"

    if not file.exists():
        return jsonify({"error": "Benchmark results not found"}), 404

    with file.open("r", newline="") as f:
        results = list(csv.DictReader(f))

    return jsonify({"results": results})


if __name__ == "__main__":
    app.run(debug=True, port=5000)
