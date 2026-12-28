#!/usr/bin/env python3
"""Build MkDocs chapters from the original LaTeX book, preserving code verbatim."""
from pathlib import Path
import re, shutil, html, argparse
import pypandoc
ROOT = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser()
parser.add_argument('--lang', choices=['en', 'ja'], default='en')
args = parser.parse_args()
source = ROOT / ('book-ja' if args.lang == 'ja' else 'book')
out = ROOT / ('book-docs-ja' if args.lang == 'ja' else 'book-docs')
out.mkdir(exist_ok=True)
nav = []
for path in sorted((source / 'chapters').glob('*.tex')):
    chunks = re.split(r'(?=\\chapter\{)', path.read_text())
    for n, text in enumerate(chunks):
        if not text.strip(): continue
        title = re.search(r'\\chapter\{([^}]+)\}', text).group(1)
        slug = path.stem if path.stem != 'appendix' else 'appendix-' + str(n)
        saved = {}
        def keep(content):
            token = 'WICKPLACEHOLDER' + str(len(saved)) + 'END'
            saved[token] = content
            return token
        def listing(m):
            lang = re.search(r'language=(\w+)', m[1] or '')
            language = lang[1] if lang else 'text'
            language = {'luatwin':'lua'}.get(language, language)
            return '\n\n' + keep('```' + language + '\n' + m[2].strip('\n') + '\n```') + '\n\n'
        text = re.sub(r'\\begin\{lstlisting\}(\[[^\n]*\])?\n(.*?)\\end\{lstlisting\}', listing, text, flags=re.S)
        text = re.sub(r'(?<!`)`([^`\n]+)`(?!`)', lambda m: keep('`' + m[1] + '`'), text)
        # Layout-only TeX wrappers become raw HTML in GFM, which suppresses
        # Markdown table parsing in MkDocs. Strip wrappers before conversion.
        text = re.sub(r'\\(?:begin|end)\{center\}', '\n\n', text)
        # A PDF-only break after a run-in heading must not become a visible
        # backslash in the web edition.
        text = text.replace(r'\mbox{}\\', '\n\n')
        symbols = {r'\times': '×', r'\rightarrow': '→', '-1': '−1', '^{*}': '*'}
        def math_text(match):
            expression = match[1]
            if expression not in symbols:
                raise ValueError(f'Unmapped inline math in {path}: {expression}')
            return symbols[expression]
        text = re.sub(r'(?<!\\)\$(.*?)(?<!\\)\$', math_text, text)
        text = text.replace('\\section*{', '\\section{')
        text = text.replace('\\paragraph{', '\\subsection{')
        text = text.replace('\\chapter{', '\\section{').replace('\\section{', '\\WICKHEADING{',1)
        text = text.replace('\\subsection{','\\subsubsection{').replace('\\section{','\\subsection{').replace('\\WICKHEADING{','\\section{')
        text = re.sub(r'\\endfirsthead.*?\\endlastfoot', '', text, flags=re.S)
        text = re.sub(r'\\endhead.*?\\endfoot', '', text, flags=re.S)
        text = text.replace('\\begingroup', '').replace('\\endgroup', '')
        text = text.replace('{longtable}', '{tabular}')
        # Pandoc's LaTeX reader cannot parse the @{} alignment in these
        # spanning category rows. A regular two-cell row retains the label.
        text = re.sub(r'\\multicolumn\{2\}\{@\{\}l\}\{\\emph\{([^}]+)\}\}',
                      lambda m: r'\textbf{' + m[1] + '} & ', text)
        # GFM cannot represent spanning cells. Convert each table directly to
        # semantic HTML, without allowing raw wrappers to swallow Markdown.
        def table_html(match):
            rendered = pypandoc.convert_text(match[0], 'html', format='latex', extra_args=['--wrap=none'])
            for token, content in saved.items():
                if content.startswith('`') and not content.startswith('```'):
                    rendered = rendered.replace(token, '<code>' + html.escape(content[1:-1]) + '</code>')
            return '\n\n' + keep(rendered.strip()) + '\n\n'
        text = re.sub(r'\\begin\{tabular\}.*?\\end\{tabular\}', table_html, text, flags=re.S)
        md = pypandoc.convert_text(text, 'gfm', format='latex', extra_args=['--wrap=none'])
        # TeX treats straight apostrophes as closing quotes, including texttt.
        md = re.sub(r'`[^`]+`|<code>.*?</code>', lambda m: m[0].replace('’', chr(39)), md, flags=re.S)
        for token, content in saved.items(): md = md.replace(token, content)
        if 'WICKPLACEHOLDER' in md: raise RuntimeError('Unresolved code placeholder')
        (out / (slug + '.md')).write_text(md)
        nav.append((title, slug + '.md'))
if args.lang == 'ja':
    shutil.copy(source / 'index.md', out / 'index.md')
    print(f'Converted {len(nav)} Japanese chapters and appendices to {out}')
    raise SystemExit(0)
shutil.copy(ROOT / 'wick-book.pdf', out / 'wick-book.pdf')
(out / 'index.md').write_text('''# The Wick Programming Language

<div class="book-intro"><p class="edition">THE ONLINE BOOK · VERSION 0.7</p><p>A small, typed scripting language for the Lantern 1.2 engine.</p><p>Start with a complete game, then work through the language, its engine interface, 3DS-class 3D &amp; orchestral audio, and agentic cross-platform publishing.</p></div>

[Start reading →](01-introduction.md){ .md-button .md-button--primary }
[Download the PDF](wick-book.pdf){ .md-button }

## Inside the book

''' + '\n'.join(f'{i+1}. [{title}]({file})' for i,(title,file) in enumerate(nav)) + '''

## About this edition

By the Lantern engine authors. This is the web edition of the repository's version 0.7 book, converted from its canonical LaTeX chapters. This edition covers compound assignment, multi-file `import`, Lantern 1.2's 3DS-class WebGL2 GPU pipeline, solid sliding physics, 24-voice orchestral audio, and agentic cross-platform publishing. See the [language reference](https://wick.aulenor.com/docs/) for concise API contracts.

Copyright © 2026 The Lantern engine authors. Distributed under the same zlib terms as the engine; the original authorship and source are preserved.
''')
print(f'Converted {len(nav)} chapters and appendices to {out}')
