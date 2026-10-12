#!/usr/bin/env python3
"""Convierte los markdown de Piensa como un CFO al formato del lector."""

from __future__ import annotations

import re
import shutil
from pathlib import Path

import yaml

ROOT = Path("Cursos/Curso CALMECAC CFO Markdowns")
DEST = Path("content/courses/piensa-como-un-cfo")

UNITS = [
    {
        "slug": "01-mindset",
        "order": 1,
        "title": "El mindset del CFO y la creación de valor",
        "summary": "Del registro contable a la decisión: ROIC, WACC y la lectura directiva de los estados.",
        "files": [
            "m_dulo_1_1_de_contador_a_estratega.md",
            "m_dulo_1_2_entendiendo_la_creaci_n_de_valor (1).md",
            "m_dulo_1_3_lectura_de_estados_financieros_con_ojos_de_director.md",
            "examen_parcial_unidad_1.md",
        ],
    },
    {
        "slug": "02-inversion",
        "order": 2,
        "title": "Estrategia de inversión y presupuesto de capital",
        "summary": "Qué proyecto se financia, cómo se lee el VAN y la TIR, y cuándo comprar otra empresa.",
        "files": [
            "m_dulo_2_1_presupuesto_de_capital.md",
            "m_dulo_2_2_van_y_tir_en_la_vida_real.md",
            "m_dulo_2_3_an_lisis_de_escenarios_y_sensibilidad.md",
            "m_dulo_2_4_fusi_n_y_adquisici_n_m_a_b_sica.md",
            "ExamenParcial_UNIDAD2_CFO_CALMECAC.md",
        ],
    },
    {
        "slug": "03-financiamiento",
        "order": 3,
        "title": "Financiamiento, deuda y liquidez",
        "summary": "Estructura de capital, apalancamiento, capital de trabajo y dividendos.",
        "files": [
            "MODULO3_1_CFO_MARKDOWN_CALMECAC.md",
            "Modulo3.2CFOCALMECAC.md",
            "MODULO 3.3 CFO CALMECAC.md",
            "Modulo3.4_CALMECAC_CFO.md",
            "ExamenParcial3_CFO_CALMECAC.md",
        ],
    },
    {
        "slug": "04-riesgos",
        "order": 4,
        "title": "Gestión de riesgos y finanzas conductuales",
        "summary": "Ciclos, sesgos del directivo y cómo se presentan los números a quien no es financiero.",
        "files": [
            "Modulo4_2_CFO_CALMECAC_MARKDOWN.md",
            "Modulo4_3_CFO_CALMECAC.md",
            "MODULO_4_4_CFO_CALMECAC.md",
            "Examen_ParcialUNIDAD4_CFO_CALMECAC.md",
            "EXAMEN_FINAL_CFO_CALMECAC.md",
        ],
    },
]

QUESTION_RE = re.compile(
    r"(?m)^\*\*(?:Pregunta\s+)?(\d+)\s*[\.:]\*\*\s*(.*)$|^\*\*(?:Pregunta\s+)?(\d+)\s*[\.:]\s*(.+?)\*\*\s*$"
)
CHOICE_RE = re.compile(r"(?m)^([a-d])\)\s+(.+)$")
CITE_RE = re.compile(r"\\?\[cite:\s*\d+\\?\]")

# El módulo 3.4 trae la clave incompleta: la pregunta 2 se corta en una sola opción.
MANUAL_ANSWERS = {
    "Modulo3.4_CALMECAC_CFO.md": {
        1: (
            "b",
            "Solo se retienen utilidades si el ROIC supera lo que el accionista obtendría por su cuenta.",
        )
    },
    "EXAMEN_FINAL_CFO_CALMECAC.md": {
        3: (
            "b",
            "El CFO exige una sola fuente de datos, legible para cada área, sin compilaciones manuales.",
        )
    },
}


def clean(text: str) -> str:
    text = CITE_RE.sub("", text)
    text = text.replace(r"\$", "$")
    text = re.sub(r"[ \t]+\n", "\n", text)
    text = re.sub(r"\n{3,}", "\n\n", text)
    return text.strip()


def slugify(title: str) -> str:
    text = title.lower()
    text = (
        text.replace("á", "a")
        .replace("é", "e")
        .replace("í", "i")
        .replace("ó", "o")
        .replace("ú", "u")
        .replace("ñ", "n")
        .replace("ü", "u")
    )
    text = re.sub(r"[^a-z0-9]+", "-", text).strip("-")
    return text[:48].strip("-") or "modulo"


def parse_answers(text: str) -> dict[int, tuple[str, str]]:
    found: dict[int, tuple[str, str]] = {}
    grouped = re.search(
        r"Respuestas correctas:\s*(.+)",
        text,
        flags=re.IGNORECASE,
    )
    if grouped:
        for number, letter in re.findall(r"(\d+)\s*[-:]\s*([a-dA-D])", grouped.group(1)):
            found[int(number)] = (letter.lower(), "")
    pipe = re.search(r"\*Respuestas:\s*(.+)\*", text)
    if pipe:
        for number, letter in re.findall(r"(\d+)\s*\.\s*\(([a-dA-D])\)", pipe.group(1)):
            found[int(number)] = (letter.lower(), "")
    for number, letter, note in re.findall(
        r"(?m)^\*\s*(\d+)\s*:\s*([a-dA-D])\s*(?:\((.*)\))?",
        text,
    ):
        found[int(number)] = (letter.lower(), clean(note or ""))
    return found


def parse_questions(text: str, filename: str = "") -> tuple[str, list[dict]]:
    answers = parse_answers(text)
    # Quita la clave del texto que verá el alumno.
    visible = re.sub(r"(?s)\n+### Clave de Respuestas.*", "", text)
    visible = re.sub(r"(?m)^\*\(?Respuestas.*$", "", visible)
    visible = re.sub(r"(?m)^\*Respuesta correcta:.*$", "", visible)
    visible = re.sub(r"(?m)^\*\s*\d+\s*:\s*[a-dA-D].*$", "", visible)

    raw_matches = list(QUESTION_RE.finditer(text))
    raw_by_number: dict[int, str] = {}
    for raw_index, raw_match in enumerate(raw_matches):
        raw_number = int(raw_match.group(1) or raw_match.group(3))
        raw_end = raw_matches[raw_index + 1].start() if raw_index + 1 < len(raw_matches) else len(text)
        raw_by_number[raw_number] = text[raw_match.start() : raw_end]

    matches = list(QUESTION_RE.finditer(visible))
    if not matches:
        return clean(visible), []

    before = visible[: matches[0].start()]
    # En los exámenes, el caso va pegado a su pregunta. En las lecturas, el texto queda arriba.
    exam_style = "Pregunta" in visible[: matches[0].end() + 20] or "### Caso" in before or "### Caso" in visible
    if exam_style:
        case_split = re.split(r"(?m)^###\s+", before, maxsplit=1)
        reading = clean(case_split[0])
        carried = clean(case_split[1]) if len(case_split) > 1 else ""
        if carried:
            carried = carried
    else:
        reading = clean(before)
        carried = ""
    questions = []
    for index, match in enumerate(matches):
        number = int(match.group(1) or match.group(3))
        end = matches[index + 1].start() if index + 1 < len(matches) else len(visible)
        chunk = visible[match.end() : end]
        prompt = clean(match.group(2) or match.group(4) or "")
        choice_matches = list(CHOICE_RE.finditer(chunk))
        choices = [clean(choice.group(2)) for choice in choice_matches]
        if choice_matches:
            preamble = clean(chunk[: choice_matches[0].start()])
            tail = clean(chunk[choice_matches[-1].end() :])
        else:
            preamble = ""
            tail = ""
        if preamble:
            prompt = f"{preamble}\n\n{prompt}"
        if carried:
            prompt = f"{carried}\n\n{prompt}"
        prompt = re.sub(r"(?m)^---\s*$", "", prompt)
        prompt = re.sub(r"(?m)^#+\s+", "", prompt)
        prompt = clean(prompt)
        carried = tail
        if len(choices) < 2:
            continue
        letter = ""
        explanation = ""
        manual = MANUAL_ANSWERS.get(filename, {})
        local_answer = re.search(
            r"Respuesta correcta:\s*([a-dA-D])",
            raw_by_number.get(number, ""),
        )
        if number in answers:
            letter, explanation = answers[number]
        elif number in manual:
            letter, explanation = manual[number]
        elif local_answer:
            letter = local_answer.group(1).lower()
        if not letter:
            raise SystemExit(f"Sin respuesta para la pregunta {number}: {prompt[:80]}")
        answer = ord(letter) - ord("a")
        if answer >= len(choices):
            raise SystemExit(f"La respuesta {letter} no existe en la pregunta {number}")
        questions.append(
            {
                "id": f"p{number}",
                "prompt": prompt,
                "choices": choices,
                "answer": answer,
                "explanation": explanation or "La opción correcta es la que sostiene el criterio del módulo.",
            }
        )
    return reading, questions


def title_from(text: str, fallback: str) -> str:
    match = re.search(r"(?m)^#\s+(.+)$", text)
    title = match.group(1) if match else fallback
    title = re.sub(r"^M[oó]dulo\s+\d+(?:\.\d+)?\s*:\s*", "", title, flags=re.IGNORECASE)
    title = re.sub(r"^Examen(?:\s+Parcial)?(?:\s+Unidad\s+\d+)?\s*:\s*", "", title, flags=re.IGNORECASE)
    title = re.sub(r"^EXAMEN FINAL DEL CURSO:\s*", "", title, flags=re.IGNORECASE)
    return clean(title).strip('"')


def write_module(path: Path, title: str, summary: str, order: int, minutes: int, body: str) -> None:
    header = {
        "title": title,
        "summary": summary,
        "durationMinutes": minutes,
        "order": order,
    }
    path.write_text(
        "---\n" + yaml.safe_dump(header, allow_unicode=True, sort_keys=False) + "---\n\n" + body.strip() + "\n",
        encoding="utf-8",
    )


def main() -> None:
    if DEST.exists():
        shutil.rmtree(DEST)
    intro = clean((ROOT / "introducci_n_al_curso_piensa_como_un_cfo (1).md").read_text(encoding="utf-8"))
    intro = re.sub(r"(?s)\n## ⚖️ Metodología y Criterios de Evaluación.*", "", intro).strip()
    course = {
        "title": "Piensa como un CFO: Estrategia y Toma de Decisiones",
        "summary": "Pasar de hacer números a tomar decisiones directivas: qué proyecto vale, cómo se financia y qué riesgo se acepta.",
        "level": "Certificación",
        "format": "Certificación gratuita",
    }
    DEST.mkdir(parents=True)
    (DEST / "course.md").write_text(
        "---\n"
        + yaml.safe_dump(course, allow_unicode=True, sort_keys=False)
        + "---\n\n"
        + intro
        + "\n\nPara que el avance quede en tu cuenta, entra antes de empezar. "
        + "Cada examen muestra una pregunta, dura 45 segundos y se cierra si sales de la página tres veces. "
        + "Las reglas están en [Reglas del examen](/reglas-del-examen).\n",
        encoding="utf-8",
    )

    for unit in UNITS:
        unit_dir = DEST / unit["slug"]
        unit_dir.mkdir()
        (unit_dir / "unit.md").write_text(
            "---\n"
            + yaml.safe_dump(
                {"title": unit["title"], "summary": unit["summary"], "order": unit["order"]},
                allow_unicode=True,
                sort_keys=False,
            )
            + "---\n",
            encoding="utf-8",
        )
        for index, filename in enumerate(unit["files"], start=1):
            raw = (ROOT / filename).read_text(encoding="utf-8")
            reading, questions = parse_questions(raw, filename)
            if "examen" in filename.lower() and not questions:
                raise SystemExit(f"{filename} quedó sin preguntas")
            reading = re.sub(r"(?im)^.*\b(intentos?|80\s*%)\b.*\n?", "", reading).strip()
            title = title_from(raw, filename)
            if "examen" in filename.lower():
                title = "Examen final" if "FINAL" in filename else f"Examen de la unidad"
            slug = f"{index:02d}-{slugify(title)}"
            parts = []
            if reading:
                parts.append(reading)
            if questions:
                dumped = yaml.safe_dump(questions, allow_unicode=True, sort_keys=False, width=1000)
                parts.append("```quiz\n" + dumped.strip() + "\n```")
            summary = "Examen de la unidad." if "examen" in filename.lower() else title
            minutes = 15 if questions and not reading else 20
            if "FINAL" in filename:
                minutes = 25
                summary = "Examen final del curso. Una pregunta por pantalla."
            write_module(unit_dir / f"{slug}.md", title, summary, index, minutes, "\n\n".join(parts))
            print(f"{unit['slug']}/{slug}.md  preguntas={len(questions)}")


if __name__ == "__main__":
    main()
