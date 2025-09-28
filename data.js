const MacBooks = [
  {
    name: "Apple MacBook Air 13-inch M4",
    ram: [
      {
        ramSize: 8,
        active: true,
        memory: [
          { active: true, romSize: 256, price: 12000000 },
          { active: false, romSize: 512, price: 15000000 },
          { active: false, romSize: 1024, price: 20000000 },
          { active: false, romSize: 2048, price: 25000000 },
        ],
      },
      {
        ramSize: 16,
        active: false,
        memory: [
          { active: false, romSize: 512, price: 17000000 },
          { active: false, romSize: 1024, price: 22000000 },
          { active: false, romSize: 2048, price: 27000000 },
        ],
      },
      {
        ramSize: 32,
        active: false,
        memory: [
          { active: false, romSize: 1024, price: 30000000 },
          { active: false, romSize: 2048, price: 35000000 },
          { active: false, romSize: 4096, price: 42000000 },
        ],
      },
    ],
    colors: [
      {
        colorName: "Midnight",
        color: "#171e27",
        images: [
          "/images/blueAppearance.webp",
          "/images/blueAdditional1.webp",
          "/images/blueAdditional2.webp",
          "/images/blueAdditional3.webp",
          "/images/blueAdditional4.webp",
        ],
      },
      {
        colorName: "Starlight",
        color: "#f9f3ee",
        images: [
          "/images/starlight.webp",
          "/images/starlight2.webp",
          "/images/starlight3.webp",
          "/images/starlight4.webp",
        ],
      },
      {
        colorName: "Silver",
        color: "#C4C4C4",
        images: [
          "/images/silver.webp",
          "/images/silver2.webp",
          "/images/silver3.webp",
          "/images/silver4.webp",
        ],
      },
    ],
  },
  {
    name: "Apple MacBook Air 13.6-inch M2",
    ram: [
      {
        ramSize: 8,
        active: true,
        memory: [
          { active: true, romSize: 256, price: 14000000 },
          { active: false, romSize: 512, price: 17000000 },
          { active: false, romSize: 1024, price: 22000000 },
          { active: false, romSize: 2048, price: 28000000 },
        ],
      },
      {
        ramSize: 16,
        active: false,
        memory: [
          { active: false, romSize: 512, price: 20000000 },
          { active: false, romSize: 1024, price: 25000000 },
          { active: false, romSize: 2048, price: 30000000 },
        ],
      },
    ],
    colors: [
      {
        colorName: "Space Gray",
        color: "#25282a",
        images: [
          "/images/15-space1.webp",
          "/images/15-space2.webp",
          "/images/15-space3.webp",
          "/images/15-space4.webp",
        ],
      },
      {
        colorName: "Midnight",
        color: "#171e27",
        images: [
          "/images/15-midnight1.webp",
          "/images/15-midnight2.webp",
          "/images/15-midnight3.webp",
        ],
      },
      {
        colorName: "Silver",
        color: "#f5f5f0",
        images: [
          "/images/15-silver1.webp",
          "/images/15-silver2.webp",
          "/images/15-silver3.webp",
        ],
      },
      {
        colorName: "Starlight",
        color: "#f9f3ee",
        images: [
          "/images/15-starlight1.webp",
          "/images/15-starlight2.webp",
          "/images/15-starlight3.webp",
        ],
      },
    ],
  },
];

export default MacBooks;
