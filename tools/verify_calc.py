# -*- coding: utf-8 -*-
"""Tự kiểm tra các câu bài tập tính toán trong ngân hàng (CRC, Hamming, RSA, subnet, VLSM, phân mảnh IP)."""
import json, os, ipaddress
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
Q = {(q['chapter'], q['num']): q for q in json.load(open(os.path.join(ROOT, 'tools', 'parsed_raw.json'), encoding='utf-8'))['questions']}
def ans(c, n): q = Q[(c, n)]; return q['answer'][0], q['options'][q['answer'][0]]
def chk(c, n, ok, info=''):
    print(('OK  ' if ok else 'LỆCH'), f'{c}.{n}', ans(c, n)[0], info)
    return ok

def crc_rem(bits, g):
    r = len(g) - 1; a = list(map(int, bits + '0' * r)); gg = list(map(int, g))
    for i in range(len(bits)):
        if a[i]:
            for j in range(len(g)): a[i + j] ^= gg[j]
    return ''.join(map(str, a[-r:]))
def txt(s): return ''.join(format(ord(c), '07b') for c in s)
def ham_encode(bits, R):
    N = len(bits) + R; code = [0] * (N + 1)          # chỉ số 1..N tính từ PHẢI sang trái
    data = list(map(int, bits)); di = 0               # xâu gốc đọc từ trái sang phải -> đặt vị trí cao -> thấp
    pos_data = [p for p in range(N, 0, -1) if p & (p - 1)]
    for p, b in zip(pos_data, data): code[p] = b
    x = 0
    for p in range(1, N + 1):
        if code[p]: x ^= p
    for i in range(R): code[1 << i] = (x >> i) & 1
    return ''.join(str(code[p]) for p in range(N, 0, -1))
def ham_syndrome(code):
    N = len(code); x = 0
    for k, ch in enumerate(code):
        p = N - k
        if ch == '1': x ^= p
    return x
def ham_data(code, pos_err=0):
    N = len(code); c = list(code)
    if pos_err: c[N - pos_err] = '1' if c[N - pos_err] == '0' else '0'
    return ''.join(c[N - p] for p in range(N, 0, -1) if p & (p - 1))
def dec7(bits): return ''.join(chr(int(bits[i:i + 7], 2)) for i in range(0, len(bits), 7))

res = []
# --- Chương 4: CRC
res.append(chk(4, 38, '1101011011' + crc_rem('1101011011', '10011') == '11010110111110', '→ ' + '1101011011' + crc_rem('1101011011', '10011')))
C = '100010010001011001'; res.append(chk(4, 39, crc_rem(C[:-4], '10101') == C[-4:] and dec7(C[:-4]) == 'DE', dec7(C[:-4])))
C = '100110010001011001'; res.append(chk(4, 40, crc_rem(C[:-4], '10101') != C[-4:], 'dư=' + crc_rem(C[:-4], '10101') + ' vs bit kiểm tra ' + C[-4:]))
t = txt('thi'); res.append(chk(4, 41, t + crc_rem(t, '10101') == '1110100110100011010011011', t + crc_rem(t, '10101')))
res.append(chk(4, 42, len(t) + 4 == 25))
# --- Hamming
res.append(chk(4, 45, ham_encode('10101011001', 4) == '101010101001100', ham_encode('10101011001', 4)))
res.append(chk(4, 46, ham_syndrome('101000101001100') == 11, str(ham_syndrome('101000101001100'))))
c = '11000101101000101011001110'; s = ham_syndrome(c); res.append(chk(4, 47, s == 11 and dec7(ham_data(c, s)) == 'bai', f'vị trí {s}, M={dec7(ham_data(c, s))}'))
c = '1001010110000100111'; s = ham_syndrome(c); res.append(chk(4, 48, s == 12 and dec7(ham_data(c, s)) == 'DE', f'vị trí {s}, M={dec7(ham_data(c, s))}'))
res.append(chk(4, 49, ham_encode(txt('BAI'), 5) == '10000101001000110011001111', ham_encode(txt('BAI'), 5)))
res.append(chk(4, 44, 2**5 - 1 - 5 >= 21 > 2**4 - 1 - 4))
res.append(chk(4, 43, 2**4 - 1 - 4 >= 11 > 2**3 - 1 - 3))
res.append(chk(4, 51, 520 / 20 == 26, 'w = 520/20 = 26'))
# --- RSA
def rsa(p, q, e, m=None):
    n = p * q; phi = (p - 1) * (q - 1); d = pow(e, -1, phi); return n, phi, d, (pow(m, e, n) if m else None)
res.append(chk(4, 54, rsa(7, 17, 5)[2] == 77)); res.append(chk(4, 55, rsa(7, 17, 5, 19)[3] == 66))
r = rsa(3, 11, 3, 4); res.append(chk(4, 56, r[2] == 7 and r[3] == 31, str(r))); res.append(chk(4, 57, rsa(5, 11, 3)[2] == 27))
# --- Chương 5: IP
def sub(net, mask): n = ipaddress.ip_network(f'{net}/{mask}', strict=False); h = list(n.hosts()); return n, h[0], h[-1], n.broadcast_address, n.num_addresses - 2
n, a, b, br, hc = sub('192.168.1.64', 26); res.append(chk(5, 58, (str(a), str(b), str(br)) == ('192.168.1.65', '192.168.1.126', '192.168.1.127')))
n, a, b, br, hc = sub('200.20.25.32', 27); res.append(chk(5, 60, (str(n.network_address), str(a), str(b)) == ('200.20.25.32', '200.20.25.33', '200.20.25.62')))
n = ipaddress.ip_interface('172.16.37.200/255.255.255.192').network; res.append(chk(5, 63, (str(n.network_address), str(n.broadcast_address)) == ('172.16.37.192', '172.16.37.255')))
n = ipaddress.ip_interface('192.168.10.77/255.255.255.240').network; res.append(chk(5, 64, (str(n.network_address), str(n.broadcast_address), n.num_addresses - 2) == ('192.168.10.64', '192.168.10.79', 14)))
res.append(chk(5, 61, 2**4 == 16 and str(ipaddress.ip_network('150.100.0.0/20').netmask) == '255.255.240.0'))
res.append(chk(5, 62, str(ipaddress.ip_network('75.0.0.0/14').netmask) == '255.252.0.0'))
def vlsm(base, hosts):
    cur = int(ipaddress.ip_address(base)); out = []
    for h in sorted(hosts, reverse=True):
        m = 0
        while 2**m - 2 < h: m += 1
        out.append((h, f'{ipaddress.ip_address(cur)}/{32 - m}')); cur += 2**m
    return out
v = vlsm('192.168.1.0', [100, 50, 20, 2, 2]); res.append(chk(5, 68, v[3][1] == '192.168.1.224/30' and v[4][1] == '192.168.1.228/30', str(v)))
v = vlsm('200.175.6.0', [80, 45, 25, 8]); res.append(chk(5, 70, (v[2][1], v[3][1]) == ('200.175.6.192/27', '200.175.6.224/28'), str(v)))
v = vlsm('192.168.1.0', [79, 51, 21, 11, 6, 2, 2]); res.append(chk(5, 72, (v[4][1], v[5][1], v[6][1]) == ('192.168.1.240/29', '192.168.1.248/30', '192.168.1.252/30'), str(v)))
def frag(total, mtu, hdr=20):
    data = total - hdr; mx = (mtu - hdr) // 8 * 8; out = []; off = 0
    while data > 0:
        d = min(mx, data); data -= d; out.append((d + hdr, off // 8, 1 if data > 0 else 0)); off += d
    return out
f = frag(2000, 1500); res.append(chk(5, 73, f[0] == (1500, 0, 1), str(f))); res.append(chk(5, 74, f[1] == (520, 185, 0)))
f = frag(4000, 1500); res.append(chk(5, 75, [x[0] for x in f] == [1500, 1500, 1040] and [x[1] for x in f] == [0, 185, 370], str(f)))
print('\nTổng:', sum(res), '/', len(res), 'khớp')
