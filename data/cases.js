const CASES_DATA = [
  {
    id: "astrolabe",
    emoji: "🧭",
    avatar: "🧔🏻‍♂️",
    isAuthentic: true,
    askPrice: 180,
    trueValue: 310,
    pulse: 72,
    clientName: { ru: "Артур, архивариус", en: "Arthur, Archivist" },
    tell: { ru: "Держится уверенно, говорит тихо", en: "Steady posture, speaks softly" },
    pitch: {
      ru: "«Латунная астролябия XVIII века. Срочно нужны юрги на билет, отдам за 180 YRG.»",
      en: "“18th-century brass astrolabe. I urgently need Yurgs for travel—yours for 180 YRG.”"
    },
    itemName: { ru: "Латунная астролябия", en: "Brass Astrolabe" },
    claim: { ru: "Цельная латунь, гравировка 1764 г.", en: "Solid brass, 1764 engraving" },
    checks: {
      loupe: {
        suspect: false,
        tag: { ru: "Клеймо чёткое", en: "Crisp hallmark" },
        log: {
          ru: "Под увеличением видна ручная резка шкалы и естественная патина.",
          en: "Magnification confirms hand-cut degree marks and natural patina."
        }
      },
      scale: {
        suspect: false,
        tag: { ru: "Вес 312 г (норма)", en: "Weight 312g (OK)" },
        log: {
          ru: "Плотность полностью соответствует старой литой латуни.",
          en: "Density matches genuine cast period brass."
        }
      },
      uv: {
        suspect: false,
        tag: { ru: "Без клея", en: "No glue traces" },
        log: {
          ru: "Свежих полимеров или следов современной спайки не обнаружено.",
          en: "No modern adhesives or fresh solder detected."
        }
      }
    }
  },
  {
    id: "pocket_watch",
    emoji: "⏱️",
    avatar: "🤵🏻",
    isAuthentic: false,
    askPrice: 220,
    trueValue: 35,
    pulse: 114,
    clientName: { ru: "Виктор, коммивояжёр", en: "Victor, Traveling Broker" },
    tell: { ru: "Постукивает пальцами, избегает взгляда", en: "Tapping fingers, avoids eye contact" },
    pitch: {
      ru: "«Серебряный хронометр 1884 года! Редчайший ход. Берите за 220 YRG, пока не передумал.»",
      en: "“1884 silver chronometer! Rare movement. Take it for 220 YRG before I change my mind.”"
    },
    itemName: { ru: "Карманный хронометр", en: "Pocket Chronometer" },
    claim: { ru: "Серебро 84 пробы, оригинал", en: "84-grade silver, original" },
    checks: {
      loupe: {
        suspect: true,
        tag: { ru: "Грубая пайка!", en: "Crude re-solder!" },
        log: {
          ru: "УЛИКА: на мосту механизма следы грубой современной пайки и перебитое клеймо.",
          en: "CLUE: Crude modern solder on the bridge and an altered hallmark stamp."
        }
      },
      scale: {
        suspect: true,
        tag: { ru: "Недобор 23 г!", en: "23g underweight!" },
        log: {
          ru: "УЛИКА: вес 122 г вместо положенных 145 г — внутри дешёвый сплав.",
          en: "CLUE: Weighs 122g instead of 145g—cheap base alloy inside."
        }
      },
      uv: {
        suspect: true,
        tag: { ru: "Светится клей!", en: "Glue glows!" },
        log: {
          ru: "УЛИКА: стекло циферблата посажено на современный цианоакрилат.",
          en: "CLUE: Crystal is glued in place with modern cyanoacrylate."
        }
      }
    }
  },
  {
    id: "cipher_ring",
    emoji: "💍",
    avatar: "👩🏽‍💼",
    isAuthentic: true,
    askPrice: 150,
    trueValue: 265,
    pulse: 84,
    clientName: { ru: "Елена, курьер", en: "Elena, Courier" },
    tell: { ru: "Торопится, часто смотрит на дверь", en: "In a hurry, glances toward the door" },
    pitch: {
      ru: "«Перстень с поворотным шифром. Нашла в закрытом архиве. 150 YRG без лишних вопросов.»",
      en: "“Rotating cipher signet ring. Found in a sealed archive. 150 YRG, no questions.”"
    },
    itemName: { ru: "Перстень-шифратор", en: "Cipher Signet Ring" },
    claim: { ru: "Платина с подвижными кольцами", en: "Platinum with rotating bands" },
    checks: {
      loupe: {
        suspect: false,
        tag: { ru: "Микро-резьба ОК", en: "Micro-gears OK" },
        log: {
          ru: "Внутренние кольца подогнаны с ювелирной точностью, люфта нет.",
          en: "Inner rings are machined with precision tolerances, zero play."
        }
      },
      scale: {
        suspect: false,
        tag: { ru: "Тяжёлый металл", en: "High density" },
        log: {
          ru: "Высокая удельная масса подтверждает платиновый сплав.",
          en: "High specific mass confirms authentic platinum alloy."
        }
      },
      uv: {
        suspect: false,
        tag: { ru: "Чистый спектр", en: "Clean spectrum" },
        log: {
          ru: "Никаких следов подклейки или химического травления.",
          en: "No traces of glue or chemical etching."
        }
      }
    }
  },
  {
    id: "music_box",
    emoji: "🎶",
    avatar: "🧑🏼‍🎨",
    isAuthentic: false,
    askPrice: 160,
    trueValue: 40,
    pulse: 102,
    clientName: { ru: "Марк, реставратор", en: "Mark, Restorer" },
    tell: { ru: "Слишком многословен, нахваливает звук", en: "Over-explains, praises the chime" },
    pitch: {
      ru: "«Шкатулка XIX века из палисандра! Мелодия как новая. Отдам за 160 YRG.»",
      en: "“19th-century rosewood music box! Chimes like new. Yours for 160 YRG.”"
    },
    itemName: { ru: "Механическая шкатулка", en: "Mechanical Music Box" },
    claim: { ru: "Массив палисандра, старый валик", en: "Solid rosewood, antique cylinder" },
    checks: {
      loupe: {
        suspect: true,
        tag: { ru: "Шпон вместо массива!", en: "Veneer, not solid!" },
        log: {
          ru: "УЛИКА: на кромке крышки виден тонкий современный шпон поверх фанеры.",
          en: "CLUE: Edge seam reveals thin modern veneer over plywood."
        }
      },
      scale: {
        suspect: false,
        tag: { ru: "Вес близок к норме", en: "Weight plausible" },
        log: {
          ru: "Общий вес почти совпадает за счёт утяжелителя в дне.",
          en: "Overall weight looks plausible due to a hidden base plate."
        }
      },
      uv: {
        suspect: true,
        tag: { ru: "Синтетический лак!", en: "Synthetic lacquer!" },
        log: {
          ru: "УЛИКА: покрытие ярко флуоресцирует — свежий полиуретановый лак.",
          en: "CLUE: Finish fluoresces brightly—fresh polyurethane coat."
        }
      }
    }
  }
];