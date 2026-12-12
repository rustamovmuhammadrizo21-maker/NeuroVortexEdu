---json
{
  "status": "draft",
  "id": "breadth-first-search",
  "module": "ga-traversal",
  "title": "BFS: graf bo'ylab kenglik bo'yicha qidiruv",
  "summary": "Ijtimoiy tarmoqda \"do'stingizning do'sti\" qanchalik uzoqda? Labirintdan chiqishning eng qisqa yo'li qaysi? Bunday savollarga BFS (Breadth-First Search) javob beradi. Bu darsda grafni xotirada tasvirlash va vaznsiz grafda eng qisqa masofani BFS bilan topishni o'rganasiz.",
  "objectives": [
    "Graf, uch (vertex) va qirra (edge) tushunchalarini bilish",
    "Grafni qo'shnilik ro'yxati (adjacency list) bilan tasvirlash",
    "BFS ni queue yordamida yozish",
    "Vaznsiz grafda eng qisqa masofani topish"
  ],
  "tags": ["graphs", "bfs", "shortest path", "queue", "python", "c++"],
  "difficulty": "intermediate",
  "minutes": 35,
  "order": 1,
  "lastReviewedAt": "2026-12-11",
  "resources": [
    { "title": "CP-Algorithms — Breadth-first search", "url": "https://cp-algorithms.com/graph/breadth-first-search.html" },
    { "title": "CSES — Graph Algorithms bo'limi", "url": "https://cses.fi/problemset/" }
  ],
  "references": [
    { "title": "Competitive Programmer's Handbook, 11–12-boblar", "url": "https://cses.fi/book/book.pdf" },
    { "title": "CP-Algorithms — BFS", "url": "https://cp-algorithms.com/graph/breadth-first-search.html" }
  ],
  "quiz": {
    "passingScore": 70,
    "questions": [
      { "id": "q1", "type": "multiple_choice", "prompt": "BFS qaysi ma'lumotlar tuzilmasidan foydalanadi?", "options": ["Stack", "Queue", "Heap", "Hash table"], "correctIndex": 1, "explanation": "BFS uchlarni navbat (queue) bo'yicha, yaqinroqlarini birinchi qilib ko'rib chiqadi." },
      { "id": "q2", "type": "multiple_choice", "prompt": "V ta uch va E ta qirrali grafda qo'shnilik ro'yxati bilan BFS murakkabligi qanday?", "options": ["O(V)", "O(V + E)", "O(V · E)", "O(V²·E)"], "correctIndex": 1, "explanation": "Har bir uch bir marta navbatga tushadi, har bir qirra bir (yoki yo'naltirilmagan bo'lsa ikki) marta ko'riladi." },
      { "id": "q3", "type": "true_false", "prompt": "BFS vaznli grafda (qirralar uzunligi har xil) ham har doim eng qisqa yo'lni topadi.", "correctIndex": 1, "explanation": "BFS faqat vaznsiz (yoki barcha vaznlar teng) grafda eng qisqa yo'lni kafolatlaydi. Vaznli graf uchun Dijkstra ishlatiladi." },
      { "id": "q4", "type": "multiple_choice", "prompt": "Uchni qachon 'ko'rilgan' deb belgilash to'g'ri?", "options": ["Navbatdan olinganda", "Navbatga qo'shilganda", "Algoritm oxirida", "Hech qachon"], "correctIndex": 1, "explanation": "Qo'shilish paytida belgilansa, bitta uch navbatga bir necha marta tushmaydi." }
    ]
  }
}
---
## Ta'rif

- **Graf** — uchlar (vertices) va ularni bog'lovchi qirralar (edges) to'plami. Masalan: shaharlar va yo'llar, odamlar va do'stlik aloqalari.
- **BFS (Breadth-First Search, kenglik bo'yicha qidiruv)** — boshlang'ich uchdan boshlab avval barcha qo'shnilarni, keyin ularning qo'shnilarini va hokazo, **qatlam-qatlam** ko'rib chiqadigan algoritm.

Suvga tosh tashlaganingizda to'lqinlar doira-doira tarqaladi — BFS ham shunday "tarqaladi".

## Grafni tasvirlash: qo'shnilik ro'yxati

```text
   1 ── 2 ── 5
   │    │
   3 ── 4    6 ── 7
```

```python
n = 7
qirralar = [(1, 2), (1, 3), (2, 4), (3, 4), (2, 5), (6, 7)]
adj = [[] for _ in range(n + 1)]
for u, v in qirralar:
    adj[u].append(v)
    adj[v].append(u)     # yo'naltirilmagan graf
# adj[2] = [1, 4, 5]
```

## BFS qanday ishlaydi

1. Boshlang'ich uchni navbatga qo'ying, masofasini 0 deb belgilang.
2. Navbat bo'sh bo'lmaguncha: navbatdan uch `u` ni oling.
3. `u` ning har bir **ko'rilmagan** qo'shnisi `v` uchun: `dist[v] = dist[u] + 1`, `v` ni navbatga qo'shing.

1-uchdan boshlasak, qatlamlar: `{1}` → `{2, 3}` → `{4, 5}`. 6 va 7 ga yetib bo'lmaydi.

## Kod

**Python:**

```python
from collections import deque

def bfs(adj, start, n):
    dist = [-1] * (n + 1)          # -1 = hali ko'rilmagan
    dist[start] = 0
    q = deque([start])
    while q:
        u = q.popleft()
        for v in adj[u]:
            if dist[v] == -1:
                dist[v] = dist[u] + 1
                q.append(v)
    return dist

print(bfs(adj, 1, 7)[1:])   # [0, 1, 1, 2, 2, -1, -1]
```

**C++:**

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, m; cin >> n >> m;
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < m; i++) {
        int u, v; cin >> u >> v;
        adj[u].push_back(v);
        adj[v].push_back(u);
    }
    vector<int> dist(n + 1, -1);
    queue<int> q;
    dist[1] = 0; q.push(1);
    while (!q.empty()) {
        int u = q.front(); q.pop();
        for (int v : adj[u])
            if (dist[v] == -1) {
                dist[v] = dist[u] + 1;
                q.push(v);
            }
    }
    for (int i = 1; i <= n; i++) cout << dist[i] << " ";
}
```

Murakkablik: **O(V + E)** vaqt va O(V) qo'shimcha xotira.

## Nima uchun BFS eng qisqa yo'lni topadi?

BFS uchlarni masofa bo'yicha o'sish tartibida ko'radi: avval 0, keyin 1, keyin 2 qadam uzoqdagilar. Shuning uchun uch birinchi marta topilganda, unga yetishning eng kam qadamli yo'li topilgan bo'ladi. Bu faqat **barcha qirralar bir xil uzunlikda** bo'lganda to'g'ri.

## Panjara (grid) ustida BFS

Labirint masalalarida har bir katak — uch, qo'shni bo'sh kataklar — qirra:

```python
dirs = [(1, 0), (-1, 0), (0, 1), (0, -1)]
# (r, c) dan qo'shnilar: (r+dr, c+dc), agar panjara ichida va devor emas bo'lsa
```

## Keng tarqalgan xatolar

1. **Uchni navbatdan olinganda belgilash** — bitta uch navbatga ko'p marta tushadi va dastur sekinlashadi.
2. **Vaznli grafda BFS ishlatish** — noto'g'ri javob beradi, Dijkstra kerak.
3. **Bog'lanmagan grafni unutish** — ba'zi uchlarga yetib bo'lmaydi (`-1`).
4. **Python'da `list.pop(0)`** — `deque` ishlating.

## Xulosa

BFS grafni qatlam-qatlam, queue yordamida aylanib chiqadi va vaznsiz grafda eng qisqa masofani O(V + E) da topadi. U labirintlar, ijtimoiy tarmoqlar va "eng kam qadam" masalalarining asosiy vositasi.

<!-- exercises -->
1. Darsdagi grafda 4-uchdan boshlab BFS qiling. Har bir uchgacha masofani yozing.
2. BFS ni shunday o'zgartiringki, u 1-uchdan `n`-uchgacha bo'lgan **yo'lning o'zini** ham chiqarsin (`parent` massivi yordamida).
3. Panjaradagi labirint (`#` — devor, `.` — bo'sh) uchun S dan E gacha eng kam qadamni toping.
4. Grafdagi bog'langan komponentlar sonini BFS yordamida toping.
