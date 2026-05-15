from collections import defaultdict
from typing import Dict, List, Set, Tuple

Production = Tuple[str, ...]
Grammar = Dict[str, List[Production]]


def validate_cnf(grammar: Grammar, start_symbol: str = "S") -> None:
    """Validate grammar shape required by CYK: A->a or A->BC, with epsilon allowed for start."""
    if not grammar:
        raise ValueError("CNF grammar is empty.")

    nonterminals = set(grammar.keys())
    for left, productions in grammar.items():
        if not productions:
            raise ValueError(f"Nonterminal {left} has no productions.")
        for prod in productions:
            if len(prod) == 0:
                if left == start_symbol:
                    continue  # Allow epsilon for start symbol
                else:
                    raise ValueError(f"Epsilon production not allowed for non-start symbol {left}")
            if len(prod) == 1:
                continue
            if len(prod) == 2 and prod[0] in nonterminals and prod[1] in nonterminals:
                continue
            raise ValueError(
                "Invalid CNF production. Expected A->a or A->BC, got "
                f"{left} -> {' '.join(prod)}"
            )


def tokenize_input(input_string: str) -> List[str]:
    """Tokenize input as space-separated symbols if present, else by character."""
    if input_string is None:
        raise ValueError("Input string is required.")
    if not isinstance(input_string, str):
        raise ValueError("Input must be a string.")

    stripped = input_string.strip()
    if stripped == "":
        return []
    if " " in stripped:
        return [token for token in stripped.split() if token]
    return list(stripped)


def cyk_parse(grammar: Grammar, input_tokens: List[str], start_symbol: str = "S") -> Tuple[bool, List[List[List[str]]]]:
    """Run CYK on CNF grammar and return acceptance with full table."""
    validate_cnf(grammar, start_symbol)

    n = len(input_tokens)
    if n == 0:
        accepts_empty = any(len(prod) == 0 for prod in grammar.get(start_symbol, []))
        return accepts_empty, []

    terminal_to_vars: Dict[str, Set[str]] = defaultdict(set)
    binary_to_vars: Dict[Tuple[str, str], Set[str]] = defaultdict(set)

    for left, productions in grammar.items():
        for prod in productions:
            if len(prod) == 1:
                terminal_to_vars[prod[0]].add(left)
            elif len(prod) == 2:
                binary_to_vars[(prod[0], prod[1])].add(left)

    table: List[List[Set[str]]] = [[set() for _ in range(n)] for _ in range(n)]

    for i, token in enumerate(input_tokens):
        table[i][i].update(terminal_to_vars.get(token, set()))

    for span in range(2, n + 1):
        for i in range(0, n - span + 1):
            j = i + span - 1
            for split in range(i, j):
                left_cell = table[i][split]
                right_cell = table[split + 1][j]
                if not left_cell or not right_cell:
                    continue
                for b in left_cell:
                    for c in right_cell:
                        table[i][j].update(binary_to_vars.get((b, c), set()))

    accepted = start_symbol in table[0][n - 1]
    json_table: List[List[List[str]]] = [[[] for _ in range(n)] for _ in range(n)]
    for i in range(n):
        for j in range(n):
            json_table[i][j] = sorted(table[i][j])

    return accepted, json_table


def grammar_to_json(grammar: Grammar) -> Dict[str, List[List[str]]]:
    """Convert tuple-based grammar into JSON-serializable list structure."""
    result: Dict[str, List[List[str]]] = {}
    for left, productions in grammar.items():
        result[left] = [list(prod) for prod in sorted(set(productions))]
    return result
