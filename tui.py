from textual.app import App
from textual.containers import Horizontal, Vertical
from textual.widgets import Header, Footer, Input, Button, DataTable, Static
from rich.text import Text

from main import algorithms

class SearchScope(App):
    TITLE = "SearchScope | Top-K Analyzer"
    SUB_TITLE = "Case Study 66 - DSA II"
    BINDINGS = [("ctrl+q", "quit", "Exit")]

    CSS = """
    Screen {
        padding: 0 2;
    }

    #controls {
        height: 3;
    }

    #k {
        width: 1fr;
    }

    #tables {
        height: 1fr;
    }

    Vertical {
        width: 1fr;
        margin: 1;
    }

    DataTable {
        height: 1fr;
        border: round #2ECC71;
    }

    #status {
        height: 3;
        padding: 1;
        color: #2ECC71;
    }
    """

    def compose(self):
        yield Header()
        yield Input(placeholder="Enter comma-separated search terms", id="terms")

        with Horizontal(id="controls"):
            yield Input(placeholder="Enter K", id="k")
            yield Button("Analyze", variant="success")

        with Horizontal(id="tables"):
            with Vertical():
                yield Static("TOP-K RESULTS")
                yield DataTable(id="ranking")

            with Vertical():
                yield Static("ALGORITHM VALIDATION")
                yield DataTable(id="validation")

        yield Static("Enter search terms to begin.", id="status")
        yield Footer()

    def on_mount(self):
        self.query_one("#ranking", DataTable).add_columns(
            "Rank", "Search Term", "Frequency"
        )

        self.query_one("#validation", DataTable).add_columns(
            "Algorithm", "Status"
        )

    def on_button_pressed(self):
        terms = self.query_one("#terms", Input).value.split(",")
        ranking = self.query_one("#ranking", DataTable)
        validation = self.query_one("#validation", DataTable)
        status = self.query_one("#status", Static)

        ranking.clear()
        validation.clear()

        try:
            k = int(self.query_one("#k", Input).value)
            if k < 0:
                raise ValueError
        except ValueError:
            status.update("[red]Please enter a valid non-negative K.[/red]")
            return

        results = {
            name: algorithm(terms, k)
            for name, algorithm in algorithms.items()
        }

        expected = results["Brute Force"]

        for rank, (term, count) in enumerate(expected, 1):
            ranking.add_row(str(rank), Text(term), str(count))

        for name, result in results.items():
            match = result == expected
            validation.add_row(
                name,
                Text("MATCH" if match else "MISMATCH",
                     style="green" if match else "red")
            )

        if all(result == expected for result in results.values()):
            status.update("All four algorithms returned identical results.")
        else:
            status.update("[red]Algorithm results do not match.[/red]")


if __name__ == "__main__":
    SearchScope().run()