# Benchmark History

Auto-generated and triggered by [last release](https://github.com/solidora/time-ts/actions/workflows/release-please.yml).
<!-- benchmark-history:start -->

## 2026-12-22T02:14:42.896Z - ([672b531](https://github.com/solidora/time-ts/commit/672b531))

Benchmarked with: Node v26.13.1 · @solidora/time 0.2.0 · @sinonjs/fake-timers 15.5.0 · @jest/fake-timers 30.5.2

### schedule 5000 timeouts, without time advance _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 4689.86 |    0.2132 |   0.6956 |   20911 |
| time-provider (manual)     | 4562.54 |    0.2192 |   0.7024 |   20592 |
| time-provider (compat)     | 2975.50 |    0.3361 |   1.5339 |   14966 |
| sinon fake-timers          |  198.74 |    5.0316 |  12.2465 |    3613 |
| jest fake-timers (modern)  |  190.83 |    5.2404 |  12.6835 |    3424 |

**✅ time-provider (sequential)** is fastest:

- 1.03x faster than time-provider (manual) (+14.3%, previous was 0.90x)
- 1.58x faster than time-provider (compat) (+21.4%, previous was 1.30x)
- 23.60x faster than sinon fake-timers (+29.3%, previous was 18.25x)
- 24.58x faster than jest fake-timers (modern) (+31.9%, previous was 18.63x)

### schedule 5000 timeouts, counting pending timers after each _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 3801.66 |    0.2630 |   1.1246 |   18428 |
| time-provider (manual)     | 3600.52 |    0.2777 |   1.1176 |   18241 |
| sinon fake-timers          |  193.07 |    5.1796 |  12.0823 |    3511 |
| jest fake-timers (modern)  |  191.50 |    5.2221 |  11.6816 |    3425 |
| time-provider (compat)     |      -- |        -- |       -- |      -- |

**✅ time-provider (sequential)** is fastest:

- 1.06x faster than time-provider (manual) (+7.3%, previous was 0.98x)
- 19.69x faster than sinon fake-timers (+0.0%, previous was 19.70x)
- 19.85x faster than jest fake-timers (modern) (-1.2%, previous was 20.09x)

### schedule 5000 timeouts, and clear them _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 2489.67 |    0.4017 |   1.2064 |   14187 |
| time-provider (sequential) | 2388.58 |    0.4187 |   1.3819 |   14150 |
| time-provider (compat)     | 2047.26 |    0.4885 |   1.7184 |   11962 |
| sinon fake-timers          |   86.04 |   11.6220 |  22.6830 |    1607 |
| jest fake-timers (modern)  |   84.06 |   11.8968 |  22.6020 |    1561 |

**✅ time-provider (manual)** is fastest:

- 1.04x faster than time-provider (sequential) (+8.0%, previous was 0.97x)
- 1.22x faster than time-provider (compat) (-9.1%, previous was 1.34x)
- 28.94x faster than sinon fake-timers (+2.7%, previous was 28.17x)
- 29.62x faster than jest fake-timers (modern) (+1.1%, previous was 29.30x)

### schedule 5000 timeouts, with time advance _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 2965.05 |    0.3373 |   1.1804 |   14829 |
| time-provider (manual)     | 2787.82 |    0.3587 |   1.3093 |   14820 |
| time-provider (compat)     | 2133.93 |    0.4686 |   1.8780 |   11754 |
| sinon fake-timers          |  153.36 |    6.5206 |  13.7881 |    2794 |
| jest fake-timers (modern)  |  148.21 |    6.7474 |  14.3888 |    2721 |

**✅ time-provider (sequential)** is fastest:

- 1.06x faster than time-provider (manual) (+5.3%, previous was 1.01x)
- 1.39x faster than time-provider (compat) (+4.5%, previous was 1.33x)
- 19.33x faster than sinon fake-timers (+9.1%, previous was 17.72x)
- 20.01x faster than jest fake-timers (modern) (+8.8%, previous was 18.39x)

### schedule 5000 timeouts, with 5000 time advances of 1ms _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 1019.54 |    0.9808 |   2.0377 |    6209 |
| time-provider (compat)     |  937.76 |    1.0664 |   2.0126 |    5672 |
| time-provider (sequential) |  568.12 |    1.7602 |   5.0760 |    2727 |
| sinon fake-timers          |    3.57 |  279.7382 | 315.8397 |    1215 |
| jest fake-timers (modern)  |    3.34 |  299.3028 | 340.6738 |    1215 |

**✅ time-provider (manual)** is fastest:

- 1.09x faster than time-provider (compat) (-8.6%, previous was 1.19x)
- 1.79x faster than time-provider (sequential) (-6.0%, previous was 1.91x)
- 285.21x faster than sinon fake-timers (-2.6%, previous was 292.88x)
- 305.15x faster than jest fake-timers (modern) (-2.6%, previous was 313.35x)

### schedule 5000 timeouts, with 5000 moves to absolute times 1ms apart _(median across 5 passes)_

| name                       |     hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | -----: | --------: | -------: | ------: |
| time-provider (manual)     | 725.11 |    1.3791 |   3.5174 |    4412 |
| sinon fake-timers          |   3.52 |  283.9984 | 326.2882 |    1215 |
| jest fake-timers (modern)  |   3.30 |  302.7131 | 344.4648 |    1215 |
| time-provider (compat)     |     -- |        -- |       -- |      -- |
| time-provider (sequential) |     -- |        -- |       -- |      -- |

**✅ time-provider (manual)** is fastest:

- 205.93x faster than sinon fake-timers (+1.5%, previous was 202.81x)
- 219.50x faster than jest fake-timers (modern) (+1.1%, previous was 217.15x)

### schedule 5000 timeouts, with 5000 wall clock jumps of 1ms _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 2459.94 |    0.4065 |   0.8513 |   13189 |
| jest fake-timers (modern)  |    5.02 |  199.0985 | 235.7087 |    1215 |
| sinon fake-timers          |    4.58 |  218.1507 | 255.5666 |    1215 |
| time-provider (compat)     |      -- |        -- |       -- |      -- |
| time-provider (sequential) |      -- |        -- |       -- |      -- |

**✅ time-provider (manual)** is fastest:

- 489.77x faster than jest fake-timers (modern) (-6.6%, previous was 524.60x)
- 536.64x faster than sinon fake-timers (-4.0%, previous was 558.99x)

### chain 5000 timeouts, each scheduling the next, with time advance _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 3781.98 |    0.2644 |   0.5099 |   21731 |
| time-provider (manual)     | 3743.55 |    0.2671 |   0.4980 |   21313 |
| time-provider (compat)     | 3022.47 |    0.3309 |   0.5598 |   17349 |
| sinon fake-timers          |  103.35 |    9.6756 |  20.6311 |    1938 |
| jest fake-timers (modern)  |  101.79 |    9.8243 |  16.5377 |    1896 |

**✅ time-provider (sequential)** is fastest:

- 1.01x faster than time-provider (manual) (-1.9%, previous was 1.03x)
- 1.25x faster than time-provider (compat) (-10.0%, previous was 1.39x)
- 36.59x faster than sinon fake-timers (-2.2%, previous was 37.42x)
- 37.16x faster than jest fake-timers (modern) (-1.1%, previous was 37.55x)

### chain 5000 0ms timeouts, each scheduling the next, with time advance _(median across 5 passes)_

| name                       |        hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | --------: | --------: | -------: | ------: |
| sinon fake-timers          | 127378.84 |    0.0079 |   0.0183 |  147929 |
| jest fake-timers (modern)  |  74550.38 |    0.0134 |   0.0293 |   96447 |
| time-provider (sequential) |   4137.47 |    0.2417 |   0.4540 |   23640 |
| time-provider (manual)     |   4086.09 |    0.2447 |   0.4785 |   22998 |
| time-provider (compat)     |   3222.49 |    0.3103 |   0.5024 |   18596 |

**❌ sinon fake-timers** is fastest:

- 1.71x faster than jest fake-timers (modern) (-2.9%, previous was 1.76x)
- 30.79x faster than time-provider (sequential) (+1.2%, previous was 30.41x)
- 31.17x faster than time-provider (manual) (+5.0%, previous was 29.68x)
- 39.53x faster than time-provider (compat) (-9.0%, previous was 43.44x)

### schedule 5000 timeouts with an AbortSignal, and abort them _(median across 5 passes)_

| name                       |    hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ----: | --------: | -------: | ------: |
| time-provider (sequential) | 42.97 |   23.2733 |  34.0689 |     405 |
| time-provider (manual)     | 42.24 |   23.6762 |  33.7805 |     405 |
| time-provider (compat)     | 41.70 |   23.9825 |  33.3498 |     405 |
| jest fake-timers (modern)  | 25.53 |   39.1700 |  50.3440 |    1215 |
| sinon fake-timers          | 25.35 |   39.4536 |  55.1868 |    1215 |

**✅ time-provider (sequential)** is fastest:

- 1.02x faster than time-provider (manual) (+5.6%, previous was 0.96x)
- 1.03x faster than time-provider (compat) (+0.2%, previous was 1.03x)
- 1.68x faster than jest fake-timers (modern) (+5.0%, previous was 1.60x)
- 1.70x faster than sinon fake-timers (+5.8%, previous was 1.60x)

### schedule 5000 recurring timers firing 10 times each, with time advance _(median across 5 passes)_

| name                       |     hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | -----: | --------: | -------: | ------: |
| time-provider (sequential) | 150.12 |    6.6614 |  15.3443 |     945 |
| time-provider (manual)     | 146.94 |    6.8054 |  16.0657 |     930 |
| time-provider (compat)     | 110.03 |    9.0881 |  25.6305 |     701 |
| sinon fake-timers          |   7.35 |  135.9662 | 150.8437 |    1215 |
| jest fake-timers (modern)  |   7.25 |  137.9656 | 155.6780 |    1215 |

**✅ time-provider (sequential)** is fastest:

- 1.02x faster than time-provider (manual) (+1.1%, previous was 1.01x)
- 1.36x faster than time-provider (compat) (-4.6%, previous was 1.43x)
- 20.41x faster than sinon fake-timers (-0.5%, previous was 20.52x)
- 20.71x faster than jest fake-timers (modern) (-1.5%, previous was 21.03x)

### fire an every-minute cron 5000 times, with time advance _(median across 5 passes)_

| name                       |    hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ----: | --------: | -------: | ------: |
| time-provider (manual)     | 16.07 |   62.2433 |  69.4524 |     405 |
| time-provider (sequential) | 15.98 |   62.5866 |  69.4512 |     405 |
| jest fake-timers (modern)  |    -- |        -- |       -- |      -- |
| sinon fake-timers          |    -- |        -- |       -- |      -- |
| time-provider (compat)     |    -- |        -- |       -- |      -- |

**✅ time-provider (manual)** is fastest:

- 1.01x faster than time-provider (sequential) (+0.6%, previous was 1.00x)

### schedule 5000 timeouts, and sleep until none is pending _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 1090.40 |    0.9171 |   2.0264 |    6618 |
| jest fake-timers (modern)  |      -- |        -- |       -- |      -- |
| sinon fake-timers          |      -- |        -- |       -- |      -- |
| time-provider (compat)     |      -- |        -- |       -- |      -- |
| time-provider (sequential) |      -- |        -- |       -- |      -- |

### schedule 5000 timeouts, and run all _(median across 5 passes)_

| name                       |     hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | -----: | --------: | -------: | ------: |
| time-provider (manual)     | 943.06 |    1.0604 |   2.8679 |    5708 |
| sinon fake-timers          |  86.14 |   11.6092 |  23.8148 |    1613 |
| jest fake-timers (modern)  |  84.23 |   11.8726 |  23.9423 |    1573 |
| time-provider (compat)     |     -- |        -- |       -- |      -- |
| time-provider (sequential) |     -- |        -- |       -- |      -- |

**✅ time-provider (manual)** is fastest:

- 10.95x faster than sinon fake-timers (+1.9%, previous was 10.74x)
- 11.20x faster than jest fake-timers (modern) (+2.6%, previous was 10.91x)

### schedule 5000 timeouts, and step to each next one _(median across 5 passes)_

| name                       |     hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | -----: | --------: | -------: | ------: |
| time-provider (manual)     | 975.59 |    1.0250 |   2.0008 |    5916 |
| sinon fake-timers          |  84.92 |   11.7759 |  24.6089 |    1600 |
| jest fake-timers (modern)  |   3.29 |  304.4075 | 343.6881 |    1215 |
| time-provider (compat)     |     -- |        -- |       -- |      -- |
| time-provider (sequential) |     -- |        -- |       -- |      -- |

**✅ time-provider (manual)** is fastest:

- 11.49x faster than sinon fake-timers (+0.5%, previous was 11.43x)
- 296.98x faster than jest fake-timers (modern) (-0.1%, previous was 297.21x)

### schedule 5000 timeouts, and run to the last one _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 1292.05 |    0.7740 |   2.2788 |    7687 |
| sinon fake-timers          |   84.43 |   11.8443 |  24.9807 |    1584 |
| jest fake-timers (modern)  |   82.87 |   12.0667 |  23.1912 |    1550 |
| time-provider (compat)     |      -- |        -- |       -- |      -- |
| time-provider (sequential) |      -- |        -- |       -- |      -- |

**✅ time-provider (manual)** is fastest:

- 15.30x faster than sinon fake-timers (+2.8%, previous was 14.88x)
- 15.59x faster than jest fake-timers (modern) (+3.2%, previous was 15.11x)

### schedule 5000 timeouts queueing 1 microtask each, with time advance and drain _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 2152.81 |    0.4645 |   1.6066 |   11773 |
| time-provider (sequential) | 2062.73 |    0.4848 |   1.6818 |   11472 |
| time-provider (compat)     | 1868.79 |    0.5351 |   2.0580 |   10450 |
| sinon fake-timers          |  147.94 |    6.7593 |  15.4268 |    2715 |
| jest fake-timers (modern)  |  143.10 |    6.9879 |  16.3125 |    2619 |

**✅ time-provider (manual)** is fastest:

- 1.04x faster than time-provider (sequential) (+4.4%, previous was 1.00x)
- 1.15x faster than time-provider (compat) (-7.8%, previous was 1.25x)
- 14.55x faster than sinon fake-timers (-0.3%, previous was 14.59x)
- 15.04x faster than jest fake-timers (modern) (-0.3%, previous was 15.09x)

### schedule 5000 timeouts queueing 10 microtasks each, with time advance and drain _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 1749.99 |    0.5714 |   1.8670 |    9720 |
| time-provider (manual)     | 1737.92 |    0.5754 |   1.8824 |    9678 |
| time-provider (compat)     | 1534.07 |    0.6519 |   2.2658 |    8645 |
| sinon fake-timers          |  130.53 |    7.6611 |  15.4189 |    2407 |
| jest fake-timers (modern)  |  126.27 |    7.9198 |  15.6657 |    2330 |

**✅ time-provider (sequential)** is fastest:

- 1.01x faster than time-provider (manual) (-0.3%, previous was 1.01x)
- 1.14x faster than time-provider (compat) (-11.6%, previous was 1.29x)
- 13.41x faster than sinon fake-timers (+0.2%, previous was 13.38x)
- 13.86x faster than jest fake-timers (modern) (-0.1%, previous was 13.87x)

### schedule 5000 intervals, without time advance _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 4562.15 |    0.2192 |   0.9093 |   20492 |
| time-provider (manual)     | 4043.44 |    0.2473 |   0.9728 |   20890 |
| time-provider (compat)     | 3180.23 |    0.3144 |   1.5697 |   15707 |
| sinon fake-timers          |  193.00 |    5.1814 |  13.3003 |    3493 |
| jest fake-timers (modern)  |  187.34 |    5.3379 |  13.6027 |    3375 |

**✅ time-provider (sequential)** is fastest:

- 1.13x faster than time-provider (manual) (+9.5%, previous was 1.03x)
- 1.43x faster than time-provider (compat) (-3.1%, previous was 1.48x)
- 23.64x faster than sinon fake-timers (+11.5%, previous was 21.20x)
- 24.35x faster than jest fake-timers (modern) (+10.9%, previous was 21.96x)

### schedule 5000 intervals, and clear them _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 2637.35 |    0.3792 |   1.3073 |   14640 |
| time-provider (manual)     | 2433.58 |    0.4109 |   1.4246 |   14394 |
| time-provider (compat)     | 1972.77 |    0.5069 |   1.8724 |   11593 |
| sinon fake-timers          |   76.05 |   13.1498 |  27.8192 |    1427 |
| jest fake-timers (modern)  |   74.70 |   13.3863 |  27.3247 |    1401 |

**✅ time-provider (sequential)** is fastest:

- 1.08x faster than time-provider (manual) (+10.6%, previous was 0.98x)
- 1.34x faster than time-provider (compat) (+1.3%, previous was 1.32x)
- 34.68x faster than sinon fake-timers (+12.2%, previous was 30.91x)
- 35.30x faster than jest fake-timers (modern) (+10.8%, previous was 31.85x)

### schedule 5000 intervals, with time advance _(median across 5 passes)_

| name                       |     hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | -----: | --------: | -------: | ------: |
| time-provider (manual)     | 176.99 |    5.6501 |  11.2622 |    1098 |
| time-provider (sequential) | 175.75 |    5.6898 |  10.5439 |    1092 |
| time-provider (compat)     | 156.38 |    6.3948 |  12.1378 |     969 |
| sinon fake-timers          |   9.83 |  101.7399 | 115.7914 |    1215 |
| jest fake-timers (modern)  |   9.55 |  104.6858 | 120.0936 |    1215 |

**✅ time-provider (manual)** is fastest:

- 1.01x faster than time-provider (sequential) (+0.7%, previous was 1.00x)
- 1.13x faster than time-provider (compat) (+1.1%, previous was 1.12x)
- 18.01x faster than sinon fake-timers (+1.8%, previous was 17.69x)
- 18.53x faster than jest fake-timers (modern) (+1.6%, previous was 18.24x)

### schedule 5000 intervals, with one sleep past them _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 1261.83 |    0.7925 |   1.2878 |    7184 |
| jest fake-timers (modern)  |      -- |        -- |       -- |      -- |
| sinon fake-timers          |      -- |        -- |       -- |      -- |
| time-provider (compat)     |      -- |        -- |       -- |      -- |
| time-provider (sequential) |      -- |        -- |       -- |      -- |

### schedule 5000 intervals queueing 1 microtask each, with time advance and drain _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 2976.88 |    0.3359 |   1.2556 |   15706 |
| time-provider (sequential) | 2787.27 |    0.3588 |   1.2595 |   14993 |
| time-provider (compat)     | 2435.37 |    0.4106 |   1.7575 |   12705 |
| sinon fake-timers          |  156.33 |    6.3966 |  13.3149 |    2853 |
| jest fake-timers (modern)  |  151.90 |    6.5832 |  13.3957 |    2766 |

**✅ time-provider (manual)** is fastest:

- 1.07x faster than time-provider (sequential) (+6.8%, previous was 1.00x)
- 1.22x faster than time-provider (compat) (-7.4%, previous was 1.32x)
- 19.04x faster than sinon fake-timers (+3.8%, previous was 18.35x)
- 19.60x faster than jest fake-timers (modern) (+1.0%, previous was 19.40x)

### schedule 5000 intervals queueing 10 microtasks each, with time advance and drain _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 2543.92 |    0.3931 |   1.3814 |   13576 |
| time-provider (sequential) | 2484.57 |    0.4025 |   1.4212 |   13105 |
| time-provider (compat)     | 2164.13 |    0.4621 |   1.7200 |   11360 |
| sinon fake-timers          |  146.42 |    6.8299 |  14.3136 |    2690 |
| jest fake-timers (modern)  |  142.87 |    6.9996 |  14.5664 |    2600 |

**✅ time-provider (manual)** is fastest:

- 1.02x faster than time-provider (sequential) (+0.4%, previous was 1.02x)
- 1.18x faster than time-provider (compat) (-10.3%, previous was 1.31x)
- 17.37x faster than sinon fake-timers (-2.9%, previous was 17.90x)
- 17.81x faster than jest fake-timers (modern) (-3.9%, previous was 18.53x)

### queue 5000 microtasks, and drain without time advance _(median across 5 passes)_

| name                       |       hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | -------: | --------: | -------: | ------: |
| time-provider (sequential) | 10863.59 |    0.0921 |   0.4378 |   53004 |
| time-provider (manual)     | 10826.04 |    0.0924 |   0.4224 |   54426 |
| time-provider (compat)     | 10234.84 |    0.0977 |   0.4257 |   51899 |
| sinon fake-timers          |  2044.08 |    0.4892 |   1.2286 |   30533 |
| jest fake-timers (modern)  |  1895.57 |    0.5275 |   1.3748 |   26442 |

**✅ time-provider (sequential)** is fastest:

- 1.00x faster than time-provider (manual) (+0.3%, previous was 1.00x)
- 1.06x faster than time-provider (compat) (-20.8%, previous was 1.34x)
- 5.31x faster than sinon fake-timers (+0.5%, previous was 5.29x)
- 5.73x faster than jest fake-timers (modern) (+0.0%, previous was 5.73x)

### chain 5000 microtasks, each queueing the next, and drain _(median across 5 passes)_

| name                       |       hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | -------: | --------: | -------: | ------: |
| time-provider (manual)     | 14732.61 |    0.0679 |   0.1266 |   69735 |
| time-provider (sequential) | 14348.85 |    0.0697 |   0.1443 |   66701 |
| time-provider (compat)     | 11843.32 |    0.0844 |   0.1335 |   58652 |
| sinon fake-timers          |  2118.62 |    0.4720 |   1.1959 |   31544 |
| jest fake-timers (modern)  |  1980.63 |    0.5049 |   1.3944 |   27047 |

**✅ time-provider (manual)** is fastest:

- 1.03x faster than time-provider (sequential) (+3.2%, previous was 1.00x)
- 1.24x faster than time-provider (compat) (-12.2%, previous was 1.42x)
- 6.95x faster than sinon fake-timers (+2.9%, previous was 6.76x)
- 7.44x faster than jest fake-timers (modern) (+2.0%, previous was 7.29x)

### queue 5000 microtasks, with time advance and drain _(median across 5 passes)_

| name                       |       hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | -------: | --------: | -------: | ------: |
| time-provider (compat)     | 10097.36 |    0.0990 |   0.3930 |   51043 |
| time-provider (manual)     | 10089.13 |    0.0991 |   0.4353 |   52240 |
| time-provider (sequential) | 10035.61 |    0.0996 |   0.4503 |   50424 |
| sinon fake-timers          |  2028.91 |    0.4929 |   1.2329 |   30234 |
| jest fake-timers (modern)  |  1886.03 |    0.5302 |   1.3949 |   26134 |

**✅ time-provider (compat)** is fastest:

- 1.00x faster than time-provider (manual) (+22.8%, previous was 0.81x)
- 1.01x faster than time-provider (sequential) (+23.8%, previous was 0.81x)
- 4.98x faster than sinon fake-timers (+24.5%, previous was 4.00x)
- 5.35x faster than jest fake-timers (modern) (+24.8%, previous was 4.29x)

### request 5000 idle callbacks, and drain _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (compat)     | 1637.56 |    0.6107 |   1.2521 |    9970 |
| time-provider (sequential) | 1631.91 |    0.6128 |   1.2998 |    9775 |
| time-provider (manual)     | 1598.68 |    0.6255 |   1.3007 |    9663 |
| sinon fake-timers          |   49.14 |   20.3491 |  25.7140 |    1215 |
| jest fake-timers (modern)  |      -- |        -- |       -- |      -- |

**✅ time-provider (compat)** is fastest:

- 1.00x faster than time-provider (sequential) (+0.8%, previous was 1.00x)
- 1.02x faster than time-provider (manual) (+4.7%, previous was 0.98x)
- 33.32x faster than sinon fake-timers (-2.7%, previous was 34.26x)

### request 5000 idle callbacks, and cancel them _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (compat)     | 1573.44 |    0.6356 |   1.3384 |    9401 |
| time-provider (sequential) | 1558.28 |    0.6417 |   1.3656 |    9393 |
| time-provider (manual)     | 1549.69 |    0.6453 |   1.4141 |    9365 |
| sinon fake-timers          |   52.55 |   19.0279 |  25.5816 |    1215 |
| jest fake-timers (modern)  |      -- |        -- |       -- |      -- |

**✅ time-provider (compat)** is fastest:

- 1.01x faster than time-provider (sequential) (+3.1%, previous was 0.98x)
- 1.02x faster than time-provider (manual) (+3.0%, previous was 0.99x)
- 29.94x faster than sinon fake-timers (-2.2%, previous was 30.63x)

### request 5000 idle callbacks with timeouts, with time advance _(median across 5 passes)_

| name                       |     hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | -----: | --------: | -------: | ------: |
| time-provider (sequential) | 118.74 |    8.4221 |  26.6088 |     658 |
| time-provider (compat)     | 117.72 |    8.4944 |  26.1174 |     653 |
| time-provider (manual)     | 117.50 |    8.5109 |  26.6998 |     652 |
| sinon fake-timers          |  68.41 |   14.6168 |  24.1294 |    1292 |
| jest fake-timers (modern)  |     -- |        -- |       -- |      -- |

**✅ time-provider (sequential)** is fastest:

- 1.01x faster than time-provider (compat) (+1.7%, previous was 0.99x)
- 1.01x faster than time-provider (manual) (+1.2%, previous was 1.00x)
- 1.74x faster than sinon fake-timers (+1.1%, previous was 1.72x)

### request 5000 animation frames, with time advance _(median across 5 passes)_

| name                       |     hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | -----: | --------: | -------: | ------: |
| time-provider (compat)     | 949.65 |    1.0530 |   2.0738 |    5794 |
| time-provider (manual)     | 946.59 |    1.0564 |   2.1269 |    5713 |
| time-provider (sequential) | 942.34 |    1.0612 |   2.2288 |    5725 |
| sinon fake-timers          |  41.36 |   24.1792 |  28.6447 |    1215 |
| jest fake-timers (modern)  |  40.78 |   24.5196 |  28.9223 |    1215 |

**✅ time-provider (compat)** is fastest:

- 1.00x faster than time-provider (manual) (-0.7%, previous was 1.01x)
- 1.01x faster than time-provider (sequential) (-1.2%, previous was 1.02x)
- 22.96x faster than sinon fake-timers (-6.2%, previous was 24.47x)
- 23.29x faster than jest fake-timers (modern) (-5.9%, previous was 24.74x)

### create and dispose 5000 fake clocks _(median across 5 passes)_

| name                       |     hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | -----: | --------: | -------: | ------: |
| time-provider (manual)     | 137.70 |    7.2623 |  14.4589 |     869 |
| time-provider (sequential) |  97.79 |   10.2264 |  22.2781 |     616 |
| time-provider (compat)     |  80.75 |   12.3837 |  22.8760 |     514 |
| sinon fake-timers          |  16.39 |   60.9980 |  78.9871 |    1215 |
| jest fake-timers (modern)  |   1.88 |  532.1016 | 579.1483 |    1215 |

**✅ time-provider (manual)** is fastest:

- 1.41x faster than time-provider (sequential) (+42.3%, previous was 0.99x)
- 1.71x faster than time-provider (compat) (+1.8%, previous was 1.68x)
- 8.40x faster than sinon fake-timers (+69.4%, previous was 4.96x)
- 73.27x faster than jest fake-timers (modern) (+69.0%, previous was 43.36x)

### request 5000 animation frames, and cancel them _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 1532.37 |    0.6526 |   1.3913 |    9187 |
| time-provider (compat)     | 1479.25 |    0.6760 |   1.4133 |    8779 |
| time-provider (sequential) | 1456.93 |    0.6864 |   1.4020 |    8813 |
| sinon fake-timers          |   43.12 |   23.1933 |  27.1320 |    1215 |
| jest fake-timers (modern)  |   41.37 |   24.1735 |  28.2086 |    1215 |

**✅ time-provider (manual)** is fastest:

- 1.04x faster than time-provider (compat) (-4.1%, previous was 1.08x)
- 1.05x faster than time-provider (sequential) (-4.4%, previous was 1.10x)
- 35.54x faster than sinon fake-timers (-4.3%, previous was 37.12x)
- 37.04x faster than jest fake-timers (modern) (-3.8%, previous was 38.49x)

### wait 5000 times, with time advance, and await them all _(median across 5 passes)_

| name                      |     hz | mean (ms) | p99 (ms) | samples |
| ------------------------- | -----: | --------: | -------: | ------: |
| time-provider (manual)    | 786.31 |    1.2718 |   2.7876 |    4725 |
| jest fake-timers (modern) |  79.94 |   12.5101 |  21.0917 |     489 |
| sinon fake-timers         |  76.78 |   13.0239 |  21.7316 |     477 |

**✅ time-provider (manual)** is fastest:

- 9.84x faster than jest fake-timers (modern) (+0.7%, previous was 9.77x)
- 10.24x faster than sinon fake-timers (-0.3%, previous was 10.27x)

### chain 5000 awaited waits, each scheduling the next, running all timers asynchronously _(median across 5 passes)_

| name                      |     hz | mean (ms) | p99 (ms) | samples |
| ------------------------- | -----: | --------: | -------: | ------: |
| time-provider (manual)    | 136.64 |    7.3186 |  15.6795 |     853 |
| sinon fake-timers         |  55.29 |   18.0875 |  25.0532 |     400 |
| jest fake-timers (modern) |  54.97 |   18.1917 |  25.3028 |     400 |

**✅ time-provider (manual)** is fastest:

- 2.47x faster than sinon fake-timers (+1.7%, previous was 2.43x)
- 2.49x faster than jest fake-timers (modern) (+3.1%, previous was 2.41x)

### read now 5000 times _(median across 5 passes)_

| name                      |      hz | mean (ms) | p99 (ms) | samples |
| ------------------------- | ------: | --------: | -------: | ------: |
| time-provider (fixed)     | 3409.61 |    0.2933 |   0.5154 |   19507 |
| time-provider (manual)    | 3357.11 |    0.2979 |   0.5267 |   19027 |
| jest fake-timers (modern) |  356.02 |    2.8088 |   3.5152 |    6183 |
| sinon fake-timers         |  352.24 |    2.8390 |   3.5990 |    6287 |
| time-provider (compat)    |      -- |        -- |       -- |      -- |

**✅ time-provider (fixed)** is fastest:

- 1.02x faster than time-provider (manual) (+0.6%, previous was 1.01x)
- 9.58x faster than jest fake-timers (modern) (+10.8%, previous was 8.64x)
- 9.68x faster than sinon fake-timers (+11.8%, previous was 8.66x)

### read monotonic now 5000 times _(median across 5 passes)_

| name                      |        hz | mean (ms) | p99 (ms) | samples |
| ------------------------- | --------: | --------: | -------: | ------: |
| time-provider (fixed)     | 102957.90 |    0.0097 |   0.0205 |  260674 |
| time-provider (manual)    |  95670.63 |    0.0105 |   0.0213 |  229132 |
| time-provider (compat)    |  40953.19 |    0.0244 |   0.0380 |  141776 |
| sinon fake-timers         |   7386.72 |    0.1354 |   0.2179 |   72903 |
| jest fake-timers (modern) |   6094.57 |    0.1641 |   0.2242 |   53672 |

**✅ time-provider (fixed)** is fastest:

- 1.08x faster than time-provider (manual) (+8.1%, previous was 1.00x)
- 2.51x faster than time-provider (compat) (+0.2%, previous was 2.51x)
- 13.94x faster than sinon fake-timers (+89.6%, previous was 7.35x)
- 16.89x faster than jest fake-timers (modern) (+89.8%, previous was 8.90x)

### read timestamp now 5000 times _(median across 5 passes)_

| name                      |        hz | mean (ms) | p99 (ms) | samples |
| ------------------------- | --------: | --------: | -------: | ------: |
| time-provider (fixed)     | 154036.32 |    0.0065 |   0.0155 |  308847 |
| time-provider (manual)    | 144954.11 |    0.0069 |   0.0158 |  279310 |
| jest fake-timers (modern) |   7940.13 |    0.1259 |   0.1750 |   61667 |
| sinon fake-timers         |   6674.41 |    0.1498 |   0.2158 |   69725 |
| time-provider (compat)    |        -- |        -- |       -- |      -- |

**✅ time-provider (fixed)** is fastest:

- 1.06x faster than time-provider (manual) (-0.7%, previous was 1.07x)
- 19.40x faster than jest fake-timers (modern) (+141.9%, previous was 8.02x)
- 23.08x faster than sinon fake-timers (+141.7%, previous was 9.55x)

### convert 5000 ISO strings to UTC dates _(median across 5 passes)_

| name                      |     hz | mean (ms) | p99 (ms) | samples |
| ------------------------- | -----: | --------: | -------: | ------: |
| time-provider (manual)    | 635.01 |    1.5748 |   2.0039 |    3893 |
| time-provider (fixed)     | 622.82 |    1.6056 |   2.2007 |    3825 |
| jest fake-timers (modern) |     -- |        -- |       -- |      -- |
| sinon fake-timers         |     -- |        -- |       -- |      -- |
| time-provider (compat)    |     -- |        -- |       -- |      -- |

**✅ time-provider (manual)** is fastest:

- 1.02x faster than time-provider (fixed) (+0.0%, previous was 1.02x)

### record 5000 marks, measure between each pair, and read the entries _(median across 5 passes)_

| name                      |   hz | mean (ms) | p99 (ms) | samples |
| ------------------------- | ---: | --------: | -------: | ------: |
| time-provider (manual)    | 6.12 |  163.5166 | 171.6145 |     405 |
| time-provider (fixed)     | 6.10 |  163.8313 | 176.4533 |     405 |
| time-provider (compat)    | 6.02 |  166.1101 | 173.6581 |     405 |
| jest fake-timers (modern) |   -- |        -- |       -- |      -- |
| sinon fake-timers         |   -- |        -- |       -- |      -- |

**✅ time-provider (manual)** is fastest:

- 1.00x faster than time-provider (fixed) (-0.7%, previous was 1.01x)
- 1.02x faster than time-provider (compat) (+2.3%, previous was 0.99x)

## 2026-12-07T03:03:38.271Z - ([78ba51c](https://github.com/solidora/time-ts/commit/78ba51c))

Benchmarked with: Node v26.13.1 · @solidora/time 0.1.0 · @sinonjs/fake-timers 15.5.0 · @jest/fake-timers 30.5.2

### schedule 5000 timeouts, without time advance _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 4099.05 |    0.2440 |   0.9052 |   18896 |
| time-provider (sequential) | 3684.73 |    0.2714 |   1.0338 |   18043 |
| time-provider (compat)     | 2838.39 |    0.3523 |   1.6249 |   14241 |
| sinon fake-timers          |  201.92 |    4.9524 |  11.5687 |    3674 |
| jest fake-timers (modern)  |  197.78 |    5.0561 |  11.6874 |    3494 |

**✅ time-provider (manual)** is fastest:

- 1.11x faster than time-provider (sequential) (+4.9%, previous was 1.06x)
- 1.44x faster than time-provider (compat) (+4.6%, previous was 1.38x)
- 20.30x faster than sinon fake-timers (+13.4%, previous was 17.90x)
- 20.73x faster than jest fake-timers (modern) (+14.2%, previous was 18.15x)

### schedule 5000 timeouts, counting pending timers after each _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 3882.44 |    0.2576 |   1.0534 |   19457 |
| time-provider (sequential) | 3819.26 |    0.2618 |   1.1096 |   17736 |
| sinon fake-timers          |  193.91 |    5.1571 |  12.7978 |    3548 |
| jest fake-timers (modern)  |  190.15 |    5.2590 |  11.9052 |    3417 |
| time-provider (compat)     |      -- |        -- |       -- |      -- |

**✅ time-provider (manual)** is fastest:

- 1.02x faster than time-provider (sequential) (+3.5%, previous was 0.98x)
- 20.02x faster than sinon fake-timers (+14.6%, previous was 17.48x)
- 20.42x faster than jest fake-timers (modern) (+14.6%, previous was 17.81x)

### schedule 5000 timeouts, and clear them _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 2574.28 |    0.3885 |   1.2769 |   14445 |
| time-provider (manual)     | 2484.42 |    0.4025 |   0.9573 |   14266 |
| time-provider (compat)     | 1857.22 |    0.5384 |   2.0830 |   10772 |
| sinon fake-timers          |   88.18 |   11.3402 |  22.3887 |    1637 |
| jest fake-timers (modern)  |   84.79 |   11.7932 |  22.3409 |    1580 |

**✅ time-provider (sequential)** is fastest:

- 1.04x faster than time-provider (manual) (+3.9%, previous was 1.00x)
- 1.39x faster than time-provider (compat) (+3.4%, previous was 1.34x)
- 29.19x faster than sinon fake-timers (+6.6%, previous was 27.39x)
- 30.36x faster than jest fake-timers (modern) (+7.1%, previous was 28.35x)

### schedule 5000 timeouts, with time advance _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 2733.15 |    0.3659 |   1.1483 |   14377 |
| time-provider (manual)     | 2715.01 |    0.3683 |   1.2400 |   14345 |
| time-provider (compat)     | 2047.68 |    0.4884 |   1.9705 |   11036 |
| sinon fake-timers          |  154.22 |    6.4844 |  14.3467 |    2811 |
| jest fake-timers (modern)  |  148.62 |    6.7286 |  13.7811 |    2709 |

**✅ time-provider (sequential)** is fastest:

- 1.01x faster than time-provider (manual) (-4.1%, previous was 1.05x)
- 1.33x faster than time-provider (compat) (+2.7%, previous was 1.30x)
- 17.72x faster than sinon fake-timers (+0.1%, previous was 17.70x)
- 18.39x faster than jest fake-timers (modern) (-0.7%, previous was 18.52x)

### schedule 5000 timeouts, with 5000 time advances of 1ms _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 1034.53 |    0.9666 |   1.8555 |    6245 |
| time-provider (compat)     |  866.42 |    1.1542 |   3.2002 |    5229 |
| time-provider (sequential) |  541.53 |    1.8466 |   4.3988 |    2692 |
| sinon fake-timers          |    3.53 |  283.1050 | 319.4302 |    1215 |
| jest fake-timers (modern)  |    3.30 |  302.8952 | 342.9615 |    1215 |

**✅ time-provider (manual)** is fastest:

- 1.19x faster than time-provider (compat) (+3.8%, previous was 1.15x)
- 1.91x faster than time-provider (sequential) (+5.5%, previous was 1.81x)
- 292.88x faster than sinon fake-timers (+44.9%, previous was 202.09x)
- 313.35x faster than jest fake-timers (modern) (+48.3%, previous was 211.31x)

### schedule 5000 timeouts, with 5000 moves to absolute times 1ms apart _(median across 5 passes)_

| name                       |     hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | -----: | --------: | -------: | ------: |
| time-provider (manual)     | 701.23 |    1.4261 |   3.6441 |    4279 |
| sinon fake-timers          |   3.46 |  289.2264 | 329.6316 |    1215 |
| jest fake-timers (modern)  |   3.23 |  309.6737 | 344.3603 |    1215 |
| time-provider (compat)     |     -- |        -- |       -- |      -- |
| time-provider (sequential) |     -- |        -- |       -- |      -- |

**✅ time-provider (manual)** is fastest:

- 202.81x faster than sinon fake-timers (+32.4%, previous was 153.16x)
- 217.15x faster than jest fake-timers (modern) (+36.3%, previous was 159.35x)

### schedule 5000 timeouts, with 5000 wall clock jumps of 1ms _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 2549.85 |    0.3922 |   0.8875 |   13309 |
| jest fake-timers (modern)  |    4.86 |  205.7367 | 253.2433 |    1215 |
| sinon fake-timers          |    4.56 |  219.2233 | 265.2191 |    1215 |
| time-provider (compat)     |      -- |        -- |       -- |      -- |
| time-provider (sequential) |      -- |        -- |       -- |      -- |

**✅ time-provider (manual)** is fastest:

- 524.60x faster than jest fake-timers (modern) (+32.6%, previous was 395.73x)
- 558.99x faster than sinon fake-timers (+47.5%, previous was 379.04x)

### chain 5000 timeouts, each scheduling the next, with time advance _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 3875.41 |    0.2580 |   0.5046 |   21399 |
| time-provider (manual)     | 3779.19 |    0.2646 |   0.4862 |   21121 |
| time-provider (compat)     | 2793.70 |    0.3579 |   0.6487 |   15754 |
| sinon fake-timers          |  103.57 |    9.6555 |  16.9853 |    1945 |
| jest fake-timers (modern)  |  103.21 |    9.6885 |  17.1613 |    1906 |

**✅ time-provider (sequential)** is fastest:

- 1.03x faster than time-provider (manual) (+3.4%, previous was 0.99x)
- 1.39x faster than time-provider (compat) (+2.3%, previous was 1.36x)
- 37.42x faster than sinon fake-timers (+3.2%, previous was 36.26x)
- 37.55x faster than jest fake-timers (modern) (+3.2%, previous was 36.40x)

### chain 5000 0ms timeouts, each scheduling the next, with time advance _(median across 5 passes)_

| name                       |        hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | --------: | --------: | -------: | ------: |
| sinon fake-timers          | 128895.55 |    0.0078 |   0.0190 |  146529 |
| jest fake-timers (modern)  |  73397.24 |    0.0136 |   0.0294 |   95139 |
| time-provider (manual)     |   4343.38 |    0.2302 |   0.4300 |   23711 |
| time-provider (sequential) |   4238.95 |    0.2359 |   0.4510 |   23372 |
| time-provider (compat)     |   2967.03 |    0.3370 |   0.6378 |   16502 |

**❌ sinon fake-timers** is fastest:

- 1.76x faster than jest fake-timers (modern) (-16.0%, previous was 2.09x)
- 29.68x faster than time-provider (manual) (-37.0%, previous was 47.10x)
- 30.41x faster than time-provider (sequential) (-33.0%, previous was 45.39x)
- 43.44x faster than time-provider (compat) (-33.4%, previous was 65.24x)

### schedule 5000 timeouts with an AbortSignal, and abort them _(median across 5 passes)_

| name                       |    hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ----: | --------: | -------: | ------: |
| time-provider (manual)     | 42.77 |   23.3784 |  34.4707 |     405 |
| time-provider (sequential) | 41.20 |   24.2695 |  36.5421 |     405 |
| time-provider (compat)     | 40.08 |   24.9509 |  34.4943 |     405 |
| sinon fake-timers          | 25.72 |   38.8815 |  53.8945 |    1215 |
| jest fake-timers (modern)  | 25.71 |   38.8932 |  50.9290 |    1215 |

**✅ time-provider (manual)** is fastest:

- 1.04x faster than time-provider (sequential) (+4.5%, previous was 0.99x)
- 1.07x faster than time-provider (compat) (-5.1%, previous was 1.12x)
- 1.66x faster than sinon fake-timers (-7.1%, previous was 1.79x)
- 1.66x faster than jest fake-timers (modern) (-6.9%, previous was 1.79x)

### schedule 5000 recurring timers firing 10 times each, with time advance _(median across 5 passes)_

| name                       |     hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | -----: | --------: | -------: | ------: |
| time-provider (sequential) | 152.02 |    6.5782 |  14.9554 |     968 |
| time-provider (manual)     | 150.33 |    6.6520 |  15.9251 |     947 |
| time-provider (compat)     | 106.33 |    9.4044 |  24.3775 |     675 |
| sinon fake-timers          |   7.41 |  135.0021 | 149.1639 |    1215 |
| jest fake-timers (modern)  |   7.23 |  138.3452 | 154.8926 |    1215 |

**✅ time-provider (sequential)** is fastest:

- 1.01x faster than time-provider (manual) (+0.1%, previous was 1.01x)
- 1.43x faster than time-provider (compat) (+0.7%, previous was 1.42x)
- 20.52x faster than sinon fake-timers (-0.5%, previous was 20.62x)
- 21.03x faster than jest fake-timers (modern) (-2.3%, previous was 21.52x)

### fire an every-minute cron 5000 times, with time advance _(median across 5 passes)_

| name                       |    hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ----: | --------: | -------: | ------: |
| time-provider (manual)     | 15.99 |   62.5236 |  69.7087 |     405 |
| time-provider (sequential) | 15.95 |   62.6881 |  70.1431 |     405 |
| jest fake-timers (modern)  |    -- |        -- |       -- |      -- |
| sinon fake-timers          |    -- |        -- |       -- |      -- |
| time-provider (compat)     |    -- |        -- |       -- |      -- |

**✅ time-provider (manual)** is fastest:

- 1.00x faster than time-provider (sequential) (+0.3%, previous was 1.00x)

### schedule 5000 timeouts, and sleep until none is pending _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 1069.39 |    0.9351 |   2.0784 |    6492 |
| jest fake-timers (modern)  |      -- |        -- |       -- |      -- |
| sinon fake-timers          |      -- |        -- |       -- |      -- |
| time-provider (compat)     |      -- |        -- |       -- |      -- |
| time-provider (sequential) |      -- |        -- |       -- |      -- |

### schedule 5000 timeouts, and run all _(median across 5 passes)_

| name                       |     hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | -----: | --------: | -------: | ------: |
| time-provider (manual)     | 916.75 |    1.0908 |   2.8064 |    5567 |
| sinon fake-timers          |  85.38 |   11.7120 |  24.1724 |    1601 |
| jest fake-timers (modern)  |  84.04 |   11.8992 |  23.8643 |    1567 |
| time-provider (compat)     |     -- |        -- |       -- |      -- |
| time-provider (sequential) |     -- |        -- |       -- |      -- |

**✅ time-provider (manual)** is fastest:

- 10.74x faster than sinon fake-timers (+1.2%, previous was 10.61x)
- 10.91x faster than jest fake-timers (modern) (+1.7%, previous was 10.73x)

### schedule 5000 timeouts, and step to each next one _(median across 5 passes)_

| name                       |     hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | -----: | --------: | -------: | ------: |
| time-provider (manual)     | 980.06 |    1.0203 |   2.1274 |    5871 |
| sinon fake-timers          |  85.75 |   11.6617 |  24.6107 |    1598 |
| jest fake-timers (modern)  |   3.30 |  303.2599 | 343.3271 |    1215 |
| time-provider (compat)     |     -- |        -- |       -- |      -- |
| time-provider (sequential) |     -- |        -- |       -- |      -- |

**✅ time-provider (manual)** is fastest:

- 11.43x faster than sinon fake-timers (+3.6%, previous was 11.03x)
- 297.21x faster than jest fake-timers (modern) (+43.3%, previous was 207.38x)

### schedule 5000 timeouts, and run to the last one _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 1263.81 |    0.7913 |   2.2844 |    7571 |
| sinon fake-timers          |   84.95 |   11.7723 |  24.1334 |    1584 |
| jest fake-timers (modern)  |   83.64 |   11.9563 |  23.7017 |    1556 |
| time-provider (compat)     |      -- |        -- |       -- |      -- |
| time-provider (sequential) |      -- |        -- |       -- |      -- |

**✅ time-provider (manual)** is fastest:

- 14.88x faster than sinon fake-timers (+3.1%, previous was 14.43x)
- 15.11x faster than jest fake-timers (modern) (+2.2%, previous was 14.79x)

### schedule 5000 timeouts queueing 1 microtask each, with time advance and drain _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 2154.79 |    0.4641 |   1.6402 |   11767 |
| time-provider (sequential) | 2146.51 |    0.4659 |   1.6887 |   11585 |
| time-provider (compat)     | 1727.64 |    0.5788 |   2.1953 |    9364 |
| sinon fake-timers          |  147.67 |    6.7720 |  14.9278 |    2704 |
| jest fake-timers (modern)  |  142.83 |    7.0013 |  14.7868 |    2601 |

**✅ time-provider (manual)** is fastest:

- 1.00x faster than time-provider (sequential) (+2.4%, previous was 0.98x)
- 1.25x faster than time-provider (compat) (-1.9%, previous was 1.27x)
- 14.59x faster than sinon fake-timers (+4.0%, previous was 14.03x)
- 15.09x faster than jest fake-timers (modern) (+3.0%, previous was 14.65x)

### schedule 5000 timeouts queueing 10 microtasks each, with time advance and drain _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 1750.34 |    0.5713 |   1.8636 |    9700 |
| time-provider (manual)     | 1737.01 |    0.5757 |   1.8938 |    9770 |
| time-provider (compat)     | 1354.03 |    0.7385 |   2.4379 |    7564 |
| sinon fake-timers          |  130.83 |    7.6436 |  15.8264 |    2426 |
| jest fake-timers (modern)  |  126.18 |    7.9253 |  16.1561 |    2312 |

**✅ time-provider (sequential)** is fastest:

- 1.01x faster than time-provider (manual) (-0.2%, previous was 1.01x)
- 1.29x faster than time-provider (compat) (-4.2%, previous was 1.35x)
- 13.38x faster than sinon fake-timers (-0.3%, previous was 13.42x)
- 13.87x faster than jest fake-timers (modern) (+0.3%, previous was 13.83x)

### schedule 5000 intervals, without time advance _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 4012.68 |    0.2492 |   1.0032 |   19838 |
| time-provider (manual)     | 3897.62 |    0.2566 |   0.9553 |   19805 |
| time-provider (compat)     | 2710.42 |    0.3689 |   1.6667 |   13463 |
| sinon fake-timers          |  189.24 |    5.2842 |  12.7670 |    3466 |
| jest fake-timers (modern)  |  182.73 |    5.4725 |  13.0190 |    3311 |

**✅ time-provider (sequential)** is fastest:

- 1.03x faster than time-provider (manual) (-1.0%, previous was 1.04x)
- 1.48x faster than time-provider (compat) (+4.3%, previous was 1.42x)
- 21.20x faster than sinon fake-timers (+14.4%, previous was 18.54x)
- 21.96x faster than jest fake-timers (modern) (+13.3%, previous was 19.38x)

### schedule 5000 intervals, and clear them _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 2421.62 |    0.4129 |   1.3103 |   13924 |
| time-provider (sequential) | 2373.80 |    0.4213 |   0.9828 |   13732 |
| time-provider (compat)     | 1798.54 |    0.5560 |   2.1782 |   10342 |
| sinon fake-timers          |   76.79 |   13.0226 |  27.5962 |    1433 |
| jest fake-timers (modern)  |   74.53 |   13.4177 |  23.2264 |    1387 |

**✅ time-provider (manual)** is fastest:

- 1.02x faster than time-provider (sequential) (+5.7%, previous was 0.96x)
- 1.35x faster than time-provider (compat) (-1.4%, previous was 1.37x)
- 31.54x faster than sinon fake-timers (+3.1%, previous was 30.59x)
- 32.49x faster than jest fake-timers (modern) (+2.4%, previous was 31.74x)

### schedule 5000 intervals, with time advance _(median across 5 passes)_

| name                       |     hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | -----: | --------: | -------: | ------: |
| time-provider (manual)     | 174.59 |    5.7276 |  12.1091 |    1082 |
| time-provider (sequential) | 174.55 |    5.7291 |  11.9698 |    1080 |
| time-provider (compat)     | 155.59 |    6.4270 |  12.3732 |     962 |
| sinon fake-timers          |   9.87 |  101.3370 | 115.8636 |    1215 |
| jest fake-timers (modern)  |   9.57 |  104.4536 | 119.5464 |    1215 |

**✅ time-provider (manual)** is fastest:

- 1.00x faster than time-provider (sequential) (+0.0%, previous was 1.00x)
- 1.12x faster than time-provider (compat) (-1.6%, previous was 1.14x)
- 17.69x faster than sinon fake-timers (+4.3%, previous was 16.97x)
- 18.24x faster than jest fake-timers (modern) (+3.1%, previous was 17.68x)

### schedule 5000 intervals, with one sleep past them _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 1275.70 |    0.7839 |   1.3066 |    7205 |
| jest fake-timers (modern)  |      -- |        -- |       -- |      -- |
| sinon fake-timers          |      -- |        -- |       -- |      -- |
| time-provider (compat)     |      -- |        -- |       -- |      -- |
| time-provider (sequential) |      -- |        -- |       -- |      -- |

### schedule 5000 intervals queueing 1 microtask each, with time advance and drain _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 2889.19 |    0.3461 |   1.3323 |   15027 |
| time-provider (sequential) | 2887.80 |    0.3463 |   1.3532 |   14594 |
| time-provider (compat)     | 2183.52 |    0.4580 |   1.8391 |   11581 |
| sinon fake-timers          |  157.41 |    6.3527 |  12.6923 |    2864 |
| jest fake-timers (modern)  |  148.91 |    6.7153 |  14.1065 |    2720 |

**✅ time-provider (manual)** is fastest:

- 1.00x faster than time-provider (sequential) (+2.5%, previous was 0.98x)
- 1.32x faster than time-provider (compat) (+1.5%, previous was 1.30x)
- 18.35x faster than sinon fake-timers (+6.6%, previous was 17.21x)
- 19.40x faster than jest fake-timers (modern) (+7.8%, previous was 18.00x)

### schedule 5000 intervals queueing 10 microtasks each, with time advance and drain _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 2619.64 |    0.3817 |   1.3874 |   13647 |
| time-provider (sequential) | 2572.43 |    0.3887 |   1.3679 |   13266 |
| time-provider (compat)     | 1992.68 |    0.5018 |   1.8919 |   10319 |
| sinon fake-timers          |  146.37 |    6.8321 |  14.2138 |    2710 |
| jest fake-timers (modern)  |  141.40 |    7.0720 |  15.6531 |    2579 |

**✅ time-provider (manual)** is fastest:

- 1.02x faster than time-provider (sequential) (-0.2%, previous was 1.02x)
- 1.31x faster than time-provider (compat) (-4.0%, previous was 1.37x)
- 17.90x faster than sinon fake-timers (+6.3%, previous was 16.84x)
- 18.53x faster than jest fake-timers (modern) (+5.3%, previous was 17.59x)

### queue 5000 microtasks, and drain without time advance _(median across 5 passes)_

| name                       |       hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | -------: | --------: | -------: | ------: |
| time-provider (sequential) | 11065.57 |    0.0904 |   0.4405 |   52691 |
| time-provider (manual)     | 11029.41 |    0.0907 |   0.4413 |   51919 |
| time-provider (compat)     |  8272.31 |    0.1209 |   0.4382 |   41239 |
| sinon fake-timers          |  2093.16 |    0.4777 |   1.2014 |   30981 |
| jest fake-timers (modern)  |  1932.35 |    0.5175 |   1.3498 |   26644 |

**✅ time-provider (sequential)** is fastest:

- 1.00x faster than time-provider (manual) (+1.7%, previous was 0.99x)
- 1.34x faster than time-provider (compat) (+1.2%, previous was 1.32x)
- 5.29x faster than sinon fake-timers (+6.0%, previous was 4.99x)
- 5.73x faster than jest fake-timers (modern) (+8.0%, previous was 5.30x)

### chain 5000 microtasks, each queueing the next, and drain _(median across 5 passes)_

| name                       |       hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | -------: | --------: | -------: | ------: |
| time-provider (sequential) | 14499.46 |    0.0690 |   0.1239 |   66783 |
| time-provider (manual)     | 14427.65 |    0.0693 |   0.1265 |   67191 |
| time-provider (compat)     | 10181.33 |    0.0982 |   0.1727 |   49445 |
| sinon fake-timers          |  2134.76 |    0.4684 |   1.2212 |   31337 |
| jest fake-timers (modern)  |  1979.29 |    0.5052 |   1.3829 |   27194 |

**✅ time-provider (sequential)** is fastest:

- 1.00x faster than time-provider (manual) (+1.8%, previous was 0.99x)
- 1.42x faster than time-provider (compat) (-1.0%, previous was 1.44x)
- 6.79x faster than sinon fake-timers (+6.6%, previous was 6.37x)
- 7.33x faster than jest fake-timers (modern) (+6.9%, previous was 6.85x)

### queue 5000 microtasks, with time advance and drain _(median across 5 passes)_

| name                       |       hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | -------: | --------: | -------: | ------: |
| time-provider (sequential) | 10108.91 |    0.0989 |   0.4368 |   50482 |
| time-provider (manual)     | 10079.94 |    0.0992 |   0.4536 |   50115 |
| time-provider (compat)     |  8213.40 |    0.1218 |   0.4269 |   41794 |
| sinon fake-timers          |  2054.38 |    0.4868 |   1.2165 |   30344 |
| jest fake-timers (modern)  |  1914.66 |    0.5223 |   1.3803 |   26345 |

**✅ time-provider (sequential)** is fastest:

- 1.00x faster than time-provider (manual) (+1.4%, previous was 0.99x)
- 1.23x faster than time-provider (compat) (+2.3%, previous was 1.20x)
- 4.92x faster than sinon fake-timers (+7.1%, previous was 4.60x)
- 5.28x faster than jest fake-timers (modern) (+9.5%, previous was 4.82x)

### request 5000 idle callbacks, and drain _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 1720.82 |    0.5811 |   1.2306 |   10134 |
| time-provider (sequential) | 1690.64 |    0.5915 |   1.2343 |    9886 |
| time-provider (compat)     | 1683.08 |    0.5942 |   1.2690 |    9893 |
| sinon fake-timers          |   49.12 |   20.3602 |  26.5386 |    1215 |
| jest fake-timers (modern)  |      -- |        -- |       -- |      -- |

**✅ time-provider (manual)** is fastest:

- 1.02x faster than time-provider (sequential) (+0.8%, previous was 1.01x)
- 1.02x faster than time-provider (compat) (-0.7%, previous was 1.03x)
- 35.04x faster than sinon fake-timers (+4.3%, previous was 33.60x)

### request 5000 idle callbacks, and cancel them _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 1637.32 |    0.6108 |   1.5157 |    9221 |
| time-provider (manual)     | 1625.99 |    0.6150 |   1.5223 |    9539 |
| time-provider (compat)     | 1603.60 |    0.6236 |   1.3856 |    9487 |
| sinon fake-timers          |   52.36 |   19.0978 |  25.5934 |    1215 |
| jest fake-timers (modern)  |      -- |        -- |       -- |      -- |

**✅ time-provider (sequential)** is fastest:

- 1.01x faster than time-provider (manual) (+1.0%, previous was 1.00x)
- 1.02x faster than time-provider (compat) (-0.3%, previous was 1.02x)
- 31.27x faster than sinon fake-timers (+1.8%, previous was 30.73x)

### request 5000 idle callbacks with timeouts, with time advance _(median across 5 passes)_

| name                       |     hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | -----: | --------: | -------: | ------: |
| time-provider (compat)     | 116.90 |    8.5542 |  26.7041 |     642 |
| time-provider (manual)     | 116.18 |    8.6073 |  27.8750 |     633 |
| time-provider (sequential) | 115.99 |    8.6215 |  27.9318 |     637 |
| sinon fake-timers          |  67.54 |   14.8067 |  24.0368 |    1276 |
| jest fake-timers (modern)  |     -- |        -- |       -- |      -- |

**✅ time-provider (compat)** is fastest:

- 1.01x faster than time-provider (manual) (+6.3%, previous was 0.95x)
- 1.01x faster than time-provider (sequential) (+9.1%, previous was 0.92x)
- 1.73x faster than sinon fake-timers (+7.8%, previous was 1.61x)

### request 5000 animation frames, with time advance _(median across 5 passes)_

| name                       |     hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | -----: | --------: | -------: | ------: |
| time-provider (compat)     | 994.78 |    1.0053 |   2.2902 |    6000 |
| time-provider (manual)     | 983.47 |    1.0168 |   2.2594 |    5973 |
| time-provider (sequential) | 977.98 |    1.0225 |   2.2932 |    5917 |
| sinon fake-timers          |  40.66 |   24.5944 |  29.8462 |    1215 |
| jest fake-timers (modern)  |  40.20 |   24.8735 |  29.2326 |    1215 |

**✅ time-provider (compat)** is fastest:

- 1.01x faster than time-provider (manual) (+2.2%, previous was 0.99x)
- 1.02x faster than time-provider (sequential) (+2.2%, previous was 0.99x)
- 24.47x faster than sinon fake-timers (+4.2%, previous was 23.47x)
- 24.74x faster than jest fake-timers (modern) (+4.4%, previous was 23.70x)

### create and dispose 5000 fake clocks _(median across 5 passes)_

| name                       |    hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ----: | --------: | -------: | ------: |
| time-provider (sequential) | 81.97 |   12.1996 |  24.5026 |     526 |
| time-provider (manual)     | 81.09 |   12.3320 |  24.2110 |     520 |
| time-provider (compat)     | 48.39 |   20.6670 |  31.7389 |     405 |
| sinon fake-timers          | 16.35 |   61.1691 |  77.2960 |    1215 |
| jest fake-timers (modern)  |  1.87 |  534.4055 | 575.9480 |    1215 |

**✅ time-provider (sequential)** is fastest:

- 1.01x faster than time-provider (manual) (+1.7%, previous was 0.99x)
- 1.69x faster than time-provider (compat) (+5.3%, previous was 1.61x)
- 5.01x faster than sinon fake-timers (-0.4%, previous was 5.03x)
- 43.81x faster than jest fake-timers (modern) (+13.4%, previous was 38.63x)

### request 5000 animation frames, and cancel them _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 1573.58 |    0.6355 |   1.4068 |    9180 |
| time-provider (compat)     | 1458.21 |    0.6858 |   1.3973 |    9005 |
| time-provider (sequential) | 1435.86 |    0.6964 |   1.4588 |    8582 |
| sinon fake-timers          |   42.39 |   23.5904 |  28.4560 |    1215 |
| jest fake-timers (modern)  |   40.88 |   24.4620 |  29.3129 |    1215 |

**✅ time-provider (manual)** is fastest:

- 1.08x faster than time-provider (compat) (+3.8%, previous was 1.04x)
- 1.10x faster than time-provider (sequential) (+2.4%, previous was 1.07x)
- 37.12x faster than sinon fake-timers (+2.5%, previous was 36.22x)
- 38.49x faster than jest fake-timers (modern) (+3.0%, previous was 37.37x)

### wait 5000 times, with time advance, and await them all _(median across 5 passes)_

| name                      |     hz | mean (ms) | p99 (ms) | samples |
| ------------------------- | -----: | --------: | -------: | ------: |
| time-provider (manual)    | 769.54 |    1.2995 |   2.6987 |    4611 |
| jest fake-timers (modern) |  78.78 |   12.6929 |  20.9582 |     507 |
| sinon fake-timers         |  74.95 |   13.3419 |  22.0547 |     494 |

**✅ time-provider (manual)** is fastest:

- 9.77x faster than jest fake-timers (modern) (+3.3%, previous was 9.46x)
- 10.27x faster than sinon fake-timers (+5.6%, previous was 9.72x)

### chain 5000 awaited waits, each scheduling the next, running all timers asynchronously _(median across 5 passes)_

| name                      |     hz | mean (ms) | p99 (ms) | samples |
| ------------------------- | -----: | --------: | -------: | ------: |
| time-provider (manual)    | 135.66 |    7.3712 |  15.9920 |     843 |
| jest fake-timers (modern) |  56.37 |   17.7390 |  26.3628 |     400 |
| sinon fake-timers         |  55.85 |   17.9056 |  24.5575 |     400 |

**✅ time-provider (manual)** is fastest:

- 2.41x faster than jest fake-timers (modern) (+9.9%, previous was 2.19x)
- 2.43x faster than sinon fake-timers (+9.9%, previous was 2.21x)

### read now 5000 times _(median across 5 passes)_

| name                      |      hz | mean (ms) | p99 (ms) | samples |
| ------------------------- | ------: | --------: | -------: | ------: |
| time-provider (fixed)     | 3044.83 |    0.3284 |   0.5382 |   17700 |
| time-provider (manual)    | 3007.25 |    0.3325 |   0.5708 |   16906 |
| jest fake-timers (modern) |  352.29 |    2.8386 |   3.4979 |    6146 |
| sinon fake-timers         |  351.48 |    2.8451 |   3.4305 |    6280 |
| time-provider (compat)    |      -- |        -- |       -- |      -- |

**✅ time-provider (fixed)** is fastest:

- 1.01x faster than time-provider (manual) (+0.2%, previous was 1.01x)
- 8.64x faster than jest fake-timers (modern) (+14.9%, previous was 7.52x)
- 8.66x faster than sinon fake-timers (+21.7%, previous was 7.12x)

### read monotonic now 5000 times _(median across 5 passes)_

| name                      |       hz | mean (ms) | p99 (ms) | samples |
| ------------------------- | -------: | --------: | -------: | ------: |
| time-provider (manual)    | 54639.75 |    0.0183 |   0.0362 |  153904 |
| time-provider (fixed)     | 54406.45 |    0.0184 |   0.0371 |  188203 |
| time-provider (compat)    | 21678.17 |    0.0461 |   0.0699 |   85883 |
| sinon fake-timers         |  7399.59 |    0.1351 |   0.2333 |   72722 |
| jest fake-timers (modern) |  6113.62 |    0.1636 |   0.2176 |   53617 |

**✅ time-provider (manual)** is fastest:

- 1.00x faster than time-provider (fixed) (+0.4%, previous was 1.00x)
- 2.52x faster than time-provider (compat) (-1.9%, previous was 2.57x)
- 7.38x faster than sinon fake-timers (+9.4%, previous was 6.75x)
- 8.94x faster than jest fake-timers (modern) (+9.4%, previous was 8.17x)

### read timestamp now 5000 times _(median across 5 passes)_

| name                      |       hz | mean (ms) | p99 (ms) | samples |
| ------------------------- | -------: | --------: | -------: | ------: |
| time-provider (fixed)     | 64039.66 |    0.0156 |   0.0284 |  213944 |
| time-provider (manual)    | 60042.34 |    0.0167 |   0.0325 |  177402 |
| jest fake-timers (modern) |  7981.63 |    0.1253 |   0.1709 |   61504 |
| sinon fake-timers         |  6706.96 |    0.1491 |   0.2160 |   69598 |
| time-provider (compat)    |       -- |        -- |       -- |      -- |

**✅ time-provider (fixed)** is fastest:

- 1.07x faster than time-provider (manual) (+6.7%, previous was 1.00x)
- 8.02x faster than jest fake-timers (modern) (+6.0%, previous was 7.57x)
- 9.55x faster than sinon fake-timers (+6.8%, previous was 8.94x)

### convert 5000 ISO strings to UTC dates _(median across 5 passes)_

| name                      |     hz | mean (ms) | p99 (ms) | samples |
| ------------------------- | -----: | --------: | -------: | ------: |
| time-provider (manual)    | 525.84 |    1.9017 |   2.4756 |    3179 |
| time-provider (fixed)     | 513.72 |    1.9466 |   2.5654 |    3184 |
| jest fake-timers (modern) |     -- |        -- |       -- |      -- |
| sinon fake-timers         |     -- |        -- |       -- |      -- |
| time-provider (compat)    |     -- |        -- |       -- |      -- |

**✅ time-provider (manual)** is fastest:

- 1.02x faster than time-provider (fixed) (+2.4%, previous was 1.00x)

### record 5000 marks, measure between each pair, and read the entries _(median across 5 passes)_

| name                      |   hz | mean (ms) | p99 (ms) | samples |
| ------------------------- | ---: | --------: | -------: | ------: |
| time-provider (compat)    | 5.80 |  172.3631 | 184.0850 |     405 |
| time-provider (manual)    | 5.76 |  173.5248 | 180.8965 |     405 |
| time-provider (fixed)     | 5.71 |  175.0277 | 182.1008 |     405 |
| jest fake-timers (modern) |   -- |        -- |       -- |      -- |
| sinon fake-timers         |   -- |        -- |       -- |      -- |

**✅ time-provider (compat)** is fastest:

- 1.01x faster than time-provider (manual) (-2.3%, previous was 1.03x)
- 1.02x faster than time-provider (fixed) (-2.4%, previous was 1.04x)

## 2026-11-30T00:13:38.212Z - ([b446f15](https://github.com/solidora/time-ts/commit/b446f15))

Benchmarked with: Node v26.13.1 · @solidora/time 4.3.0 · @sinonjs/fake-timers 15.5.0 · @jest/fake-timers 30.5.2

### schedule 5000 timeouts, without time advance _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 4708.02 |    0.2124 |   0.6832 |   23431 |
| time-provider (sequential) | 4433.51 |    0.2256 |   0.8165 |   23120 |
| time-provider (compat)     | 3409.31 |    0.2933 |   1.3764 |   17484 |
| sinon fake-timers          |  263.08 |    3.8011 |  10.3573 |    4672 |
| jest fake-timers (modern)  |  259.36 |    3.8556 |  10.3967 |    4528 |

**✅ time-provider (manual)** is fastest:

- 1.06x faster than time-provider (sequential) (+7.3%, previous was 0.99x)
- 1.38x faster than time-provider (compat)
- 17.90x faster than sinon fake-timers (-8.4%, previous was 19.53x)
- 18.15x faster than jest fake-timers (modern) (-9.6%, previous was 20.09x)

### schedule 5000 timeouts, counting pending timers after each _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 4570.19 |    0.2188 |   0.9261 |   22455 |
| time-provider (manual)     | 4489.70 |    0.2227 |   0.9087 |   22868 |
| sinon fake-timers          |  256.92 |    3.8922 |  10.8697 |    4634 |
| jest fake-timers (modern)  |  252.08 |    3.9671 |   9.8982 |    4460 |
| time-provider (compat)     |      -- |        -- |       -- |      -- |

**✅ time-provider (sequential)** is fastest:

- 1.02x faster than time-provider (manual)
- 17.79x faster than sinon fake-timers
- 18.13x faster than jest fake-timers (modern)

### schedule 5000 timeouts, and clear them _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 2965.66 |    0.3372 |   0.9818 |   17024 |
| time-provider (sequential) | 2956.25 |    0.3383 |   0.7610 |   17265 |
| time-provider (compat)     | 2206.13 |    0.4533 |   1.7068 |   13038 |
| sinon fake-timers          |  107.94 |    9.2645 |  19.3548 |    2007 |
| jest fake-timers (modern)  |  104.26 |    9.5910 |  20.0537 |    1910 |

**✅ time-provider (manual)** is fastest:

- 1.00x faster than time-provider (sequential) (+1.4%, previous was 0.99x)
- 1.34x faster than time-provider (compat)
- 27.48x faster than sinon fake-timers (+5.8%, previous was 25.97x)
- 28.44x faster than jest fake-timers (modern) (+3.7%, previous was 27.42x)

### schedule 5000 timeouts, with time advance _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 3479.48 |    0.2874 |   1.0054 |   18448 |
| time-provider (manual)     | 3326.67 |    0.3006 |   1.0768 |   17960 |
| time-provider (compat)     | 2677.83 |    0.3734 |   1.5115 |   14767 |
| sinon fake-timers          |  196.60 |    5.0866 |  12.5685 |    3557 |
| jest fake-timers (modern)  |  187.85 |    5.3235 |  12.2988 |    3391 |

**✅ time-provider (sequential)** is fastest:

- 1.05x faster than time-provider (manual) (+7.7%, previous was 0.97x)
- 1.30x faster than time-provider (compat)
- 17.70x faster than sinon fake-timers (+13.7%, previous was 15.56x)
- 18.52x faster than jest fake-timers (modern) (+17.0%, previous was 15.84x)

### schedule 5000 timeouts, with 5000 time advances of 1ms _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 1221.60 |    0.8186 |   1.9868 |    7411 |
| time-provider (compat)     | 1064.93 |    0.9390 |   2.7377 |    6398 |
| time-provider (sequential) |  673.30 |    1.4852 |   4.2367 |    3348 |
| sinon fake-timers          |    6.04 |  165.4310 | 192.7625 |    1215 |
| jest fake-timers (modern)  |    5.78 |  172.9768 | 202.5721 |    1215 |

**✅ time-provider (manual)** is fastest:

- 1.15x faster than time-provider (compat)
- 1.81x faster than time-provider (sequential) (+8.0%, previous was 1.68x)
- 202.09x faster than sinon fake-timers (+47.5%, previous was 137.04x)
- 211.31x faster than jest fake-timers (modern) (+53.7%, previous was 137.50x)

### schedule 5000 timeouts, with 5000 moves to absolute times 1ms apart _(median across 5 passes)_

| name                       |     hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | -----: | --------: | -------: | ------: |
| time-provider (manual)     | 907.13 |    1.1024 |   2.7972 |    5493 |
| sinon fake-timers          |   5.92 |  168.8406 | 202.1277 |    1215 |
| jest fake-timers (modern)  |   5.69 |  175.6664 | 206.2071 |    1215 |
| time-provider (compat)     |     -- |        -- |       -- |      -- |
| time-provider (sequential) |     -- |        -- |       -- |      -- |

**✅ time-provider (manual)** is fastest:

- 153.16x faster than sinon fake-timers
- 159.35x faster than jest fake-timers (modern)

### schedule 5000 timeouts, with 5000 wall clock jumps of 1ms _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 2926.52 |    0.3417 |   0.7990 |   15786 |
| sinon fake-timers          |    7.72 |  129.5192 | 150.2167 |    1215 |
| jest fake-timers (modern)  |    7.40 |  135.2219 | 160.8408 |    1215 |
| time-provider (compat)     |      -- |        -- |       -- |      -- |
| time-provider (sequential) |      -- |        -- |       -- |      -- |

**✅ time-provider (manual)** is fastest:

- 379.04x faster than sinon fake-timers
- 395.73x faster than jest fake-timers (modern)

### chain 5000 timeouts, each scheduling the next, with time advance _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 4635.91 |    0.2157 |   0.5017 |   25576 |
| time-provider (sequential) | 4597.30 |    0.2175 |   0.4704 |   26145 |
| time-provider (compat)     | 3388.96 |    0.2951 |   0.5834 |   19126 |
| sinon fake-timers          |  126.80 |    7.8866 |  18.0898 |    2341 |
| jest fake-timers (modern)  |  126.31 |    7.9171 |  17.8823 |    2311 |

**✅ time-provider (manual)** is fastest:

- 1.01x faster than time-provider (sequential) (+3.6%, previous was 0.97x)
- 1.37x faster than time-provider (compat)
- 36.56x faster than sinon fake-timers (+34.9%, previous was 27.11x)
- 36.70x faster than jest fake-timers (modern) (+33.5%, previous was 27.49x)

### chain 5000 0ms timeouts, each scheduling the next, with time advance _(median across 5 passes)_

| name                       |        hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | --------: | --------: | -------: | ------: |
| sinon fake-timers          | 235958.80 |    0.0042 |   0.0094 |  236189 |
| jest fake-timers (modern)  | 112941.87 |    0.0089 |   0.0210 |  145056 |
| time-provider (sequential) |   5198.85 |    0.1924 |   0.4239 |   28954 |
| time-provider (manual)     |   5009.38 |    0.1996 |   0.4350 |   27885 |
| time-provider (compat)     |   3616.78 |    0.2765 |   0.5346 |   20674 |

**❌ sinon fake-timers** is fastest:

- 2.09x faster than jest fake-timers (modern)
- 45.39x faster than time-provider (sequential)
- 47.10x faster than time-provider (manual)
- 65.24x faster than time-provider (compat)

### schedule 5000 timeouts with an AbortSignal, and abort them _(median across 5 passes)_

| name                       |    hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ----: | --------: | -------: | ------: |
| time-provider (sequential) | 54.76 |   18.2606 |  27.0188 |     405 |
| time-provider (manual)     | 54.39 |   18.3854 |  27.0195 |     405 |
| time-provider (compat)     | 48.36 |   20.6775 |  27.0201 |     405 |
| jest fake-timers (modern)  | 30.43 |   32.8580 |  43.5187 |    1215 |
| sinon fake-timers          | 30.37 |   32.9300 |  46.9694 |    1215 |

**✅ time-provider (sequential)** is fastest:

- 1.01x faster than time-provider (manual)
- 1.13x faster than time-provider (compat)
- 1.80x faster than jest fake-timers (modern)
- 1.80x faster than sinon fake-timers

### schedule 5000 recurring timers firing 10 times each, with time advance _(median across 5 passes)_

| name                       |     hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | -----: | --------: | -------: | ------: |
| time-provider (sequential) | 177.29 |    5.6403 |  11.4828 |    1114 |
| time-provider (manual)     | 175.12 |    5.7104 |  11.8300 |    1070 |
| time-provider (compat)     | 125.10 |    7.9938 |  19.9765 |     787 |
| sinon fake-timers          |   8.60 |  116.2814 | 151.0579 |    1215 |
| jest fake-timers (modern)  |   8.24 |  121.3606 | 140.3977 |    1215 |

**✅ time-provider (sequential)** is fastest:

- 1.01x faster than time-provider (manual)
- 1.42x faster than time-provider (compat)
- 20.62x faster than sinon fake-timers
- 21.52x faster than jest fake-timers (modern)

### fire an every-minute cron 5000 times, with time advance _(median across 5 passes)_

| name                       |    hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ----: | --------: | -------: | ------: |
| time-provider (manual)     | 21.30 |   46.9472 |  52.5595 |     405 |
| time-provider (sequential) | 21.29 |   46.9805 |  51.5929 |     405 |
| jest fake-timers (modern)  |    -- |        -- |       -- |      -- |
| sinon fake-timers          |    -- |        -- |       -- |      -- |
| time-provider (compat)     |    -- |        -- |       -- |      -- |

**✅ time-provider (manual)** is fastest:

- 1.00x faster than time-provider (sequential)

### schedule 5000 timeouts, and sleep until none is pending _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 1335.32 |    0.7489 |   1.4120 |    8028 |
| jest fake-timers (modern)  |      -- |        -- |       -- |      -- |
| sinon fake-timers          |      -- |        -- |       -- |      -- |
| time-provider (compat)     |      -- |        -- |       -- |      -- |
| time-provider (sequential) |      -- |        -- |       -- |      -- |

### schedule 5000 timeouts, and run all _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 1152.24 |    0.8679 |   2.1321 |    7040 |
| sinon fake-timers          |  108.63 |    9.2056 |  19.9364 |    2025 |
| jest fake-timers (modern)  |  107.39 |    9.3117 |  19.5994 |    1975 |
| time-provider (compat)     |      -- |        -- |       -- |      -- |
| time-provider (sequential) |      -- |        -- |       -- |      -- |

**✅ time-provider (manual)** is fastest:

- 10.61x faster than sinon fake-timers (+4.1%, previous was 10.19x)
- 10.73x faster than jest fake-timers (modern) (+3.6%, previous was 10.36x)

### schedule 5000 timeouts, and step to each next one _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 1201.28 |    0.8324 |   1.8747 |    7268 |
| sinon fake-timers          |  108.94 |    9.1794 |  20.4861 |    2019 |
| jest fake-timers (modern)  |    5.79 |  172.6316 | 204.3743 |    1215 |
| time-provider (compat)     |      -- |        -- |       -- |      -- |
| time-provider (sequential) |      -- |        -- |       -- |      -- |

**✅ time-provider (manual)** is fastest:

- 11.03x faster than sinon fake-timers (+5.3%, previous was 10.47x)
- 207.38x faster than jest fake-timers (modern) (+39.7%, previous was 148.49x)

### schedule 5000 timeouts, and run to the last one _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 1569.43 |    0.6372 |   1.8597 |    9468 |
| sinon fake-timers          |  108.76 |    9.1944 |  18.9693 |    2007 |
| jest fake-timers (modern)  |  106.09 |    9.4262 |  16.7419 |    1958 |
| time-provider (compat)     |      -- |        -- |       -- |      -- |
| time-provider (sequential) |      -- |        -- |       -- |      -- |

**✅ time-provider (manual)** is fastest:

- 14.43x faster than sinon fake-timers (+15.8%, previous was 12.46x)
- 14.79x faster than jest fake-timers (modern) (+18.5%, previous was 12.48x)

### schedule 5000 timeouts queueing 1 microtask each, with time advance and drain _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 2701.29 |    0.3702 |   1.2482 |   14810 |
| time-provider (manual)     | 2646.86 |    0.3778 |   1.3518 |   14694 |
| time-provider (compat)     | 2082.51 |    0.4802 |   1.8622 |   11681 |
| sinon fake-timers          |  188.66 |    5.3005 |  13.9229 |    3429 |
| jest fake-timers (modern)  |  180.70 |    5.5341 |  12.9885 |    3275 |

**✅ time-provider (sequential)** is fastest:

- 1.02x faster than time-provider (manual) (+2.1%, previous was 1.00x)
- 1.30x faster than time-provider (compat)
- 14.32x faster than sinon fake-timers (+0.8%, previous was 14.20x)
- 14.95x faster than jest fake-timers (modern) (+4.4%, previous was 14.32x)

### schedule 5000 timeouts queueing 10 microtasks each, with time advance and drain _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 2207.07 |    0.4531 |   1.3979 |   12473 |
| time-provider (manual)     | 2175.72 |    0.4596 |   1.5317 |   12331 |
| time-provider (compat)     | 1636.71 |    0.6110 |   2.0921 |    9234 |
| sinon fake-timers          |  164.46 |    6.0803 |  15.1152 |    2987 |
| jest fake-timers (modern)  |  159.59 |    6.2659 |  12.5242 |    2897 |

**✅ time-provider (sequential)** is fastest:

- 1.01x faster than time-provider (manual) (+1.9%, previous was 1.00x)
- 1.35x faster than time-provider (compat)
- 13.42x faster than sinon fake-timers (-0.6%, previous was 13.51x)
- 13.83x faster than jest fake-timers (modern) (+0.1%, previous was 13.81x)

### schedule 5000 intervals, without time advance _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 4692.48 |    0.2131 |   0.8086 |   23758 |
| time-provider (manual)     | 4511.17 |    0.2217 |   0.8767 |   23189 |
| time-provider (compat)     | 3307.46 |    0.3023 |   1.3413 |   17433 |
| sinon fake-timers          |  253.06 |    3.9516 |  10.4908 |    4547 |
| jest fake-timers (modern)  |  242.10 |    4.1305 |  10.7098 |    4282 |

**✅ time-provider (sequential)** is fastest:

- 1.04x faster than time-provider (manual) (+7.1%, previous was 0.97x)
- 1.42x faster than time-provider (compat)
- 18.54x faster than sinon fake-timers (-18.3%, previous was 22.69x)
- 19.38x faster than jest fake-timers (modern) (-15.6%, previous was 22.96x)

### schedule 5000 intervals, and clear them _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 2973.43 |    0.3363 |   0.8238 |   17161 |
| time-provider (manual)     | 2869.21 |    0.3485 |   1.0440 |   16590 |
| time-provider (compat)     | 2101.02 |    0.4760 |   1.7930 |   12125 |
| sinon fake-timers          |   93.79 |   10.6619 |  23.1579 |    1714 |
| jest fake-timers (modern)  |   90.39 |   11.0628 |  22.6827 |    1666 |

**✅ time-provider (sequential)** is fastest:

- 1.04x faster than time-provider (manual)
- 1.42x faster than time-provider (compat)
- 31.70x faster than sinon fake-timers
- 32.89x faster than jest fake-timers (modern)

### schedule 5000 intervals, with time advance _(median across 5 passes)_

| name                       |     hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | -----: | --------: | -------: | ------: |
| time-provider (manual)     | 206.88 |    4.8336 |   8.5242 |    1277 |
| time-provider (sequential) | 206.31 |    4.8471 |   8.2185 |    1273 |
| time-provider (compat)     | 181.28 |    5.5162 |  10.1492 |    1112 |
| sinon fake-timers          |  12.19 |   82.0298 |  96.2120 |    1215 |
| jest fake-timers (modern)  |  11.70 |   85.4572 | 101.5470 |    1215 |

**✅ time-provider (manual)** is fastest:

- 1.00x faster than time-provider (sequential) (+1.4%, previous was 0.99x)
- 1.14x faster than time-provider (compat)
- 16.97x faster than sinon fake-timers (+5.9%, previous was 16.02x)
- 17.68x faster than jest fake-timers (modern) (+7.6%, previous was 16.43x)

### schedule 5000 intervals, with one sleep past them _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 1555.08 |    0.6431 |   1.1222 |    9000 |
| jest fake-timers (modern)  |      -- |        -- |       -- |      -- |
| sinon fake-timers          |      -- |        -- |       -- |      -- |
| time-provider (compat)     |      -- |        -- |       -- |      -- |
| time-provider (sequential) |      -- |        -- |       -- |      -- |

### schedule 5000 intervals queueing 1 microtask each, with time advance and drain _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 3598.65 |    0.2779 |   1.0332 |   18880 |
| time-provider (manual)     | 3513.40 |    0.2846 |   1.0838 |   18581 |
| time-provider (compat)     | 2694.52 |    0.3711 |   1.4938 |   14402 |
| sinon fake-timers          |  204.12 |    4.8991 |  12.1154 |    3691 |
| jest fake-timers (modern)  |  195.18 |    5.1236 |  12.1869 |    3489 |

**✅ time-provider (sequential)** is fastest:

- 1.02x faster than time-provider (manual) (+3.5%, previous was 0.99x)
- 1.34x faster than time-provider (compat)
- 17.63x faster than sinon fake-timers (-26.2%, previous was 23.90x)
- 18.44x faster than jest fake-timers (modern) (-23.6%, previous was 24.15x)

### schedule 5000 intervals queueing 10 microtasks each, with time advance and drain _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 3193.20 |    0.3132 |   1.1160 |   16792 |
| time-provider (sequential) | 3117.83 |    0.3207 |   1.0974 |   16953 |
| time-provider (compat)     | 2329.45 |    0.4293 |   1.5891 |   12684 |
| sinon fake-timers          |  189.61 |    5.2739 |  13.2838 |    3428 |
| jest fake-timers (modern)  |  181.54 |    5.5084 |  13.1683 |    3271 |

**✅ time-provider (manual)** is fastest:

- 1.02x faster than time-provider (sequential) (+2.7%, previous was 1.00x)
- 1.37x faster than time-provider (compat)
- 16.84x faster than sinon fake-timers (-17.0%, previous was 20.29x)
- 17.59x faster than jest fake-timers (modern) (-14.5%, previous was 20.56x)

### queue 5000 microtasks, and drain without time advance _(median across 5 passes)_

| name                       |       hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | -------: | --------: | -------: | ------: |
| time-provider (manual)     | 12492.37 |    0.0800 |   0.4095 |   63389 |
| time-provider (sequential) | 12325.43 |    0.0811 |   0.4132 |   62681 |
| time-provider (compat)     |  9326.93 |    0.1072 |   0.4382 |   49391 |
| sinon fake-timers          |  2471.77 |    0.4046 |   1.0764 |   38236 |
| jest fake-timers (modern)  |  2324.20 |    0.4303 |   1.1979 |   33463 |

**✅ time-provider (manual)** is fastest:

- 1.01x faster than time-provider (sequential) (+2.7%, previous was 0.99x)
- 1.34x faster than time-provider (compat)
- 5.05x faster than sinon fake-timers (-8.0%, previous was 5.49x)
- 5.37x faster than jest fake-timers (modern) (-8.8%, previous was 5.90x)

### chain 5000 microtasks, each queueing the next, and drain _(median across 5 passes)_

| name                       |       hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | -------: | --------: | -------: | ------: |
| time-provider (manual)     | 16601.35 |    0.0602 |   0.0982 |   83298 |
| time-provider (sequential) | 16396.19 |    0.0610 |   0.1441 |   81243 |
| time-provider (compat)     | 11393.54 |    0.0878 |   0.1352 |   59845 |
| sinon fake-timers          |  2572.25 |    0.3888 |   1.1142 |   39310 |
| jest fake-timers (modern)  |  2391.99 |    0.4181 |   1.2665 |   34429 |

**✅ time-provider (manual)** is fastest:

- 1.01x faster than time-provider (sequential)
- 1.46x faster than time-provider (compat)
- 6.45x faster than sinon fake-timers
- 6.94x faster than jest fake-timers (modern)

### queue 5000 microtasks, with time advance and drain _(median across 5 passes)_

| name                       |       hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | -------: | --------: | -------: | ------: |
| time-provider (manual)     | 11251.38 |    0.0889 |   0.4185 |   59835 |
| time-provider (sequential) | 11131.97 |    0.0898 |   0.4223 |   59117 |
| time-provider (compat)     |  9249.95 |    0.1081 |   0.4417 |   49768 |
| sinon fake-timers          |  2422.48 |    0.4128 |   1.0912 |   37178 |
| jest fake-timers (modern)  |  2308.02 |    0.4333 |   1.1956 |   33441 |

**✅ time-provider (manual)** is fastest:

- 1.01x faster than time-provider (sequential) (+1.1%, previous was 1.00x)
- 1.22x faster than time-provider (compat)
- 4.64x faster than sinon fake-timers (-18.2%, previous was 5.68x)
- 4.87x faster than jest fake-timers (modern) (-20.7%, previous was 6.15x)

### request 5000 idle callbacks, and drain _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 2073.90 |    0.4822 |   1.0218 |   12182 |
| time-provider (sequential) | 2055.32 |    0.4865 |   1.0149 |   12363 |
| time-provider (compat)     | 2022.72 |    0.4944 |   1.0837 |   12016 |
| sinon fake-timers          |   61.71 |   16.2038 |  21.0433 |    1215 |
| jest fake-timers (modern)  |      -- |        -- |       -- |      -- |

**✅ time-provider (manual)** is fastest:

- 1.01x faster than time-provider (sequential) (+4.3%, previous was 0.97x)
- 1.03x faster than time-provider (compat)
- 33.60x faster than sinon fake-timers (+11.8%, previous was 30.05x)

### request 5000 idle callbacks, and cancel them _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 2030.49 |    0.4925 |   0.9984 |   12098 |
| time-provider (sequential) | 2024.94 |    0.4938 |   1.2012 |   11973 |
| time-provider (compat)     | 1977.31 |    0.5057 |   1.1416 |   11754 |
| sinon fake-timers          |   65.90 |   15.1738 |  23.5604 |    1250 |
| jest fake-timers (modern)  |      -- |        -- |       -- |      -- |

**✅ time-provider (manual)** is fastest:

- 1.00x faster than time-provider (sequential)
- 1.03x faster than time-provider (compat)
- 30.81x faster than sinon fake-timers

### request 5000 idle callbacks with timeouts, with time advance _(median across 5 passes)_

| name                       |     hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | -----: | --------: | -------: | ------: |
| time-provider (sequential) | 147.52 |    6.7789 |  21.4636 |     780 |
| time-provider (manual)     | 143.93 |    6.9477 |  20.5552 |     773 |
| time-provider (compat)     | 136.27 |    7.3382 |  22.2558 |     725 |
| sinon fake-timers          |  84.85 |   11.7850 |  19.6765 |    1580 |
| jest fake-timers (modern)  |     -- |        -- |       -- |      -- |

**✅ time-provider (sequential)** is fastest:

- 1.02x faster than time-provider (manual)
- 1.08x faster than time-provider (compat)
- 1.74x faster than sinon fake-timers

### request 5000 animation frames, with time advance _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 1222.94 |    0.8177 |   1.8042 |    7358 |
| time-provider (sequential) | 1216.74 |    0.8219 |   1.7287 |    7328 |
| time-provider (compat)     | 1210.59 |    0.8260 |   1.6770 |    7342 |
| sinon fake-timers          |   51.57 |   19.3910 |  22.9165 |    1215 |
| jest fake-timers (modern)  |   51.09 |   19.5715 |  23.0435 |    1215 |

**✅ time-provider (manual)** is fastest:

- 1.01x faster than time-provider (sequential) (+0.5%, previous was 1.00x)
- 1.01x faster than time-provider (compat)
- 23.71x faster than sinon fake-timers (+20.6%, previous was 19.67x)
- 23.93x faster than jest fake-timers (modern) (+20.6%, previous was 19.84x)

### create and dispose 5000 fake clocks _(median across 5 passes)_

| name                       |     hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | -----: | --------: | -------: | ------: |
| time-provider (manual)     | 103.35 |    9.6756 |  20.3059 |     650 |
| time-provider (sequential) | 102.76 |    9.7315 |  19.9510 |     653 |
| time-provider (compat)     |  63.88 |   15.6550 |  25.6539 |     413 |
| sinon fake-timers          |  20.41 |   48.9905 |  63.4193 |    1215 |
| jest fake-timers (modern)  |   2.66 |  375.7490 | 413.7504 |    1215 |

**✅ time-provider (manual)** is fastest:

- 1.01x faster than time-provider (sequential)
- 1.62x faster than time-provider (compat)
- 5.06x faster than sinon fake-timers
- 38.83x faster than jest fake-timers (modern)

### request 5000 animation frames, and cancel them _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 1943.15 |    0.5146 |   1.2083 |   11742 |
| time-provider (compat)     | 1874.43 |    0.5335 |   1.2490 |   11106 |
| time-provider (sequential) | 1815.95 |    0.5507 |   1.0682 |   10951 |
| sinon fake-timers          |   53.65 |   18.6392 |  22.6418 |    1215 |
| jest fake-timers (modern)  |   52.00 |   19.2320 |  23.9843 |    1215 |

**✅ time-provider (manual)** is fastest:

- 1.04x faster than time-provider (compat)
- 1.07x faster than time-provider (sequential)
- 36.22x faster than sinon fake-timers
- 37.37x faster than jest fake-timers (modern)

### wait 5000 times, with time advance, and await them all _(median across 5 passes)_

| name                      |     hz | mean (ms) | p99 (ms) | samples |
| ------------------------- | -----: | --------: | -------: | ------: |
| time-provider (manual)    | 954.25 |    1.0479 |   1.9579 |    5714 |
| jest fake-timers (modern) | 100.86 |    9.9151 |  17.6651 |     619 |
| sinon fake-timers         |  98.17 |   10.1869 |  17.1998 |     612 |

**✅ time-provider (manual)** is fastest:

- 9.46x faster than jest fake-timers (modern)
- 9.72x faster than sinon fake-timers

### chain 5000 awaited waits, each scheduling the next, running all timers asynchronously _(median across 5 passes)_

| name                      |     hz | mean (ms) | p99 (ms) | samples |
| ------------------------- | -----: | --------: | -------: | ------: |
| time-provider (manual)    | 146.21 |    6.8396 |  13.0751 |     904 |
| jest fake-timers (modern) |  66.73 |   14.9868 |  23.7977 |     420 |
| sinon fake-timers         |  66.23 |   15.0987 |  21.8923 |     432 |

**✅ time-provider (manual)** is fastest:

- 2.19x faster than jest fake-timers (modern)
- 2.21x faster than sinon fake-timers

### read now 5000 times _(median across 5 passes)_

| name                      |      hz | mean (ms) | p99 (ms) | samples |
| ------------------------- | ------: | --------: | -------: | ------: |
| time-provider (fixed)     | 3669.19 |    0.2725 |   0.4784 |   21425 |
| time-provider (manual)    | 3641.61 |    0.2746 |   0.4624 |   20854 |
| sinon fake-timers         |  515.13 |    1.9413 |   2.5578 |    9092 |
| jest fake-timers (modern) |  488.07 |    2.0489 |   2.8797 |    8388 |
| time-provider (compat)    |      -- |        -- |       -- |      -- |

**✅ time-provider (fixed)** is fastest:

- 1.01x faster than time-provider (manual)
- 7.12x faster than sinon fake-timers
- 7.52x faster than jest fake-timers (modern)

### read monotonic now 5000 times _(median across 5 passes)_

| name                      |       hz | mean (ms) | p99 (ms) | samples |
| ------------------------- | -------: | --------: | -------: | ------: |
| time-provider (manual)    | 64785.55 |    0.0154 |   0.0265 |  216441 |
| time-provider (fixed)     | 64542.87 |    0.0155 |   0.0260 |  236565 |
| time-provider (compat)    | 25225.18 |    0.0396 |   0.0595 |  112632 |
| sinon fake-timers         |  9602.08 |    0.1041 |   0.1634 |  102872 |
| jest fake-timers (modern) |  7933.58 |    0.1260 |   0.1893 |   74860 |

**✅ time-provider (manual)** is fastest:

- 1.00x faster than time-provider (fixed)
- 2.57x faster than time-provider (compat)
- 6.75x faster than sinon fake-timers (-5.4%, previous was 7.13x)
- 8.17x faster than jest fake-timers (modern) (-11.0%, previous was 9.18x)

### read timestamp now 5000 times _(median across 5 passes)_

| name                      |       hz | mean (ms) | p99 (ms) | samples |
| ------------------------- | -------: | --------: | -------: | ------: |
| time-provider (manual)    | 73040.28 |    0.0137 |   0.0230 |  234680 |
| time-provider (fixed)     | 73014.90 |    0.0137 |   0.0225 |  257746 |
| jest fake-timers (modern) |  9646.31 |    0.1037 |   0.1469 |   83209 |
| sinon fake-timers         |  8164.79 |    0.1225 |   0.1774 |   94346 |
| time-provider (compat)    |       -- |        -- |       -- |      -- |

**✅ time-provider (manual)** is fastest:

- 1.00x faster than time-provider (fixed)
- 7.57x faster than jest fake-timers (modern)
- 8.95x faster than sinon fake-timers

### convert 5000 ISO strings to UTC dates _(median across 5 passes)_

| name                      |     hz | mean (ms) | p99 (ms) | samples |
| ------------------------- | -----: | --------: | -------: | ------: |
| time-provider (manual)    | 728.95 |    1.3718 |   2.4447 |    4436 |
| time-provider (fixed)     | 727.26 |    1.3750 |   1.6587 |    4467 |
| jest fake-timers (modern) |     -- |        -- |       -- |      -- |
| sinon fake-timers         |     -- |        -- |       -- |      -- |
| time-provider (compat)    |     -- |        -- |       -- |      -- |

**✅ time-provider (manual)** is fastest:

- 1.00x faster than time-provider (fixed)

### record 5000 marks, measure between each pair, and read the entries _(median across 5 passes)_

| name                      |   hz | mean (ms) | p99 (ms) | samples |
| ------------------------- | ---: | --------: | -------: | ------: |
| time-provider (compat)    | 7.32 |  136.6065 | 176.0166 |     405 |
| time-provider (manual)    | 7.08 |  141.3369 | 147.3637 |     405 |
| time-provider (fixed)     | 7.06 |  141.6932 | 149.2268 |     405 |
| jest fake-timers (modern) |   -- |        -- |       -- |      -- |
| sinon fake-timers         |   -- |        -- |       -- |      -- |

**✅ time-provider (compat)** is fastest:

- 1.03x faster than time-provider (manual)
- 1.04x faster than time-provider (fixed)

## 2026-11-16T23:56:29.446Z - ([2dcb96d](https://github.com/solidora/time-ts/commit/2dcb96d))

Benchmarked with: Node v26.13.1 · @solidora/time 4.2.0 · @sinonjs/fake-timers 15.4.0 · @jest/fake-timers 30.5.2

### schedule 5000 timeouts, without time advance _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 6413.47 |    0.1559 |   0.4525 |   35986 |
| time-provider (manual)     | 6347.28 |    0.1575 |   0.4546 |   35394 |
| sinon fake-timers          |  324.93 |    3.0776 |   8.8256 |    3912 |
| jest fake-timers (modern)  |  316.02 |    3.1644 |   8.7171 |    3743 |

**✅ time-provider (sequential)** is fastest:

- 1.01x faster than time-provider (manual) (+1.1%, previous was 1.00x)
- 19.74x faster than sinon fake-timers (-14.5%, previous was 23.08x)
- 20.29x faster than jest fake-timers (modern) (-16.3%, previous was 24.23x)

### schedule 5000 timeouts, and clear them _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 3670.37 |    0.2725 |   0.8394 |   19849 |
| time-provider (manual)     | 3629.96 |    0.2755 |   0.6710 |   20487 |
| sinon fake-timers          |  139.76 |    7.1551 |  16.6233 |    1739 |
| jest fake-timers (modern)  |  132.38 |    7.5541 |  16.7868 |    1625 |

**✅ time-provider (sequential)** is fastest:

- 1.01x faster than time-provider (manual) (+10.2%, previous was 0.92x)
- 26.26x faster than sinon fake-timers (+24.0%, previous was 21.17x)
- 27.73x faster than jest fake-timers (modern) (+19.5%, previous was 23.21x)

### schedule 5000 timeouts, with time advance _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 3909.84 |    0.2558 |   1.0436 |   22644 |
| time-provider (sequential) | 3797.71 |    0.2633 |   1.0976 |   20948 |
| sinon fake-timers          |  244.03 |    4.0978 |  10.7214 |    2973 |
| jest fake-timers (modern)  |  239.79 |    4.1703 |  10.4116 |    2877 |

**✅ time-provider (manual)** is fastest:

- 1.03x faster than time-provider (sequential) (+2.0%, previous was 1.01x)
- 16.02x faster than sinon fake-timers (-19.4%, previous was 19.87x)
- 16.31x faster than jest fake-timers (modern) (-24.1%, previous was 21.49x)

### schedule 5000 timeouts, with 5000 time advances of 1ms _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 1442.47 |    0.6933 |   1.0980 |    8547 |
| time-provider (sequential) |  861.09 |    1.1613 |   1.8011 |    4199 |
| sinon fake-timers          |   10.53 |   95.0022 | 105.6267 |     810 |
| jest fake-timers (modern)  |   10.49 |   95.3206 | 107.3273 |     810 |

**✅ time-provider (manual)** is fastest:

- 1.68x faster than time-provider (sequential) (-0.6%, previous was 1.69x)
- 137.04x faster than sinon fake-timers (-12.0%, previous was 155.75x)
- 137.50x faster than jest fake-timers (modern) (-12.5%, previous was 157.06x)

### chain 5000 timeouts, each scheduling the next, with time advance _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 5343.49 |    0.1871 |   0.3449 |   29165 |
| time-provider (manual)     | 5200.31 |    0.1923 |   0.3193 |   30930 |
| sinon fake-timers          |  191.83 |    5.2130 |  11.3207 |    2367 |
| jest fake-timers (modern)  |  189.16 |    5.2866 |  13.0688 |    2319 |

**✅ time-provider (sequential)** is fastest:

- 1.03x faster than time-provider (manual) (+3.4%, previous was 1.00x)
- 27.86x faster than sinon fake-timers (-1.6%, previous was 28.32x)
- 28.25x faster than jest fake-timers (modern) (-0.9%, previous was 28.51x)

### schedule 5000 timeouts, and run all _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 1385.80 |    0.7216 |   0.9788 |    8328 |
| sinon fake-timers          |  135.99 |    7.3535 |  16.4291 |    1688 |
| jest fake-timers (modern)  |  133.75 |    7.4765 |  16.2266 |    1653 |
| time-provider (sequential) |      -- |        -- |       -- |      -- |

**✅ time-provider (manual)** is fastest:

- 10.19x faster than sinon fake-timers (+4.0%, previous was 9.80x)
- 10.36x faster than jest fake-timers (modern) (+1.3%, previous was 10.23x)

### schedule 5000 timeouts, and step to each next one _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 1452.56 |    0.6884 |   0.9632 |    8661 |
| sinon fake-timers          |  138.76 |    7.2068 |  16.4268 |    1722 |
| jest fake-timers (modern)  |    9.78 |  102.2241 | 112.9496 |     810 |
| time-provider (sequential) |      -- |        -- |       -- |      -- |

**✅ time-provider (manual)** is fastest:

- 10.47x faster than sinon fake-timers (+0.6%, previous was 10.41x)
- 148.49x faster than jest fake-timers (modern) (-12.9%, previous was 170.50x)

### schedule 5000 timeouts, and run to the last one _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 1685.03 |    0.5935 |   0.8956 |   10029 |
| sinon fake-timers          |  135.26 |    7.3930 |  16.6819 |    1687 |
| jest fake-timers (modern)  |  135.01 |    7.4067 |  16.3528 |    1664 |
| time-provider (sequential) |      -- |        -- |       -- |      -- |

**✅ time-provider (manual)** is fastest:

- 12.46x faster than sinon fake-timers (-2.1%, previous was 12.73x)
- 12.48x faster than jest fake-timers (modern) (-6.2%, previous was 13.30x)

### schedule 5000 timeouts queueing 1 microtask each, with time advance and drain _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 3247.66 |    0.3079 |   1.2538 |   18875 |
| time-provider (sequential) | 3246.86 |    0.3080 |   1.2521 |   19138 |
| sinon fake-timers          |  228.63 |    4.3739 |  10.5391 |    2812 |
| jest fake-timers (modern)  |  226.66 |    4.4120 |  10.3864 |    2748 |

**✅ time-provider (manual)** is fastest:

- 1.00x faster than time-provider (sequential) (+0.0%, previous was 1.00x)
- 14.21x faster than sinon fake-timers (-14.8%, previous was 16.67x)
- 14.33x faster than jest fake-timers (modern) (-18.1%, previous was 17.50x)

### schedule 5000 timeouts queueing 10 microtasks each, with time advance and drain _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 2601.59 |    0.3844 |   0.7259 |   15300 |
| time-provider (sequential) | 2589.44 |    0.3862 |   0.7451 |   15181 |
| sinon fake-timers          |  191.73 |    5.2157 |  12.6116 |    2363 |
| jest fake-timers (modern)  |  187.49 |    5.3335 |  12.7867 |    2269 |

**✅ time-provider (manual)** is fastest:

- 1.00x faster than time-provider (sequential) (+1.2%, previous was 0.99x)
- 13.57x faster than sinon fake-timers (-3.9%, previous was 14.12x)
- 13.88x faster than jest fake-timers (modern) (-9.7%, previous was 15.37x)

### schedule 5000 intervals, without time advance _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 7167.70 |    0.1395 |   0.4044 |   41063 |
| time-provider (sequential) | 6962.33 |    0.1436 |   0.4119 |   39436 |
| sinon fake-timers          |  306.81 |    3.2594 |   9.2299 |    3726 |
| jest fake-timers (modern)  |  303.29 |    3.2972 |   9.7364 |    3616 |

**✅ time-provider (manual)** is fastest:

- 1.03x faster than time-provider (sequential) (+3.7%, previous was 0.99x)
- 23.36x faster than sinon fake-timers (+11.1%, previous was 21.03x)
- 23.63x faster than jest fake-timers (modern) (+5.9%, previous was 22.32x)

### schedule 5000 intervals, with time advance _(median across 5 passes)_

| name                       |     hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | -----: | --------: | -------: | ------: |
| time-provider (sequential) | 211.32 |    4.7321 |   6.5557 |    1325 |
| time-provider (manual)     | 208.96 |    4.7856 |   6.5637 |    1310 |
| sinon fake-timers          |  13.04 |   76.7011 |  89.3896 |     810 |
| jest fake-timers (modern)  |  12.72 |   78.6251 |  94.4991 |     810 |

**✅ time-provider (sequential)** is fastest:

- 1.01x faster than time-provider (manual) (+1.0%, previous was 1.00x)
- 16.21x faster than sinon fake-timers (-13.3%, previous was 18.69x)
- 16.62x faster than jest fake-timers (modern) (-14.2%, previous was 19.37x)

### schedule 5000 intervals queueing 1 microtask each, with time advance and drain _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 5460.41 |    0.1831 |   0.4722 |   31313 |
| time-provider (sequential) | 5403.26 |    0.1851 |   0.4730 |   30969 |
| sinon fake-timers          |  226.06 |    4.4236 |  11.0040 |    2762 |
| jest fake-timers (modern)  |  223.78 |    4.4686 |  11.3918 |    2712 |

**✅ time-provider (manual)** is fastest:

- 1.01x faster than time-provider (sequential) (+1.0%, previous was 1.00x)
- 24.15x faster than sinon fake-timers (-2.1%, previous was 24.66x)
- 24.40x faster than jest fake-timers (modern) (-6.3%, previous was 26.04x)

### schedule 5000 intervals queueing 10 microtasks each, with time advance and drain _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 4240.09 |    0.2358 |   0.4924 |   24448 |
| time-provider (manual)     | 4228.26 |    0.2365 |   0.4899 |   24537 |
| sinon fake-timers          |  208.40 |    4.7985 |  11.1241 |    2560 |
| jest fake-timers (modern)  |  205.65 |    4.8627 |  11.6998 |    2487 |

**✅ time-provider (sequential)** is fastest:

- 1.00x faster than time-provider (manual) (+0.7%, previous was 0.99x)
- 20.35x faster than sinon fake-timers (-1.6%, previous was 20.68x)
- 20.62x faster than jest fake-timers (modern) (-4.2%, previous was 21.52x)

### queue 5000 microtasks, and drain without time advance _(median across 5 passes)_

| name                       |       hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | -------: | --------: | -------: | ------: |
| time-provider (sequential) | 14435.21 |    0.0693 |   0.2445 |   79794 |
| time-provider (manual)     | 14246.40 |    0.0702 |   0.2432 |   78420 |
| sinon fake-timers          |  2594.48 |    0.3854 |   0.8294 |   27046 |
| jest fake-timers (modern)  |  2416.50 |    0.4138 |   0.9245 |   23663 |

**✅ time-provider (sequential)** is fastest:

- 1.01x faster than time-provider (manual) (+3.2%, previous was 0.98x)
- 5.56x faster than sinon fake-timers (+34.8%, previous was 4.13x)
- 5.97x faster than jest fake-timers (modern) (+36.2%, previous was 4.38x)

### queue 5000 microtasks, with time advance and drain _(median across 5 passes)_

| name                       |       hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | -------: | --------: | -------: | ------: |
| time-provider (manual)     | 14391.01 |    0.0695 |   0.2439 |   79229 |
| time-provider (sequential) | 14322.66 |    0.0698 |   0.2482 |   78459 |
| sinon fake-timers          |  2535.46 |    0.3944 |   0.8480 |   26485 |
| jest fake-timers (modern)  |  2341.82 |    0.4270 |   0.9297 |   23269 |

**✅ time-provider (manual)** is fastest:

- 1.00x faster than time-provider (sequential) (+2.0%, previous was 0.98x)
- 5.68x faster than sinon fake-timers (+40.6%, previous was 4.04x)
- 6.15x faster than jest fake-timers (modern) (+42.0%, previous was 4.33x)

### request 5000 idle callbacks, and drain _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 2402.89 |    0.4162 |   0.9494 |   14225 |
| time-provider (manual)     | 2324.10 |    0.4303 |   0.9744 |   13951 |
| sinon fake-timers          |   77.35 |   12.9281 |  18.3275 |     984 |
| jest fake-timers (modern)  |      -- |        -- |       -- |      -- |

**✅ time-provider (sequential)** is fastest:

- 1.03x faster than time-provider (manual) (+3.0%, previous was 1.00x)
- 31.06x faster than sinon fake-timers (+6.0%, previous was 29.31x)

### request 5000 animation frames, with time advance _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 1211.91 |    0.8251 |   1.3442 |    7211 |
| time-provider (sequential) | 1211.34 |    0.8255 |   1.3745 |    7186 |
| sinon fake-timers          |   61.60 |   16.2334 |  22.6692 |     810 |
| jest fake-timers (modern)  |   61.09 |   16.3684 |  21.5337 |     810 |

**✅ time-provider (manual)** is fastest:

- 1.00x faster than time-provider (sequential) (+0.0%, previous was 1.00x)
- 19.67x faster than sinon fake-timers (-6.6%, previous was 21.07x)
- 19.84x faster than jest fake-timers (modern) (-7.2%, previous was 21.39x)

### read now 5000 times _(median across 5 passes)_

| name                      |      hz | mean (ms) | p99 (ms) | samples |
| ------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)    | 4890.14 |    0.2045 |   0.3290 |   28920 |
| jest fake-timers (modern) |  663.18 |    1.5079 |   2.1037 |    3851 |
| sinon fake-timers         |  654.46 |    1.5280 |   1.9386 |    3895 |

**✅ time-provider (manual)** is fastest:

- 7.37x faster than jest fake-timers (modern) (-9.0%, previous was 8.10x)
- 7.47x faster than sinon fake-timers (-10.8%, previous was 8.37x)

### read monotonic now 5000 times _(median across 5 passes)_

| name                      |       hz | mean (ms) | p99 (ms) | samples |
| ------------------------- | -------: | --------: | -------: | ------: |
| time-provider (manual)    | 79125.39 |    0.0126 |   0.0208 |  326588 |
| sinon fake-timers         | 11094.20 |    0.0901 |   0.1456 |   41796 |
| jest fake-timers (modern) |  8616.98 |    0.1160 |   0.1626 |   31249 |

**✅ time-provider (manual)** is fastest:

- 7.13x faster than sinon fake-timers (-9.1%, previous was 7.84x)
- 9.18x faster than jest fake-timers (modern) (-7.0%, previous was 9.87x)

## 2026-10-29T14:26:50.220Z - ([6f85ab4](https://github.com/solidora/time-ts/commit/6f85ab4))

Benchmarked with: Node v24.22.2 · @solidora/time 4.1.1 · @sinonjs/fake-timers 15.4.0 · @jest/fake-timers 30.5.2

### schedule 5000 timeouts, without time advance _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 3913.95 |    0.2555 |   0.9125 |   20676 |
| time-provider (sequential) | 3909.76 |    0.2558 |   0.9162 |   21528 |
| sinon fake-timers          |  169.41 |    5.9028 |  19.4905 |    2072 |
| jest fake-timers (modern)  |  161.36 |    6.1974 |  20.3623 |    1957 |

**✅ time-provider (manual)** is fastest:

- 1.00x faster than time-provider (sequential) (+1.8%, previous was 0.98x)
- 23.10x faster than sinon fake-timers (+303.3%, previous was 5.73x)
- 24.26x faster than jest fake-timers (modern) (+307.4%, previous was 5.95x)

### schedule 5000 timeouts, and clear them _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 2244.29 |    0.4456 |   1.2966 |   12803 |
| time-provider (sequential) | 2057.53 |    0.4860 |   1.3262 |   12210 |
| sinon fake-timers          |   97.18 |   10.2901 |  19.4601 |    1206 |
| jest fake-timers (modern)  |   88.65 |   11.2807 |  20.6901 |    1099 |

**✅ time-provider (manual)** is fastest:

- 1.09x faster than time-provider (sequential)
- 23.09x faster than sinon fake-timers
- 25.32x faster than jest fake-timers (modern)

### schedule 5000 timeouts, with time advance _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 2872.15 |    0.3482 |   1.0322 |   16302 |
| time-provider (sequential) | 2856.30 |    0.3501 |   1.0435 |   16377 |
| sinon fake-timers          |  144.52 |    6.9195 |  19.9152 |    1772 |
| jest fake-timers (modern)  |  133.62 |    7.4839 |  23.1055 |    1598 |

**✅ time-provider (manual)** is fastest:

- 1.01x faster than time-provider (sequential) (+2.2%, previous was 0.99x)
- 19.87x faster than sinon fake-timers (+177.4%, previous was 7.16x)
- 21.49x faster than jest fake-timers (modern) (+198.2%, previous was 7.21x)

### schedule 5000 timeouts, with 5000 time advances of 1ms _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 1012.91 |    0.9873 |   1.8451 |    6130 |
| time-provider (sequential) |  598.18 |    1.6717 |   3.0747 |    2992 |
| sinon fake-timers          |    6.50 |  153.7622 | 169.0520 |     810 |
| jest fake-timers (modern)  |    6.45 |  155.0625 | 186.0456 |     810 |

**✅ time-provider (manual)** is fastest:

- 1.69x faster than time-provider (sequential)
- 155.75x faster than sinon fake-timers
- 157.06x faster than jest fake-timers (modern)

### chain 5000 timeouts, each scheduling the next, with time advance _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 3608.96 |    0.2771 |   0.5910 |   20532 |
| time-provider (sequential) | 3595.65 |    0.2781 |   0.5838 |   21002 |
| sinon fake-timers          |  126.95 |    7.8770 |   8.5206 |    1565 |
| jest fake-timers (modern)  |  126.11 |    7.9299 |   8.7106 |    1536 |

**✅ time-provider (manual)** is fastest:

- 1.00x faster than time-provider (sequential)
- 28.43x faster than sinon fake-timers
- 28.62x faster than jest fake-timers (modern)

### schedule 5000 timeouts, and run all _(median across 5 passes)_

| name                       |     hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | -----: | --------: | -------: | ------: |
| time-provider (manual)     | 947.00 |    1.0560 |   1.8318 |    5708 |
| sinon fake-timers          |  96.61 |   10.3504 |  12.5413 |    1205 |
| jest fake-timers (modern)  |  92.59 |   10.7999 |  14.6850 |    1144 |
| time-provider (sequential) |     -- |        -- |       -- |      -- |

**✅ time-provider (manual)** is fastest:

- 9.80x faster than sinon fake-timers
- 10.23x faster than jest fake-timers (modern)

### schedule 5000 timeouts, and step to each next one _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 1013.39 |    0.9868 |   1.7637 |    6123 |
| sinon fake-timers          |   97.36 |   10.2706 |  13.6043 |    1211 |
| jest fake-timers (modern)  |    5.94 |  168.2478 | 189.1911 |     810 |
| time-provider (sequential) |      -- |        -- |       -- |      -- |

**✅ time-provider (manual)** is fastest:

- 10.41x faster than sinon fake-timers
- 170.50x faster than jest fake-timers (modern)

### schedule 5000 timeouts, and run to the last one _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 1247.18 |    0.8018 |   1.4727 |    7479 |
| sinon fake-timers          |   97.95 |   10.2095 |  12.9042 |    1217 |
| jest fake-timers (modern)  |   93.78 |   10.6631 |  12.2511 |    1160 |
| time-provider (sequential) |      -- |        -- |       -- |      -- |

**✅ time-provider (manual)** is fastest:

- 12.73x faster than sinon fake-timers
- 13.30x faster than jest fake-timers (modern)

### schedule 5000 timeouts queueing 1 microtask each, with time advance and drain _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 2237.91 |    0.4468 |   1.1168 |   13061 |
| time-provider (sequential) | 2229.47 |    0.4485 |   1.0870 |   13177 |
| sinon fake-timers          |  134.22 |    7.4505 |  20.7070 |    1680 |
| jest fake-timers (modern)  |  127.88 |    7.8197 |  20.7362 |    1561 |

**✅ time-provider (manual)** is fastest:

- 1.00x faster than time-provider (sequential) (-1.0%, previous was 1.01x)
- 16.67x faster than sinon fake-timers (+178.3%, previous was 5.99x)
- 17.50x faster than jest fake-timers (modern) (+187.8%, previous was 6.08x)

### schedule 5000 timeouts queueing 10 microtasks each, with time advance and drain _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 1708.56 |    0.5853 |   0.9596 |   10218 |
| time-provider (manual)     | 1688.73 |    0.5922 |   1.0186 |    9963 |
| sinon fake-timers          |  119.61 |    8.3608 |  21.3136 |    1485 |
| jest fake-timers (modern)  |  109.90 |    9.0990 |  21.8187 |    1335 |

**✅ time-provider (sequential)** is fastest:

- 1.01x faster than time-provider (manual) (+1.5%, previous was 1.00x)
- 14.28x faster than sinon fake-timers (+146.5%, previous was 5.79x)
- 15.55x faster than jest fake-timers (modern) (+159.3%, previous was 6.00x)

### schedule 5000 intervals, without time advance _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 3756.66 |    0.2662 |   1.3003 |   19738 |
| time-provider (manual)     | 3730.35 |    0.2681 |   1.3728 |   19712 |
| sinon fake-timers          |  177.42 |    5.6362 |  18.7076 |    2141 |
| jest fake-timers (modern)  |  167.13 |    5.9834 |  18.8350 |    2010 |

**✅ time-provider (sequential)** is fastest:

- 1.01x faster than time-provider (manual) (+2.5%, previous was 0.99x)
- 21.17x faster than sinon fake-timers (+257.5%, previous was 5.92x)
- 22.48x faster than jest fake-timers (modern) (+272.9%, previous was 6.03x)

### schedule 5000 intervals, with time advance _(median across 5 passes)_

| name                       |     hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | -----: | --------: | -------: | ------: |
| time-provider (manual)     | 175.33 |    5.7035 |   8.9104 |    1102 |
| time-provider (sequential) | 175.32 |    5.7038 |   9.6907 |    1107 |
| sinon fake-timers          |   9.38 |  106.6309 | 124.0533 |     810 |
| jest fake-timers (modern)  |   9.05 |  110.5205 | 129.4695 |     810 |

**✅ time-provider (manual)** is fastest:

- 1.00x faster than time-provider (sequential) (-1.0%, previous was 1.01x)
- 18.70x faster than sinon fake-timers (-7.0%, previous was 20.11x)
- 19.38x faster than jest fake-timers (modern) (-5.9%, previous was 20.60x)

### schedule 5000 intervals queueing 1 microtask each, with time advance and drain _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 3320.05 |    0.3012 |   0.9026 |   18750 |
| time-provider (sequential) | 3305.17 |    0.3026 |   1.0247 |   19075 |
| sinon fake-timers          |  134.63 |    7.4276 |  19.7601 |    1659 |
| jest fake-timers (modern)  |  127.52 |    7.8422 |  21.2810 |    1543 |

**✅ time-provider (manual)** is fastest:

- 1.00x faster than time-provider (sequential) (-2.0%, previous was 1.02x)
- 24.66x faster than sinon fake-timers (+235.5%, previous was 7.35x)
- 26.04x faster than jest fake-timers (modern) (+256.2%, previous was 7.31x)

### schedule 5000 intervals queueing 10 microtasks each, with time advance and drain _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 2594.98 |    0.3854 |   1.1271 |   14979 |
| time-provider (sequential) | 2576.74 |    0.3881 |   1.1202 |   15160 |
| sinon fake-timers          |  124.58 |    8.0270 |  21.8770 |    1538 |
| jest fake-timers (modern)  |  119.73 |    8.3522 |  20.1082 |    1451 |

**✅ time-provider (manual)** is fastest:

- 1.01x faster than time-provider (sequential) (+0.0%, previous was 1.01x)
- 20.83x faster than sinon fake-timers (+191.3%, previous was 7.15x)
- 21.67x faster than jest fake-timers (modern) (+194.8%, previous was 7.35x)

### queue 5000 microtasks, and drain without time advance _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 6734.23 |    0.1485 |   0.6491 |   37539 |
| time-provider (sequential) | 6590.81 |    0.1517 |   0.6584 |   35780 |
| sinon fake-timers          | 1597.70 |    0.6259 |   1.6748 |   16946 |
| jest fake-timers (modern)  | 1504.13 |    0.6648 |   1.8635 |   15003 |

**✅ time-provider (manual)** is fastest:

- 1.02x faster than time-provider (sequential) (+2.7%, previous was 0.99x)
- 4.21x faster than sinon fake-timers (+0.1%, previous was 4.20x)
- 4.48x faster than jest fake-timers (modern) (+0.3%, previous was 4.47x)

### queue 5000 microtasks, with time advance and drain _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 6566.40 |    0.1523 |   0.6680 |   35364 |
| time-provider (manual)     | 6439.93 |    0.1553 |   0.6604 |   35885 |
| sinon fake-timers          | 1593.65 |    0.6275 |   1.6933 |   16767 |
| jest fake-timers (modern)  | 1487.19 |    0.6724 |   1.8743 |   14730 |

**✅ time-provider (sequential)** is fastest:

- 1.02x faster than time-provider (manual) (+3.7%, previous was 0.98x)
- 4.12x faster than sinon fake-timers (-1.0%, previous was 4.16x)
- 4.42x faster than jest fake-timers (modern) (+0.7%, previous was 4.39x)

### request 5000 idle callbacks, and drain _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 1469.62 |    0.6804 |   1.5786 |    8825 |
| time-provider (manual)     | 1463.85 |    0.6831 |   1.5851 |    8770 |
| sinon fake-timers          |   50.14 |   19.9445 |  28.2505 |     810 |
| jest fake-timers (modern)  |      -- |        -- |       -- |      -- |

**✅ time-provider (sequential)** is fastest:

- 1.00x faster than time-provider (manual) (-7.4%, previous was 1.08x)
- 29.31x faster than sinon fake-timers (+65.4%, previous was 17.72x)

### request 5000 animation frames, with time advance _(median across 5 passes)_

| name                       |     hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | -----: | --------: | -------: | ------: |
| time-provider (manual)     | 843.04 |    1.1862 |   2.1919 |    5159 |
| time-provider (sequential) | 842.37 |    1.1871 |   2.1549 |    5143 |
| sinon fake-timers          |  40.01 |   24.9964 |  32.5776 |     810 |
| jest fake-timers (modern)  |  39.41 |   25.3733 |  30.3750 |     810 |

**✅ time-provider (manual)** is fastest:

- 1.00x faster than time-provider (sequential)
- 21.07x faster than sinon fake-timers
- 21.39x faster than jest fake-timers (modern)

### read now 5000 times _(median across 5 passes)_

| name                      |      hz | mean (ms) | p99 (ms) | samples |
| ------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)    | 3224.51 |    0.3101 |   0.5219 |   18392 |
| jest fake-timers (modern) |  398.11 |    2.5119 |   3.4425 |    2308 |
| sinon fake-timers         |  385.22 |    2.5959 |   3.7827 |    2310 |

**✅ time-provider (manual)** is fastest:

- 8.10x faster than jest fake-timers (modern) (+95.2%, previous was 4.15x)
- 8.37x faster than sinon fake-timers (+95.6%, previous was 4.28x)

### read monotonic now 5000 times _(median across 5 passes)_

| name                      |       hz | mean (ms) | p99 (ms) | samples |
| ------------------------- | -------: | --------: | -------: | ------: |
| time-provider (manual)    | 56872.34 |    0.0176 |   0.0317 |  207290 |
| sinon fake-timers         |  7255.21 |    0.1378 |   0.2258 |   27966 |
| jest fake-timers (modern) |  5762.95 |    0.1735 |   0.2710 |   19532 |

**✅ time-provider (manual)** is fastest:

- 7.84x faster than sinon fake-timers
- 9.87x faster than jest fake-timers (modern)

## 2026-09-28T10:02:02.689Z - ([747a37c](https://github.com/solidora/time-ts/commit/747a37c))

Benchmarked with: Node v24.21.0 · @solidora/time 4.1.0 · @sinonjs/fake-timers 15.4.0 · @jest/fake-timers 30.5.2

### schedule 5000 timeouts, without time advance _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 1074.41 |    0.9307 |  15.7625 |    6354 |
| time-provider (manual)     | 1055.62 |    0.9473 |  15.7185 |    6267 |
| sinon fake-timers          |  184.28 |    5.4265 |  20.1696 |    2212 |
| jest fake-timers (modern)  |  177.29 |    5.6404 |  20.1728 |    2144 |

**✅ time-provider (sequential)** is fastest:

- 1.02x faster than time-provider (manual) (-12.1%, previous was 1.16x)
- 5.83x faster than sinon fake-timers (-46.9%, previous was 10.97x)
- 6.06x faster than jest fake-timers (modern) (-45.0%, previous was 11.01x)

### schedule 5000 timeouts, with time advance _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 1064.41 |    0.9395 |  17.5313 |    6109 |
| time-provider (manual)     | 1051.78 |    0.9508 |  17.0453 |    6154 |
| sinon fake-timers          |  146.83 |    6.8104 |  21.2394 |    1820 |
| jest fake-timers (modern)  |  145.93 |    6.8527 |  20.9424 |    1784 |

**✅ time-provider (sequential)** is fastest:

- 1.01x faster than time-provider (manual) (-10.6%, previous was 1.13x)
- 7.25x faster than sinon fake-timers (-30.0%, previous was 10.36x)
- 7.29x faster than jest fake-timers (modern) (-32.2%, previous was 10.76x)

### schedule 5000 timeouts queueing 1 microtask each, with time advance and drain _(median across 5 passes)_

| name                       |     hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | -----: | --------: | -------: | ------: |
| time-provider (manual)     | 832.90 |    1.2006 |  17.1061 |    5068 |
| time-provider (sequential) | 828.41 |    1.2071 |  17.2299 |    5211 |
| sinon fake-timers          | 139.03 |    7.1929 |  23.1292 |    1717 |
| jest fake-timers (modern)  | 137.06 |    7.2963 |  21.9248 |    1699 |

**✅ time-provider (manual)** is fastest:

- 1.01x faster than time-provider (sequential) (+22.7%, previous was 0.82x)
- 5.99x faster than sinon fake-timers (-24.6%, previous was 7.95x)
- 6.08x faster than jest fake-timers (modern) (-25.3%, previous was 8.14x)

### schedule 5000 timeouts queueing 10 microtasks each, with time advance and drain _(median across 5 passes)_

| name                       |     hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | -----: | --------: | -------: | ------: |
| time-provider (manual)     | 702.80 |    1.4229 |  15.0060 |    4318 |
| time-provider (sequential) | 699.61 |    1.4294 |  15.3735 |    4234 |
| sinon fake-timers          | 120.77 |    8.2800 |  20.7903 |    1471 |
| jest fake-timers (modern)  | 116.65 |    8.5725 |  21.5146 |    1436 |

**✅ time-provider (manual)** is fastest:

- 1.00x faster than time-provider (sequential) (+14.7%, previous was 0.87x)
- 5.82x faster than sinon fake-timers (-38.0%, previous was 9.39x)
- 6.02x faster than jest fake-timers (modern) (-38.3%, previous was 9.75x)

### schedule 5000 intervals, without time advance _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 1024.65 |    0.9759 |  15.0192 |    6589 |
| time-provider (sequential) | 1009.74 |    0.9904 |  15.3663 |    6467 |
| sinon fake-timers          |  170.53 |    5.8641 |  19.2587 |    2069 |
| jest fake-timers (modern)  |  167.49 |    5.9706 |  19.3098 |    2025 |

**✅ time-provider (manual)** is fastest:

- 1.01x faster than time-provider (sequential) (+2.8%, previous was 0.98x)
- 6.01x faster than sinon fake-timers (-39.8%, previous was 9.99x)
- 6.12x faster than jest fake-timers (modern) (-40.1%, previous was 10.22x)

### schedule 5000 intervals, with time advance _(median across 5 passes)_

| name                       |     hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | -----: | --------: | -------: | ------: |
| time-provider (manual)     | 174.23 |    5.7396 |  26.4198 |    1081 |
| time-provider (sequential) | 173.09 |    5.7774 |  25.8978 |    1084 |
| sinon fake-timers          |   8.66 |  115.4193 | 134.2843 |     810 |
| jest fake-timers (modern)  |   8.46 |  118.2134 | 134.3936 |     810 |

**✅ time-provider (manual)** is fastest:

- 1.01x faster than time-provider (sequential) (+1.8%, previous was 0.99x)
- 20.11x faster than sinon fake-timers (+15.4%, previous was 17.43x)
- 20.60x faster than jest fake-timers (modern) (+16.2%, previous was 17.72x)

### schedule 5000 intervals queueing 1 microtask each, with time advance and drain _(median across 5 passes)_

| name                       |     hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | -----: | --------: | -------: | ------: |
| time-provider (manual)     | 936.91 |    1.0673 |  15.9341 |    5658 |
| time-provider (sequential) | 919.43 |    1.0876 |  16.0988 |    5649 |
| jest fake-timers (modern)  | 128.19 |    7.8006 |  20.3250 |    1551 |
| sinon fake-timers          | 127.45 |    7.8463 |  20.9257 |    1569 |

**✅ time-provider (manual)** is fastest:

- 1.02x faster than time-provider (sequential) (+4.5%, previous was 0.98x)
- 7.31x faster than jest fake-timers (modern) (-41.4%, previous was 12.47x)
- 7.35x faster than sinon fake-timers (-39.1%, previous was 12.07x)

### schedule 5000 intervals queueing 10 microtasks each, with time advance and drain _(median across 5 passes)_

| name                       |     hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | -----: | --------: | -------: | ------: |
| time-provider (manual)     | 866.72 |    1.1538 |  14.4254 |    5294 |
| time-provider (sequential) | 855.21 |    1.1693 |  14.3492 |    5184 |
| sinon fake-timers          | 121.15 |    8.2543 |  19.9972 |    1494 |
| jest fake-timers (modern)  | 117.90 |    8.4819 |  19.5270 |    1457 |

**✅ time-provider (manual)** is fastest:

- 1.01x faster than time-provider (sequential) (+2.5%, previous was 0.99x)
- 7.15x faster than sinon fake-timers (-40.3%, previous was 11.97x)
- 7.35x faster than jest fake-timers (modern) (-41.0%, previous was 12.46x)

### queue 5000 microtasks, and drain without time advance _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 7217.57 |    0.1386 |   0.8129 |   37906 |
| time-provider (manual)     | 7169.11 |    0.1395 |   0.8093 |   38196 |
| sinon fake-timers          | 1705.17 |    0.5865 |   1.6427 |   17840 |
| jest fake-timers (modern)  | 1605.31 |    0.6229 |   1.6840 |   17046 |

**✅ time-provider (sequential)** is fastest:

- 1.01x faster than time-provider (manual) (+1.5%, previous was 1.00x)
- 4.23x faster than sinon fake-timers (-26.3%, previous was 5.74x)
- 4.50x faster than jest fake-timers (modern) (-23.6%, previous was 5.89x)

### queue 5000 microtasks, with time advance and drain _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 7043.67 |    0.1420 |   0.8184 |   36559 |
| time-provider (sequential) | 6925.69 |    0.1444 |   0.8054 |   36507 |
| sinon fake-timers          | 1664.34 |    0.6008 |   1.6553 |   17630 |
| jest fake-timers (modern)  | 1577.14 |    0.6341 |   1.7068 |   16840 |

**✅ time-provider (manual)** is fastest:

- 1.02x faster than time-provider (sequential) (+1.0%, previous was 1.01x)
- 4.23x faster than sinon fake-timers (-26.9%, previous was 5.79x)
- 4.47x faster than jest fake-timers (modern) (-26.4%, previous was 6.07x)

### request 5000 idle callbacks, and drain _(median across 5 passes)_

| name                       |     hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | -----: | --------: | -------: | ------: |
| time-provider (sequential) | 815.10 |    1.2268 |   2.2602 |    4917 |
| time-provider (manual)     | 751.64 |    1.3304 |   2.5265 |    4562 |
| sinon fake-timers          |  45.99 |   21.7445 |  32.3895 |     810 |
| jest fake-timers (modern)  |     -- |        -- |       -- |      -- |

**✅ time-provider (sequential)** is fastest:

- 1.08x faster than time-provider (manual) (+9.4%, previous was 0.99x)
- 17.72x faster than sinon fake-timers (-4.8%, previous was 18.62x)

### read now 5000 times _(median across 5 passes)_

| name                      |      hz | mean (ms) | p99 (ms) | samples |
| ------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)    | 1491.34 |    0.6705 |   1.2660 |    8128 |
| jest fake-timers (modern) |  359.35 |    2.7828 |   3.5423 |    2125 |
| sinon fake-timers         |  348.74 |    2.8675 |   4.5103 |    2087 |

**✅ time-provider (manual)** is fastest:

- 4.15x faster than jest fake-timers (modern) (+6.7%, previous was 3.89x)
- 4.28x faster than sinon fake-timers (+8.4%, previous was 3.95x)

## 2026-09-26T14:31:54.095Z - ([2da21ad](https://github.com/solidora/time-ts/commit/2da21ad))

Benchmarked with: Node v24.21.0 · @solidora/time 4.0.1 · @sinonjs/fake-timers 15.4.0 · @jest/fake-timers 30.5.2

### schedule 5000 timeouts, without time advance _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 2462.28 |    0.4061 |   1.0396 |   13789 |
| time-provider (manual)     | 2126.53 |    0.4702 |   1.0478 |   12883 |
| sinon fake-timers          |  224.41 |    4.4562 |  18.1746 |    2750 |
| jest fake-timers (modern)  |  223.74 |    4.4695 |  18.2894 |    2733 |

**✅ time-provider (sequential)** is fastest:

- 1.16x faster than time-provider (manual) (+13.7%, previous was 1.02x)
- 10.97x faster than sinon fake-timers (-14.8%, previous was 12.88x)
- 11.01x faster than jest fake-timers (modern) (-15.1%, previous was 12.97x)

### schedule 5000 timeouts, with time advance _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 1942.20 |    0.5149 |   1.1964 |   11603 |
| time-provider (manual)     | 1721.77 |    0.5808 |   1.2941 |   10414 |
| sinon fake-timers          |  187.51 |    5.3329 |  17.5223 |    2293 |
| jest fake-timers (modern)  |  180.49 |    5.5406 |  18.0779 |    2219 |

**✅ time-provider (sequential)** is fastest:

- 1.13x faster than time-provider (manual) (+9.7%, previous was 1.03x)
- 10.36x faster than sinon fake-timers (-15.2%, previous was 12.22x)
- 10.76x faster than jest fake-timers (modern) (-14.9%, previous was 12.64x)

### schedule 5000 timeouts queueing 1 microtask each, with time advance and drain _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 1705.51 |    0.5863 |   1.2699 |    9984 |
| time-provider (manual)     | 1403.58 |    0.7125 |   1.9790 |    8486 |
| sinon fake-timers          |  176.59 |    5.6627 |  17.0955 |    2179 |
| jest fake-timers (modern)  |  172.40 |    5.8006 |  18.0133 |    2125 |

**✅ time-provider (sequential)** is fastest:

- 1.22x faster than time-provider (manual) (+19.6%, previous was 1.02x)
- 9.66x faster than sinon fake-timers (-10.9%, previous was 10.84x)
- 9.89x faster than jest fake-timers (modern) (-10.9%, previous was 11.10x)

### schedule 5000 timeouts queueing 10 microtasks each, with time advance and drain _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 1520.89 |    0.6575 |   1.3763 |    8959 |
| time-provider (manual)     | 1326.05 |    0.7541 |   1.5175 |    8074 |
| sinon fake-timers          |  141.18 |    7.0834 |  16.7655 |    1742 |
| jest fake-timers (modern)  |  135.97 |    7.3547 |  17.8708 |    1687 |

**✅ time-provider (sequential)** is fastest:

- 1.15x faster than time-provider (manual) (+12.7%, previous was 1.02x)
- 10.77x faster than sinon fake-timers (-1.7%, previous was 10.96x)
- 11.19x faster than jest fake-timers (modern) (-2.7%, previous was 11.50x)

### schedule 5000 intervals, without time advance _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 2223.49 |    0.4497 |   1.0635 |   13101 |
| time-provider (manual)     | 2185.31 |    0.4576 |   1.0702 |   12999 |
| sinon fake-timers          |  218.79 |    4.5707 |  16.8673 |    2673 |
| jest fake-timers (modern)  |  213.89 |    4.6753 |  17.1764 |    2608 |

**✅ time-provider (sequential)** is fastest:

- 1.02x faster than time-provider (manual) (+2.0%, previous was 1.00x)
- 10.16x faster than sinon fake-timers (-11.1%, previous was 11.43x)
- 10.40x faster than jest fake-timers (modern) (-13.0%, previous was 11.95x)

### schedule 5000 intervals, with time advance _(median across 5 passes)_

| name                       |     hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | -----: | --------: | -------: | ------: |
| time-provider (sequential) | 170.02 |    5.8816 |   9.6646 |    1067 |
| time-provider (manual)     | 168.70 |    5.9278 |   9.9571 |    1059 |
| sinon fake-timers          |   9.68 |  103.2984 | 121.1005 |     810 |
| jest fake-timers (modern)  |   9.52 |  105.0675 | 122.7006 |     810 |

**✅ time-provider (sequential)** is fastest:

- 1.01x faster than time-provider (manual) (+0.0%, previous was 1.01x)
- 17.56x faster than sinon fake-timers (-7.8%, previous was 19.05x)
- 17.86x faster than jest fake-timers (modern) (-9.2%, previous was 19.68x)

### schedule 5000 intervals queueing 1 microtask each, with time advance and drain _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 1974.43 |    0.5065 |   1.0933 |   11905 |
| time-provider (manual)     | 1926.75 |    0.5190 |   1.1344 |   11654 |
| sinon fake-timers          |  159.64 |    6.2642 |  17.2069 |    1973 |
| jest fake-timers (modern)  |  154.48 |    6.4734 |  17.2985 |    1918 |

**✅ time-provider (sequential)** is fastest:

- 1.02x faster than time-provider (manual) (+3.9%, previous was 0.98x)
- 12.37x faster than sinon fake-timers (-7.0%, previous was 13.30x)
- 12.78x faster than jest fake-timers (modern) (-6.8%, previous was 13.71x)

### schedule 5000 intervals queueing 10 microtasks each, with time advance and drain _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 1815.36 |    0.5509 |   1.1235 |   11027 |
| time-provider (manual)     | 1789.16 |    0.5589 |   1.1708 |   10841 |
| sinon fake-timers          |  149.49 |    6.6893 |  16.7090 |    1831 |
| jest fake-timers (modern)  |  143.62 |    6.9629 |  17.6152 |    1757 |

**✅ time-provider (sequential)** is fastest:

- 1.01x faster than time-provider (manual) (+2.9%, previous was 0.98x)
- 12.14x faster than sinon fake-timers (-6.2%, previous was 12.95x)
- 12.64x faster than jest fake-timers (modern) (-6.2%, previous was 13.47x)

### queue 5000 microtasks, and drain without time advance _(median across 5 passes)_

| name                       |       hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | -------: | --------: | -------: | ------: |
| time-provider (manual)     | 10102.84 |    0.0990 |   0.1409 |   56443 |
| time-provider (sequential) | 10053.55 |    0.0995 |   0.1699 |   56417 |
| sinon fake-timers          |  1750.60 |    0.5712 |   1.4936 |   18897 |
| jest fake-timers (modern)  |  1707.82 |    0.5855 |   1.5518 |   18387 |

**✅ time-provider (manual)** is fastest:

- 1.00x faster than time-provider (sequential) (+1.8%, previous was 0.98x)
- 5.77x faster than sinon fake-timers (-9.8%, previous was 6.40x)
- 5.92x faster than jest fake-timers (modern) (-12.5%, previous was 6.76x)

### queue 5000 microtasks, with time advance and drain _(median across 5 passes)_

| name                       |       hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | -------: | --------: | -------: | ------: |
| time-provider (manual)     | 10051.23 |    0.0995 |   0.1842 |   56577 |
| time-provider (sequential) |  9973.91 |    0.1003 |   0.1614 |   55964 |
| sinon fake-timers          |  1736.52 |    0.5759 |   1.5245 |   18730 |
| jest fake-timers (modern)  |  1656.02 |    0.6039 |   1.5781 |   17978 |

**✅ time-provider (manual)** is fastest:

- 1.01x faster than time-provider (sequential) (+1.7%, previous was 0.99x)
- 5.79x faster than sinon fake-timers (-14.8%, previous was 6.80x)
- 6.07x faster than jest fake-timers (modern) (-14.7%, previous was 7.11x)

### request 5000 idle callbacks, and drain _(median across 5 passes)_

| name                       |     hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | -----: | --------: | -------: | ------: |
| time-provider (manual)     | 954.32 |    1.0479 |   1.9794 |    5783 |
| time-provider (sequential) | 942.26 |    1.0613 |   2.2406 |    5693 |
| sinon fake-timers          |  50.60 |   19.7638 |  31.3249 |     810 |
| jest fake-timers (modern)  |     -- |        -- |       -- |      -- |

**✅ time-provider (manual)** is fastest:

- 1.01x faster than time-provider (sequential) (-5.6%, previous was 1.07x)
- 18.86x faster than sinon fake-timers (+6.9%, previous was 17.64x)

### read now 5000 times _(median across 5 passes)_

| name                      |      hz | mean (ms) | p99 (ms) | samples |
| ------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)    | 1867.17 |    0.5356 |   0.8752 |   10824 |
| jest fake-timers (modern) |  479.86 |    2.0839 |   2.8644 |    2886 |
| sinon fake-timers         |  472.56 |    2.1162 |   2.9892 |    2838 |

**✅ time-provider (manual)** is fastest:

- 3.89x faster than jest fake-timers (modern) (+5.4%, previous was 3.69x)
- 3.95x faster than sinon fake-timers (+3.7%, previous was 3.81x)

## 2026-09-24T04:51:36.187Z - ([5248781](https://github.com/solidora/time-ts/commit/5248781))

Benchmarked with: Node v24.21.0 · @solidora/time 4.0.0 · @sinonjs/fake-timers 15.4.0 · @jest/fake-timers 30.5.2

### schedule 5000 timeouts, without time advance _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 2403.35 |    0.4161 |   1.0427 |   13562 |
| time-provider (manual)     | 2353.98 |    0.4248 |   1.0709 |   13626 |
| sinon fake-timers          |  186.65 |    5.3577 |  18.9272 |    2297 |
| jest fake-timers (modern)  |  185.31 |    5.3963 |  20.1891 |    2253 |

**✅ time-provider (sequential)** is fastest:

- 1.02x faster than time-provider (manual) (+3.1%, previous was 0.99x)
- 12.88x faster than sinon fake-timers (-5.4%, previous was 13.61x)
- 12.97x faster than jest fake-timers (modern) (-4.8%, previous was 13.63x)

### schedule 5000 timeouts, with time advance _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 1992.72 |    0.5018 |   1.2910 |   11608 |
| time-provider (manual)     | 1936.17 |    0.5165 |   1.3184 |   11439 |
| sinon fake-timers          |  163.03 |    6.1340 |  20.2683 |    2015 |
| jest fake-timers (modern)  |  157.71 |    6.3408 |  20.2099 |    1929 |

**✅ time-provider (sequential)** is fastest:

- 1.03x faster than time-provider (manual) (-2.8%, previous was 1.06x)
- 12.22x faster than sinon fake-timers (-7.2%, previous was 13.17x)
- 12.64x faster than jest fake-timers (modern) (-9.1%, previous was 13.91x)

### schedule 5000 timeouts queueing 1 microtask each, with time advance and drain _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 1668.96 |    0.5992 |   1.2559 |   10080 |
| time-provider (manual)     | 1630.86 |    0.6132 |   1.3142 |    9615 |
| sinon fake-timers          |  153.95 |    6.4956 |  20.8819 |    1903 |
| jest fake-timers (modern)  |  150.41 |    6.6484 |  20.6205 |    1854 |

**✅ time-provider (sequential)** is fastest:

- 1.02x faster than time-provider (manual) (-4.7%, previous was 1.07x)
- 10.84x faster than sinon fake-timers (-4.2%, previous was 11.32x)
- 11.10x faster than jest fake-timers (modern) (-7.2%, previous was 11.96x)

### schedule 5000 timeouts queueing 10 microtasks each, with time advance and drain _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 1442.87 |    0.6931 |   1.4028 |    8637 |
| time-provider (manual)     | 1418.59 |    0.7049 |   1.3421 |    8445 |
| sinon fake-timers          |  131.68 |    7.5943 |  19.4007 |    1629 |
| jest fake-timers (modern)  |  125.50 |    7.9682 |  19.7466 |    1562 |

**✅ time-provider (sequential)** is fastest:

- 1.02x faster than time-provider (manual) (-3.8%, previous was 1.06x)
- 10.96x faster than sinon fake-timers (-5.8%, previous was 11.64x)
- 11.50x faster than jest fake-timers (modern) (-8.4%, previous was 12.55x)

### schedule 5000 intervals, without time advance _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 2069.35 |    0.4832 |   1.0615 |   12249 |
| time-provider (manual)     | 2069.31 |    0.4833 |   1.0927 |   12261 |
| sinon fake-timers          |  181.10 |    5.5218 |  19.0218 |    2219 |
| jest fake-timers (modern)  |  173.18 |    5.7744 |  19.0726 |    2130 |

**✅ time-provider (sequential)** is fastest:

- 1.00x faster than time-provider (manual) (+0.4%, previous was 1.00x)
- 11.43x faster than sinon fake-timers (-27.0%, previous was 15.66x)
- 11.95x faster than jest fake-timers (modern) (-25.5%, previous was 16.05x)

### schedule 5000 intervals, with time advance _(median across 5 passes)_

| name                       |     hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | -----: | --------: | -------: | ------: |
| time-provider (sequential) | 176.95 |    5.6514 |   9.8675 |    1115 |
| time-provider (manual)     | 174.75 |    5.7225 |   9.7338 |    1093 |
| sinon fake-timers          |   9.29 |  107.6458 | 128.8634 |     810 |
| jest fake-timers (modern)  |   8.99 |  111.2432 | 132.3293 |     810 |

**✅ time-provider (sequential)** is fastest:

- 1.01x faster than time-provider (manual) (-1.0%, previous was 1.02x)
- 19.05x faster than sinon fake-timers (+24.4%, previous was 15.31x)
- 19.68x faster than jest fake-timers (modern) (+14.8%, previous was 17.14x)

### schedule 5000 intervals queueing 1 microtask each, with time advance and drain _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 1869.13 |    0.5350 |   1.1077 |   10987 |
| time-provider (sequential) | 1835.75 |    0.5447 |   1.1455 |   11014 |
| sinon fake-timers          |  138.04 |    7.2442 |  18.8642 |    1720 |
| jest fake-timers (modern)  |  133.90 |    7.4683 |  19.5778 |    1653 |

**✅ time-provider (manual)** is fastest:

- 1.02x faster than time-provider (sequential) (+1.0%, previous was 1.01x)
- 13.54x faster than sinon fake-timers (-22.2%, previous was 17.40x)
- 13.96x faster than jest fake-timers (modern) (-22.2%, previous was 17.94x)

### schedule 5000 intervals queueing 10 microtasks each, with time advance and drain _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 1723.68 |    0.5802 |   1.1767 |   10163 |
| time-provider (sequential) | 1691.13 |    0.5913 |   1.1813 |   10180 |
| sinon fake-timers          |  130.63 |    7.6553 |  19.0458 |    1617 |
| jest fake-timers (modern)  |  125.52 |    7.9669 |  18.5284 |    1551 |

**✅ time-provider (manual)** is fastest:

- 1.02x faster than time-provider (sequential) (+3.6%, previous was 0.98x)
- 13.20x faster than sinon fake-timers (-17.7%, previous was 16.04x)
- 13.73x faster than jest fake-timers (modern) (-18.2%, previous was 16.79x)

### queue 5000 microtasks, and drain without time advance _(median across 5 passes)_

| name                       |       hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | -------: | --------: | -------: | ------: |
| time-provider (sequential) | 10730.34 |    0.0932 |   0.2286 |   55684 |
| time-provider (manual)     | 10536.60 |    0.0949 |   0.2550 |   55356 |
| sinon fake-timers          |  1646.93 |    0.6072 |   1.5660 |   17842 |
| jest fake-timers (modern)  |  1558.13 |    0.6418 |   1.5995 |   16983 |

**✅ time-provider (sequential)** is fastest:

- 1.02x faster than time-provider (manual) (+1.0%, previous was 1.01x)
- 6.52x faster than sinon fake-timers (-9.3%, previous was 7.19x)
- 6.89x faster than jest fake-timers (modern) (-10.1%, previous was 7.66x)

### queue 5000 microtasks, with time advance and drain _(median across 5 passes)_

| name                       |       hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | -------: | --------: | -------: | ------: |
| time-provider (sequential) | 10984.39 |    0.0910 |   0.2004 |   56572 |
| time-provider (manual)     | 10910.31 |    0.0917 |   0.1565 |   56869 |
| sinon fake-timers          |  1605.26 |    0.6230 |   1.5680 |   17503 |
| jest fake-timers (modern)  |  1533.87 |    0.6519 |   1.6186 |   16624 |

**✅ time-provider (sequential)** is fastest:

- 1.01x faster than time-provider (manual) (+0.0%, previous was 1.01x)
- 6.84x faster than sinon fake-timers (-9.5%, previous was 7.56x)
- 7.16x faster than jest fake-timers (modern) (-12.9%, previous was 8.22x)

### request 5000 idle callbacks, and drain _(median across 5 passes)_

| name                       |     hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | -----: | --------: | -------: | ------: |
| time-provider (manual)     | 865.18 |    1.1558 |   1.9656 |    5257 |
| time-provider (sequential) | 808.68 |    1.2366 |   2.1559 |    5025 |
| sinon fake-timers          |  49.06 |   20.3846 |  30.3800 |     810 |
| jest fake-timers (modern)  |     -- |        -- |       -- |      -- |

**✅ time-provider (manual)** is fastest:

- 1.07x faster than time-provider (sequential) (+0.9%, previous was 1.06x)
- 17.64x faster than sinon fake-timers (-34.9%, previous was 27.10x)

### read now 5000 times _(median across 5 passes)_

| name                      |      hz | mean (ms) | p99 (ms) | samples |
| ------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)    | 1461.88 |    0.6841 |   1.0320 |    8641 |
| jest fake-timers (modern) |  396.49 |    2.5222 |   3.0475 |    2362 |
| sinon fake-timers         |  383.27 |    2.6091 |   4.0474 |    2294 |

**✅ time-provider (manual)** is fastest:

- 3.69x faster than jest fake-timers (modern) (-49.0%, previous was 7.23x)
- 3.81x faster than sinon fake-timers (-46.8%, previous was 7.16x)

## 2026-09-22T09:50:54.317Z - ([fc202d0](https://github.com/solidora/time-ts/commit/fc202d0))

Benchmarked with: Node v24.21.0 · @solidora/time 3.0.1 · @sinonjs/fake-timers 15.4.0 · @jest/fake-timers 30.5.2

### schedule 5000 timeouts, without time advance _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 2613.04 |    0.3827 |   0.9894 |    6979 |
| time-provider (sequential) | 2585.52 |    0.3868 |   0.9767 |    7092 |
| sinon fake-timers          |  189.92 |    5.2653 |  15.2063 |    1136 |
| jest fake-timers (modern)  |  189.69 |    5.2719 |  17.3114 |    1141 |

**✅ time-provider (manual)** is fastest:

- 1.01x faster than time-provider (sequential) (+4.9%, previous was 0.96x)
- 13.76x faster than sinon fake-timers (+5.9%, previous was 12.99x)
- 13.78x faster than jest fake-timers (modern) (+5.9%, previous was 13.01x)

### schedule 5000 timeouts, with time advance _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 2158.42 |    0.4633 |   1.2031 |    5900 |
| time-provider (manual)     | 2033.89 |    0.4917 |   1.0663 |    5812 |
| sinon fake-timers          |  163.83 |    6.1039 |  18.0196 |     988 |
| jest fake-timers (modern)  |  155.21 |    6.4427 |  18.9416 |     954 |

**✅ time-provider (sequential)** is fastest:

- 1.06x faster than time-provider (manual) (+1.9%, previous was 1.04x)
- 13.17x faster than sinon fake-timers (+2.3%, previous was 12.88x)
- 13.91x faster than jest fake-timers (modern) (+3.2%, previous was 13.48x)

### schedule 5000 timeouts queueing 1 microtask each, with time advance and drain _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 1746.76 |    0.5725 |   1.1892 |    4990 |
| time-provider (manual)     | 1626.55 |    0.6148 |   1.2272 |    4731 |
| sinon fake-timers          |  154.34 |    6.4790 |  17.4813 |     938 |
| jest fake-timers (modern)  |  146.09 |    6.8450 |  17.5270 |     898 |

**✅ time-provider (sequential)** is fastest:

- 1.07x faster than time-provider (manual) (+3.9%, previous was 1.03x)
- 11.32x faster than sinon fake-timers (+0.1%, previous was 11.31x)
- 11.96x faster than jest fake-timers (modern) (+1.4%, previous was 11.80x)

### schedule 5000 timeouts queueing 10 microtasks each, with time advance and drain _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 1546.10 |    0.6468 |   1.2667 |    4446 |
| time-provider (manual)     | 1452.20 |    0.6886 |   1.2337 |    4243 |
| sinon fake-timers          |  132.81 |    7.5293 |  17.4616 |     813 |
| jest fake-timers (modern)  |  123.22 |    8.1154 |  18.7470 |     753 |

**✅ time-provider (sequential)** is fastest:

- 1.06x faster than time-provider (manual) (+2.9%, previous was 1.03x)
- 11.64x faster than sinon fake-timers (-2.3%, previous was 11.91x)
- 12.55x faster than jest fake-timers (modern) (-5.2%, previous was 13.24x)

### schedule 5000 intervals, without time advance _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 2891.57 |    0.3458 |   0.8617 |    7946 |
| time-provider (sequential) | 2880.63 |    0.3471 |   0.8699 |    7921 |
| sinon fake-timers          |  183.95 |    5.4361 |  16.1590 |    1107 |
| jest fake-timers (modern)  |  179.52 |    5.5704 |  16.9651 |    1070 |

**✅ time-provider (manual)** is fastest:

- 1.00x faster than time-provider (sequential) (+1.4%, previous was 0.99x)
- 15.72x faster than sinon fake-timers (+2.2%, previous was 15.38x)
- 16.11x faster than jest fake-timers (modern) (+0.0%, previous was 16.11x)

### schedule 5000 intervals, with time advance _(median across 5 passes)_

| name                       |     hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | -----: | --------: | -------: | ------: |
| time-provider (sequential) | 154.46 |    6.4743 |  11.1976 |     480 |
| time-provider (manual)     | 151.04 |    6.6209 |  11.1707 |     470 |
| sinon fake-timers          |  10.09 |   99.1467 | 114.0170 |     170 |
| jest fake-timers (modern)  |   9.01 |  110.9703 | 135.1126 |     170 |

**✅ time-provider (sequential)** is fastest:

- 1.02x faster than time-provider (manual) (+0.0%, previous was 1.02x)
- 15.31x faster than sinon fake-timers (+6.0%, previous was 14.45x)
- 17.14x faster than jest fake-timers (modern) (+3.9%, previous was 16.49x)

### schedule 5000 intervals queueing 1 microtask each, with time advance and drain _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 2406.44 |    0.4156 |   1.0224 |    6566 |
| time-provider (sequential) | 2377.91 |    0.4205 |   1.0115 |    6612 |
| sinon fake-timers          |  138.30 |    7.2306 |  18.1592 |     854 |
| jest fake-timers (modern)  |  134.15 |    7.4546 |  18.0373 |     825 |

**✅ time-provider (manual)** is fastest:

- 1.01x faster than time-provider (sequential) (+3.4%, previous was 0.98x)
- 17.40x faster than sinon fake-timers (+4.8%, previous was 16.61x)
- 17.94x faster than jest fake-timers (modern) (+2.3%, previous was 17.54x)

### schedule 5000 intervals queueing 10 microtasks each, with time advance and drain _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 2135.50 |    0.4683 |   1.0772 |    5970 |
| time-provider (manual)     | 2102.20 |    0.4757 |   1.2212 |    5805 |
| sinon fake-timers          |  131.06 |    7.6302 |  15.6588 |     812 |
| jest fake-timers (modern)  |  125.23 |    7.9854 |  23.6966 |     773 |

**✅ time-provider (sequential)** is fastest:

- 1.02x faster than time-provider (manual) (+2.5%, previous was 1.00x)
- 16.29x faster than sinon fake-timers (-1.4%, previous was 16.53x)
- 17.05x faster than jest fake-timers (modern) (-0.9%, previous was 17.21x)

### queue 5000 microtasks, and drain without time advance _(median across 5 passes)_

| name                       |       hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | -------: | --------: | -------: | ------: |
| time-provider (sequential) | 12178.54 |    0.0821 |   0.2421 |   28895 |
| time-provider (manual)     | 12078.99 |    0.0828 |   0.2821 |   28964 |
| sinon fake-timers          |  1693.91 |    0.5904 |   1.6102 |    8550 |
| jest fake-timers (modern)  |  1590.78 |    0.6286 |   1.6615 |    8005 |

**✅ time-provider (sequential)** is fastest:

- 1.01x faster than time-provider (manual) (+2.7%, previous was 0.98x)
- 7.19x faster than sinon fake-timers (-0.3%, previous was 7.21x)
- 7.66x faster than jest fake-timers (modern) (+2.1%, previous was 7.50x)

### queue 5000 microtasks, with time advance and drain _(median across 5 passes)_

| name                       |       hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | -------: | --------: | -------: | ------: |
| time-provider (sequential) | 12736.47 |    0.0785 |   0.1453 |   30325 |
| time-provider (manual)     | 12616.94 |    0.0793 |   0.2210 |   29830 |
| sinon fake-timers          |  1683.78 |    0.5939 |   1.5943 |    8464 |
| jest fake-timers (modern)  |  1549.88 |    0.6452 |   1.6504 |    8016 |

**✅ time-provider (sequential)** is fastest:

- 1.01x faster than time-provider (manual) (-1.0%, previous was 1.02x)
- 7.56x faster than sinon fake-timers (+2.2%, previous was 7.40x)
- 8.22x faster than jest fake-timers (modern) (+4.4%, previous was 7.87x)

### request 5000 idle callbacks, and drain _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 1342.16 |    0.7451 |   1.6362 |    3933 |
| time-provider (sequential) | 1260.39 |    0.7934 |   1.6962 |    3774 |
| sinon fake-timers          |   49.53 |   20.1914 |  28.3838 |     326 |
| jest fake-timers (modern)  |      -- |        -- |       -- |      -- |

**✅ time-provider (manual)** is fastest:

- 1.06x faster than time-provider (sequential) (+5.0%, previous was 1.01x)
- 27.10x faster than sinon fake-timers (-3.9%, previous was 28.20x)

### read now 5000 times _(median across 5 passes)_

| name                      |      hz | mean (ms) | p99 (ms) | samples |
| ------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)    | 2661.75 |    0.3757 |   0.6882 |    7180 |
| sinon fake-timers         |  371.85 |    2.6893 |   3.4521 |    1065 |
| jest fake-timers (modern) |  368.39 |    2.7145 |   3.4763 |    1065 |

**✅ time-provider (manual)** is fastest:

- 7.16x faster than sinon fake-timers (+4.7%, previous was 6.84x)
- 7.23x faster than jest fake-timers (modern) (+6.5%, previous was 6.79x)

## 2026-09-20T22:23:03.364Z - ([b8f1384](https://github.com/solidora/time-ts/commit/b8f1384))

Benchmarked with: Node v24.21.0 · @solidora/time 3.0.0 · @sinonjs/fake-timers 15.4.0 · @jest/fake-timers 30.5.2

### schedule 5000 timeouts, without time advance _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 3310.86 |    0.3020 |   0.8193 |    9087 |
| time-provider (manual)     | 3186.88 |    0.3138 |   0.7929 |    8929 |
| sinon fake-timers          |  245.37 |    4.0755 |  13.8873 |    1447 |
| jest fake-timers (modern)  |  244.99 |    4.0817 |  16.1804 |    1430 |

**✅ time-provider (sequential)** is fastest:

- 1.04x faster than time-provider (manual) (+4.0%, previous was 1.00x)
- 13.49x faster than sinon fake-timers (-12.6%, previous was 15.43x)
- 13.51x faster than jest fake-timers (modern) (-11.6%, previous was 15.28x)

### schedule 5000 timeouts, with time advance _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 2650.14 |    0.3773 |   1.1016 |    7359 |
| time-provider (manual)     | 2541.22 |    0.3935 |   1.1040 |    7335 |
| sinon fake-timers          |  205.73 |    4.8607 |  15.9276 |    1236 |
| jest fake-timers (modern)  |  196.53 |    5.0883 |  16.3846 |    1186 |

**✅ time-provider (sequential)** is fastest:

- 1.04x faster than time-provider (manual) (+1.0%, previous was 1.03x)
- 12.88x faster than sinon fake-timers (-12.7%, previous was 14.75x)
- 13.48x faster than jest fake-timers (modern) (-14.4%, previous was 15.75x)

### schedule 5000 timeouts queueing 1 microtask each, with time advance and drain _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 2242.35 |    0.4460 |   0.8917 |    6418 |
| time-provider (manual)     | 2172.24 |    0.4604 |   0.9890 |    6126 |
| sinon fake-timers          |  198.26 |    5.0438 |  16.7765 |    1189 |
| jest fake-timers (modern)  |  190.06 |    5.2615 |  16.1029 |    1155 |

**✅ time-provider (sequential)** is fastest:

- 1.03x faster than time-provider (manual)
- 11.31x faster than sinon fake-timers
- 11.80x faster than jest fake-timers (modern)

### schedule 5000 timeouts queueing 10 microtasks each, with time advance and drain _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 2029.65 |    0.4927 |   0.9390 |    5842 |
| time-provider (manual)     | 1968.01 |    0.5081 |   0.9734 |    5681 |
| sinon fake-timers          |  170.47 |    5.8663 |  14.8390 |    1033 |
| jest fake-timers (modern)  |  153.26 |    6.5248 |  16.5616 |     950 |

**✅ time-provider (sequential)** is fastest:

- 1.03x faster than time-provider (manual)
- 11.91x faster than sinon fake-timers
- 13.24x faster than jest fake-timers (modern)

### schedule 5000 intervals, without time advance _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 3698.72 |    0.2704 |   0.7411 |   10164 |
| time-provider (manual)     | 3647.88 |    0.2741 |   0.7595 |    9880 |
| sinon fake-timers          |  237.13 |    4.2171 |  14.9295 |    1413 |
| jest fake-timers (modern)  |  226.48 |    4.4155 |  15.3312 |    1368 |

**✅ time-provider (sequential)** is fastest:

- 1.01x faster than time-provider (manual) (+0.0%, previous was 1.01x)
- 15.60x faster than sinon fake-timers (-17.4%, previous was 18.88x)
- 16.33x faster than jest fake-timers (modern) (-17.8%, previous was 19.86x)

### schedule 5000 intervals, with time advance _(median across 5 passes)_

| name                       |     hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | -----: | --------: | -------: | ------: |
| time-provider (sequential) | 180.30 |    5.5462 |   8.9674 |     550 |
| time-provider (manual)     | 176.96 |    5.6510 |  10.0399 |     544 |
| sinon fake-timers          |  12.48 |   80.1271 |  95.9261 |     170 |
| jest fake-timers (modern)  |  10.93 |   91.4791 | 112.4349 |     170 |

**✅ time-provider (sequential)** is fastest:

- 1.02x faster than time-provider (manual) (+2.0%, previous was 1.00x)
- 14.45x faster than sinon fake-timers (-14.5%, previous was 16.90x)
- 16.49x faster than jest fake-timers (modern) (-8.0%, previous was 17.92x)

### schedule 5000 intervals queueing 1 microtask each, with time advance and drain _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 3034.19 |    0.3296 |   0.8635 |    8464 |
| time-provider (manual)     | 2963.31 |    0.3375 |   0.8894 |    8247 |
| sinon fake-timers          |  178.40 |    5.6054 |  14.5207 |    1071 |
| jest fake-timers (modern)  |  168.95 |    5.9188 |  16.1766 |    1030 |

**✅ time-provider (sequential)** is fastest:

- 1.02x faster than time-provider (manual)
- 17.01x faster than sinon fake-timers
- 17.96x faster than jest fake-timers (modern)

### schedule 5000 intervals queueing 10 microtasks each, with time advance and drain _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 2759.79 |    0.3623 |   0.9221 |    7808 |
| time-provider (sequential) | 2747.10 |    0.3640 |   0.9381 |    7819 |
| sinon fake-timers          |  166.22 |    6.0161 |  15.1299 |    1005 |
| jest fake-timers (modern)  |  159.63 |    6.2644 |  16.5339 |     963 |

**✅ time-provider (manual)** is fastest:

- 1.00x faster than time-provider (sequential)
- 16.60x faster than sinon fake-timers
- 17.29x faster than jest fake-timers (modern)

### queue 5000 microtasks, and drain without time advance _(median across 5 passes)_

| name                       |       hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | -------: | --------: | -------: | ------: |
| time-provider (manual)     | 15632.24 |    0.0640 |   0.1091 |   38349 |
| time-provider (sequential) | 15370.14 |    0.0651 |   0.3611 |   37387 |
| sinon fake-timers          |  2130.80 |    0.4693 |   1.2779 |   10958 |
| jest fake-timers (modern)  |  2048.92 |    0.4881 |   1.3008 |   10533 |

**✅ time-provider (manual)** is fastest:

- 1.02x faster than time-provider (sequential)
- 7.34x faster than sinon fake-timers
- 7.63x faster than jest fake-timers (modern)

### queue 5000 microtasks, with time advance and drain _(median across 5 passes)_

| name                       |       hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | -------: | --------: | -------: | ------: |
| time-provider (sequential) | 15836.67 |    0.0631 |   0.1079 |   38992 |
| time-provider (manual)     | 15558.17 |    0.0643 |   0.1085 |   38493 |
| sinon fake-timers          |  2140.21 |    0.4672 |   1.2702 |   10983 |
| jest fake-timers (modern)  |  2011.80 |    0.4971 |   1.3223 |   10343 |

**✅ time-provider (sequential)** is fastest:

- 1.02x faster than time-provider (manual)
- 7.40x faster than sinon fake-timers
- 7.87x faster than jest fake-timers (modern)

### request 5000 idle callbacks, and drain _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 1822.97 |    0.5486 |   1.1912 |    5324 |
| time-provider (sequential) | 1806.56 |    0.5535 |   1.1965 |    5267 |
| sinon fake-timers          |   64.64 |   15.4696 |  21.8829 |     417 |
| jest fake-timers (modern)  |      -- |        -- |       -- |      -- |

**✅ time-provider (manual)** is fastest:

- 1.01x faster than time-provider (sequential)
- 28.20x faster than sinon fake-timers

### read now 5000 times _(median across 5 passes)_

| name                      |      hz | mean (ms) | p99 (ms) | samples |
| ------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)    | 3461.46 |    0.2889 |   0.4696 |    9587 |
| jest fake-timers (modern) |  509.52 |    1.9626 |   2.4861 |    1480 |
| sinon fake-timers         |  505.98 |    1.9764 |   2.7634 |    1449 |

**✅ time-provider (manual)** is fastest:

- 6.79x faster than jest fake-timers (modern) (-7.4%, previous was 7.33x)
- 6.84x faster than sinon fake-timers (-6.7%, previous was 7.33x)

## 2026-09-14T07:43:01.800Z - ([a703555](https://github.com/solidora/time-ts/commit/a703555))

Benchmarked with: Node v24.21.0 · @solidora/time 2.0.0 · @sinonjs/fake-timers 15.4.0 · @jest/fake-timers 30.5.1

### schedule 5000 timeouts, without time advance _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 2903.83 |    0.3444 |   0.8886 |    8032 |
| time-provider (manual)     | 2897.21 |    0.3452 |   0.9240 |    7948 |
| jest fake-timers (modern)  |  190.06 |    5.2616 |  18.7403 |    1132 |
| sinon fake-timers          |  188.22 |    5.3130 |  15.6482 |    1123 |

**✅ time-provider (sequential)** is fastest:

- 1.00x faster than time-provider (manual) (-9.1%, previous was 1.10x)
- 15.28x faster than jest fake-timers (modern) (-30.2%, previous was 21.89x)
- 15.43x faster than sinon fake-timers (-28.4%, previous was 21.55x)

### schedule 5000 timeouts, with time advance _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 2405.49 |    0.4157 |   0.9494 |    6747 |
| time-provider (manual)     | 2336.57 |    0.4280 |   0.9386 |    6576 |
| sinon fake-timers          |  163.05 |    6.1330 |  16.1772 |     988 |
| jest fake-timers (modern)  |  152.69 |    6.5490 |  20.3385 |     936 |

**✅ time-provider (sequential)** is fastest:

- 1.03x faster than time-provider (manual) (+2.0%, previous was 1.01x)
- 14.75x faster than sinon fake-timers (-23.9%, previous was 19.37x)
- 15.75x faster than jest fake-timers (modern) (-23.1%, previous was 20.48x)

### schedule 5000 intervals, without time advance _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 3620.33 |    0.2762 |   0.7602 |    9934 |
| time-provider (manual)     | 3568.32 |    0.2802 |   0.7685 |    9857 |
| sinon fake-timers          |  191.79 |    5.2139 |  16.0297 |    1153 |
| jest fake-timers (modern)  |  182.33 |    5.4846 |  16.2164 |    1109 |

**✅ time-provider (sequential)** is fastest:

- 1.01x faster than time-provider (manual) (+1.2%, previous was 1.00x)
- 18.88x faster than sinon fake-timers (-29.4%, previous was 26.75x)
- 19.86x faster than jest fake-timers (modern) (-28.7%, previous was 27.84x)

### schedule 5000 intervals, with time advance _(median across 5 passes)_

| name                       |     hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | -----: | --------: | -------: | ------: |
| time-provider (sequential) | 175.37 |    5.7022 |   9.6196 |     540 |
| time-provider (manual)     | 175.09 |    5.7113 |   9.0223 |     539 |
| sinon fake-timers          |  10.38 |   96.3637 | 121.4110 |     170 |
| jest fake-timers (modern)  |   9.79 |  102.1936 | 131.3996 |     170 |

**✅ time-provider (sequential)** is fastest:

- 1.00x faster than time-provider (manual) (+0.7%, previous was 0.99x)
- 16.90x faster than sinon fake-timers (+6.5%, previous was 15.86x)
- 17.92x faster than jest fake-timers (modern) (+6.8%, previous was 16.78x)

### read now 5000 times _(median across 5 passes)_

| name                      |      hz | mean (ms) | p99 (ms) | samples |
| ------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)    | 2667.98 |    0.3748 |   0.6625 |    7476 |
| sinon fake-timers         |  364.02 |    2.7471 |   3.8541 |    1054 |
| jest fake-timers (modern) |  363.97 |    2.7475 |   3.9217 |    1051 |

**✅ time-provider (manual)** is fastest:

- 7.33x faster than sinon fake-timers (+5.6%, previous was 6.94x)
- 7.33x faster than jest fake-timers (modern) (+7.8%, previous was 6.80x)

## 2026-08-10T15:36:38.670Z - ([4c87692](https://github.com/solidora/time-ts/commit/4c87692))

Benchmarked with: Node v24 · @solidora/time 1.4.0 · @sinonjs/fake-timers 15.4.0 · @jest/fake-timers 30.4.1

### schedule 5000 timeouts, without time advance _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 4223.52 |    0.2368 |   0.6949 |   11121 |
| time-provider (manual)     | 3827.49 |    0.2613 |   0.7803 |   10703 |
| sinon fake-timers          |  196.00 |    5.1021 |  18.1675 |    1157 |
| jest fake-timers (modern)  |  192.94 |    5.1829 |  19.3129 |    1157 |

**✅ time-provider (sequential)** is fastest:

- 1.10x faster than time-provider (manual) (+11.1%, previous was 0.99x)
- 21.55x faster than sinon fake-timers (-8.4%, previous was 23.53x)
- 21.89x faster than jest fake-timers (modern) (-11.2%, previous was 24.65x)

### schedule 5000 timeouts, with time advance _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 3183.00 |    0.3142 |   0.8259 |    8730 |
| time-provider (manual)     | 3160.49 |    0.3164 |   0.8169 |    8686 |
| sinon fake-timers          |  164.31 |    6.0861 |  17.8044 |     984 |
| jest fake-timers (modern)  |  155.43 |    6.4338 |  20.7624 |     946 |

**✅ time-provider (sequential)** is fastest:

- 1.01x faster than time-provider (manual) (+1.0%, previous was 1.00x)
- 19.37x faster than sinon fake-timers (+19.2%, previous was 16.25x)
- 20.48x faster than jest fake-timers (modern) (+22.1%, previous was 16.78x)

### schedule 5000 intervals, without time advance _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 5186.86 |    0.1928 |   0.6190 |   13708 |
| time-provider (sequential) | 5178.96 |    0.1931 |   0.7287 |   12877 |
| sinon fake-timers          |  193.58 |    5.1659 |  16.4986 |    1172 |
| jest fake-timers (modern)  |  186.05 |    5.3748 |  16.7576 |    1117 |

**✅ time-provider (manual)** is fastest:

- 1.00x faster than time-provider (sequential) (-2.0%, previous was 1.02x)
- 26.79x faster than sinon fake-timers (+19.4%, previous was 22.44x)
- 27.88x faster than jest fake-timers (modern) (+20.8%, previous was 23.08x)

### schedule 5000 intervals, with time advance _(median across 5 passes)_

| name                       |     hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | -----: | --------: | -------: | ------: |
| time-provider (manual)     | 162.97 |    6.1360 |  11.4427 |     507 |
| time-provider (sequential) | 161.79 |    6.1809 |  11.2922 |     509 |
| sinon fake-timers          |  10.20 |   98.0849 | 113.3520 |     170 |
| jest fake-timers (modern)  |   9.64 |  103.7640 | 123.2886 |     170 |

**✅ time-provider (manual)** is fastest:

- 1.01x faster than time-provider (sequential) (+1.4%, previous was 1.00x)
- 15.99x faster than sinon fake-timers (+16.3%, previous was 13.74x)
- 16.91x faster than jest fake-timers (modern) (+16.8%, previous was 14.48x)

### read now 5000 times _(median across 5 passes)_

| name                      |      hz | mean (ms) | p99 (ms) | samples |
| ------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)    | 2716.58 |    0.3681 |   0.6254 |    7592 |
| jest fake-timers (modern) |  399.78 |    2.5014 |   3.2110 |    1141 |
| sinon fake-timers         |  391.66 |    2.5532 |   3.7211 |    1129 |

**✅ time-provider (manual)** is fastest:

- 6.80x faster than jest fake-timers (modern) (+5.3%, previous was 6.46x)
- 6.94x faster than sinon fake-timers (+5.8%, previous was 6.56x)

## 2026-08-01T10:30:35.885Z - ([83a25f0](https://github.com/solidora/time-ts/commit/83a25f0))

Benchmarked with: Node v24 · @solidora/time 1.3.0 · @sinonjs/fake-timers 15.4.0 · @jest/fake-timers 30.4.1

### schedule 5000 timeouts, without time advance _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 8213.74 |    0.1217 |   0.5054 |   20815 |
| time-provider (sequential) | 8135.21 |    0.1229 |   0.4279 |   22167 |
| sinon fake-timers          |  345.69 |    2.8928 |  11.5824 |    2026 |
| jest fake-timers (modern)  |  330.05 |    3.0298 |  12.1291 |    1928 |

**✅ time-provider (manual)** is fastest:

- 1.01x faster than time-provider (sequential) (+1.0%, previous was 1.00x)
- 23.76x faster than sinon fake-timers (-8.4%, previous was 25.95x)
- 24.89x faster than jest fake-timers (modern) (-3.3%, previous was 25.74x)

### schedule 5000 timeouts, with time advance _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 4350.78 |    0.2298 |   0.6265 |   12127 |
| time-provider (manual)     | 4349.67 |    0.2299 |   0.6212 |   12141 |
| sinon fake-timers          |  267.68 |    3.7358 |  12.3532 |    1584 |
| jest fake-timers (modern)  |  259.22 |    3.8577 |  13.1617 |    1523 |

**✅ time-provider (sequential)** is fastest:

- 1.00x faster than time-provider (manual) (-1.0%, previous was 1.01x)
- 16.25x faster than sinon fake-timers (-35.6%, previous was 25.22x)
- 16.78x faster than jest fake-timers (modern) (-37.2%, previous was 26.73x)

### schedule 5000 intervals, without time advance _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 7304.88 |    0.1369 |   0.4931 |   20452 |
| time-provider (sequential) | 7131.38 |    0.1402 |   0.5109 |   19912 |
| sinon fake-timers          |  325.54 |    3.0718 |  12.2792 |    1916 |
| jest fake-timers (modern)  |  316.48 |    3.1597 |  11.9690 |    1871 |

**✅ time-provider (manual)** is fastest:

- 1.02x faster than time-provider (sequential) (+4.1%, previous was 0.98x)
- 22.44x faster than sinon fake-timers (-31.9%, previous was 32.94x)
- 23.08x faster than jest fake-timers (modern) (-33.3%, previous was 34.59x)

### schedule 5000 intervals, with time advance _(median across 5 passes)_

| name                       |     hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | -----: | --------: | -------: | ------: |
| time-provider (sequential) | 213.25 |    4.6894 |   7.3699 |     658 |
| time-provider (manual)     | 212.33 |    4.7097 |   8.5835 |     670 |
| sinon fake-timers          |  15.45 |   64.7103 |  72.4722 |     170 |
| jest fake-timers (modern)  |  14.66 |   68.2213 |  79.0409 |     170 |

**✅ time-provider (sequential)** is fastest:

- 1.00x faster than time-provider (manual) (-5.7%, previous was 1.06x)
- 13.80x faster than sinon fake-timers (-27.1%, previous was 18.93x)
- 14.55x faster than jest fake-timers (modern) (-26.1%, previous was 19.70x)

### read now 5000 times _(median across 5 passes)_

| name                      |      hz | mean (ms) | p99 (ms) | samples |
| ------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)    | 4733.34 |    0.2113 |   0.3866 |   13470 |
| jest fake-timers (modern) |  732.77 |    1.3647 |   1.7539 |    2094 |
| sinon fake-timers         |  721.46 |    1.3861 |   1.7718 |    2057 |

**✅ time-provider (manual)** is fastest:

- 6.46x faster than jest fake-timers (modern) (-4.4%, previous was 6.76x)
- 6.56x faster than sinon fake-timers (-4.5%, previous was 6.87x)

## 2026-08-01T10:05:36.991Z - ([8b09e42](https://github.com/solidora/time-ts/commit/8b09e42))

Benchmarked with: Node v24 · @solidora/time 1.3.0 · @sinonjs/fake-timers 15.4.0 · @jest/fake-timers 30.4.1

### schedule 5000 timeouts, without time advance _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 4874.73 |    0.2051 |   0.5843 |   13935 |
| time-provider (sequential) | 4873.20 |    0.2052 |   0.5975 |   13870 |
| jest fake-timers (modern)  |  189.35 |    5.2812 |  18.8751 |    1128 |
| sinon fake-timers          |  187.82 |    5.3242 |  17.9011 |    1110 |

**✅ time-provider (manual)** is fastest:

- 1.00x faster than time-provider (sequential) (-1.0%, previous was 1.01x)
- 25.74x faster than jest fake-timers (modern) (+64.6%, previous was 15.64x)
- 25.95x faster than sinon fake-timers (+72.9%, previous was 15.01x)

### schedule 5000 timeouts, with time advance _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 3950.67 |    0.2531 |   0.7922 |   11072 |
| time-provider (manual)     | 3917.63 |    0.2553 |   0.7908 |   11136 |
| sinon fake-timers          |  156.66 |    6.3831 |  18.9715 |     945 |
| jest fake-timers (modern)  |  147.82 |    6.7649 |  20.2338 |     902 |

**✅ time-provider (sequential)** is fastest:

- 1.01x faster than time-provider (manual) (+0.0%, previous was 1.01x)
- 25.22x faster than sinon fake-timers (+65.1%, previous was 15.28x)
- 26.73x faster than jest fake-timers (modern) (+67.2%, previous was 15.99x)

### schedule 5000 intervals, without time advance _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 6416.92 |    0.1558 |   0.6276 |   18507 |
| time-provider (manual)     | 6290.15 |    0.1590 |   0.6483 |   18260 |
| sinon fake-timers          |  190.96 |    5.2366 |  18.7372 |    1135 |
| jest fake-timers (modern)  |  181.85 |    5.4989 |  18.6722 |    1091 |

**✅ time-provider (sequential)** is fastest:

- 1.02x faster than time-provider (manual) (-1.0%, previous was 1.03x)
- 33.60x faster than sinon fake-timers (+106.8%, previous was 16.25x)
- 35.29x faster than jest fake-timers (modern) (+106.1%, previous was 17.12x)

### schedule 5000 intervals, with time advance _(median across 5 passes)_

| name                       |     hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | -----: | --------: | -------: | ------: |
| time-provider (sequential) | 181.61 |    5.5062 |   9.7305 |     559 |
| time-provider (manual)     | 171.72 |    5.8233 |  10.4779 |     534 |
| sinon fake-timers          |   9.59 |  104.2211 | 117.4652 |     170 |
| jest fake-timers (modern)  |   9.22 |  108.4563 | 133.2358 |     170 |

**✅ time-provider (sequential)** is fastest:

- 1.06x faster than time-provider (manual) (+6.1%, previous was 1.00x)
- 18.93x faster than sinon fake-timers (+17.9%, previous was 16.06x)
- 19.70x faster than jest fake-timers (modern) (+16.0%, previous was 16.98x)

### read now 5000 times _(median across 5 passes)_

| name                      |      hz | mean (ms) | p99 (ms) | samples |
| ------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)    | 2777.31 |    0.3601 |   0.6352 |    7783 |
| jest fake-timers (modern) |  410.88 |    2.4338 |   3.4335 |    1162 |
| sinon fake-timers         |  404.25 |    2.4737 |   3.2829 |    1165 |

**✅ time-provider (manual)** is fastest:

- 6.76x faster than jest fake-timers (modern) (+7.8%, previous was 6.27x)
- 6.87x faster than sinon fake-timers (+11.0%, previous was 6.19x)

## 2026-07-25T20:16:36.601Z - ([6a2a3d5](https://github.com/solidora/time-ts/commit/6a2a3d5))

Benchmarked with: Node v24 · @solidora/time 1.2.0 · @sinonjs/fake-timers 15.4.0 · @jest/fake-timers 30.4.1

### schedule 5000 timeouts, without time advance _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)     | 2920.40 |    0.3424 |   1.1536 |    8039 |
| time-provider (sequential) | 2888.18 |    0.3462 |   1.2297 |    7993 |
| sinon fake-timers          |  194.54 |    5.1404 |  18.4373 |    1167 |
| jest fake-timers (modern)  |  186.77 |    5.3541 |  19.2151 |    1116 |

**✅ time-provider (manual)** is fastest:

- 1.01x faster than time-provider (sequential)
- 15.01x faster than sinon fake-timers
- 15.64x faster than jest fake-timers (modern)

### schedule 5000 timeouts, with time advance _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 2452.38 |    0.4078 |   1.0035 |    6898 |
| time-provider (manual)     | 2421.66 |    0.4129 |   1.0198 |    6846 |
| sinon fake-timers          |  160.50 |    6.2306 |  19.3719 |     954 |
| jest fake-timers (modern)  |  153.33 |    6.5217 |  21.3922 |     923 |

**✅ time-provider (sequential)** is fastest:

- 1.01x faster than time-provider (manual)
- 15.28x faster than sinon fake-timers
- 15.99x faster than jest fake-timers (modern)

### schedule 5000 intervals, without time advance _(median across 5 passes)_

| name                       |      hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | ------: | --------: | -------: | ------: |
| time-provider (sequential) | 3137.14 |    0.3188 |   0.8108 |    8786 |
| time-provider (manual)     | 3042.43 |    0.3287 |   1.0688 |    8208 |
| sinon fake-timers          |  193.00 |    5.1813 |  17.3529 |    1160 |
| jest fake-timers (modern)  |  183.23 |    5.4576 |  18.2305 |    1100 |

**✅ time-provider (sequential)** is fastest:

- 1.03x faster than time-provider (manual)
- 16.25x faster than sinon fake-timers
- 17.12x faster than jest fake-timers (modern)

### schedule 5000 intervals, with time advance _(median across 5 passes)_

| name                       |     hz | mean (ms) | p99 (ms) | samples |
| -------------------------- | -----: | --------: | -------: | ------: |
| time-provider (manual)     | 159.99 |    6.2505 |  13.1819 |     494 |
| time-provider (sequential) | 159.82 |    6.2569 |  12.9131 |     496 |
| sinon fake-timers          |   9.95 |  100.4877 | 114.3203 |     170 |
| jest fake-timers (modern)  |   9.41 |  106.3207 | 127.5383 |     170 |

**✅ time-provider (manual)** is fastest:

- 1.00x faster than time-provider (sequential)
- 16.08x faster than sinon fake-timers
- 17.01x faster than jest fake-timers (modern)

### read now 5000 times _(median across 5 passes)_

| name                      |      hz | mean (ms) | p99 (ms) | samples |
| ------------------------- | ------: | --------: | -------: | ------: |
| time-provider (manual)    | 2624.30 |    0.3811 |   0.6374 |    7379 |
| sinon fake-timers         |  423.81 |    2.3596 |   3.1533 |    1214 |
| jest fake-timers (modern) |  418.50 |    2.3895 |   3.3136 |    1209 |

**✅ time-provider (manual)** is fastest:

- 6.19x faster than sinon fake-timers
- 6.27x faster than jest fake-timers (modern)

<!-- benchmark-history:end -->
