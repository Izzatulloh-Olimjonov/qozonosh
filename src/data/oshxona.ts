// All restaurant content lives here so a new client's details can be swapped in one place.

export const brand = {
  name: "Qozon Osh",
  phone: "+998 71 200 00 00",
  phoneHref: "tel:+998712000000",
  telegram: "https://t.me/",
};

export type Branch = {
  id: string;
  name: string;
  address: string;
  landmark: string;
  hours: string;
  /** Opening and closing hour (24h), used for the table-booking time slots. */
  openHour: number;
  closeHour: number;
  note: string;
  /** What is typed into the map search for this branch. */
  mapQuery: string;
};

export const branches: Branch[] = [
  {
    id: "chorsu",
    name: "Chorsu",
    address: "Shayxontohur tumani, Samarqand darvoza ko‘chasi, 12",
    landmark: "Chorsu bozorining janubiy darvozasidan 3 daqiqa piyoda",
    hours: "Har kuni 07:00 – 16:00",
    openHour: 7,
    closeHour: 16,
    note: "Eng birinchi oshxonamiz. Nahorgi osh shu yerda 06:30 da damlanadi.",
    mapQuery: "Qozon Osh, Samarqand darvoza ko‘chasi 12, Toshkent",
  },
  {
    id: "yunusobod",
    name: "Yunusobod",
    address: "Yunusobod tumani, Amir Temur shoh ko‘chasi, 4-mavze, 18",
    landmark: "Yunusobod metro bekatidan chiqishda, o‘ng tomonda",
    hours: "Har kuni 10:00 – 23:00",
    openHour: 10,
    closeHour: 23,
    note: "Katta zal va ayvon. Oilaviy davralar uchun 40 kishigacha joy bor.",
    mapQuery: "Qozon Osh, Amir Temur shoh ko‘chasi 4-mavze, Toshkent",
  },
  {
    id: "chilonzor",
    name: "Chilonzor",
    address: "Chilonzor tumani, Bunyodkor shoh ko‘chasi, 9-mavze, 7",
    landmark: "Chilonzor savdo markazi ro‘parasida",
    hours: "Har kuni 09:00 – 22:00",
    openHour: 9,
    closeHour: 22,
    note: "Kechqurun ko‘mirda shashlik. Mashina qo‘yishga joy keng.",
    mapQuery: "Qozon Osh, Bunyodkor shoh ko‘chasi 9-mavze, Toshkent",
  },
];

export const googleMapsUrl = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

export const yandexMapsUrl = (query: string) =>
  `https://yandex.uz/maps/?text=${encodeURIComponent(query)}`;

export type Dish = { name: string; detail: string; price: string; tag?: string };

export const menu: { title: string; hint: string; dishes: Dish[] }[] = [
  {
    title: "Osh",
    hint: "Soat 11:00 da qozon ochiladi, 14:00 ga borib odatda tugaydi",
    dishes: [
      {
        name: "To‘y oshi",
        detail: "Lazer guruch, sariq sabzi, qo‘y go‘shti, no‘xat, mayiz",
        price: "38 000",
        tag: "Eng ko‘p so‘raladi",
      },
      {
        name: "Choyxona palov",
        detail: "Qovurma usulda, dumba yog‘ida, zirasi ko‘proq",
        price: "42 000",
      },
      { name: "Qazi va bedana tuxum", detail: "Oshga qo‘shimcha", price: "15 000" },
      { name: "Achchiq-chuchuk", detail: "Pomidor, piyoz, rayhon", price: "9 000" },
    ],
  },
  {
    title: "Xamir va sho‘rva",
    hint: "Xamiri har kuni ertalab qo‘lda yoyiladi",
    dishes: [
      {
        name: "Tandir somsa",
        detail: "Pichoqda to‘g‘ralgan qo‘y go‘shti, piyoz, dumba",
        price: "12 000",
        tag: "Donasi",
      },
      {
        name: "Cho‘zma lag‘mon",
        detail: "Qo‘lda cho‘zilgan xamir, mol go‘shti, bulg‘or qalampiri",
        price: "36 000",
      },
      { name: "Manti", detail: "5 dona, qatiq bilan", price: "32 000" },
      { name: "Mastava", detail: "Guruchli sho‘rva, qatiq va ko‘kat", price: "28 000" },
    ],
  },
  {
    title: "Ko‘mirda",
    hint: "Faqat Yunusobod va Chilonzorda, soat 17:00 dan",
    dishes: [
      { name: "Qo‘y go‘shti shashlik", detail: "Dumba bilan, bir six", price: "18 000" },
      { name: "Jigar shashlik", detail: "Bir six", price: "14 000" },
      { name: "Qiyma shashlik", detail: "Mol va qo‘y go‘shti, bir six", price: "15 000" },
    ],
  },
  {
    title: "Dasturxonga",
    hint: "",
    dishes: [
      { name: "Tandir non", detail: "Issiq, kunjutli", price: "5 000" },
      { name: "Ko‘k choy", detail: "Choynak", price: "6 000" },
      { name: "Qatiq", detail: "Uy qatig‘i, kosa", price: "8 000" },
      { name: "Navvot", detail: "Choyga", price: "7 000" },
    ],
  },
];
