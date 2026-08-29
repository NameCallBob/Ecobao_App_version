// 圖示名稱守門測試:Ionicons 找不到的名字在畫面上會變成「?」方框,
// 而這種錯字不會讓 build 失敗,只能靠測試擋下來。
import fs from 'fs';
import path from 'path';
import glyphMap from '@expo/vector-icons/build/vendor/react-native-vector-icons/glyphmaps/Ionicons.json';

const ROOT = path.join(__dirname, '..');
const SOURCE_DIRS = ['components', 'pages', 'navigation'];
const ICON_PATTERN = /(?:icon|iconName)\s*[:=]\s*\{?\s*['"]([a-z0-9-]+)['"]|<Icon[^>]*?name=\{?['"]([a-z0-9-]+)['"]/g;

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return walk(full);
    return entry.isFile() && entry.name.endsWith('.js') ? [full] : [];
  });
}

function collectIconNames() {
  const files = ['App.js', ...SOURCE_DIRS.flatMap((dir) => walk(path.join(ROOT, dir)))];
  const found = new Map();
  files.forEach((file) => {
    const source = fs.readFileSync(path.isAbsolute(file) ? file : path.join(ROOT, file), 'utf8');
    let match;
    ICON_PATTERN.lastIndex = 0;
    while ((match = ICON_PATTERN.exec(source)) !== null) {
      const name = match[1] || match[2];
      if (name) found.set(name, path.relative(ROOT, path.isAbsolute(file) ? file : path.join(ROOT, file)));
    }
  });
  return found;
}

describe('Ionicons 名稱', () => {
  const icons = collectIconNames();

  it('原始碼確實有掃到圖示(避免掃描器失效卻假通過)', () => {
    expect(icons.size).toBeGreaterThan(5);
  });

  it('每個使用到的圖示名稱都存在於 Ionicons glyph map', () => {
    const missing = [...icons.entries()]
      .filter(([name]) => !(name in glyphMap))
      .map(([name, file]) => `${name}(${file})`);
    expect(missing).toEqual([]);
  });

  it('底部分頁的 active / inactive 圖示成對存在', () => {
    const app = fs.readFileSync(path.join(ROOT, 'App.js'), 'utf8');
    const pairs = [...app.matchAll(/active:\s*'([a-z0-9-]+)',\s*inactive:\s*'([a-z0-9-]+)'/g)];
    expect(pairs.length).toBe(5);
    pairs.forEach(([, active, inactive]) => {
      expect(glyphMap[active]).toBeDefined();
      expect(glyphMap[inactive]).toBeDefined();
      expect(inactive).toBe(`${active}-outline`);
    });
  });
});
