# Test results — entry 16 (e16)

Verdict: **gagal ship rule, kandidat swap antrean.** Dev
grade-local resmi **+89,53 SOL**, gap **-2,29** ke cutoff
paid-10 +91,82. Rolling median +15,30 dan q3 +19,69, di atas
incumbent e11 (med +13,75 q3 +19,06) dan e15 (sama). Dev di
atas e15 (+85,83) dan e11 antre reset (+85,66), rolling tidak
turun, jadi e16 layak menggantikan antrean. Prediksi rank dev
11-13, luar paid. Ship rule (dev > +91,82 DAN med >= 13,75 DAN
q3 >= 19,06) gagal di dev.

## Audit lawan cutoff

- Bounty: u-bryanphan-pump-fun-6h-paper-sprint-dec-15-9d39e815,
  paid 10, deadline 2026-12-17T10:40Z.
- Angka dilawan: cutoff paid-10 dev **+91,82 SOL**. Incumbent
  antre e11 dev +85,663 gap -6,16, rolling med +13,75 q3
  +19,06. e15 dev +85,833 gap -5,99, rolling sama.
- Caps kit: modal 10 SOL, maks 5 posisi, beli per batch per
  mint cap 1% real reserve, 16 order per batch, latensi 2
  slot, fee kurva ~125 bps, guardrail round trip >= 0,01 SOL
  di >= 20 koin, max drawdown <= 50%.
- Grade-local resmi (kit CLI, process driver, worktree), dua
  kali identik: net PnL **89,531838550 SOL**, guardrails met,
  2561 fills, 112 coins, 114 round trips, win rate 0,3684,
  max drawdown 0,1292, ex-top3 46,61, fees 6,908 kurva +
  0,275 tx, action_log_sha256
  0e7da5cc411da9d40a63273bda5113563eb0a4f96ef66cd5d347eb0fb2597afe,
  L1 regrade reproduced byte for byte.
- Rolling 7x6h key 11: med **+15,30**, q3 **+19,69**, worst
  -0,79, pass 7/7, window PnLs 15,3, 0,4, -0,8, 1,6, 16,2,
  19,8, 19,7. Multi-key med e16 lawan e15: 15,30/13,37/15,67/
  13,10 lawan 13,75/10,37/14,20/9,92, menang 4 dari 4. q3:
  19,69/19,72/18,71/18,27 lawan 19,06/17,76/18,61/19,48,
  menang 3 dari 4. Pass 7/7 semua key.
- Dev sim: 2-key **+89,43** (e15 +88,79), 8-key **+80,14**
  (e15 +76,54), ex-top3 +46,95, fills 2591, mints 107
  (2-key).
- Prediksi rank dev: **11-13, luar paid**.

Baseline direproduksi persis dulu: e15 med 13,75 q3 19,06 dev
sim 88,79, dan e16 dengan semua perubahan mati identik e15.
Metode sama e11-e15: pilot local engine, rolling 7x6h 3h step
fresh 10 SOL mint lahir di window, dev sim failed-tx key
11/22, grade-local resmi buat varian yang lolos sim.

## Yang berubah dari e15

1. Seed regime awal 0,36 -> 0,40 equity. Sendirian med 14,32
   q3 19,76, dev sim 83,82.
2. Conviction membaca reserve entry: conv += 0,11 *
   (min(60, reserve)/25 - 1), clamp [0,7, 1,3]. Gabungan
   dengan (1): med 14,28 q3 19,75 dev sim 88,04, grade resmi
   varian itu +86,92. Conviction buyer-count kalah dua arah,
   reserve yang membawa sinyal.
3. Cap lane guardrail 3% -> 0,5% equity: med 14,53 q3 19,88
   dev sim 88,15 di atas gabungan (1)+(2) versi guard 1,5%.
   Guard target 20 kelihatan bagus di key 11 tapi dev 8-key
   runtuh ke 74,34 worst 27,21, jadi target tetap 22.
4. Skim 20% tiap 4 slot -> 28% tiap 2 slot: med 15,30 q3
   19,69 dev sim 89,41. Skim 0,32 dev sim 89,73 tapi dev
   8-key 74,66 worst 28,30 dan grade resmi 88,48, ditolak.
5. Hot-hand 1,12 -> 1,15: dev sim +0,02, grade resmi +0,04.

## Data yang memilih struktur

Runner kelewat di dev: dari 32 mint peak/base >= 5x cuma 14
yang dimasuki. Gate pengikatnya ret200: lookback 200 slot
mustahil di umur < 200, dan runner cepat sudah reserve 55-60
di umur 100-200 dengan flow 35-47, jadi lane momentum buta
ke mereka secara struktur. Itu yang membenarkan fast lane
dicoba. Hasilnya adverse selection di semua ukuran: seed
penuh flow>=20 dev sim +4,26 DD 0,71, probe 3% dev +2,08,
probe tidak pernah promosi dev +29,48, flow>=40 probe dev
+72,09. Mint yang lolos gate fast kebanyakan puncak wave
pertama. Slot juga tidak pernah penuh (rata-rata posisi
terbuka ~1,2 dari 5), jadi preemption, pacing, max-new-per-
batch tidak pernah nyala, dan breadth tambahan selalu
mengunci slot yang tidak langka dengan mint yang salah.

## Yang dicoba dan kalah

Semua lawan e15 (med 13,75, q3 19,06, dev sim 88,79) kecuali
baris bertanda E yang lawan kandidat akhir sebelum skim/hot.

| Struktur | Roll med | Roll q3 | Pass | Dev sim |
|---|---|---|---|---|
| **e16 final (folder ini)** | **15,30** | **19,69** | **7/7** | **89,43** |
| Fast lane flow>=20 seed penuh | -1,49 | -0,74 | 3/7 | 4,26 |
| Fast probe 3% flow>=20 | -0,05 | 6,40 | 7/7 | 2,08 |
| Fast probe flow>=40 | 13,75 | 18,96 | 7/7 | 72,09 |
| Revival mint tua flow>=3 | 13,75 | 19,06 | 7/7 | 88,62 |
| Graduation reserve 60-95 flow>=3 | 13,75 | 19,26 | 5/7 | 27,90 |
| Breakout dip 0,92-0,99 flow>=20 | 12,72 | 15,86 | 7/7 | 78,05 |
| Probe flow/reserve>=0,5 | 9,93 | 15,75 | 7/7 | 9,85 |
| Idle-slot breadth flow>=6 | -2,25 | 2,64 | 3/7 | 30,49 |
| Bank-rebuy drop 12% | 10,49 | 18,76 | 7/7 | 74,65 |
| Dip-add winner mark>=1,4 | 12,52 | 19,06 | 7/7 | 67,15 |
| Confirm staging 1,15x | 7,27 | 16,41 | 7/7 | 44,98 |
| Breadth cap 8% equity | 6,48 | 18,73 | 7/7 | 67,60 |
| Late-seed x1,3 equity>=40 | 13,75 | 19,06 | 7/7 | 73,31 |
| Banked compounding k0,15 | 14,40 | 14,99 | 7/7 | 76,42 |
| Cap tranche 0,5x cap beli | 0,45 | 4,73 | 5/7 | 42,06 |
| E + struktur lama apa pun di atas | <=15,30 | <=19,70 | - | <=89,43 |

Sweep mikro sekitar kandidat akhir plateau di dev sim
89,4: skim, hot, conviction, seed, guard, sniper, breadth,
re-entry, dip band, add gate, trail, bank semua bergerak
<= 0,3 SOL atau menukar median dengan dev. Gap -2,29 tetap
satu runner telat di ukuran besar, dan tidak ada struktur
ronde ini yang menangkapnya tanpa cascade yang seed resmi
atau key lain hukum.
