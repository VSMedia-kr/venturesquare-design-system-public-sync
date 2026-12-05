# 배색 정본의 대비·구조·생성물 일치를 외부 패키지 없이 검증한다.
import importlib.util
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location('build', ROOT / 'scripts/build_color_packages.py')
assert spec is not None and spec.loader is not None
build = importlib.util.module_from_spec(spec)
spec.loader.exec_module(build)
DATA = build.load()


def luminance(color):
    channels = [int(color[i:i+2], 16) / 255 for i in (1, 3, 5)]
    linear = [c / 12.92 if c <= .04045 else ((c + .055) / 1.055) ** 2.4 for c in channels]
    return sum(c * w for c, w in zip(linear, (.2126, .7152, .0722)))


def contrast(a, b):
    x, y = sorted((luminance(a), luminance(b)))
    return (y + .05) / (x + .05)


class ColorPackages(unittest.TestCase):
    def test_eight_unique_packages(self):
        self.assertEqual(len(DATA['packages']), 8)
        self.assertEqual(len({p['slug'] for p in DATA['packages']}), 8)
        self.assertEqual(len({p['tokens']['primary'] for p in DATA['packages']}), 8)
        for p in DATA['packages']:
            self.assertRegex(p['slug'], r'^[a-z]+(?:-[a-z]+)*$')
            self.assertEqual(sum(p['allocation']), 100)

    def test_brand_lock(self):
        self.assertEqual(DATA['brand'], dict(mainBlue='#0032CD', deepNavy='#001E96', brandBlack='#212121', mint='#55FFF0'))

    def test_valid_colors(self):
        groups = [DATA['brand'], DATA['shared']] + [p['tokens'] for p in DATA['packages']]
        groups += [{k: s[k] for k in ('color', 'background')} for s in DATA['status'].values()]
        groups += [dict(enumerate(DATA['chart']['colors']))]
        for group in groups:
            for color in group.values():
                self.assertRegex(color, r'^#[0-9A-F]{6}$')

    def test_text_and_actions(self):
        for p in DATA['packages']:
            t = build.resolved(DATA, p)
            pairs = [('text','background'),('text','surface'),('textMuted','background'),('textMuted','surface'),('onPrimary','primary'),('onAccent','accent'),('primary','surface'),('primary','background'),('darkText','darkBackground'),('darkTextMuted','darkBackground'),('darkAccent','darkBackground'),('onDarkAccent','darkAccent')]
            for a, b in pairs:
                with self.subTest(package=p['slug'], pair=(a,b)):
                    self.assertGreaterEqual(contrast(t[a],t[b]),4.5)

    def test_focus_and_interactive_boundaries(self):
        for p in DATA['packages']:
            t=build.resolved(DATA,p)
            for a,b in [('focus','background'),('focus','surface'),('border','background'),('border','surface'),('darkFocus','darkBackground'),('darkBorder','darkBackground')]:
                with self.subTest(package=p['slug'],pair=(a,b)):
                    self.assertGreaterEqual(contrast(t[a],t[b]),3)

    def test_status_and_chart(self):
        self.assertEqual(set(DATA['status']), {'success','warning','error','info'})
        for s in DATA['status'].values():
            self.assertTrue(s['label'] and s['marker'])
            self.assertGreaterEqual(contrast(s['color'],s['background']),4.5)
        chart=DATA['chart']
        for key in ('colors','labels','markers','values'):
            self.assertEqual(len(chart[key]),6)
        self.assertEqual(len(set(chart['colors'])),6)
        self.assertEqual(len(set(chart['markers'])),6)
        for color in chart['colors']:
            self.assertGreaterEqual(contrast(color,'#FFFFFF'),3)

    def test_css_json_parity_and_example_usage(self):
        stylesheet=build.css(DATA)
        declarations = set(re.findall(r'--vs-([A-Za-z]+):', stylesheet))
        template=(ROOT/'scripts/color-packages.template.html').read_text()
        guide=(ROOT/'COLOR_PACKAGES.md').read_text()
        usages=set(re.findall(r'var\(--vs-([A-Za-z]+)', template + guide))
        self.assertTrue(usages <= declarations, usages-declarations)
        for key, value in DATA['brand'].items():
            self.assertIn(f'--vs-brand-{key}: {value};', stylesheet)
        for key, status in DATA['status'].items():
            for role in ('color', 'background'):
                self.assertIn(f'--vs-status-{key}-{role}: {status[role]};', stylesheet)
        for i, value in enumerate(DATA['chart']['colors'], 1):
            self.assertIn(f'--vs-chart-{i}: {value};', stylesheet)
        for p in DATA['packages']:
            block=re.search(r'\[data-vs-palette="'+p['slug']+r'"\] \{([^}]+)\}',stylesheet)[1]
            parsed=dict(re.findall(r'--vs-(\w+): (#[A-F0-9]{6});',block))
            self.assertEqual(parsed,build.resolved(DATA,p))

    def test_generated_files_are_current(self):
        for path,expected in build.outputs().items():
            self.assertEqual(path.read_text(),expected,path.name)

    def test_logo_sources_untouched_by_css(self):
        page=build.preview(DATA,build.css(DATA))
        self.assertIn('korean-one-line-color-light.png',page)
        self.assertIn('korean-one-line-white-dark.png',page)
        self.assertNotRegex(page,r'(?:filter|mix-blend-mode|clip-path)\s*:')
        self.assertNotIn('https://',page)


if __name__ == '__main__':
    unittest.main(verbosity=2)
