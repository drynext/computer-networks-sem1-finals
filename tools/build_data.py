# -*- coding: utf-8 -*-
"""tools/parsed_raw.json -> data/chuong-N.js, data/json/*.json, data/chapters.js
Cách chạy:  python tools/parse_docx.py && python tools/build_data.py   (Cẩm nang: python tools/parse_handbook.py)"""
import json, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAW = json.load(open(os.path.join(ROOT, 'tools', 'parsed_raw.json'), encoding='utf-8'))
NICE = {1: 'Nhập môn mạng máy tính', 2: 'Kiến trúc phân tầng OSI', 3: 'Mạng cục bộ', 4: 'Những vấn đề cơ bản trên mạng', 5: 'Mạng Internet và họ giao thức TCP/IP'}
LEVELS = {1: 'Nhận biết', 2: 'Thông hiểu', 3: 'Vận dụng'}
# Phương án tham chiếu chữ cái (A, B, "Cả A và B"…) -> không xáo trộn đáp án
LETTER_REF = re.compile(r'(^|[^A-Za-zÀ-ỹ])[A-D]\s*(,|và|hoặc)\s*[A-D]\b|\bcả\s+[A-D]\b|tất cả các phương án|đều\s+(đúng|sai)|không có phương án', re.I)
# Phương án dạng danh sách "a, b, c" mà thứ tự giống nhau giữa các câu vẫn xáo được -> chỉ chặn khi tham chiếu chữ cái

def clean(s): return re.sub(r'\s+', ' ', s).strip()
bank = {c: [] for c in range(1, 6)}
for r in RAW['questions']:
    ch = r['chapter']
    q = dict(id=f"C{ch}_{r['num']:03d}", chapter=ch, num=str(r['num']), level=r['level'], levelLabel=LEVELS[r['level']],
             section=LEVELS[r['level']], type='mcq', question=clean(r['question']),
             options={k: clean(v) for k, v in r['options'].items()}, answer=r['answer'], image=None, note=None,
             incomplete=False, multi=len(r['answer']) > 1, noShuffle=False)
    q['noShuffle'] = any(LETTER_REF.search(v) for v in q['options'].values())
    bank[ch].append(q)

os.makedirs(os.path.join(ROOT, 'data', 'json'), exist_ok=True)
chapters = {}
for ch in range(1, 6):
    arr = bank[ch]; info = RAW['chapters'][str(ch)]
    with open(os.path.join(ROOT, 'data', f'chuong-{ch}.js'), 'w', encoding='utf-8') as f:
        f.write(f"/* Chương {ch}: {info['title']} — {len(arr)} câu. Tự sinh bởi tools/build_data.py (sửa giải thích ở data/explanations.js) */\n")
        f.write("window.MMT_DATA = window.MMT_DATA || {};\n")
        f.write(f"window.MMT_DATA[{ch}] = " + json.dumps(arr, ensure_ascii=False, indent=1) + ";\n")
    json.dump(arr, open(os.path.join(ROOT, 'data', 'json', f'chuong-{ch}.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    chapters[ch] = dict(title=NICE[ch], titleFull=info['title'], total=len(arr), mcq=len(arr), ref=0,
                        levels={str(l): sum(1 for q in arr if q['level'] == l) for l in (1, 2, 3)})
allq = [q for ch in range(1, 6) for q in bank[ch]]
json.dump(allq, open(os.path.join(ROOT, 'data', 'json', 'all-questions.json'), 'w', encoding='utf-8'), ensure_ascii=False)
with open(os.path.join(ROOT, 'data', 'chapters.js'), 'w', encoding='utf-8') as f:
    f.write("/* Tiêu đề & thống kê 5 chương (tự sinh) */\nwindow.MMT_CHAPTERS = " + json.dumps(chapters, ensure_ascii=False, indent=1) + ";\n")
print({c: chapters[c]['total'] for c in chapters}, 'TỔNG', len(allq))
print({c: chapters[c]['levels'] for c in chapters})
