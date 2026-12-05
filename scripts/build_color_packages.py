# 단일 JSON 정본으로 배색 CSS와 오프라인 갤러리를 생성한다.
import argparse
import html
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / 'tokens/color-packages.json'


def load():
    return json.loads(SOURCE.read_text(encoding='utf-8'))


def resolved(data, package):
    return dict(data['shared'], **package['tokens'])


def css(data):
    lines = ['/* 배색 JSON에서 생성됨. 직접 편집하지 마세요. */', ':root {']
    lines += [f'  --vs-brand-{key}: {value};' for key, value in data['brand'].items()]
    for key, status in data['status'].items():
        lines += [f'  --vs-status-{key}-{role}: {status[role]};' for role in ('color', 'background')]
    lines += [f'  --vs-chart-{i + 1}: {value};' for i, value in enumerate(data['chart']['colors'])]
    lines.append('}')
    for p in data['packages']:
        lines.append(f'[data-vs-palette="{p["slug"]}"] {{')
        lines += [f'  --vs-{key}: {value};' for key, value in resolved(data, p).items()]
        lines.append('}')
    return '\n'.join(lines) + '\n'


def preview(data, stylesheet):
    cards = []
    for p in data['packages']:
        t = resolved(data, p)
        swatches = ''.join(f'<span class="swatch" style="background:{t[k]}"></span>' for k in ('background','primary','accent','darkBackground'))
        cards.append(f'<button class="palette" data-vs-palette="{p["slug"]}" data-pick="{p["slug"]}" aria-pressed="false"><span class="mini">{swatches}</span><strong>{html.escape(p["name"])}</strong><span>{html.escape(p["use"])}</span><span class="selection">선택하기</span></button>')
    text = (ROOT / 'scripts/color-packages.template.html').read_text(encoding='utf-8')
    return text.replace('/* TOKENS */', stylesheet).replace('<!-- GALLERY -->', ''.join(cards)).replace('/* DATA */', 'const DATA = ' + json.dumps(data, ensure_ascii=False) + ';')


def outputs():
    data = load()
    stylesheet = css(data)
    return {ROOT / 'tokens/color-packages.css': stylesheet, ROOT / 'color-packages.html': preview(data, stylesheet)}


def main():
    parser = argparse.ArgumentParser(description='Generate deterministic palette assets; --check detects drift.')
    parser.add_argument('--check', action='store_true')
    args = parser.parse_args()
    for path, content in outputs().items():
        if args.check:
            if not path.exists() or path.read_text(encoding='utf-8') != content:
                raise SystemExit(f'DRIFT: {path.name}; run python3 scripts/build_color_packages.py')
        else:
            path.write_text(content, encoding='utf-8')
        print(('CHECK ' if args.check else 'BUILT ') + str(path.relative_to(ROOT)))


if __name__ == '__main__':
    main()
