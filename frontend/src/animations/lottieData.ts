/**
 * Procedural, zero-dependency Lottie v5 JSON definitions for retro pixel
 * micro-loaders and reward feedback (hourglass, bouncing coin, slithering bar).
 */

export const pixelHourglassLottie: Record<string, unknown> = {
  v: '5.7.4',
  fr: 30,
  ip: 0,
  op: 60,
  w: 64,
  h: 64,
  nm: 'PixelHourglass',
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: 'Frame',
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: {
          a: 1,
          k: [
            { t: 0, s: [0], e: [0] },
            { t: 40, s: [0], e: [180] },
            { t: 55, s: [180], e: [180] },
            { t: 60, s: [180] },
          ],
        },
        p: { a: 0, k: [32, 32, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] },
      },
      shapes: [
        {
          ty: 'gr',
          it: [
            { ty: 'rc', d: 1, s: { a: 0, k: [36, 6] }, p: { a: 0, k: [0, -21] }, r: { a: 0, k: 0 } },
            { ty: 'rc', d: 1, s: { a: 0, k: [36, 6] }, p: { a: 0, k: [0, 21] }, r: { a: 0, k: 0 } },
            { ty: 'fl', c: { a: 0, k: [0.11, 0.69, 0.96, 1] }, o: { a: 0, k: 100 } },
            { ty: 'tr', p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 } },
          ],
        },
        {
          ty: 'gr',
          it: [
            { ty: 'rc', d: 1, s: { a: 0, k: [24, 12] }, p: { a: 0, k: [0, -11] }, r: { a: 0, k: 0 } },
            { ty: 'rc', d: 1, s: { a: 0, k: [10, 8] }, p: { a: 0, k: [0, 0] }, r: { a: 0, k: 0 } },
            { ty: 'rc', d: 1, s: { a: 0, k: [24, 12] }, p: { a: 0, k: [0, 11] }, r: { a: 0, k: 0 } },
            { ty: 'fl', c: { a: 0, k: [1, 0.59, 0, 1] }, o: { a: 0, k: 100 } },
            { ty: 'tr', p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 } },
          ],
        },
      ],
      ip: 0,
      op: 60,
      st: 0,
    },
  ],
};

export const retroCoinLottie: Record<string, unknown> = {
  v: '5.7.4',
  fr: 30,
  ip: 0,
  op: 45,
  w: 64,
  h: 64,
  nm: 'RetroCoin',
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: 'Coin',
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 0, k: 0 },
        p: {
          a: 1,
          k: [
            { t: 0, s: [32, 36, 0], e: [32, 24, 0] },
            { t: 22, s: [32, 24, 0], e: [32, 36, 0] },
            { t: 45, s: [32, 36, 0] },
          ],
        },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            { t: 0, s: [100, 100, 100], e: [35, 100, 100] },
            { t: 22, s: [35, 100, 100], e: [100, 100, 100] },
            { t: 45, s: [100, 100, 100] },
          ],
        },
      },
      shapes: [
        {
          ty: 'gr',
          it: [
            { ty: 'rc', d: 1, s: { a: 0, k: [34, 34] }, p: { a: 0, k: [0, 0] }, r: { a: 0, k: 8 } },
            { ty: 'fl', c: { a: 0, k: [1, 0.78, 0.12, 1] }, o: { a: 0, k: 100 } },
            { ty: 'st', c: { a: 0, k: [0.85, 0.47, 0.02, 1] }, w: { a: 0, k: 4 }, lc: 1, lj: 1 },
            { ty: 'tr', p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 } },
          ],
        },
        {
          ty: 'gr',
          it: [
            { ty: 'rc', d: 1, s: { a: 0, k: [8, 16] }, p: { a: 0, k: [0, 0] }, r: { a: 0, k: 2 } },
            { ty: 'fl', c: { a: 0, k: [1, 0.96, 0.7, 1] }, o: { a: 0, k: 100 } },
            { ty: 'tr', p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 } },
          ],
        },
      ],
      ip: 0,
      op: 45,
      st: 0,
    },
  ],
};

export const slitheringSnakeLottie: Record<string, unknown> = {
  v: '5.7.4',
  fr: 30,
  ip: 0,
  op: 60,
  w: 160,
  h: 28,
  nm: 'SlitherLoader',
  ddd: 0,
  assets: [],
  layers: [0, 1, 2, 3, 4].map((idx) => ({
    ddd: 0,
    ind: idx + 1,
    ty: 4,
    nm: `Seg${idx}`,
    sr: 1,
    ks: {
      o: { a: 0, k: 100 },
      r: { a: 0, k: 0 },
      p: {
        a: 1,
        k: [
          { t: 0, s: [24 + idx * 24, idx % 2 === 0 ? 10 : 18, 0], e: [44 + idx * 24, idx % 2 === 0 ? 18 : 10, 0] },
          { t: 30, s: [44 + idx * 24, idx % 2 === 0 ? 18 : 10, 0], e: [24 + idx * 24, idx % 2 === 0 ? 10 : 18, 0] },
          { t: 60, s: [24 + idx * 24, idx % 2 === 0 ? 10 : 18, 0] },
        ],
      },
      a: { a: 0, k: [0, 0, 0] },
      s: { a: 0, k: [100, 100, 100] },
    },
    shapes: [
      {
        ty: 'gr',
        it: [
          { ty: 'rc', d: 1, s: { a: 0, k: [16, 12] }, p: { a: 0, k: [0, 0] }, r: { a: 0, k: 2 } },
          {
            ty: 'fl',
            c: { a: 0, k: idx === 4 ? [0.54, 0.89, 0.1, 1] : [0.35, 0.8, 0.01, 1] },
            o: { a: 0, k: 100 },
          },
          { ty: 'tr', p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 } },
        ],
      },
    ],
    ip: 0,
    op: 60,
    st: 0,
  })),
};
