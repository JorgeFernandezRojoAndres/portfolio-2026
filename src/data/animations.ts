// Developer/Code animation - floating elements
export const developerAnimation = {
  v: "5.7.4",
  fr: 30,
  ip: 0,
  op: 60,
  w: 400,
  h: 400,
  nm: "Developer",
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: "Screen",
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [200, 200, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 1, k: [
          { t: 0, s: [100, 100, 100], e: [105, 105, 105] },
          { t: 30, s: [105, 105, 105], e: [100, 100, 100] },
          { t: 60, s: [100, 100, 100] }
        ]}
      },
      ao: 0,
      shapes: [
        {
          ty: "gr",
          it: [
            {
              ty: "rc",
              d: 1,
              s: { a: 0, k: [200, 140] },
              p: { a: 0, k: [0, 0] },
              r: { a: 0, k: 10 }
            },
            {
              ty: "fl",
              c: { a: 0, k: [0.388, 0.4, 0.945, 1] },
              o: { a: 0, k: 100 }
            },
            {
              ty: "tr",
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: 0 },
              o: { a: 0, k: 100 }
            }
          ],
          nm: "Screen"
        }
      ]
    },
    {
      ddd: 0,
      ind: 2,
      ty: 4,
      nm: "Code1",
      sr: 1,
      ks: {
        o: { a: 1, k: [
          { t: 0, s: [0], e: [100] },
          { t: 15, s: [100], e: [0] },
          { t: 30, s: [0], e: [100] },
          { t: 45, s: [100], e: [0] },
          { t: 60, s: [0] }
        ]},
        p: { a: 1, k: [
          { t: 0, s: [150, 170, 0], e: [150, 165, 0] },
          { t: 30, s: [150, 165, 0], e: [150, 170, 0] },
          { t: 60, s: [150, 170, 0] }
        ]}
      },
      ao: 0,
      shapes: [
        {
          ty: "gr",
          it: [
            {
              ty: "rc",
              d: 1,
              s: { a: 0, k: [60, 4] },
              p: { a: 0, k: [0, 0] },
              r: { a: 0, k: 2 }
            },
            {
              ty: "fl",
              c: { a: 0, k: [1, 1, 1, 1] },
              o: { a: 0, k: 80 }
            }
          ],
          nm: "Line"
        }
      ]
    },
    {
      ddd: 0,
      ind: 3,
      ty: 4,
      nm: "Code2",
      sr: 1,
      ks: {
        o: { a: 1, k: [
          { t: 5, s: [0], e: [100] },
          { t: 20, s: [100], e: [0] },
          { t: 35, s: [0], e: [100] },
          { t: 50, s: [100], e: [0] },
          { t: 60, s: [0] }
        ]},
        p: { a: 1, k: [
          { t: 0, s: [180, 185, 0], e: [180, 180, 0] },
          { t: 30, s: [180, 180, 0], e: [180, 185, 0] },
          { t: 60, s: [180, 185, 0] }
        ]}
      },
      ao: 0,
      shapes: [
        {
          ty: "gr",
          it: [
            {
              ty: "rc",
              d: 1,
              s: { a: 0, k: [40, 4] },
              p: { a: 0, k: [0, 0] },
              r: { a: 0, k: 2 }
            },
            {
              ty: "fl",
              c: { a: 0, k: [1, 1, 1, 1] },
              o: { a: 0, k: 60 }
            }
          ],
          nm: "Line"
        }
      ]
    },
    {
      ddd: 0,
      ind: 4,
      ty: 4,
      nm: "Gear",
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 1, k: [
          { t: 0, s: [0], e: [360] },
          { t: 60, s: [360] }
        ]},
        p: { a: 0, k: [310, 120, 0] }
      },
      ao: 0,
      shapes: [
        {
          ty: "gr",
          it: [
            {
              ty: "el",
              d: 1,
              s: { a: 0, k: [30, 30] },
              p: { a: 0, k: [0, 0] }
            },
            {
              ty: "st",
              c: { a: 0, k: [0.388, 0.4, 0.945, 1] },
              w: { a: 0, k: 3 },
              o: { a: 0, k: 100 }
            }
          ],
          nm: "Circle"
        }
      ]
    }
  ]
};

// Rocket/launch animation
export const rocketAnimation = {
  v: "5.7.4",
  fr: 30,
  ip: 0,
  op: 60,
  w: 200,
  h: 200,
  nm: "Rocket",
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: "Rocket",
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        p: { a: 1, k: [
          { t: 0, s: [100, 120, 0], e: [100, 80, 0], i: { x: 0.2, y: 1 }, o: { x: 0.8, y: 0 } },
          { t: 30, s: [100, 80, 0], e: [100, 120, 0], i: { x: 0.2, y: 1 }, o: { x: 0.8, y: 0 } },
          { t: 60, s: [100, 120, 0] }
        ]},
        r: { a: 0, k: -10 },
        s: { a: 0, k: [100, 100, 100] }
      },
      ao: 0,
      shapes: [
        {
          ty: "gr",
          it: [
            {
              ty: "sr",
              d: 1,
              sy: 1,
              pt: { a: 0, k: 3 },
              p: { a: 0, k: [0, 0] },
              r: { a: 0, k: 0 },
              ir: { a: 0, k: 20 },
              or: { a: 0, k: 40 },
              is: { a: 0, k: 0 },
              os: { a: 0, k: 0 }
            },
            {
              ty: "fl",
              c: { a: 0, k: [0.95, 0.61, 0.07, 1] },
              o: { a: 0, k: 100 }
            }
          ],
          nm: "Star"
        }
      ]
    }
  ]
};

// Floating particles
export const particlesAnimation = {
  v: "5.7.4",
  fr: 30,
  ip: 0,
  op: 90,
  w: 400,
  h: 400,
  nm: "Particles",
  ddd: 0,
  assets: [],
  layers: Array.from({ length: 8 }, (_, i) => ({
    ddd: 0,
    ind: i + 1,
    ty: 4,
    nm: `Particle${i}`,
    sr: 1,
    ks: {
      o: { a: 1, k: [
        { t: 0, s: [0], e: [80] },
        { t: 15, s: [80], e: [0] },
        { t: 30, s: [0] }
      ]},
      p: { a: 1, k: [
        { 
          t: 0, 
          s: [50 + (i * 40), 350, 0], 
          e: [50 + (i * 40), 50, 0],
          i: { x: 0.5, y: 1 },
          o: { x: 0.5, y: 0 }
        },
        { t: 60, s: [50 + (i * 40), 50, 0] }
      ]},
      s: { a: 0, k: [100, 100, 100] }
    },
    ao: 0,
    shapes: [
      {
        ty: "gr",
        it: [
          {
            ty: "el",
            d: 1,
            s: { a: 0, k: [8 + (i % 3) * 4, 8 + (i % 3) * 4] },
            p: { a: 0, k: [0, 0] }
          },
          {
            ty: "fl",
            c: { a: 0, k: [0.388 + (i * 0.05), 0.4 + (i * 0.03), 0.945 - (i * 0.05), 1] },
            o: { a: 0, k: 100 }
          }
        ],
        nm: "Dot"
      }
    ]
  }))
};
