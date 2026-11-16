import { jsPDF } from 'jspdf';

export interface CorelEmblemItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  ministry: 'DBV' | 'AVT';
  dimensions: string;
  colorsSpec: string;
  imageUrl: string;
  corelPortalUrl: string;
  directCdrUrl?: string;
  directSvgUrl?: string;
}

export const OFFICIAL_COREL_EMBLEMS: CorelEmblemItem[] = [
  // ================= DESBRAVADORES (DSA) =================
  {
    id: 'corel_dbv_d1',
    code: 'D1',
    title: 'Emblema Oficial D1 — Clube de Desbravadores',
    subtitle: 'Triângulo Oficial com inscrição DESBRAVADORES e CLUBE (Manga Direita e Bandeira)',
    ministry: 'DBV',
    dimensions: '7,0 × 7,5 cm (Manga Direita) • 30 × 30 cm (Bandeira Oficial)',
    colorsSpec: 'Vermelho (C:0 M:100 Y:100 K:0) • Amarelo Ouro (C:0 M:10 Y:100 K:0) • Azul (C:100 M:80 Y:0 K:0) • Branco',
    imageUrl: 'https://api.mda.wiki.br/media/articles/1045362926ec98b286072f4018e166f5b393257293d930ab507dcf3a74de4fa3.svg',
    corelPortalUrl: 'https://downloads.adventistas.org/pt/desbravadores/logomarcas/logos-abertos-desbravadores/',
    directSvgUrl: 'https://api.mda.wiki.br/media/articles/1045362926ec98b286072f4018e166f5b393257293d930ab507dcf3a74de4fa3.svg'
  },
  {
    id: 'corel_dbv_d2',
    code: 'D2',
    title: 'Emblema Oficial D2 — Globo Mundial Desbravadores',
    subtitle: 'Organização Mundial dos Desbravadores com Emblema D1 ao centro (Lenço e Manga Esquerda)',
    ministry: 'DBV',
    dimensions: '11,5 × 8,5 cm (Lenço Oficial) • 6,5 × 4,5 cm (Manga Esquerda)',
    colorsSpec: 'Fundo Amarelo/Caqui • Linhas de Latitude/Longitude Verde-Petróleo • Emblema D1 Central',
    imageUrl: 'https://qfpyjavbncijowjvznkg.supabase.co/storage/v1/object/public/App%20DBV%20Tudo/Emblemas/dbv_emblema_d2_0_1.png',
    corelPortalUrl: 'https://downloads.adventistas.org/pt/desbravadores/logomarcas/logos-abertos-desbravadores/'
  },
  {
    id: 'corel_dbv_d3',
    code: 'D3',
    title: 'Emblema Oficial D3 — Triângulo sem Inscrição',
    subtitle: 'Escudo e Espada sem texto (Boné, Prendedor de Lenço, Fivela de Cinto e Emblema do Campo)',
    ministry: 'DBV',
    dimensions: '5,0 × 5,0 cm (Boné) • 2,3 × 2,5 cm (Prendedor/Fivela)',
    colorsSpec: 'Vermelho Oficial • Amarelo Ouro • Azul Royal • Branco',
    imageUrl: 'https://qfpyjavbncijowjvznkg.supabase.co/storage/v1/object/public/App%20DBV%20Tudo/Emblemas/dbv_emblema_d3_0_2.png',
    corelPortalUrl: 'https://downloads.adventistas.org/pt/desbravadores/logomarcas/logos-abertos-desbravadores/'
  },
  {
    id: 'corel_dbv_d4',
    code: 'D4',
    title: 'Emblema Oficial D4 — Faixa e Uniforme de Atividades',
    subtitle: 'Globo estilizado com D3 ao centro (Ponta da Faixa de Especialidades e Camiseta)',
    ministry: 'DBV',
    dimensions: 'Ponta inferior da Faixa de Especialidades e Uniforme B do Clube/Campo',
    colorsSpec: 'Fundo Cáqui (10–15 anos) ou Branco (16+ anos) • Traços Pretos • D3 colorido',
    imageUrl: 'https://qfpyjavbncijowjvznkg.supabase.co/storage/v1/object/public/App%20DBV%20Tudo/Emblemas/dbv_emblema_d4_0_3.png',
    corelPortalUrl: 'https://downloads.adventistas.org/pt/desbravadores/logomarcas/logos-abertos-desbravadores/'
  },
  {
    id: 'corel_dbv_d5',
    code: 'D5',
    title: 'Emblema Oficial D5 — Vetor em Traço (1 Cor)',
    subtitle: 'Versão monocromática em linhas para serigrafia de 1 cor, gravação em metal/madeira e timbres',
    ministry: 'DBV',
    dimensions: 'Proporção 1:1 escalável em curvas para qualquer aplicação monocromática',
    colorsSpec: 'Preto 100% (K:100) ou Vazado Negativo sobre fundo escuro',
    imageUrl: 'https://qfpyjavbncijowjvznkg.supabase.co/storage/v1/object/public/App%20DBV%20Tudo/Emblemas/dbv_emblema_d5_0_4.png',
    corelPortalUrl: 'https://downloads.adventistas.org/pt/desbravadores/logomarcas/logos-abertos-desbravadores/'
  },
  {
    id: 'corel_dbv_l1',
    code: 'L1 (L D1)',
    title: 'Emblema Oficial L1 — Líder de Desbravadores',
    subtitle: 'Globo com Estrela de 6 Pontas Dourada e D3 ao centro (Lenço de Líder e Manga Esquerda)',
    ministry: 'DBV',
    dimensions: '10,5 × 10,5 cm (Lenço de Líder) • 6,0 × 6,0 cm (Manga Esquerda) • 2,5 cm (Prendedor)',
    colorsSpec: 'Borda Dourada • Estrela de 6 Pontas Ouro • Globo Azul Claro • Emblema D3 Central',
    imageUrl: 'https://qfpyjavbncijowjvznkg.supabase.co/storage/v1/object/public/App%20DBV%20Tudo/Emblemas/dbv_emblema_l_d1_0_5.png',
    corelPortalUrl: 'https://downloads.adventistas.org/pt/desbravadores/logomarcas/logos-abertos-desbravadores/'
  },
  {
    id: 'corel_dbv_l2',
    code: 'L2 (L D2)',
    title: 'Emblema Oficial L2 — Líder Master (LM)',
    subtitle: 'Octógono com as 6 cores das Classes Regulares envolvendo o Globo e D3',
    ministry: 'DBV',
    dimensions: '7,0 × 7,0 cm (Manga Esquerda — substitui L1 após investidura em Líder Master)',
    colorsSpec: 'Azul, Vermelho, Verde, Preto, Vinho e Amarelo (Classes) + Ouro',
    imageUrl: 'https://qfpyjavbncijowjvznkg.supabase.co/storage/v1/object/public/App%20DBV%20Tudo/Emblemas/dbv_emblema_l_d2_0_6.png',
    corelPortalUrl: 'https://downloads.adventistas.org/pt/desbravadores/logomarcas/logos-abertos-desbravadores/'
  },
  {
    id: 'corel_dbv_l3',
    code: 'L3 (L D3)',
    title: 'Emblema Oficial L3 — Líder Master Avançado (LMA)',
    subtitle: 'Insígnia superior do Clube de Líderes Desbravadores (Manga Esquerda e Distintivo)',
    ministry: 'DBV',
    dimensions: '7,0 × 7,5 cm (Manga Esquerda — substitui L2 após investidura em LMA)',
    colorsSpec: 'Dourado Metálico • Azul Royal • Vermelho • Branco',
    imageUrl: 'https://qfpyjavbncijowjvznkg.supabase.co/storage/v1/object/public/App%20DBV%20Tudo/Emblemas/dbv_emblema_l_d3_0_7.png',
    corelPortalUrl: 'https://downloads.adventistas.org/pt/desbravadores/logomarcas/logos-abertos-desbravadores/'
  },

  // ================= AVENTUREIROS (DSA) =================
  {
    id: 'corel_avt_a1',
    code: 'A1',
    title: 'Emblema Oficial A1 — Clube de Aventureiros',
    subtitle: 'Círculo Oficial com inscrição CLUBE DE AVENTUREIROS e os 4 símbolos das Classes (Manga Direita e Bandeira)',
    ministry: 'AVT',
    dimensions: '7,0 × 6,5 cm (Manga Direita) • 29 × 27 cm (Bandeira Oficial)',
    colorsSpec: 'Azul Marinho • Borda Vinho/Cereja • Fundo Branco • Estrela das 4 Classes ao centro',
    imageUrl: 'https://api.mda.wiki.br/media/articles/2a64b2225762cf302b5125d17cf36fcd53f59193ba82b75c9ee9b51ec10654fe.svg',
    corelPortalUrl: 'https://downloads.adventistas.org/pt/aventureiros/logomarcas/logos-aberto-aventureiros/',
    directCdrUrl: 'https://wp.logos-download.com/wp-content/uploads/2022/01/Clube_de_Aventureiros_Logo.cdr?dl',
    directSvgUrl: 'https://api.mda.wiki.br/media/articles/2a64b2225762cf302b5125d17cf36fcd53f59193ba82b75c9ee9b51ec10654fe.svg'
  },
  {
    id: 'corel_avt_a2',
    code: 'A2',
    title: 'Emblema Oficial A2 — Globo Mundial dos Aventureiros',
    subtitle: 'Organização Mundial dos Aventureiros com A1 ao centro (Lenço e Manga Esquerda)',
    ministry: 'AVT',
    dimensions: '10,5 × 7,5 cm (Lenço Aventureiro) • 6,5 × 4,5 cm (Manga Esquerda)',
    colorsSpec: 'Globo Oval com Borda Vinho/Cereja • Traços Dourados • Emblema A1 Central',
    imageUrl: 'https://api.mda.wiki.br/media/articles/f776a83e03b205eecdbf2a4f2641cf895c31f6ca4d70deb83f7975d77e12c855.png',
    corelPortalUrl: 'https://downloads.adventistas.org/pt/aventureiros/logomarcas/logos-aberto-aventureiros/'
  },
  {
    id: 'corel_avt_a3',
    code: 'A3',
    title: 'Emblema Oficial A3 — Símbolo sem Inscrição',
    subtitle: 'Círculo com as 4 Classes sem texto (Boné, Prendedor de Lenço, Fivela de Cinto e Emblema do Campo)',
    ministry: 'AVT',
    dimensions: '5,0 cm (Boné Oficial) • 2,5 cm (Prendedor de Lenço e Fivela)',
    colorsSpec: 'Borda Vinho/Cereja • Fundo Branco • Símbolos das 4 Classes Coloridos',
    imageUrl: 'https://api.mda.wiki.br/media/articles/bd779e5425025d23411773104d52da32046320700ff06e4884451d76b236f9a9.jpg',
    corelPortalUrl: 'https://downloads.adventistas.org/pt/aventureiros/logomarcas/logos-aberto-aventureiros/'
  },
  {
    id: 'corel_avt_a4',
    code: 'A4',
    title: 'Emblema Oficial A4 — Faixa e Uniforme de Atividades',
    subtitle: 'Globo ovalado com A3 ao centro (Ponta da Faixa de Especialidades e Camiseta)',
    ministry: 'AVT',
    dimensions: 'Ponta inferior da Faixa de Especialidades e Uniforme B de Aventureiros',
    colorsSpec: 'Borda Vinho • Fundo Branco • Emblema A3 Central',
    imageUrl: 'https://api.mda.wiki.br/media/articles/f18413769d06c59c9750143580f54b9ae1e68a37dd2a371b1d26dc067ae42e5b.jpg',
    corelPortalUrl: 'https://downloads.adventistas.org/pt/aventureiros/logomarcas/logos-aberto-aventureiros/'
  },
  {
    id: 'corel_avt_a5',
    code: 'A5',
    title: 'Emblema Oficial A5 — Vetor em Traço (1 Cor)',
    subtitle: 'Versão monocromática do Emblema A1 para serigrafia de 1 cor, gravação e timbres',
    ministry: 'AVT',
    dimensions: 'Proporção 1:1 escalável em curvas para qualquer aplicação monocromática',
    colorsSpec: 'Preto 100% (K:100) ou Vinho 100% ou Vazado Negativo',
    imageUrl: 'https://api.mda.wiki.br/media/articles/49deb915c72008e7629996ec721d90b582707ab0df0565d923ab64ecac3ecb0f.jpg',
    corelPortalUrl: 'https://downloads.adventistas.org/pt/aventureiros/logomarcas/logos-aberto-aventureiros/'
  },
  {
    id: 'corel_avt_la1',
    code: 'L A1',
    title: 'Emblema Oficial L A1 — Líder de Aventureiros',
    subtitle: 'Losango Oficial com as 4 cores das Classes e Globo Aventureiro ao centro (Lenço de Líder e Manga)',
    ministry: 'AVT',
    dimensions: '10,0 × 7,0 cm (Lenço de Líder) • 7,0 × 5,0 cm (Manga Esquerda)',
    colorsSpec: 'Azul Celeste, Laranja, Azul Marinho e Vinho + Borda Ouro',
    imageUrl: 'https://api.mda.wiki.br/media/articles/feca672bccee1fdf6c83bd76daf67bcd5d15b88c4aabbb28f4206e2ef0547764.png',
    corelPortalUrl: 'https://downloads.adventistas.org/pt/aventureiros/logomarcas/logos-aberto-aventureiros/'
  }
];

/**
 * Gera e baixa uma folha técnica vetorial .SVG compatível com CorelDRAW (Importar Ctrl+I ou Abrir direto)
 * contendo o emblema oficial, linhas-guia de corte/bordado e especificações CMYK/RUD da DSA.
 */
export async function downloadEmblemForCorelDraw(emblem: CorelEmblemItem): Promise<void> {
  // Se o emblema tiver arquivo .CDR direto (ex: A1) e o usuário quiser abrir direto, ou geramos o vetor .SVG estruturado para CorelDRAW
  try {
    let embeddedDataUrl = emblem.imageUrl;
    try {
      const resp = await fetch(emblem.imageUrl);
      if (resp.ok) {
        const contentType = resp.headers.get('content-type') || '';
        if (contentType.includes('svg') || emblem.imageUrl.endsWith('.svg')) {
          const svgText = await resp.text();
          // Faz download direto do SVG oficial em curvas da DSA/MDA Wiki
          const blob = new Blob([svgText], { type: 'image/svg+xml;charset=utf-8' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `Emblema_Oficial_${emblem.code.replace(/\s+/g, '_')}_CorelDRAW_DSA.svg`;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(url);
          return;
        } else {
          const blob = await resp.blob();
          embeddedDataUrl = await new Promise<string>((resolve) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result as string);
            reader.readAsDataURL(blob);
          });
        }
      }
    } catch {
      // Usa a URL pública caso CORS bloqueie leitura binária
    }

    const escapeXml = (s: string) =>
      s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

    const svgSheet = `<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!-- Arquivo Vetorial Estruturado para CorelDRAW (X7 / 2019 / 2021 / 2023 / 2024) - Padrão Oficial RUD / DSA -->
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1000 1000" width="100mm" height="100mm">
  <title>${escapeXml(emblem.title)} - Gabarito CorelDRAW DSA</title>
  <desc>Especificacoes Oficiais RUD DSA: ${escapeXml(emblem.dimensions)} | Cores: ${escapeXml(emblem.colorsSpec)}</desc>
  <g id="Camada_Guias_CorelDRAW">
    <rect x="20" y="20" width="960" height="960" rx="24" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2" stroke-dasharray="10,6"/>
    <text x="500" y="65" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="bold" font-size="22" fill="#0F172A">
      ${escapeXml(emblem.title.toUpperCase())}
    </text>
    <text x="500" y="95" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="15" fill="#475569">
      Medidas Oficiais RUD/DSA: ${escapeXml(emblem.dimensions)}
    </text>
  </g>
  <g id="Camada_Emblema_Oficial">
    <image x="150" y="130" width="700" height="700" preserveAspectRatio="xMidYMid meet" href="${embeddedDataUrl}" xlink:href="${embeddedDataUrl}" />
  </g>
  <g id="Camada_Especificacoes_CMYK">
    <rect x="60" y="860" width="880" height="90" rx="12" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>
    <text x="500" y="895" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="bold" font-size="14" fill="#1E293B">
      PADRÃO DE CORES OFICIAL (RUD / DSA): ${escapeXml(emblem.colorsSpec)}
    </text>
    <text x="500" y="925" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="13" fill="#64748B">
      Importe no CorelDRAW (Ctrl + I) ou abra diretamente para vetorização, bordado, serigrafia ou impressão gráfica.
    </text>
  </g>
</svg>`;

    const blob = new Blob([svgSheet], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Emblema_Oficial_${emblem.code.replace(/\s+/g, '_')}_CorelDRAW_DSA.svg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  } catch (err) {
    console.error('Erro ao baixar emblema para CorelDRAW:', err);
  }
}

export interface CustomCertificateConfig {
  ministry: 'DBV' | 'AVT';
  clubName: string;
  associationName: string;
  certificateTitle: string;
  achievementName: string;
  recipientName: string;
  locationAndDate: string;
  directorName: string;
  regionalName: string;
  pastorName: string;
  includeRegionalSignature?: boolean;
  includePastorSignature?: boolean;
  specialtyLogoUrl?: string | null;
  clubLogoUrl?: string | null;
  categoryType?: 'CLASSES' | 'SPECIALTIES' | 'MASTERY' | 'BIBLE' | 'CUSTOM';
}

export interface AchievementThemeColor {
  main: string;
  light: string;
  border: string;
  label: string;
}

export function getAchievementThemeColor(
  achievementName: string | undefined | null,
  ministry: 'DBV' | 'AVT' = 'DBV',
  logoUrl?: string | null
): AchievementThemeColor {
  const norm = (achievementName || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();

  const logoLower = (logoUrl || '').toLowerCase();

  // 1. Detecção prioritária por URL da insígnia oficial (altíssima precisão da DSA)
  // HD = Habilidades Domésticas (Amarelo)
  if (
    logoLower.includes('habilidades%20domesticas') ||
    logoLower.includes('habilidades domesticas') ||
    logoLower.includes('@hd') ||
    logoLower.includes('/hd') ||
    logoLower.includes('_hd')
  ) {
    return { main: '#ca8a04', light: '#fefce8', border: '#fde047', label: 'Habilidades Domésticas (Amarelo)' };
  }

  // HM = Artes e Habilidades Manuais (Azul Celeste)
  if (
    logoLower.includes('artes%20e%20habilidades') ||
    logoLower.includes('artes e habilidades') ||
    logoLower.includes('artes%20manuais') ||
    logoLower.includes('@hm') ||
    logoLower.includes('/hm')
  ) {
    return { main: '#0284c7', light: '#f0f9ff', border: '#7dd3fc', label: 'Habilidades Manuais (Azul Celeste)' };
  }

  // CS = Ciência e Saúde (Roxo)
  if (
    logoLower.includes('ciencia%20e%20saude') ||
    logoLower.includes('ciencia e saude') ||
    logoLower.includes('@cs') ||
    logoLower.includes('/cs')
  ) {
    return { main: '#7e22ce', light: '#faf5ff', border: '#d8b4fe', label: 'Ciência e Saúde (Roxo)' };
  }

  // EN = Estudo da Natureza (Verde)
  if (
    logoLower.includes('estudo%20da%20natureza') ||
    logoLower.includes('estudos da natureza') ||
    logoLower.includes('@en') ||
    logoLower.includes('/en')
  ) {
    return { main: '#16a34a', light: '#f0fdf4', border: '#86efac', label: 'Estudo da Natureza (Verde)' };
  }

  // AM / AE = Atividades Missionárias / Espirituais (Azul Real)
  if (
    logoLower.includes('atividades%20missionarias') ||
    logoLower.includes('atividades espirituais') ||
    logoLower.includes('@am') ||
    logoLower.includes('/am') ||
    logoLower.includes('@ae') ||
    logoLower.includes('/ae')
  ) {
    return { main: '#1d4ed8', light: '#eff6ff', border: '#93c5fd', label: 'Atividades Missionárias (Azul Real)' };
  }

  // AA / AG = Atividades Agrícolas (Marrom)
  if (
    logoLower.includes('atividades%20agricolas') ||
    logoLower.includes('atividades agricolas') ||
    logoLower.includes('@aa') ||
    logoLower.includes('@ag') ||
    logoLower.includes('/aa') ||
    logoLower.includes('/ag')
  ) {
    return { main: '#854d0e', light: '#fefce8', border: '#fde047', label: 'Atividades Agrícolas (Marrom)' };
  }

  // AR = Atividades Recreativas (Verde Campestre)
  if (
    logoLower.includes('atividades%20recreativas') ||
    logoLower.includes('@ar') ||
    logoLower.includes('/ar')
  ) {
    return { main: '#15803d', light: '#f0fdf4', border: '#86efac', label: 'Atividades Recreativas (Verde Campestre)' };
  }

  // AP = Atividades Profissionais (Vermelho)
  if (
    logoLower.includes('atividades%20profissionais') ||
    logoLower.includes('@ap') ||
    logoLower.includes('/ap')
  ) {
    return { main: '#dc2626', light: '#fef2f2', border: '#fca5a5', label: 'Habilidades Profissionais (Vermelho)' };
  }

  // AD = ADRA / Comunitárias (Azul)
  if (logoLower.includes('/adra/') || logoLower.includes('@ad') || logoLower.includes('/ad')) {
    return { main: '#0284c7', light: '#f0f9ff', border: '#7dd3fc', label: 'ADRA (Azul)' };
  }

  // ME = Mestrado (Ouro)
  if (logoLower.includes('mestrado') || logoLower.includes('@me') || logoLower.includes('/me')) {
    return { main: '#d97706', light: '#fef3c7', border: '#fcd34d', label: 'Mestrado (Ouro)' };
  }

  // 2. Classes de Desbravadores
  if (norm.includes('amigo')) return { main: '#1d4ed8', light: '#eff6ff', border: '#93c5fd', label: 'Amigo (Azul)' };
  if (norm.includes('companheiro')) return { main: '#dc2626', light: '#fef2f2', border: '#fca5a5', label: 'Companheiro (Vermelho)' };
  if (norm.includes('pesquisador')) return { main: '#15803d', light: '#f0fdf4', border: '#86efac', label: 'Pesquisador (Verde)' };
  if (norm.includes('pioneiro')) return { main: '#475569', light: '#f8fafc', border: '#cbd5e1', label: 'Pioneiro (Cinza)' };
  if (norm.includes('excursionista')) return { main: '#7c3aed', light: '#faf5ff', border: '#d8b4fe', label: 'Excursionista (Roxo)' };
  if (norm.includes('guia')) return { main: '#b45309', light: '#fffbeb', border: '#fde68a', label: 'Guia (Dourado)' };
  if (norm.includes('lider')) return { main: '#1e3a8a', light: '#eff6ff', border: '#93c5fd', label: 'Líder (Azul e Vinho)' };

  // 3. Classes de Aventureiros
  if (norm.includes('abelhinha')) return { main: '#0284c7', light: '#f0f9ff', border: '#7dd3fc', label: 'Abelhinhas (Azul Celeste)' };
  if (norm.includes('luminar')) return { main: '#ea580c', light: '#fff7ed', border: '#fdba74', label: 'Luminares (Laranja)' };
  if (norm.includes('edificador')) return { main: '#1e3a8a', light: '#eff6ff', border: '#93c5fd', label: 'Edificadores (Azul Marinho)' };
  if (norm.includes('maos') || norm.includes('ajudadora')) return { main: '#881337', light: '#fff1f2', border: '#fecdd3', label: 'Mãos Ajudadoras (Borgonha)' };

  // 4. Mestrado
  if (norm.includes('mestrado')) return { main: '#d97706', light: '#fef3c7', border: '#fcd34d', label: 'Mestrado (Ouro)' };

  // 5. Áreas Oficiais de Especialidades DSA (por palavras-chave textuais)
  // 5a. Habilidades Domésticas (Amarelo / Dourado)
  if (
    norm.includes('panifica') ||
    norm.includes('culinaria') ||
    norm.includes('cozinha') ||
    norm.includes('costura') ||
    norm.includes('congelamento') ||
    norm.includes('lavanderia') ||
    norm.includes('alimento') ||
    norm.includes('dieta') ||
    norm.includes('domestica') ||
    norm.includes('lar') ||
    norm.includes('casa') ||
    norm.includes('nutricao') ||
    norm.includes('despensa') ||
    norm.includes('vestuario') ||
    norm.includes('orcamento familiar') ||
    norm.includes('conservacao de alimentos') ||
    norm.includes('panificacao')
  ) {
    return { main: '#ca8a04', light: '#fefce8', border: '#fde047', label: 'Habilidades Domésticas (Amarelo)' };
  }

  // 5b. Artes e Habilidades Manuais (Azul Celeste)
  if (
    norm.includes('arte') ||
    norm.includes('manual') ||
    norm.includes('amigurumi') ||
    norm.includes('croche') ||
    norm.includes('trico') ||
    norm.includes('pintura') ||
    norm.includes('desenho') ||
    norm.includes('escultura') ||
    norm.includes('origami') ||
    norm.includes('argila') ||
    norm.includes('ceramica') ||
    norm.includes('letrista') ||
    norm.includes('macrame') ||
    norm.includes('biscuit')
  ) {
    return { main: '#0284c7', light: '#f0f9ff', border: '#7dd3fc', label: 'Habilidades Manuais (Azul Celeste)' };
  }

  // 5c. Ciência e Saúde (Roxo)
  if (
    norm.includes('saude') ||
    norm.includes('medicin') ||
    norm.includes('quimic') ||
    norm.includes('fisic') ||
    norm.includes('socorro') ||
    norm.includes('enferm') ||
    norm.includes('optica') ||
    norm.includes('sangue') ||
    norm.includes('rcp') ||
    norm.includes('resgate') ||
    norm.includes('anatomia') ||
    norm.includes('fisiolog')
  ) {
    return { main: '#7e22ce', light: '#faf5ff', border: '#d8b4fe', label: 'Ciência e Saúde (Roxo)' };
  }

  // 5d. Atividades Missionárias e Espirituais (Azul Real)
  if (
    norm.includes('mission') ||
    norm.includes('evangel') ||
    norm.includes('pregac') ||
    norm.includes('testemun') ||
    norm.includes('igreja') ||
    norm.includes('bibl') ||
    norm.includes('crista') ||
    norm.includes('fe') ||
    norm.includes('oracao') ||
    norm.includes('apocalipse') ||
    norm.includes('daniel') ||
    norm.includes('santuario')
  ) {
    return { main: '#1d4ed8', light: '#eff6ff', border: '#93c5fd', label: 'Atividades Missionárias (Azul Real)' };
  }

  // 5e. Atividades Agrícolas (Marrom)
  if (
    norm.includes('agricol') ||
    norm.includes('agricult') ||
    norm.includes('jardin') ||
    norm.includes('pecuaria') ||
    norm.includes('planta') ||
    norm.includes('cultiv') ||
    norm.includes('pomar') ||
    norm.includes('horta') ||
    norm.includes('apicult') ||
    norm.includes('avicult') ||
    norm.includes('silvicult')
  ) {
    return { main: '#854d0e', light: '#fefce8', border: '#fde047', label: 'Atividades Agrícolas (Marrom)' };
  }

  // 5f. Habilidades Profissionais / Tecnologia (Vermelho)
  if (
    norm.includes('computa') ||
    norm.includes('profiss') ||
    norm.includes('eletric') ||
    norm.includes('mecanic') ||
    norm.includes('administra') ||
    norm.includes('fotograf') ||
    norm.includes('marcenar') ||
    norm.includes('carpint') ||
    norm.includes('solda') ||
    norm.includes('redes') ||
    norm.includes('software') ||
    norm.includes('internet') ||
    norm.includes('programac') ||
    norm.includes('eletronica')
  ) {
    return { main: '#dc2626', light: '#fef2f2', border: '#fca5a5', label: 'Habilidades Profissionais (Vermelho)' };
  }

  // 5g. Atividades Recreativas / Habilidades Campestres (Verde Campestre)
  if (
    norm.includes('amarras') ||
    norm.includes('acampa') ||
    norm.includes('fogo') ||
    norm.includes('orienta') ||
    norm.includes('caminhad') ||
    norm.includes('excurs') ||
    norm.includes('recrea') ||
    norm.includes('canoag') ||
    norm.includes('natacao') ||
    norm.includes('tiro com arco') ||
    norm.includes('ciclism') ||
    norm.includes('mergulho') ||
    norm.includes('caiaque') ||
    norm.includes('escalada') ||
    /\b(nos|no)\b/i.test(norm)
  ) {
    return { main: '#15803d', light: '#f0fdf4', border: '#86efac', label: 'Habilidades Campestres (Verde)' };
  }

  // 5h. Estudo da Natureza (Verde)
  if (
    norm.includes('natureza') ||
    norm.includes('arvore') ||
    norm.includes('flor') ||
    norm.includes('ave') ||
    norm.includes('inseto') ||
    norm.includes('mamifer') ||
    norm.includes('rept') ||
    norm.includes('anfib') ||
    norm.includes('felin') ||
    norm.includes('animal') ||
    norm.includes('astronom') ||
    norm.includes('clima') ||
    norm.includes('geolog') ||
    norm.includes('fungo') ||
    norm.includes('cacto') ||
    norm.includes('concha') ||
    norm.includes('ecolog') ||
    norm.includes('meteorolog') ||
    norm.includes('rochas') ||
    norm.includes('minerais') ||
    norm.includes('aranhas') ||
    norm.includes('peixes') ||
    /\b(cao|caes|cachorro)\b/i.test(norm)
  ) {
    return { main: '#16a34a', light: '#f0fdf4', border: '#86efac', label: 'Estudo da Natureza (Verde)' };
  }

  // Fallback padrão
  return ministry === 'AVT'
    ? { main: '#881337', light: '#fff1f2', border: '#fecdd3', label: 'Aventureiros' }
    : { main: '#b91c1c', light: '#fef2f2', border: '#fca5a5', label: 'Desbravadores' };
}

async function loadCanvasImg(url: string | undefined | null): Promise<HTMLImageElement | null> {
  if (!url || typeof url !== 'string') return null;
  return new Promise<HTMLImageElement | null>((resolve) => {
    const image = new Image();
    image.crossOrigin = 'anonymous';
    image.onload = () => resolve(image);
    image.onerror = () => {
      // Fallback sem crossOrigin para evitar restrições em imagens locais / base64
      const fallbackImg = new Image();
      fallbackImg.onload = () => resolve(fallbackImg);
      fallbackImg.onerror = () => resolve(null);
      fallbackImg.src = url;
    };
    image.src = url;
  });
}

/**
 * Desenha o Certificado Personalizado em um Canvas A4 Paisagem de Alta Resolução (2480 x 1754 px)
 * com suporte a Brasão do Clube, Imagem da Especialidade, Seleção de Assinaturas e Padrão Visual Oficial.
 */
export async function renderCertificateToCanvas(config: CustomCertificateConfig): Promise<HTMLCanvasElement> {
  const canvas = document.createElement('canvas');
  canvas.width = 2480;
  canvas.height = 1754;
  const ctx = canvas.getContext('2d')!;

  const isDbv = config.ministry === 'DBV';
  const primaryColor = isDbv ? '#b91c1c' : '#800000'; // Vermelho DBV ou Vinho AVT
  const secondaryColor = isDbv ? '#1e3a8a' : '#1e293b'; // Azul Marinho
  const goldColor = '#d97706';
  const goldLight = '#fef3c7';

  // 1. Fundo Pergaminho Clássico / Branco Marfim
  const bgGrad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  bgGrad.addColorStop(0, '#fffdf9');
  bgGrad.addColorStop(0.5, '#ffffff');
  bgGrad.addColorStop(1, '#fef9ee');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // 2. Moldura Externa Oficial (Borda Dupla + Cantoneiras)
  ctx.strokeStyle = primaryColor;
  ctx.lineWidth = 22;
  ctx.strokeRect(56, 56, canvas.width - 112, canvas.height - 112);

  ctx.strokeStyle = goldColor;
  ctx.lineWidth = 6;
  ctx.strokeRect(86, 86, canvas.width - 172, canvas.height - 172);

  ctx.strokeStyle = secondaryColor;
  ctx.lineWidth = 2.5;
  ctx.strokeRect(102, 102, canvas.width - 204, canvas.height - 204);

  // Cantoneiras decorativas nos 4 cantos
  const corners = [
    [56, 56, 1, 1],
    [canvas.width - 56, 56, -1, 1],
    [56, canvas.height - 56, 1, -1],
    [canvas.width - 56, canvas.height - 56, -1, -1]
  ];
  corners.forEach(([cx, cy, dx, dy]) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(dx, dy);
    ctx.fillStyle = goldColor;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(110, 0);
    ctx.lineTo(0, 110);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  });

  // 3. Faixa Diagonal Temática no FUNDO do Certificado na Cor da Classe / Especialidade (conforme modelo de referência)
  const theme = getAchievementThemeColor(config.achievementName, config.ministry, config.specialtyLogoUrl);
  ctx.save();
  // Limitar o desenho dentro da moldura nobre do certificado
  ctx.beginPath();
  ctx.rect(86, 86, canvas.width - 172, canvas.height - 172);
  ctx.clip();

  // Coordenadas da faixa diagonal (inspirada na faixa de investidura oficial DSA)
  const p1x = canvas.width * 0.46; // Topo esquerdo
  const p2x = canvas.width * 0.63; // Topo direito
  const p3x = canvas.width * 0.32; // Base direita
  const p4x = canvas.width * 0.15; // Base esquerda

  const diagGrad = ctx.createLinearGradient(p4x, canvas.height, p2x, 0);
  diagGrad.addColorStop(0, `${theme.main}28`); // ~16% de opacidade na base
  diagGrad.addColorStop(0.5, `${theme.main}44`); // ~27% ao centro
  diagGrad.addColorStop(1, `${theme.main}6E`); // ~43% no topo
  ctx.fillStyle = diagGrad;

  ctx.beginPath();
  ctx.moveTo(p1x, 0);
  ctx.lineTo(p2x, 0);
  ctx.lineTo(p3x, canvas.height);
  ctx.lineTo(p4x, canvas.height);
  ctx.closePath();
  ctx.fill();

  // Linhas de contorno elegantes nas bordas da faixa diagonal
  ctx.strokeStyle = `${theme.main}80`;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.moveTo(p1x, 0);
  ctx.lineTo(p4x, canvas.height);
  ctx.moveTo(p2x, 0);
  ctx.lineTo(p3x, canvas.height);
  ctx.stroke();

  ctx.restore();

  // Marca d'água sutil ao centro
  ctx.save();
  ctx.globalAlpha = 0.04;
  ctx.fillStyle = primaryColor;
  ctx.beginPath();
  ctx.arc(canvas.width / 2, canvas.height / 2 + 40, 420, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 4. Carregar Imagens do Topo (Logo dos Desbravadores, Especialidade e/ou Brasão do Clube)
  const defaultOrgEmblemUrl = isDbv
    ? 'https://qfpyjavbncijowjvznkg.supabase.co/storage/v1/object/public/App%20DBV%20Tudo/Desbravadores.png'
    : 'https://qfpyjavbncijowjvznkg.supabase.co/storage/v1/object/public/App%20DBV%20Tudo/Aventureiros/Av_Emblema_A1.png';

  const hasClubLogo = Boolean(config.clubLogoUrl && config.clubLogoUrl.trim().length > 0);
  const hasSpecialtyLogo = Boolean(config.specialtyLogoUrl && config.specialtyLogoUrl.trim().length > 0);

  const orgImg = await loadCanvasImg(defaultOrgEmblemUrl);
  const clubImg = hasClubLogo ? await loadCanvasImg(config.clubLogoUrl) : null;
  const specialtyImg = hasSpecialtyLogo ? await loadCanvasImg(config.specialtyLogoUrl) : null;

  const targetH = 210;

  if (hasClubLogo && clubImg) {
    // LAYOUT COM BRASÃO DO CLUBE ENVIADO:
    // Logo dos Desbravadores (ou Aventureiros) à ESQUERDA e Brasão do Clube à DIREITA no topo
    if (orgImg) {
      const orgW = (orgImg.width / orgImg.height) * targetH || targetH;
      ctx.drawImage(orgImg, 320 - orgW / 2, 135, orgW, targetH);
    } else {
      ctx.save();
      ctx.fillStyle = primaryColor;
      ctx.beginPath();
      ctx.arc(320, 240, 85, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 38px Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(isDbv ? 'DBV' : 'AVT', 320, 252);
      ctx.restore();
    }

    // Brasão do Clube à DIREITA no topo
    const clubW = (clubImg.width / clubImg.height) * targetH || targetH;
    ctx.drawImage(clubImg, canvas.width - 320 - clubW / 2, 135, clubW, targetH);

    // Se também houver especialidade, desenha a insígnia da especialidade ao centro no topo
    if (specialtyImg) {
      const specW = (specialtyImg.width / specialtyImg.height) * targetH || targetH;
      ctx.drawImage(specialtyImg, canvas.width / 2 - specW / 2, 135, specW, targetH);
    }
  } else {
    // LAYOUT SEM BRASÃO DO CLUBE:
    // Se for certificado de especialidade, coloca a imagem da especialidade no lugar do emblema do clube (ao centro)
    const centerImg = specialtyImg || orgImg;
    if (centerImg) {
      const targetW = (centerImg.width / centerImg.height) * targetH || targetH;
      ctx.drawImage(centerImg, canvas.width / 2 - targetW / 2, 135, targetW, targetH);
    } else {
      // Escudo vetorial de fallback caso imagem externa não carregue
      ctx.save();
      ctx.fillStyle = primaryColor;
      ctx.beginPath();
      ctx.moveTo(canvas.width / 2, 140);
      ctx.lineTo(canvas.width / 2 + 95, 190);
      ctx.lineTo(canvas.width / 2, 330);
      ctx.lineTo(canvas.width / 2 - 95, 190);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = goldColor;
      ctx.lineWidth = 6;
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 44px Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(isDbv ? 'DBV' : 'AVT', canvas.width / 2, 245);
      ctx.restore();
    }
  }

  // 5. Cabeçalho Institucional (IASD / DSA + Associação/Missão + Nome do Clube)
  ctx.textAlign = 'center';
  ctx.fillStyle = '#475569';
  ctx.font = 'bold 28px Arial, Helvetica, sans-serif';
  ctx.fillText(
    'IGREJA ADVENTISTA DO SÉTIMO DIA • DIVISÃO SUL-AMERICANA',
    canvas.width / 2,
    395
  );

  // Associação / Missão personalizada
  const assocText = (
    config.associationName.trim() ||
    'ASSOCIAÇÃO / MISSÃO DA IGREJA ADVENTISTA DO SÉTIMO DIA'
  ).toUpperCase();
  ctx.fillStyle = secondaryColor;
  ctx.font = 'bold 36px Arial, Helvetica, sans-serif';
  ctx.fillText(assocText, canvas.width / 2, 448);

  // Faixa de destaque com o Nome do Clube personalizado
  const clubText = (
    config.clubName.trim() ||
    (isDbv ? 'CLUBE DE DESBRAVADORES' : 'CLUBE DE AVENTUREIROS')
  ).toUpperCase();
  ctx.font = 'bold 46px Arial, Helvetica, sans-serif';
  const clubMetrics = ctx.measureText(clubText);
  const pillW = Math.min(canvas.width - 360, Math.max(820, clubMetrics.width + 140));
  const pillX = canvas.width / 2 - pillW / 2;
  const pillY = 476;
  const pillH = 78;

  ctx.fillStyle = goldLight;
  ctx.strokeStyle = goldColor;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(pillX, pillY, pillW, pillH, 39);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = primaryColor;
  ctx.fillText(clubText, canvas.width / 2, pillY + 54);

  // 6. Título Principal do Certificado (Sem o termo "OFICIAL" e sem redundâncias)
  let certTitle = (config.certificateTitle.trim() || 'CERTIFICADO DE INVESTIDURA').toUpperCase();
  certTitle = certTitle
    .replace(/CERTIFICADO\s+OFICIAL\s+DE/gi, 'CERTIFICADO DE')
    .replace(/\s*\((DESBRAVADORES|AVENTUREIROS)\s*(DSA)?\)\s*/gi, '')
    .replace(/\s*—\s*(CLUBE\s+DE\s+)?(DESBRAVADORES|AVENTUREIROS)\s*(\(DSA\))?/gi, '')
    .replace(/\s*\(DSA\)\s*/gi, '')
    .trim();

  // Categorização rigorosa do tipo de certificado
  const titleUpper = certTitle.toUpperCase();
  const rawAchUpper = (config.achievementName || '').toUpperCase();

  const isMastery =
    config.categoryType === 'MASTERY' ||
    titleUpper.includes('MESTRADO') ||
    rawAchUpper.includes('MESTRADO');

  const isBible =
    config.categoryType === 'BIBLE' ||
    titleUpper.includes('BÍBLICO') ||
    titleUpper.includes('BIBLICO') ||
    rawAchUpper.includes('BÍBLICO') ||
    rawAchUpper.includes('BIBLICO');

  const isClass =
    config.categoryType === 'CLASSES' ||
    (!isMastery && !isBible && (
      titleUpper.includes('INVESTIDURA') ||
      rawAchUpper.includes('CLASSE') ||
      rawAchUpper.includes('AMIGO') ||
      rawAchUpper.includes('COMPANHEIRO') ||
      rawAchUpper.includes('PESQUISADOR') ||
      rawAchUpper.includes('PIONEIRO') ||
      rawAchUpper.includes('EXCURSIONISTA') ||
      rawAchUpper.includes('GUIA') ||
      rawAchUpper.includes('ABELHINHA') ||
      rawAchUpper.includes('LUMINAR') ||
      rawAchUpper.includes('EDIFICADOR') ||
      rawAchUpper.includes('MÃOS AJUDADORAS') ||
      rawAchUpper.includes('MAOS AJUDADORAS')
    ));

  const isSpecialty =
    !isClass && !isMastery && !isBible &&
    (config.categoryType === 'SPECIALTIES' || titleUpper.includes('ESPECIALIDADE') || rawAchUpper.includes('ESPECIALIDADE'));

  if (isSpecialty) {
    certTitle = certTitle
      .replace(/DE\s+DESBRAVADORES/gi, '')
      .replace(/DOS\s+DESBRAVADORES/gi, '')
      .replace(/DE\s+AVENTUREIROS/gi, '')
      .replace(/DOS\s+AVENTUREIROS/gi, '')
      .trim();
  }

  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 68px Georgia, "Times New Roman", serif';
  ctx.fillText(certTitle, canvas.width / 2, 650);

  // Linha divisória dourada
  ctx.strokeStyle = goldColor;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(canvas.width / 2 - 420, 682);
  ctx.lineTo(canvas.width / 2 + 420, 682);
  ctx.stroke();

  // 7. Corpo do Certificado e Nome do Membro
  ctx.fillStyle = '#334155';
  ctx.font = 'italic 36px Georgia, "Times New Roman", serif';
  ctx.fillText(
    'Certificamos para os devidos fins de registro e mérito que',
    canvas.width / 2,
    760
  );

  const recipient = config.recipientName.trim();
  if (recipient) {
    ctx.fillStyle = primaryColor;
    ctx.font = 'bold 64px Georgia, "Times New Roman", serif';
    ctx.fillText(recipient.toUpperCase(), canvas.width / 2, 855);
  } else {
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 42px Arial, sans-serif';
    ctx.fillText('__________________________________________________________________', canvas.width / 2, 855);
  }

  // Linha sob o nome
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(canvas.width / 2 - 680, 875);
  ctx.lineTo(canvas.width / 2 + 680, 875);
  ctx.stroke();

  // Frase de concessão personalizada e sem redundâncias
  let grantPhrase = `cumpriu todos os requisitos oficiais exigidos pelo Ministério de ${
    isDbv ? 'Desbravadores' : 'Aventureiros'
  } da DSA para:`;

  if (isSpecialty) {
    grantPhrase = 'cumpriu com êxito todos os requisitos oficiais exigidos para a Especialidade de:';
  } else if (isMastery) {
    grantPhrase = `cumpriu todos os requisitos oficiais exigidos pelo Ministério de ${
      isDbv ? 'Desbravadores' : 'Aventureiros'
    } da DSA para o:`;
  } else if (isBible) {
    grantPhrase = `cumpriu fielmente todos os requisitos oficiais estabelecidos pelo Ministério de ${
      isDbv ? 'Desbravadores' : 'Aventureiros'
    } da DSA para o:`;
  }

  ctx.fillStyle = '#334155';
  ctx.font = '34px Arial, Helvetica, sans-serif';
  ctx.fillText(grantPhrase, canvas.width / 2, 950);

  // Conquista / Classe / Especialidade em destaque (sem redundâncias)
  let rawAchievement = (config.achievementName || '').trim();
  if (!rawAchievement) {
    rawAchievement = isSpecialty
      ? 'NOME DA ESPECIALIDADE'
      : isMastery
      ? 'MESTRADO EM ARTES E HABILIDADES MANUAIS'
      : isClass
      ? (isDbv ? 'CLASSE DE AMIGO' : 'CLASSE DE ABELHINHAS LABORIOSAS')
      : 'CONQUISTA / MÉRITO';
  }

  let achievement = rawAchievement.toUpperCase();

  // Limpeza de sufixos de organização
  achievement = achievement
    .replace(/\s*\((DESBRAVADORES|AVENTUREIROS)\s*(DSA)?\)\s*/gi, '')
    .replace(/\s*—\s*(CLUBE\s+DE\s+)?(DESBRAVADORES|AVENTUREIROS)\s*(\(DSA\))?/gi, '')
    .replace(/\s*\(DSA\)\s*/gi, '')
    .trim();

  if (isMastery) {
    // Como é um mestrado, não precisa da palavra Especialidade de forma alguma
    achievement = achievement
      .replace(/^ESPECIALIDADES?\s+(DE\s+|DO\s+|DOS?\s+|DAS?\s+)?/gi, '')
      .replace(/\bESPECIALIDADES?\s+DE\s+/gi, '')
      .replace(/\bESPECIALIDADES?\b/gi, '')
      .trim();
    if (!achievement.startsWith('MESTRADO')) {
      achievement = `MESTRADO EM ${achievement.replace(/^EM\s+/i, '')}`;
    }
  } else if (isSpecialty) {
    // Especialidade: não repetir a palavra "Especialidade" pois já está na frase de concessão
    achievement = achievement
      .replace(/^ESPECIALIDADES?\s+(DE\s+|DO\s+|DOS?\s+|DAS?\s+)?/gi, '')
      .replace(/DE\s+DESBRAVADORES/gi, '')
      .replace(/DOS\s+DESBRAVADORES/gi, '')
      .replace(/DE\s+AVENTUREIROS/gi, '')
      .replace(/DOS\s+AVENTUREIROS/gi, '')
      .trim();
  } else if (isClass) {
    // Classes: manter ou prefixar "CLASSE DE ..."
    if (!achievement.startsWith('CLASSE') && !achievement.startsWith('CLASSES')) {
      achievement = `CLASSE DE ${achievement}`;
    }
  }

  // Conquista em destaque nobre em azul marinho clássico oficial da DSA
  ctx.fillStyle = '#1e3a8a';
  ctx.font = 'bold 56px Arial, Helvetica, sans-serif';
  ctx.fillText(achievement, canvas.width / 2, 1040);

  ctx.fillStyle = '#475569';
  ctx.font = 'italic 30px Georgia, "Times New Roman", serif';
  ctx.fillText(
    isDbv
      ? '"O amor de Cristo me motiva" — Preparando juvenis e jovens para o reino de Deus e o serviço ao próximo.'
      : '"Por amor a Jesus farei sempre o meu melhor" — Crescendo em sabedoria, estatura e graça diante de Deus.',
    canvas.width / 2,
    1115
  );

  // 8. Local e Data
  const locDate =
    config.locationAndDate.trim() ||
    `Emitido em ${new Date().toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    })}`;
  ctx.fillStyle = '#1e293b';
  ctx.font = 'bold 32px Arial, Helvetica, sans-serif';
  ctx.fillText(locDate, canvas.width / 2, 1215);

  // 9. Linhas de Assinatura Selecionáveis (Diretor sempre presente, Regional e Pastor opcionais)
  const includeRegional = config.includeRegionalSignature !== false;
  const includePastor = config.includePastorSignature !== false;

  const activeSignatures: Array<{ name: string; role: string }> = [
    {
      name: config.directorName.trim() || 'Diretor(a) do Clube',
      role: config.clubName.trim() ? `Diretor(a) — ${config.clubName.trim()}` : 'Diretor(a) do Clube'
    }
  ];

  if (includeRegional) {
    activeSignatures.push({
      name: config.regionalName.trim() || 'Coordenador(a) / Regional',
      role: config.associationName.trim()
        ? `Regional — ${config.associationName.trim()}`
        : 'Regional / Coordenador(a) de Área'
    });
  }

  if (includePastor) {
    activeSignatures.push({
      name: config.pastorName.trim() || 'Pastor / Departamental MDA',
      role: 'Ministério de Desbravadores e Aventureiros'
    });
  }

  const sigY = 1450;
  const sigCount = activeSignatures.length;

  activeSignatures.forEach((sig, index) => {
    let posX = canvas.width / 2;
    let lineWidth = 280;

    if (sigCount === 3) {
      if (index === 0) posX = 540;
      else if (index === 1) posX = canvas.width / 2;
      else posX = canvas.width - 540;
    } else if (sigCount === 2) {
      lineWidth = 320;
      if (index === 0) posX = canvas.width / 2 - 440;
      else posX = canvas.width / 2 + 440;
    } else {
      // Apenas 1 assinatura (Diretor centralizado)
      lineWidth = 360;
      posX = canvas.width / 2;
    }

    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(posX - lineWidth, sigY);
    ctx.lineTo(posX + lineWidth, sigY);
    ctx.stroke();

    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 28px Arial, Helvetica, sans-serif';
    ctx.fillText(sig.name, posX, sigY + 42);

    ctx.fillStyle = '#64748b';
    ctx.font = '22px Arial, Helvetica, sans-serif';
    ctx.fillText(sig.role, posX, sigY + 76);
  });

  // 10. Marca d'água oficial da Classe ou Especialidade no canto inferior direito
  if (specialtyImg) {
    ctx.save();
    ctx.globalAlpha = 0.15; // Marca d'água suave e sofisticada
    const wmSize = 420;
    const wmX = canvas.width - 260 - wmSize;
    const wmY = canvas.height - 240 - wmSize;
    ctx.drawImage(specialtyImg, wmX, wmY, wmSize, wmSize);
    ctx.restore();
  }



  return canvas;
}

export async function downloadCustomizedCertificatePdf(config: CustomCertificateConfig): Promise<void> {
  const canvas = await renderCertificateToCanvas(config);
  const imgData = canvas.toDataURL('image/jpeg', 0.96);
  const pdf = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4'
  });
  pdf.addImage(imgData, 'JPEG', 0, 0, 297, 210);
  const safeClub = (config.clubName.trim() || 'Clube').replace(/[^a-zA-Z0-9_-]/g, '_');
  const safeAch = (config.achievementName.trim() || 'Certificado').replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 30);
  pdf.save(`Certificado_${safeAch}_${safeClub}.pdf`);
}

export async function downloadCustomizedCertificatePng(config: CustomCertificateConfig): Promise<void> {
  const canvas = await renderCertificateToCanvas(config);
  const dataUrl = canvas.toDataURL('image/png');
  const a = document.createElement('a');
  const safeClub = (config.clubName.trim() || 'Clube').replace(/[^a-zA-Z0-9_-]/g, '_');
  const safeAch = (config.achievementName.trim() || 'Certificado').replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 30);
  a.href = dataUrl;
  a.download = `Certificado_${safeAch}_${safeClub}.png`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}
