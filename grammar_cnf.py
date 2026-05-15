import re
from typing import Any, Dict, List, Optional, Set, Tuple, Union

Production = Tuple[str, ...]
Grammar = Dict[str, List[Production]]
SerialGrammar = Dict[str, List[List[str]]]

NONTERMINAL_PATTERN = re.compile(r"^[A-Z]$")
EPSILON_SYMBOL = "ε"
EPSILON_ALIASES = {"ε", "epsilon", "eps", "e", "#", "null", ""}


def _is_nonterminal(token: str) -> bool:
    return bool(NONTERMINAL_PATTERN.fullmatch(token))


def _normalize_token(token: str) -> str:
    stripped = token.strip()
    if stripped in EPSILON_ALIASES or stripped == EPSILON_SYMBOL:
        return EPSILON_SYMBOL
    return stripped


def _is_epsilon_alias(token: str) -> bool:
    return _normalize_token(token) == EPSILON_SYMBOL


def _normalize_production(text: str) -> Production:
    normalized_text = text.strip()
    if not normalized_text:
        return ()
    if " " in normalized_text:
        return tuple(_normalize_token(tok) for tok in normalized_text.split())
    # If all uppercase and length > 1, split into individual characters
    if normalized_text.isupper() and len(normalized_text) > 1:
        return tuple(normalized_text)
    else:
        return (normalized_text,)


def _production_to_str(prod: Union[Production, List[str]]) -> str:
    if not prod:
        return EPSILON_SYMBOL
    return "".join(prod)


def _grammar_to_str(grammar: Union[Grammar, SerialGrammar]) -> str:
    lines: List[str] = []
    for left in sorted(grammar):
        prods = grammar[left]
        rhs = " | ".join(_production_to_str(prod) for prod in prods)
        lines.append(f"{left} -> {rhs}")
    return "\n".join(lines)


def serialize_grammar(grammar: Grammar) -> SerialGrammar:
    return {left: [list(prod) for prod in prods] for left, prods in sorted(grammar.items())}


def format_grammar(grammar: Union[Grammar, SerialGrammar]) -> str:
    return _grammar_to_str(grammar)


def parse_grammar(grammar_text: str) -> Grammar:
    if not grammar_text or not grammar_text.strip():
        raise ValueError("Grammar input is empty.")

    grammar: Grammar = {}
    for raw_line in grammar_text.splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#"):
            continue
        if "->" not in line:
            raise ValueError(f"Invalid grammar line: {line}")
        left, right = line.split("->", 1)
        left = left.strip()
        if not left or not _is_nonterminal(left):
            raise ValueError(f"Invalid nonterminal on left side: {left}")
        alternatives = [alt.strip() for alt in right.split("|")]
        if not alternatives:
            raise ValueError(f"No productions provided for {left}.")

        productions: Set[Production] = set(grammar.get(left, []))
        for alternative in alternatives:
            if _is_epsilon_alias(alternative):
                productions.add(())
            else:
                production = _normalize_production(alternative)
                if not production:
                    productions.add(())
                elif EPSILON_SYMBOL in production:
                    if len(production) == 1:
                        productions.add(())
                    else:
                        raise ValueError(
                            f"Invalid epsilon usage in production: {left} -> {alternative}. "
                            "Epsilon is allowed only as a complete RHS alternative."
                        )
                else:
                    productions.add(production)
        grammar[left] = sorted(productions)

    if not grammar:
        raise ValueError("Grammar input contains no valid productions.")
    return grammar


def validate_grammar(grammar_text: str, start_symbol: Optional[str] = None) -> Tuple[Grammar, str]:
    grammar = parse_grammar(grammar_text)
    nonterminals = set(grammar)

    for left, productions in grammar.items():
        for production in productions:
            for token in production:
                if _is_nonterminal(token) and token not in nonterminals:
                    raise ValueError(f"Undefined nonterminal symbol: {token}")
                if token == EPSILON_SYMBOL and production != ():
                    raise ValueError(f"Invalid epsilon token usage in production: {left} -> {production}")

    if start_symbol:
        if start_symbol not in nonterminals:
            raise ValueError(f"Start symbol {start_symbol} is not defined in the grammar.")
    else:
        start_symbol = next(iter(grammar))
    return grammar, start_symbol


def _fresh_nonterminal(used: Set[str], base: str) -> str:
    index = 1
    candidate = base
    while candidate in used:
        candidate = f"{base}{index}"
        index += 1
    return candidate


def remove_epsilon_productions(grammar: Grammar, start_symbol: str) -> Tuple[Grammar, List[str], str]:
    steps: List[str] = []
    nullable: Set[str] = set()
    changed = True

    while changed:
        changed = False
        for left, productions in grammar.items():
            for production in productions:
                if not production:
                    if left not in nullable:
                        nullable.add(left)
                        changed = True
                elif all(symbol in grammar and symbol in nullable for symbol in production):
                    if left not in nullable:
                        nullable.add(left)
                        changed = True
    steps.append(f"Nullable nonterminals found: {sorted(nullable)}")

    new_grammar: Grammar = {}
    used_nonterminals = set(grammar)
    for left, productions in grammar.items():
        new_productions: Set[Production] = set()
        for production in productions:
            if not production:
                continue

            new_productions.add(production)
            nullable_positions = [i for i, symbol in enumerate(production) if symbol in nullable]
            for mask in range(1 << len(nullable_positions)):
                if mask == 0:
                    continue
                remove_positions = {
                    nullable_positions[j]
                    for j in range(len(nullable_positions))
                    if (mask >> j) & 1
                }
                reduced = tuple(
                    symbol
                    for idx, symbol in enumerate(production)
                    if idx not in remove_positions
                )
                new_productions.add(reduced)

        if () in new_productions:
            new_productions.discard(())
        new_grammar[left] = sorted(new_productions)
        steps.append(f"After epsilon elimination for {left}: {[_production_to_str(p) for p in new_grammar[left]]}")

    new_start = start_symbol
    if start_symbol in nullable:
        # Enforce a single helper-symbol naming style.
        new_start = _fresh_nonterminal(used_nonterminals, "X")
        new_grammar[new_start] = [(start_symbol,), ()]
        steps.append(
            f"Start symbol {start_symbol} is nullable, created new start {new_start} with {new_start} -> {start_symbol} | ε"
        )
    return new_grammar, steps, new_start


def eliminate_unit_productions(grammar: Grammar) -> Tuple[Grammar, List[str]]:
    steps: List[str] = []
    nonterminals = set(grammar)
    unit_closure: Dict[str, Set[str]] = {nt: {nt} for nt in nonterminals}

    changed = True
    while changed:
        changed = False
        for left, productions in grammar.items():
            for production in productions:
                if len(production) == 1 and production[0] in nonterminals:
                    target = production[0]
                    if target not in unit_closure[left]:
                        unit_closure[left].add(target)
                        changed = True
                    for transit in unit_closure[target]:
                        if transit not in unit_closure[left]:
                            unit_closure[left].add(transit)
                            changed = True

    steps.append("Computed unit-production closure for each nonterminal.")
    new_grammar: Grammar = {}

    for left in sorted(nonterminals):
        productions: Set[Production] = set()
        for target in sorted(unit_closure[left]):
            for production in grammar.get(target, []):
                if not (len(production) == 1 and production[0] in nonterminals):
                    productions.add(production)
        new_grammar[left] = sorted(productions)
        steps.append(f"{left} gets productions from units: {[_production_to_str(p) for p in new_grammar[left]]}")

    return new_grammar, steps


def eliminate_left_recursion(grammar: Grammar) -> Tuple[Grammar, List[str]]:
    steps: List[str] = []
    nonterminals = sorted(grammar.keys())
    new_grammar: Grammar = {}

    for i, A in enumerate(nonterminals):
        new_productions: Set[Production] = set()
        
        # Collect productions for A
        for prod in grammar[A]:
            new_productions.add(prod)
        
        # Substitute from previous nonterminals
        for j in range(i):
            B = nonterminals[j]
            new_prods: Set[Production] = set()
            for prod in new_productions:
                if prod and prod[0] == B:
                    # Replace A -> B γ with A -> δ γ for each B -> δ
                    for b_prod in new_grammar[B]:
                        new_prod = b_prod + prod[1:]
                        new_prods.add(new_prod)
                else:
                    new_prods.add(prod)
            new_productions = new_prods
        
        # Now eliminate direct left recursion
        recursive: List[Production] = []
        non_recursive: List[Production] = []
        
        for prod in new_productions:
            if prod and prod[0] == A:
                recursive.append(prod[1:])  # Remove the A
            else:
                non_recursive.append(prod)
        
        if recursive:
            # Create A' 
            A_prime = _fresh_nonterminal(set(new_grammar.keys()) | {A}, f"{A}_prime")
            steps.append(f"Eliminating left recursion for {A}, created {A_prime}")
            
            # A -> non_recursive A'
            for nr in non_recursive:
                new_grammar.setdefault(A, []).append(nr + (A_prime,))
            
            # A' -> recursive A' | ε
            for rec in recursive:
                new_grammar.setdefault(A_prime, []).append(rec + (A_prime,))
            new_grammar[A_prime].append(())
        else:
            # No recursion, just add the productions
            new_grammar[A] = non_recursive
    
    # For nonterminals not processed yet (if any)
    for A in nonterminals:
        if A not in new_grammar:
            new_grammar[A] = grammar[A]
    
    return new_grammar, steps


def remove_non_generating_symbols(grammar: Grammar) -> Tuple[Grammar, List[str]]:
    steps: List[str] = []
    generating: Set[str] = set()
    changed = True

    while changed:
        changed = False
        for left, productions in grammar.items():
            if left in generating:
                continue
            for production in productions:
                if all(symbol not in grammar or symbol in generating for symbol in production):
                    generating.add(left)
                    changed = True
                    break

    steps.append(f"Generating nonterminals: {sorted(generating)}")
    new_grammar: Grammar = {}

    for left, productions in grammar.items():
        if left not in generating:
            continue
        filtered = sorted({production for production in productions if all(symbol not in grammar or symbol in generating for symbol in production)})
        if filtered:
            new_grammar[left] = filtered
            steps.append(f"Kept {left} productions: {[_production_to_str(p) for p in new_grammar[left]]}")

    return new_grammar, steps


def remove_unreachable_symbols(grammar: Grammar, start_symbol: str) -> Tuple[Grammar, List[str]]:
    steps: List[str] = []
    reachable: Set[str] = {start_symbol}
    changed = True

    while changed:
        changed = False
        for left in list(reachable):
            for production in grammar.get(left, []):
                for symbol in production:
                    if symbol in grammar and symbol not in reachable:
                        reachable.add(symbol)
                        changed = True

    steps.append(f"Reachable nonterminals from {start_symbol}: {sorted(reachable)}")
    new_grammar: Grammar = {}

    for left in sorted(grammar):
        if left not in reachable:
            continue
        new_grammar[left] = grammar[left]
        steps.append(f"Retained {left} with productions: {[_production_to_str(p) for p in new_grammar[left]]}")

    return new_grammar, steps


def _convert_to_cnf(grammar: Grammar, start_symbol: str) -> Tuple[Grammar, List[str]]:
    steps: List[str] = []
    current = {left: list(productions) for left, productions in grammar.items()}
    nonterminals: Set[str] = set(current)
    terminal_mapping: Dict[str, str] = {}

    for left, productions in list(current.items()):
        new_productions: Set[Production] = set()
        for production in productions:
            if len(production) >= 2:
                replacement: List[str] = []
                for symbol in production:
                    if symbol not in current and symbol not in terminal_mapping:
                        # Enforce a single helper-symbol naming style.
                        mapped = _fresh_nonterminal(nonterminals, "X")
                        terminal_mapping[symbol] = mapped
                        nonterminals.add(mapped)
                        current[mapped] = [(symbol,)]
                        steps.append(f"Created terminal helper {mapped} -> {symbol}")
                    replacement.append(terminal_mapping.get(symbol, symbol))
                new_productions.add(tuple(replacement))
            else:
                new_productions.add(production)
        current[left] = sorted(new_productions)

    final_grammar: Grammar = {}
    for left, productions in list(current.items()):
        result_productions: Set[Production] = set()
        for production in productions:
            if len(production) <= 2:
                result_productions.add(production)
                continue
            parts = list(production)
            while len(parts) > 2:
                first, second, *rest = parts
                new_nonterminal = _fresh_nonterminal(nonterminals, "X")
                nonterminals.add(new_nonterminal)
                final_grammar.setdefault(new_nonterminal, []).append((first, second))
                steps.append(f"Created auxiliary {new_nonterminal} -> {first}{second}")
                parts = [new_nonterminal] + rest
            result_productions.add(tuple(parts))
        final_grammar.setdefault(left, []).extend(sorted(result_productions))

    for left, productions in list(final_grammar.items()):
        final_grammar[left] = sorted(set(productions))

    steps.append("Converted all long productions into binary CNF form.")
    return final_grammar, steps


def convert_to_cnf_with_history(grammar_text: str, start_symbol: Optional[str] = None) -> Dict[str, Any]:
    grammar, start_symbol = validate_grammar(grammar_text, start_symbol)
    history: Dict[str, Any] = {
        "original": serialize_grammar(grammar),
        "after_epsilon": {},
        "after_unit": {},
        "after_left_rec": {},
        "after_epsilon2": {},
        "after_unit2": {},
        "after_useless": {},
        "final_cnf": {},
        "trace": [],
    }

    epsilon_grammar, epsilon_steps, new_start = remove_epsilon_productions(grammar, start_symbol)
    history["after_epsilon"] = serialize_grammar(epsilon_grammar)
    history["trace"].extend(["Epsilon elimination: " + step for step in epsilon_steps])

    unit_grammar, unit_steps = eliminate_unit_productions(epsilon_grammar)
    history["after_unit"] = serialize_grammar(unit_grammar)
    history["trace"].extend(["Unit production elimination: " + step for step in unit_steps])

    left_rec_grammar, left_rec_steps = eliminate_left_recursion(unit_grammar)
    history["after_left_rec"] = serialize_grammar(left_rec_grammar)
    history["trace"].extend(["Left recursion elimination: " + step for step in left_rec_steps])

    # Eliminate any new epsilon productions introduced by left recursion elimination
    epsilon2_grammar, epsilon2_steps, new_start2 = remove_epsilon_productions(left_rec_grammar, new_start)
    history["after_epsilon2"] = serialize_grammar(epsilon2_grammar)
    history["trace"].extend(["Epsilon elimination (after left rec): " + step for step in epsilon2_steps])

    # Eliminate any new unit productions
    unit2_grammar, unit2_steps = eliminate_unit_productions(epsilon2_grammar)
    history["after_unit2"] = serialize_grammar(unit2_grammar)
    history["trace"].extend(["Unit production elimination (after left rec): " + step for step in unit2_steps])

    useful_grammar, generating_steps = remove_non_generating_symbols(unit2_grammar)
    reachable_grammar, reachable_steps = remove_unreachable_symbols(useful_grammar, new_start2)
    history["after_useless"] = serialize_grammar(reachable_grammar)
    history["trace"].extend(["Non-generating removal: " + step for step in generating_steps])
    history["trace"].extend(["Unreachable removal: " + step for step in reachable_steps])

    final_grammar, cnf_steps = _convert_to_cnf(reachable_grammar, new_start2)
    history["final_cnf"] = serialize_grammar(final_grammar)
    history["trace"].extend(["CNF conversion: " + step for step in cnf_steps])
    return history


def get_cnf_for_backend(grammar_text: str, start_symbol: Optional[str] = None) -> SerialGrammar:
    history = convert_to_cnf_with_history(grammar_text, start_symbol)
    return history["final_cnf"]


def grammar_to_string(grammar: Union[Grammar, SerialGrammar]) -> str:
    return _grammar_to_str(grammar)


if __name__ == "__main__":
    sample = """
S -> AB | a
A -> BC | b
B -> b | ε
C -> c
"""
    result = convert_to_cnf_with_history(sample, start_symbol="S")
    print("Original grammar:")
    print(format_grammar({k: [tuple(prod) for prod in v] for k, v in result["original"].items()}))
    print("\nFinal CNF grammar:")
    print(format_grammar({k: [tuple(prod) for prod in v] for k, v in result["final_cnf"].items()}))
    print("\nTrace:")
    for line in result["trace"]:
        print(line)
