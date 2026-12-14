/**
 * @file src/data/regionalAccents.ts
 * @description Catálogo completo dos 65 sotaques regionais distribuídos pelos 17 idiomas e resolvedor de preferência.
 * @exports AccentFidelity, Tier2AccentFidelity, RegionalAccentOption, REGIONAL_ACCENTS_BY_LANGUAGE, getRegionalAccents, getAccentFidelity, getTier2AccentFidelity
 */
import type { LanguageCode } from '../types/learning';

export type AccentFidelity = 'native_bcp47' | 'prompt_guided';
export type Tier2AccentFidelity = 'native_regional' | 'base_language_voice';

const AZURE_BASE_LANGUAGE_SUBVARIANTS = new Set([
  'en-gb-sct',
  'it-it-mil',
  'it-it-nap',
  'it-ch',
  'de-de-by',
  'ru-spb',
  'ru-kz',
  'ja-kansai',
  'ja-fuk',
  'zh-sg',
  'nl-sr',
  'af-cpt',
  'af-na',
  'sv-gbg',
  'sv-fi',
  'tr-tr-ank',
  'tr-cy',
  'he-il-jer',
  'he-il-sep',
  'nb-no-bgo',
  'nb-no-trd',
  'da-dk-aar',
  'da-dk-ode',
  'pt-br-rj',
  'pt-br-ne',
]);

export interface RegionalAccentOption {
  code: string;
  flag: string;
  shortLabel: string;
  regionPt: string;
  descriptionPt: string;
  bcp47: string;
  accentFidelity?: AccentFidelity;
}

export const REGIONAL_ACCENTS_BY_LANGUAGE: Record<LanguageCode, RegionalAccentOption[]> = {
  en: [
    {
      code: 'en-US',
      flag: '🇺🇸',
      shortLabel: 'US',
      regionPt: 'Inglês Americano (Geral)',
      descriptionPt: 'Padrão norte-americano de mídia e negócios',
      bcp47: 'en-US',
    },
    {
      code: 'en-GB',
      flag: '🇬🇧',
      shortLabel: 'UK',
      regionPt: 'Inglês Britânico (RP / Londres)',
      descriptionPt: 'Pronúncia padrão de Londres e sul da Inglaterra',
      bcp47: 'en-GB',
    },
    {
      code: 'en-AU',
      flag: '🇦🇺',
      shortLabel: 'AU',
      regionPt: 'Inglês Australiano (Sydney)',
      descriptionPt: 'Vogais abertas e entonação ascendente australiana',
      bcp47: 'en-AU',
    },
    {
      code: 'en-CA',
      flag: '🇨🇦',
      shortLabel: 'CA',
      regionPt: 'Inglês Canadense (Toronto)',
      descriptionPt: 'Sotaque claro do Canadá (muito útil para CELPIP)',
      bcp47: 'en-CA',
    },
    {
      code: 'en-IE',
      flag: '🇮🇪',
      shortLabel: 'IE',
      regionPt: 'Inglês Irlandês (Dublin)',
      descriptionPt: 'Cadência melódica e consoantes suaves da Irlanda',
      bcp47: 'en-IE',
    },
    {
      code: 'en-GB-SCT',
      flag: '🏴󠁧󠁢󠁳󠁣󠁴󠁿',
      shortLabel: 'SCT',
      regionPt: 'Inglês Escocês (Edimburgo)',
      descriptionPt: 'R vibrante marcado e vogais escocesas',
      bcp47: 'en-GB',
    },
    {
      code: 'en-IN',
      flag: '🇮🇳',
      shortLabel: 'IN',
      regionPt: 'Inglês Indiano (Global Tech)',
      descriptionPt: 'Muito frequente em reuniões internacionais de TI',
      bcp47: 'en-IN',
    },
    {
      code: 'en-ZA',
      flag: '🇿🇦',
      shortLabel: 'ZA',
      regionPt: 'Inglês Sul-Africano',
      descriptionPt: 'Variante da África do Sul com vogais distintas',
      bcp47: 'en-ZA',
    },
  ],
  es: [
    {
      code: 'es-ES',
      flag: '🇪🇸',
      shortLabel: 'ES',
      regionPt: 'Espanhol da Espanha (Madri)',
      descriptionPt: 'Distinção de "c/z" interdental e uso de vosotros',
      bcp47: 'es-ES',
    },
    {
      code: 'es-MX',
      flag: '🇲🇽',
      shortLabel: 'MX',
      regionPt: 'Espanhol Mexicano (CDMX)',
      descriptionPt: 'Sotaque neutro latino-americano mais difundido',
      bcp47: 'es-MX',
    },
    {
      code: 'es-AR',
      flag: '🇦🇷',
      shortLabel: 'AR',
      regionPt: 'Espanhol Rioplatense (Buenos Aires)',
      descriptionPt: 'Voseo e som "sh" em ll/y típico da Argentina/Uruguai',
      bcp47: 'es-AR',
    },
    {
      code: 'es-CO',
      flag: '🇨🇴',
      shortLabel: 'CO',
      regionPt: 'Espanhol Colombiano (Bogotá)',
      descriptionPt: 'Articulação clara e cadência pausada andina',
      bcp47: 'es-CO',
    },
    {
      code: 'es-CL',
      flag: '🇨🇱',
      shortLabel: 'CL',
      regionPt: 'Espanhol Chileno (Santiago)',
      descriptionPt: 'Ritmo rápido com aspiração do "s" final',
      bcp47: 'es-CL',
    },
    {
      code: 'es-PR',
      flag: '🇵🇷',
      shortLabel: 'PR',
      regionPt: 'Espanhol Caribenho (Porto Rico)',
      descriptionPt: 'Musicalidade caribenha e troca suave de r/l',
      bcp47: 'es-PR',
    },
  ],
  fr: [
    {
      code: 'fr-FR',
      flag: '🇫🇷',
      shortLabel: 'FR',
      regionPt: 'Francês Parisiense (Padrão)',
      descriptionPt: 'Francês metropolitano padrão da França',
      bcp47: 'fr-FR',
    },
    {
      code: 'fr-CA',
      flag: '🇨🇦',
      shortLabel: 'CA',
      regionPt: 'Francês Quebequense (Canadá)',
      descriptionPt: 'Vogais nasais e expressões típicas de Québec',
      bcp47: 'fr-CA',
    },
    {
      code: 'fr-BE',
      flag: '🇧🇪',
      shortLabel: 'BE',
      regionPt: 'Francês Belga (Bruxelas)',
      descriptionPt: 'Entonação belga com septante/nonante',
      bcp47: 'fr-BE',
    },
    {
      code: 'fr-CH',
      flag: '🇨🇭',
      shortLabel: 'CH',
      regionPt: 'Francês Suíço (Genebra)',
      descriptionPt: 'Cadência mais pausada da Suíça Romanda',
      bcp47: 'fr-CH',
    },
  ],
  it: [
    {
      code: 'it-IT',
      flag: '🇮🇹',
      shortLabel: 'IT',
      regionPt: 'Italiano Padrão (Roma / Florença)',
      descriptionPt: 'Pronúncia clara de referência nacional',
      bcp47: 'it-IT',
    },
    {
      code: 'it-IT-MIL',
      flag: '🇮🇹',
      shortLabel: 'MIL',
      regionPt: 'Italiano do Norte (Milão)',
      descriptionPt: 'Cadência empresarial do norte da Itália',
      bcp47: 'it-IT',
    },
    {
      code: 'it-IT-NAP',
      flag: '🇮🇹',
      shortLabel: 'NAP',
      regionPt: 'Italiano do Sul (Nápoles)',
      descriptionPt: 'Musicalidade expressiva meridional',
      bcp47: 'it-IT',
    },
    {
      code: 'it-CH',
      flag: '🇨🇭',
      shortLabel: 'CH',
      regionPt: 'Italiano Suíço (Ticino)',
      descriptionPt: 'Variante falada no cantão suíço do Ticino',
      bcp47: 'it-CH',
    },
  ],
  de: [
    {
      code: 'de-DE',
      flag: '🇩🇪',
      shortLabel: 'DE',
      regionPt: 'Alemão Padrão (Hochdeutsch)',
      descriptionPt: 'Padrão nacional de Berlim/Hannover',
      bcp47: 'de-DE',
    },
    {
      code: 'de-AT',
      flag: '🇦🇹',
      shortLabel: 'AT',
      regionPt: 'Alemão Austríaco (Viena)',
      descriptionPt: 'Melodia suave e vocabulário austríaco',
      bcp47: 'de-AT',
    },
    {
      code: 'de-CH',
      flag: '🇨🇭',
      shortLabel: 'CH',
      regionPt: 'Alemão Suíço (Zurique)',
      descriptionPt: 'Hochdeutsch com sotaque suíço natural',
      bcp47: 'de-CH',
    },
    {
      code: 'de-DE-BY',
      flag: '🇩🇪',
      shortLabel: 'BY',
      regionPt: 'Alemão Bávaro (Munique)',
      descriptionPt: 'Sotaque do sul da Alemanha (Baviera)',
      bcp47: 'de-DE',
    },
  ],
  ru: [
    {
      code: 'ru-RU',
      flag: '🇷🇺',
      shortLabel: 'MSK',
      regionPt: 'Russo de Moscou (Padrão)',
      descriptionPt: 'Redução vocálica akanie típica de Moscou',
      bcp47: 'ru-RU',
    },
    {
      code: 'ru-SPB',
      flag: '🇷🇺',
      shortLabel: 'SPB',
      regionPt: 'Russo de São Petersburgo',
      descriptionPt: 'Articulação clássica clara de São Petersburgo',
      bcp47: 'ru-RU',
    },
    {
      code: 'ru-KZ',
      flag: '🇰🇿',
      shortLabel: 'KZ',
      regionPt: 'Russo da Ásia Central (Almaty)',
      descriptionPt: 'Variante regional clara muito comum na CEI',
      bcp47: 'ru-RU',
    },
  ],
  ja: [
    {
      code: 'ja-JP',
      flag: '🇯🇵',
      shortLabel: 'TYO',
      regionPt: 'Japonês Padrão (Tóquio / Hyōjungo)',
      descriptionPt: 'Pitch accent padrão de Tóquio e NHK',
      bcp47: 'ja-JP',
    },
    {
      code: 'ja-KANSAI',
      flag: '🇯🇵',
      shortLabel: 'OSA',
      regionPt: 'Japonês de Kansai (Osaka / Quioto)',
      descriptionPt: 'Entonação expressiva de Osaka e região',
      bcp47: 'ja-JP',
    },
    {
      code: 'ja-FUK',
      flag: '🇯🇵',
      shortLabel: 'FUK',
      regionPt: 'Japonês de Kyushu (Fukuoka)',
      descriptionPt: 'Cadência regional do sul do Japão',
      bcp47: 'ja-JP',
    },
  ],
  zh: [
    {
      code: 'zh-CN',
      flag: '🇨🇳',
      shortLabel: 'CN',
      regionPt: 'Mandarim Padrão (Pequim / Putonghua)',
      descriptionPt: 'Pronúncia oficial da China Continental',
      bcp47: 'zh-CN',
    },
    {
      code: 'zh-TW',
      flag: '🇹🇼',
      shortLabel: 'TW',
      regionPt: 'Mandarim de Taiwan (Taipé)',
      descriptionPt: 'Tons suaves e uso de Guoyu taiwanês',
      bcp47: 'zh-TW',
    },
    {
      code: 'zh-SG',
      flag: '🇸🇬',
      shortLabel: 'SG',
      regionPt: 'Mandarim de Singapura',
      descriptionPt: 'Variante clara do Sudeste Asiático',
      bcp47: 'zh-SG',
    },
  ],
  ar: [
    {
      code: 'ar-SA',
      flag: '🇸🇦',
      shortLabel: 'MSA',
      regionPt: 'Árabe Padrão Moderno (Fusha / Golfo)',
      descriptionPt: 'Árabe formal de notícias, livros e negócios',
      bcp47: 'ar-SA',
    },
    {
      code: 'ar-EG',
      flag: '🇪🇬',
      shortLabel: 'EG',
      regionPt: 'Árabe Egípcio (Cairo)',
      descriptionPt: 'Dialeto mais compreendido no mundo árabe',
      bcp47: 'ar-EG',
    },
    {
      code: 'ar-LB',
      flag: '🇱🇧',
      shortLabel: 'LB',
      regionPt: 'Árabe Levantino (Líbano / Beirute)',
      descriptionPt: 'Cadência melódica do Levante',
      bcp47: 'ar-LB',
    },
    {
      code: 'ar-MA',
      flag: '🇲🇦',
      shortLabel: 'MA',
      regionPt: 'Árabe Magrebino (Marrocos)',
      descriptionPt: 'Ritmo rápido do Norte da África',
      bcp47: 'ar-MA',
    },
    {
      code: 'ar-AE',
      flag: '🇦🇪',
      shortLabel: 'AE',
      regionPt: 'Árabe do Golfo (Dubai / EAU)',
      descriptionPt: 'Variante corporativa e cotidiana dos Emirados',
      bcp47: 'ar-AE',
    },
  ],
  nl: [
    {
      code: 'nl-NL',
      flag: '🇳🇱',
      shortLabel: 'NL',
      regionPt: 'Holandês dos Países Baixos (Amsterdã)',
      descriptionPt: 'Pronúncia padrão do Randstad',
      bcp47: 'nl-NL',
    },
    {
      code: 'nl-BE',
      flag: '🇧🇪',
      shortLabel: 'BE',
      regionPt: 'Flamengo Belga (Antuérpia / Gante)',
      descriptionPt: 'G suave característico da Bélgica',
      bcp47: 'nl-BE',
    },
    {
      code: 'nl-SR',
      flag: '🇸🇷',
      shortLabel: 'SR',
      regionPt: 'Holandês do Suriname (Paramaribo)',
      descriptionPt: 'Variante clara falada na América do Sul',
      bcp47: 'nl-NL',
    },
  ],
  af: [
    {
      code: 'af-ZA',
      flag: '🇿🇦',
      shortLabel: 'ZA',
      regionPt: 'Africâner Padrão (Pretória / Joanesburgo)',
      descriptionPt: 'Padrão nacional da África do Sul',
      bcp47: 'af-ZA',
    },
    {
      code: 'af-CPT',
      flag: '🇿🇦',
      shortLabel: 'CPT',
      regionPt: 'Africâner do Cabo (Cidade do Cabo)',
      descriptionPt: 'Cadência costeira do Cabo Ocidental',
      bcp47: 'af-ZA',
    },
    {
      code: 'af-NA',
      flag: '🇳🇦',
      shortLabel: 'NA',
      regionPt: 'Africâner da Namíbia (Windhoek)',
      descriptionPt: 'Variante regional da Namíbia',
      bcp47: 'af-ZA',
    },
  ],
  sv: [
    {
      code: 'sv-SE',
      flag: '🇸🇪',
      shortLabel: 'STO',
      regionPt: 'Sueco Padrão (Estocolmo)',
      descriptionPt: 'Rikssvenska padrão da capital sueca',
      bcp47: 'sv-SE',
    },
    {
      code: 'sv-GBG',
      flag: '🇸🇪',
      shortLabel: 'GBG',
      regionPt: 'Sueco da Costa Oeste (Gotemburgo)',
      descriptionPt: 'Entonação acolhedora de Gotemburgo',
      bcp47: 'sv-SE',
    },
    {
      code: 'sv-FI',
      flag: '🇫🇮',
      shortLabel: 'FI',
      regionPt: 'Sueco da Finlândia (Helsinque)',
      descriptionPt: 'Finlandssvenska com ritmo distinto',
      bcp47: 'sv-FI',
    },
  ],
  tr: [
    {
      code: 'tr-TR',
      flag: '🇹🇷',
      shortLabel: 'IST',
      regionPt: 'Turco Padrão (Istambul)',
      descriptionPt: 'Pronúncia padrão de mídia e educação da Turquia',
      bcp47: 'tr-TR',
    },
    {
      code: 'tr-TR-ANK',
      flag: '🏛️',
      shortLabel: 'ANK',
      regionPt: 'Turco da Anatólia Central (Ancara)',
      descriptionPt: 'Articulação clara e ritmo cadenciado de Ancara',
      bcp47: 'tr-TR',
    },
    {
      code: 'tr-CY',
      flag: '🇨🇾',
      shortLabel: 'CY',
      regionPt: 'Turco Cipriota (Lefkoşa)',
      descriptionPt: 'Entonação mediterrânea do norte de Chipre',
      bcp47: 'tr-TR',
    },
  ],
  he: [
    {
      code: 'he-IL',
      flag: '🇮🇱',
      shortLabel: 'TLV',
      regionPt: 'Hebraico Moderno (Tel Aviv)',
      descriptionPt: 'Hebraico israelense contemporâneo do dia a dia',
      bcp47: 'he-IL',
    },
    {
      code: 'he-IL-JER',
      flag: '🕊️',
      shortLabel: 'JER',
      regionPt: 'Hebraico de Jerusalém',
      descriptionPt: 'Ritmo articulado tradicional e acadêmico',
      bcp47: 'he-IL',
    },
    {
      code: 'he-IL-SEP',
      flag: '🌊',
      shortLabel: 'SEP',
      regionPt: 'Hebraico Sefardita / Formal',
      descriptionPt: 'Ênfase gutural clara nas consoantes ayin e chet',
      bcp47: 'he-IL',
    },
  ],
  nb: [
    {
      code: 'nb-NO',
      flag: '🇳🇴',
      shortLabel: 'OSL',
      regionPt: 'Norueguês Bokmål (Oslo / Østlandet)',
      descriptionPt: 'Padrão nacional mais usado no ensino e na mídia',
      bcp47: 'nb-NO',
    },
    {
      code: 'nb-NO-BGO',
      flag: '⛰️',
      shortLabel: 'BGO',
      regionPt: 'Norueguês Ocidental (Bergen)',
      descriptionPt: 'R uvular característico e melodia da costa oeste',
      bcp47: 'nb-NO',
    },
    {
      code: 'nb-NO-TRD',
      flag: '❄️',
      shortLabel: 'TRD',
      regionPt: 'Norueguês Central (Trondheim)',
      descriptionPt: 'Cadência trøndersk do centro da Noruega',
      bcp47: 'nb-NO',
    },
  ],
  da: [
    {
      code: 'da-DK',
      flag: '🇩🇰',
      shortLabel: 'CPH',
      regionPt: 'Dinamarquês Padrão (Copenhague)',
      descriptionPt: 'Rigsdansk padrão com stød e vogais características',
      bcp47: 'da-DK',
    },
    {
      code: 'da-DK-AAR',
      flag: '⛵',
      shortLabel: 'AAR',
      regionPt: 'Dinamarquês da Jutlândia (Aarhus)',
      descriptionPt: 'Pronúncia mais pausada e aberta da Jutlândia',
      bcp47: 'da-DK',
    },
    {
      code: 'da-DK-ODE',
      flag: '🏰',
      shortLabel: 'ODE',
      regionPt: 'Dinamarquês de Fyn (Odense)',
      descriptionPt: 'Entonação melódica da ilha de Fyn',
      bcp47: 'da-DK',
    },
  ],
  pt: [
    {
      code: 'pt-BR-SP',
      flag: '🇧🇷',
      shortLabel: 'BR-SP',
      regionPt: 'Português Brasileiro (São Paulo / Neutro)',
      descriptionPt: 'Pronúncia clara de referência no Brasil',
      bcp47: 'pt-BR',
    },
    {
      code: 'pt-BR-RJ',
      flag: '🏖️',
      shortLabel: 'BR-RJ',
      regionPt: 'Português Brasileiro (Rio de Janeiro)',
      descriptionPt: 'Sotaque carioca com S chiado e ritmo musical',
      bcp47: 'pt-BR',
    },
    {
      code: 'pt-BR-NE',
      flag: '☀️',
      shortLabel: 'BR-NE',
      regionPt: 'Português Brasileiro (Nordeste)',
      descriptionPt: 'Vogais abertas e cadência expressiva do Nordeste',
      bcp47: 'pt-BR',
    },
    {
      code: 'pt-PT',
      flag: '🇵🇹',
      shortLabel: 'PT-LX',
      regionPt: 'Português Europeu (Lisboa)',
      descriptionPt: 'Vogais reduzidas e uso clássico de "tu" e ênclise',
      bcp47: 'pt-PT',
    },
  ],
};

export function getRegionalAccents(languageCode: LanguageCode): RegionalAccentOption[] {
  return REGIONAL_ACCENTS_BY_LANGUAGE[languageCode] ?? REGIONAL_ACCENTS_BY_LANGUAGE.en;
}

export function getAccentFidelity(option: RegionalAccentOption): AccentFidelity {
  if (option.accentFidelity) return option.accentFidelity;
  return option.code.toLowerCase() === option.bcp47.toLowerCase()
    ? 'native_bcp47'
    : 'prompt_guided';
}

export function getTier2AccentFidelity(option: Pick<RegionalAccentOption, 'code'>): Tier2AccentFidelity {
  return AZURE_BASE_LANGUAGE_SUBVARIANTS.has(option.code.trim().toLowerCase())
    ? 'base_language_voice'
    : 'native_regional';
}
