# -*- coding: utf-8 -*-
"""Đọc 'On_thi_Mang_may_tinh_Chuong_1-5.docx' -> tools/parsed_raw.json
   (câu hỏi + phần Tóm tắt trọng tâm & bẫy từng chương)."""
import docx, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'nguon', 'On_thi_Mang_may_tinh_Chuong_1-5.docx')

Q_RE   = re.compile(r'^Câu\s+(\d+)\s*[.:]\s*(.*)$')
OPT_RE = re.compile(r'^([A-D])\s*[.)]\s*(.*)$')
ANS_RE = re.compile(r'^Đáp án\s*:\s*([A-D](?:\s*,\s*[A-D])*)\s*$')
CH_RE  = re.compile(r'^CHƯƠNG\s+(\d)\s*:\s*(.*)$')
LV_RE  = re.compile(r'^Mức độ\s+(\d)\s*[–-]\s*(.*)$')
LV_NAME = {1: 'Nhận biết', 2: 'Thông hiểu', 3: 'Vận dụng'}

def norm(s):
    return re.sub(r'\s+', ' ', s.replace('\u00a0', ' ')).strip()

def parse(path):
    d = docx.Document(path)
    chapters, questions = {}, []
    ch = None; level = 0; part = None; cur = None; last = None
    def flush():
        nonlocal cur
        if cur: questions.append(cur); cur = None
    for p in d.paragraphs:
        t = norm(p.text); st = p.style.name
        if not t: continue
        if st == 'Heading 1':
            flush()
            m = CH_RE.match(t); ch = int(m.group(1))
            chapters[ch] = dict(title=m.group(2).strip(), summary=[]); part = None; level = 0
        elif st == 'Heading 2':
            flush(); part = 1 if t.startswith('Phần 1') else 2
        elif st == 'Heading 3':
            flush(); level = int(LV_RE.match(t).group(1))
        elif ch and part == 1 and st == 'List Paragraph':
            chapters[ch]['summary'].append(t)
        elif ch and part == 2:
            m = Q_RE.match(t)
            if m:
                flush()
                cur = dict(chapter=ch, num=int(m.group(1)), level=level, question=m.group(2).strip(), options={}, answer=[]); last = 'q'; continue
            if cur is None: continue
            m = ANS_RE.match(t)
            if m:
                cur['answer'] = [x.strip() for x in m.group(1).split(',')]; last = 'a'; continue
            m = OPT_RE.match(t)
            if m and last in ('q', 'o'):
                cur['options'][m.group(1)] = m.group(2).strip(); last = 'o'; continue
            if last == 'q': cur['question'] += ' ' + t
            elif last == 'o': cur['options'][list(cur['options'])[-1]] += ' ' + t
    flush()
    return chapters, questions

if __name__ == '__main__':
    chapters, questions = parse(SRC)
    from collections import Counter
    print(Counter(q['chapter'] for q in questions), len(questions))
    print(Counter((q['chapter'], q['level']) for q in questions))
    json.dump(dict(chapters=chapters, questions=questions), open(os.path.join(ROOT, 'tools', 'parsed_raw.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
