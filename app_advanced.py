# Advanced Flask backend for CompileKit

from pathlib import Path
from typing import Any, Dict, List, Tuple, Optional

from flask import Flask, jsonify, request, send_from_directory
from flask_cors import CORS

from cyk_parser import cyk_parse, tokenize_input
from grammar_cnf import (
    convert_to_cnf_with_history,
    parse_grammar,
    format_grammar,
    get_cnf_for_backend,
)

Production = Tuple[str, ...]
Grammar = Dict[str, List[Production]]

app = Flask(__name__, static_folder=".", static_url_path="")
CORS(app)


# ===== UTILITIES =====
def normalize_grammar_text(raw_grammar: Any) -> str:
    """Convert grammar from various formats to text."""
    if isinstance(raw_grammar, str):
        return raw_grammar.strip()
    if isinstance(raw_grammar, dict):
        lines = []
        for left in sorted(raw_grammar.keys()):
            prods = raw_grammar[left]
            rhs_parts = []
            for prod in prods:
                if isinstance(prod, (list, tuple)):
                    if len(prod) == 0:
                        rhs_parts.append("ε")
                    else:
                        rhs_parts.append(" ".join(prod))
                else:
                    rhs_parts.append(str(prod))
            lines.append(f"{left} -> {' | '.join(rhs_parts)}")
        return "\n".join(lines)
    return str(raw_grammar)


def serialize_grammar_dict(grammar: Grammar) -> Dict[str, List[List[str]]]:
    """Convert internal grammar format to JSON-serializable format."""
    result = {}
    for left in sorted(grammar.keys()):
        result[left] = [list(prod) for prod in grammar[left]]
    return result


def resolve_actual_start_symbol(cnf_grammar: Grammar, start_symbol: str) -> str:
    """Resolve actual start symbol after nullable-start transformation."""
    if start_symbol in cnf_grammar:
        return start_symbol

    # Legacy naming support.
    legacy = f"{start_symbol}_start"
    if legacy in cnf_grammar:
        return legacy

    # Generic fallback: select a nonterminal that derives original start symbol.
    target = (start_symbol,)
    for left, prods in cnf_grammar.items():
        if target in prods:
            return left

    return start_symbol


# ===== ROUTES =====
@app.route("/", methods=["GET"])
def home():
    """Serve the advanced UI."""
    base_dir = Path(__file__).resolve().parent
    index_path = base_dir / "index_advanced.html"
    if index_path.exists():
        return send_from_directory(base_dir, "index_advanced.html")
    return jsonify({"message": "CompileKit - Advanced Grammar Toolkit"})


@app.route("/<path:filename>", methods=["GET"])
def static_files(filename: str):
    """Serve static files (CSS, JS)."""
    base_dir = Path(__file__).resolve().parent
    allowed = {
        "style_advanced.css",
        "script_advanced.js",
        "style.css",
        "script.js",
        "index.html",
        "index_advanced.html",
    }
    
    if filename in allowed:
        file_path = base_dir / filename
        if file_path.exists():
            return send_from_directory(base_dir, filename)
    
    return jsonify({"error": "File not found"}), 404


@app.route("/convert", methods=["POST"])
def convert():
    """Convert CFG to CNF with full transformation history."""
    try:
        payload = request.get_json(silent=True)
        if not payload:
            return jsonify({"error": "Request body must be valid JSON"}), 400

        grammar_input = payload.get("grammar", "").strip()
        start_symbol = payload.get("start_symbol", "S").strip()

        if not grammar_input:
            return jsonify({"error": "Grammar is required"}), 400

        if not start_symbol:
            return jsonify({"error": "Start symbol is required"}), 400

        # Perform full conversion with history
        result = convert_to_cnf_with_history(grammar_input, start_symbol)

        return jsonify({
            "success": True,
            "original": result["original"],
            "after_epsilon": result["after_epsilon"],
            "after_unit": result["after_unit"],
            "after_left_rec": result["after_left_rec"],
            "after_epsilon2": result["after_epsilon2"],
            "after_unit2": result["after_unit2"],
            "after_useless": result["after_useless"],
            "final_cnf": result["final_cnf"],
            "trace": result["trace"],
        })

    except ValueError as e:
        return jsonify({"error": str(e)}), 400
    except Exception as e:
        return jsonify({"error": f"Server error: {str(e)}"}), 500


@app.route("/parse", methods=["POST"])
def parse():
    """Parse input string using CYK algorithm."""
    try:
        payload = request.get_json(silent=True)
        if not payload:
            return jsonify({"error": "Request body must be valid JSON"}), 400

        grammar_input = payload.get("grammar", "").strip()
        input_string = payload.get("input", "").strip()
        start_symbol = payload.get("start_symbol", "S").strip()

        if not grammar_input:
            return jsonify({"error": "Grammar is required"}), 400

        if input_string == "":
            return jsonify({"error": "Input string is required"}), 400

        # Convert CFG to CNF
        cnf_result = convert_to_cnf_with_history(grammar_input, start_symbol)
        cnf_dict = cnf_result["final_cnf"]

        # Convert to internal grammar format
        cnf_grammar: Grammar = {}
        for left, prods in cnf_dict.items():
            cnf_grammar[left] = [tuple(prod) for prod in prods]

        # Resolve start symbol (might be renamed after epsilon removal)
        actual_start = resolve_actual_start_symbol(cnf_grammar, start_symbol)

        # Tokenize input
        tokens = tokenize_input(input_string)

        # Run CYK parsing
        accepted, table = cyk_parse(cnf_grammar, tokens, start_symbol=actual_start)

        return jsonify({
            "success": True,
            "accepted": accepted,
            "table": table,
            "input_tokens": tokens,
            "cnf_grammar": cnf_dict,
            "actual_start": actual_start,
        })

    except ValueError as e:
        return jsonify({"error": str(e)}), 400
    except Exception as e:
        return jsonify({"error": f"Server error: {str(e)}"}), 500


@app.route("/analyze", methods=["POST"])
def analyze_compat():
    """Compatibility route for simple frontend expecting /analyze output shape."""
    try:
        payload = request.get_json(silent=True)
        if not payload:
            return jsonify({"error": "Request body must be valid JSON"}), 400

        grammar_input = normalize_grammar_text(payload.get("grammar", "")).strip()
        input_string = str(payload.get("input", payload.get("string", ""))).strip()
        start_symbol = str(payload.get("start_symbol", "S")).strip() or "S"

        if not grammar_input:
            return jsonify({"error": "Grammar is required"}), 400

        cnf_result = convert_to_cnf_with_history(grammar_input, start_symbol)
        cnf_dict = cnf_result["final_cnf"]

        cnf_grammar: Grammar = {}
        for left, prods in cnf_dict.items():
            cnf_grammar[left] = [tuple(prod) for prod in prods]

        actual_start = resolve_actual_start_symbol(cnf_grammar, start_symbol)

        tokens = tokenize_input(input_string)
        accepted, table = cyk_parse(cnf_grammar, tokens, start_symbol=actual_start)

        return jsonify({
            "cnf": cnf_dict,
            "accepted": accepted,
            "table": table,
        })

    except ValueError as e:
        return jsonify({"error": str(e)}), 400
    except Exception as e:
        return jsonify({"error": f"Server error: {str(e)}"}), 500


@app.route("/validate", methods=["POST"])
def validate():
    """Validate grammar format without conversion."""
    try:
        payload = request.get_json(silent=True)
        if not payload:
            return jsonify({"error": "Request body must be valid JSON"}), 400

        grammar_input = payload.get("grammar", "").strip()
        
        if not grammar_input:
            return jsonify({"error": "Grammar is required"}), 400

        grammar = parse_grammar(grammar_input)
        
        return jsonify({
            "success": True,
            "valid": True,
            "nonterminals": list(grammar.keys()),
            "rule_count": sum(len(prods) for prods in grammar.values()),
        })

    except ValueError as e:
        return jsonify({
            "success": True,
            "valid": False,
            "error": str(e),
        })
    except Exception as e:
        return jsonify({"error": f"Server error: {str(e)}"}), 500


@app.route("/stats", methods=["POST"])
def stats():
    """Get statistics about a grammar."""
    try:
        payload = request.get_json(silent=True)
        if not payload:
            return jsonify({"error": "Request body must be valid JSON"}), 400

        grammar_input = payload.get("grammar", "").strip()
        
        if not grammar_input:
            return jsonify({"error": "Grammar is required"}), 400

        grammar = parse_grammar(grammar_input)
        nonterminals = set(grammar.keys())
        terminals = set()

        for left, prods in grammar.items():
            for prod in prods:
                for symbol in prod:
                    if symbol not in nonterminals:
                        terminals.add(symbol)

        return jsonify({
            "success": True,
            "nonterminals": sorted(nonterminals),
            "terminals": sorted(terminals),
            "total_rules": sum(len(prods) for prods in grammar.values()),
            "total_nonterminals": len(nonterminals),
            "total_terminals": len(terminals),
        })

    except ValueError as e:
        return jsonify({"error": str(e)}), 400
    except Exception as e:
        return jsonify({"error": f"Server error: {str(e)}"}), 500


@app.route("/format", methods=["POST"])
def format_endpoint():
    """Format a grammar for display."""
    try:
        payload = request.get_json(silent=True)
        if not payload:
            return jsonify({"error": "Request body must be valid JSON"}), 400

        grammar_input = payload.get("grammar", "").strip()
        
        if not grammar_input:
            return jsonify({"error": "Grammar is required"}), 400

        grammar = parse_grammar(grammar_input)
        formatted = format_grammar(grammar)

        return jsonify({
            "success": True,
            "formatted": formatted,
        })

    except ValueError as e:
        return jsonify({"error": str(e)}), 400
    except Exception as e:
        return jsonify({"error": f"Server error: {str(e)}"}), 500


@app.route("/health", methods=["GET"])
def health():
    """Health check endpoint."""
    return jsonify({
        "status": "ok",
        "service": "CompileKit",
        "version": "2.0",
    })


# ===== ERROR HANDLERS =====
@app.errorhandler(404)
def not_found(error):
    return jsonify({"error": "Endpoint not found"}), 404


@app.errorhandler(500)
def internal_error(error):
    return jsonify({"error": "Internal server error"}), 500


if __name__ == "__main__":
    print("=" * 70)
    print("CompileKit - Advanced Grammar Compiler Toolkit v2.0")
    print("=" * 70)
    print("\nStarting Flask server...")
    print("Open your browser to: http://localhost:5000")
    print("\nAvailable endpoints:")
    print("  POST /convert   - Convert CFG to CNF with transformation history")
    print("  POST /parse     - Parse input string using CYK algorithm")
    print("  POST /validate  - Validate grammar format")
    print("  POST /stats     - Get grammar statistics")
    print("  POST /format    - Format grammar for display")
    print("  GET  /health    - Health check")
    print("\nPress Ctrl+C to stop the server")
    print("=" * 70 + "\n")
    
    app.run(debug=True, host="127.0.0.1", port=5000)
