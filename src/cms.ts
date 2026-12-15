export type Language = 'pt' | 'en' | 'es';

export const investment = {
  pt: {
    label: "Investimento",
    title: "Pacotes Exclusivos",
    categories: [
      {
        id: "investment-identidade-visual",
        title: "Identidade Visual",
        subtitle: "Construa uma marca inesquecível",
        packages: [
          { name: "Select", description: "Essencialidade e clareza.", features: ["Logo Principal", "Paleta de cores", "Tipografia", "Foto de perfil personalizada", "1 Foto de Estúdio com IA Hiper-Realista"] },
          { name: "Advanced", bestSeller: true, description: "Evolução visual.", features: ["Logo Principal", "Logo alternativa", "Paleta de cores", "Tipografia", "Foto de perfil personalizada", "Manual de Marca", "1 Aplicação", "5 Fotos de Estúdio com IA Hiper-Realista"] },
          { name: "Prestige", description: "Universo visual completo.", features: ["Logo Principal", "Logo alternativa", "Paleta de cores", "Tipografia", "Foto de perfil personalizada", "Manual de Marca", "Pattern, ilustração ou personagem", "3 aplicações", "10 Fotos de Estúdio com IA Hiper-Realista"] }
        ]
      },
      {
        id: "investment-social-media",
        title: "Social Media",
        subtitle: "Pacotes exclusivos de gestão",
        packages: [
          { name: "Essential", description: "Para marcas que precisam de constância.", features: ["Estratégia Social Media", "4 posts", "Design & Copy", "Foto de Perfil", "Agendamento de posts"] },
          { name: "Signature", bestSeller: true, description: "Crescimento e posicionamento.", features: ["Estratégia Social Media", "8 posts", "Design & Copy", "Foto de Perfil", "Agendamento de posts"] },
          { name: "Elite", description: "Full-service exclusivo.", features: ["Estratégia Social Media", "14 posts", "2 Reels ou Carrosséis", "5 Fotos de Estúdio com IA Hiper-Realista", "Design & Copy", "Foto de Perfil", "Agendamento de posts"] }
        ]
      },
      {
        id: "investment-ilustracao",
        title: "Ilustração Vetorial",
        subtitle: "Arte & Exclusividade",
        packages: [
          { name: "Bespoke Assets", description: "Elementos visuais exclusivos.", features: ["Criação de ícones", "Mascotes e Personagens", "Elementos de apoio", "Entrega em vetor"] },
          { name: "Patterns & Surface", bestSeller: true, description: "Estamparia de alto padrão.", features: ["Estampas corridas/localizadas", "Patterns para embalagem", "Harmonia cromática", "Entrega em vetor"] },
          { name: "Editorial", description: "Narrativas visuais.", features: ["Ilustração para livros/revistas", "Capas", "Infográficos", "Direção de arte", "Entrega em vetor"] }
        ]
      },
      {
        id: "investment-estudio-ia",
        title: "Estúdio Fotográfico de IA",
        subtitle: "Produção Fotográfica Virtual Hiper-Realista",
        packages: [
          { name: "Creative Manipulation", description: "Transformação completa.", features: ["Remoção de pessoas/objetos", "Fusão de imagens", "Color Grading", "Criação de ambiência"] },
          { name: "Fotografia de Produto com IA", bestSeller: true, description: "Fotos profissionais de catálogo sem necessidade de ensaio presencial, com estética 100% natural.", features: ["Realismo fotográfico absoluto", "Nitidez extrema e texturas ricas", "Iluminação de estúdio profissional", "Qualidade e entrega em 2K", "Direção de arte e cenários personalizados"] },
          { name: "Restoration", description: "Recuperação de memórias.", features: ["Restauração", "Colorização digital", "Reconstrução", "Upscaling IA"] }
        ]
      }
    ]
  },
  en: {
    label: "Investment",
    title: "Exclusive Packages",
    categories: [
      {
        id: "investment-identidade-visual",
        title: "Visual Identity",
        subtitle: "Build an unforgettable brand",
        packages: [
          { name: "Select", description: "Essentiality and clarity.", features: ["Main Logo", "Color Palette", "Typography", "Custom Profile Picture", "1 Hyper-Realistic AI Studio Photo"] },
          { name: "Advanced", bestSeller: true, description: "Visual evolution.", features: ["Main Logo", "Alternative Logo", "Color Palette", "Typography", "Custom Profile Picture", "Brand Manual", "1 Application", "5 Hyper-Realistic AI Studio Photos"] },
          { name: "Prestige", description: "Complete visual universe.", features: ["Main Logo", "Alternative Logo", "Color Palette", "Typography", "Custom Profile Picture", "Brand Manual", "Pattern, illustration or mascot", "3 Applications", "10 Hyper-Realistic AI Studio Photos"] }
        ]
      },
      {
        id: "investment-social-media",
        title: "Social Media",
        subtitle: "Exclusive management packages",
        packages: [
          { name: "Essential", description: "For brands that need consistency.", features: ["Social Media Strategy", "4 posts", "Design & Copy", "Profile Picture", "Post Scheduling"] },
          { name: "Signature", bestSeller: true, description: "Growth and positioning.", features: ["Social Media Strategy", "8 posts", "Design & Copy", "Profile Picture", "Post Scheduling"] },
          { name: "Elite", description: "Exclusive full-service.", features: ["Social Media Strategy", "14 posts", "2 Reels or Carousels", "5 Hyper-Realistic AI Studio Photos", "Design & Copy", "Profile Picture", "Post Scheduling"] }
        ]
      },
      {
        id: "investment-ilustracao",
        title: "Vector Illustration",
        subtitle: "Art & Exclusivity",
        packages: [
          { name: "Bespoke Assets", description: "Exclusive visual elements.", features: ["Icon Creation", "Mascots & Characters", "Support Elements", "Vector Delivery"] },
          { name: "Patterns & Surface", bestSeller: true, description: "High-end patterns.", features: ["Continuous/placed prints", "Packaging patterns", "Chromatic harmony", "Vector Delivery"] },
          { name: "Editorial", description: "Visual narratives.", features: ["Illustration for books/magazines", "Covers", "Infographics", "Art direction", "Vector Delivery"] }
        ]
      },
      {
        id: "investment-estudio-ia",
        title: "AI Photography Studio",
        subtitle: "Hyper-Realistic Virtual Photographic Production",
        packages: [
          { name: "Creative Manipulation", description: "Complete transformation.", features: ["People/object removal", "Image fusion", "Color Grading", "Environment creation"] },
          { name: "AI Product Photography", bestSeller: true, description: "High-end commercial photos without live shoots, with 100% natural studio realism.", features: ["Absolute photographic realism", "Extreme sharpness & rich textures", "Professional studio lighting", "2K resolution delivery", "Custom art direction & tailored sets"] },
          { name: "Restoration", description: "Memory recovery.", features: ["Restoration", "Digital colorization", "Reconstruction", "AI Upscaling"] }
        ]
      }
    ]
  },
  es: {
    label: "Inversión",
    title: "Paquetes Exclusivos",
    categories: [
      {
        id: "investment-identidade-visual",
        title: "Identidad Visual",
        subtitle: "Construye una marca inolvidable",
        packages: [
          { name: "Select", description: "Esencialidad y claridad.", features: ["Logotipo Principal", "Paleta de colores", "Tipografía", "Foto de perfil personalizada", "1 Foto de Estudio con IA Hiper-Realista"] },
          { name: "Advanced", bestSeller: true, description: "Evolución visual.", features: ["Logotipo Principal", "Logotipo alternativo", "Paleta de colores", "Tipografía", "Foto de perfil personalizada", "Manual de Marca", "1 Aplicación", "5 Fotos de Estudio con IA Hiper-Realista"] },
          { name: "Prestige", description: "Universo visual completo.", features: ["Logotipo Principal", "Logotipo alternativo", "Paleta de colores", "Tipografía", "Foto de perfil personalizada", "Manual de Marca", "Pattern, ilustración o personaje", "3 aplicaciones", "10 Fotos de Estudio con IA Hiper-Realista"] }
        ]
      },
      {
        id: "investment-social-media",
        title: "Social Media",
        subtitle: "Paquetes exclusivos de gestión",
        packages: [
          { name: "Essential", description: "Para marcas que necesitan constancia.", features: ["Estrategia de Social Media", "4 publicaciones", "Diseño & Copy", "Foto de Perfil", "Programación de publicaciones"] },
          { name: "Signature", bestSeller: true, description: "Crecimiento y posicionamiento.", features: ["Estrategia de Social Media", "8 publicaciones", "Diseño & Copy", "Foto de Perfil", "Programación de publicaciones"] },
          { name: "Elite", description: "Servicio integral exclusivo.", features: ["Estrategia de Social Media", "14 publicaciones", "2 Reels o Carruseles", "5 Fotos de Estudio con IA Hiper-Realista", "Diseño & Copy", "Foto de Perfil", "Programación de publicaciones"] }
        ]
      },
      {
        id: "investment-ilustracao",
        title: "Ilustración Vectorial",
        subtitle: "Arte & Exclusividad",
        packages: [
          { name: "Bespoke Assets", description: "Elementos visuales exclusivos.", features: ["Creación de iconos", "Mascotas y Personajes", "Elementos de soporte", "Entrega en vector"] },
          { name: "Patterns & Surface", bestSeller: true, description: "Estampados de alto estándar.", features: ["Estampados continuos/localizados", "Patterns para empaques", "Armonía cromática", "Entrega en vector"] },
          { name: "Editorial", description: "Narrativas visuales.", features: ["Ilustración para libros/revistas", "Portadas", "Infografías", "Dirección de arte", "Entrega en vector"] }
        ]
      },
      {
        id: "investment-estudio-ia",
        title: "Estudio Fotográfico de IA",
        subtitle: "Producción Fotográfica Virtual Hiper-Realista",
        packages: [
          { name: "Creative Manipulation", description: "Transformación completa.", features: ["Eliminación de personas/objetos", "Fusión de imágenes", "Color Grading", "Creación de atmósferas"] },
          { name: "Fotografía de Producto con IA", bestSeller: true, description: "Fotos profesionales de catálogo sin necesidad de sesión presencial, con estética 100% natural.", features: ["Realismo fotográfico absoluto", "Nitidez extrema y texturas ricas", "Iluminación de estudio profesional", "Calidad y entrega en 2K", "Dirección de arte y escenarios personalizados"] },
          { name: "Restoration", description: "Recuperación de memorias.", features: ["Restauración", "Colorización digital", "Reconstrucción", "Upscaling IA"] }
        ]
      }
    ]
  }
};
export const caseStudies = [
  {
    id: 'yaguar-branding',
    title: 'YAGUAR',
    category: 'Visual Identity & Art Direction',
    description: 'O nome YAGUAR nasce da raiz etimológica indígena (do tupi-guarani yaguara), que significa "fera", e em uma interpretação folclórica e popular difundida ela significaria "aquela que mata com um salto". Essa origem ancestral foi traduzida para o posicionamento da marca de forma metafórica e poderosa: a mulher YAGUAR é aquela que domina qualquer ambiente no momento em que entra. Ela não precisa de excessos; sua presença é magnética, precisa e fatal.',
    descriptionEn: 'The name YAGUAR is born from the indigenous etymological root (from Tupi-Guarani yaguara), which means "beast", and in a widespread popular and folkloric interpretation it means "she who kills with one leap". This ancestral origin was translated into the brand\'s positioning in a metaphorical and powerful way: the YAGUAR woman is the one who dominates any environment the moment she enters. She does not need excesses; her presence is magnetic, precise, and fatal.',
    descriptionEs: 'El nombre YAGUAR nace de la raíz etimológica indígena (del tupí-guaraní yaguara), que significa "fiera", y en una interpretación folclórica y popular difundida significaría "aquella que mata de un salto". Este origen ancestral se tradujo al posicionamiento de la marca de forma metafórica y poderosa: la mujer YAGUAR es aquella que domina cualquier entorno desde el instante en que entra. No necesita excesos; su presencia es magnética, precisa y fatal.',
    cover: 'https://static.wixstatic.com/media/c92460_d46428669e5c4876b3387a1a063a189e~mv2.png',
    images: [
      'https://static.wixstatic.com/media/c92460_d46428669e5c4876b3387a1a063a189e~mv2.png',
      'https://static.wixstatic.com/media/c92460_83324b24c92944438113a67555a95cac~mv2.png',
      'https://static.wixstatic.com/media/c92460_ee314c599342468eb3a5360b72c55584~mv2.png',
      'https://static.wixstatic.com/media/c92460_5ca2baa1f5d9447aa4dd20863799b11b~mv2.png',
      'https://static.wixstatic.com/media/c92460_c263aef7481d413c8fb8b31342b0ec5a~mv2.png',
      'https://static.wixstatic.com/media/c92460_8548defa2e9a4fecad0f09d6ca2173c7~mv2.png',
      'https://static.wixstatic.com/media/c92460_326b6537c75b45cb8a8af4006343118e~mv2.png',
      'https://static.wixstatic.com/media/c92460_a453aa1058a543e79af1116ba5baecdc~mv2.png'
    ]
  },
  {
    id: 'yuzu-pink-branding',
    title: 'YUZU PINK',
    category: 'Branding & Visual Identity',
    description: 'Yuzu Pink é inspirada na energia das ruas de Tóquio e na refrescância única da fruta yuzu, a identidade visual une a nostalgia lúdica da pixel art com a atitude kawaii atual.',
    descriptionEn: 'Yuzu Pink is inspired by the energy of the streets of Tokyo and the unique freshness of the yuzu fruit, the visual identity unites the playful nostalgia of pixel art with the current kawaii attitude.',
    descriptionEs: 'Inspirada en la energía de las calles de Tokio y en la frescura única de la fruta yuzu, la identidad visual une la nostalgia lúdica del pixel art con la actitud kawaii contemporánea.',
    cover: 'https://static.wixstatic.com/media/c92460_5417d91ddce947dca99f6ad1e37687e8~mv2.png',
    images: [
      'https://static.wixstatic.com/media/c92460_5417d91ddce947dca99f6ad1e37687e8~mv2.png',
      'https://static.wixstatic.com/media/c92460_3da69fac38984aa1b5de88c24393ba61~mv2.png',
      'https://static.wixstatic.com/media/c92460_077efd08a3294ef997455e88da08e250~mv2.png',
      'https://static.wixstatic.com/media/c92460_4308dc61c34b4b40a69f26a4be392112~mv2.png'
    ]
  },
  {
    id: 'clinica-dermatologica',
    title: 'Clínica Dermatológica',
    category: 'Social Media',
    description: 'Gestão estratégica de redes sociais focada em transmitir a pureza e a seriedade da dermatologia, combinando tons suaves com tipografia clínica moderna.',
    descriptionEn: 'Strategic social media management focused on conveying the purity and seriousness of dermatology, combining soft tones with modern clinical typography.',
    descriptionEs: 'Gestión estratégica de redes sociales enfocada en transmitir la pureza y seriedad de la dermatología, combinando tonos suaves con tipografía clínica moderna.',
    cover: 'https://static.wixstatic.com/media/c92460_16a8aebf27d743cf8b9417b07fd6e53e~mv2.png',
    images: [
      'https://static.wixstatic.com/media/c92460_16a8aebf27d743cf8b9417b07fd6e53e~mv2.png',
      'https://static.wixstatic.com/media/c92460_a9425d71596f40308ee8ee9a4a431f87~mv2.png',
      'https://static.wixstatic.com/media/c92460_405bf15440c645ff8a894dcdf1680526~mv2.png'
    ]
  },
  {
    id: 'psicologa-andressa',
    title: 'Psicóloga Andressa',
    category: 'Rebranding',
    description: 'Um rebranding completo que posiciona a profissional como referência em acolhimento e técnica.',
    descriptionEn: 'A complete rebranding that positions the professional as a reference in warmth and technique.',
    descriptionEs: 'Un rebranding integral que posiciona a la profesional como referente en calidez humana y técnica.',
    cover: 'https://static.wixstatic.com/media/c92460_89a833311e80423ba99392e3d6cc5ff2~mv2.jpg',
    images: [
      'https://static.wixstatic.com/media/c92460_89a833311e80423ba99392e3d6cc5ff2~mv2.jpg',
      'https://static.wixstatic.com/media/c92460_92051f73b9dc42209bb72d5dcde0d177~mv2.jpg'
    ]
  },
  {
    id: 'joalheria-essencia',
    title: 'Joalheria Essência',
    category: 'Identidade Visual',
    description: 'A Essência Jewelry nasce da intersecção entre a riqueza natural do Brasil e o design minimalista contemporâneo.',
    descriptionEn: 'Essência Jewelry is born from the intersection of Brazil\'s natural richness and contemporary minimalist design.',
    descriptionEs: 'Essência Jewelry nace en la intersección entre la riqueza natural de Brasil y el diseño minimalista contemporáneo.',
    cover: 'https://static.wixstatic.com/media/c92460_c6c987f7eda840c3b7a2becc3db8fcb7~mv2.png',
    images: [
      'https://static.wixstatic.com/media/c92460_c6c987f7eda840c3b7a2becc3db8fcb7~mv2.png',
      'https://static.wixstatic.com/media/c92460_dde73af6a51a44f2adda8d7ab65504e1~mv2.png',
      'https://static.wixstatic.com/media/c92460_9f8a8cf3b71744e79e02945ba0af1893~mv2.png',
      'https://static.wixstatic.com/media/c92460_84c966a55fb14099ba91c7de3d6341fd~mv2.png',
      'https://static.wixstatic.com/media/c92460_767307459a744a0fbab9e4035e6187e8~mv2.png',
      'https://static.wixstatic.com/media/c92460_79dc4dd38303480db8aa1c9c51b68e54~mv2.png',
      'https://static.wixstatic.com/media/c92460_985b1691294345a9b493e90ec9183aba~mv2.png',
      'https://static.wixstatic.com/media/c92460_d3a9e0d7111141b693b0833bd40d7dbe~mv2.png'
    ]
  },
  {
    id: 'monique-advogada',
    title: 'Monique Advogada',
    category: 'Social Media',
    description: 'Posicionamento digital para advocacia moderna.',
    descriptionEn: 'Digital positioning for modern law practice.',
    descriptionEs: 'Posicionamiento digital para la abogacía contemporánea.',
    cover: 'https://static.wixstatic.com/media/c92460_b46951af909c4c67aad8f70a142b4793~mv2.png',
    images: [
      'https://static.wixstatic.com/media/c92460_b46951af909c4c67aad8f70a142b4793~mv2.png',
      'https://static.wixstatic.com/media/c92460_1fd27151c8e446b882bd7e930b63975b~mv2.png',
      'https://static.wixstatic.com/media/c92460_7eaae219fbf44c6f8402b24c3ab77ccf~mv2.png',
      'https://static.wixstatic.com/media/c92460_b27516307a23430cae6ec28fc4884c2c~mv2.png'
    ]
  },
  {
    id: 'aurea-beauty',
    title: 'AUREA Beauty & Spa',
    category: 'Identidade Visual',
    description: 'Uma identidade visual que funde a precisão matemática da Proporção Áurea com a sofisticação do \'Quiet Luxury\', criando uma marca sensorial e atemporal.',
    descriptionEn: 'A visual identity that merges the mathematical precision of the Golden Ratio with the sophistication of \'Quiet Luxury\', creating a sensory and timeless brand.',
    descriptionEs: 'Una identidad visual que fusiona la precisión matemática de la Proporción Áurea con la sofisticación del "Quiet Luxury", creando una marca sensorial y atemporal.',
    cover: 'https://static.wixstatic.com/media/c92460_8d0a7c41a00e44d0a0841f9e3586a437~mv2.png',
    images: [
      'https://static.wixstatic.com/media/c92460_8d0a7c41a00e44d0a0841f9e3586a437~mv2.png',
      'https://static.wixstatic.com/media/c92460_25fe62b454e74479b91de694524d4190~mv2.png',
      'https://static.wixstatic.com/media/c92460_7aa4a74fdb5f4428af868e086de57967~mv2.png',
      'https://static.wixstatic.com/media/c92460_8d0a7c41a00e44d0a0841f9e3586a437~mv2.png',
      'https://static.wixstatic.com/media/c92460_5a2f779b86734059bef0d7ce5544c553~mv2.png',
      'https://static.wixstatic.com/media/c92460_10ba65eb3ce74cbdb99bf14ccb6be95e~mv2.png',
      'https://static.wixstatic.com/media/c92460_975a9324cba1416d92ffc4acac82d719~mv2.png',
      'https://static.wixstatic.com/media/c92460_8d279a716a7d40c48d64ea0926acd6ed~mv2.png',
      'https://static.wixstatic.com/media/c92460_9eaeeba5edd84592ac562d2b1fe066a7~mv2.png',
      'https://static.wixstatic.com/media/c92460_210e1b9ab6b54d7fae6ac721dbad194d~mv2.png',
      'https://static.wixstatic.com/media/c92460_da9d9189e8ee472eaffb80aa71c18421~mv2.png',
      'https://static.wixstatic.com/media/c92460_ada5c02e920748648ed3470262047837~mv2.png',
      'https://static.wixstatic.com/media/c92460_6e2dcc1fd5044432b0afc250ef68c638~mv2.png'
    ]
  },
  {
    id: 'a-e-h-advocacia',
    title: 'A&H Advocacia',
    category: 'Identidade Visual',
    description: 'Angioletti & Heindrickson Advogados Associados foi fundada por Eliete Angioletti e Crislaine Heindrickson, destacando-se pelo atendimento humanizado e soluções jurídicas personalizadas.',
    descriptionEn: 'Angioletti & Heindrickson Advogados Associados was founded by Eliete Angioletti and Crislaine Heindrickson, standing out for its humanized service and personalized legal solutions.',
    descriptionEs: 'Angioletti & Heindrickson Advogados Associados fue fundada por Eliete Angioletti y Crislaine Heindrickson, destacándose por su atención humanizada y soluciones jurídicas personalizadas.',
    cover: 'https://static.wixstatic.com/media/c92460_991d9cf1278640beac8c72b3484dc1a6~mv2.jpg',
    images: [
      'https://static.wixstatic.com/media/c92460_991d9cf1278640beac8c72b3484dc1a6~mv2.jpg',
      'https://static.wixstatic.com/media/c92460_c1f1ea881f9d489f82408f04b9dbf9ee~mv2.jpg',
      'https://static.wixstatic.com/media/c92460_5fdf097ecde5434bb9311ad991270e88~mv2.jpg',
      'https://static.wixstatic.com/media/c92460_7f9c1b025b9947f38be0ecd059dbf539~mv2.jpg',
      'https://static.wixstatic.com/media/c92460_43cf0e08932e4d8abdf099586bf1834f~mv2.jpg',
      'https://static.wixstatic.com/media/c92460_5511b2cfa23f4caf80b1b82d78c41161~mv2.jpg',
      'https://static.wixstatic.com/media/c92460_21c77b28eba74125b8aed75324db5bb4~mv2.jpg'
    ]
  },
  {
    id: 'hosana-fotografia',
    title: 'Hosana Fotografia',
    category: 'Identidade Visual',
    description: 'A Hosana Fotografia nasce com o propósito de transformar momentos em arte e criar conexões através da fotografia. Com um olhar sensível e técnico, a marca busca eternizar histórias em imagens que carregam emoção, beleza e significado.',
    descriptionEn: 'Hosana Photography is born with the purpose of transforming moments into art and creating connections through photography. With a sensitive and technical eye, the brand seeks to immortalize stories in images that carry emotion, beauty, and meaning.',
    descriptionEs: 'Hosana Fotografia nace con el propósito de transformar momentos en arte y crear conexiones a través de la fotografía. Con una mirada sensible y técnica, la marca busca inmortalizar historias en imágenes que transmiten emoción, belleza y significado.',
    cover: 'https://static.wixstatic.com/media/c92460_5c22d23612414e17a2770afde13dfb8f~mv2.jpg',
    images: [
      'https://static.wixstatic.com/media/c92460_5c22d23612414e17a2770afde13dfb8f~mv2.jpg',
      'https://static.wixstatic.com/media/c92460_9c9f60865c9f4c558b0301b9cf0a8c66~mv2.jpg',
      'https://static.wixstatic.com/media/c92460_d77c3c5755de43ea8ef4d1c91c979a8a~mv2.jpg',
      'https://static.wixstatic.com/media/c92460_36d965d3225c4e6fb58bde1e568ac6cb~mv2.jpg',
      'https://static.wixstatic.com/media/c92460_ab2628eeffa142e68639131613c2fbb3~mv2.jpg'
    ]
  },
  {
    id: 'dolce-mallani',
    title: 'Dolce Mallani',
    category: 'Bridal Jewelry Brand Identity',
    description: 'Dolce Mallani é uma marca de joalheria nupcial focada em anéis de noivado e alianças de casamento. Uma marca com estética romântica, atemporal e quiet luxury.',
    descriptionEn: 'Dolce Mallani is a bridal jewelry brand focused on engagement rings and wedding bands. A bridal jewelry brand with a romantic, timeless, and quiet luxury aesthetic.',
    descriptionEs: 'Dolce Mallani es una marca de joyería nupcial enfocada en anillos de compromiso y alianzas matrimoniales, con una estética romántica, atemporal y de quiet luxury.',
    cover: 'https://static.wixstatic.com/media/c92460_267a5b3827bb4276b5fda582707122f4~mv2.png',
    images: [
      'https://static.wixstatic.com/media/c92460_8fa9e1f0e4ab46b997b74b6fb8788ffb~mv2.png',
      'https://static.wixstatic.com/media/c92460_a6d126bb3ccc49c98a27b7acbb9fc8d7~mv2.png',
      'https://static.wixstatic.com/media/c92460_4296397e63284e4599289bed2694f647~mv2.jpg',
      'https://static.wixstatic.com/media/c92460_7795704c1ddb4fe1b657428de60cc879~mv2.png',
      'https://static.wixstatic.com/media/c92460_79700e96ff994b5bb0f0574085b599fd~mv2.png',
      'https://static.wixstatic.com/media/c92460_43fbd329627e4432b2320f0cdbae4cf3~mv2.png',
      'https://static.wixstatic.com/media/c92460_267a5b3827bb4276b5fda582707122f4~mv2.png',
      'https://static.wixstatic.com/media/c92460_d571068ef734495ead92d5e24d493ba0~mv2.png',
      'https://static.wixstatic.com/media/c92460_d58f5d97f4284343bb96acd153ad3336~mv2.png',
      'https://static.wixstatic.com/media/c92460_76537369d04143f9ab6aea89c98a8739~mv2.png',
      'https://static.wixstatic.com/media/c92460_84f7ffc675cd41a8a555d8ed150c3834~mv2.png',
      'https://static.wixstatic.com/media/c92460_922903418a4648e782eba35546884774~mv2.png',
      'https://static.wixstatic.com/media/c92460_d14b745f15664449bf7a4114037b8da5~mv2.png',
      'https://static.wixstatic.com/media/c92460_fe2e55834acd407b9b66752db42e5c5d~mv2.png'
    ]
  },
  {
    id: 'ocre-cafe',
    title: 'Ocre Café',
    category: 'Coffee Shop Brand Identity',
    description: 'Ocre Café é uma torrefação e cafeteria artesanal construída em torno do ritual de pausas lentas e intencionais. Oferecendo um espaço físico intimista e sua própria linha de grãos especiais de origem única, a marca celebra a herança do café brasileiro.',
    descriptionEn: 'Ocre Café is an artisan roastery and coffee shop built around the ritual of slow, intentional pauses. Offering an intimate physical space and its own line of single-origin specialty beans, the brand celebrates the heritage of Brazilian coffee.',
    descriptionEs: 'Ocre Café es una tostaduría artesanal y cafetería construida alrededor del ritual de pausas lentas e intencionales. Ofreciendo un espacio íntimo y su propia línea de granos especiales de origen único, la marca celebra la herencia del café brasileño.',
    cover: 'https://static.wixstatic.com/media/c92460_138dec32c7f642b8b9839094f2da16bc~mv2.png',
    images: [
      'https://static.wixstatic.com/media/c92460_38cd73fccc294572960a4cf31cbbcadc~mv2.png',
      'https://static.wixstatic.com/media/c92460_28b77d37958240bcb1f0a3336f4640d1~mv2.png',
      'https://static.wixstatic.com/media/c92460_2c7eedfeb1c7498e82ea8ed674e02357~mv2.png',
      'https://static.wixstatic.com/media/c92460_138dec32c7f642b8b9839094f2da16bc~mv2.png',
      'https://static.wixstatic.com/media/c92460_0efaf2b578fa421fa119c05b05b85722~mv2.png',
      'https://static.wixstatic.com/media/c92460_57c8956dd03d4ff2a6246d53faf2709b~mv2.png',
      'https://static.wixstatic.com/media/c92460_45de28a042ee470a8a749fff9d4267a6~mv2.png',
      'https://static.wixstatic.com/media/c92460_d345ecd5d61c4a29974bc2315f193b79~mv2.png',
      'https://static.wixstatic.com/media/c92460_a76b4d0e8ec14a59a4a8d11d7100bbc9~mv2.png',
      'https://static.wixstatic.com/media/c92460_406986a67d794a408b26a9cc12211e5e~mv2.png'
    ]
  }
];

export const content = {
  pt: {
    nav: {
      about: "Expertise",
      services: "Soluções",
      portfolio: "Portfólio",
      investment: "Investimento",
      contact: "Consultoria",
    },
    hero: {
      eyebrow: "Strategic Elegance",
      titleItalic: "Estratégia e Estética",
      titleRest: "para Marcas Líderes",
      description: "O estúdio Monique Gavlak Design é especializado em Identidade Visual, Social Media e Direção de Arte para marcas que buscam excelência e sofisticação.",
      cta: "Agendar Consultoria",
    },
    marquee: [
      "Identidade Visual", "Social Media", "Posicionamento", "Branding de Luxo", "Premium Brands", "Elegant Design", "Estratégia Digital", "Corporate Clean", "Luxury Experience"
    ],
    about: {
      label: "A Designer",
      title: "Monique Gavlak",
      description: "Especialista em criar atmosferas visuais que comunicam valor, exclusividade e excelência. Meu objetivo é transformar a essência da sua marca em um design que não apenas atrai, mas fascina clientes premium.",
      stats: [
        { value: 5, label: "anos de experiência", symbol: "", prefix: "+" },
        { value: 100, label: "marcas transformadas", symbol: "", prefix: "+" },
        { value: 22, label: "Países", symbol: "", prefix: "+" },
        { value: 3, label: "Idiomas: PT-BR, EN e ES", symbol: "" },
      ]
    },
    specialties: {
      label: "Especialidades",
      items: [
        {
          title: "I. Curadoria Visual",
          description: "Direção Artística & Conceitual. Definição precisa do tom de voz para transmitir autoridade."
        },
        {
          title: "II. Narrativa Estratégica",
          description: "Estruturação de narrativas que comunicam missão e valores, criando conexões emocionais."
        },
        {
          title: "III. Growth & Performance",
          description: "Análise de métricas e dados para garantir um crescimento real e focado na conversão."
        }
      ]
    },
    services: {
      label: "Serviços",
      title: "Soluções Sob Medida",
      subtitle: "Aplicando Design para estruturar posicionamentos sólidos.",
      items: [
        {
          title: "Identidade Visual",
          description: "Criação de logotipos, paletas de cores, tipografia e diretrizes de marca completas que expressam sofisticação.",
          targetId: "investment-identidade-visual"
        },
        {
          title: "Social Media Design",
          description: "Templates, grids e direção de arte para mídias sociais que posicionam sua marca como líder e referência.",
          targetId: "investment-social-media"
        },
        {
          title: "Estúdio Fotográfico IA",
          description: "Produção fotográfica virtual hiper-realista, manipulação criativa e fotografia de produto com iluminação de estúdio editorial e entrega em 2K.",
          targetId: "investment-estudio-ia"
        },
        {
          title: "Ilustração",
          description: "Criação de estampas exclusivas e patterns de superfície, mascotes e personagens autorais, ícones exclusivos e ilustrações editoriais em vetor.",
          targetId: "investment-ilustracao"
        }
      ]
    },
    portfolio: {
      title: "Visual Curation | Navegue pelos projetos",
      viewGallery: "Galeria de Projetos"
    },
    testimonials: {
      label: "Chancela & Confiança",
      title: "O que dizem os clientes",
      subtitle: "A transformação real de marcas que buscaram autoridade e sofisticação no mercado de alto padrão.",
      items: [
        {
          id: "1",
          name: "Charlotte",
          quote: "A Monique transformou nossa visão em uma presença magnética e imponente. O projeto de identidade visual elevou o patamar da marca no mercado de luxo."
        },
        {
          id: "2",
          name: "Julian",
          quote: "A sensibilidade ao capturar a essência de quiet luxury e romance superou todas as expectativas. Cada detalhe transborda sofisticação e atemporalidade."
        },
        {
          id: "3",
          name: "Elena",
          quote: "A estratégia e o posicionamento visual alinharam nossa comunicação com o público premium que sempre buscamos. O retorno em autoridade foi imediato."
        },
        {
          id: "4",
          name: "Matteo",
          quote: "O trabalho da Monique deu alma ao nosso projeto. Conseguiu transmitir o aconchego de uma experiência artesanal com uma elegância gráfica impecável."
        },
        {
          id: "5",
          name: "Alexander",
          quote: "Excelente visão estratégica. Traduziu com perfeição o nosso diferencial: a solidez do conhecimento combinada a uma estética moderna e exclusiva."
        },
        {
          id: "6",
          name: "Amélie",
          quote: "Profissionalismo raro e olhar estético apurado. A direção de arte criada pela Monique reposicionou completamente a percepção de valor dos nossos serviços."
        },
        {
          id: "7",
          name: "Camila",
          quote: "A entrega superou tudo o que imaginávamos. Uma identidade visual limpa, sofisticada e com personalidade única que encanta nossos clientes todos os dias."
        }
      ]
    },
    contact: {
      label: "Let's Talk",
      title: "Vamos criar algo extraordinário?",
      description: "Você merece um design que comunica o verdadeiro valor do seu negócio.",
      button: "Fale comigo no WhatsApp",
    },
    footer: {
      rights: "Visual Strategist and Premium Brand Manager | © 2026 Monique Gavlak. All rights reserved.",
      cookies: "Política de Cookies",
      privacy: "Privacidade",
      terms: "Termos de Uso",
      navigation: "Navegação",
      contact: "Contato",
      quickLinks: "Links Rápidos",
      home: "Início",
      gallery: "Galeria de Projetos",
      services: "Soluções & Serviços",
      preferences: "Preferências de Cookies"
    }
  },
  en: {
    nav: {
      about: "Expertise",
      services: "Solutions",
      portfolio: "Portfolio",
      investment: "Investment",
      contact: "Consulting",
    },
    hero: {
      eyebrow: "Strategic Elegance",
      titleItalic: "Strategy and Aesthetics",
      titleRest: "for Leading Brands",
      description: "Monique Gavlak Design Studio specializes in Visual Identity, Social Media and Art Direction for brands seeking excellence and sophistication.",
      cta: "Book Consultation",
    },
    marquee: [
      "Visual Identity", "Social Media", "Positioning", "Luxury Branding", "Premium Brands", "Elegant Design", "Digital Strategy", "Corporate Clean", "Luxury Experience"
    ],
    about: {
      label: "The Designer",
      title: "Monique Gavlak",
      description: "Specialized in creating visual atmospheres that communicate value, exclusivity, and excellence. My goal is to transform your brand's essence into a design that not only attracts but fascinates premium clients.",
      stats: [
        { value: 5, label: "years of experience", symbol: "", prefix: "+" },
        { value: 100, label: "brands transformed", symbol: "", prefix: "+" },
        { value: 22, label: "Countries", symbol: "", prefix: "+" },
        { value: 3, label: "Languages: PT-BR, EN & ES", symbol: "" },
      ]
    },
    specialties: {
      label: "Specialties",
      items: [
        {
          title: "I. Visual Curation",
          description: "Artistic & Conceptual Direction. Precise definition of the tone of voice to convey authority."
        },
        {
          title: "II. Strategic Narrative",
          description: "Structuring narratives that communicate mission and values, creating emotional connections."
        },
        {
          title: "III. Growth & Performance",
          description: "Metrics and data analysis to ensure real growth focused on conversion."
        }
      ]
    },
    services: {
      label: "Services",
      title: "Bespoke Solutions",
      subtitle: "Applying Design to structure solid positionings.",
      items: [
        {
          title: "Visual Identity",
          description: "Creation of logos, color palettes, typography, and comprehensive brand guidelines that express sophistication.",
          targetId: "investment-identidade-visual"
        },
        {
          title: "Social Media Design",
          description: "Templates, grids, and art direction for social media that position your brand as a leader and reference.",
          targetId: "investment-social-media"
        },
        {
          title: "AI Photography Studio",
          description: "Hyper-realistic virtual photographic production, creative manipulation, and editorial studio-grade AI product photography in 2K.",
          targetId: "investment-estudio-ia"
        },
        {
          title: "Illustration",
          description: "Creation of bespoke surface patterns and prints, custom mascots and characters, exclusive icons, and vector editorial illustrations.",
          targetId: "investment-ilustracao"
        }
      ]
    },
    portfolio: {
      title: "Visual Curation | Browse Projects",
      viewGallery: "Project Gallery"
    },
    testimonials: {
      label: "Endorsements & Trust",
      title: "Client Testimonials",
      subtitle: "The tangible transformation of visionary brands seeking authority and prestige in the luxury market.",
      items: [
        {
          id: "1",
          name: "Charlotte",
          quote: "Monique transformed our vision into a magnetic and commanding presence. The visual identity project elevated our brand in the luxury market."
        },
        {
          id: "2",
          name: "Julian",
          quote: "The sensitivity in capturing the essence of quiet luxury and romance exceeded all expectations. Every detail radiates timeless sophistication."
        },
        {
          id: "3",
          name: "Elena",
          quote: "The strategy and visual positioning aligned our communication with the premium clientele we always sought. The authority return was immediate."
        },
        {
          id: "4",
          name: "Matteo",
          quote: "Monique's work gave soul to our project. She captured the warmth of an artisanal experience with impeccable graphic elegance."
        },
        {
          id: "5",
          name: "Alexander",
          quote: "Outstanding strategic vision. Perfectly translated our value: the strength of expertise combined with modern, exclusive aesthetics."
        },
        {
          id: "6",
          name: "Amélie",
          quote: "Rare professionalism and sharp aesthetic eye. The art direction created by Monique completely repositioned the perceived value of our services."
        },
        {
          id: "7",
          name: "Camila",
          quote: "The delivery surpassed everything we envisioned. A clean, sophisticated visual identity with unique personality that delights our clients daily."
        }
      ]
    },
    contact: {
      label: "Let's Talk",
      title: "Let's create something extraordinary?",
      description: "You deserve a design that communicates the real value of your business.",
      button: "Message me on WhatsApp",
    },
    footer: {
      rights: "Visual Strategist and Premium Brand Manager | © 2026 Monique Gavlak. All rights reserved.",
      cookies: "Cookie Policy",
      privacy: "Privacy",
      terms: "Terms of Use",
      navigation: "Navigation",
      contact: "Contact",
      quickLinks: "Quick Links",
      home: "Home",
      gallery: "Project Gallery",
      services: "Solutions & Services",
      preferences: "Cookie Preferences"
    }
  },
  es: {
    nav: {
      about: "Experiencia",
      services: "Soluciones",
      portfolio: "Portafolio",
      investment: "Inversión",
      contact: "Consultoría",
    },
    hero: {
      eyebrow: "Strategic Elegance",
      titleItalic: "Estrategia y Estética",
      titleRest: "para Marcas Líderes",
      description: "El estudio Monique Gavlak Design se especializa en Identidad Visual, Redes Sociales y Dirección de Arte para marcas que buscan excelencia y sofisticación.",
      cta: "Agendar Consultoría",
    },
    marquee: [
      "Identidad Visual", "Social Media", "Posicionamiento", "Branding de Lujo", "Marcas Premium", "Diseño Elegante", "Estrategia Digital", "Corporate Clean", "Experiencia de Lujo"
    ],
    about: {
      label: "La Diseñadora",
      title: "Monique Gavlak",
      description: "Especialista en crear atmósferas visuales que comunican valor, exclusividad y excelencia. Mi objetivo es transformar la esencia de su marca en un diseño que no solo atrae, sino que fascina a clientes premium.",
      stats: [
        { value: 5, label: "años de experiencia", symbol: "", prefix: "+" },
        { value: 100, label: "marcas transformadas", symbol: "", prefix: "+" },
        { value: 22, label: "Países", symbol: "", prefix: "+" },
        { value: 3, label: "Idiomas: PT-BR, EN y ES", symbol: "" },
      ]
    },
    specialties: {
      label: "Especialidades",
      items: [
        {
          title: "I. Curaduría Visual",
          description: "Dirección Artística & Conceptual. Definición precisa del tono de voz para transmitir autoridad."
        },
        {
          title: "II. Narrativa Estratégica",
          description: "Estructuración de narrativas que comunican misión y valores, creando vínculos emocionales profundos."
        },
        {
          title: "III. Growth & Performance",
          description: "Análisis de métricas y datos para asegurar un crecimiento real y enfocado en la conversión."
        }
      ]
    },
    services: {
      label: "Servicios",
      title: "Soluciones a Medida",
      subtitle: "Aplicando diseño para consolidar posicionamientos sólidos y de alto impacto.",
      items: [
        {
          title: "Identidad Visual",
          description: "Creación de logotipos, paletas de colores, tipografía y directrices completas de marca que expresan sofisticación.",
          targetId: "investment-identidade-visual"
        },
        {
          title: "Diseño para Redes Sociales",
          description: "Plantillas, cuadrículas y dirección de arte para redes sociales que posicionan a su marca como referente y líder.",
          targetId: "investment-social-media"
        },
        {
          title: "Estudio Fotográfico IA",
          description: "Producción fotográfica virtual hiperrealista, manipulación creativa y fotografía de producto con estética de estudio editorial y entrega en 2K.",
          targetId: "investment-estudio-ia"
        },
        {
          title: "Ilustración",
          description: "Creación de estampados exclusivos y patterns de superficie, mascotas y personajes de autor, iconos exclusivos e ilustraciones editoriales en vector.",
          targetId: "investment-ilustracao"
        }
      ]
    },
    portfolio: {
      title: "Visual Curation | Explorar proyectos",
      viewGallery: "Galería de Proyectos"
    },
    testimonials: {
      label: "Aval & Confianza",
      title: "Testimonios de Clientes",
      subtitle: "La transformación real de marcas visionarias que buscaron autoridad y prestigio en el mercado de lujo.",
      items: [
        {
          id: "1",
          name: "Charlotte",
          quote: "Monique transformó nuestra visión en una presencia magnética e imponente. El proyecto de identidad visual elevó el estándar de la marca en el mercado de lujo."
        },
        {
          id: "2",
          name: "Julian",
          quote: "La sensibilidad al capturar la esencia del quiet luxury y el romance superó todas las expectativas. Cada detalle transmite sofisticación y atemporalidad."
        },
        {
          id: "3",
          name: "Elena",
          quote: "La estrategia y el posicionamiento visual alinearon nuestra comunicación con el público premium que buscábamos. El retorno en autoridad fue inmediato."
        },
        {
          id: "4",
          name: "Matteo",
          quote: "El trabajo de Monique le dio alma a nuestro proyecto. Logró transmitir la calidez de una experiencia artesanal con una elegancia gráfica impecable."
        },
        {
          id: "5",
          name: "Alexander",
          quote: "Excelente visión estratégica. Tradujo a la perfección nuestro diferencial: la solidez del conocimiento combinada con una estética moderna y exclusiva."
        },
        {
          id: "6",
          name: "Amélie",
          quote: "Profesionalismo poco común y ojo estético refinado. La dirección de arte creada por Monique reposicionó completamente la percepción de valor de nuestros servicios."
        },
        {
          id: "7",
          name: "Camila",
          quote: "La entrega superó todo lo que imaginábamos. Una identidad visual limpia, sofisticada y con personalidad única que cautiva a nuestros clientes a diario."
        }
      ]
    },
    contact: {
      label: "Let's Talk",
      title: "¿Vamos a crear algo extraordinario?",
      description: "Usted merece un diseño que comunique el verdadero valor y prestigio de su negocio.",
      button: "Hablemos por WhatsApp",
    },
    footer: {
      rights: "Visual Strategist and Premium Brand Manager | © 2026 Monique Gavlak. Todos los derechos reservados.",
      cookies: "Política de Cookies",
      privacy: "Privacidad",
      terms: "Términos de Uso",
      navigation: "Navegación",
      contact: "Contacto",
      quickLinks: "Enlaces Rápidos",
      home: "Inicio",
      gallery: "Galería de Proyectos",
      services: "Soluciones & Servicios",
      preferences: "Preferencias de Cookies"
    }
  }
};
