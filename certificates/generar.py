#!/usr/bin/env python3
"""Genera el certificado en PDF a partir de la plantilla LaTeX.

Uso:
  python certificates/generar.py \\
    --nombre "Nombre de la persona" \\
    --curso "Nombre del curso" \\
    --calificacion "9.0" \\
    --serie "CAL-2026-000001"
"""

from __future__ import annotations

import argparse
import os
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent


def latex_text(value: str) -> str:
    escaped = []
    for char in value:
        if char in "\\{}$&#_%":
            escaped.append("\\" + char)
        elif char == "~":
            escaped.append(r"\textasciitilde{}")
        elif char == "^":
            escaped.append(r"\textasciicircum{}")
        else:
            escaped.append(char)
    return "".join(escaped)


def write_data(nombre: str, curso: str, calificacion: str, serie: str) -> None:
    body = "\n".join(
        [
            f"\\renewcommand{{\\Nombre}}{{{latex_text(nombre)}}}",
            f"\\renewcommand{{\\Curso}}{{{latex_text(curso)}}}",
            f"\\renewcommand{{\\Calificacion}}{{{latex_text(calificacion)}}}",
            f"\\renewcommand{{\\Serie}}{{{latex_text(serie)}}}",
            "",
        ]
    )
    (ROOT / "datos.tex").write_text(body, encoding="utf-8")


def main() -> int:
    parser = argparse.ArgumentParser(description="Genera el certificado CALMECAC en PDF.")
    parser.add_argument("--nombre", required=True, help="Nombre de quien recibe el certificado")
    parser.add_argument("--curso", required=True, help="Nombre del curso")
    parser.add_argument("--calificacion", required=True, help="Calificación que se imprime")
    parser.add_argument("--serie", required=True, help="Número de serie de la certificación")
    args = parser.parse_args()

    if (
        not args.nombre.strip()
        or not args.curso.strip()
        or not args.calificacion.strip()
        or not args.serie.strip()
    ):
        print("Nombre, curso, calificación y número de serie son obligatorios.", file=sys.stderr)
        return 1

    write_data(
        args.nombre.strip(),
        args.curso.strip(),
        args.calificacion.strip(),
        args.serie.strip(),
    )
    cache = ROOT / ".tex-cache"
    cache.mkdir(exist_ok=True)
    env = os.environ.copy()
    env["TEXMFVAR"] = str(cache)
    env["TEXMFHOME"] = str(cache)
    command = [
        "lualatex",
        "-interaction=nonstopmode",
        "-halt-on-error",
        "plantilla.tex",
    ]
    for _ in range(2):
        completed = subprocess.run(command, cwd=ROOT, check=False, env=env)
        if completed.returncode != 0:
            print(
                "No se pudo compilar el certificado. Revisa certificates/plantilla.log.",
                file=sys.stderr,
            )
            return completed.returncode

    pdf = ROOT / "plantilla.pdf"
    print(pdf)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
