export interface Member {
  id: string;
  name: string;
  position: string;
  homepage?: string;
  description?: string;
}

const members: Member[] = [
  {
    id: "@hankook",
    name: "Hankook Lee",
    position: "Professor",
    homepage: "/members/hankook",
  },
  {
    id: "@jaebin.lee",
    name: "Jaebin Lee",
    position: "MS",
    description: "(Integrated MS+PhD)",
  },
  {
    id: "@haemin.lee",
    name: "Haemin Lee",
    position: "MS",
  },
  {
    id: "@kangryun.moon",
    name: "Kangryun Moon",
    position: "MS",
  },
  {
    id: "@cheolseok.kang",
    name: "Cheolseok Kang",
    position: "MS",
    description: "(Integrated MS+PhD)",
  },
  {
    id: "@hyeonho.kim",
    name: "Hyeonho Kim",
    position: "MS",
  },
  {
    id: "@taewoo.you",
    name: "Taewoo You",
    position: "MS",
  },
  {
    id: "@eungyu.choi",
    name: "Eungyu Choi",
    position: "MS",
  },
  {
    id: "@haeju.cheon",
    name: "Haeju Cheon",
    position: "MS",
  },
  {
    id: "@yunwoo.baek",
    name: "Yunwoo Baek",
    position: "MS",
  },
  {
    id: "@syungkyu.kim",
    name: "Syungkyu Kim",
    position: "MS",
    description: "(2027.09 ~)",
  },

  // Alumni
  {
    id: "@seoyoungp",
    name: "Seoyoung Park",
    position: "alumni",
    description: "(MS 2026), Samsung Research",
  },
];

export default members;
