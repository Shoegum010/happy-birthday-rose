export interface LanguageEntry {
  id: number;
  name: string;
  phrase: string;
  fontFamily: string;
  rtl?: boolean;
}

const SERIF = '"Noto Serif", "Cormorant Garamond", Georgia, serif';
const SANS = '"Noto Sans", "Segoe UI", system-ui, sans-serif';

export const LANGUAGES: LanguageEntry[] = [
  // 1–70
  { id: 1, name: 'English', phrase: 'Happy Birthday nm', fontFamily: SERIF },
  { id: 2, name: 'Hindi', phrase: 'जन्मदिन मुबारक हो nm', fontFamily: '"Noto Sans Devanagari", "Nirmala UI", sans-serif' },
  { id: 3, name: 'Bengali', phrase: 'শুভ জন্মদিন nm', fontFamily: '"Noto Sans Bengali", "Vrinda", sans-serif' },
  { id: 4, name: 'Korean', phrase: '생일 축하해 nm', fontFamily: '"Noto Sans KR", "Malgun Gothic", sans-serif' },
  { id: 5, name: 'Japanese', phrase: 'お誕生日おめでとう nm', fontFamily: '"Noto Sans JP", "Meiryo", sans-serif' },
  { id: 6, name: 'Chinese (Simplified)', phrase: '生日快乐 nm', fontFamily: '"Noto Sans SC", "Microsoft YaHei", sans-serif' },
  { id: 7, name: 'Spanish', phrase: '¡Feliz cumpleaños nm!', fontFamily: SERIF },
  { id: 8, name: 'French', phrase: 'Joyeux anniversaire nm', fontFamily: SERIF },
  { id: 9, name: 'German', phrase: 'Alles Gute zum Geburtstag nm', fontFamily: SERIF },
  { id: 10, name: 'Italian', phrase: 'Buon compleanno nm', fontFamily: SERIF },
  { id: 11, name: 'Portuguese', phrase: 'Feliz aniversário nm', fontFamily: SERIF },
  { id: 12, name: 'Russian', phrase: 'С днём рождения nm', fontFamily: SERIF },
  { id: 13, name: 'Arabic', phrase: 'عيد ميلاد سعيد nm', fontFamily: '"Noto Sans Arabic", "Segoe UI", sans-serif', rtl: true },
  { id: 14, name: 'Urdu', phrase: 'سالگرہ مبارک nm', fontFamily: '"Noto Sans Arabic", "Segoe UI", sans-serif', rtl: true },
  { id: 15, name: 'Persian', phrase: 'تولدت مبارک nm', fontFamily: '"Noto Sans Arabic", "Segoe UI", sans-serif', rtl: true },
  { id: 16, name: 'Hebrew', phrase: 'יום הולדת שמח nm', fontFamily: '"Noto Sans Hebrew", "Segoe UI", sans-serif', rtl: true },
  { id: 17, name: 'Turkish', phrase: 'Doğum günün kutlu olsun nm', fontFamily: SANS },
  { id: 18, name: 'Greek', phrase: 'Χρόνια πολλά nm', fontFamily: SERIF },
  { id: 19, name: 'Dutch', phrase: 'Gefeliciteerd nm', fontFamily: SERIF },
  { id: 20, name: 'Polish', phrase: 'Wszystkiego najlepszego nm', fontFamily: SERIF },
  { id: 21, name: 'Czech', phrase: 'Všechno nejlepší nm', fontFamily: SERIF },
  { id: 22, name: 'Romanian', phrase: 'La mulți ani nm', fontFamily: SERIF },
  { id: 23, name: 'Swedish', phrase: 'Grattis på födelsedagen nm', fontFamily: SERIF },
  { id: 24, name: 'Norwegian', phrase: 'Gratulerer med dagen nm', fontFamily: SERIF },
  { id: 25, name: 'Danish', phrase: 'Tillykke med fødselsdagen nm', fontFamily: SERIF },
  { id: 26, name: 'Finnish', phrase: 'Hyvää syntymäpäivää nm', fontFamily: SANS },
  { id: 27, name: 'Icelandic', phrase: 'Til hamingju með afmælið nm', fontFamily: SERIF },
  { id: 28, name: 'Irish', phrase: 'Lá breithe sona duit nm', fontFamily: SERIF },
  { id: 29, name: 'Scottish Gaelic', phrase: 'Latha-breith toilichte nm', fontFamily: SERIF }, // verify
  { id: 30, name: 'Welsh', phrase: 'Pen-blwydd hapus nm', fontFamily: SERIF },
  { id: 31, name: 'Catalan', phrase: 'Feliç aniversari nm', fontFamily: SERIF },
  { id: 32, name: 'Basque', phrase: 'Zorionak nm', fontFamily: SANS },
  { id: 33, name: 'Esperanto', phrase: 'Feliĉan naskiĝtagon nm', fontFamily: SERIF },
  { id: 34, name: 'Sanskrit', phrase: 'जन्मदिनस्य शुभाशयाः nm', fontFamily: '"Noto Sans Devanagari", "Nirmala UI", sans-serif' }, // verify
  { id: 35, name: 'Nepali', phrase: 'जन्मदिनको शुभकामना nm', fontFamily: '"Noto Sans Devanagari", "Nirmala UI", sans-serif' },
  { id: 36, name: 'Tamil', phrase: 'பிறந்தநாள் வாழ்த்துக்கள் nm', fontFamily: '"Noto Sans Tamil", "Nirmala UI", sans-serif' },
  { id: 37, name: 'Telugu', phrase: 'పుట్టినరోజు శుభాకాంక్షలు nm', fontFamily: '"Noto Sans Telugu", "Nirmala UI", sans-serif' },
  { id: 38, name: 'Malayalam', phrase: 'ജന്മദിനാശംസകൾ nm', fontFamily: '"Noto Sans Malayalam", "Nirmala UI", sans-serif' },
  { id: 39, name: 'Kannada', phrase: 'ಹುಟ್ಟುಹಬ್ಬದ ಶುಭಾಶಯಗಳು nm', fontFamily: '"Noto Sans Kannada", "Nirmala UI", sans-serif' },
  { id: 40, name: 'Odia', phrase: 'ଜନ୍ମଦିନର ଶୁଭେଚ୍ଛା nm', fontFamily: '"Noto Sans Oriya", "Nirmala UI", sans-serif' },
  { id: 41, name: 'Punjabi', phrase: 'ਜਨਮਦਿਨ ਦੀਆਂ ਮੁਬਾਰਕਾਂ nm', fontFamily: '"Noto Sans Gurmukhi", "Raavi", sans-serif' },
  { id: 42, name: 'Gujarati', phrase: 'જન્મદિવસની શુભેચ્છાઓ nm', fontFamily: '"Noto Sans Gujarati", "Shruti", sans-serif' },
  { id: 43, name: 'Georgian', phrase: 'გილოცავ დაბადების დღეს nm', fontFamily: '"Noto Sans Georgian", "Sylfaen", sans-serif' },
  { id: 44, name: 'Armenian', phrase: 'Շնորհավոր ծնունդդ nm', fontFamily: '"Noto Sans Armenian", "Sylfaen", sans-serif' },
  { id: 45, name: 'Amharic', phrase: 'መልካም ልደት nm', fontFamily: '"Noto Sans Ethiopic", "Nyala", sans-serif' },
  { id: 46, name: 'Thai', phrase: 'สุขสันต์วันเกิด nm', fontFamily: '"Noto Sans Thai", "Leelawadee UI", sans-serif' },
  { id: 47, name: 'Vietnamese', phrase: 'Chúc mừng sinh nhật nm', fontFamily: SANS },
  { id: 48, name: 'Indonesian', phrase: 'Selamat ulang tahun nm', fontFamily: SANS },
  { id: 49, name: 'Malay', phrase: 'Selamat hari jadi nm', fontFamily: SANS },
  { id: 50, name: 'Filipino', phrase: 'Maligayang kaarawan nm', fontFamily: SANS },
  { id: 51, name: 'Sundanese', phrase: 'Wilujeng ulang taun nm', fontFamily: SANS }, // verify
  { id: 52, name: 'Cebuano', phrase: 'Malipayong adlaw sa pagkatawo nm', fontFamily: SANS },
  { id: 53, name: 'Swahili', phrase: 'Heri ya kuzaliwa nm', fontFamily: SERIF },
  { id: 54, name: 'Zulu', phrase: 'Usuku lokuzalwa oluhle nm', fontFamily: SANS },
  { id: 55, name: 'Ukrainian', phrase: 'З днем народження nm', fontFamily: SERIF },
  { id: 56, name: 'Bulgarian', phrase: 'Честит рожден ден nm', fontFamily: SERIF },
  { id: 57, name: 'Serbian', phrase: 'Срећан рођендан nm', fontFamily: SERIF },
  { id: 58, name: 'Croatian', phrase: 'Sretan rođendan nm', fontFamily: SERIF },
  { id: 59, name: 'Uzbek', phrase: "Tug'ilgan kuningiz bilan nm", fontFamily: SANS },
  { id: 60, name: 'Kazakh', phrase: 'Туған күнің құтты болсын nm', fontFamily: SANS },
  { id: 61, name: 'Khmer', phrase: 'រីករាយខួបកំណើត nm', fontFamily: '"Noto Sans Khmer", "Leelawadee UI", sans-serif' }, // verify
  { id: 62, name: 'Lao', phrase: 'ສຸກສັນວັນເກີດ nm', fontFamily: '"Noto Sans Lao", "Leelawadee UI", sans-serif' },
  { id: 63, name: 'Burmese', phrase: 'မွေးနေ့ပျော်ပါစေ nm', fontFamily: '"Noto Sans Myanmar", "Myanmar Text", sans-serif' },
  { id: 64, name: 'Hawaiian', phrase: "Hau'oli lā hānau nm", fontFamily: SERIF },
  { id: 65, name: 'Maori', phrase: 'Hari whānau harikoa nm', fontFamily: SERIF },
  { id: 66, name: 'Samoan', phrase: 'Manuia le aso fanau nm', fontFamily: SANS },
  { id: 67, name: 'Tongan', phrase: 'Fakafeliciate ʻi he ʻaho fāʻeleʻi nm', fontFamily: SANS }, // verify
  { id: 68, name: 'Guarani', phrase: 'Feliz cumpleaños nm', fontFamily: SANS }, // verify
  { id: 69, name: 'Quechua', phrase: 'Kusisqa cumpleaños nm', fontFamily: SANS }, // verify
  { id: 70, name: 'Haitian Creole', phrase: 'Bon anivèsè nm', fontFamily: SANS },

  // 71–117
  { id: 71, name: 'Chinese (Traditional)', phrase: '生日快樂 nm', fontFamily: '"Noto Sans TC", "Microsoft JhengHei", sans-serif' },
  { id: 72, name: 'Cantonese', phrase: '生日快樂 nm', fontFamily: '"Noto Sans TC", "Microsoft JhengHei", sans-serif' },
  { id: 73, name: 'Marathi', phrase: 'वाढदिवसाच्या हार्दिक शुभेच्छा nm', fontFamily: '"Noto Sans Devanagari", "Nirmala UI", sans-serif' },
  { id: 74, name: 'Assamese', phrase: 'জন্মদিনৰ শুভেচ্ছা nm', fontFamily: '"Noto Sans Bengali", "Vrinda", sans-serif' },
  { id: 75, name: 'Sinhala', phrase: 'උපන්දින සුභ පැතුම් nm', fontFamily: '"Noto Sans Sinhala", "Nirmala UI", sans-serif' },
  { id: 76, name: 'Pashto', phrase: 'د زیږون ورځ مبارکه nm', fontFamily: '"Noto Sans Arabic", "Segoe UI", sans-serif', rtl: true }, // verify
  { id: 77, name: 'Sindhi', phrase: 'سالگراهه مبارڪ nm', fontFamily: '"Noto Sans Arabic", "Segoe UI", sans-serif', rtl: true }, // verify
  { id: 78, name: 'Uyghur', phrase: 'تۇغۇلغان كۈنۈڭ بىلەن مۇبارەك nm', fontFamily: '"Noto Sans Arabic", "Segoe UI", sans-serif', rtl: true }, // verify
  { id: 79, name: 'Kurdish (Sorani)', phrase: 'ڕۆژی لەدایکبوونت پیرۆز بێت nm', fontFamily: '"Noto Sans Arabic", "Segoe UI", sans-serif', rtl: true },
  { id: 80, name: 'Kurdish (Kurmanji)', phrase: 'Roja te ya bûyînê pîroz be nm', fontFamily: SANS }, // verify
  { id: 81, name: 'Yiddish', phrase: 'אַלע גוטע וועגן געבורסטאָג nm', fontFamily: '"Noto Sans Hebrew", "Segoe UI", sans-serif', rtl: true }, // verify
  { id: 82, name: 'Belarusian', phrase: 'З днём нараджэння nm', fontFamily: SERIF },
  { id: 83, name: 'Macedonian', phrase: 'Среќен роденден nm', fontFamily: SERIF },
  { id: 84, name: 'Kyrgyz', phrase: 'Туулган күнүң менен nm', fontFamily: SANS }, // verify
  { id: 85, name: 'Tajik', phrase: 'Зодрӯзатон муборак nm', fontFamily: SANS },
  { id: 86, name: 'Mongolian', phrase: 'Төрсөн өдрийн мэндчилгээ nm', fontFamily: SANS },
  { id: 87, name: 'Hungarian', phrase: 'Boldog születésnapot nm', fontFamily: SERIF },
  { id: 88, name: 'Slovak', phrase: 'Všetko najlepšie k narodeninám nm', fontFamily: SERIF },
  { id: 89, name: 'Slovenian', phrase: 'Vse najboljše ob rojstnem dnevu nm', fontFamily: SERIF },
  { id: 90, name: 'Estonian', phrase: 'Palju õnne sünnipäevaks nm', fontFamily: SANS },
  { id: 91, name: 'Latvian', phrase: 'Daudz laimes dzimšanas dienā nm', fontFamily: SERIF },
  { id: 92, name: 'Lithuanian', phrase: 'Su gimtadieniu nm', fontFamily: SERIF },
  { id: 93, name: 'Albanian', phrase: 'Gëzuar ditëlindjen nm', fontFamily: SERIF },
  { id: 94, name: 'Maltese', phrase: 'Milied it-tajjeb nm', fontFamily: SANS }, // verify
  { id: 95, name: 'Luxembourgish', phrase: 'Alles Gudd zum Gebuertsdag nm', fontFamily: SANS },
  { id: 96, name: 'Afrikaans', phrase: 'Gelukkige verjaardag nm', fontFamily: SERIF },
  { id: 97, name: 'Breton', phrase: 'Deiz-ganedigezh laouen nm', fontFamily: SERIF }, // verify
  { id: 98, name: 'Galician', phrase: 'Feliz cumpreanos nm', fontFamily: SERIF },
  { id: 99, name: 'Corsican', phrase: 'Tanti auguri di buon compleanu nm', fontFamily: SERIF }, // verify
  { id: 100, name: 'Frisian', phrase: 'Lokkige jierdei nm', fontFamily: SANS },
  { id: 101, name: 'Azerbaijani', phrase: 'Ad gününüz mübarək nm', fontFamily: SANS },
  { id: 102, name: 'Turkmen', phrase: 'Doglan gününiz bilen nm', fontFamily: SANS }, // verify
  { id: 103, name: 'Tatar', phrase: 'Туган көнең белән nm', fontFamily: SANS }, // verify
  { id: 104, name: 'Yoruba', phrase: 'Ku ojo ibi nm', fontFamily: SANS },
  { id: 105, name: 'Igbo', phrase: 'Ọ bụrụ ụbọchị ọmụmụ gị ọma nm', fontFamily: SANS }, // verify
  { id: 106, name: 'Hausa', phrase: 'Barka da ranar haihuwa nm', fontFamily: SANS },
  { id: 107, name: 'Somali', phrase: 'Sanad wanaagsan oo dhalashadaada nm', fontFamily: SANS }, // verify
  { id: 108, name: 'Oromo', phrase: 'Bara gaarii nm', fontFamily: SANS }, // verify
  { id: 109, name: 'Tigrinya', phrase: 'መልካም ልደት nm', fontFamily: '"Noto Sans Ethiopic", "Nyala", sans-serif' }, // verify
  { id: 110, name: 'Malagasy', phrase: 'Faly ny andro nahaterahanao nm', fontFamily: SANS },
  { id: 111, name: 'Xhosa', phrase: 'Umhla wakho wokuzalwa omnandi nm', fontFamily: SANS }, // verify
  { id: 112, name: 'Shona', phrase: 'Inzwai mufaro nezuva rekuzvarwa nm', fontFamily: SANS }, // verify
  { id: 113, name: 'Kinyarwanda', phrase: 'Isabukuru nziza nm', fontFamily: SANS },
  { id: 114, name: 'Luganda', phrase: "Ssanyuka ku lunaku lw'okuzaalibwa nm", fontFamily: SANS }, // verify
  { id: 115, name: 'Chichewa', phrase: 'Tikukufunirani tsiku labwino lobadwa nm', fontFamily: SANS }, // verify
  { id: 116, name: 'Lingala', phrase: 'Mbótama na mokolo ya kobota nm', fontFamily: SANS }, // verify
  { id: 117, name: 'Fijian', phrase: 'Sa vinaka na siga ni yaca nm', fontFamily: SANS }, // verify
];
