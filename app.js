/**
 * ADC KEBBI STATE SITUATION ROOM — 2027 GENERAL ELECTIONS (LIVE PRODUCTION BUILD)
 * Complete Official INEC Delimitation Registry: State 21 (Kebbi)
 * 21 LGAs | 225 Wards | 3743 Polling Units | 3993 Official Role-Scoped Logins
 * Zero Demo Data — Ready for Real Polling Unit Returns
 */

const SYSTEM_PASSWORD = "kebbi2027";

// ==========================================
// 1. OFFICIAL INEC KEBBI DELIMITATION DATA (STATE 21)
// ==========================================

// AUTO-GENERATED FROM OFFICIAL INEC KEBBI DELIMITATION DATASET (STATE 21)
// 21 LGAs | 225 Wards | 3743 Polling Units
const KEBBI_INEC_LGAS = [
  { id: "21/01", code: "01", slug: "aliero", name: "Aliero", inecName: "ALIERO", senatorialId: "central", federalId: "fed-2", wardsCount: 10, pusCount: 92 },
  { id: "21/02", code: "02", slug: "arewa", name: "Arewa", inecName: "AREWA", senatorialId: "north", federalId: "fed-4", wardsCount: 11, pusCount: 214 },
  { id: "21/03", code: "03", slug: "argungu", name: "Argungu", inecName: "ARGUNGU", senatorialId: "north", federalId: "fed-3", wardsCount: 11, pusCount: 246 },
  { id: "21/04", code: "04", slug: "augie", name: "Augie", inecName: "AUGIE", senatorialId: "north", federalId: "fed-3", wardsCount: 10, pusCount: 141 },
  { id: "21/05", code: "05", slug: "bagudo", name: "Bagudo", inecName: "BAGUDO", senatorialId: "north", federalId: "fed-5", wardsCount: 11, pusCount: 226 },
  { id: "21/06", code: "06", slug: "birninkebbi", name: "Birnin Kebbi", inecName: "BIRNIN KEBBI", senatorialId: "central", federalId: "fed-1", wardsCount: 15, pusCount: 385 },
  { id: "21/07", code: "07", slug: "bunza", name: "Bunza", inecName: "BUNZA", senatorialId: "central", federalId: "fed-1", wardsCount: 10, pusCount: 141 },
  { id: "21/08", code: "08", slug: "dandi", name: "Dandi", inecName: "DANDI", senatorialId: "north", federalId: "fed-4", wardsCount: 11, pusCount: 190 },
  { id: "21/09", code: "09", slug: "fakai", name: "Fakai", inecName: "FAKAI", senatorialId: "south", federalId: "fed-6", wardsCount: 10, pusCount: 109 },
  { id: "21/10", code: "10", slug: "gwandu", name: "Gwandu", inecName: "GWANDU", senatorialId: "central", federalId: "fed-2", wardsCount: 10, pusCount: 156 },
  { id: "21/11", code: "11", slug: "jega", name: "Jega", inecName: "JEGA", senatorialId: "central", federalId: "fed-2", wardsCount: 11, pusCount: 232 },
  { id: "21/12", code: "12", slug: "kalgo", name: "Kalgo", inecName: "KALGO", senatorialId: "central", federalId: "fed-1", wardsCount: 10, pusCount: 104 },
  { id: "21/13", code: "13", slug: "kokobesse", name: "Koko/Besse", inecName: "KOKO/BESSE", senatorialId: "central", federalId: "fed-8", wardsCount: 12, pusCount: 191 },
  { id: "21/14", code: "14", slug: "maiyama", name: "Maiyama", inecName: "MAIYAMA", senatorialId: "central", federalId: "fed-8", wardsCount: 11, pusCount: 172 },
  { id: "21/15", code: "15", slug: "ngaski", name: "Ngaski", inecName: "NGASKI", senatorialId: "south", federalId: "fed-7", wardsCount: 10, pusCount: 128 },
  { id: "21/16", code: "16", slug: "sakaba", name: "Sakaba", inecName: "SAKABA", senatorialId: "south", federalId: "fed-6", wardsCount: 10, pusCount: 98 },
  { id: "21/17", code: "17", slug: "shanga", name: "Shanga", inecName: "SHANGA", senatorialId: "south", federalId: "fed-7", wardsCount: 10, pusCount: 144 },
  { id: "21/18", code: "18", slug: "suru", name: "Suru", inecName: "SURU", senatorialId: "north", federalId: "fed-5", wardsCount: 11, pusCount: 207 },
  { id: "21/19", code: "19", slug: "wasagudanko", name: "Wasagu/Danko", inecName: "WASAGU/DANKO", senatorialId: "south", federalId: "fed-6", wardsCount: 11, pusCount: 229 },
  { id: "21/20", code: "20", slug: "yauri", name: "Yauri", inecName: "YAURI", senatorialId: "south", federalId: "fed-7", wardsCount: 10, pusCount: 138 },
  { id: "21/21", code: "21", slug: "zuru", name: "Zuru", inecName: "ZURU", senatorialId: "south", federalId: "fed-6", wardsCount: 10, pusCount: 200 },
];

const KEBBI_INEC_WARDS = [
  { id: "21/01/01", lgaId: "21/01", code: "01", name: "ALIERO DANGALADIMA I", pusCount: 14 },
  { id: "21/01/02", lgaId: "21/01", code: "02", name: "ALIERO DANGALADIMA II", pusCount: 7 },
  { id: "21/01/03", lgaId: "21/01", code: "03", name: "ALIERO S/FADA I", pusCount: 17 },
  { id: "21/01/04", lgaId: "21/01", code: "04", name: "ALIERO S/FADA II", pusCount: 12 },
  { id: "21/01/05", lgaId: "21/01", code: "05", name: "DANWARAI", pusCount: 8 },
  { id: "21/01/06", lgaId: "21/01", code: "06", name: "JIGA BIRNI", pusCount: 6 },
  { id: "21/01/07", lgaId: "21/01", code: "07", name: "JIGA MAKERA", pusCount: 6 },
  { id: "21/01/08", lgaId: "21/01", code: "08", name: "KASHIN ZAMA", pusCount: 7 },
  { id: "21/01/09", lgaId: "21/01", code: "09", name: "RAFIN BAUNA", pusCount: 7 },
  { id: "21/01/10", lgaId: "21/01", code: "10", name: "SABIYAL", pusCount: 8 },
  { id: "21/02/01", lgaId: "21/02", code: "01", name: "BUI", pusCount: 23 },
  { id: "21/02/02", lgaId: "21/02", code: "02", name: "CHIBIKE", pusCount: 12 },
  { id: "21/02/03", lgaId: "21/02", code: "03", name: "DAURA/SAKKWABE/JARKUKA", pusCount: 25 },
  { id: "21/02/04", lgaId: "21/02", code: "04", name: "GORUN DIKKO", pusCount: 9 },
  { id: "21/02/05", lgaId: "21/02", code: "05", name: "FALDE", pusCount: 8 },
  { id: "21/02/06", lgaId: "21/02", code: "06", name: "FESKE/JAFFEJI", pusCount: 18 },
  { id: "21/02/07", lgaId: "21/02", code: "07", name: "GUMUMDAI/RAFIN TSAKA", pusCount: 25 },
  { id: "21/02/08", lgaId: "21/02", code: "08", name: "KANGIWA", pusCount: 31 },
  { id: "21/02/09", lgaId: "21/02", code: "09", name: "LAIMA/JANTULLU", pusCount: 23 },
  { id: "21/02/10", lgaId: "21/02", code: "10", name: "SARKA/DANTSOHO", pusCount: 20 },
  { id: "21/02/11", lgaId: "21/02", code: "11", name: "YELDU", pusCount: 20 },
  { id: "21/03/01", lgaId: "21/03", code: "01", name: "ALWASA/GOTOMO", pusCount: 26 },
  { id: "21/03/02", lgaId: "21/03", code: "02", name: "DIKKO", pusCount: 26 },
  { id: "21/03/03", lgaId: "21/03", code: "03", name: "FELANDE", pusCount: 22 },
  { id: "21/03/04", lgaId: "21/03", code: "04", name: "GALADIMA", pusCount: 15 },
  { id: "21/03/05", lgaId: "21/03", code: "05", name: "GULMA", pusCount: 23 },
  { id: "21/03/06", lgaId: "21/03", code: "06", name: "GWAZANGE/KISAWA/U GYAGA", pusCount: 11 },
  { id: "21/03/07", lgaId: "21/03", code: "07", name: "KOKANI NORTH", pusCount: 27 },
  { id: "21/03/08", lgaId: "21/03", code: "08", name: "KOKANI SOUTH", pusCount: 30 },
  { id: "21/03/09", lgaId: "21/03", code: "09", name: "LAILABA", pusCount: 24 },
  { id: "21/03/10", lgaId: "21/03", code: "10", name: "SAUWA/KAURAR SANI", pusCount: 21 },
  { id: "21/03/11", lgaId: "21/03", code: "11", name: "TUNGAR ZAZZAGAWA/RUMBUKI/SARKAWA", pusCount: 21 },
  { id: "21/04/01", lgaId: "21/04", code: "01", name: "AUGIE NORTH", pusCount: 7 },
  { id: "21/04/02", lgaId: "21/04", code: "02", name: "AUGIE SOUTH", pusCount: 8 },
  { id: "21/04/03", lgaId: "21/04", code: "03", name: "BAGAYE/MERA", pusCount: 15 },
  { id: "21/04/04", lgaId: "21/04", code: "04", name: "BAYAWA NORTH", pusCount: 10 },
  { id: "21/04/05", lgaId: "21/04", code: "05", name: "BAYAWA SOUTH", pusCount: 9 },
  { id: "21/04/06", lgaId: "21/04", code: "06", name: "BIRNIN TUDU/GUDALE", pusCount: 18 },
  { id: "21/04/07", lgaId: "21/04", code: "07", name: "BUBUCE", pusCount: 13 },
  { id: "21/04/08", lgaId: "21/04", code: "08", name: "DUNDAYE/KWAIDO/ZAGI/ILLELA", pusCount: 19 },
  { id: "21/04/09", lgaId: "21/04", code: "09", name: "TIGGI/AWADE", pusCount: 19 },
  { id: "21/04/10", lgaId: "21/04", code: "10", name: "YOLA", pusCount: 23 },
  { id: "21/05/01", lgaId: "21/05", code: "01", name: "BAGUDO/TUGA", pusCount: 31 },
  { id: "21/05/02", lgaId: "21/05", code: "02", name: "BAHINDI/BOKI-DOMA", pusCount: 13 },
  { id: "21/05/03", lgaId: "21/05", code: "03", name: "BANI/TSAMIYA/KALI", pusCount: 23 },
  { id: "21/05/04", lgaId: "21/05", code: "04", name: "ILLO/SABON/GARI/YANTAU", pusCount: 11 },
  { id: "21/05/05", lgaId: "21/05", code: "05", name: "KAOJE/GWAMBA", pusCount: 38 },
  { id: "21/05/06", lgaId: "21/05", code: "06", name: "KENDE/KURGU", pusCount: 19 },
  { id: "21/05/07", lgaId: "21/05", code: "07", name: "LAFAGU/GANTE", pusCount: 15 },
  { id: "21/05/08", lgaId: "21/05", code: "08", name: "LOLO/GIRIS", pusCount: 28 },
  { id: "21/05/09", lgaId: "21/05", code: "09", name: "MATSINKA/GEZA", pusCount: 9 },
  { id: "21/05/10", lgaId: "21/05", code: "10", name: "SHARABI/KWANGUWAI", pusCount: 11 },
  { id: "21/05/11", lgaId: "21/05", code: "11", name: "ZAGGA/KWASARA", pusCount: 28 },
  { id: "21/06/01", lgaId: "21/06", code: "01", name: "NASSARAWA - I", pusCount: 64 },
  { id: "21/06/02", lgaId: "21/06", code: "02", name: "NASSARAWA II", pusCount: 55 },
  { id: "21/06/03", lgaId: "21/06", code: "03", name: "BIRNIN KEBBI MARAFA", pusCount: 33 },
  { id: "21/06/04", lgaId: "21/06", code: "04", name: "BIRNIN KEBBI DANGALADIMA", pusCount: 24 },
  { id: "21/06/05", lgaId: "21/06", code: "05", name: "KOLA /TARASA", pusCount: 31 },
  { id: "21/06/06", lgaId: "21/06", code: "06", name: "MAKERA", pusCount: 10 },
  { id: "21/06/07", lgaId: "21/06", code: "07", name: "MAURIDA /KARYO/UNG. MIJIN-NANA", pusCount: 21 },
  { id: "21/06/08", lgaId: "21/06", code: "08", name: "GWADANGAJI", pusCount: 25 },
  { id: "21/06/09", lgaId: "21/06", code: "09", name: "ZAURO", pusCount: 18 },
  { id: "21/06/10", lgaId: "21/06", code: "10", name: "GAWASU", pusCount: 14 },
  { id: "21/06/11", lgaId: "21/06", code: "11", name: "KARDI/YAMAMA", pusCount: 26 },
  { id: "21/06/12", lgaId: "21/06", code: "12", name: "LAGGA", pusCount: 12 },
  { id: "21/06/13", lgaId: "21/06", code: "13", name: "GULUMBE", pusCount: 12 },
  { id: "21/06/14", lgaId: "21/06", code: "14", name: "AMBURSA", pusCount: 24 },
  { id: "21/06/15", lgaId: "21/06", code: "15", name: "UJARIYO", pusCount: 16 },
  { id: "21/07/01", lgaId: "21/07", code: "01", name: "BUNZA MARAFA", pusCount: 21 },
  { id: "21/07/02", lgaId: "21/07", code: "02", name: "BUNZA DANGALADIMA", pusCount: 20 },
  { id: "21/07/03", lgaId: "21/07", code: "03", name: "GWADE", pusCount: 12 },
  { id: "21/07/04", lgaId: "21/07", code: "04", name: "MAIDAHINI", pusCount: 11 },
  { id: "21/07/05", lgaId: "21/07", code: "05", name: "RAHA", pusCount: 14 },
  { id: "21/07/06", lgaId: "21/07", code: "06", name: "SABON BIRNI", pusCount: 8 },
  { id: "21/07/07", lgaId: "21/07", code: "07", name: "SALWAI", pusCount: 11 },
  { id: "21/07/08", lgaId: "21/07", code: "08", name: "TILLI/HILEMA", pusCount: 17 },
  { id: "21/07/09", lgaId: "21/07", code: "09", name: "TUNGA", pusCount: 13 },
  { id: "21/07/10", lgaId: "21/07", code: "10", name: "ZOGRIMA", pusCount: 14 },
  { id: "21/08/01", lgaId: "21/08", code: "01", name: "BANI ZUMBU", pusCount: 14 },
  { id: "21/08/02", lgaId: "21/08", code: "02", name: "BUMA", pusCount: 18 },
  { id: "21/08/03", lgaId: "21/08", code: "03", name: "DOLEKAINA", pusCount: 14 },
  { id: "21/08/04", lgaId: "21/08", code: "04", name: "FANA", pusCount: 21 },
  { id: "21/08/05", lgaId: "21/08", code: "05", name: "MAIHAUSAWA", pusCount: 21 },
  { id: "21/08/06", lgaId: "21/08", code: "06", name: "KYANGAKWAI", pusCount: 20 },
  { id: "21/08/07", lgaId: "21/08", code: "07", name: "GEZA", pusCount: 17 },
  { id: "21/08/08", lgaId: "21/08", code: "08", name: "KAMBA / KAMBA", pusCount: 40 },
  { id: "21/08/09", lgaId: "21/08", code: "09", name: "KWAKKWABA", pusCount: 8 },
  { id: "21/08/10", lgaId: "21/08", code: "10", name: "MAIGWAZA", pusCount: 7 },
  { id: "21/08/11", lgaId: "21/08", code: "11", name: "SHIKO", pusCount: 10 },
  { id: "21/09/01", lgaId: "21/09", code: "01", name: "BAJIDA", pusCount: 12 },
  { id: "21/09/02", lgaId: "21/09", code: "02", name: "BANGU/GARINISA", pusCount: 9 },
  { id: "21/09/03", lgaId: "21/09", code: "03", name: "BIRNIN TUDU", pusCount: 12 },
  { id: "21/09/04", lgaId: "21/09", code: "04", name: "MAHUTA", pusCount: 17 },
  { id: "21/09/05", lgaId: "21/09", code: "05", name: "GULBIN KUKA/MAIJARHULA", pusCount: 8 },
  { id: "21/09/06", lgaId: "21/09", code: "06", name: "INGA(BULU) MAIKENDE", pusCount: 10 },
  { id: "21/09/07", lgaId: "21/09", code: "07", name: "KANGI", pusCount: 8 },
  { id: "21/09/08", lgaId: "21/09", code: "08", name: "FAKAI/ZUSSUN", pusCount: 13 },
  { id: "21/09/09", lgaId: "21/09", code: "09", name: "MARAFA", pusCount: 10 },
  { id: "21/09/10", lgaId: "21/09", code: "10", name: "PENIN AMANA/PENIN GABA", pusCount: 10 },
  { id: "21/10/01", lgaId: "21/10", code: "01", name: "CHEBERU/BADA", pusCount: 17 },
  { id: "21/10/02", lgaId: "21/10", code: "02", name: "DALIJAN", pusCount: 21 },
  { id: "21/10/03", lgaId: "21/10", code: "03", name: "DODORU", pusCount: 13 },
  { id: "21/10/04", lgaId: "21/10", code: "04", name: "GULMARE", pusCount: 18 },
  { id: "21/10/05", lgaId: "21/10", code: "05", name: "GWANDU MARAFA", pusCount: 16 },
  { id: "21/10/06", lgaId: "21/10", code: "06", name: "GWANDU SARKIN FAWA", pusCount: 14 },
  { id: "21/10/07", lgaId: "21/10", code: "07", name: "KAMBAZA", pusCount: 12 },
  { id: "21/10/08", lgaId: "21/10", code: "08", name: "MARUDA", pusCount: 17 },
  { id: "21/10/09", lgaId: "21/10", code: "09", name: "MALISA", pusCount: 16 },
  { id: "21/10/10", lgaId: "21/10", code: "10", name: "MASAMA KWASGARA", pusCount: 12 },
  { id: "21/11/01", lgaId: "21/11", code: "01", name: "ALELU/GEHURU", pusCount: 20 },
  { id: "21/11/02", lgaId: "21/11", code: "02", name: "DANGAMAJI", pusCount: 21 },
  { id: "21/11/03", lgaId: "21/11", code: "03", name: "DUNBEGU/BAUSARA", pusCount: 18 },
  { id: "21/11/04", lgaId: "21/11", code: "04", name: "GINDI/NASSARAWA/KYARMI/GALBI", pusCount: 18 },
  { id: "21/11/05", lgaId: "21/11", code: "05", name: "JANDUTSI/BIRNIN MALAM", pusCount: 18 },
  { id: "21/11/06", lgaId: "21/11", code: "06", name: "JEGA FIRCHIN", pusCount: 22 },
  { id: "21/11/07", lgaId: "21/11", code: "07", name: "JEGA KOKANI", pusCount: 21 },
  { id: "21/11/08", lgaId: "21/11", code: "08", name: "JEGA MAGAJI 'B'", pusCount: 35 },
  { id: "21/11/09", lgaId: "21/11", code: "09", name: "JEGA MAGAJI 'A'", pusCount: 35 },
  { id: "21/11/10", lgaId: "21/11", code: "10", name: "KATANGA/FAGADA", pusCount: 9 },
  { id: "21/11/11", lgaId: "21/11", code: "11", name: "KIMBA", pusCount: 15 },
  { id: "21/12/01", lgaId: "21/12", code: "01", name: "BADARIYA/MAGARZA", pusCount: 7 },
  { id: "21/12/02", lgaId: "21/12", code: "02", name: "DANGOMA/GAYI", pusCount: 12 },
  { id: "21/12/03", lgaId: "21/12", code: "03", name: "DIGGI", pusCount: 12 },
  { id: "21/12/04", lgaId: "21/12", code: "04", name: "ETENE", pusCount: 8 },
  { id: "21/12/05", lgaId: "21/12", code: "05", name: "KALGO", pusCount: 20 },
  { id: "21/12/06", lgaId: "21/12", code: "06", name: "KUKA", pusCount: 13 },
  { id: "21/12/07", lgaId: "21/12", code: "07", name: "MUTUBARI", pusCount: 7 },
  { id: "21/12/08", lgaId: "21/12", code: "08", name: "NAYILWA", pusCount: 14 },
  { id: "21/12/09", lgaId: "21/12", code: "09", name: "WUROGAURI", pusCount: 5 },
  { id: "21/12/10", lgaId: "21/12", code: "10", name: "ZUGURU", pusCount: 6 },
  { id: "21/13/01", lgaId: "21/13", code: "01", name: "KOKO MAGAJI", pusCount: 25 },
  { id: "21/13/02", lgaId: "21/13", code: "02", name: "ILLELA/S/GARI", pusCount: 20 },
  { id: "21/13/03", lgaId: "21/13", code: "03", name: "KOKO FIRCIN", pusCount: 27 },
  { id: "21/13/04", lgaId: "21/13", code: "04", name: "DADA/ALELU", pusCount: 6 },
  { id: "21/13/05", lgaId: "21/13", code: "05", name: "JADADI", pusCount: 5 },
  { id: "21/13/06", lgaId: "21/13", code: "06", name: "LANI/MANYAN/TAFUKKA/SHIBA", pusCount: 10 },
  { id: "21/13/07", lgaId: "21/13", code: "07", name: "BESSE", pusCount: 19 },
  { id: "21/13/08", lgaId: "21/13", code: "08", name: "TAKWARE", pusCount: 7 },
  { id: "21/13/09", lgaId: "21/13", code: "09", name: "DUTSIN MARI/DULMERU", pusCount: 24 },
  { id: "21/13/10", lgaId: "21/13", code: "10", name: "ZARIYA KALAKALA/AMIRU", pusCount: 16 },
  { id: "21/13/11", lgaId: "21/13", code: "11", name: "MADACCI/FIRINI", pusCount: 13 },
  { id: "21/13/12", lgaId: "21/13", code: "12", name: "MAIKWARI/ KARAMAR/ DAMBA/ BAKOSHI", pusCount: 19 },
  { id: "21/14/01", lgaId: "21/14", code: "01", name: "ANDARAI/ KURUNKUDU/ ZUGUN LIBA", pusCount: 16 },
  { id: "21/14/02", lgaId: "21/14", code: "02", name: "GIWA TAZO/ZARA", pusCount: 18 },
  { id: "21/14/03", lgaId: "21/14", code: "03", name: "GUMBIN KURE", pusCount: 11 },
  { id: "21/14/04", lgaId: "21/14", code: "04", name: "KARAYE/DOGONDAJI", pusCount: 17 },
  { id: "21/14/05", lgaId: "21/14", code: "05", name: "KAWARA/S/SARA/YARKAMBA", pusCount: 16 },
  { id: "21/14/06", lgaId: "21/14", code: "06", name: "KUBERI / GIDIGA", pusCount: 10 },
  { id: "21/14/07", lgaId: "21/14", code: "07", name: "LIBA/DANWA/KUKA KOGO", pusCount: 18 },
  { id: "21/14/08", lgaId: "21/14", code: "08", name: "MAIYAMA", pusCount: 15 },
  { id: "21/14/09", lgaId: "21/14", code: "09", name: "MUNGADI/BOTORO", pusCount: 17 },
  { id: "21/14/10", lgaId: "21/14", code: "10", name: "SAMBAWA/MAYALO", pusCount: 20 },
  { id: "21/14/11", lgaId: "21/14", code: "11", name: "SARANDOSA/GUBBA", pusCount: 14 },
  { id: "21/15/01", lgaId: "21/15", code: "01", name: "BIRNIN YAURI", pusCount: 17 },
  { id: "21/15/02", lgaId: "21/15", code: "02", name: "GAFARA MACHUPA", pusCount: 15 },
  { id: "21/15/03", lgaId: "21/15", code: "03", name: "GARIN BAKA/MAKARIN", pusCount: 9 },
  { id: "21/15/04", lgaId: "21/15", code: "04", name: "KWAKWARAN", pusCount: 10 },
  { id: "21/15/05", lgaId: "21/15", code: "05", name: "LIBATA/KWANGIA", pusCount: 14 },
  { id: "21/15/06", lgaId: "21/15", code: "06", name: "KAMBUWA/DANMARAYA", pusCount: 12 },
  { id: "21/15/07", lgaId: "21/15", code: "07", name: "MAKAWA ULEIRA", pusCount: 7 },
  { id: "21/15/08", lgaId: "21/15", code: "08", name: "NGASKI", pusCount: 12 },
  { id: "21/15/09", lgaId: "21/15", code: "09", name: "UTONO/HOGE", pusCount: 8 },
  { id: "21/15/10", lgaId: "21/15", code: "10", name: "WARA", pusCount: 24 },
  { id: "21/16/01", lgaId: "21/16", code: "01", name: "ADAI", pusCount: 10 },
  { id: "21/16/02", lgaId: "21/16", code: "02", name: "DANKOLO", pusCount: 10 },
  { id: "21/16/03", lgaId: "21/16", code: "03", name: "DOKA/BERE", pusCount: 8 },
  { id: "21/16/04", lgaId: "21/16", code: "04", name: "GELWASA", pusCount: 7 },
  { id: "21/16/05", lgaId: "21/16", code: "05", name: "JANBIRNI", pusCount: 11 },
  { id: "21/16/06", lgaId: "21/16", code: "06", name: "MAZA/MAZA", pusCount: 7 },
  { id: "21/16/07", lgaId: "21/16", code: "07", name: "MAKUKU", pusCount: 9 },
  { id: "21/16/08", lgaId: "21/16", code: "08", name: "SAKABA", pusCount: 9 },
  { id: "21/16/09", lgaId: "21/16", code: "09", name: "TUDUN KUKA", pusCount: 13 },
  { id: "21/16/10", lgaId: "21/16", code: "10", name: "FADA", pusCount: 14 },
  { id: "21/17/01", lgaId: "21/17", code: "01", name: "ATUWO", pusCount: 8 },
  { id: "21/17/02", lgaId: "21/17", code: "02", name: "BINUWA/GEBBE/BUKUNJI", pusCount: 20 },
  { id: "21/17/03", lgaId: "21/17", code: "03", name: "DUGU TSOHO/DUGU RAHA", pusCount: 20 },
  { id: "21/17/04", lgaId: "21/17", code: "04", name: "KAWARA/INGU/SARGO", pusCount: 14 },
  { id: "21/17/05", lgaId: "21/17", code: "05", name: "RAFIN KIRYA/TAFKI TARA", pusCount: 11 },
  { id: "21/17/06", lgaId: "21/17", code: "06", name: "SAKACE/GOLONGO/HUNDEJI", pusCount: 21 },
  { id: "21/17/07", lgaId: "21/17", code: "07", name: "SAWASHI", pusCount: 15 },
  { id: "21/17/08", lgaId: "21/17", code: "08", name: "SHANGA", pusCount: 15 },
  { id: "21/17/09", lgaId: "21/17", code: "09", name: "TAKWARE", pusCount: 14 },
  { id: "21/17/10", lgaId: "21/17", code: "10", name: "YARBESSE", pusCount: 6 },
  { id: "21/18/01", lgaId: "21/18", code: "01", name: "ALJANNARE", pusCount: 24 },
  { id: "21/18/02", lgaId: "21/18", code: "02", name: "BANDAN", pusCount: 20 },
  { id: "21/18/03", lgaId: "21/18", code: "03", name: "BARBAREJO", pusCount: 16 },
  { id: "21/18/04", lgaId: "21/18", code: "04", name: "BAKUWAI", pusCount: 27 },
  { id: "21/18/05", lgaId: "21/18", code: "05", name: "DAKINGARI", pusCount: 31 },
  { id: "21/18/06", lgaId: "21/18", code: "06", name: "DANDANE", pusCount: 12 },
  { id: "21/18/07", lgaId: "21/18", code: "07", name: "DANIYA/SHEMA", pusCount: 10 },
  { id: "21/18/08", lgaId: "21/18", code: "08", name: "GINGA", pusCount: 10 },
  { id: "21/18/09", lgaId: "21/18", code: "09", name: "GIRO", pusCount: 11 },
  { id: "21/18/10", lgaId: "21/18", code: "10", name: "KWAIFA", pusCount: 14 },
  { id: "21/18/11", lgaId: "21/18", code: "11", name: "SURU", pusCount: 32 },
  { id: "21/19/01", lgaId: "21/19", code: "01", name: "AYU", pusCount: 11 },
  { id: "21/19/02", lgaId: "21/19", code: "02", name: "BENA", pusCount: 26 },
  { id: "21/19/03", lgaId: "21/19", code: "03", name: "DAN UMARU/MAIRAIRAI", pusCount: 17 },
  { id: "21/19/04", lgaId: "21/19", code: "04", name: "DANKO/MAGA", pusCount: 17 },
  { id: "21/19/05", lgaId: "21/19", code: "05", name: "KANYA", pusCount: 29 },
  { id: "21/19/06", lgaId: "21/19", code: "06", name: "KYABU/KANDU", pusCount: 14 },
  { id: "21/19/07", lgaId: "21/19", code: "07", name: "RIBAH/MACHIKA", pusCount: 32 },
  { id: "21/19/08", lgaId: "21/19", code: "08", name: "WAJE", pusCount: 32 },
  { id: "21/19/09", lgaId: "21/19", code: "09", name: "WASAGU", pusCount: 27 },
  { id: "21/19/10", lgaId: "21/19", code: "10", name: "YALMO/SHINDI", pusCount: 13 },
  { id: "21/19/11", lgaId: "21/19", code: "11", name: "GWANFI/KELE", pusCount: 11 },
  { id: "21/20/01", lgaId: "21/20", code: "01", name: "CHULU/KOMA", pusCount: 9 },
  { id: "21/20/02", lgaId: "21/20", code: "02", name: "GUNGUN SARKI", pusCount: 11 },
  { id: "21/20/03", lgaId: "21/20", code: "03", name: "JIJIMA", pusCount: 8 },
  { id: "21/20/04", lgaId: "21/20", code: "04", name: "TONDI", pusCount: 18 },
  { id: "21/20/05", lgaId: "21/20", code: "05", name: "YELWA CENTRAL", pusCount: 20 },
  { id: "21/20/06", lgaId: "21/20", code: "06", name: "YELWA EAST", pusCount: 13 },
  { id: "21/20/07", lgaId: "21/20", code: "07", name: "YELWA NORTH", pusCount: 18 },
  { id: "21/20/08", lgaId: "21/20", code: "08", name: "YELWA SOUTH", pusCount: 18 },
  { id: "21/20/09", lgaId: "21/20", code: "09", name: "YELWA WEST", pusCount: 11 },
  { id: "21/20/10", lgaId: "21/20", code: "10", name: "ZAMARE", pusCount: 12 },
  { id: "21/21/01", lgaId: "21/21", code: "01", name: "BEDI", pusCount: 20 },
  { id: "21/21/02", lgaId: "21/21", code: "02", name: "CIROMAN DABAI", pusCount: 17 },
  { id: "21/21/03", lgaId: "21/21", code: "03", name: "ISGOGO /DAGO", pusCount: 12 },
  { id: "21/21/04", lgaId: "21/21", code: "04", name: "MANGA/USHE", pusCount: 25 },
  { id: "21/21/05", lgaId: "21/21", code: "05", name: "RAFIN ZURU", pusCount: 47 },
  { id: "21/21/06", lgaId: "21/21", code: "06", name: "RIKOTO", pusCount: 28 },
  { id: "21/21/07", lgaId: "21/21", code: "07", name: "RUMU/DABEN/SEME", pusCount: 11 },
  { id: "21/21/08", lgaId: "21/21", code: "08", name: "SENCHI", pusCount: 16 },
  { id: "21/21/09", lgaId: "21/21", code: "09", name: "TADURGA", pusCount: 12 },
  { id: "21/21/10", lgaId: "21/21", code: "10", name: "ZODI", pusCount: 12 },
];

const KEBBI_INEC_POLLING_UNITS = [
  { code: "21/01/01/001", lgaId: "21/01", wardId: "21/01/01", name: "OPEN SPACE OPPOSITE MARKET BAREBARI (BAREBARI)" },
  { code: "21/01/01/002", lgaId: "21/01", wardId: "21/01/01", name: "OPEN SPACE OPPOSITE MARKET FILIN ANGO (FILIN ANGO)" },
  { code: "21/01/01/003", lgaId: "21/01", wardId: "21/01/01", name: "OPEN SPACE OPP0SITE MDG FILIN JANGI (FILIN JANGI)" },
  { code: "21/01/01/004", lgaId: "21/01", wardId: "21/01/01", name: "OPEN SPACE OPPOSTE DANKATSINA ROAD (KAURAR DUTSE I)" },
  { code: "21/01/01/005", lgaId: "21/01", wardId: "21/01/01", name: "OPEN SPACE OPPOSITE IBR. ABBA ROAD (LEMI)" },
  { code: "21/01/01/006", lgaId: "21/01", wardId: "21/01/01", name: "OPEN SPACE DANKATSI ROAD (KAURAR DUTSE II)" },
  { code: "21/01/01/007", lgaId: "21/01", wardId: "21/01/01", name: "OPEN SPACE (TAWAGA)" },
  { code: "21/01/01/008", lgaId: "21/01", wardId: "21/01/01", name: "KUKAR AUWALE OPEN SPACE" },
  { code: "21/01/01/009", lgaId: "21/01", wardId: "21/01/01", name: "OPEN SPACE TAYATA MARAYA" },
  { code: "21/01/01/010", lgaId: "21/01", wardId: "21/01/01", name: "SALIHU ATTA MODEL PRIMARY SCHOOL" },
  { code: "21/01/01/011", lgaId: "21/01", wardId: "21/01/01", name: "GIDAN RUWA OPEN SPACE" },
  { code: "21/01/01/012", lgaId: "21/01", wardId: "21/01/01", name: "OPEN SPACE BURMAWA" },
  { code: "21/01/01/013", lgaId: "21/01", wardId: "21/01/01", name: "OPEN SPACE LUNGUN BULA" },
  { code: "21/01/01/014", lgaId: "21/01", wardId: "21/01/01", name: "OPEN SPACE GIDAN BAKI" },
  { code: "21/01/02/001", lgaId: "21/01", wardId: "21/01/02", name: "MODEL PRIMARY SCHOOL GUMBIN DARI (GUMBIN DARI)" },
  { code: "21/01/02/002", lgaId: "21/01", wardId: "21/01/02", name: "OPEN SPACE OPPOSITE MOSQUE GANDA SAMU (GANDA SAMU)" },
  { code: "21/01/02/003", lgaId: "21/01", wardId: "21/01/02", name: "MODEL PRIMARY SCHOOL GOMOZON ALERAWA (GOMOZON ALERAWA)" },
  { code: "21/01/02/004", lgaId: "21/01", wardId: "21/01/02", name: "MODEL PRIMARY SCHOOL KALI (KALI)" },
  { code: "21/01/02/005", lgaId: "21/01", wardId: "21/01/02", name: "MODEL PRIMARY SCHOOL SADAM MAIJEGA (SADAM MAIJEGA)" },
  { code: "21/01/02/006", lgaId: "21/01", wardId: "21/01/02", name: "MODEL PRIMARY SCHOOL SADAM SANDA (SADAM SANDA)" },
  { code: "21/01/02/007", lgaId: "21/01", wardId: "21/01/02", name: "PHC KALI" },
  { code: "21/01/03/001", lgaId: "21/01", wardId: "21/01/03", name: "OPEN SPACE OPPOSITE MOSQUE FILIN BAI (FILIN BAI)" },
  { code: "21/01/03/002", lgaId: "21/01", wardId: "21/01/03", name: "OPEN SPACE ADADA ROAD MARINA I (MARINA I)" },
  { code: "21/01/03/003", lgaId: "21/01", wardId: "21/01/03", name: "COURT PREMISES MARINA II (MARINA II)" },
  { code: "21/01/03/004", lgaId: "21/01", wardId: "21/01/03", name: "TRADITIONAL AUTOPHEDIC HOSPITAL SHAYA (SHAYA )" },
  { code: "21/01/03/005", lgaId: "21/01", wardId: "21/01/03", name: "ATTAHIRU MODEL PRIMARY SCHOOL SABON GARI (SABON GARI)" },
  { code: "21/01/03/006", lgaId: "21/01", wardId: "21/01/03", name: "OPEN SPACE OPPOSITE POLICE STATION TUDUN WADA (TUDUN WADA)" },
  { code: "21/01/03/007", lgaId: "21/01", wardId: "21/01/03", name: "ADAMU SULEIMAN NIZZAMIYYA PRIMARY SCHOOL" },
  { code: "21/01/03/008", lgaId: "21/01", wardId: "21/01/03", name: "NAMASAWA OPEN SPACE" },
  { code: "21/01/03/009", lgaId: "21/01", wardId: "21/01/03", name: "TSOHUWAR KASUWA, OPEN SPACE" },
  { code: "21/01/03/010", lgaId: "21/01", wardId: "21/01/03", name: "GARKAR BUNU ALIERO (OPEN SPACE)" },
  { code: "21/01/03/011", lgaId: "21/01", wardId: "21/01/03", name: "PHC MALLAMAWA" },
  { code: "21/01/03/012", lgaId: "21/01", wardId: "21/01/03", name: "GARKAR SARKIN DORI OPEN SPACE" },
  { code: "21/01/03/013", lgaId: "21/01", wardId: "21/01/03", name: "CHEDIYA OPEN SPACE" },
  { code: "21/01/03/014", lgaId: "21/01", wardId: "21/01/03", name: "SABON GARI OPEN SPACE" },
  { code: "21/01/03/015", lgaId: "21/01", wardId: "21/01/03", name: "NIZZAMIYYA PRIMARY SCHOOL" },
  { code: "21/01/03/016", lgaId: "21/01", wardId: "21/01/03", name: "GOVT. GIRLS COMPREHENSIVE SECONDARY SCHOOL" },
  { code: "21/01/03/017", lgaId: "21/01", wardId: "21/01/03", name: "WOMEN CENTRE TUDUN WADA" },
  { code: "21/01/04/001", lgaId: "21/01", wardId: "21/01/04", name: "OPEN SPACE OPPOSITE BOREHOLE DORAWAI (DORAWAI)" },
  { code: "21/01/04/002", lgaId: "21/01", wardId: "21/01/04", name: "MODEL PRIMARY SCHOOL GUMBULU (GUMBULU)" },
  { code: "21/01/04/003", lgaId: "21/01", wardId: "21/01/04", name: "MODEL PRIMARY SCHOOL GUMBIN DARI (GUMBIN DARI)" },
  { code: "21/01/04/004", lgaId: "21/01", wardId: "21/01/04", name: "MODEL PRIMARY SCHOOL GANGIJE (GANGIJE)" },
  { code: "21/01/04/005", lgaId: "21/01", wardId: "21/01/04", name: "MODEL PRIMARY SCHOOL KAURAR SANI I (KAURAR SAINI I)" },
  { code: "21/01/04/006", lgaId: "21/01", wardId: "21/01/04", name: "MODEL PRIMARY SCHOOL KAURAR SANI II (KAURAR SAINI II)" },
  { code: "21/01/04/007", lgaId: "21/01", wardId: "21/01/04", name: "MODEL PRIMARY SCHOOL RUNTUWA (RUNTUWA)" },
  { code: "21/01/04/008", lgaId: "21/01", wardId: "21/01/04", name: "SABON GARI GUMBULU" },
  { code: "21/01/04/009", lgaId: "21/01", wardId: "21/01/04", name: "GARKAR MUSA ZAKARI OPEN SPACE" },
  { code: "21/01/04/010", lgaId: "21/01", wardId: "21/01/04", name: "GARKAR MALAM AUDU TSOHO OPEN SPACE" },
  { code: "21/01/04/011", lgaId: "21/01", wardId: "21/01/04", name: "GARKAR SARKIN SABIYAL OPEN SPACE" },
  { code: "21/01/04/012", lgaId: "21/01", wardId: "21/01/04", name: "BAYAN KASUWAR ALBASA OPEN SPACE" },
  { code: "21/01/05/001", lgaId: "21/01", wardId: "21/01/05", name: "PRIMARY HEALTH CENTRE FADA (FADA)" },
  { code: "21/01/05/002", lgaId: "21/01", wardId: "21/01/05", name: "DANWARAI PRIMARY SCHOOL (GEBE)" },
  { code: "21/01/05/003", lgaId: "21/01", wardId: "21/01/05", name: "OPEN SPACE OPPOSITE PUBLIC WELL HERE (HERE)" },
  { code: "21/01/05/004", lgaId: "21/01", wardId: "21/01/05", name: "OPEN SPACE LUNGUN KAURA (LUNGUN KAURA)" },
  { code: "21/01/05/005", lgaId: "21/01", wardId: "21/01/05", name: "OPEN SPACE OPPOSITE BOREHOLE RUGGA (RUGGA)" },
  { code: "21/01/05/006", lgaId: "21/01", wardId: "21/01/05", name: "FADA II OPEN SPACE" },
  { code: "21/01/05/007", lgaId: "21/01", wardId: "21/01/05", name: "JUNIOR SECONDARY SCHOOL DANWARAI" },
  { code: "21/01/05/008", lgaId: "21/01", wardId: "21/01/05", name: "PHC HERE" },
  { code: "21/01/06/001", lgaId: "21/01", wardId: "21/01/06", name: "OPEN SPACE OPPOSITE MOSQUE FILIN YAMMA (FILIN YAMMA)" },
  { code: "21/01/06/002", lgaId: "21/01", wardId: "21/01/06", name: "MODEL PRIMARY SCHOOL GANGIJE (GANGIJE)" },
  { code: "21/01/06/003", lgaId: "21/01", wardId: "21/01/06", name: "IFAD BANK KASUWA (KASUWA)" },
  { code: "21/01/06/004", lgaId: "21/01", wardId: "21/01/06", name: "OPEN SPACE MAGORAWA (MAGORAWA)" },
  { code: "21/01/06/005", lgaId: "21/01", wardId: "21/01/06", name: "OPEN SPACE RUGGA YAMMA (RUGGA YAMMA)" },
  { code: "21/01/06/006", lgaId: "21/01", wardId: "21/01/06", name: "FILIN DAN AKUWA OPEN SPACE" },
  { code: "21/01/07/001", lgaId: "21/01", wardId: "21/01/07", name: "MODEL PRIMARY SCHOOL JIGA KAMBARORI (JIGA KAMBARORI)" },
  { code: "21/01/07/002", lgaId: "21/01", wardId: "21/01/07", name: "OPEN SPACE OPPOSITE MOSQUE JIGA MAKERA (JIGA MAKERA)" },
  { code: "21/01/07/003", lgaId: "21/01", wardId: "21/01/07", name: "OPEN SPACE OPPOSITE MOSQUE JIGA SALAH (JIGA SALAH)" },
  { code: "21/01/07/004", lgaId: "21/01", wardId: "21/01/07", name: "OPEN SPACE OPPOSITE MOSQUE RUGGA (RUGGA)" },
  { code: "21/01/07/005", lgaId: "21/01", wardId: "21/01/07", name: "OPEN SPACE OPPOSITE MOSQUE YAR GUSAU (YAR GUSAU)" },
  { code: "21/01/07/006", lgaId: "21/01", wardId: "21/01/07", name: "RINI JIGA MAKERA OPEN SPACE" },
  { code: "21/01/08/001", lgaId: "21/01", wardId: "21/01/08", name: "OPEN SPACE ADARAWA I (ADARAWA I)" },
  { code: "21/01/08/002", lgaId: "21/01", wardId: "21/01/08", name: "OPEN SPACE ADARAWA II (ADARAWA II)" },
  { code: "21/01/08/003", lgaId: "21/01", wardId: "21/01/08", name: "OPEN SPACE FADA I (FADA I)" },
  { code: "21/01/08/004", lgaId: "21/01", wardId: "21/01/08", name: "OPEN SPACE FADA II (FADA II)" },
  { code: "21/01/08/005", lgaId: "21/01", wardId: "21/01/08", name: "OPEN SPACE FADA III (FADA III)" },
  { code: "21/01/08/006", lgaId: "21/01", wardId: "21/01/08", name: "OPEN SPACE KAURA FILI (KAURA FILI)" },
  { code: "21/01/08/007", lgaId: "21/01", wardId: "21/01/08", name: "OPEN SPACE RINI (RINI)" },
  { code: "21/01/09/001", lgaId: "21/01", wardId: "21/01/09", name: "MODEL PRIMARY SCHOOL RAFIN MUDI (RAFIN MUDI)" },
  { code: "21/01/09/002", lgaId: "21/01", wardId: "21/01/09", name: "MODEL PRIMARY SCHOOL UNGUWAR ALU DAN FILI (UNGUWAR ALU DANFILI)" },
  { code: "21/01/09/003", lgaId: "21/01", wardId: "21/01/09", name: "MODEL PRIMARY SCHOOL UNGUWAR AMADU (UNGUWAR AMADU)" },
  { code: "21/01/09/004", lgaId: "21/01", wardId: "21/01/09", name: "OPEN SPACE OPPOSITE MARKET UNGUWAR BASHARU (UNGUWAR BASHARU)" },
  { code: "21/01/09/005", lgaId: "21/01", wardId: "21/01/09", name: "MODEL PRIMARY SCHOOL UNGUWAR GALADIMA (UNGUWAR GALADIMA)" },
  { code: "21/01/09/006", lgaId: "21/01", wardId: "21/01/09", name: "MODEL PRIMARY SCHOOL UNGUWAR LAWAL DAN FILI (UNGUWAR LAWAL DANFILI)" },
  { code: "21/01/09/007", lgaId: "21/01", wardId: "21/01/09", name: "FADAMA OPEN SPACE" },
  { code: "21/01/10/001", lgaId: "21/01", wardId: "21/01/10", name: "MODEL PRIMARY SCHOOL DAKALA (DAKALA)" },
  { code: "21/01/10/002", lgaId: "21/01", wardId: "21/01/10", name: "MODEL PRIMARY SCHOOL GWAMBALI (GWAMBALI)" },
  { code: "21/01/10/003", lgaId: "21/01", wardId: "21/01/10", name: "MODEL PRIMARY SCHOOL DAN FILI (DANFILI)" },
  { code: "21/01/10/004", lgaId: "21/01", wardId: "21/01/10", name: "OPEN SPACE KYATAKU (KYATAKU)" },
  { code: "21/01/10/005", lgaId: "21/01", wardId: "21/01/10", name: "OPEN SPACE LUNGUN BULA (LUNGUN BULA)" },
  { code: "21/01/10/006", lgaId: "21/01", wardId: "21/01/10", name: "MODEL PRIMARY SCHOOL MAR MARO (MARMARO)" },
  { code: "21/01/10/007", lgaId: "21/01", wardId: "21/01/10", name: "GIDAN RUWA DAKALA" },
  { code: "21/01/10/008", lgaId: "21/01", wardId: "21/01/10", name: "SABIYAL MODEL PRIMARY SCHOOL" },
  { code: "21/02/01/001", lgaId: "21/02", wardId: "21/02/01", name: "ASARARA PRIMARY SCHOOL (ASAKARA )" },
  { code: "21/02/01/002", lgaId: "21/02", wardId: "21/02/01", name: "NIZZAMIYYA PRIMARY SCHOOL BUI (BIU SABON ZAMA )" },
  { code: "21/02/01/003", lgaId: "21/02", wardId: "21/02/01", name: "BUI SABON GARI (BIU S/GARI )" },
  { code: "21/02/01/004", lgaId: "21/02", wardId: "21/02/01", name: "BUI MODEL PRIMARY SCHOOL (TUNGAR LABBO)" },
  { code: "21/02/01/005", lgaId: "21/02", wardId: "21/02/01", name: "BAGGO PRIMARY SCHOOL (BAGGO)" },
  { code: "21/02/01/006", lgaId: "21/02", wardId: "21/02/01", name: "DANGONGORA PRIMARY SCHOOL (DANGONGORA)" },
  { code: "21/02/01/007", lgaId: "21/02", wardId: "21/02/01", name: "TINTIMI PRIMARY SCHOOL (GALEWA TINTIMI )" },
  { code: "21/02/01/008", lgaId: "21/02", wardId: "21/02/01", name: "GIGANI PRIMARY SCHOOL (GIGANI )" },
  { code: "21/02/01/009", lgaId: "21/02", wardId: "21/02/01", name: "HIKIMAWA PRIMARY SCHOOL (HIKIMAWA)" },
  { code: "21/02/01/010", lgaId: "21/02", wardId: "21/02/01", name: "KWAKWARE PRIMARY SCHOOL (KWAKWARE)" },
  { code: "21/02/01/011", lgaId: "21/02", wardId: "21/02/01", name: "OPEN SPACE (KURFAYAWA)" },
  { code: "21/02/01/012", lgaId: "21/02", wardId: "21/02/01", name: "MAMUNU PRIMARY SCHOOL (MAMUNU BARE BARI)" },
  { code: "21/02/01/013", lgaId: "21/02", wardId: "21/02/01", name: "MAKANGARA PRIMARY SCHOOL (MAKANGARA)" },
  { code: "21/02/01/014", lgaId: "21/02", wardId: "21/02/01", name: "MAJE PRIMARY SCHOOL (MAJE KUKA)" },
  { code: "21/02/01/015", lgaId: "21/02", wardId: "21/02/01", name: "TASHAR ISAKA PRIMARY SCHOOL (TASHAR ISAKA)" },
  { code: "21/02/01/016", lgaId: "21/02", wardId: "21/02/01", name: "TAGO PRIMARY SCHOOL (TAGO )" },
  { code: "21/02/01/017", lgaId: "21/02", wardId: "21/02/01", name: "U/BOKA PRIMARY SCHOOL (U/BOKA)" },
  { code: "21/02/01/018", lgaId: "21/02", wardId: "21/02/01", name: "U/TSOHO PROMARY SCHOOL (U/TSOHO)" },
  { code: "21/02/01/019", lgaId: "21/02", wardId: "21/02/01", name: "OPEN SPACE (TAGO ILLELA)" },
  { code: "21/02/01/020", lgaId: "21/02", wardId: "21/02/01", name: "TUNGAR NOMA PRI. SCH." },
  { code: "21/02/01/021", lgaId: "21/02", wardId: "21/02/01", name: "ASIBITIN GARIN MAMUNU" },
  { code: "21/02/01/022", lgaId: "21/02", wardId: "21/02/01", name: "ASIBITIN GARIN BUI" },
  { code: "21/02/01/023", lgaId: "21/02", wardId: "21/02/01", name: "BUI SECONDARY SCH." },
  { code: "21/02/02/001", lgaId: "21/02", wardId: "21/02/02", name: "CHIBIKE BABBA PRIMARY SCHOOL (CHIBIKE BABBA)" },
  { code: "21/02/02/002", lgaId: "21/02", wardId: "21/02/02", name: "CHIBIKE PRIMARY SCHOOL (CHIBIKE ILLELA)" },
  { code: "21/02/02/003", lgaId: "21/02", wardId: "21/02/02", name: "DOGONDAJI PRIMARY SCHOOL (DOGON DAJI )" },
  { code: "21/02/02/004", lgaId: "21/02", wardId: "21/02/02", name: "FAWANGU PRIMARY SCHOOL (FAWANGU )" },
  { code: "21/02/02/005", lgaId: "21/02", wardId: "21/02/02", name: "FARSANGU PRIMARY SCHOOL (FARSANGU )" },
  { code: "21/02/02/006", lgaId: "21/02", wardId: "21/02/02", name: "MARAKE PRIMARY SCHOOL (MARAKE)" },
  { code: "21/02/02/007", lgaId: "21/02", wardId: "21/02/02", name: "RAMBA PRIMARY SCHOOL (RAMBA MAMMAN)" },
  { code: "21/02/02/008", lgaId: "21/02", wardId: "21/02/02", name: "TURMIN DUTSE PRIMARY SCHOOL (TURMIN DUTSE)" },
  { code: "21/02/02/009", lgaId: "21/02", wardId: "21/02/02", name: "UNGUWAR MUZA PRIMARY SCHOOL (U/MUZA)" },
  { code: "21/02/02/010", lgaId: "21/02", wardId: "21/02/02", name: "KOHOBI PRIMARY SCHOOL (U/ZARMAKWAI)" },
  { code: "21/02/02/011", lgaId: "21/02", wardId: "21/02/02", name: "ERI PRIMARY SCHOOL (ERI)" },
  { code: "21/02/02/012", lgaId: "21/02", wardId: "21/02/02", name: "UNGUWAR CHUFA PRI. SCH." },
  { code: "21/02/03/001", lgaId: "21/02", wardId: "21/02/03", name: "BACHAKA PRIMARY SCHOOL (BACHAKA I )" },
  { code: "21/02/03/002", lgaId: "21/02", wardId: "21/02/03", name: "BOTAWA PRIMARY SCHOOL (BOTAWA)" },
  { code: "21/02/03/003", lgaId: "21/02", wardId: "21/02/03", name: "AREA EDUCATION OFFICE (BACHAKA II)" },
  { code: "21/02/03/004", lgaId: "21/02", wardId: "21/02/03", name: "BINGEL PRIMARY SCHOOL (BINGEL )" },
  { code: "21/02/03/005", lgaId: "21/02", wardId: "21/02/03", name: "OPEN SPACE (DUKKI SAKKWABE)" },
  { code: "21/02/03/006", lgaId: "21/02", wardId: "21/02/03", name: "GAMUZZAH PRIMARY SCHOOL (GAMUZZAH)" },
  { code: "21/02/03/007", lgaId: "21/02", wardId: "21/02/03", name: "ASIBITI (GWARMAI)" },
  { code: "21/02/03/008", lgaId: "21/02", wardId: "21/02/03", name: "JAJA PRIMARY SCHOOL (JAJA)" },
  { code: "21/02/03/009", lgaId: "21/02", wardId: "21/02/03", name: "ASIBITI (KWAKWAREN GAMUZZA)" },
  { code: "21/02/03/010", lgaId: "21/02", wardId: "21/02/03", name: "MAFASKARA PRIMARY SCHOOL (MAFASKARA B )" },
  { code: "21/02/03/011", lgaId: "21/02", wardId: "21/02/03", name: "JARKUKA PRIMARY SCHOOL (JARKUKA)" },
  { code: "21/02/03/012", lgaId: "21/02", wardId: "21/02/03", name: "SAKWABE PRIMARY SCHOOL (SAKWABE)" },
  { code: "21/02/03/013", lgaId: "21/02", wardId: "21/02/03", name: "DAURA PRIMARY SCHOOL (S/GARIN DAURA)" },
  { code: "21/02/03/014", lgaId: "21/02", wardId: "21/02/03", name: "TULLUWA NPRIMARY SCHOOL (TULLUWA)" },
  { code: "21/02/03/015", lgaId: "21/02", wardId: "21/02/03", name: "ASIBITIN JARKUKA (TSAMIYAR JARKUKA 'A')" },
  { code: "21/02/03/016", lgaId: "21/02", wardId: "21/02/03", name: "GIDAN RUWA (TSAMIYAR JARKUKA 'B')" },
  { code: "21/02/03/017", lgaId: "21/02", wardId: "21/02/03", name: "TUNGAR SARKI PRIMARY SCHOOL (TUNGAR SARKI )" },
  { code: "21/02/03/018", lgaId: "21/02", wardId: "21/02/03", name: "ZAWAINI PRIMARY SCHOOL (ZAWAINI )" },
  { code: "21/02/03/019", lgaId: "21/02", wardId: "21/02/03", name: "DOGON DAJI PRIMARY SCHOOL (DOGON DAJI )" },
  { code: "21/02/03/020", lgaId: "21/02", wardId: "21/02/03", name: "TUNGAR TURBA PRIMARY SCHOOL (TUNGAR TURBA)" },
  { code: "21/02/03/021", lgaId: "21/02", wardId: "21/02/03", name: "DANYEKU PRIMARY SCHOOL (DANYEKU)" },
  { code: "21/02/03/022", lgaId: "21/02", wardId: "21/02/03", name: "UNGUWAR SAGWARE" },
  { code: "21/02/03/023", lgaId: "21/02", wardId: "21/02/03", name: "DAURA OPEN SPACE" },
  { code: "21/02/03/024", lgaId: "21/02", wardId: "21/02/03", name: "VIDEO CENTER BACHAKA" },
  { code: "21/02/03/025", lgaId: "21/02", wardId: "21/02/03", name: "BACHAKA PRI. SCH." },
  { code: "21/02/04/001", lgaId: "21/02", wardId: "21/02/04", name: "G/DIKKO PRIMARY SCHOOL (G/DIKKO)" },
  { code: "21/02/04/002", lgaId: "21/02", wardId: "21/02/04", name: "GUBAWA PRIMARY SCHOOL (GUBAWA )" },
  { code: "21/02/04/003", lgaId: "21/02", wardId: "21/02/04", name: "LADARI PRIMARY SCHOOL (LANDARI)" },
  { code: "21/02/04/004", lgaId: "21/02", wardId: "21/02/04", name: "U/MAURI PRIMARY SCHOOL (U/MAURI)" },
  { code: "21/02/04/005", lgaId: "21/02", wardId: "21/02/04", name: "U/MAIGIDA PRIMARY SCHOOL (U/MAIGIDA)" },
  { code: "21/02/04/006", lgaId: "21/02", wardId: "21/02/04", name: "ZAMAWA PRIMARY SCHOOL (ZAMAWA)" },
  { code: "21/02/04/007", lgaId: "21/02", wardId: "21/02/04", name: "UNGUWAR TUWO PRI. SCH." },
  { code: "21/02/04/008", lgaId: "21/02", wardId: "21/02/04", name: "TILA PRI. SCH." },
  { code: "21/02/04/009", lgaId: "21/02", wardId: "21/02/04", name: "GIDAN RUWA UNGUWAR SARKI" },
  { code: "21/02/05/001", lgaId: "21/02", wardId: "21/02/05", name: "DALIJAN PRIMARY SCHOOL (DALIJAN )" },
  { code: "21/02/05/002", lgaId: "21/02", wardId: "21/02/05", name: "FALDE PRIMARY SCHOOL (FALDE 'A')" },
  { code: "21/02/05/003", lgaId: "21/02", wardId: "21/02/05", name: "U/IMANNA PRIMARY SCHOOL (FALDE 'B')" },
  { code: "21/02/05/004", lgaId: "21/02", wardId: "21/02/05", name: "GIDDARE PRIMARY SCHOOL (GIDDARE)" },
  { code: "21/02/05/005", lgaId: "21/02", wardId: "21/02/05", name: "GORUN GORA PRIMARY SCHOOL (GORUN GORA)" },
  { code: "21/02/05/006", lgaId: "21/02", wardId: "21/02/05", name: "SHALWAI PRIMARY SCHOOL (SHALWAI )" },
  { code: "21/02/05/007", lgaId: "21/02", wardId: "21/02/05", name: "UNGUWAR BARO PRI. SCH." },
  { code: "21/02/05/008", lgaId: "21/02", wardId: "21/02/05", name: "PHC FALDE" },
  { code: "21/02/06/001", lgaId: "21/02", wardId: "21/02/06", name: "ALJANAR BAIDU PRIMARY SCHOOL (ALJANAR BAIDU)" },
  { code: "21/02/06/002", lgaId: "21/02", wardId: "21/02/06", name: "FESKE BABBA PRIMARY SCHOOL (FESKE BABBA )" },
  { code: "21/02/06/003", lgaId: "21/02", wardId: "21/02/06", name: "ZABARMA PRIMARY SCHOOL (GUMUNDE II)" },
  { code: "21/02/06/004", lgaId: "21/02", wardId: "21/02/06", name: "GANZA PRIMARY SCHOOL (GANZA)" },
  { code: "21/02/06/005", lgaId: "21/02", wardId: "21/02/06", name: "JAFFEJI PRIMARY SCHOOL (JAFFEJI)" },
  { code: "21/02/06/006", lgaId: "21/02", wardId: "21/02/06", name: "FESKE TUDU PRIMARY SCHOOL (FESKE TUDU 'A')" },
  { code: "21/02/06/007", lgaId: "21/02", wardId: "21/02/06", name: "FESKE TUDU PRIMARY SCHOOL (FESKE TUDU 'B')" },
  { code: "21/02/06/008", lgaId: "21/02", wardId: "21/02/06", name: "YAGWANDI PRIMARY SCHOOL (YAGWANDI )" },
  { code: "21/02/06/009", lgaId: "21/02", wardId: "21/02/06", name: "MATSERI PRIMARY SCHOOL (MATSERI )" },
  { code: "21/02/06/010", lgaId: "21/02", wardId: "21/02/06", name: "KURI BABBA ASIBITI (KURI BABBA)" },
  { code: "21/02/06/011", lgaId: "21/02", wardId: "21/02/06", name: "AMAGORO PRIMARY SCHOOL (AMAGORO)" },
  { code: "21/02/06/012", lgaId: "21/02", wardId: "21/02/06", name: "OPEN SPACE KWALAYE KAMFANI" },
  { code: "21/02/06/013", lgaId: "21/02", wardId: "21/02/06", name: "TUBOWA PRI. SCH." },
  { code: "21/02/06/014", lgaId: "21/02", wardId: "21/02/06", name: "EDUCATION AREA OFFICE AMAGORO" },
  { code: "21/02/06/015", lgaId: "21/02", wardId: "21/02/06", name: "AMAGORO PRIMARY SCHOOL II" },
  { code: "21/02/06/016", lgaId: "21/02", wardId: "21/02/06", name: "KORAGE PRI. SCH." },
  { code: "21/02/06/017", lgaId: "21/02", wardId: "21/02/06", name: "UNGUWAR SAWANI PRI. SCH." },
  { code: "21/02/06/018", lgaId: "21/02", wardId: "21/02/06", name: "TSULAWA PRI. SCH." },
  { code: "21/02/07/001", lgaId: "21/02", wardId: "21/02/07", name: "ADAKAKA PRIMARY SCHOOL (ADAKAKA)" },
  { code: "21/02/07/002", lgaId: "21/02", wardId: "21/02/07", name: "DUMBUGAJI PRIMARY SCHOOL (DUMBUGAJI)" },
  { code: "21/02/07/003", lgaId: "21/02", wardId: "21/02/07", name: "GUMKI PRIMARY SCHOOL (GUMKI)" },
  { code: "21/02/07/004", lgaId: "21/02", wardId: "21/02/07", name: "GORUN ANGO ASIBITI (GORUN ANGO)" },
  { code: "21/02/07/005", lgaId: "21/02", wardId: "21/02/07", name: "GUMUNDAI PRIMARY SCHOOL (GUMUNDAI)" },
  { code: "21/02/07/006", lgaId: "21/02", wardId: "21/02/07", name: "INTALI PRIMARY SCHOOL (INTALI)" },
  { code: "21/02/07/007", lgaId: "21/02", wardId: "21/02/07", name: "KUNCIN BABA PRIMARY PRIMARY SCHOOL (KUNCHIN BABA)" },
  { code: "21/02/07/008", lgaId: "21/02", wardId: "21/02/07", name: "KUKAR MAI FULANI PRIMARY SCHOOL (KUKAR MAI FULANI)" },
  { code: "21/02/07/009", lgaId: "21/02", wardId: "21/02/07", name: "RAFIN TSAKA PRIMARY SCHOOL (RAFIN TSAKA)" },
  { code: "21/02/07/010", lgaId: "21/02", wardId: "21/02/07", name: "UNGUWAR KOLO PRIMARY SCHOOL (S/U/MUZA)" },
  { code: "21/02/07/011", lgaId: "21/02", wardId: "21/02/07", name: "SHIKO PRIMARY SCHOOL (SHIKO)" },
  { code: "21/02/07/012", lgaId: "21/02", wardId: "21/02/07", name: "SHAKALA PRIMARY SCHOOL (SHAKALAR BUBE)" },
  { code: "21/02/07/013", lgaId: "21/02", wardId: "21/02/07", name: "TUNGAR SULE PRIMARY SCHOOL (TUNGAR SULE)" },
  { code: "21/02/07/014", lgaId: "21/02", wardId: "21/02/07", name: "UNGUWAR MANOMI PRIMARY SCHOOL (U/KATA)" },
  { code: "21/02/07/015", lgaId: "21/02", wardId: "21/02/07", name: "UNGUWAR GOJE PRIMARY SCHOOL (U/GOJE)" },
  { code: "21/02/07/016", lgaId: "21/02", wardId: "21/02/07", name: "KUNDUDA PRIMARY SCHOOL (U/KUNDUDA)" },
  { code: "21/02/07/017", lgaId: "21/02", wardId: "21/02/07", name: "UNGUWAR GYARGU PRIMARY SCHOOL (U/GYARGU)" },
  { code: "21/02/07/018", lgaId: "21/02", wardId: "21/02/07", name: "GORU PRIMARY SCHOOL (U/DANMARKE)" },
  { code: "21/02/07/019", lgaId: "21/02", wardId: "21/02/07", name: "UNGUWAR MATO PRIMARY SCHOOL (U/MATO)" },
  { code: "21/02/07/020", lgaId: "21/02", wardId: "21/02/07", name: "OPEN SPACE (GORUN WOWO)" },
  { code: "21/02/07/021", lgaId: "21/02", wardId: "21/02/07", name: "GORUN ANGO PHC" },
  { code: "21/02/07/022", lgaId: "21/02", wardId: "21/02/07", name: "RAFIN TSAKA PHC" },
  { code: "21/02/07/023", lgaId: "21/02", wardId: "21/02/07", name: "PHC GUMKI" },
  { code: "21/02/07/024", lgaId: "21/02", wardId: "21/02/07", name: "PRIMARY HEALTH CARE GUMUNDAI" },
  { code: "21/02/07/025", lgaId: "21/02", wardId: "21/02/07", name: "RAYA PRIMARY SCH." },
  { code: "21/02/08/001", lgaId: "21/02", wardId: "21/02/08", name: "ASIBITI GARI (ASIBITI GARI 'A')" },
  { code: "21/02/08/002", lgaId: "21/02", wardId: "21/02/08", name: "MAGISTRATE COURT (ASIBITI GARI 'B')" },
  { code: "21/02/08/003", lgaId: "21/02", wardId: "21/02/08", name: "BARAYA PRIMARY SCHOOL (BARAYA)" },
  { code: "21/02/08/004", lgaId: "21/02", wardId: "21/02/08", name: "FANFON KULLI (G/MAI KANGIWA 'A')" },
  { code: "21/02/08/005", lgaId: "21/02", wardId: "21/02/08", name: "GIDAN NAMA (G/MAI KANGIWA 'B')" },
  { code: "21/02/08/006", lgaId: "21/02", wardId: "21/02/08", name: "GADANGA PRIMARY SCHOOL (GADANGA)" },
  { code: "21/02/08/007", lgaId: "21/02", wardId: "21/02/08", name: "HODI MODEL PRIMARY SCHOOL (HODI MODEL PRIMARY SCHOOL B)" },
  { code: "21/02/08/008", lgaId: "21/02", wardId: "21/02/08", name: "KWALAYE PRIMARY SCHOOL (KWALYE)" },
  { code: "21/02/08/009", lgaId: "21/02", wardId: "21/02/08", name: "ZANGO NIZZAMIYYA PRIMARY SCHOOL (KARA)" },
  { code: "21/02/08/010", lgaId: "21/02", wardId: "21/02/08", name: "AREA COURT KANGIWA (KOTU )" },
  { code: "21/02/08/011", lgaId: "21/02", wardId: "21/02/08", name: "ZANGO NURSERY SCHOOL (MAKARANTA GARI 'A')" },
  { code: "21/02/08/012", lgaId: "21/02", wardId: "21/02/08", name: "ALUNGWAJE MODEL PRIMARY SCHOOL (MAKARANTA GARI 'B')" },
  { code: "21/02/08/013", lgaId: "21/02", wardId: "21/02/08", name: "HODI MODEL PRIMARY SCHOOL (RIJIYAR KUKA)" },
  { code: "21/02/08/014", lgaId: "21/02", wardId: "21/02/08", name: "MULGU PRIMARY SCHOOL (MULGU)" },
  { code: "21/02/08/015", lgaId: "21/02", wardId: "21/02/08", name: "ALUN GWAJE MODEL PRIMARY SCHOOL II" },
  { code: "21/02/08/016", lgaId: "21/02", wardId: "21/02/08", name: "GIDAN WAYA" },
  { code: "21/02/08/017", lgaId: "21/02", wardId: "21/02/08", name: "WORKS KANGIWA" },
  { code: "21/02/08/018", lgaId: "21/02", wardId: "21/02/08", name: "WORKS KANGIWA B" },
  { code: "21/02/08/019", lgaId: "21/02", wardId: "21/02/08", name: "YAR ERI PRI. SCH." },
  { code: "21/02/08/020", lgaId: "21/02", wardId: "21/02/08", name: "L.G.E.A KANGIWA" },
  { code: "21/02/08/021", lgaId: "21/02", wardId: "21/02/08", name: "HODI MODEL PRIMARY SCHOOL II" },
  { code: "21/02/08/022", lgaId: "21/02", wardId: "21/02/08", name: "RIJIYAR KUKA HODI MODEL PRIMARY SCHOOL II" },
  { code: "21/02/08/023", lgaId: "21/02", wardId: "21/02/08", name: "AREA COURT B. KANGIWA" },
  { code: "21/02/08/024", lgaId: "21/02", wardId: "21/02/08", name: "VETERINARY OFFICE" },
  { code: "21/02/08/025", lgaId: "21/02", wardId: "21/02/08", name: "ZANGO SULE PRI. SCH." },
  { code: "21/02/08/026", lgaId: "21/02", wardId: "21/02/08", name: "MCH KANGIWA" },
  { code: "21/02/08/027", lgaId: "21/02", wardId: "21/02/08", name: "MAGISTRATE COURT" },
  { code: "21/02/08/028", lgaId: "21/02", wardId: "21/02/08", name: "FAMFON BURU HANDA" },
  { code: "21/02/08/029", lgaId: "21/02", wardId: "21/02/08", name: "POST OFFICE KANGIWA" },
  { code: "21/02/08/030", lgaId: "21/02", wardId: "21/02/08", name: "ZUKUKU OVERHEAD TANK" },
  { code: "21/02/08/031", lgaId: "21/02", wardId: "21/02/08", name: "KURI MARINA" },
  { code: "21/02/09/001", lgaId: "21/02", wardId: "21/02/09", name: "DANGANDU PRIMARY SCHOOL (DANGANDU)" },
  { code: "21/02/09/002", lgaId: "21/02", wardId: "21/02/09", name: "OPEN SPACE (DALUWA)" },
  { code: "21/02/09/003", lgaId: "21/02", wardId: "21/02/09", name: "KYADA PRIMARY SCHOOL (KYADA)" },
  { code: "21/02/09/004", lgaId: "21/02", wardId: "21/02/09", name: "LAIMA PRIMARY SCHOOL (LAIMA 'A')" },
  { code: "21/02/09/005", lgaId: "21/02", wardId: "21/02/09", name: "ASIBITI LAIMA (LAIMA 'B')" },
  { code: "21/02/09/006", lgaId: "21/02", wardId: "21/02/09", name: "MADAMFARA PRIMARY SCHOOL (MADAMFARA YAMMA)" },
  { code: "21/02/09/007", lgaId: "21/02", wardId: "21/02/09", name: "ASIBITI MADAMFARA (MADAMFARA GABAS)" },
  { code: "21/02/09/008", lgaId: "21/02", wardId: "21/02/09", name: "SANGELA PRIMARY SCHOOL (SANGELA)" },
  { code: "21/02/09/009", lgaId: "21/02", wardId: "21/02/09", name: "TSAMIYA PRIMARY SCHOOL (TSAMIYAR DAJI )" },
  { code: "21/02/09/010", lgaId: "21/02", wardId: "21/02/09", name: "TUNLUN DABAGA PRIMARY SCHOOL (TUNLUN DABAGA)" },
  { code: "21/02/09/011", lgaId: "21/02", wardId: "21/02/09", name: "MAITSAIDA PRIMARY SCHOOL (MAITSAIDA)" },
  { code: "21/02/09/012", lgaId: "21/02", wardId: "21/02/09", name: "AWASHAKA PRIMARY SCHOOL (AWASHAKA)" },
  { code: "21/02/09/013", lgaId: "21/02", wardId: "21/02/09", name: "HUDUSSU PRIMARY SCHOOL (HUDUSSU)" },
  { code: "21/02/09/014", lgaId: "21/02", wardId: "21/02/09", name: "RIMAU PRIMARY SCHOOL (RIMAU)" },
  { code: "21/02/09/015", lgaId: "21/02", wardId: "21/02/09", name: "MASAMAR GOJE PRIMARY SCHOOL (MASAMA GOJE )" },
  { code: "21/02/09/016", lgaId: "21/02", wardId: "21/02/09", name: "OPEN SPACE (U/CHIFFA)" },
  { code: "21/02/09/017", lgaId: "21/02", wardId: "21/02/09", name: "KARE PRIMARY SCHOOL (S/KARE GABAS I)" },
  { code: "21/02/09/018", lgaId: "21/02", wardId: "21/02/09", name: "ASIBITI KARE (S/KARE GABAS II)" },
  { code: "21/02/09/019", lgaId: "21/02", wardId: "21/02/09", name: "KUKOKI PRI. SCH." },
  { code: "21/02/09/020", lgaId: "21/02", wardId: "21/02/09", name: "ILLELA WATER TANK" },
  { code: "21/02/09/021", lgaId: "21/02", wardId: "21/02/09", name: "PHC AWASHAKA" },
  { code: "21/02/09/022", lgaId: "21/02", wardId: "21/02/09", name: "FAMFON SABON GARIN MADAMFARA" },
  { code: "21/02/09/023", lgaId: "21/02", wardId: "21/02/09", name: "LAIMA FAMFON KUDU" },
  { code: "21/02/10/001", lgaId: "21/02", wardId: "21/02/10", name: "ADIGARI PRIMARY SCHOOL (ADIGARI)" },
  { code: "21/02/10/002", lgaId: "21/02", wardId: "21/02/10", name: "OPEN SPACE (ASAUKAKA )" },
  { code: "21/02/10/003", lgaId: "21/02", wardId: "21/02/10", name: "BAGIZAH PRIMARY SCHOOL (BAGIZAH)" },
  { code: "21/02/10/004", lgaId: "21/02", wardId: "21/02/10", name: "ASIBTI BANIZUMBU (BANI ZUMBU )" },
  { code: "21/02/10/005", lgaId: "21/02", wardId: "21/02/10", name: "FAKARAR ANTARU PRIMARY SCHOOL (FAKARAR ANTARU)" },
  { code: "21/02/10/006", lgaId: "21/02", wardId: "21/02/10", name: "GORU PRIMARY SCHOOL (GORU)" },
  { code: "21/02/10/007", lgaId: "21/02", wardId: "21/02/10", name: "KUKA BAKWAI PRIMARY SCHOOL (KUKA BAKWAI)" },
  { code: "21/02/10/008", lgaId: "21/02", wardId: "21/02/10", name: "KALGO PRIMARY SCHOOL (TUNGSR KALGO)" },
  { code: "21/02/10/009", lgaId: "21/02", wardId: "21/02/10", name: "KWAKWARE PRIMARY SCHOOL (KWAKWARE )" },
  { code: "21/02/10/010", lgaId: "21/02", wardId: "21/02/10", name: "ASIBITIN RAUSAR LIMAN (RAUSAR LIMAN)" },
  { code: "21/02/10/011", lgaId: "21/02", wardId: "21/02/10", name: "SARKA PRIMARY SCHOOL (T/WADA SARKA )" },
  { code: "21/02/10/012", lgaId: "21/02", wardId: "21/02/10", name: "OPEN SPACE (TULLUN BORI)" },
  { code: "21/02/10/013", lgaId: "21/02", wardId: "21/02/10", name: "OPEN SPACE (U/BOKA)" },
  { code: "21/02/10/014", lgaId: "21/02", wardId: "21/02/10", name: "ZAGABU PRIMARY SCHOOL (ZAGABU )" },
  { code: "21/02/10/015", lgaId: "21/02", wardId: "21/02/10", name: "K/MAIMAIKI PRIMARY SCHOOL (K/MAIMAIKI)" },
  { code: "21/02/10/016", lgaId: "21/02", wardId: "21/02/10", name: "FAMFON SARKA DAN TSOHO" },
  { code: "21/02/10/017", lgaId: "21/02", wardId: "21/02/10", name: "KWAKWARE ASIBITI" },
  { code: "21/02/10/018", lgaId: "21/02", wardId: "21/02/10", name: "ASIBITIN GORU" },
  { code: "21/02/10/019", lgaId: "21/02", wardId: "21/02/10", name: "ASIBITIN ZAGABU" },
  { code: "21/02/10/020", lgaId: "21/02", wardId: "21/02/10", name: "ILLELAR BAGIZAH BOREHOLE" },
  { code: "21/02/11/001", lgaId: "21/02", wardId: "21/02/11", name: "ASIBITI DAGWBRO (DAGWABRON NOMAU)" },
  { code: "21/02/11/002", lgaId: "21/02", wardId: "21/02/11", name: "DUKKI PRIMARY SCHOOL (DUKKI BABBA)" },
  { code: "21/02/11/003", lgaId: "21/02", wardId: "21/02/11", name: "GWAMBARA PRIMARY SCHOOL (GWAMBARA)" },
  { code: "21/02/11/004", lgaId: "21/02", wardId: "21/02/11", name: "GANDUN WALA PRIMARY SCHOOL (GANDUN WALA I)" },
  { code: "21/02/11/005", lgaId: "21/02", wardId: "21/02/11", name: "ASIBITI GANDUN WALA (GANDUN WALA II)" },
  { code: "21/02/11/006", lgaId: "21/02", wardId: "21/02/11", name: "KWANAWA PRIMARY SCHOOL (KWANAWA)" },
  { code: "21/02/11/007", lgaId: "21/02", wardId: "21/02/11", name: "KAMZO PRIMARY SCHOOL (KAMZON BOZARI )" },
  { code: "21/02/11/008", lgaId: "21/02", wardId: "21/02/11", name: "MAIKALI PRIMARY SCHOOL (MAIKALI)" },
  { code: "21/02/11/009", lgaId: "21/02", wardId: "21/02/11", name: "MATANKARI PRIMARY SCHOOL (MATANKARI)" },
  { code: "21/02/11/010", lgaId: "21/02", wardId: "21/02/11", name: "GIDAN RUWA (MAJE TUDU)" },
  { code: "21/02/11/011", lgaId: "21/02", wardId: "21/02/11", name: "MAIDOKA PRIMARY SCHOOL (S/GARIN YELDU \\A\\\"\\\")\\\"\"" },
  { code: "21/02/11/012", lgaId: "21/02", wardId: "21/02/11", name: "GIDAN GANYE YELDU (S/GARIN YELDU \\B\\\"\\\")\\\"\"" },
  { code: "21/02/11/013", lgaId: "21/02", wardId: "21/02/11", name: "U/KIBIYA PRIMARY SCHOOL (U/KIBIYA YELDU)" },
  { code: "21/02/11/014", lgaId: "21/02", wardId: "21/02/11", name: "OPEN SPACE (MAIGAZARI)" },
  { code: "21/02/11/015", lgaId: "21/02", wardId: "21/02/11", name: "LOCAL GOVT. SECRETARIAT (YELDU AREWA)" },
  { code: "21/02/11/016", lgaId: "21/02", wardId: "21/02/11", name: "ASIBITIN GANDUN WALA" },
  { code: "21/02/11/017", lgaId: "21/02", wardId: "21/02/11", name: "MAIDOKA SABON GARIN C" },
  { code: "21/02/11/018", lgaId: "21/02", wardId: "21/02/11", name: "TULLUJE PRIMARY SCHOOL" },
  { code: "21/02/11/019", lgaId: "21/02", wardId: "21/02/11", name: "SABON GARIN YELDU C" },
  { code: "21/02/11/020", lgaId: "21/02", wardId: "21/02/11", name: "TSOHUWAR ASIBITI YELDU" },
  { code: "21/03/01/001", lgaId: "21/03", wardId: "21/03/01", name: "ALWASA MODEL PRIMARY SCHOOL" },
  { code: "21/03/01/002", lgaId: "21/03", wardId: "21/03/01", name: "U / ZUMARI" },
  { code: "21/03/01/003", lgaId: "21/03", wardId: "21/03/01", name: "UNG. MAIFATU" },
  { code: "21/03/01/004", lgaId: "21/03", wardId: "21/03/01", name: "TUNGAR MARINA" },
  { code: "21/03/01/005", lgaId: "21/03", wardId: "21/03/01", name: "TUNGAR RAFI" },
  { code: "21/03/01/006", lgaId: "21/03", wardId: "21/03/01", name: "UMMARA MAMUDA" },
  { code: "21/03/01/007", lgaId: "21/03", wardId: "21/03/01", name: "GOTOMO MAKWASHE" },
  { code: "21/03/01/008", lgaId: "21/03", wardId: "21/03/01", name: "GOTOMO MODEL PRIMARY SCHOOL" },
  { code: "21/03/01/009", lgaId: "21/03", wardId: "21/03/01", name: "INDIRE" },
  { code: "21/03/01/010", lgaId: "21/03", wardId: "21/03/01", name: "GWABARE" },
  { code: "21/03/01/011", lgaId: "21/03", wardId: "21/03/01", name: "DABIRE" },
  { code: "21/03/01/012", lgaId: "21/03", wardId: "21/03/01", name: "ALWASA YAMMA" },
  { code: "21/03/01/013", lgaId: "21/03", wardId: "21/03/01", name: "TUNGAR JATAU" },
  { code: "21/03/01/014", lgaId: "21/03", wardId: "21/03/01", name: "UNGUWAR GUJIYA" },
  { code: "21/03/01/015", lgaId: "21/03", wardId: "21/03/01", name: "JELANI UNASARA" },
  { code: "21/03/01/016", lgaId: "21/03", wardId: "21/03/01", name: "SABON GARIN TUNGAR MARINA" },
  { code: "21/03/01/017", lgaId: "21/03", wardId: "21/03/01", name: "BERE BOREHOLE" },
  { code: "21/03/01/018", lgaId: "21/03", wardId: "21/03/01", name: "TUNGAN RAFI DISPENSARY" },
  { code: "21/03/01/019", lgaId: "21/03", wardId: "21/03/01", name: "KWAMAS" },
  { code: "21/03/01/020", lgaId: "21/03", wardId: "21/03/01", name: "GWALGWARE" },
  { code: "21/03/01/021", lgaId: "21/03", wardId: "21/03/01", name: "GOTOMON SHEHU" },
  { code: "21/03/01/022", lgaId: "21/03", wardId: "21/03/01", name: "UNGUWAR BARE BARI" },
  { code: "21/03/01/023", lgaId: "21/03", wardId: "21/03/01", name: "J.S.S. GOTOMO" },
  { code: "21/03/01/024", lgaId: "21/03", wardId: "21/03/01", name: "SABON GARIN INDIRE" },
  { code: "21/03/01/025", lgaId: "21/03", wardId: "21/03/01", name: "RAWUYYA BOREHOLE" },
  { code: "21/03/01/026", lgaId: "21/03", wardId: "21/03/01", name: "SABON GARIN MAI JIRAGE" },
  { code: "21/03/02/001", lgaId: "21/03", wardId: "21/03/02", name: "MODEL PRIMARY SCHOOL DANKOJI I" },
  { code: "21/03/02/002", lgaId: "21/03", wardId: "21/03/02", name: "MODEL PRIMARY SCHOOL DANKOJI II" },
  { code: "21/03/02/003", lgaId: "21/03", wardId: "21/03/02", name: "GARKAR BARAYA" },
  { code: "21/03/02/004", lgaId: "21/03", wardId: "21/03/02", name: "KITARAWA" },
  { code: "21/03/02/005", lgaId: "21/03", wardId: "21/03/02", name: "GARKAR S/GOBIR" },
  { code: "21/03/02/006", lgaId: "21/03", wardId: "21/03/02", name: "MALLAMAWA" },
  { code: "21/03/02/007", lgaId: "21/03", wardId: "21/03/02", name: "GARKAR - DANKUMAJI" },
  { code: "21/03/02/008", lgaId: "21/03", wardId: "21/03/02", name: "GIDAN HOMA" },
  { code: "21/03/02/009", lgaId: "21/03", wardId: "21/03/02", name: "SABON GARI PRIMARY SCHOOL" },
  { code: "21/03/02/010", lgaId: "21/03", wardId: "21/03/02", name: "GARKAR SAGWARE" },
  { code: "21/03/02/011", lgaId: "21/03", wardId: "21/03/02", name: "DAN-MANGWARO" },
  { code: "21/03/02/012", lgaId: "21/03", wardId: "21/03/02", name: "KOFAR MAI-CHIBI" },
  { code: "21/03/02/013", lgaId: "21/03", wardId: "21/03/02", name: "KASUWAR- YAR-MAHAUTA" },
  { code: "21/03/02/014", lgaId: "21/03", wardId: "21/03/02", name: "GARKAR MALAN MAI GATARIN BAKI" },
  { code: "21/03/02/015", lgaId: "21/03", wardId: "21/03/02", name: "GARKAR MATUMBULI" },
  { code: "21/03/02/016", lgaId: "21/03", wardId: "21/03/02", name: "K/ MICHIBI /E O IBRAHIM" },
  { code: "21/03/02/017", lgaId: "21/03", wardId: "21/03/02", name: "KITARAWA /YAR'ADUA" },
  { code: "21/03/02/018", lgaId: "21/03", wardId: "21/03/02", name: "GIDAN DORAWA" },
  { code: "21/03/02/019", lgaId: "21/03", wardId: "21/03/02", name: "GARKAR JATAU 2 /HARUNA KWALE" },
  { code: "21/03/02/020", lgaId: "21/03", wardId: "21/03/02", name: "GARKAR MAISHIYA/GIDAN HOMA" },
  { code: "21/03/02/021", lgaId: "21/03", wardId: "21/03/02", name: "KOLAWA/DANKOJI" },
  { code: "21/03/02/022", lgaId: "21/03", wardId: "21/03/02", name: "GARKAR MOTA MAKERI" },
  { code: "21/03/02/023", lgaId: "21/03", wardId: "21/03/02", name: "DAGELAWA" },
  { code: "21/03/02/024", lgaId: "21/03", wardId: "21/03/02", name: "KABINO" },
  { code: "21/03/02/025", lgaId: "21/03", wardId: "21/03/02", name: "KARA/VETERINARY" },
  { code: "21/03/02/026", lgaId: "21/03", wardId: "21/03/02", name: "TSANGAYA PRIMARY SCHOOL" },
  { code: "21/03/03/001", lgaId: "21/03", wardId: "21/03/03", name: "FELANDE I" },
  { code: "21/03/03/002", lgaId: "21/03", wardId: "21/03/03", name: "FELANDE II" },
  { code: "21/03/03/003", lgaId: "21/03", wardId: "21/03/03", name: "SABON GARIN KADUBA" },
  { code: "21/03/03/004", lgaId: "21/03", wardId: "21/03/03", name: "DANKIRYA" },
  { code: "21/03/03/005", lgaId: "21/03", wardId: "21/03/03", name: "BORAYE" },
  { code: "21/03/03/006", lgaId: "21/03", wardId: "21/03/03", name: "JADA I AND II" },
  { code: "21/03/03/007", lgaId: "21/03", wardId: "21/03/03", name: "SABON GARIN BACHAKA" },
  { code: "21/03/03/008", lgaId: "21/03", wardId: "21/03/03", name: "FAKON SARKI" },
  { code: "21/03/03/009", lgaId: "21/03", wardId: "21/03/03", name: "TUNGAR NOMA" },
  { code: "21/03/03/010", lgaId: "21/03", wardId: "21/03/03", name: "TUNGAR KWALAMA" },
  { code: "21/03/03/011", lgaId: "21/03", wardId: "21/03/03", name: "KUKOKI" },
  { code: "21/03/03/012", lgaId: "21/03", wardId: "21/03/03", name: "KADUBBA HASSAN" },
  { code: "21/03/03/013", lgaId: "21/03", wardId: "21/03/03", name: "BELA" },
  { code: "21/03/03/014", lgaId: "21/03", wardId: "21/03/03", name: "UNGAWAR MALI" },
  { code: "21/03/03/015", lgaId: "21/03", wardId: "21/03/03", name: "TUNGAR MAIDAWA" },
  { code: "21/03/03/016", lgaId: "21/03", wardId: "21/03/03", name: "BACHAKA 1 BOREHOLE" },
  { code: "21/03/03/017", lgaId: "21/03", wardId: "21/03/03", name: "TASUNBULE" },
  { code: "21/03/03/018", lgaId: "21/03", wardId: "21/03/03", name: "FELANDE JSS" },
  { code: "21/03/03/019", lgaId: "21/03", wardId: "21/03/03", name: "UNGUWAR FURI OPEN SPACE" },
  { code: "21/03/03/020", lgaId: "21/03", wardId: "21/03/03", name: "SABON GARI TUNGA MAIDAWA" },
  { code: "21/03/03/021", lgaId: "21/03", wardId: "21/03/03", name: "UNWARA" },
  { code: "21/03/03/022", lgaId: "21/03", wardId: "21/03/03", name: "BADARIYA M.P.S" },
  { code: "21/03/04/001", lgaId: "21/03", wardId: "21/03/04", name: "OLD POST OFFICE" },
  { code: "21/03/04/002", lgaId: "21/03", wardId: "21/03/04", name: "BARIKIN GARI" },
  { code: "21/03/04/003", lgaId: "21/03", wardId: "21/03/04", name: "KABANCHI DISPLAY AREA" },
  { code: "21/03/04/004", lgaId: "21/03", wardId: "21/03/04", name: "MARINAR KAURA" },
  { code: "21/03/04/005", lgaId: "21/03", wardId: "21/03/04", name: "KOFAR TUDU" },
  { code: "21/03/04/006", lgaId: "21/03", wardId: "21/03/04", name: "FORESTRY I AREA" },
  { code: "21/03/04/007", lgaId: "21/03", wardId: "21/03/04", name: "BARIKIN GARI/ YAN LEMU" },
  { code: "21/03/04/008", lgaId: "21/03", wardId: "21/03/04", name: "MERAWA/RIJIYAR KUNGIYA" },
  { code: "21/03/04/009", lgaId: "21/03", wardId: "21/03/04", name: "MERAWA WURIYA" },
  { code: "21/03/04/010", lgaId: "21/03", wardId: "21/03/04", name: "YARI BAGAYA" },
  { code: "21/03/04/011", lgaId: "21/03", wardId: "21/03/04", name: "KOFAR TUDU / MERAWA" },
  { code: "21/03/04/012", lgaId: "21/03", wardId: "21/03/04", name: "MARINAR KAURA/ BAKIN RUWA" },
  { code: "21/03/04/013", lgaId: "21/03", wardId: "21/03/04", name: "BAKIN GARI 2/ GARKAR SARAKI" },
  { code: "21/03/04/014", lgaId: "21/03", wardId: "21/03/04", name: "KABANCHI/DAN DURUMI" },
  { code: "21/03/04/015", lgaId: "21/03", wardId: "21/03/04", name: "KANTA MUSEUM" },
  { code: "21/03/05/001", lgaId: "21/03", wardId: "21/03/05", name: "GULMA S.P.S. GULMA" },
  { code: "21/03/05/002", lgaId: "21/03", wardId: "21/03/05", name: "GULMA S. P. S. B." },
  { code: "21/03/05/003", lgaId: "21/03", wardId: "21/03/05", name: "MODACI" },
  { code: "21/03/05/004", lgaId: "21/03", wardId: "21/03/05", name: "DUTSI" },
  { code: "21/03/05/005", lgaId: "21/03", wardId: "21/03/05", name: "FANFO" },
  { code: "21/03/05/006", lgaId: "21/03", wardId: "21/03/05", name: "DAN RINI" },
  { code: "21/03/05/007", lgaId: "21/03", wardId: "21/03/05", name: "GARKAR KURNA" },
  { code: "21/03/05/008", lgaId: "21/03", wardId: "21/03/05", name: "GARKAR ADAMU" },
  { code: "21/03/05/009", lgaId: "21/03", wardId: "21/03/05", name: "ZAZZAGAWA ROAD" },
  { code: "21/03/05/010", lgaId: "21/03", wardId: "21/03/05", name: "SHIYAR ILLELA" },
  { code: "21/03/05/011", lgaId: "21/03", wardId: "21/03/05", name: "GARKAR AJIYA" },
  { code: "21/03/05/012", lgaId: "21/03", wardId: "21/03/05", name: "GARKAR BORE." },
  { code: "21/03/05/013", lgaId: "21/03", wardId: "21/03/05", name: "KALGAWA." },
  { code: "21/03/05/014", lgaId: "21/03", wardId: "21/03/05", name: "GORU." },
  { code: "21/03/05/015", lgaId: "21/03", wardId: "21/03/05", name: "MODACHI RIJIYA" },
  { code: "21/03/05/016", lgaId: "21/03", wardId: "21/03/05", name: "ZAWIYYA." },
  { code: "21/03/05/017", lgaId: "21/03", wardId: "21/03/05", name: "DAUSA." },
  { code: "21/03/05/018", lgaId: "21/03", wardId: "21/03/05", name: "KATSINAWA." },
  { code: "21/03/05/019", lgaId: "21/03", wardId: "21/03/05", name: "SABON GARIN NOMA." },
  { code: "21/03/05/020", lgaId: "21/03", wardId: "21/03/05", name: "UNGWAR SARKI BOREHOLE." },
  { code: "21/03/05/021", lgaId: "21/03", wardId: "21/03/05", name: "NASARAWA EKOKI" },
  { code: "21/03/05/022", lgaId: "21/03", wardId: "21/03/05", name: "ASARARA P.S." },
  { code: "21/03/05/023", lgaId: "21/03", wardId: "21/03/05", name: "S.IRO. MAI RAKUMI." },
  { code: "21/03/06/001", lgaId: "21/03", wardId: "21/03/06", name: "UNGUWAR GYAGA" },
  { code: "21/03/06/002", lgaId: "21/03", wardId: "21/03/06", name: "GWAZANGE I" },
  { code: "21/03/06/003", lgaId: "21/03", wardId: "21/03/06", name: "GWAZANGE II" },
  { code: "21/03/06/004", lgaId: "21/03", wardId: "21/03/06", name: "KISAWA" },
  { code: "21/03/06/005", lgaId: "21/03", wardId: "21/03/06", name: "TUNGAR ALKASIN" },
  { code: "21/03/06/006", lgaId: "21/03", wardId: "21/03/06", name: "TUNGAR KARANGIYA" },
  { code: "21/03/06/007", lgaId: "21/03", wardId: "21/03/06", name: "KAMFANI SANI" },
  { code: "21/03/06/008", lgaId: "21/03", wardId: "21/03/06", name: "WALI" },
  { code: "21/03/06/009", lgaId: "21/03", wardId: "21/03/06", name: "GONAR ZARUMAI GWAZANGE" },
  { code: "21/03/06/010", lgaId: "21/03", wardId: "21/03/06", name: "SABUWAR GWAZANGE" },
  { code: "21/03/06/011", lgaId: "21/03", wardId: "21/03/06", name: "GWAZANGE KUDU" },
  { code: "21/03/07/001", lgaId: "21/03", wardId: "21/03/07", name: "SARKI SANI MODEL PRI. SCHOOL" },
  { code: "21/03/07/002", lgaId: "21/03", wardId: "21/03/07", name: "OLD PRISON" },
  { code: "21/03/07/003", lgaId: "21/03", wardId: "21/03/07", name: "DOGO KAFI MARI AREA" },
  { code: "21/03/07/004", lgaId: "21/03", wardId: "21/03/07", name: "LOCAL GOVERNMENT IST GATE" },
  { code: "21/03/07/005", lgaId: "21/03", wardId: "21/03/07", name: "MOH'D MERA MODEL PRIMARY SCHOOL" },
  { code: "21/03/07/006", lgaId: "21/03", wardId: "21/03/07", name: "BAYA TA HAIFU (AREA)" },
  { code: "21/03/07/007", lgaId: "21/03", wardId: "21/03/07", name: "MATAN FADA AREA" },
  { code: "21/03/07/008", lgaId: "21/03", wardId: "21/03/07", name: "GARKAR S/SHANU B/ KASUWA" },
  { code: "21/03/07/009", lgaId: "21/03", wardId: "21/03/07", name: "RIJYAR BARGA (AREA)" },
  { code: "21/03/07/010", lgaId: "21/03", wardId: "21/03/07", name: "SABON GARIN GOBIRAWA" },
  { code: "21/03/07/011", lgaId: "21/03", wardId: "21/03/07", name: "GARKAR MAKAMA" },
  { code: "21/03/07/012", lgaId: "21/03", wardId: "21/03/07", name: "BAYAN GIDAN RUWA" },
  { code: "21/03/07/013", lgaId: "21/03", wardId: "21/03/07", name: "SLAMIYA ASSALAMU ALAIKUM" },
  { code: "21/03/07/014", lgaId: "21/03", wardId: "21/03/07", name: "DAN SHAFARMA GIDAN TANKI" },
  { code: "21/03/07/015", lgaId: "21/03", wardId: "21/03/07", name: "G KYABUDU RIJIYA" },
  { code: "21/03/07/016", lgaId: "21/03", wardId: "21/03/07", name: "LUNGUN ZABARMAWA" },
  { code: "21/03/07/017", lgaId: "21/03", wardId: "21/03/07", name: "MAGAJIN MATAN FADA" },
  { code: "21/03/07/018", lgaId: "21/03", wardId: "21/03/07", name: "RIJIYAN ALHAJI YUSUF" },
  { code: "21/03/07/019", lgaId: "21/03", wardId: "21/03/07", name: "SABON GARIN KANTA MPS." },
  { code: "21/03/07/020", lgaId: "21/03", wardId: "21/03/07", name: "UNWALA TANKI" },
  { code: "21/03/07/021", lgaId: "21/03", wardId: "21/03/07", name: "LUNGUN MALLAMAI" },
  { code: "21/03/07/022", lgaId: "21/03", wardId: "21/03/07", name: "GANGAREN MATAN FADA MTN" },
  { code: "21/03/07/023", lgaId: "21/03", wardId: "21/03/07", name: "TASHAR BAYAWA" },
  { code: "21/03/07/024", lgaId: "21/03", wardId: "21/03/07", name: "SULE AUTA BOREHOLE" },
  { code: "21/03/07/025", lgaId: "21/03", wardId: "21/03/07", name: "GAMDI BAKIN RUWA" },
  { code: "21/03/07/026", lgaId: "21/03", wardId: "21/03/07", name: "BAKIN GIDAN ALKALI G.R.A" },
  { code: "21/03/07/027", lgaId: "21/03", wardId: "21/03/07", name: "BAYAN J.N.I" },
  { code: "21/03/08/001", lgaId: "21/03", wardId: "21/03/08", name: "SAMA SEC. SCHOOL ARUGUNGU" },
  { code: "21/03/08/002", lgaId: "21/03", wardId: "21/03/08", name: "RURAL HEALTH CENTRE" },
  { code: "21/03/08/003", lgaId: "21/03", wardId: "21/03/08", name: "SHEHU K/GIWA MODEL PRI. SCHOOL" },
  { code: "21/03/08/004", lgaId: "21/03", wardId: "21/03/08", name: "SHEHU K/GIWA MODEL PRIMARY SCHOOL II" },
  { code: "21/03/08/005", lgaId: "21/03", wardId: "21/03/08", name: "GARKAR SARKI AREA" },
  { code: "21/03/08/006", lgaId: "21/03", wardId: "21/03/08", name: "GARKAR JUSTICE AREA I" },
  { code: "21/03/08/007", lgaId: "21/03", wardId: "21/03/08", name: "GARKAR JUSTICE AREA II" },
  { code: "21/03/08/008", lgaId: "21/03", wardId: "21/03/08", name: "C.O.E. GATE I-II" },
  { code: "21/03/08/009", lgaId: "21/03", wardId: "21/03/08", name: "OLD MOTOR PARK AREA" },
  { code: "21/03/08/010", lgaId: "21/03", wardId: "21/03/08", name: "YAR-DOLE G/MAIGANDU AREA" },
  { code: "21/03/08/011", lgaId: "21/03", wardId: "21/03/08", name: "LOWCOST HOUSES AREA" },
  { code: "21/03/08/012", lgaId: "21/03", wardId: "21/03/08", name: "FILLIN IDI/ TRANSFORMER" },
  { code: "21/03/08/013", lgaId: "21/03", wardId: "21/03/08", name: "GARKAR MAI RIGA DOGARI" },
  { code: "21/03/08/014", lgaId: "21/03", wardId: "21/03/08", name: "MILLIONAIRES QUARTERS BOREHOLE" },
  { code: "21/03/08/015", lgaId: "21/03", wardId: "21/03/08", name: "DUTSIN MARIYA" },
  { code: "21/03/08/016", lgaId: "21/03", wardId: "21/03/08", name: "DUGAJIN KABBI" },
  { code: "21/03/08/017", lgaId: "21/03", wardId: "21/03/08", name: "NRC." },
  { code: "21/03/08/018", lgaId: "21/03", wardId: "21/03/08", name: "FARIN TANKI" },
  { code: "21/03/08/019", lgaId: "21/03", wardId: "21/03/08", name: "NA GIDA" },
  { code: "21/03/08/020", lgaId: "21/03", wardId: "21/03/08", name: "DAWAKIN SARKI" },
  { code: "21/03/08/021", lgaId: "21/03", wardId: "21/03/08", name: "GARKAR LAYYA" },
  { code: "21/03/08/022", lgaId: "21/03", wardId: "21/03/08", name: "FAKKAI ISLAMYIYA" },
  { code: "21/03/08/023", lgaId: "21/03", wardId: "21/03/08", name: "UBAIDA MERA" },
  { code: "21/03/08/024", lgaId: "21/03", wardId: "21/03/08", name: "DAN ICHE HABSATSANZA" },
  { code: "21/03/08/025", lgaId: "21/03", wardId: "21/03/08", name: "DAN ICHE" },
  { code: "21/03/08/026", lgaId: "21/03", wardId: "21/03/08", name: "GIDAN RIJIYA" },
  { code: "21/03/08/027", lgaId: "21/03", wardId: "21/03/08", name: "AUGIE QUARTERS." },
  { code: "21/03/08/028", lgaId: "21/03", wardId: "21/03/08", name: "SHAGARI QUARTERS. P.S." },
  { code: "21/03/08/029", lgaId: "21/03", wardId: "21/03/08", name: "MAGAJIN RAFI. MPS." },
  { code: "21/03/08/030", lgaId: "21/03", wardId: "21/03/08", name: "SABON GARIN BARIKI" },
  { code: "21/03/09/001", lgaId: "21/03", wardId: "21/03/09", name: "LAILABA MODEL PRIMARY SCHOOL" },
  { code: "21/03/09/002", lgaId: "21/03", wardId: "21/03/09", name: "BAGUNI MODEL PRIMARY SCHOOL" },
  { code: "21/03/09/003", lgaId: "21/03", wardId: "21/03/09", name: "DANI FANDU" },
  { code: "21/03/09/004", lgaId: "21/03", wardId: "21/03/09", name: "DAMBA" },
  { code: "21/03/09/005", lgaId: "21/03", wardId: "21/03/09", name: "SHIYAR GALADIMA" },
  { code: "21/03/09/006", lgaId: "21/03", wardId: "21/03/09", name: "NATSINI GADA" },
  { code: "21/03/09/007", lgaId: "21/03", wardId: "21/03/09", name: "KATANGA AREWA" },
  { code: "21/03/09/008", lgaId: "21/03", wardId: "21/03/09", name: "BANI DAI" },
  { code: "21/03/09/009", lgaId: "21/03", wardId: "21/03/09", name: "DAGIMUN" },
  { code: "21/03/09/010", lgaId: "21/03", wardId: "21/03/09", name: "KATANGAR ZABARMA" },
  { code: "21/03/09/011", lgaId: "21/03", wardId: "21/03/09", name: "TUNGAR DAN MAGAJI" },
  { code: "21/03/09/012", lgaId: "21/03", wardId: "21/03/09", name: "SABON GARI LAILABA" },
  { code: "21/03/09/013", lgaId: "21/03", wardId: "21/03/09", name: "FADA NEPA OFFICE" },
  { code: "21/03/09/014", lgaId: "21/03", wardId: "21/03/09", name: "TUBA KAINA" },
  { code: "21/03/09/015", lgaId: "21/03", wardId: "21/03/09", name: "BAGUNI MAMUDA" },
  { code: "21/03/09/016", lgaId: "21/03", wardId: "21/03/09", name: "TUNGAR ALLE" },
  { code: "21/03/09/017", lgaId: "21/03", wardId: "21/03/09", name: "TSAMIYAR DAMBA" },
  { code: "21/03/09/018", lgaId: "21/03", wardId: "21/03/09", name: "ADARAWA LAILABA" },
  { code: "21/03/09/019", lgaId: "21/03", wardId: "21/03/09", name: "NATSINI KUFAI" },
  { code: "21/03/09/020", lgaId: "21/03", wardId: "21/03/09", name: "GIRBANI" },
  { code: "21/03/09/021", lgaId: "21/03", wardId: "21/03/09", name: "LAINI PS." },
  { code: "21/03/09/022", lgaId: "21/03", wardId: "21/03/09", name: "TUNGAR BANI ZUMBU" },
  { code: "21/03/09/023", lgaId: "21/03", wardId: "21/03/09", name: "GALBIN DAN MARAKI" },
  { code: "21/03/09/024", lgaId: "21/03", wardId: "21/03/09", name: "RUGGAR JULI" },
  { code: "21/03/10/001", lgaId: "21/03", wardId: "21/03/10", name: "SAUWA PRIMARY SCHOOL" },
  { code: "21/03/10/002", lgaId: "21/03", wardId: "21/03/10", name: "ADULT EDUCATION CLASS" },
  { code: "21/03/10/003", lgaId: "21/03", wardId: "21/03/10", name: "B/MASALLACIN JUMU'A" },
  { code: "21/03/10/004", lgaId: "21/03", wardId: "21/03/10", name: "BAKIN MASALLACI" },
  { code: "21/03/10/005", lgaId: "21/03", wardId: "21/03/10", name: "TUNGAR RAI-RAI - PRIMARY SCHOOL" },
  { code: "21/03/10/006", lgaId: "21/03", wardId: "21/03/10", name: "KAURA SANI PRIMARY SCHOOL" },
  { code: "21/03/10/007", lgaId: "21/03", wardId: "21/03/10", name: "BANGOLA PRIMARY SCHOOL" },
  { code: "21/03/10/008", lgaId: "21/03", wardId: "21/03/10", name: "BIRNIN LAFIYA PRIMARY SCHOOL" },
  { code: "21/03/10/009", lgaId: "21/03", wardId: "21/03/10", name: "KUKADU PRIMARY SCHOOL" },
  { code: "21/03/10/010", lgaId: "21/03", wardId: "21/03/10", name: "DALATU PRIMARY SCHOOL" },
  { code: "21/03/10/011", lgaId: "21/03", wardId: "21/03/10", name: "BAICHIN MAGAJI" },
  { code: "21/03/10/012", lgaId: "21/03", wardId: "21/03/10", name: "RIJIYAR MAI SHIYA" },
  { code: "21/03/10/013", lgaId: "21/03", wardId: "21/03/10", name: "SHIYAR YAN BINDINGA" },
  { code: "21/03/10/014", lgaId: "21/03", wardId: "21/03/10", name: "TUNGAR BAWA" },
  { code: "21/03/10/015", lgaId: "21/03", wardId: "21/03/10", name: "KABAWA RAIRAYI" },
  { code: "21/03/10/016", lgaId: "21/03", wardId: "21/03/10", name: "RAFIN BARE BARI" },
  { code: "21/03/10/017", lgaId: "21/03", wardId: "21/03/10", name: "BANGOLA GANGARE" },
  { code: "21/03/10/018", lgaId: "21/03", wardId: "21/03/10", name: "TUNGAR AMADU BOREHOLE" },
  { code: "21/03/10/019", lgaId: "21/03", wardId: "21/03/10", name: "SABON GARI GIDAN MALAMAI" },
  { code: "21/03/10/020", lgaId: "21/03", wardId: "21/03/10", name: "GWALIMA" },
  { code: "21/03/10/021", lgaId: "21/03", wardId: "21/03/10", name: "SHIYAR HALIRU DISPENSARY" },
  { code: "21/03/11/001", lgaId: "21/03", wardId: "21/03/11", name: "TUNGAR ZAZZAGAWA MODEL PRIMARY SCHOOL" },
  { code: "21/03/11/002", lgaId: "21/03", wardId: "21/03/11", name: "ILLELA" },
  { code: "21/03/11/003", lgaId: "21/03", wardId: "21/03/11", name: "TUNGAR BATAI" },
  { code: "21/03/11/004", lgaId: "21/03", wardId: "21/03/11", name: "ZAZZAGAWA" },
  { code: "21/03/11/005", lgaId: "21/03", wardId: "21/03/11", name: "RAYA DAMTSE" },
  { code: "21/03/11/006", lgaId: "21/03", wardId: "21/03/11", name: "TUNGAR MAI-SAMARI" },
  { code: "21/03/11/007", lgaId: "21/03", wardId: "21/03/11", name: "SARKAWA" },
  { code: "21/03/11/008", lgaId: "21/03", wardId: "21/03/11", name: "TUNGAR YARI" },
  { code: "21/03/11/009", lgaId: "21/03", wardId: "21/03/11", name: "DAN KANAWA" },
  { code: "21/03/11/010", lgaId: "21/03", wardId: "21/03/11", name: "RAMBUKI" },
  { code: "21/03/11/011", lgaId: "21/03", wardId: "21/03/11", name: "HURA GIRKE G. GAMJI" },
  { code: "21/03/11/012", lgaId: "21/03", wardId: "21/03/11", name: "TUDAWA" },
  { code: "21/03/11/013", lgaId: "21/03", wardId: "21/03/11", name: "BABBAR GARKA." },
  { code: "21/03/11/014", lgaId: "21/03", wardId: "21/03/11", name: "TUNGULAWA PRIMARY SCHOOL" },
  { code: "21/03/11/015", lgaId: "21/03", wardId: "21/03/11", name: "DUTSI" },
  { code: "21/03/11/016", lgaId: "21/03", wardId: "21/03/11", name: "RAYA KURFAYAWA" },
  { code: "21/03/11/017", lgaId: "21/03", wardId: "21/03/11", name: "UNGUWAR SHAYYAU PRIMARY SCHOOL" },
  { code: "21/03/11/018", lgaId: "21/03", wardId: "21/03/11", name: "KWAKWASHE PRIMARY SCHOOL" },
  { code: "21/03/11/019", lgaId: "21/03", wardId: "21/03/11", name: "FAKKAI PRIMARY SCHOOL" },
  { code: "21/03/11/020", lgaId: "21/03", wardId: "21/03/11", name: "GARKAR TILI" },
  { code: "21/03/11/021", lgaId: "21/03", wardId: "21/03/11", name: "YAMAMA PRIMARY SCHOOL" },
  { code: "21/04/01/001", lgaId: "21/04", wardId: "21/04/01", name: "MODEL PRIMIRY SCHOOL (TSHON GARIN AUGIE)" },
  { code: "21/04/01/002", lgaId: "21/04", wardId: "21/04/01", name: "MODEL PRIMIRY SCHOOL (SHIYAR AMADU)" },
  { code: "21/04/01/003", lgaId: "21/04", wardId: "21/04/01", name: "MDGS SOLAR PUMP (SHIYAR TAJI 1)" },
  { code: "21/04/01/004", lgaId: "21/04", wardId: "21/04/01", name: "SOLAR PUMP (SHIYAR TAJI II)" },
  { code: "21/04/01/005", lgaId: "21/04", wardId: "21/04/01", name: "WATER BOAD (SHIYAR DAMANE)" },
  { code: "21/04/01/006", lgaId: "21/04", wardId: "21/04/01", name: "MDGS SOLAR PUMP (ILLELAR AUGIE)" },
  { code: "21/04/01/007", lgaId: "21/04", wardId: "21/04/01", name: "TUNGAR ZABARMAWA" },
  { code: "21/04/02/001", lgaId: "21/04", wardId: "21/04/02", name: "KASUWA AUGIE" },
  { code: "21/04/02/002", lgaId: "21/04", wardId: "21/04/02", name: "GIDAN TAKI (SABON GARIN AUGIE )" },
  { code: "21/04/02/003", lgaId: "21/04", wardId: "21/04/02", name: "TUNGAR NOMA PRI SCH (TUNGAR NOMA)" },
  { code: "21/04/02/004", lgaId: "21/04", wardId: "21/04/02", name: "VILLAGE CENTRE (GIDAN DADE)" },
  { code: "21/04/02/005", lgaId: "21/04", wardId: "21/04/02", name: "VILLAGE CENTRE (RUGGA)" },
  { code: "21/04/02/006", lgaId: "21/04", wardId: "21/04/02", name: "SOLAR PUMP SABON GARI" },
  { code: "21/04/02/007", lgaId: "21/04", wardId: "21/04/02", name: "SABON GARIN AUGIE" },
  { code: "21/04/02/008", lgaId: "21/04", wardId: "21/04/02", name: "DOGON KARFE" },
  { code: "21/04/03/001", lgaId: "21/04", wardId: "21/04/03", name: "BAGAYE PRIMARY SCHOOL" },
  { code: "21/04/03/002", lgaId: "21/04", wardId: "21/04/03", name: "BAGAYE WATER BOAD (BAGAYE GARKAR NOMA)" },
  { code: "21/04/03/003", lgaId: "21/04", wardId: "21/04/03", name: "BAGARE DISPENSARY (BAGAYE GARKAR SANI)" },
  { code: "21/04/03/004", lgaId: "21/04", wardId: "21/04/03", name: "MALLAMAWA VILLAGE CENTRE (MALLAMAWA)" },
  { code: "21/04/03/005", lgaId: "21/04", wardId: "21/04/03", name: "MDGS SOLAR (TUNGAR YODO)" },
  { code: "21/04/03/006", lgaId: "21/04", wardId: "21/04/03", name: "GIDAN JODI PRIMARY SCHOOL (GIDAN JODI)" },
  { code: "21/04/03/007", lgaId: "21/04", wardId: "21/04/03", name: "VILLAGE CENTRE (RINI BABBA)" },
  { code: "21/04/03/008", lgaId: "21/04", wardId: "21/04/03", name: "KURBABAN MODEL PRIMARY SHOOL (KURBABAN)" },
  { code: "21/04/03/009", lgaId: "21/04", wardId: "21/04/03", name: "DARIYAWA VILLAGE CENTRE ()" },
  { code: "21/04/03/010", lgaId: "21/04", wardId: "21/04/03", name: "MERA VILLAGE CENTRE (MERA)" },
  { code: "21/04/03/011", lgaId: "21/04", wardId: "21/04/03", name: "MERA VILLAGE CENTRE (MERA MARINA)" },
  { code: "21/04/03/012", lgaId: "21/04", wardId: "21/04/03", name: "MERA VILLAGE CENTRE (MERA MARINA)" },
  { code: "21/04/03/013", lgaId: "21/04", wardId: "21/04/03", name: "MERA DISPENSARY (MARA GARKAR ABDUWA)" },
  { code: "21/04/03/014", lgaId: "21/04", wardId: "21/04/03", name: "MERA WATER BOAD (MERA GARKAR NOMA)" },
  { code: "21/04/03/015", lgaId: "21/04", wardId: "21/04/03", name: "NEW BOREHOLE (TUDUN BAICHI)" },
  { code: "21/04/04/001", lgaId: "21/04", wardId: "21/04/04", name: "BAYAWA POLICE STATION (BAYAWA GARKAR KYALA)" },
  { code: "21/04/04/002", lgaId: "21/04", wardId: "21/04/04", name: "BAYAWA TOWN DISPENCIRY (BAYAWA DA GAMAJE)" },
  { code: "21/04/04/003", lgaId: "21/04", wardId: "21/04/04", name: "BAYAWA COURT (BAYAWA SHIYAR KASUWA)" },
  { code: "21/04/04/004", lgaId: "21/04", wardId: "21/04/04", name: "BAYAWA COURT (BAYAWA SHIYAR KASUWA)" },
  { code: "21/04/04/005", lgaId: "21/04", wardId: "21/04/04", name: "BAYAWA PRIMARY HEALTH CARE (TUNGAR KAJI)" },
  { code: "21/04/04/006", lgaId: "21/04", wardId: "21/04/04", name: "VILLAGE CETRE (ASARARA)" },
  { code: "21/04/04/007", lgaId: "21/04", wardId: "21/04/04", name: "DAFASHI DISPENSIRY (DAFASHI)" },
  { code: "21/04/04/008", lgaId: "21/04", wardId: "21/04/04", name: "DAFASHI PRI SCHOOL (DAFASHI/GAZURA)" },
  { code: "21/04/04/009", lgaId: "21/04", wardId: "21/04/04", name: "KWARKWAR PRI. SCHOOL (WARKWARI)" },
  { code: "21/04/04/010", lgaId: "21/04", wardId: "21/04/04", name: "SHIYAR DUTSI BOREHOLE" },
  { code: "21/04/05/001", lgaId: "21/04", wardId: "21/04/05", name: "JABAKA DISPENSIRY (JABAKA KAWARI)" },
  { code: "21/04/05/002", lgaId: "21/04", wardId: "21/04/05", name: "JABAKA PRI. SCHOOL (JABAKA DANFILI)" },
  { code: "21/04/05/003", lgaId: "21/04", wardId: "21/04/05", name: "SABUWAR MAIYAKI PRI. SCH (S/MAIYAKI)" },
  { code: "21/04/05/004", lgaId: "21/04", wardId: "21/04/05", name: "VILLAGE CENTRE (FAKON SARKI)" },
  { code: "21/04/05/005", lgaId: "21/04", wardId: "21/04/05", name: "ZABDO PRI. SCHOOL (ZABDO/LUTTUGAJE)" },
  { code: "21/04/05/006", lgaId: "21/04", wardId: "21/04/05", name: "BORE PRIMARY SCHOOL (BORE)" },
  { code: "21/04/05/007", lgaId: "21/04", wardId: "21/04/05", name: "YAKURUTU PRI. SCHOOL (YAKURUTU)" },
  { code: "21/04/05/008", lgaId: "21/04", wardId: "21/04/05", name: "KAFARE DISPENSIRY (KAFARE/T.DUMA)" },
  { code: "21/04/05/009", lgaId: "21/04", wardId: "21/04/05", name: "TANKIN SHIYAR FAKO" },
  { code: "21/04/06/001", lgaId: "21/04", wardId: "21/04/06", name: "FILIN SHIYAR N.A (BIRNIN TUDU S/NA)" },
  { code: "21/04/06/002", lgaId: "21/04", wardId: "21/04/06", name: "FILIN KASUWA (BIRNIN TUDU SHIYAR MAIYAKI)" },
  { code: "21/04/06/003", lgaId: "21/04", wardId: "21/04/06", name: "FILIN MAHAUTA (BIRNIN TUDU SHIYAR GANDU)" },
  { code: "21/04/06/004", lgaId: "21/04", wardId: "21/04/06", name: "SABON GARI VILLAGE CENTRE (S/G BIRNIN TUDU)" },
  { code: "21/04/06/005", lgaId: "21/04", wardId: "21/04/06", name: "BIRNIN TUDU PRI. SCHOOL (KIRGWANDA)" },
  { code: "21/04/06/006", lgaId: "21/04", wardId: "21/04/06", name: "DUKKE FILLIN RIJIYA (DUKKE G/HAKIMI)" },
  { code: "21/04/06/007", lgaId: "21/04", wardId: "21/04/06", name: "DANFILI MAKERA (DUKKE SHIYAR MAKERA)" },
  { code: "21/04/06/008", lgaId: "21/04", wardId: "21/04/06", name: "DISPENSIRY (DUKKE SHIYAR SHEHE)" },
  { code: "21/04/06/009", lgaId: "21/04", wardId: "21/04/06", name: "GUDALE PRIMARY SCHOOL" },
  { code: "21/04/06/010", lgaId: "21/04", wardId: "21/04/06", name: "PRIMARY HEALTH (GUDALE KANWURI)" },
  { code: "21/04/06/011", lgaId: "21/04", wardId: "21/04/06", name: "DAN FILIN BAKIN TITI (TUNGULAWA)" },
  { code: "21/04/06/012", lgaId: "21/04", wardId: "21/04/06", name: "DISPENSIRY (KWAWARI)" },
  { code: "21/04/06/013", lgaId: "21/04", wardId: "21/04/06", name: "DANKAL DISPENSIRY (DANKAL KANWURI)" },
  { code: "21/04/06/014", lgaId: "21/04", wardId: "21/04/06", name: "DANKAL PRIMARY SCHOOL" },
  { code: "21/04/06/015", lgaId: "21/04", wardId: "21/04/06", name: "GIDAN KONI PRIMARY SCHOOL (GIDAN KONI)" },
  { code: "21/04/06/016", lgaId: "21/04", wardId: "21/04/06", name: "BUBUCE POLICE STATION (ASAWARA)" },
  { code: "21/04/06/017", lgaId: "21/04", wardId: "21/04/06", name: "SHIYAR SARDAUNA BOREHOLE" },
  { code: "21/04/06/018", lgaId: "21/04", wardId: "21/04/06", name: "SABON GARIN DANKAL DISPENSARY" },
  { code: "21/04/07/001", lgaId: "21/04", wardId: "21/04/07", name: "BUBUCE POLICE STATION (B/G/ LAMNE)" },
  { code: "21/04/07/002", lgaId: "21/04", wardId: "21/04/07", name: "BUBUCE PRI. SCH (B/G/SARKIN FAWA)" },
  { code: "21/04/07/003", lgaId: "21/04", wardId: "21/04/07", name: "BUBUCE DISPENSIRY (B/G/WANZAM)" },
  { code: "21/04/07/004", lgaId: "21/04", wardId: "21/04/07", name: "BUBUCE DISPENSIRY (BUBUCE GARKAR LIMAN )" },
  { code: "21/04/07/005", lgaId: "21/04", wardId: "21/04/07", name: "BUBUCE DISPENSIRY (BUBUCE GARKARAKWATA)" },
  { code: "21/04/07/006", lgaId: "21/04", wardId: "21/04/07", name: "BUBUCE VILLAGE CENTRE (BANGARAWA GARKAR DOKA)" },
  { code: "21/04/07/007", lgaId: "21/04", wardId: "21/04/07", name: "BUBUCE PRI. SCH (BANGARAWA GARKAR DOKA)" },
  { code: "21/04/07/008", lgaId: "21/04", wardId: "21/04/07", name: "BANGARAWA PRI SCH. (BANGARAWA GARKAR LAMNE)" },
  { code: "21/04/07/009", lgaId: "21/04", wardId: "21/04/07", name: "VILLAGE CENTRE (GIDAN KONI)" },
  { code: "21/04/07/010", lgaId: "21/04", wardId: "21/04/07", name: "VILLAGE CENTRE (SABON GARIN DINKIRI)" },
  { code: "21/04/07/011", lgaId: "21/04", wardId: "21/04/07", name: "SHIYAR MAISAMARI BOREHOLE" },
  { code: "21/04/07/012", lgaId: "21/04", wardId: "21/04/07", name: "BUBUCHE PRI.SCH. BOREHOLE" },
  { code: "21/04/07/013", lgaId: "21/04", wardId: "21/04/07", name: "BUBUCHE DAY SECONDARY SCHOOL" },
  { code: "21/04/08/001", lgaId: "21/04", wardId: "21/04/08", name: "DUNDAYE PRI SCH (DUNDAYE GARKAR UMARU)" },
  { code: "21/04/08/002", lgaId: "21/04", wardId: "21/04/08", name: "KASUWAR DUDAYE (DUNDAYE GARKAR MANI)" },
  { code: "21/04/08/003", lgaId: "21/04", wardId: "21/04/08", name: "VILLAGE CENTRE (KUKAR KANNA)" },
  { code: "21/04/08/004", lgaId: "21/04", wardId: "21/04/08", name: "KWAIDO PRIMARY SCHOOL" },
  { code: "21/04/08/005", lgaId: "21/04", wardId: "21/04/08", name: "VILLAGE CENTRE KWAIDO (KWAIDO SHIYAR AREWA)" },
  { code: "21/04/08/006", lgaId: "21/04", wardId: "21/04/08", name: "PRIMARY SCHOOL (SABON GARIN KWAIDO)" },
  { code: "21/04/08/007", lgaId: "21/04", wardId: "21/04/08", name: "VILLAGE CENTRE (SATTAZAI)" },
  { code: "21/04/08/008", lgaId: "21/04", wardId: "21/04/08", name: "KASUWA DANFALI (SATTAZAI DAN FILI)" },
  { code: "21/04/08/009", lgaId: "21/04", wardId: "21/04/08", name: "ILLELA PRIMARY SCHOOL" },
  { code: "21/04/08/010", lgaId: "21/04", wardId: "21/04/08", name: "KASUWAR ILLELA (ILLELA GARKAR MODE)" },
  { code: "21/04/08/011", lgaId: "21/04", wardId: "21/04/08", name: "TUNGAR MAGAJI PRIMARY SCHOOL (TUNGAR MAGAJI)" },
  { code: "21/04/08/012", lgaId: "21/04", wardId: "21/04/08", name: "ZAGGI PRIMARY SCHOOL (ZAGI SHIYAR ARAWA)" },
  { code: "21/04/08/013", lgaId: "21/04", wardId: "21/04/08", name: "SOLAR PUMP ZAGGI (ZAGI TAMBALAWA)" },
  { code: "21/04/08/014", lgaId: "21/04", wardId: "21/04/08", name: "TUNGAR RAFI PRIMARY SCHOOL (TUNGAR RAFI)" },
  { code: "21/04/08/015", lgaId: "21/04", wardId: "21/04/08", name: "VILLAGE CENTRE (TUNGAR TUDU )" },
  { code: "21/04/08/016", lgaId: "21/04", wardId: "21/04/08", name: "DUNDAYE DISPENSARY" },
  { code: "21/04/08/017", lgaId: "21/04", wardId: "21/04/08", name: "DUNDAYE SHIYAR ZAWIYYA" },
  { code: "21/04/08/018", lgaId: "21/04", wardId: "21/04/08", name: "KWAIDO DISPENSARY" },
  { code: "21/04/08/019", lgaId: "21/04", wardId: "21/04/08", name: "ILLELA DISPENSARY" },
  { code: "21/04/09/001", lgaId: "21/04", wardId: "21/04/09", name: "TIGGI DISPENSIRY (TIGGI GARKAR MAIDAMMA)" },
  { code: "21/04/09/002", lgaId: "21/04", wardId: "21/04/09", name: "TIGGI DISPENSIRY (TIGGI GARKAR MAIDAMMA)" },
  { code: "21/04/09/003", lgaId: "21/04", wardId: "21/04/09", name: "TIGGI SECONDARY SCHOOL (TIGGI KASUWA)" },
  { code: "21/04/09/004", lgaId: "21/04", wardId: "21/04/09", name: "LUGGA PRIMARY SCHOOL (LUGGA)" },
  { code: "21/04/09/005", lgaId: "21/04", wardId: "21/04/09", name: "VILLACE CENTRE (TUNGAR MAIRUWA)" },
  { code: "21/04/09/006", lgaId: "21/04", wardId: "21/04/09", name: "GADI WANDE PRIMARY SCHOOL (MADI WANDE)" },
  { code: "21/04/09/007", lgaId: "21/04", wardId: "21/04/09", name: "GIDAN AGUDA PRIMARY SCHOOL" },
  { code: "21/04/09/008", lgaId: "21/04", wardId: "21/04/09", name: "GIDAN AGODA PRIMARY SCHOOL (GIDAN AGODA DANFILI)" },
  { code: "21/04/09/009", lgaId: "21/04", wardId: "21/04/09", name: "FARIN DUTSI PRIMARY SCHOOL (FAKON DUTSI)" },
  { code: "21/04/09/010", lgaId: "21/04", wardId: "21/04/09", name: "KWARARO PRIMARY SCHOOL (KWARARO)" },
  { code: "21/04/09/011", lgaId: "21/04", wardId: "21/04/09", name: "VILLAGE CENTRE (TUNGAR DAN GWARI)" },
  { code: "21/04/09/012", lgaId: "21/04", wardId: "21/04/09", name: "SHAFARMA PRIMARY SCHOOL (SHAFARMA )" },
  { code: "21/04/09/013", lgaId: "21/04", wardId: "21/04/09", name: "YALEMA PRIMARY SCHOOL (YALEMA)" },
  { code: "21/04/09/014", lgaId: "21/04", wardId: "21/04/09", name: "FASI SANKA PRIMARY SCHOOL (FASI SANKA)" },
  { code: "21/04/09/015", lgaId: "21/04", wardId: "21/04/09", name: "AWADE PRIMARY SCHOOL" },
  { code: "21/04/09/016", lgaId: "21/04", wardId: "21/04/09", name: "AWADE KASUWA PRIMARY SCHOOL (AWADE KASUWA)" },
  { code: "21/04/09/017", lgaId: "21/04", wardId: "21/04/09", name: "BOREHOLE HANYAR FARIN DUTSI (TIGGI)" },
  { code: "21/04/09/018", lgaId: "21/04", wardId: "21/04/09", name: "SHAFARMA BOREHOLE TASHA" },
  { code: "21/04/09/019", lgaId: "21/04", wardId: "21/04/09", name: "KWARARO DISPENSARY" },
  { code: "21/04/10/001", lgaId: "21/04", wardId: "21/04/10", name: "YOLA PRIMARY SCHOOL (YOLA GARKAR USAMATU)" },
  { code: "21/04/10/002", lgaId: "21/04", wardId: "21/04/10", name: "YOLA PRIMARY SCHOOL" },
  { code: "21/04/10/003", lgaId: "21/04", wardId: "21/04/10", name: "YOLA PRIMARY SCHOOL (SABON GARIN YOLA)" },
  { code: "21/04/10/004", lgaId: "21/04", wardId: "21/04/10", name: "HAKIMI PRIMARY SCHOOL (SABON GARIN YOLA HAKIMI)" },
  { code: "21/04/10/005", lgaId: "21/04", wardId: "21/04/10", name: "GOBIRAWA PRIMARY SCHOOL (YOLA GOBIRAWA)" },
  { code: "21/04/10/006", lgaId: "21/04", wardId: "21/04/10", name: "TUNGAR LEMA PRIMARY SCHOOL (TUNGAR LEMA)" },
  { code: "21/04/10/007", lgaId: "21/04", wardId: "21/04/10", name: "UNGUWAR MIDU PRIMARY SCHOOL (UNGUWAR MIDU)" },
  { code: "21/04/10/008", lgaId: "21/04", wardId: "21/04/10", name: "GARU PRIMARY SCHOOL" },
  { code: "21/04/10/009", lgaId: "21/04", wardId: "21/04/10", name: "GARU PRIMARY SCHOOL (GARU KASUWA)" },
  { code: "21/04/10/010", lgaId: "21/04", wardId: "21/04/10", name: "TUWON TSORO PRIMARY SCHOOL (TUWON TSORO)" },
  { code: "21/04/10/011", lgaId: "21/04", wardId: "21/04/10", name: "TUWUN TSORO" },
  { code: "21/04/10/012", lgaId: "21/04", wardId: "21/04/10", name: "BAGURA DISPENSIRY (BAGURAR HAUSAWA)" },
  { code: "21/04/10/013", lgaId: "21/04", wardId: "21/04/10", name: "PRIMARY HEALTH CARE (SHAFA ZANE)" },
  { code: "21/04/10/014", lgaId: "21/04", wardId: "21/04/10", name: "RAYAU PRIMARY SCHOOL (RAYAU)" },
  { code: "21/04/10/015", lgaId: "21/04", wardId: "21/04/10", name: "YOLA DISPENSARY" },
  { code: "21/04/10/016", lgaId: "21/04", wardId: "21/04/10", name: "YOLA DAY SECONDARY SCHOOL" },
  { code: "21/04/10/017", lgaId: "21/04", wardId: "21/04/10", name: "SABON GARIN RAYAU BOREHOLE" },
  { code: "21/04/10/018", lgaId: "21/04", wardId: "21/04/10", name: "KWANYAS WATER PUMP" },
  { code: "21/04/10/019", lgaId: "21/04", wardId: "21/04/10", name: "SHIYAR TUNGAR BAGURME" },
  { code: "21/04/10/020", lgaId: "21/04", wardId: "21/04/10", name: "MARDAR ZABARMAWA" },
  { code: "21/04/10/021", lgaId: "21/04", wardId: "21/04/10", name: "TUNGAR LEMA DISPENSARY" },
  { code: "21/04/10/022", lgaId: "21/04", wardId: "21/04/10", name: "UNGUWAR LADAN PRIMARY SCHOOL" },
  { code: "21/04/10/023", lgaId: "21/04", wardId: "21/04/10", name: "UNGUWAR MIDU/SHIYAR ALH. DAN AKWAI" },
  { code: "21/05/01/001", lgaId: "21/05", wardId: "21/05/01", name: "SHIYAR ABDU BABBA" },
  { code: "21/05/01/002", lgaId: "21/05", wardId: "21/05/01", name: "SHIYAR BELLO-DOGO (A)" },
  { code: "21/05/01/003", lgaId: "21/05", wardId: "21/05/01", name: "SHIYAR BELLO-DOGO (B)" },
  { code: "21/05/01/004", lgaId: "21/05", wardId: "21/05/01", name: "SHIYAR HANTSI-GIWA" },
  { code: "21/05/01/005", lgaId: "21/05", wardId: "21/05/01", name: "SHIYAR MAKARANTA (A)" },
  { code: "21/05/01/006", lgaId: "21/05", wardId: "21/05/01", name: "SHIYAR MAKARANTA (B)" },
  { code: "21/05/01/007", lgaId: "21/05", wardId: "21/05/01", name: "SHIYAR SARAUNIYA" },
  { code: "21/05/01/008", lgaId: "21/05", wardId: "21/05/01", name: "SHIYAR YADO" },
  { code: "21/05/01/009", lgaId: "21/05", wardId: "21/05/01", name: "SHIYAR UMARU MALARI" },
  { code: "21/05/01/010", lgaId: "21/05", wardId: "21/05/01", name: "R/NAMATU ULU" },
  { code: "21/05/01/011", lgaId: "21/05", wardId: "21/05/01", name: "TUNGAR BAUSHE" },
  { code: "21/05/01/012", lgaId: "21/05", wardId: "21/05/01", name: "YUNA" },
  { code: "21/05/01/013", lgaId: "21/05", wardId: "21/05/01", name: "MAI ZAGGA/SAWABAI" },
  { code: "21/05/01/014", lgaId: "21/05", wardId: "21/05/01", name: "SOSHIYA" },
  { code: "21/05/01/015", lgaId: "21/05", wardId: "21/05/01", name: "TUGA" },
  { code: "21/05/01/016", lgaId: "21/05", wardId: "21/05/01", name: "T/HIMA" },
  { code: "21/05/01/017", lgaId: "21/05", wardId: "21/05/01", name: "TULLUWA" },
  { code: "21/05/01/018", lgaId: "21/05", wardId: "21/05/01", name: "R/KURA" },
  { code: "21/05/01/019", lgaId: "21/05", wardId: "21/05/01", name: "MARAKE" },
  { code: "21/05/01/020", lgaId: "21/05", wardId: "21/05/01", name: "MAILAFIYA" },
  { code: "21/05/01/021", lgaId: "21/05", wardId: "21/05/01", name: "GARIN-YIDI FADA" },
  { code: "21/05/01/022", lgaId: "21/05", wardId: "21/05/01", name: "SHIYAR ABDU BABBA II" },
  { code: "21/05/01/023", lgaId: "21/05", wardId: "21/05/01", name: "GARMANI L.G.E.A" },
  { code: "21/05/01/024", lgaId: "21/05", wardId: "21/05/01", name: "UNGUWAR JAUGA RIMA BASIN" },
  { code: "21/05/01/025", lgaId: "21/05", wardId: "21/05/01", name: "WURIN YAN HAKI BOREHOLE" },
  { code: "21/05/01/026", lgaId: "21/05", wardId: "21/05/01", name: "LOW-COST/BAYAN TURAKU PRIMARY SCHOOL" },
  { code: "21/05/01/027", lgaId: "21/05", wardId: "21/05/01", name: "GADAR BAGUDO GINDIN RINI" },
  { code: "21/05/01/028", lgaId: "21/05", wardId: "21/05/01", name: "KUNKURU BABBA" },
  { code: "21/05/01/029", lgaId: "21/05", wardId: "21/05/01", name: "YADO ISLAMIYA" },
  { code: "21/05/01/030", lgaId: "21/05", wardId: "21/05/01", name: "YADO ASIBITIN MATA" },
  { code: "21/05/01/031", lgaId: "21/05", wardId: "21/05/01", name: "SAKIJIKI BOREHOLE" },
  { code: "21/05/02/001", lgaId: "21/05", wardId: "21/05/02", name: "BAHINDI" },
  { code: "21/05/02/002", lgaId: "21/05", wardId: "21/05/02", name: "TUNGAN-ANGO" },
  { code: "21/05/02/003", lgaId: "21/05", wardId: "21/05/02", name: "BOKKI-DOMA" },
  { code: "21/05/02/004", lgaId: "21/05", wardId: "21/05/02", name: "BUDA" },
  { code: "21/05/02/005", lgaId: "21/05", wardId: "21/05/02", name: "KALIEL I" },
  { code: "21/05/02/006", lgaId: "21/05", wardId: "21/05/02", name: "KALIEL II" },
  { code: "21/05/02/007", lgaId: "21/05", wardId: "21/05/02", name: "TUNGAN MARAFA" },
  { code: "21/05/02/008", lgaId: "21/05", wardId: "21/05/02", name: "TUNGAN - ALHAJI" },
  { code: "21/05/02/009", lgaId: "21/05", wardId: "21/05/02", name: "IDOWA" },
  { code: "21/05/02/010", lgaId: "21/05", wardId: "21/05/02", name: "BAHINDI DISPENSARY" },
  { code: "21/05/02/011", lgaId: "21/05", wardId: "21/05/02", name: "TUNGAR SULE" },
  { code: "21/05/02/012", lgaId: "21/05", wardId: "21/05/02", name: "KALIEL PRIMARY SCHOOL" },
  { code: "21/05/02/013", lgaId: "21/05", wardId: "21/05/02", name: "KADIBBO PRIMARY SCHOOL" },
  { code: "21/05/03/001", lgaId: "21/05", wardId: "21/05/03", name: "BANI I" },
  { code: "21/05/03/002", lgaId: "21/05", wardId: "21/05/03", name: "BANI II" },
  { code: "21/05/03/003", lgaId: "21/05", wardId: "21/05/03", name: "TUNGAN MALLAM MAISHANU" },
  { code: "21/05/03/004", lgaId: "21/05", wardId: "21/05/03", name: "GIDAN - ZANA" },
  { code: "21/05/03/005", lgaId: "21/05", wardId: "21/05/03", name: "TAFAMA" },
  { code: "21/05/03/006", lgaId: "21/05", wardId: "21/05/03", name: "TUNGAN ALHAJI" },
  { code: "21/05/03/007", lgaId: "21/05", wardId: "21/05/03", name: "SAMBE" },
  { code: "21/05/03/008", lgaId: "21/05", wardId: "21/05/03", name: "SHANGI" },
  { code: "21/05/03/009", lgaId: "21/05", wardId: "21/05/03", name: "KALI" },
  { code: "21/05/03/010", lgaId: "21/05", wardId: "21/05/03", name: "TAKALAFIYA" },
  { code: "21/05/03/011", lgaId: "21/05", wardId: "21/05/03", name: "TUNGAN - ARAWA" },
  { code: "21/05/03/012", lgaId: "21/05", wardId: "21/05/03", name: "KANGIWA" },
  { code: "21/05/03/013", lgaId: "21/05", wardId: "21/05/03", name: "TUNGAN GWANI" },
  { code: "21/05/03/014", lgaId: "21/05", wardId: "21/05/03", name: "TSAMIYA" },
  { code: "21/05/03/015", lgaId: "21/05", wardId: "21/05/03", name: "RUGGA TSAMIYA" },
  { code: "21/05/03/016", lgaId: "21/05", wardId: "21/05/03", name: "MAHUTA" },
  { code: "21/05/03/017", lgaId: "21/05", wardId: "21/05/03", name: "TUNGAN SAMAILA" },
  { code: "21/05/03/018", lgaId: "21/05", wardId: "21/05/03", name: "TUNGAN GUBE" },
  { code: "21/05/03/019", lgaId: "21/05", wardId: "21/05/03", name: "DARUSSALAM" },
  { code: "21/05/03/020", lgaId: "21/05", wardId: "21/05/03", name: "BANI PRIMARY SCHL" },
  { code: "21/05/03/021", lgaId: "21/05", wardId: "21/05/03", name: "TUNGAR YARIMA" },
  { code: "21/05/03/022", lgaId: "21/05", wardId: "21/05/03", name: "KITAKU TSAMIYA" },
  { code: "21/05/03/023", lgaId: "21/05", wardId: "21/05/03", name: "GDSS TSAMIYA" },
  { code: "21/05/04/001", lgaId: "21/05", wardId: "21/05/04", name: "DANAJILLO" },
  { code: "21/05/04/002", lgaId: "21/05", wardId: "21/05/04", name: "FADA ILLO" },
  { code: "21/05/04/003", lgaId: "21/05", wardId: "21/05/04", name: "FAZU ILLO" },
  { code: "21/05/04/004", lgaId: "21/05", wardId: "21/05/04", name: "KAWO-KIRAI" },
  { code: "21/05/04/005", lgaId: "21/05", wardId: "21/05/04", name: "WANGARA ILLO" },
  { code: "21/05/04/006", lgaId: "21/05", wardId: "21/05/04", name: "SABON GARI" },
  { code: "21/05/04/007", lgaId: "21/05", wardId: "21/05/04", name: "YANTALA" },
  { code: "21/05/04/008", lgaId: "21/05", wardId: "21/05/04", name: "KWALANGE" },
  { code: "21/05/04/009", lgaId: "21/05", wardId: "21/05/04", name: "PHC FERU" },
  { code: "21/05/04/010", lgaId: "21/05", wardId: "21/05/04", name: "BULALANGU PRIMARY SCHL." },
  { code: "21/05/04/011", lgaId: "21/05", wardId: "21/05/04", name: "TUNGAR LAYYO" },
  { code: "21/05/05/001", lgaId: "21/05", wardId: "21/05/05", name: "SHIYAR NOMA (A)" },
  { code: "21/05/05/002", lgaId: "21/05", wardId: "21/05/05", name: "SHIYAR NOMA (B)" },
  { code: "21/05/05/003", lgaId: "21/05", wardId: "21/05/05", name: "BAKUBE/BAITINGA (A)" },
  { code: "21/05/05/004", lgaId: "21/05", wardId: "21/05/05", name: "BAKUBE/BAITINGA (B)" },
  { code: "21/05/05/005", lgaId: "21/05", wardId: "21/05/05", name: "NUFARE" },
  { code: "21/05/05/006", lgaId: "21/05", wardId: "21/05/05", name: "KWA" },
  { code: "21/05/05/007", lgaId: "21/05", wardId: "21/05/05", name: "TUNGAN - GOGE" },
  { code: "21/05/05/008", lgaId: "21/05", wardId: "21/05/05", name: "TUNGAN HASSAN" },
  { code: "21/05/05/009", lgaId: "21/05", wardId: "21/05/05", name: "YAMUSA" },
  { code: "21/05/05/010", lgaId: "21/05", wardId: "21/05/05", name: "KARALLEJU" },
  { code: "21/05/05/011", lgaId: "21/05", wardId: "21/05/05", name: "ZUGA - JANNA" },
  { code: "21/05/05/012", lgaId: "21/05", wardId: "21/05/05", name: "DARANNA" },
  { code: "21/05/05/013", lgaId: "21/05", wardId: "21/05/05", name: "BAKIN - RUWA" },
  { code: "21/05/05/014", lgaId: "21/05", wardId: "21/05/05", name: "RUGGA/BASSA" },
  { code: "21/05/05/015", lgaId: "21/05", wardId: "21/05/05", name: "MAJE" },
  { code: "21/05/05/016", lgaId: "21/05", wardId: "21/05/05", name: "KAUDU" },
  { code: "21/05/05/017", lgaId: "21/05", wardId: "21/05/05", name: "SIRE-HERE" },
  { code: "21/05/05/018", lgaId: "21/05", wardId: "21/05/05", name: "ORDA" },
  { code: "21/05/05/019", lgaId: "21/05", wardId: "21/05/05", name: "T/WADA/YAMUSA" },
  { code: "21/05/05/020", lgaId: "21/05", wardId: "21/05/05", name: "BUYA" },
  { code: "21/05/05/021", lgaId: "21/05", wardId: "21/05/05", name: "T/KAWO" },
  { code: "21/05/05/022", lgaId: "21/05", wardId: "21/05/05", name: "GENDAME" },
  { code: "21/05/05/023", lgaId: "21/05", wardId: "21/05/05", name: "ZUGU" },
  { code: "21/05/05/024", lgaId: "21/05", wardId: "21/05/05", name: "GWAMBE I" },
  { code: "21/05/05/025", lgaId: "21/05", wardId: "21/05/05", name: "GWAMBE II" },
  { code: "21/05/05/026", lgaId: "21/05", wardId: "21/05/05", name: "RAHAYA" },
  { code: "21/05/05/027", lgaId: "21/05", wardId: "21/05/05", name: "BUSURA" },
  { code: "21/05/05/028", lgaId: "21/05", wardId: "21/05/05", name: "SABONGARI GABAS" },
  { code: "21/05/05/029", lgaId: "21/05", wardId: "21/05/05", name: "BUHARI MODEL" },
  { code: "21/05/05/030", lgaId: "21/05", wardId: "21/05/05", name: "T/SHIYAR WASAR KARA" },
  { code: "21/05/05/031", lgaId: "21/05", wardId: "21/05/05", name: "SARKIN BARGU" },
  { code: "21/05/05/032", lgaId: "21/05", wardId: "21/05/05", name: "GOVT LODGE KAOJE" },
  { code: "21/05/05/033", lgaId: "21/05", wardId: "21/05/05", name: "KARALLAJE MARKET" },
  { code: "21/05/05/034", lgaId: "21/05", wardId: "21/05/05", name: "GESAYE PRIMARY SCHOOL" },
  { code: "21/05/05/035", lgaId: "21/05", wardId: "21/05/05", name: "TUNGAR MU'AZU" },
  { code: "21/05/05/036", lgaId: "21/05", wardId: "21/05/05", name: "MADINA" },
  { code: "21/05/05/037", lgaId: "21/05", wardId: "21/05/05", name: "BUYA NOMADIC" },
  { code: "21/05/05/038", lgaId: "21/05", wardId: "21/05/05", name: "BEGA PRIMARY SCHOOL" },
  { code: "21/05/06/001", lgaId: "21/05", wardId: "21/05/06", name: "SHIYAR MAKARANTA" },
  { code: "21/05/06/002", lgaId: "21/05", wardId: "21/05/06", name: "SHIYAR GANDU (A)" },
  { code: "21/05/06/003", lgaId: "21/05", wardId: "21/05/06", name: "SHIYAR GANDU (B)" },
  { code: "21/05/06/004", lgaId: "21/05", wardId: "21/05/06", name: "TUNGAR AKODA" },
  { code: "21/05/06/005", lgaId: "21/05", wardId: "21/05/06", name: "TILDEJE" },
  { code: "21/05/06/006", lgaId: "21/05", wardId: "21/05/06", name: "SHIYAR MARAFA" },
  { code: "21/05/06/007", lgaId: "21/05", wardId: "21/05/06", name: "TUNGA KIBIYA" },
  { code: "21/05/06/008", lgaId: "21/05", wardId: "21/05/06", name: "RUWAN - DUTSI" },
  { code: "21/05/06/009", lgaId: "21/05", wardId: "21/05/06", name: "SABON GARIN KENDE" },
  { code: "21/05/06/010", lgaId: "21/05", wardId: "21/05/06", name: "TUNGAL BATA" },
  { code: "21/05/06/011", lgaId: "21/05", wardId: "21/05/06", name: "TUNGAL ILLO" },
  { code: "21/05/06/012", lgaId: "21/05", wardId: "21/05/06", name: "LANI BIRNI" },
  { code: "21/05/06/013", lgaId: "21/05", wardId: "21/05/06", name: "RINAYE" },
  { code: "21/05/06/014", lgaId: "21/05", wardId: "21/05/06", name: "KUMBOBO" },
  { code: "21/05/06/015", lgaId: "21/05", wardId: "21/05/06", name: "TUNGAR ALU" },
  { code: "21/05/06/016", lgaId: "21/05", wardId: "21/05/06", name: "YAKAMATA" },
  { code: "21/05/06/017", lgaId: "21/05", wardId: "21/05/06", name: "KURGU" },
  { code: "21/05/06/018", lgaId: "21/05", wardId: "21/05/06", name: "RINIYEL" },
  { code: "21/05/06/019", lgaId: "21/05", wardId: "21/05/06", name: "TUNGAR YARI" },
  { code: "21/05/07/001", lgaId: "21/05", wardId: "21/05/07", name: "LAFAGU BIRNI I" },
  { code: "21/05/07/002", lgaId: "21/05", wardId: "21/05/07", name: "LAFAGU BIRNI II" },
  { code: "21/05/07/003", lgaId: "21/05", wardId: "21/05/07", name: "TUNGAN LAFAGU" },
  { code: "21/05/07/004", lgaId: "21/05", wardId: "21/05/07", name: "TUNGAN MAJE" },
  { code: "21/05/07/005", lgaId: "21/05", wardId: "21/05/07", name: "KAWATA" },
  { code: "21/05/07/006", lgaId: "21/05", wardId: "21/05/07", name: "TUNGAN LAWAL" },
  { code: "21/05/07/007", lgaId: "21/05", wardId: "21/05/07", name: "WAHANU KWARFA" },
  { code: "21/05/07/008", lgaId: "21/05", wardId: "21/05/07", name: "GANTEN FADAMA" },
  { code: "21/05/07/009", lgaId: "21/05", wardId: "21/05/07", name: "AREGO" },
  { code: "21/05/07/010", lgaId: "21/05", wardId: "21/05/07", name: "GANTEN TUDU" },
  { code: "21/05/07/011", lgaId: "21/05", wardId: "21/05/07", name: "JIPARE" },
  { code: "21/05/07/012", lgaId: "21/05", wardId: "21/05/07", name: "TAKALAFIYA" },
  { code: "21/05/07/013", lgaId: "21/05", wardId: "21/05/07", name: "GUWARSU" },
  { code: "21/05/07/014", lgaId: "21/05", wardId: "21/05/07", name: "G.D.S.S LAFAGU" },
  { code: "21/05/07/015", lgaId: "21/05", wardId: "21/05/07", name: "GANTE PHC" },
  { code: "21/05/08/001", lgaId: "21/05", wardId: "21/05/08", name: "LOLO SHIYAR FADA" },
  { code: "21/05/08/002", lgaId: "21/05", wardId: "21/05/08", name: "TUNGAR MAIGODA" },
  { code: "21/05/08/003", lgaId: "21/05", wardId: "21/05/08", name: "KANGAKAROUS I" },
  { code: "21/05/08/004", lgaId: "21/05", wardId: "21/05/08", name: "KANGAKAROUS II" },
  { code: "21/05/08/005", lgaId: "21/05", wardId: "21/05/08", name: "NASSARAWA" },
  { code: "21/05/08/006", lgaId: "21/05", wardId: "21/05/08", name: "TUNGAN CHAMA" },
  { code: "21/05/08/007", lgaId: "21/05", wardId: "21/05/08", name: "TUNGAN KUNJI" },
  { code: "21/05/08/008", lgaId: "21/05", wardId: "21/05/08", name: "NAFA" },
  { code: "21/05/08/009", lgaId: "21/05", wardId: "21/05/08", name: "TUNGA KALGO" },
  { code: "21/05/08/010", lgaId: "21/05", wardId: "21/05/08", name: "KASATI" },
  { code: "21/05/08/011", lgaId: "21/05", wardId: "21/05/08", name: "TUNGAR SARKIN BIRKI" },
  { code: "21/05/08/012", lgaId: "21/05", wardId: "21/05/08", name: "TONDI" },
  { code: "21/05/08/013", lgaId: "21/05", wardId: "21/05/08", name: "SARBUN" },
  { code: "21/05/08/014", lgaId: "21/05", wardId: "21/05/08", name: "TUNGAN BAYE" },
  { code: "21/05/08/015", lgaId: "21/05", wardId: "21/05/08", name: "TUNGAN YAMMA" },
  { code: "21/05/08/016", lgaId: "21/05", wardId: "21/05/08", name: "GIRIS I" },
  { code: "21/05/08/017", lgaId: "21/05", wardId: "21/05/08", name: "GIRIS II" },
  { code: "21/05/08/018", lgaId: "21/05", wardId: "21/05/08", name: "TUNGAN GIRIS" },
  { code: "21/05/08/019", lgaId: "21/05", wardId: "21/05/08", name: "GATAWOUS" },
  { code: "21/05/08/020", lgaId: "21/05", wardId: "21/05/08", name: "GESHARA" },
  { code: "21/05/08/021", lgaId: "21/05", wardId: "21/05/08", name: "TUNGAN BARJE" },
  { code: "21/05/08/022", lgaId: "21/05", wardId: "21/05/08", name: "KURU - KURU" },
  { code: "21/05/08/023", lgaId: "21/05", wardId: "21/05/08", name: "ILLELA" },
  { code: "21/05/08/024", lgaId: "21/05", wardId: "21/05/08", name: "LONZON PRIMARY" },
  { code: "21/05/08/025", lgaId: "21/05", wardId: "21/05/08", name: "SARKIN ZABARMA" },
  { code: "21/05/08/026", lgaId: "21/05", wardId: "21/05/08", name: "NASSARAWA II LOLO" },
  { code: "21/05/08/027", lgaId: "21/05", wardId: "21/05/08", name: "KASATI SABONGIDA" },
  { code: "21/05/08/028", lgaId: "21/05", wardId: "21/05/08", name: "GIRIS MASHAYA" },
  { code: "21/05/09/001", lgaId: "21/05", wardId: "21/05/09", name: "MATSINKA" },
  { code: "21/05/09/002", lgaId: "21/05", wardId: "21/05/09", name: "FARDA" },
  { code: "21/05/09/003", lgaId: "21/05", wardId: "21/05/09", name: "BARGAWA" },
  { code: "21/05/09/004", lgaId: "21/05", wardId: "21/05/09", name: "ZUGUN - BAGUDU" },
  { code: "21/05/09/005", lgaId: "21/05", wardId: "21/05/09", name: "TILLALA" },
  { code: "21/05/09/006", lgaId: "21/05", wardId: "21/05/09", name: "TUNGAN JIBBO" },
  { code: "21/05/09/007", lgaId: "21/05", wardId: "21/05/09", name: "BAHINDIN" },
  { code: "21/05/09/008", lgaId: "21/05", wardId: "21/05/09", name: "GEZA" },
  { code: "21/05/09/009", lgaId: "21/05", wardId: "21/05/09", name: "ADAWA PRIMARY SCHOOL" },
  { code: "21/05/10/001", lgaId: "21/05", wardId: "21/05/10", name: "SHARABI I" },
  { code: "21/05/10/002", lgaId: "21/05", wardId: "21/05/10", name: "SHARABI II" },
  { code: "21/05/10/003", lgaId: "21/05", wardId: "21/05/10", name: "S/GARIN ZAGGA" },
  { code: "21/05/10/004", lgaId: "21/05", wardId: "21/05/10", name: "FANFARAU" },
  { code: "21/05/10/005", lgaId: "21/05", wardId: "21/05/10", name: "TUNGAN SHANGA" },
  { code: "21/05/10/006", lgaId: "21/05", wardId: "21/05/10", name: "KWANGUWAI" },
  { code: "21/05/10/007", lgaId: "21/05", wardId: "21/05/10", name: "GARANDA" },
  { code: "21/05/10/008", lgaId: "21/05", wardId: "21/05/10", name: "TUNGAN MAMMAN" },
  { code: "21/05/10/009", lgaId: "21/05", wardId: "21/05/10", name: "TUNGAN GERO" },
  { code: "21/05/10/010", lgaId: "21/05", wardId: "21/05/10", name: "MAITANBARI I" },
  { code: "21/05/10/011", lgaId: "21/05", wardId: "21/05/10", name: "MAITANBARI II" },
  { code: "21/05/11/001", lgaId: "21/05", wardId: "21/05/11", name: "ALIYU B. HARUNA" },
  { code: "21/05/11/002", lgaId: "21/05", wardId: "21/05/11", name: "SHIYAR NOMA ZAGGI" },
  { code: "21/05/11/003", lgaId: "21/05", wardId: "21/05/11", name: "AUTA HARIGA MAKAU" },
  { code: "21/05/11/004", lgaId: "21/05", wardId: "21/05/11", name: "BANI NERA/PILIYA" },
  { code: "21/05/11/005", lgaId: "21/05", wardId: "21/05/11", name: "S/DADARE" },
  { code: "21/05/11/006", lgaId: "21/05", wardId: "21/05/11", name: "SABON-BIRNIN HAUSAWA" },
  { code: "21/05/11/007", lgaId: "21/05", wardId: "21/05/11", name: "AUTA HARIGA DALLO" },
  { code: "21/05/11/008", lgaId: "21/05", wardId: "21/05/11", name: "TUNGAR - DAKA" },
  { code: "21/05/11/009", lgaId: "21/05", wardId: "21/05/11", name: "MAISOKOTO" },
  { code: "21/05/11/010", lgaId: "21/05", wardId: "21/05/11", name: "MOLAKACI" },
  { code: "21/05/11/011", lgaId: "21/05", wardId: "21/05/11", name: "T/KAKA/JIBO" },
  { code: "21/05/11/012", lgaId: "21/05", wardId: "21/05/11", name: "T/BAJI" },
  { code: "21/05/11/013", lgaId: "21/05", wardId: "21/05/11", name: "T/GUMARIN/NAGUDALE" },
  { code: "21/05/11/014", lgaId: "21/05", wardId: "21/05/11", name: "SHIYAR FULANI K" },
  { code: "21/05/11/015", lgaId: "21/05", wardId: "21/05/11", name: "SHIYAR UBANDAWAKI" },
  { code: "21/05/11/016", lgaId: "21/05", wardId: "21/05/11", name: "T/WANZAM" },
  { code: "21/05/11/017", lgaId: "21/05", wardId: "21/05/11", name: "T/MAITANDAI" },
  { code: "21/05/11/018", lgaId: "21/05", wardId: "21/05/11", name: "T/SAUNA" },
  { code: "21/05/11/019", lgaId: "21/05", wardId: "21/05/11", name: "RUGGA DIKKO" },
  { code: "21/05/11/020", lgaId: "21/05", wardId: "21/05/11", name: "T/GUMMAI/HASSAN" },
  { code: "21/05/11/021", lgaId: "21/05", wardId: "21/05/11", name: "T/WANZAM/TALHO" },
  { code: "21/05/11/022", lgaId: "21/05", wardId: "21/05/11", name: "SHIYAR NOMA K" },
  { code: "21/05/11/023", lgaId: "21/05", wardId: "21/05/11", name: "KUTURE BOREHOLE" },
  { code: "21/05/11/024", lgaId: "21/05", wardId: "21/05/11", name: "NUFARE" },
  { code: "21/05/11/025", lgaId: "21/05", wardId: "21/05/11", name: "GOVERNMENT DAY SEC SCH ZAGGA" },
  { code: "21/05/11/026", lgaId: "21/05", wardId: "21/05/11", name: "GGSS ZAGGA" },
  { code: "21/05/11/027", lgaId: "21/05", wardId: "21/05/11", name: "DANDIRE ICT" },
  { code: "21/05/11/028", lgaId: "21/05", wardId: "21/05/11", name: "LUMEL KOBO" },
  { code: "21/06/01/001", lgaId: "21/06", wardId: "21/06/01", name: "SHIYAR FADA COUNCIL CHAMBERS" },
  { code: "21/06/01/002", lgaId: "21/06", wardId: "21/06/01", name: "SHIYAR FADA MIYATTI ALLAH" },
  { code: "21/06/01/003", lgaId: "21/06", wardId: "21/06/01", name: "SHIYAR FADA G/UMARU JUNJU" },
  { code: "21/06/01/004", lgaId: "21/06", wardId: "21/06/01", name: "SHIYAR ZABARMAWA G/MAMMAN NASS." },
  { code: "21/06/01/005", lgaId: "21/06", wardId: "21/06/01", name: "SHIYAR ZABARMAWA G/NATSAFE" },
  { code: "21/06/01/006", lgaId: "21/06", wardId: "21/06/01", name: "SHIYAR ZABARAMAWA G/SARKI ZABARMAWA" },
  { code: "21/06/01/007", lgaId: "21/06", wardId: "21/06/01", name: "GRA G/DR. GULMA" },
  { code: "21/06/01/008", lgaId: "21/06", wardId: "21/06/01", name: "GRA G/KINDI ZAURO" },
  { code: "21/06/01/009", lgaId: "21/06", wardId: "21/06/01", name: "BAYAU / TASHA G/UMARU SABON GARI" },
  { code: "21/06/01/010", lgaId: "21/06", wardId: "21/06/01", name: "KASUWA G/ SARKIN FAWA" },
  { code: "21/06/01/011", lgaId: "21/06", wardId: "21/06/01", name: "BELLO WAY G/ABDU HAFIZI" },
  { code: "21/06/01/012", lgaId: "21/06", wardId: "21/06/01", name: "BELLO WAY G/WAZIRI" },
  { code: "21/06/01/013", lgaId: "21/06", wardId: "21/06/01", name: "BELLO WAY G/SAIDU MAIGISHIRI" },
  { code: "21/06/01/014", lgaId: "21/06", wardId: "21/06/01", name: "MASSALACIN GWADAN GWAJI" },
  { code: "21/06/01/015", lgaId: "21/06", wardId: "21/06/01", name: "PERM SITE GESSE QUARTERS" },
  { code: "21/06/01/016", lgaId: "21/06", wardId: "21/06/01", name: "GARKAR SUNDAY A. Z." },
  { code: "21/06/01/017", lgaId: "21/06", wardId: "21/06/01", name: "BULASA GARKAR DIKKO" },
  { code: "21/06/01/018", lgaId: "21/06", wardId: "21/06/01", name: "NURSING QUARTERS GARKAR GARBA KOKO" },
  { code: "21/06/01/019", lgaId: "21/06", wardId: "21/06/01", name: "CYBER CAFE COLLEGE OF NURSING SCIENCE BIRNIN KEBBI" },
  { code: "21/06/01/020", lgaId: "21/06", wardId: "21/06/01", name: "OFFICE OF THE SECRETARY COUNCIL OF CHIEFS" },
  { code: "21/06/01/021", lgaId: "21/06", wardId: "21/06/01", name: "BAYAN GIDAN SARKI G/LABA" },
  { code: "21/06/01/022", lgaId: "21/06", wardId: "21/06/01", name: "ABDULLAHI FODIO ISLAMIC CENTER AUDITORIUM HALL" },
  { code: "21/06/01/023", lgaId: "21/06", wardId: "21/06/01", name: "ISLAMIC CENTER LIBRARY" },
  { code: "21/06/01/024", lgaId: "21/06", wardId: "21/06/01", name: "MAGAJIN RAFI BELLO MODEL PRIMARY SCHOOL JUNJU" },
  { code: "21/06/01/025", lgaId: "21/06", wardId: "21/06/01", name: "GOVERNMENT DAY SECONDARY SCHOOL JUNJU" },
  { code: "21/06/01/026", lgaId: "21/06", wardId: "21/06/01", name: "WAZIRI UMARU NIZZAMIYA (A) NASSARAWA" },
  { code: "21/06/01/027", lgaId: "21/06", wardId: "21/06/01", name: "BOREHOLE BAYAN GIDAN MAGAJIN RAFI" },
  { code: "21/06/01/028", lgaId: "21/06", wardId: "21/06/01", name: "FILIN NASSARAWA, NASSARAWA" },
  { code: "21/06/01/029", lgaId: "21/06", wardId: "21/06/01", name: "WAZIRI UMARU MPS NASSARAWA" },
  { code: "21/06/01/030", lgaId: "21/06", wardId: "21/06/01", name: "NIZZAMIYA OVER HEAD TANK NASSARAWA" },
  { code: "21/06/01/031", lgaId: "21/06", wardId: "21/06/01", name: "OVER HEAD TANK GRA BAUCHI ROAD" },
  { code: "21/06/01/032", lgaId: "21/06", wardId: "21/06/01", name: "RIMA QUARTERS G.R.A" },
  { code: "21/06/01/033", lgaId: "21/06", wardId: "21/06/01", name: "NIPOST TERRITORIAL HEAD QUARTERS GESSE PHASE 1" },
  { code: "21/06/01/034", lgaId: "21/06", wardId: "21/06/01", name: "JODA INTERNATIONAL SCHOOL BAUCHI ROAD GRA" },
  { code: "21/06/01/035", lgaId: "21/06", wardId: "21/06/01", name: "OVERHEAD TANK KWANAR MALAM MAIDAHINI BAYAN TASHA" },
  { code: "21/06/01/036", lgaId: "21/06", wardId: "21/06/01", name: "BAYAN JAMA'A PURE WATER G/SHEHU UP BAYAN TASHA" },
  { code: "21/06/01/037", lgaId: "21/06", wardId: "21/06/01", name: "BARR BELLO MOHAMMED RILISCO MPS BAYAN TASHA" },
  { code: "21/06/01/038", lgaId: "21/06", wardId: "21/06/01", name: "DALBEJIYAR KWANAR MASALLACIN MAIGISHIRI BAYAN FILIN SUKUWA" },
  { code: "21/06/01/039", lgaId: "21/06", wardId: "21/06/01", name: "TITIN YAN TARIKITA YAR KAIWA WURIN BA'ARE BAYAN KARA" },
  { code: "21/06/01/040", lgaId: "21/06", wardId: "21/06/01", name: "OPPOSITE MASALLACIN TSOHUWA HANYAR UNGUWAR NARBA BAYAN KARA" },
  { code: "21/06/01/041", lgaId: "21/06", wardId: "21/06/01", name: "NEW PRIME ACADEMY GOTAR ALIERO BAYAN KARA" },
  { code: "21/06/01/042", lgaId: "21/06", wardId: "21/06/01", name: "TSOHUWAR KASUWA WATER TANK" },
  { code: "21/06/01/043", lgaId: "21/06", wardId: "21/06/01", name: "ALHUSNAH COMPREHENSIVE SCIENCE ACADEMY TSOHUWAR KASUWA" },
  { code: "21/06/01/044", lgaId: "21/06", wardId: "21/06/01", name: "CHINDO TEXTILE AHMADU BELLO WAY" },
  { code: "21/06/01/045", lgaId: "21/06", wardId: "21/06/01", name: "ALBARKA GUEST INN BAYAN GIDAN ALHAJI INUWA" },
  { code: "21/06/01/046", lgaId: "21/06", wardId: "21/06/01", name: "N.O.A OFFICE" },
  { code: "21/06/01/047", lgaId: "21/06", wardId: "21/06/01", name: "MINISTRY FOR LOCAL GOVERNMENT AND CHIEFTAINCY AFFAIRS" },
  { code: "21/06/01/048", lgaId: "21/06", wardId: "21/06/01", name: "ADMINISTRATIVE BLOCK MIN FOR LOCAL GOVERNMENT" },
  { code: "21/06/01/049", lgaId: "21/06", wardId: "21/06/01", name: "MTN MAST WAZIRI UMARU MPS" },
  { code: "21/06/01/050", lgaId: "21/06", wardId: "21/06/01", name: "WAZIRI UMARU NIZZAMIYA WATER TANK" },
  { code: "21/06/01/051", lgaId: "21/06", wardId: "21/06/01", name: "SHIYAR NASSARAWA G/SHANTALI" },
  { code: "21/06/01/052", lgaId: "21/06", wardId: "21/06/01", name: "ADMINISTRATIVE BLOCK NIZZAMIYA NASSARAWA" },
  { code: "21/06/01/053", lgaId: "21/06", wardId: "21/06/01", name: "GOVERNMENT DAY SECONDARY SCHOOL GWADANGAJI QUARTERS" },
  { code: "21/06/01/054", lgaId: "21/06", wardId: "21/06/01", name: "EASTERN BYE-PASS M.P.S BAYAN OANDO" },
  { code: "21/06/01/055", lgaId: "21/06", wardId: "21/06/01", name: "MOBIL KWANAR YAN TIFA" },
  { code: "21/06/01/056", lgaId: "21/06", wardId: "21/06/01", name: "GESSE BAYERO MPS RUGGAR FULANI" },
  { code: "21/06/01/057", lgaId: "21/06", wardId: "21/06/01", name: "FEDERAL STAFF SCHOOL GESSE PHASE 2." },
  { code: "21/06/01/058", lgaId: "21/06", wardId: "21/06/01", name: "ZANNAN GWANDU MPS GESSE PHASE 1" },
  { code: "21/06/01/059", lgaId: "21/06", wardId: "21/06/01", name: "REACH FOR THE STARS ACADEMY GESSE PHASE 1" },
  { code: "21/06/01/060", lgaId: "21/06", wardId: "21/06/01", name: "RAHAMA SUYA SPOT GESSE PHASE 1" },
  { code: "21/06/01/061", lgaId: "21/06", wardId: "21/06/01", name: "WAZIRI UMARU CONVOCATION GROUND ENGINEERING" },
  { code: "21/06/01/062", lgaId: "21/06", wardId: "21/06/01", name: "GEDA ACADEMY BULASA" },
  { code: "21/06/01/063", lgaId: "21/06", wardId: "21/06/01", name: "SHIYAR FADA G/NA GAMBO" },
  { code: "21/06/01/064", lgaId: "21/06", wardId: "21/06/01", name: "GIDAN BAKI FILIN MARIYA" },
  { code: "21/06/02/001", lgaId: "21/06", wardId: "21/06/02", name: "MAKERA GANDU PRISON QUARTERS" },
  { code: "21/06/02/002", lgaId: "21/06", wardId: "21/06/02", name: "MAKERA GANDU G/MOH'D UMARU)" },
  { code: "21/06/02/003", lgaId: "21/06", wardId: "21/06/02", name: "MAKERAR GANDU G/MAAJI MANU" },
  { code: "21/06/02/004", lgaId: "21/06", wardId: "21/06/02", name: "MAKERAR GANDU GIDAN DAN IRO" },
  { code: "21/06/02/005", lgaId: "21/06", wardId: "21/06/02", name: "MAKERAR GANDU W.T.C." },
  { code: "21/06/02/006", lgaId: "21/06", wardId: "21/06/02", name: "MAKERAR GANDU G/MAI ALELU" },
  { code: "21/06/02/007", lgaId: "21/06", wardId: "21/06/02", name: "MAKERAR GANDU GOVT. SCIENCE COLLEGE" },
  { code: "21/06/02/008", lgaId: "21/06", wardId: "21/06/02", name: "MAKERAR GANDU BUHARI MODEL PRI.SCH." },
  { code: "21/06/02/009", lgaId: "21/06", wardId: "21/06/02", name: "SHIYAR SARAKUNA G/MAJIDADI" },
  { code: "21/06/02/010", lgaId: "21/06", wardId: "21/06/02", name: "SHIYAR SARAKUNA G/WALI" },
  { code: "21/06/02/011", lgaId: "21/06", wardId: "21/06/02", name: "UNG. DAMBO G/HAKIML UNG. DAMBO" },
  { code: "21/06/02/012", lgaId: "21/06", wardId: "21/06/02", name: "KUDANCIN NASS G/NOMA MAIHATSI" },
  { code: "21/06/02/013", lgaId: "21/06", wardId: "21/06/02", name: "KUDANCIN NASAS H.A.T.C. SECTERIAT" },
  { code: "21/06/02/014", lgaId: "21/06", wardId: "21/06/02", name: "KUDANCIN NASS G/BALA SANI KANGIWA" },
  { code: "21/06/02/015", lgaId: "21/06", wardId: "21/06/02", name: "NASS TSAKIYA G/ISA KWAIFA" },
  { code: "21/06/02/016", lgaId: "21/06", wardId: "21/06/02", name: "RAFIN ATIKU G/HALIRU ABUBAKAR" },
  { code: "21/06/02/017", lgaId: "21/06", wardId: "21/06/02", name: "RAFIN ATIKU G/MARIGAYI SHEHU AUDITOR" },
  { code: "21/06/02/018", lgaId: "21/06", wardId: "21/06/02", name: "RAFIN ATIKU G/SARDAUNAN NASS" },
  { code: "21/06/02/019", lgaId: "21/06", wardId: "21/06/02", name: "ILLELAR YARI MPS" },
  { code: "21/06/02/020", lgaId: "21/06", wardId: "21/06/02", name: "HAJIYA KUBURA JUNIOR SECONDARY SCHOOL" },
  { code: "21/06/02/021", lgaId: "21/06", wardId: "21/06/02", name: "GANDUN KAYA BEHIND NAGARI SCIENCE COLLEGE" },
  { code: "21/06/02/022", lgaId: "21/06", wardId: "21/06/02", name: "KWANAR DAWAKI SHIYAR SARAKUNA" },
  { code: "21/06/02/023", lgaId: "21/06", wardId: "21/06/02", name: "KANTIN DAN ABASHE SHIYAR SARAKUNA" },
  { code: "21/06/02/024", lgaId: "21/06", wardId: "21/06/02", name: "ATIKU BAGUDU JUNIOR SECONDARY SCHOOL" },
  { code: "21/06/02/025", lgaId: "21/06", wardId: "21/06/02", name: "ATIKU BAGUDU MODEL SCIENCE PRIMARY SCHOOL MAKERAR GANDU" },
  { code: "21/06/02/026", lgaId: "21/06", wardId: "21/06/02", name: "FOMWAN MAKERAR GANDU" },
  { code: "21/06/02/027", lgaId: "21/06", wardId: "21/06/02", name: "STAFF QUARTERS W.T.C BIRNIN KEBBI" },
  { code: "21/06/02/028", lgaId: "21/06", wardId: "21/06/02", name: "NAMS WATER SOLUTIONS UNITY GIRLS COLLEGE" },
  { code: "21/06/02/029", lgaId: "21/06", wardId: "21/06/02", name: "R.E.B WORK SHOP MAKERAR GANDU" },
  { code: "21/06/02/030", lgaId: "21/06", wardId: "21/06/02", name: "FEDERAL HIGH COURT ABDULLAHI FODIO ROAD" },
  { code: "21/06/02/031", lgaId: "21/06", wardId: "21/06/02", name: "TOWN HALL SKILLS AQUISITION CENTRE BEHIND CST" },
  { code: "21/06/02/032", lgaId: "21/06", wardId: "21/06/02", name: "WAZIRI UMARU FEDERAL POLYTECHNIC CST BIRNIN KEBBI" },
  { code: "21/06/02/033", lgaId: "21/06", wardId: "21/06/02", name: "STAFF QUARTERS NAGARI COLLEGE" },
  { code: "21/06/02/034", lgaId: "21/06", wardId: "21/06/02", name: "AUDITORIUM HALL NAGARI COLLEGE" },
  { code: "21/06/02/035", lgaId: "21/06", wardId: "21/06/02", name: "FRENCH LEARNING CENTRE MAKERAR GANDU" },
  { code: "21/06/02/036", lgaId: "21/06", wardId: "21/06/02", name: "KAURAN GWANDU MPS" },
  { code: "21/06/02/037", lgaId: "21/06", wardId: "21/06/02", name: "ADAMU GULMA MPS" },
  { code: "21/06/02/038", lgaId: "21/06", wardId: "21/06/02", name: "GWANDU EMIRATE MPS" },
  { code: "21/06/02/039", lgaId: "21/06", wardId: "21/06/02", name: "UNGUWAR DAMBO MODEL PRIMARY SCHOOL" },
  { code: "21/06/02/040", lgaId: "21/06", wardId: "21/06/02", name: "G/HASSAN USMAN SHIYAR SARAKUNA" },
  { code: "21/06/02/041", lgaId: "21/06", wardId: "21/06/02", name: "ARMY DAY BOYS SECONDARY SCHOOL" },
  { code: "21/06/02/042", lgaId: "21/06", wardId: "21/06/02", name: "KEBBI STATE FIRE SERVICE H.A.T.C" },
  { code: "21/06/02/043", lgaId: "21/06", wardId: "21/06/02", name: "ENVIRONMENTAL PROTECTION AGENCY H.A. T.C" },
  { code: "21/06/02/044", lgaId: "21/06", wardId: "21/06/02", name: "MINISTRY OF WORKS H.A.T.C" },
  { code: "21/06/02/045", lgaId: "21/06", wardId: "21/06/02", name: "UMARU ILALU MPS" },
  { code: "21/06/02/046", lgaId: "21/06", wardId: "21/06/02", name: "MINISTRY FOR HIGHER EDUCATION H.A.T.C BIRNIN KEBBI" },
  { code: "21/06/02/047", lgaId: "21/06", wardId: "21/06/02", name: "ARMY DAY SEC. SCH. GIRLS" },
  { code: "21/06/02/048", lgaId: "21/06", wardId: "21/06/02", name: "UMARUN BARGA NASSARAWA II" },
  { code: "21/06/02/049", lgaId: "21/06", wardId: "21/06/02", name: "UMARU SHINKAFI MEDICAID" },
  { code: "21/06/02/050", lgaId: "21/06", wardId: "21/06/02", name: "SADDAU PLAZA RAFIN ATIKU" },
  { code: "21/06/02/051", lgaId: "21/06", wardId: "21/06/02", name: "SALAMATU HUSSAINI GIRL SECONDARY SCHOOL" },
  { code: "21/06/02/052", lgaId: "21/06", wardId: "21/06/02", name: "ICT CENTRE SALAMATU HUSSAINI GIRLS SECONDRY SCHOOL BIRNIN KEBBI" },
  { code: "21/06/02/053", lgaId: "21/06", wardId: "21/06/02", name: "GOVERNMENT DAY SECONDARY SCHOOL MAKERAR GANDU" },
  { code: "21/06/02/054", lgaId: "21/06", wardId: "21/06/02", name: "NIMC MAKERAR GANDU" },
  { code: "21/06/02/055", lgaId: "21/06", wardId: "21/06/02", name: "PUBLIC COMPLAINTS COMMISSION RAFIN ATIKU" },
  { code: "21/06/03/001", lgaId: "21/06", wardId: "21/06/03", name: "MAJEMA G/ SARKIN KARMA" },
  { code: "21/06/03/002", lgaId: "21/06", wardId: "21/06/03", name: "MAJEMA G/H/UMARU LORI" },
  { code: "21/06/03/003", lgaId: "21/06", wardId: "21/06/03", name: "TUDUN WADA G/LIMAN SARKI" },
  { code: "21/06/03/004", lgaId: "21/06", wardId: "21/06/03", name: "BAITI LIMANCI G/LADAN NA MUSA" },
  { code: "21/06/03/005", lgaId: "21/06", wardId: "21/06/03", name: "BAITI G/UBAN DOMA" },
  { code: "21/06/03/006", lgaId: "21/06", wardId: "21/06/03", name: "S/LABBO MAIJIRGI G/LABBO MAIJIRGI" },
  { code: "21/06/03/007", lgaId: "21/06", wardId: "21/06/03", name: "MAJEMA G/SHEHU GAGA" },
  { code: "21/06/03/008", lgaId: "21/06", wardId: "21/06/03", name: "TUDUN WADA G/MAGATARKARDA" },
  { code: "21/06/03/009", lgaId: "21/06", wardId: "21/06/03", name: "TAKALAN G/HAKIMI" },
  { code: "21/06/03/010", lgaId: "21/06", wardId: "21/06/03", name: "TUDUN WADA G/GAGO" },
  { code: "21/06/03/011", lgaId: "21/06", wardId: "21/06/03", name: "TAKALAU G/ BOYI MAIRAKE" },
  { code: "21/06/03/012", lgaId: "21/06", wardId: "21/06/03", name: "TUDUN WADA G/IYAN B/KEBBI" },
  { code: "21/06/03/013", lgaId: "21/06", wardId: "21/06/03", name: "BEHIND PRESIDENTIAL LODGE MPS" },
  { code: "21/06/03/014", lgaId: "21/06", wardId: "21/06/03", name: "GANGAREN AMA WATER TANK" },
  { code: "21/06/03/015", lgaId: "21/06", wardId: "21/06/03", name: "GOVERNMENT DAY SECONDARY SCHOOL GRA NEPA" },
  { code: "21/06/03/016", lgaId: "21/06", wardId: "21/06/03", name: "JUSTICE IBRAHIM UMAR MPS" },
  { code: "21/06/03/017", lgaId: "21/06", wardId: "21/06/03", name: "BAITI MPS TUDUN WADA" },
  { code: "21/06/03/018", lgaId: "21/06", wardId: "21/06/03", name: "TUDUN WADA G/AUDU KAFINTA BYE WATER TANK" },
  { code: "21/06/03/019", lgaId: "21/06", wardId: "21/06/03", name: "MAGAJIN GARI MPS TUDUN WADA" },
  { code: "21/06/03/020", lgaId: "21/06", wardId: "21/06/03", name: "SANUSI ZAKI HOUSE (JIMCY) TUDUN WADA MPS" },
  { code: "21/06/03/021", lgaId: "21/06", wardId: "21/06/03", name: "MINISTRY OF WORKS AND TRANSPORT TUDUN WADA I" },
  { code: "21/06/03/022", lgaId: "21/06", wardId: "21/06/03", name: "MINISTRY OF WORK AND TRANSPORT TUDUN WADA II" },
  { code: "21/06/03/023", lgaId: "21/06", wardId: "21/06/03", name: "MINISTRY OF LABOUR AND EMPLOYMENT TUDUN WADA" },
  { code: "21/06/03/024", lgaId: "21/06", wardId: "21/06/03", name: "TAKALAU PRIMARY HEALTH CENTRE" },
  { code: "21/06/03/025", lgaId: "21/06", wardId: "21/06/03", name: "DR YAHAYA SHANTALI MPS TAKALAU" },
  { code: "21/06/03/026", lgaId: "21/06", wardId: "21/06/03", name: "SABONGIDA WATER TANK TAKALAU" },
  { code: "21/06/03/027", lgaId: "21/06", wardId: "21/06/03", name: "MAJEMA FILIN DARE" },
  { code: "21/06/03/028", lgaId: "21/06", wardId: "21/06/03", name: "FILIN SARKI BOREHOLE NEAR MALAM BUWAI SCHOOL" },
  { code: "21/06/03/029", lgaId: "21/06", wardId: "21/06/03", name: "MAKERAR DAN GAIDA BAITI" },
  { code: "21/06/03/030", lgaId: "21/06", wardId: "21/06/03", name: "RANGON KADI" },
  { code: "21/06/03/031", lgaId: "21/06", wardId: "21/06/03", name: "OVERHEAD TANK OPPOSITE RANGON KADI TUDUN WADA" },
  { code: "21/06/03/032", lgaId: "21/06", wardId: "21/06/03", name: "GANGAREN MAJEMA FILIN MUTTAKA DAN GADO." },
  { code: "21/06/03/033", lgaId: "21/06", wardId: "21/06/03", name: "HISBAH OFFICE YAR YARA" },
  { code: "21/06/04/001", lgaId: "21/06", wardId: "21/06/04", name: "SHIYAR MALA G/MAIAJI SA'ADU" },
  { code: "21/06/04/002", lgaId: "21/06", wardId: "21/06/04", name: "ZORAMAWA G/YARA NATA'AKA" },
  { code: "21/06/04/003", lgaId: "21/06", wardId: "21/06/04", name: "ZORAMAWA G/DANGALADIMA BELLO" },
  { code: "21/06/04/004", lgaId: "21/06", wardId: "21/06/04", name: "ZORAMAWA G/SHEHU ZALAKA" },
  { code: "21/06/04/005", lgaId: "21/06", wardId: "21/06/04", name: "ILLECAR UYARI G/ARZIKA ASBIN" },
  { code: "21/06/04/006", lgaId: "21/06", wardId: "21/06/04", name: "KOFAR DINDI G/ARZIKA NA ZAURO" },
  { code: "21/06/04/007", lgaId: "21/06", wardId: "21/06/04", name: "SABON BIRNI G/GWANGO GUMBA" },
  { code: "21/06/04/008", lgaId: "21/06", wardId: "21/06/04", name: "DUTSIN IDI G/DANDARE BAGE" },
  { code: "21/06/04/009", lgaId: "21/06", wardId: "21/06/04", name: "GAMAGIRA G/ALH. JAFARU" },
  { code: "21/06/04/010", lgaId: "21/06", wardId: "21/06/04", name: "YANYARA G/SANDA BUNZA" },
  { code: "21/06/04/011", lgaId: "21/06", wardId: "21/06/04", name: "KOFAR DINDI G/DANKALA" },
  { code: "21/06/04/012", lgaId: "21/06", wardId: "21/06/04", name: "WATER TANK OPPOSITE GIDAN NAGODI GORIBBU" },
  { code: "21/06/04/013", lgaId: "21/06", wardId: "21/06/04", name: "MOHAMMED LAYYA NIZZAMIYA MPS" },
  { code: "21/06/04/014", lgaId: "21/06", wardId: "21/06/04", name: "KOFAR KOLA WATER TANK OPPOSITE GIDAN AUDUN GILU" },
  { code: "21/06/04/015", lgaId: "21/06", wardId: "21/06/04", name: "YAR YARA TOWN MPS" },
  { code: "21/06/04/016", lgaId: "21/06", wardId: "21/06/04", name: "ZORAMAWA BAKIN MURNA" },
  { code: "21/06/04/017", lgaId: "21/06", wardId: "21/06/04", name: "ILLELAR YARI DISPENSARY" },
  { code: "21/06/04/018", lgaId: "21/06", wardId: "21/06/04", name: "GANGAREN DAJI G/ ALHAJI BANDI MAI SAKAI" },
  { code: "21/06/04/019", lgaId: "21/06", wardId: "21/06/04", name: "MALALA WATER TANK NEAR G/JABBO GWAMNA" },
  { code: "21/06/04/020", lgaId: "21/06", wardId: "21/06/04", name: "YAR GADA, LOKON MAGAJI RIJIYAR DAN AYA" },
  { code: "21/06/04/021", lgaId: "21/06", wardId: "21/06/04", name: "GARKAR KWACCIYA G/MALAM ALIYU TSOHO" },
  { code: "21/06/04/022", lgaId: "21/06", wardId: "21/06/04", name: "DUTSIN IDI WATER TANK G/MALAM ALIYU DAN MALAM" },
  { code: "21/06/04/023", lgaId: "21/06", wardId: "21/06/04", name: "LOKON AREWA G/HAKIMI HOMA" },
  { code: "21/06/04/024", lgaId: "21/06", wardId: "21/06/04", name: "KOFAR KOLA G/MAGAJIN GARI" },
  { code: "21/06/05/001", lgaId: "21/06", wardId: "21/06/05", name: "TARASA G/LIMAN TARASA" },
  { code: "21/06/05/002", lgaId: "21/06", wardId: "21/06/05", name: "TARASA G/UMARU LIMAN" },
  { code: "21/06/05/003", lgaId: "21/06", wardId: "21/06/05", name: "TARASA G/UMARU" },
  { code: "21/06/05/004", lgaId: "21/06", wardId: "21/06/05", name: "ILOLA G/M/TEUNIT" },
  { code: "21/06/05/005", lgaId: "21/06", wardId: "21/06/05", name: "ILOLA TVC ILOLA GUNRGWABE" },
  { code: "21/06/05/006", lgaId: "21/06", wardId: "21/06/05", name: "ILOLA G/M/FARI" },
  { code: "21/06/05/007", lgaId: "21/06", wardId: "21/06/05", name: "BADARIYA FILLIN MASALLAU" },
  { code: "21/06/05/008", lgaId: "21/06", wardId: "21/06/05", name: "BADARIYA G/UMARU SAJE" },
  { code: "21/06/05/009", lgaId: "21/06", wardId: "21/06/05", name: "WURO MALIKI G/AMIRU" },
  { code: "21/06/05/010", lgaId: "21/06", wardId: "21/06/05", name: "UNG. KAYI G/HAKIMI" },
  { code: "21/06/05/011", lgaId: "21/06", wardId: "21/06/05", name: "UNG. GERO G/HAKIMI" },
  { code: "21/06/05/012", lgaId: "21/06", wardId: "21/06/05", name: "DUKKOWO G/A. DUKKUWO" },
  { code: "21/06/05/013", lgaId: "21/06", wardId: "21/06/05", name: "TARASA DISPENSARY TARASA" },
  { code: "21/06/05/014", lgaId: "21/06", wardId: "21/06/05", name: "KOLA MPS" },
  { code: "21/06/05/015", lgaId: "21/06", wardId: "21/06/05", name: "BAYAN KATANGA G/ABUBAKAR KOLA" },
  { code: "21/06/05/016", lgaId: "21/06", wardId: "21/06/05", name: "WATER TANK KOFAR YAMMA KOLA" },
  { code: "21/06/05/017", lgaId: "21/06", wardId: "21/06/05", name: "G.D.SS KOLA" },
  { code: "21/06/05/018", lgaId: "21/06", wardId: "21/06/05", name: "WURO NORU NOMADIC M.P.S BADARIYA" },
  { code: "21/06/05/019", lgaId: "21/06", wardId: "21/06/05", name: "GREATER HIGH SCHOOL KWANAR U.S M.T.N MAST" },
  { code: "21/06/05/020", lgaId: "21/06", wardId: "21/06/05", name: "ABUBAKAR NADANIYA M.P.S BADARIYA" },
  { code: "21/06/05/021", lgaId: "21/06", wardId: "21/06/05", name: "G.D.S.S NADANIYA BADARIYA" },
  { code: "21/06/05/022", lgaId: "21/06", wardId: "21/06/05", name: "PRIMARY HEALTH CENTRE BADARIYA" },
  { code: "21/06/05/023", lgaId: "21/06", wardId: "21/06/05", name: "OPPOSITE MOPOL TRANSFORMER BADARIYA" },
  { code: "21/06/05/024", lgaId: "21/06", wardId: "21/06/05", name: "KWANAR YAN TILLI" },
  { code: "21/06/05/025", lgaId: "21/06", wardId: "21/06/05", name: "ABI SEC. SCHOOL BADARIYA" },
  { code: "21/06/05/026", lgaId: "21/06", wardId: "21/06/05", name: "KWANAR GIDAN RUWA DIGGI BADARIYA" },
  { code: "21/06/05/027", lgaId: "21/06", wardId: "21/06/05", name: "ROYAL LIVESTOCK TRAINING CENTRE KWANAR ALI BAGUDO" },
  { code: "21/06/05/028", lgaId: "21/06", wardId: "21/06/05", name: "KWANAR MASALLACIN KHALIFA NAYALWA" },
  { code: "21/06/05/029", lgaId: "21/06", wardId: "21/06/05", name: "WATER TANK KWANAR YAN JAKKAI" },
  { code: "21/06/05/030", lgaId: "21/06", wardId: "21/06/05", name: "KWANAR MALAM NA GUJIYA BADARIYA" },
  { code: "21/06/05/031", lgaId: "21/06", wardId: "21/06/05", name: "DISPENSARY WURO MALIKI" },
  { code: "21/06/06/001", lgaId: "21/06", wardId: "21/06/06", name: "MAKERA AREWA G/LIMAN" },
  { code: "21/06/06/002", lgaId: "21/06", wardId: "21/06/06", name: "MAKERA KUDU GARKAR HABIBU" },
  { code: "21/06/06/003", lgaId: "21/06", wardId: "21/06/06", name: "MAKERA YAMMA G/MUSA RIJIYA" },
  { code: "21/06/06/004", lgaId: "21/06", wardId: "21/06/06", name: "UNG. SANI G/HAKIMI" },
  { code: "21/06/06/005", lgaId: "21/06", wardId: "21/06/06", name: "JAWO G/HAKIMN SAWO" },
  { code: "21/06/06/006", lgaId: "21/06", wardId: "21/06/06", name: "TUWARI G/HAKIMIN TUWARI" },
  { code: "21/06/06/007", lgaId: "21/06", wardId: "21/06/06", name: "DANYAKU G/HAKIMI" },
  { code: "21/06/06/008", lgaId: "21/06", wardId: "21/06/06", name: "UNG. DOGO G/HAKIM UNG. DOGO" },
  { code: "21/06/06/009", lgaId: "21/06", wardId: "21/06/06", name: "LIMANCHI G/NAMATA MAKERA" },
  { code: "21/06/06/010", lgaId: "21/06", wardId: "21/06/06", name: "G/GUNABI MAKERA YAMMA" },
  { code: "21/06/07/001", lgaId: "21/06", wardId: "21/06/07", name: "MAURIDA TVC MAURIDA" },
  { code: "21/06/07/002", lgaId: "21/06", wardId: "21/06/07", name: "UNG. MAI'ARSUN G HAKIMI" },
  { code: "21/06/07/003", lgaId: "21/06", wardId: "21/06/07", name: "BABBAN DUTSI TVC BABBAN DUTSI" },
  { code: "21/06/07/004", lgaId: "21/06", wardId: "21/06/07", name: "GWAMBARA TVC GWAMBARA" },
  { code: "21/06/07/005", lgaId: "21/06", wardId: "21/06/07", name: "UNG. MIJIN NANA G/HAKIMI" },
  { code: "21/06/07/006", lgaId: "21/06", wardId: "21/06/07", name: "BUNGA PRIMARY SCHOOL BUNGA" },
  { code: "21/06/07/007", lgaId: "21/06", wardId: "21/06/07", name: "UNG. BAGUDU G/HAKIMI" },
  { code: "21/06/07/008", lgaId: "21/06", wardId: "21/06/07", name: "UNG. GADON KURA G/HAKIMI" },
  { code: "21/06/07/009", lgaId: "21/06", wardId: "21/06/07", name: "SANDAGU/U/BAWA KARKASHIN DORAWA" },
  { code: "21/06/07/010", lgaId: "21/06", wardId: "21/06/07", name: "KARYO FILI FILIN KURI KARYO" },
  { code: "21/06/07/011", lgaId: "21/06", wardId: "21/06/07", name: "KWASANDI G/HAKIMI KWASANDI" },
  { code: "21/06/07/012", lgaId: "21/06", wardId: "21/06/07", name: "ALABANI G/HAKIMI ALABANI" },
  { code: "21/06/07/013", lgaId: "21/06", wardId: "21/06/07", name: "ALFAGAI G/HAKIMI ALFAGAI" },
  { code: "21/06/07/014", lgaId: "21/06", wardId: "21/06/07", name: "UNG. SAINI GADO G/HAKIMI" },
  { code: "21/06/07/015", lgaId: "21/06", wardId: "21/06/07", name: "KWASANDI" },
  { code: "21/06/07/016", lgaId: "21/06", wardId: "21/06/07", name: "UNGUWAR SAINI" },
  { code: "21/06/07/017", lgaId: "21/06", wardId: "21/06/07", name: "ALFAGAI M.P.S ALFAGAI" },
  { code: "21/06/07/018", lgaId: "21/06", wardId: "21/06/07", name: "KARYO MPS KARYO" },
  { code: "21/06/07/019", lgaId: "21/06", wardId: "21/06/07", name: "DANBAGE MPS DANBAGE" },
  { code: "21/06/07/020", lgaId: "21/06", wardId: "21/06/07", name: "BABBAN DUTSI G/MAI AREWA" },
  { code: "21/06/07/021", lgaId: "21/06", wardId: "21/06/07", name: "MARINA MAURIDA" },
  { code: "21/06/08/001", lgaId: "21/06", wardId: "21/06/08", name: "GWADAN GAJI M.P.S. GWANDANGAJI" },
  { code: "21/06/08/002", lgaId: "21/06", wardId: "21/06/08", name: "BANIGATARI/YAMMANUARI G/HAKIMI YAMMARI" },
  { code: "21/06/08/003", lgaId: "21/06", wardId: "21/06/08", name: "YAWURAWA G/SABO WAKILI" },
  { code: "21/06/08/004", lgaId: "21/06", wardId: "21/06/08", name: "BUSAWA GMAIRIGA WAKILI" },
  { code: "21/06/08/005", lgaId: "21/06", wardId: "21/06/08", name: "BANIGATARI G/MAGAJI" },
  { code: "21/06/08/006", lgaId: "21/06", wardId: "21/06/08", name: "KABAWA KABAWA MASSACINCI" },
  { code: "21/06/08/007", lgaId: "21/06", wardId: "21/06/08", name: "BUSAWA KASUWAR DAJI BUSAWA" },
  { code: "21/06/08/008", lgaId: "21/06", wardId: "21/06/08", name: "KAWARA G/UBANDAWAKI KAWARA" },
  { code: "21/06/08/009", lgaId: "21/06", wardId: "21/06/08", name: "GAZO G/DIKKO GAZO" },
  { code: "21/06/08/010", lgaId: "21/06", wardId: "21/06/08", name: "KASUWA DAJI" },
  { code: "21/06/08/011", lgaId: "21/06", wardId: "21/06/08", name: "GIGAJI MASALLACI (DAN - FILI)" },
  { code: "21/06/08/012", lgaId: "21/06", wardId: "21/06/08", name: "GWADANGAJI MPS NURSERY SECTION II" },
  { code: "21/06/08/013", lgaId: "21/06", wardId: "21/06/08", name: "PEARL HARBOUR MODEL ACADEMY GWADANGAJI" },
  { code: "21/06/08/014", lgaId: "21/06", wardId: "21/06/08", name: "GWADANGAJI TASHA" },
  { code: "21/06/08/015", lgaId: "21/06", wardId: "21/06/08", name: "ALIERO QUARTERS GIDAN RUWA" },
  { code: "21/06/08/016", lgaId: "21/06", wardId: "21/06/08", name: "ALEIRO QUARTERS MPS" },
  { code: "21/06/08/017", lgaId: "21/06", wardId: "21/06/08", name: "DANMANYA ANIMAL CHEMIST" },
  { code: "21/06/08/018", lgaId: "21/06", wardId: "21/06/08", name: "YARMAMARI GIDAN RUWA GWADANGAJI" },
  { code: "21/06/08/019", lgaId: "21/06", wardId: "21/06/08", name: "YAWURAWA INJIMIN ZUHURI" },
  { code: "21/06/08/020", lgaId: "21/06", wardId: "21/06/08", name: "BUSAWA FILIN SADO BAWA KADE" },
  { code: "21/06/08/021", lgaId: "21/06", wardId: "21/06/08", name: "BANI GATARI SHARI'A COURT" },
  { code: "21/06/08/022", lgaId: "21/06", wardId: "21/06/08", name: "KABAWA GIDAN RUWA" },
  { code: "21/06/08/023", lgaId: "21/06", wardId: "21/06/08", name: "KABAWA KASUWAR GARI" },
  { code: "21/06/08/024", lgaId: "21/06", wardId: "21/06/08", name: "KASUWA DAJI DARBEJUN ALA" },
  { code: "21/06/08/025", lgaId: "21/06", wardId: "21/06/08", name: "GWADANGAJI MDGS CLINIC" },
  { code: "21/06/09/001", lgaId: "21/06", wardId: "21/06/09", name: "TUNGAR BUZU G/H/TUGAN BUZU" },
  { code: "21/06/09/002", lgaId: "21/06", wardId: "21/06/09", name: "SABON GARI M.P.S. S/GARI ZAURO" },
  { code: "21/06/09/003", lgaId: "21/06", wardId: "21/06/09", name: "UNG. ZABARMAWA G/H/ UNG. ZABARMAWA" },
  { code: "21/06/09/004", lgaId: "21/06", wardId: "21/06/09", name: "HAMMARI TVC HAMMARI" },
  { code: "21/06/09/005", lgaId: "21/06", wardId: "21/06/09", name: "RIJIR NAYE G/UMARU DALHATU" },
  { code: "21/06/09/006", lgaId: "21/06", wardId: "21/06/09", name: "ZAURO G/DIKKO N. ZAURO" },
  { code: "21/06/09/007", lgaId: "21/06", wardId: "21/06/09", name: "GANDEWO G/ALHAJI NA ALLAH G." },
  { code: "21/06/09/008", lgaId: "21/06", wardId: "21/06/09", name: "BAGGO G/ALH. JABBO" },
  { code: "21/06/09/009", lgaId: "21/06", wardId: "21/06/09", name: "JAGARAWO G/ALH. ANGO" },
  { code: "21/06/09/010", lgaId: "21/06", wardId: "21/06/09", name: "ZAURO G/DANTSINO" },
  { code: "21/06/09/011", lgaId: "21/06", wardId: "21/06/09", name: "ZAURO G/ DIKKO" },
  { code: "21/06/09/012", lgaId: "21/06", wardId: "21/06/09", name: "SABON GARI ZAURO M.P.S SELF-HELP PROJECT II" },
  { code: "21/06/09/013", lgaId: "21/06", wardId: "21/06/09", name: "ZAURO HEALTH FACILITY, ZAURO" },
  { code: "21/06/09/014", lgaId: "21/06", wardId: "21/06/09", name: "YAGIDARE FILIN GOJE ZAURO" },
  { code: "21/06/09/015", lgaId: "21/06", wardId: "21/06/09", name: "RIJIYAR SHEHI ALI ZAURO" },
  { code: "21/06/09/016", lgaId: "21/06", wardId: "21/06/09", name: "RIJIYAR RAFI BUJE ZAURO" },
  { code: "21/06/09/017", lgaId: "21/06", wardId: "21/06/09", name: "GANDEWO FILIN MONDAY NAKWALBA ZAURO" },
  { code: "21/06/09/018", lgaId: "21/06", wardId: "21/06/09", name: "ILLELA JAGARAWO" },
  { code: "21/06/10/001", lgaId: "21/06", wardId: "21/06/10", name: "GAWASSU MAKARANTA" },
  { code: "21/06/10/002", lgaId: "21/06", wardId: "21/06/10", name: "AKWARA G/MAGAJI" },
  { code: "21/06/10/003", lgaId: "21/06", wardId: "21/06/10", name: "DAMAWA G/DIKKO DAMAWA" },
  { code: "21/06/10/004", lgaId: "21/06", wardId: "21/06/10", name: "GORIYO G/HAKIMIN GORIYO" },
  { code: "21/06/10/005", lgaId: "21/06", wardId: "21/06/10", name: "MAIFULANI GARUAR WAKILI" },
  { code: "21/06/10/006", lgaId: "21/06", wardId: "21/06/10", name: "GAIWAKO G/HAKIMIN GAIN ALLO" },
  { code: "21/06/10/007", lgaId: "21/06", wardId: "21/06/10", name: "GURAGURI G/MAIYAKI" },
  { code: "21/06/10/008", lgaId: "21/06", wardId: "21/06/10", name: "LITTAGAWO G/DIKKO" },
  { code: "21/06/10/009", lgaId: "21/06", wardId: "21/06/10", name: "TAKALAFIYA G/HAKIMI" },
  { code: "21/06/10/010", lgaId: "21/06", wardId: "21/06/10", name: "UNG. NASAMU G/DIKKO" },
  { code: "21/06/10/011", lgaId: "21/06", wardId: "21/06/10", name: "UNG. SARKI G/MARAFA" },
  { code: "21/06/10/012", lgaId: "21/06", wardId: "21/06/10", name: "J.S.S GAWASSU" },
  { code: "21/06/10/013", lgaId: "21/06", wardId: "21/06/10", name: "SHIYAR FULANI G/MANU DAMANA" },
  { code: "21/06/10/014", lgaId: "21/06", wardId: "21/06/10", name: "RIJIYAR ALHAJIKAKALE G/DAN BADI DAMANA" },
  { code: "21/06/11/001", lgaId: "21/06", wardId: "21/06/11", name: "KARDI G/SARKIN KABI" },
  { code: "21/06/11/002", lgaId: "21/06", wardId: "21/06/11", name: "KARDI G/DAWSABON GARI" },
  { code: "21/06/11/003", lgaId: "21/06", wardId: "21/06/11", name: "KARDI G/SARKIN BUSSA" },
  { code: "21/06/11/004", lgaId: "21/06", wardId: "21/06/11", name: "KARDI G/ SARKIN HAUSAWA" },
  { code: "21/06/11/005", lgaId: "21/06", wardId: "21/06/11", name: "KARDI KASUWAR DAJI" },
  { code: "21/06/11/006", lgaId: "21/06", wardId: "21/06/11", name: "YAMAMA G/NA'IBIN YAMAMA" },
  { code: "21/06/11/007", lgaId: "21/06", wardId: "21/06/11", name: "YAMAMA G/HAKIMIN HARASAWA" },
  { code: "21/06/11/008", lgaId: "21/06", wardId: "21/06/11", name: "YAMAMA G/HAKIMI JANBAKI" },
  { code: "21/06/11/009", lgaId: "21/06", wardId: "21/06/11", name: "YAMAMA G/HAKIMIN UNG. NARBA" },
  { code: "21/06/11/010", lgaId: "21/06", wardId: "21/06/11", name: "YAMAMA G/H/SABON GARI" },
  { code: "21/06/11/011", lgaId: "21/06", wardId: "21/06/11", name: "YAMAMA G/H/ UNG. NAINU" },
  { code: "21/06/11/012", lgaId: "21/06", wardId: "21/06/11", name: "NUFAWA G/MAGAJIN NUFAWA" },
  { code: "21/06/11/013", lgaId: "21/06", wardId: "21/06/11", name: "NUFUWA G/DUKKON MATANKARI" },
  { code: "21/06/11/014", lgaId: "21/06", wardId: "21/06/11", name: "NUFUWA G/HAKIMIN WASABA" },
  { code: "21/06/11/015", lgaId: "21/06", wardId: "21/06/11", name: "NUFUWA BAKIN KASUWA KARDI" },
  { code: "21/06/11/016", lgaId: "21/06", wardId: "21/06/11", name: "GIDAN SARKIN KASUWA" },
  { code: "21/06/11/017", lgaId: "21/06", wardId: "21/06/11", name: "KWARTAGI TAFKIN KORE" },
  { code: "21/06/11/018", lgaId: "21/06", wardId: "21/06/11", name: "ALIYU MUSA MPS KARDI" },
  { code: "21/06/11/019", lgaId: "21/06", wardId: "21/06/11", name: "SHIYAR MAKERA KARDI" },
  { code: "21/06/11/020", lgaId: "21/06", wardId: "21/06/11", name: "KARDI SABONGARI" },
  { code: "21/06/11/021", lgaId: "21/06", wardId: "21/06/11", name: "KARDI SERVICE CENTRE" },
  { code: "21/06/11/022", lgaId: "21/06", wardId: "21/06/11", name: "MATANKARI PRI. HEALTH CENTRE MATANKARI" },
  { code: "21/06/11/023", lgaId: "21/06", wardId: "21/06/11", name: "NUFAWA PRI. HEALTH CENTRE NUFAWA" },
  { code: "21/06/11/024", lgaId: "21/06", wardId: "21/06/11", name: "YAMAMA PRI. HEALTH CENTRE YAMAMA" },
  { code: "21/06/11/025", lgaId: "21/06", wardId: "21/06/11", name: "UNGUWAR NOMA G/HAKIMI" },
  { code: "21/06/11/026", lgaId: "21/06", wardId: "21/06/11", name: "HARASAWA DISPENSARY" },
  { code: "21/06/12/001", lgaId: "21/06", wardId: "21/06/12", name: "LAGGA G/HAKIMIN LAGGA" },
  { code: "21/06/12/002", lgaId: "21/06", wardId: "21/06/12", name: "BAME FADAMA G/H/BAME FADAMA" },
  { code: "21/06/12/003", lgaId: "21/06", wardId: "21/06/12", name: "BAME RUNJI G/H/BAME RUNJI" },
  { code: "21/06/12/004", lgaId: "21/06", wardId: "21/06/12", name: "JANZOMO G/KAKARE" },
  { code: "21/06/12/005", lgaId: "21/06", wardId: "21/06/12", name: "JANZOMO BAKIN KASUWA JANZOMO" },
  { code: "21/06/12/006", lgaId: "21/06", wardId: "21/06/12", name: "RANDALI G/MARAFA" },
  { code: "21/06/12/007", lgaId: "21/06", wardId: "21/06/12", name: "RANDALI G/ALH. SHEHU" },
  { code: "21/06/12/008", lgaId: "21/06", wardId: "21/06/12", name: "LAGGA G/ADAMU WAKILI" },
  { code: "21/06/12/009", lgaId: "21/06", wardId: "21/06/12", name: "BAME MAIRUWA G/MALAM SALIHU" },
  { code: "21/06/12/010", lgaId: "21/06", wardId: "21/06/12", name: "G/ ADAMU WAKILI" },
  { code: "21/06/12/011", lgaId: "21/06", wardId: "21/06/12", name: "G. MARAFA (DAN-FILI) KARDI" },
  { code: "21/06/12/012", lgaId: "21/06", wardId: "21/06/12", name: "JANZOMO MPS" },
  { code: "21/06/13/001", lgaId: "21/06", wardId: "21/06/13", name: "GULUMBE G/DANGALADIMA" },
  { code: "21/06/13/002", lgaId: "21/06", wardId: "21/06/13", name: "GULUMBE KOFAR GWANKI" },
  { code: "21/06/13/003", lgaId: "21/06", wardId: "21/06/13", name: "GULUMBE BAKIN KASUWA GULUMBE" },
  { code: "21/06/13/004", lgaId: "21/06", wardId: "21/06/13", name: "BAUADA G/MALAM AMINU BAUADA" },
  { code: "21/06/13/005", lgaId: "21/06", wardId: "21/06/13", name: "UNG. ZABARMAWA G/DALHATU" },
  { code: "21/06/13/006", lgaId: "21/06", wardId: "21/06/13", name: "FILLINGO G/H/ILLELAR FILLINGO" },
  { code: "21/06/13/007", lgaId: "21/06", wardId: "21/06/13", name: "ASARARA G/HAKIMI ASARARA" },
  { code: "21/06/13/008", lgaId: "21/06", wardId: "21/06/13", name: "G/KWANGI" },
  { code: "21/06/13/009", lgaId: "21/06", wardId: "21/06/13", name: "WAZIRI ABUBAKAR MPS GULUMBE" },
  { code: "21/06/13/010", lgaId: "21/06", wardId: "21/06/13", name: "SHIYAR GINGA GULUMBE" },
  { code: "21/06/13/011", lgaId: "21/06", wardId: "21/06/13", name: "KAURAN GWANKI GULUMBE" },
  { code: "21/06/13/012", lgaId: "21/06", wardId: "21/06/13", name: "KAURAN GWANKI FILLIN YAR KYARA GULUMBE" },
  { code: "21/06/14/001", lgaId: "21/06", wardId: "21/06/14", name: "AMBURSA G/HAKIMIN DANGALADIMA" },
  { code: "21/06/14/002", lgaId: "21/06", wardId: "21/06/14", name: "ARBIU LADAN G/HAKIMIN ARBIN LADAN" },
  { code: "21/06/14/003", lgaId: "21/06", wardId: "21/06/14", name: "AMBURSA G/H/SARKIN HDTSI" },
  { code: "21/06/14/004", lgaId: "21/06", wardId: "21/06/14", name: "MANGARAWA G/H/MANGARAWA" },
  { code: "21/06/14/005", lgaId: "21/06", wardId: "21/06/14", name: "AMBURSA M.P.S. A AMBURSA" },
  { code: "21/06/14/006", lgaId: "21/06", wardId: "21/06/14", name: "KWADDAGA G/HAKIMIN KWADDAGA" },
  { code: "21/06/14/007", lgaId: "21/06", wardId: "21/06/14", name: "KASUWA KARAMA BAKIN KASUWA KARAMA" },
  { code: "21/06/14/008", lgaId: "21/06", wardId: "21/06/14", name: "AMBURSA G/MIJIN DIYA" },
  { code: "21/06/14/009", lgaId: "21/06", wardId: "21/06/14", name: "AMBURSA G/SANDA ROGO" },
  { code: "21/06/14/010", lgaId: "21/06", wardId: "21/06/14", name: "AMBURSA G/SHEHU ZANGO" },
  { code: "21/06/14/011", lgaId: "21/06", wardId: "21/06/14", name: "NUFUWA G / MAINU FAWA" },
  { code: "21/06/14/012", lgaId: "21/06", wardId: "21/06/14", name: "G/ MAI NUFAWA" },
  { code: "21/06/14/013", lgaId: "21/06", wardId: "21/06/14", name: "MUHAMMAD SULEMAN AMBURSA M.P.S II" },
  { code: "21/06/14/014", lgaId: "21/06", wardId: "21/06/14", name: "MUHAMMAD SULEMAN AMBURSA MPS ADMIN BLOCK III" },
  { code: "21/06/14/015", lgaId: "21/06", wardId: "21/06/14", name: "UPPER SHARI'A COURT AMBURSA" },
  { code: "21/06/14/016", lgaId: "21/06", wardId: "21/06/14", name: "SABON BIRNI G/MAMMAN DIKKO" },
  { code: "21/06/14/017", lgaId: "21/06", wardId: "21/06/14", name: "BAYERO ALIYU MPS AMBURSA" },
  { code: "21/06/14/018", lgaId: "21/06", wardId: "21/06/14", name: "FILIN SHEHU AMBURSA" },
  { code: "21/06/14/019", lgaId: "21/06", wardId: "21/06/14", name: "G/MAMMAN NA DIYA" },
  { code: "21/06/14/020", lgaId: "21/06", wardId: "21/06/14", name: "MAKERAN FARI AMBURSA" },
  { code: "21/06/14/021", lgaId: "21/06", wardId: "21/06/14", name: "FILIN DAN GANDU AMBURSA" },
  { code: "21/06/14/022", lgaId: "21/06", wardId: "21/06/14", name: "RIJIYA TSOHUWA" },
  { code: "21/06/14/023", lgaId: "21/06", wardId: "21/06/14", name: "FILIN TA JODI" },
  { code: "21/06/14/024", lgaId: "21/06", wardId: "21/06/14", name: "TAKALAU G/GARBA MAISHINKO" },
  { code: "21/06/15/001", lgaId: "21/06", wardId: "21/06/15", name: "UJARIYO G/HAKIMIN UJARIYO" },
  { code: "21/06/15/002", lgaId: "21/06", wardId: "21/06/15", name: "ASARA G/H/ASARARA" },
  { code: "21/06/15/003", lgaId: "21/06", wardId: "21/06/15", name: "UNG. SARSAN G/H UNG. SARSAN" },
  { code: "21/06/15/004", lgaId: "21/06", wardId: "21/06/15", name: "SARGAGI G/H/SARGAGI" },
  { code: "21/06/15/005", lgaId: "21/06", wardId: "21/06/15", name: "JUNJU G/HAKIMIN JUNJU" },
  { code: "21/06/15/006", lgaId: "21/06", wardId: "21/06/15", name: "TSAMIYA G/HAKIMIN TSAMIYA" },
  { code: "21/06/15/007", lgaId: "21/06", wardId: "21/06/15", name: "UNG. MAGAJI G/HAKIMIN UNG. MAGAJI" },
  { code: "21/06/15/008", lgaId: "21/06", wardId: "21/06/15", name: "DAGERE G/HAKIMIN DAGERE" },
  { code: "21/06/15/009", lgaId: "21/06", wardId: "21/06/15", name: "TUNGA LANDE G/H/TUNGAR LANDE" },
  { code: "21/06/15/010", lgaId: "21/06", wardId: "21/06/15", name: "MOCCIYO G/HAKIMIN MOCCIYO" },
  { code: "21/06/15/011", lgaId: "21/06", wardId: "21/06/15", name: "UNG. GANWO G/HAKIMIN UNG. GANWO" },
  { code: "21/06/15/012", lgaId: "21/06", wardId: "21/06/15", name: "DANGARSO G/HAKIMIN DANGARSO" },
  { code: "21/06/15/013", lgaId: "21/06", wardId: "21/06/15", name: "SARGAGI G. H." },
  { code: "21/06/15/014", lgaId: "21/06", wardId: "21/06/15", name: "M.G.D PRIMAY HEALTH CARE" },
  { code: "21/06/15/015", lgaId: "21/06", wardId: "21/06/15", name: "DAGERE PRIMARY HEALTH CENTRE" },
  { code: "21/06/15/016", lgaId: "21/06", wardId: "21/06/15", name: "JUNJU M.P.S" },
  { code: "21/07/01/001", lgaId: "21/07", wardId: "21/07/01", name: "BAJIFA BAJIFA" },
  { code: "21/07/01/002", lgaId: "21/07", wardId: "21/07/01", name: "LOWCOST/MUNGOLO LOWCOST" },
  { code: "21/07/01/003", lgaId: "21/07", wardId: "21/07/01", name: "BALU BALU" },
  { code: "21/07/01/004", lgaId: "21/07", wardId: "21/07/01", name: "JUGANBIR" },
  { code: "21/07/01/005", lgaId: "21/07", wardId: "21/07/01", name: "GOLGOLORE/FAWA GOLGOLORE RIJIYA" },
  { code: "21/07/01/006", lgaId: "21/07", wardId: "21/07/01", name: "GERU I AND II GERU" },
  { code: "21/07/01/007", lgaId: "21/07", wardId: "21/07/01", name: "S/GARIN JIKA S/GARIN JIKA" },
  { code: "21/07/01/008", lgaId: "21/07", wardId: "21/07/01", name: "ETISALAT MARS STATION,SABON GARI" },
  { code: "21/07/01/009", lgaId: "21/07", wardId: "21/07/01", name: "POST OFFICE" },
  { code: "21/07/01/010", lgaId: "21/07", wardId: "21/07/01", name: "SAMBISA AREA TRANSFORMER ZOGIRMA ROAD" },
  { code: "21/07/01/011", lgaId: "21/07", wardId: "21/07/01", name: "MARAFA MODEL PRIMARY SCHOOL" },
  { code: "21/07/01/012", lgaId: "21/07", wardId: "21/07/01", name: "GIDAN RUWA MUNGOLO" },
  { code: "21/07/01/013", lgaId: "21/07", wardId: "21/07/01", name: "G T C BUNZA" },
  { code: "21/07/01/014", lgaId: "21/07", wardId: "21/07/01", name: "N Y S C NURSERY AND PRIMARY SCHOOL" },
  { code: "21/07/01/015", lgaId: "21/07", wardId: "21/07/01", name: "JUGANBIRI BUNZA TOWN PRIMARY SCHOOL II" },
  { code: "21/07/01/016", lgaId: "21/07", wardId: "21/07/01", name: "NINZAMIYYA A PRIMARY SCHOOL" },
  { code: "21/07/01/017", lgaId: "21/07", wardId: "21/07/01", name: "NINZAMIYYA B PRIMARY SCHOOL" },
  { code: "21/07/01/018", lgaId: "21/07", wardId: "21/07/01", name: "M C HOSPITAL BUNZA" },
  { code: "21/07/01/019", lgaId: "21/07", wardId: "21/07/01", name: "MICRO FINANCE BANK BUNZA" },
  { code: "21/07/01/020", lgaId: "21/07", wardId: "21/07/01", name: "GERU ZARMAKWAI PRIMARY SCHOOL" },
  { code: "21/07/01/021", lgaId: "21/07", wardId: "21/07/01", name: "BAKIN TRANSFORMER TSOLA VILLAGE" },
  { code: "21/07/02/001", lgaId: "21/07", wardId: "21/07/02", name: "WURO -YASI - WURO - YASI" },
  { code: "21/07/02/002", lgaId: "21/07", wardId: "21/07/02", name: "BAJIFA/MAKERA - BAJIFA/MAKERA" },
  { code: "21/07/02/003", lgaId: "21/07", wardId: "21/07/02", name: "BAJIFA/MAKERA BAJIFA/ MAKERA B" },
  { code: "21/07/02/004", lgaId: "21/07", wardId: "21/07/02", name: "KATANGA KATANGA" },
  { code: "21/07/02/005", lgaId: "21/07", wardId: "21/07/02", name: "GIDAN-JIRGI GIDAN JIRGI" },
  { code: "21/07/02/006", lgaId: "21/07", wardId: "21/07/02", name: "SUNKURU SUNKURU" },
  { code: "21/07/02/007", lgaId: "21/07", wardId: "21/07/02", name: "WABBAKU WABBAKU" },
  { code: "21/07/02/008", lgaId: "21/07", wardId: "21/07/02", name: "S/FADA A AND B S/FADA A/B" },
  { code: "21/07/02/009", lgaId: "21/07", wardId: "21/07/02", name: "T/RISKUWA/MARINA T/RISKUWA/MARINA" },
  { code: "21/07/02/010", lgaId: "21/07", wardId: "21/07/02", name: "WURO YASI GIDAN RUWA I" },
  { code: "21/07/02/011", lgaId: "21/07", wardId: "21/07/02", name: "WURO YASI GIDAN RUWA II" },
  { code: "21/07/02/012", lgaId: "21/07", wardId: "21/07/02", name: "BAJIFA MAKERA A DISPENSARY" },
  { code: "21/07/02/013", lgaId: "21/07", wardId: "21/07/02", name: "BAJIFA MAKERA A GARKUWA MUSA PRIMARY SCHOOL" },
  { code: "21/07/02/014", lgaId: "21/07", wardId: "21/07/02", name: "BAJIFA MAKERA B ZONAL EDUCATION OFFICE" },
  { code: "21/07/02/015", lgaId: "21/07", wardId: "21/07/02", name: "BAJIFA MAKERA B (L G E A)" },
  { code: "21/07/02/016", lgaId: "21/07", wardId: "21/07/02", name: "KATANGA GIDAN RUWA RASHA" },
  { code: "21/07/02/017", lgaId: "21/07", wardId: "21/07/02", name: "GIDAN JIRGI TSHOHUWAN KASUWA" },
  { code: "21/07/02/018", lgaId: "21/07", wardId: "21/07/02", name: "GIDAN JIRGI GIDAN RUWA" },
  { code: "21/07/02/019", lgaId: "21/07", wardId: "21/07/02", name: "SUNKURU PRIMARY SCHOOL II" },
  { code: "21/07/02/020", lgaId: "21/07", wardId: "21/07/02", name: "SHIYAR FADA 'B'" },
  { code: "21/07/03/001", lgaId: "21/07", wardId: "21/07/03", name: "GWADA/S/NOMA GWADE/S/NOMA" },
  { code: "21/07/03/002", lgaId: "21/07", wardId: "21/07/03", name: "GWADE /S/NOMA - GWADE S/NOMA" },
  { code: "21/07/03/003", lgaId: "21/07", wardId: "21/07/03", name: "DAMANA DAMANA" },
  { code: "21/07/03/004", lgaId: "21/07", wardId: "21/07/03", name: "BACHAKA BACHAKA" },
  { code: "21/07/03/005", lgaId: "21/07", wardId: "21/07/03", name: "OWA OWA" },
  { code: "21/07/03/006", lgaId: "21/07", wardId: "21/07/03", name: "BANGAYE BANGAYE" },
  { code: "21/07/03/007", lgaId: "21/07", wardId: "21/07/03", name: "MALLAMAWA MALLAMAWA" },
  { code: "21/07/03/008", lgaId: "21/07", wardId: "21/07/03", name: "DANKIRE DANKIRE" },
  { code: "21/07/03/009", lgaId: "21/07", wardId: "21/07/03", name: "DALIJAN PRIMARY SCHOOL GWADE S/NOMA A" },
  { code: "21/07/03/010", lgaId: "21/07", wardId: "21/07/03", name: "GURMARE PRYMARY SCHOOL (GWADE S/NOMA B" },
  { code: "21/07/03/011", lgaId: "21/07", wardId: "21/07/03", name: "DAMANA ASIBITI" },
  { code: "21/07/03/012", lgaId: "21/07", wardId: "21/07/03", name: "BIGA GIDA RUWA" },
  { code: "21/07/04/001", lgaId: "21/07", wardId: "21/07/04", name: "MADAHINIS/FADA MAIDAHINI S/FADA" },
  { code: "21/07/04/002", lgaId: "21/07", wardId: "21/07/04", name: "NOMARE NOMARE" },
  { code: "21/07/04/003", lgaId: "21/07", wardId: "21/07/04", name: "GARADI YAMMA GARADI YAMMA" },
  { code: "21/07/04/004", lgaId: "21/07", wardId: "21/07/04", name: "GARDAI GABAS GARADI GABAS" },
  { code: "21/07/04/005", lgaId: "21/07", wardId: "21/07/04", name: "RUNTUIWA RUNTUIWA" },
  { code: "21/07/04/006", lgaId: "21/07", wardId: "21/07/04", name: "T/BUDURINA T/BUDURINA" },
  { code: "21/07/04/007", lgaId: "21/07", wardId: "21/07/04", name: "KUTUNARE KUTUNARE" },
  { code: "21/07/04/008", lgaId: "21/07", wardId: "21/07/04", name: "TSOHUWAN ASIBITI SABONGARI" },
  { code: "21/07/04/009", lgaId: "21/07", wardId: "21/07/04", name: "MAIDAHINI PRIMARY SCHOOL (NOMARE)" },
  { code: "21/07/04/010", lgaId: "21/07", wardId: "21/07/04", name: "GIDAN RUWA GARADI GABAS" },
  { code: "21/07/04/011", lgaId: "21/07", wardId: "21/07/04", name: "G D S S MAIDAHINI" },
  { code: "21/07/05/001", lgaId: "21/07", wardId: "21/07/05", name: "RAHA/FADA RAHA/FADA" },
  { code: "21/07/05/002", lgaId: "21/07", wardId: "21/07/05", name: "BUSARE A BUSARE" },
  { code: "21/07/05/003", lgaId: "21/07", wardId: "21/07/05", name: "BUSARE B BUSARE" },
  { code: "21/07/05/004", lgaId: "21/07", wardId: "21/07/05", name: "BILLARE BILLARE" },
  { code: "21/07/05/005", lgaId: "21/07", wardId: "21/07/05", name: "SABE SABE" },
  { code: "21/07/05/006", lgaId: "21/07", wardId: "21/07/05", name: "MATSERI MATSERI" },
  { code: "21/07/05/007", lgaId: "21/07", wardId: "21/07/05", name: "GUMBIRE GUMBIRE" },
  { code: "21/07/05/008", lgaId: "21/07", wardId: "21/07/05", name: "RAHA MODEL PRIMARY SCHOOL (FADA)" },
  { code: "21/07/05/009", lgaId: "21/07", wardId: "21/07/05", name: "G D S S RAHA (BUSARE A)" },
  { code: "21/07/05/010", lgaId: "21/07", wardId: "21/07/05", name: "OLD DISPENSARY (BUSARE B)" },
  { code: "21/07/05/011", lgaId: "21/07", wardId: "21/07/05", name: "GIDAN RUWA SABONGARI (SABE B)" },
  { code: "21/07/05/012", lgaId: "21/07", wardId: "21/07/05", name: "PRIMARY HEALH CENTER MATSERI" },
  { code: "21/07/05/013", lgaId: "21/07", wardId: "21/07/05", name: "FANARU PRIMARY SCHOOL" },
  { code: "21/07/05/014", lgaId: "21/07", wardId: "21/07/05", name: "TUNGAR SAUNA PRIMARY SCHOOL" },
  { code: "21/07/06/001", lgaId: "21/07", wardId: "21/07/06", name: "SABON-BIRNI SABON-BIRNI" },
  { code: "21/07/06/002", lgaId: "21/07", wardId: "21/07/06", name: "GARAFITA GARATIFA" },
  { code: "21/07/06/003", lgaId: "21/07", wardId: "21/07/06", name: "BORO BORO" },
  { code: "21/07/06/004", lgaId: "21/07", wardId: "21/07/06", name: "LOKO LOKO" },
  { code: "21/07/06/005", lgaId: "21/07", wardId: "21/07/06", name: "T/BORE T/BORE" },
  { code: "21/07/06/006", lgaId: "21/07", wardId: "21/07/06", name: "JDSS SABON BIRNI" },
  { code: "21/07/06/007", lgaId: "21/07", wardId: "21/07/06", name: "LOKO PRIMARY B" },
  { code: "21/07/06/008", lgaId: "21/07", wardId: "21/07/06", name: "SHIKADU PRIMARY SCHOOL" },
  { code: "21/07/07/001", lgaId: "21/07", wardId: "21/07/07", name: "SALWAI/FADA SALWAI/FADA" },
  { code: "21/07/07/002", lgaId: "21/07", wardId: "21/07/07", name: "SALWAI/S/KENGERE SALWAI S/KENGERE" },
  { code: "21/07/07/003", lgaId: "21/07", wardId: "21/07/07", name: "CHAKAWO CHAKAWO" },
  { code: "21/07/07/004", lgaId: "21/07", wardId: "21/07/07", name: "BABANJORI BABAN-JORI" },
  { code: "21/07/07/005", lgaId: "21/07", wardId: "21/07/07", name: "GEDE/KARAMA GEDE KARAMA" },
  { code: "21/07/07/006", lgaId: "21/07", wardId: "21/07/07", name: "GEDE SAUNA GEDE SAUNA" },
  { code: "21/07/07/007", lgaId: "21/07", wardId: "21/07/07", name: "BALA BALA" },
  { code: "21/07/07/008", lgaId: "21/07", wardId: "21/07/07", name: "SALWAI PRIMARY HEALH CENTRE" },
  { code: "21/07/07/009", lgaId: "21/07", wardId: "21/07/07", name: "SALWAI PRIMARY SCHOOL KENGERE" },
  { code: "21/07/07/010", lgaId: "21/07", wardId: "21/07/07", name: "BABAN JORI PRIMARY SCHOOL B" },
  { code: "21/07/07/011", lgaId: "21/07", wardId: "21/07/07", name: "GIDAN RUWA GEDE SAUNA" },
  { code: "21/07/08/001", lgaId: "21/07", wardId: "21/07/08", name: "TILLIS/FADA TILLI S/FADA A" },
  { code: "21/07/08/002", lgaId: "21/07", wardId: "21/07/08", name: "TILLI S/FADA TILLI S/FADA B" },
  { code: "21/07/08/003", lgaId: "21/07", wardId: "21/07/08", name: "TILLI S/NOMA TILLI S/NOMA" },
  { code: "21/07/08/004", lgaId: "21/07", wardId: "21/07/08", name: "TULLUMAWA TULLU-MAWA" },
  { code: "21/07/08/005", lgaId: "21/07", wardId: "21/07/08", name: "HILEMA HILEMA" },
  { code: "21/07/08/006", lgaId: "21/07", wardId: "21/07/08", name: "KANZANNA KANZANNA" },
  { code: "21/07/08/007", lgaId: "21/07", wardId: "21/07/08", name: "YANGA TOZO YANGA TOZO" },
  { code: "21/07/08/008", lgaId: "21/07", wardId: "21/07/08", name: "AFAJA/U/SAIDU AFAJA U/SAIDU" },
  { code: "21/07/08/009", lgaId: "21/07", wardId: "21/07/08", name: "SABON GARIN -JIKA SABON GARIN-JIKA" },
  { code: "21/07/08/010", lgaId: "21/07", wardId: "21/07/08", name: "TILLI GIDAN RUWA SOLA" },
  { code: "21/07/08/011", lgaId: "21/07", wardId: "21/07/08", name: "TILLI KASUWA" },
  { code: "21/07/08/012", lgaId: "21/07", wardId: "21/07/08", name: "TILLI ASIBITI" },
  { code: "21/07/08/013", lgaId: "21/07", wardId: "21/07/08", name: "GARIN INGILISHI" },
  { code: "21/07/08/014", lgaId: "21/07", wardId: "21/07/08", name: "G.D.S.S TILLI" },
  { code: "21/07/08/015", lgaId: "21/07", wardId: "21/07/08", name: "OPEN SPACE NEAR TRANSFORMER UNGUWAN SULE KANZANNA" },
  { code: "21/07/08/016", lgaId: "21/07", wardId: "21/07/08", name: "UNGUWAN SA'IDU OPEN SPACE AFAJA" },
  { code: "21/07/08/017", lgaId: "21/07", wardId: "21/07/08", name: "AMANAGAWO" },
  { code: "21/07/09/001", lgaId: "21/07", wardId: "21/07/09", name: "MARINA MARINA" },
  { code: "21/07/09/002", lgaId: "21/07", wardId: "21/07/09", name: "WURO-YASI WURO-YASI" },
  { code: "21/07/09/003", lgaId: "21/07", wardId: "21/07/09", name: "GWADI GWADI" },
  { code: "21/07/09/004", lgaId: "21/07", wardId: "21/07/09", name: "KAHIBILE KAHIBILE" },
  { code: "21/07/09/005", lgaId: "21/07", wardId: "21/07/09", name: "YARWAL YARWAL" },
  { code: "21/07/09/006", lgaId: "21/07", wardId: "21/07/09", name: "TUNGA S/LIMAN TUNGA S/LIMAN" },
  { code: "21/07/09/007", lgaId: "21/07", wardId: "21/07/09", name: "TUNGA PRIMARY HEALH CARE" },
  { code: "21/07/09/008", lgaId: "21/07", wardId: "21/07/09", name: "G D SS TUNGA" },
  { code: "21/07/09/009", lgaId: "21/07", wardId: "21/07/09", name: "GWADI DISPENSARY" },
  { code: "21/07/09/010", lgaId: "21/07", wardId: "21/07/09", name: "KHAHIBILE DISPENSARY" },
  { code: "21/07/09/011", lgaId: "21/07", wardId: "21/07/09", name: "GERERE PRIMARY SCHOOL" },
  { code: "21/07/09/012", lgaId: "21/07", wardId: "21/07/09", name: "YARAWAL PRIMARY SCHOOL" },
  { code: "21/07/09/013", lgaId: "21/07", wardId: "21/07/09", name: "GIDAN RUWA SHIYAR LIMAN TUNGA" },
  { code: "21/07/10/001", lgaId: "21/07", wardId: "21/07/10", name: "ZOGIRMA S/FADA ZOGIRMA S/FADA A" },
  { code: "21/07/10/002", lgaId: "21/07", wardId: "21/07/10", name: "ZOGIRMA S/FADA ZOGIRMA S/FADA B" },
  { code: "21/07/10/003", lgaId: "21/07", wardId: "21/07/10", name: "BAWADA BAWADA" },
  { code: "21/07/10/004", lgaId: "21/07", wardId: "21/07/10", name: "GIDIGO GIDIGO" },
  { code: "21/07/10/005", lgaId: "21/07", wardId: "21/07/10", name: "TSAMIYA TSAMIYA" },
  { code: "21/07/10/006", lgaId: "21/07", wardId: "21/07/10", name: "DUKKI DUKKI" },
  { code: "21/07/10/007", lgaId: "21/07", wardId: "21/07/10", name: "GUDDUL GUDDUL" },
  { code: "21/07/10/008", lgaId: "21/07", wardId: "21/07/10", name: "MANUN KULU MANUN - KULU" },
  { code: "21/07/10/009", lgaId: "21/07", wardId: "21/07/10", name: "GIDAN TAKI S/FADA A" },
  { code: "21/07/10/010", lgaId: "21/07", wardId: "21/07/10", name: "S/ FADA B KASUWA" },
  { code: "21/07/10/011", lgaId: "21/07", wardId: "21/07/10", name: "ZOGIRMA MODEL PRIMARY SCHOOL" },
  { code: "21/07/10/012", lgaId: "21/07", wardId: "21/07/10", name: "BAWADA OLD POLICE STATION" },
  { code: "21/07/10/013", lgaId: "21/07", wardId: "21/07/10", name: "SHARI'A COURT ZOGIRMA (GIDIGO)" },
  { code: "21/07/10/014", lgaId: "21/07", wardId: "21/07/10", name: "GAURI BANZA BABBA PRIMARY SCHOOL" },
  { code: "21/08/01/001", lgaId: "21/08", wardId: "21/08/01", name: "GARKAR MAGAJI/GARKAR MAGAJI" },
  { code: "21/08/01/002", lgaId: "21/08", wardId: "21/08/01", name: "GWASADI GWASADI" },
  { code: "21/08/01/003", lgaId: "21/08", wardId: "21/08/01", name: "MASAMA MASAMA" },
  { code: "21/08/01/004", lgaId: "21/08", wardId: "21/08/01", name: "YALAWA YALAWA" },
  { code: "21/08/01/005", lgaId: "21/08", wardId: "21/08/01", name: "KOFO KOFO" },
  { code: "21/08/01/006", lgaId: "21/08", wardId: "21/08/01", name: "WASALE WASALE" },
  { code: "21/08/01/007", lgaId: "21/08", wardId: "21/08/01", name: "TUNGAL KEKE/TKEKE MAIGARI" },
  { code: "21/08/01/008", lgaId: "21/08", wardId: "21/08/01", name: "TUNGAR MAI GARI" },
  { code: "21/08/01/009", lgaId: "21/08", wardId: "21/08/01", name: "LALEBU LALEBU" },
  { code: "21/08/01/010", lgaId: "21/08", wardId: "21/08/01", name: "TUNGAR BANKANI /TBANKONI" },
  { code: "21/08/01/011", lgaId: "21/08", wardId: "21/08/01", name: "TUNGAR NANKONI / T/NOMAU" },
  { code: "21/08/01/012", lgaId: "21/08", wardId: "21/08/01", name: "MAIDAJI MAIDAJI" },
  { code: "21/08/01/013", lgaId: "21/08", wardId: "21/08/01", name: "ASIBITI BANIZUMBU" },
  { code: "21/08/01/014", lgaId: "21/08", wardId: "21/08/01", name: "PRI SCH BANIZUMBU" },
  { code: "21/08/02/001", lgaId: "21/08", wardId: "21/08/02", name: "TUNGAR RAFI TUNGAR RAFI 'A'" },
  { code: "21/08/02/002", lgaId: "21/08", wardId: "21/08/02", name: "TUNGAR RAFI B" },
  { code: "21/08/02/003", lgaId: "21/08", wardId: "21/08/02", name: "GAMANA GAMANA" },
  { code: "21/08/02/004", lgaId: "21/08", wardId: "21/08/02", name: "ALFARMA ALFARMA" },
  { code: "21/08/02/005", lgaId: "21/08", wardId: "21/08/02", name: "BULLUNGAI BULLUNGAI" },
  { code: "21/08/02/006", lgaId: "21/08", wardId: "21/08/02", name: "TUNGAR TAHIRU TUNGAR TAHIRU" },
  { code: "21/08/02/007", lgaId: "21/08", wardId: "21/08/02", name: "GILLARE GILLARE" },
  { code: "21/08/02/008", lgaId: "21/08", wardId: "21/08/02", name: "TUNDUN SANI TUNDUN SANI" },
  { code: "21/08/02/009", lgaId: "21/08", wardId: "21/08/02", name: "TUNGAR KWANDO TUNGAR KWANDO" },
  { code: "21/08/02/010", lgaId: "21/08", wardId: "21/08/02", name: "MUHU MUHU" },
  { code: "21/08/02/011", lgaId: "21/08", wardId: "21/08/02", name: "BUMA MAKARANTA BUMA MAKARANTA" },
  { code: "21/08/02/012", lgaId: "21/08", wardId: "21/08/02", name: "GUNGUN KUKA GUNGUN KUKA" },
  { code: "21/08/02/013", lgaId: "21/08", wardId: "21/08/02", name: "TUNGAR HIMMA TUNGAR HIMMA" },
  { code: "21/08/02/014", lgaId: "21/08", wardId: "21/08/02", name: "TUNGAR MAJE TUNGAR MAJE" },
  { code: "21/08/02/015", lgaId: "21/08", wardId: "21/08/02", name: "BUKKI BUKKI" },
  { code: "21/08/02/016", lgaId: "21/08", wardId: "21/08/02", name: "BUMA MAKARANTA B" },
  { code: "21/08/02/017", lgaId: "21/08", wardId: "21/08/02", name: "ASIBITI KARAMA" },
  { code: "21/08/02/018", lgaId: "21/08", wardId: "21/08/02", name: "BUMA ASIBITI BABBA" },
  { code: "21/08/03/001", lgaId: "21/08", wardId: "21/08/03", name: "GARKAR MAGAJI GARKAR MAGAJI" },
  { code: "21/08/03/002", lgaId: "21/08", wardId: "21/08/03", name: "GARKAR MAGAJI" },
  { code: "21/08/03/003", lgaId: "21/08", wardId: "21/08/03", name: "TUNGAR NOMANADA TUNGAR NOMA" },
  { code: "21/08/03/004", lgaId: "21/08", wardId: "21/08/03", name: "DOLEKAINA PRIMARY SCHOOL" },
  { code: "21/08/03/005", lgaId: "21/08", wardId: "21/08/03", name: "DOLEKAINA BABBAR GARKAR" },
  { code: "21/08/03/006", lgaId: "21/08", wardId: "21/08/03", name: "TUNGAR SULE TUNGAR SULE" },
  { code: "21/08/03/007", lgaId: "21/08", wardId: "21/08/03", name: "LEKYANGU LEKYANGU" },
  { code: "21/08/03/008", lgaId: "21/08", wardId: "21/08/03", name: "GARKAR MARAFA TUDUN WADA" },
  { code: "21/08/03/009", lgaId: "21/08", wardId: "21/08/03", name: "SHARIâ€™A COURT" },
  { code: "21/08/03/010", lgaId: "21/08", wardId: "21/08/03", name: "DOLE KAINA POLICE DIVISION" },
  { code: "21/08/03/011", lgaId: "21/08", wardId: "21/08/03", name: "DOLE KAINA VETERINARY" },
  { code: "21/08/03/012", lgaId: "21/08", wardId: "21/08/03", name: "CUSTOM BARRACK" },
  { code: "21/08/03/013", lgaId: "21/08", wardId: "21/08/03", name: "OPEN SPACE YAN SHINKAFA DOLE KAINA" },
  { code: "21/08/03/014", lgaId: "21/08", wardId: "21/08/03", name: "ASIBITI TUNGAR SULE" },
  { code: "21/08/04/001", lgaId: "21/08", wardId: "21/08/04", name: "FANA MAKARANTA DAJI 'A'" },
  { code: "21/08/04/002", lgaId: "21/08", wardId: "21/08/04", name: "FANA MAKARANTA DAJI 'B'" },
  { code: "21/08/04/003", lgaId: "21/08", wardId: "21/08/04", name: "TUNGAR MAIDAJI TUNGAR MAIDAJI" },
  { code: "21/08/04/004", lgaId: "21/08", wardId: "21/08/04", name: "TUNGAR KAKA T/KAKA" },
  { code: "21/08/04/005", lgaId: "21/08", wardId: "21/08/04", name: "ISAH KAINA DOGO" },
  { code: "21/08/04/006", lgaId: "21/08", wardId: "21/08/04", name: "TABKIN SANSANI" },
  { code: "21/08/04/007", lgaId: "21/08", wardId: "21/08/04", name: "SABON GIDA" },
  { code: "21/08/04/008", lgaId: "21/08", wardId: "21/08/04", name: "UNG. BAKOSHI" },
  { code: "21/08/04/009", lgaId: "21/08", wardId: "21/08/04", name: "TUNGAR ZAGI TUNGAR ZAGI" },
  { code: "21/08/04/010", lgaId: "21/08", wardId: "21/08/04", name: "TUNGAR WUNDI TUNGAR WUNDI" },
  { code: "21/08/04/011", lgaId: "21/08", wardId: "21/08/04", name: "TUNGAR M. JABBO" },
  { code: "21/08/04/012", lgaId: "21/08", wardId: "21/08/04", name: "TUNGAR NOMA" },
  { code: "21/08/04/013", lgaId: "21/08", wardId: "21/08/04", name: "KURYA KURYA" },
  { code: "21/08/04/014", lgaId: "21/08", wardId: "21/08/04", name: "FANA MAKARANTA GARI MAKARANTA GARI 'A'" },
  { code: "21/08/04/015", lgaId: "21/08", wardId: "21/08/04", name: "FANA MAKARANTA GARI MAKARANTA GARI 'B'" },
  { code: "21/08/04/016", lgaId: "21/08", wardId: "21/08/04", name: "SHAWA PRI SCH FANA" },
  { code: "21/08/04/017", lgaId: "21/08", wardId: "21/08/04", name: "MAKARANTAR DAJI B ANNEX" },
  { code: "21/08/04/018", lgaId: "21/08", wardId: "21/08/04", name: "FANA MAKARANTA GARI B ANNEX" },
  { code: "21/08/04/019", lgaId: "21/08", wardId: "21/08/04", name: "FANA PRI HEALTH CARE" },
  { code: "21/08/04/020", lgaId: "21/08", wardId: "21/08/04", name: "GOV. SEC. SCH FANA" },
  { code: "21/08/04/021", lgaId: "21/08", wardId: "21/08/04", name: "ASIBITI MAIDAJI" },
  { code: "21/08/05/001", lgaId: "21/08", wardId: "21/08/05", name: "TELA PRIMARY SCHOOL" },
  { code: "21/08/05/002", lgaId: "21/08", wardId: "21/08/05", name: "MUDI MODEL PRIMARY SCHOOL" },
  { code: "21/08/05/003", lgaId: "21/08", wardId: "21/08/05", name: "GARKAR IBROTELA G/IBROTELA" },
  { code: "21/08/05/004", lgaId: "21/08", wardId: "21/08/05", name: "GARKAR ABBA SHUWA/GABBA SHUWA" },
  { code: "21/08/05/005", lgaId: "21/08", wardId: "21/08/05", name: "GARKAR ALASAN GWAMNA G/ALASAN GWAMNA" },
  { code: "21/08/05/006", lgaId: "21/08", wardId: "21/08/05", name: "T/MAIZUMA G/MAIZUMA" },
  { code: "21/08/05/007", lgaId: "21/08", wardId: "21/08/05", name: "DOGON RINI DOGON RINI" },
  { code: "21/08/05/008", lgaId: "21/08", wardId: "21/08/05", name: "G/BAWA MAIBORODI" },
  { code: "21/08/05/009", lgaId: "21/08", wardId: "21/08/05", name: "MUDI DAY SEC. SCH. A" },
  { code: "21/08/05/010", lgaId: "21/08", wardId: "21/08/05", name: "MUDI DAY SEC. SCH." },
  { code: "21/08/05/011", lgaId: "21/08", wardId: "21/08/05", name: "MUDI MODEL PRI SCH B" },
  { code: "21/08/05/012", lgaId: "21/08", wardId: "21/08/05", name: "MUDI MODEL PRI SCH C" },
  { code: "21/08/05/013", lgaId: "21/08", wardId: "21/08/05", name: "MUDI MODEL PRI SCH D" },
  { code: "21/08/05/014", lgaId: "21/08", wardId: "21/08/05", name: "DOGON RINI MUDI MODEL A" },
  { code: "21/08/05/015", lgaId: "21/08", wardId: "21/08/05", name: "DOGON RINI MODEL B" },
  { code: "21/08/05/016", lgaId: "21/08", wardId: "21/08/05", name: "OPEN SPACE IRO TELA B NEAR TRANSFOMER" },
  { code: "21/08/05/017", lgaId: "21/08", wardId: "21/08/05", name: "OPEN SPACE FILIN MASHAYABO NEAR TRANSFORMER" },
  { code: "21/08/05/018", lgaId: "21/08", wardId: "21/08/05", name: "OPEN SPACE DOGON YARO NEAR TELA PRI SCH" },
  { code: "21/08/05/019", lgaId: "21/08", wardId: "21/08/05", name: "TELA PILOT" },
  { code: "21/08/05/020", lgaId: "21/08", wardId: "21/08/05", name: "TUNGAR MAIZUMA PRI SCH" },
  { code: "21/08/05/021", lgaId: "21/08", wardId: "21/08/05", name: "OPEN SPACE YAN GWANGWANI NEAR TRANSFORMER TASHAR DOLE KAINA" },
  { code: "21/08/06/001", lgaId: "21/08", wardId: "21/08/06", name: "MARINA / MARINA" },
  { code: "21/08/06/002", lgaId: "21/08", wardId: "21/08/06", name: "UNG. HASSAN U/HASSAN" },
  { code: "21/08/06/003", lgaId: "21/08", wardId: "21/08/06", name: "GORUN YAMMA G/YAMMA" },
  { code: "21/08/06/004", lgaId: "21/08", wardId: "21/08/06", name: "GORUN BARMU G/BARMU" },
  { code: "21/08/06/005", lgaId: "21/08", wardId: "21/08/06", name: "SABON GARI S/GARI" },
  { code: "21/08/06/006", lgaId: "21/08", wardId: "21/08/06", name: "KYANGAKWAI 'A' KYANGAKWAI PRI. SCH." },
  { code: "21/08/06/007", lgaId: "21/08", wardId: "21/08/06", name: "KYANGAKWAI 'B' KYANGAKWAI PRI. SCH." },
  { code: "21/08/06/008", lgaId: "21/08", wardId: "21/08/06", name: "SHIYAR GADA FINGILLA, SHIYAR GADA FINGILLA" },
  { code: "21/08/06/009", lgaId: "21/08", wardId: "21/08/06", name: "GARKAR SHARU, GARKAR SHARU" },
  { code: "21/08/06/010", lgaId: "21/08", wardId: "21/08/06", name: "TUNGAR NOMA,TUNGAR NOMA" },
  { code: "21/08/06/011", lgaId: "21/08", wardId: "21/08/06", name: "TUNGAR BAUMA, TUNGAR BAUMA" },
  { code: "21/08/06/012", lgaId: "21/08", wardId: "21/08/06", name: "MALLAM YARO, MALLAM YARO" },
  { code: "21/08/06/013", lgaId: "21/08", wardId: "21/08/06", name: "TUNGAR MUZA, TUNGAR MUZA" },
  { code: "21/08/06/014", lgaId: "21/08", wardId: "21/08/06", name: "ASIBITI UNGUWAR HASSAN" },
  { code: "21/08/06/015", lgaId: "21/08", wardId: "21/08/06", name: "GORUN YAMMA PRI SCH" },
  { code: "21/08/06/016", lgaId: "21/08", wardId: "21/08/06", name: "GIDAN RUWA AWALA" },
  { code: "21/08/06/017", lgaId: "21/08", wardId: "21/08/06", name: "OPEN SPACE NEAR POLICE OUTPOST" },
  { code: "21/08/06/018", lgaId: "21/08", wardId: "21/08/06", name: "OPEN SPACE GIDAN RUWA" },
  { code: "21/08/06/019", lgaId: "21/08", wardId: "21/08/06", name: "MAKARANTA FINGILLAH" },
  { code: "21/08/06/020", lgaId: "21/08", wardId: "21/08/06", name: "OPEN SPACE SABON GARI NASARAWA" },
  { code: "21/08/07/001", lgaId: "21/08", wardId: "21/08/07", name: "GARKARSAKO FADI GARKAR SAKO 'A'" },
  { code: "21/08/07/002", lgaId: "21/08", wardId: "21/08/07", name: "GARKAR SAKO FADI 'B'" },
  { code: "21/08/07/003", lgaId: "21/08", wardId: "21/08/07", name: "DUKUSHI MAKARANTA" },
  { code: "21/08/07/004", lgaId: "21/08", wardId: "21/08/07", name: "BABBAN TABKI BABBAN TABKI" },
  { code: "21/08/07/005", lgaId: "21/08", wardId: "21/08/07", name: "BALU MAKARANTA BALU MAKARANTA" },
  { code: "21/08/07/006", lgaId: "21/08", wardId: "21/08/07", name: "BELIN MAIKAMA BELIN MAIKAMA" },
  { code: "21/08/07/007", lgaId: "21/08", wardId: "21/08/07", name: "BELIN ZUMBAI BELIN ZUMBAI" },
  { code: "21/08/07/008", lgaId: "21/08", wardId: "21/08/07", name: "UNG. SANYI UNG. SANYI" },
  { code: "21/08/07/009", lgaId: "21/08", wardId: "21/08/07", name: "TUNGAR KADE" },
  { code: "21/08/07/010", lgaId: "21/08", wardId: "21/08/07", name: "GEZA MAKARANTA GEZA PRIMARY SCHOOL" },
  { code: "21/08/07/011", lgaId: "21/08", wardId: "21/08/07", name: "YAWURYA YAWURYA" },
  { code: "21/08/07/012", lgaId: "21/08", wardId: "21/08/07", name: "BELIN NASSARAWA B/NASSARAWA" },
  { code: "21/08/07/013", lgaId: "21/08", wardId: "21/08/07", name: "DOGON DAJI" },
  { code: "21/08/07/014", lgaId: "21/08", wardId: "21/08/07", name: "TUNGAR BAIDO TUNGAR BAIDO" },
  { code: "21/08/07/015", lgaId: "21/08", wardId: "21/08/07", name: "OPEN SAPCE DUKUSHI RUGGA NEAR RIMA RIVER BASIN" },
  { code: "21/08/07/016", lgaId: "21/08", wardId: "21/08/07", name: "GEZA P.H.C" },
  { code: "21/08/07/017", lgaId: "21/08", wardId: "21/08/07", name: "OPEN SPACE GIDAN RUWA IFAD GEZA" },
  { code: "21/08/08/001", lgaId: "21/08", wardId: "21/08/08", name: "GARKAR TURAWA" },
  { code: "21/08/08/002", lgaId: "21/08", wardId: "21/08/08", name: "BAGUMA KWARA" },
  { code: "21/08/08/003", lgaId: "21/08", wardId: "21/08/08", name: "GARKAR GALADIMA" },
  { code: "21/08/08/004", lgaId: "21/08", wardId: "21/08/08", name: "GIDAN RUWA ZANGO GIDAN RUWA" },
  { code: "21/08/08/005", lgaId: "21/08", wardId: "21/08/08", name: "KAMBA KARA 'A'" },
  { code: "21/08/08/006", lgaId: "21/08", wardId: "21/08/08", name: "KAMBA KARA B" },
  { code: "21/08/08/007", lgaId: "21/08", wardId: "21/08/08", name: "MALAM YARO" },
  { code: "21/08/08/008", lgaId: "21/08", wardId: "21/08/08", name: "TUKURWA TUKURWA" },
  { code: "21/08/08/009", lgaId: "21/08", wardId: "21/08/08", name: "ZANGO PRIMARY SCHOOL" },
  { code: "21/08/08/010", lgaId: "21/08", wardId: "21/08/08", name: "GARKAR D/KWALA G/DANKWALA" },
  { code: "21/08/08/011", lgaId: "21/08", wardId: "21/08/08", name: "GORUN D/GWALLO GORIN D/GWALLO" },
  { code: "21/08/08/012", lgaId: "21/08", wardId: "21/08/08", name: "BARIKI WAJEN WASA" },
  { code: "21/08/08/013", lgaId: "21/08", wardId: "21/08/08", name: "BARKI WAJEN WASA" },
  { code: "21/08/08/014", lgaId: "21/08", wardId: "21/08/08", name: "GARKAR UMARU MAIKANTI G/UMARU" },
  { code: "21/08/08/015", lgaId: "21/08", wardId: "21/08/08", name: "NANA ASMAU GIRLS SEC SCH" },
  { code: "21/08/08/016", lgaId: "21/08", wardId: "21/08/08", name: "VETERINARY" },
  { code: "21/08/08/017", lgaId: "21/08", wardId: "21/08/08", name: "MALLAMAWA PRI SCH A" },
  { code: "21/08/08/018", lgaId: "21/08", wardId: "21/08/08", name: "MALLAMAWA PRIMARY SCHOOL 'B'" },
  { code: "21/08/08/019", lgaId: "21/08", wardId: "21/08/08", name: "NEW IMMIGRATION OFFICE" },
  { code: "21/08/08/020", lgaId: "21/08", wardId: "21/08/08", name: "IMMIGRATION BASE SABON GARI NEAR TUKURWA ROAD" },
  { code: "21/08/08/021", lgaId: "21/08", wardId: "21/08/08", name: "BARIKI WAJEN WASA CIVIC CENTER" },
  { code: "21/08/08/022", lgaId: "21/08", wardId: "21/08/08", name: "MAGISTRATE COURT A" },
  { code: "21/08/08/023", lgaId: "21/08", wardId: "21/08/08", name: "MAGISTRATE COURT B" },
  { code: "21/08/08/024", lgaId: "21/08", wardId: "21/08/08", name: "KOTU KARA A" },
  { code: "21/08/08/025", lgaId: "21/08", wardId: "21/08/08", name: "BIDI WANI RIJIYA LADAN" },
  { code: "21/08/08/026", lgaId: "21/08", wardId: "21/08/08", name: "GARKA GALDIMA POLICE STATION" },
  { code: "21/08/08/027", lgaId: "21/08", wardId: "21/08/08", name: "BIRNI AREA NEAR TRANSFORMER" },
  { code: "21/08/08/028", lgaId: "21/08", wardId: "21/08/08", name: "ZANGO A" },
  { code: "21/08/08/029", lgaId: "21/08", wardId: "21/08/08", name: "ZANGO B" },
  { code: "21/08/08/030", lgaId: "21/08", wardId: "21/08/08", name: "ZANGO C" },
  { code: "21/08/08/031", lgaId: "21/08", wardId: "21/08/08", name: "ZANGO NEPA OFFICE" },
  { code: "21/08/08/032", lgaId: "21/08", wardId: "21/08/08", name: "ZANGO LODGE" },
  { code: "21/08/08/033", lgaId: "21/08", wardId: "21/08/08", name: "OPEN SPACE ILLELA ETISALAT MASK" },
  { code: "21/08/08/034", lgaId: "21/08", wardId: "21/08/08", name: "OPEN SAPCE ILLELA NEAR ADAMU PREMIER" },
  { code: "21/08/08/035", lgaId: "21/08", wardId: "21/08/08", name: "OPEN SPACE DAN MAHUTA GARKAR TURAWA 'B'" },
  { code: "21/08/08/036", lgaId: "21/08", wardId: "21/08/08", name: "OPEN SPACE RIJIYAR DAN KAULU" },
  { code: "21/08/08/037", lgaId: "21/08", wardId: "21/08/08", name: "GORON BAJIDA PRI SCH" },
  { code: "21/08/08/038", lgaId: "21/08", wardId: "21/08/08", name: "DAITAGI GARIN KANTA PRI SCH" },
  { code: "21/08/08/039", lgaId: "21/08", wardId: "21/08/08", name: "DAN SIFAWA GIDAN RUWA OPEN SPACE" },
  { code: "21/08/08/040", lgaId: "21/08", wardId: "21/08/08", name: "U.K LODGE GIDAN RUWA" },
  { code: "21/08/09/001", lgaId: "21/08", wardId: "21/08/09", name: "KWAKWABA PRIMARY SCHOOL" },
  { code: "21/08/09/002", lgaId: "21/08", wardId: "21/08/09", name: "UNG. ZAKARU" },
  { code: "21/08/09/003", lgaId: "21/08", wardId: "21/08/09", name: "TUNGAR YANKORI" },
  { code: "21/08/09/004", lgaId: "21/08", wardId: "21/08/09", name: "WAYEKAI" },
  { code: "21/08/09/005", lgaId: "21/08", wardId: "21/08/09", name: "SABON GARIN SARHU" },
  { code: "21/08/09/006", lgaId: "21/08", wardId: "21/08/09", name: "TSIKA" },
  { code: "21/08/09/007", lgaId: "21/08", wardId: "21/08/09", name: "ASIBITI KWAKWABA" },
  { code: "21/08/09/008", lgaId: "21/08", wardId: "21/08/09", name: "FAGEN MATA PRI SCH" },
  { code: "21/08/10/001", lgaId: "21/08", wardId: "21/08/10", name: "MAIGWAZA MAKARANTA FULANI" },
  { code: "21/08/10/002", lgaId: "21/08", wardId: "21/08/10", name: "SABON GARI" },
  { code: "21/08/10/003", lgaId: "21/08", wardId: "21/08/10", name: "GIDAKAI GIODAKAI" },
  { code: "21/08/10/004", lgaId: "21/08", wardId: "21/08/10", name: "RUDUN BISA" },
  { code: "21/08/10/005", lgaId: "21/08", wardId: "21/08/10", name: "GIDAN DOBI GIDAN DOBI" },
  { code: "21/08/10/006", lgaId: "21/08", wardId: "21/08/10", name: "MAIGWAZA P.H.C" },
  { code: "21/08/10/007", lgaId: "21/08", wardId: "21/08/10", name: "OPEN SPACE ASARARA TOWN" },
  { code: "21/08/11/001", lgaId: "21/08", wardId: "21/08/11", name: "ONA" },
  { code: "21/08/11/002", lgaId: "21/08", wardId: "21/08/11", name: "GARKAR NOMA GARI G/NOMA" },
  { code: "21/08/11/003", lgaId: "21/08", wardId: "21/08/11", name: "GORUN MALLAM" },
  { code: "21/08/11/004", lgaId: "21/08", wardId: "21/08/11", name: "SHIKO MAKARANTA" },
  { code: "21/08/11/005", lgaId: "21/08", wardId: "21/08/11", name: "RIJIYAR MAIKABI" },
  { code: "21/08/11/006", lgaId: "21/08", wardId: "21/08/11", name: "NAYADIYA NAYADIYA" },
  { code: "21/08/11/007", lgaId: "21/08", wardId: "21/08/11", name: "TUNGAR NOMA DUTSE T/NOMA DUTSE" },
  { code: "21/08/11/008", lgaId: "21/08", wardId: "21/08/11", name: "RIJIYAR MAI KABI PRI HEALTH CARE" },
  { code: "21/08/11/009", lgaId: "21/08", wardId: "21/08/11", name: "SHIYAR NOMA PRI SCH (GARKA NOMA)" },
  { code: "21/08/11/010", lgaId: "21/08", wardId: "21/08/11", name: "SHIKO MAKARANTA B" },
  { code: "21/09/01/001", lgaId: "21/09", wardId: "21/09/01", name: "PRI SCH BAJIDA (PRIMARY SCHOOL BAJIDA)" },
  { code: "21/09/01/002", lgaId: "21/09", wardId: "21/09/01", name: "GOVT SEC SCH BAJIDA (S MUSA RES)" },
  { code: "21/09/01/003", lgaId: "21/09", wardId: "21/09/01", name: "TURBA GELE PRI SCH (HASSAN TUDU GELE RES)" },
  { code: "21/09/01/004", lgaId: "21/09", wardId: "21/09/01", name: "PRI SCH G.DANTANI (ISAH MUSA DANTANI RES)" },
  { code: "21/09/01/005", lgaId: "21/09", wardId: "21/09/01", name: "PRI SCH CHIDAWA (MAGAJI SALISU BATURE RES)" },
  { code: "21/09/01/006", lgaId: "21/09", wardId: "21/09/01", name: "PRI SCH KUKUM AUDA (WAZIRI HAKIMI RES)" },
  { code: "21/09/01/007", lgaId: "21/09", wardId: "21/09/01", name: "MANYA PRI SCH (DANJUMMA GALADIMA RES)" },
  { code: "21/09/01/008", lgaId: "21/09", wardId: "21/09/01", name: "PRI SCH KUKUM MAIGORO (PRIMARY SCHOOL KUKUM MAIGORO)" },
  { code: "21/09/01/009", lgaId: "21/09", wardId: "21/09/01", name: "PRI SCH BOKO (HASSAN HAKIMI RES)" },
  { code: "21/09/01/010", lgaId: "21/09", wardId: "21/09/01", name: "PRI SCH RUTUWA MAGAJI (HAMISU RUTUWA RES)" },
  { code: "21/09/01/011", lgaId: "21/09", wardId: "21/09/01", name: "PRI SCH MAIKABI (TUDUN WADA MAIKABI RES)" },
  { code: "21/09/01/012", lgaId: "21/09", wardId: "21/09/01", name: "UNGUWAR MANKE" },
  { code: "21/09/02/001", lgaId: "21/09", wardId: "21/09/02", name: "PRIMARY SCHOOL BANGU (PRI SCH. BANGU)" },
  { code: "21/09/02/002", lgaId: "21/09", wardId: "21/09/02", name: "PRIMARY SCHOOL NOMA KAWO (HASSAN KASIM RES)" },
  { code: "21/09/02/003", lgaId: "21/09", wardId: "21/09/02", name: "OPEN SPACE (S/KUDU MAIDANGA RES)" },
  { code: "21/09/02/004", lgaId: "21/09", wardId: "21/09/02", name: "OPEN SPACE (DANDODO MATSERI RES)" },
  { code: "21/09/02/005", lgaId: "21/09", wardId: "21/09/02", name: "PRIMARY SCHOOL MAIGARAYA (HUSSAINI MAIGARAYA RES)" },
  { code: "21/09/02/006", lgaId: "21/09", wardId: "21/09/02", name: "PRIMARY SCHOOL GARIN ISAH (MAMUDA RES)" },
  { code: "21/09/02/007", lgaId: "21/09", wardId: "21/09/02", name: "PRIMARY SCHOOL G/TUDU (MALAM GARBA RES)" },
  { code: "21/09/02/008", lgaId: "21/09", wardId: "21/09/02", name: "OPEN SPACE (HAKIMI TUKUR RES)" },
  { code: "21/09/02/009", lgaId: "21/09", wardId: "21/09/02", name: "OPEN SPACE (UMAR BAKO MODA RES)" },
  { code: "21/09/03/001", lgaId: "21/09", wardId: "21/09/03", name: "LEA OFFICE (LEA OFFICE)" },
  { code: "21/09/03/002", lgaId: "21/09", wardId: "21/09/03", name: "PRI SCH. MATSERI (PRI SCH. MATSERI)" },
  { code: "21/09/03/003", lgaId: "21/09", wardId: "21/09/03", name: "PRI SCH. T YAWO (PRI SCH. T YAWO)" },
  { code: "21/09/03/004", lgaId: "21/09", wardId: "21/09/03", name: "PRI SCH. UCHIRI (PRI SCH. UCHIRI)" },
  { code: "21/09/03/005", lgaId: "21/09", wardId: "21/09/03", name: "PRI SCH. RIJIYAR KAZA (BANI KAZA RES)" },
  { code: "21/09/03/006", lgaId: "21/09", wardId: "21/09/03", name: "URGUN PRI SCH (S. FAWA MAGAJI RES)" },
  { code: "21/09/03/007", lgaId: "21/09", wardId: "21/09/03", name: "PRI SCH. AZANGALI (PRI SCH. AZANGALI)" },
  { code: "21/09/03/008", lgaId: "21/09", wardId: "21/09/03", name: "PRI SCH CHITTE (PRI SCH. CHITTE)" },
  { code: "21/09/03/009", lgaId: "21/09", wardId: "21/09/03", name: "OPEN SPACE (HAKIMI HASSAN DUTSE RES)" },
  { code: "21/09/03/010", lgaId: "21/09", wardId: "21/09/03", name: "DAY SECONDARY SCHOOL MATSERI" },
  { code: "21/09/03/011", lgaId: "21/09", wardId: "21/09/03", name: "BAKIN KASUWA TUNGAR YAWO" },
  { code: "21/09/03/012", lgaId: "21/09", wardId: "21/09/03", name: "LONDON" },
  { code: "21/09/04/001", lgaId: "21/09", wardId: "21/09/04", name: "U.B.E PRI SCH (U.B.E PRI SCH MAHUTA)" },
  { code: "21/09/04/002", lgaId: "21/09", wardId: "21/09/04", name: "MODEL PRI SCH MAHUTA (MODEL PRI SCH MAHUTA)" },
  { code: "21/09/04/003", lgaId: "21/09", wardId: "21/09/04", name: "OPEN SPACE (HAJIYA TANI RES)" },
  { code: "21/09/04/004", lgaId: "21/09", wardId: "21/09/04", name: "PRI SCH UNWALA (USMAN BALA)" },
  { code: "21/09/04/005", lgaId: "21/09", wardId: "21/09/04", name: "PRI SCH T/GOMO (PRI SCH. T/GOMO)" },
  { code: "21/09/04/006", lgaId: "21/09", wardId: "21/09/04", name: "DURUMBU T/HALL MAHUTA (OPP.MOSQUE UNDER A TREE)" },
  { code: "21/09/04/007", lgaId: "21/09", wardId: "21/09/04", name: "PRI SCH AHURI (ADJ. MOH'D HAKIMI RES)" },
  { code: "21/09/04/008", lgaId: "21/09", wardId: "21/09/04", name: "PRI SCH T/DORO (PRI SCH. T/DORO)" },
  { code: "21/09/04/009", lgaId: "21/09", wardId: "21/09/04", name: "MCH. HOSPITAL MAHUTA (MCH HOSPITAL MAHUTA)" },
  { code: "21/09/04/010", lgaId: "21/09", wardId: "21/09/04", name: "G.G.S.S MAHUTA (G.G.S.S MAHUTA)" },
  { code: "21/09/04/011", lgaId: "21/09", wardId: "21/09/04", name: "OPEN SPACE (ABDULLAHI S/FAWA RES)" },
  { code: "21/09/04/012", lgaId: "21/09", wardId: "21/09/04", name: "NIZZAMIYYA PRI. SCH. LOWCOST" },
  { code: "21/09/04/013", lgaId: "21/09", wardId: "21/09/04", name: "UNGUWAR MARINA" },
  { code: "21/09/04/014", lgaId: "21/09", wardId: "21/09/04", name: "BARDANDO PRI. SCH." },
  { code: "21/09/04/015", lgaId: "21/09", wardId: "21/09/04", name: "TOWN HALL" },
  { code: "21/09/04/016", lgaId: "21/09", wardId: "21/09/04", name: "TUNGAR TANKI ISLAMIYYA SCHOOL" },
  { code: "21/09/04/017", lgaId: "21/09", wardId: "21/09/04", name: "TUNGA ASKE" },
  { code: "21/09/05/001", lgaId: "21/09", wardId: "21/09/05", name: "PRI SCH G KUKA (PRI SCH G/KUKA)" },
  { code: "21/09/05/002", lgaId: "21/09", wardId: "21/09/05", name: "PRI SCH KAWO (BALARABE KAWO RES)" },
  { code: "21/09/05/003", lgaId: "21/09", wardId: "21/09/05", name: "PRI SCH BARBADA (GARBA AHMAD BARBADA RES)" },
  { code: "21/09/05/004", lgaId: "21/09", wardId: "21/09/05", name: "TOWN DISP. AUDU IRI (HASHIMU RES)" },
  { code: "21/09/05/005", lgaId: "21/09", wardId: "21/09/05", name: "PRI SCH MAIJARHULLA (IDRIS MAIJARHULLA RES)" },
  { code: "21/09/05/006", lgaId: "21/09", wardId: "21/09/05", name: "PRI SCH S. GARI (HARUNA MONDE S. GARI RES)" },
  { code: "21/09/05/007", lgaId: "21/09", wardId: "21/09/05", name: "PRI SCH. BULE (ABUBAKAR BULE RES)" },
  { code: "21/09/05/008", lgaId: "21/09", wardId: "21/09/05", name: "OPEN SPACE (HAKIMI HASSAN RES)" },
  { code: "21/09/06/001", lgaId: "21/09", wardId: "21/09/06", name: "PRI SCH MAIKENDE (PRI SCH. MAIKENDE)" },
  { code: "21/09/06/002", lgaId: "21/09", wardId: "21/09/06", name: "PRI SCH BA'ARE (PRI SCH. BA'ARE)" },
  { code: "21/09/06/003", lgaId: "21/09", wardId: "21/09/06", name: "KAMTU PRI SCH (OPP. MOH'D JARI KAMTU RES)" },
  { code: "21/09/06/004", lgaId: "21/09", wardId: "21/09/06", name: "OPEN SPACE (HAKIMIN GEJI RES)" },
  { code: "21/09/06/005", lgaId: "21/09", wardId: "21/09/06", name: "OPEN SPACE (HAKIMIN GARBA GADO RES)" },
  { code: "21/09/06/006", lgaId: "21/09", wardId: "21/09/06", name: "PRI SCH (HAKIMI LABBO ACHUKU RES)" },
  { code: "21/09/06/007", lgaId: "21/09", wardId: "21/09/06", name: "PRI SCH (ABUBAKAR BULU RES)" },
  { code: "21/09/06/008", lgaId: "21/09", wardId: "21/09/06", name: "CHAZGU PRI SCH (HASSAN DAMA RES)" },
  { code: "21/09/06/009", lgaId: "21/09", wardId: "21/09/06", name: "KIRI PRI SCH (HASSAN MOH'D KIRI RES)" },
  { code: "21/09/06/010", lgaId: "21/09", wardId: "21/09/06", name: "GARIN AWAL PRI SCH (MAMMAN HAKIMI RES)" },
  { code: "21/09/07/001", lgaId: "21/09", wardId: "21/09/07", name: "PRI SCH KANGI (S/DADA SANI RES)" },
  { code: "21/09/07/002", lgaId: "21/09", wardId: "21/09/07", name: "PRI SCH JAGALA (AUDU JEGADA RES )" },
  { code: "21/09/07/003", lgaId: "21/09", wardId: "21/09/07", name: "DISPENSARY GOBIRAJE (ABU AWAL RES)" },
  { code: "21/09/07/004", lgaId: "21/09", wardId: "21/09/07", name: "PRI SCH ASARARA (ABDUL ASARARA RES)" },
  { code: "21/09/07/005", lgaId: "21/09", wardId: "21/09/07", name: "OPEN SPACE (H/DAMANA DAJI RES)" },
  { code: "21/09/07/006", lgaId: "21/09", wardId: "21/09/07", name: "OPEN SPACE (G/M. SALEH RES)" },
  { code: "21/09/07/007", lgaId: "21/09", wardId: "21/09/07", name: "OPEN SPACE (G/LIMAN RES)" },
  { code: "21/09/07/008", lgaId: "21/09", wardId: "21/09/07", name: "OPEN SPACE (S/BAURE RES)" },
  { code: "21/09/08/001", lgaId: "21/09", wardId: "21/09/08", name: "LEA PRI SCH (LEA PRI SCH)" },
  { code: "21/09/08/002", lgaId: "21/09", wardId: "21/09/08", name: "PRI SCH JINGA (M. HAKIMI JINGA RES)" },
  { code: "21/09/08/003", lgaId: "21/09", wardId: "21/09/08", name: "PRI SCH T/DAJI (H. SALISU ADAMU RES)" },
  { code: "21/09/08/004", lgaId: "21/09", wardId: "21/09/08", name: "PRI SCH GBALA (ISAH BALA RES)" },
  { code: "21/09/08/005", lgaId: "21/09", wardId: "21/09/08", name: "LEA PRI SCH KUKA (LEA PRI SCH KUKA)" },
  { code: "21/09/08/006", lgaId: "21/09", wardId: "21/09/08", name: "JSS KUKA (LEA PRI SCH KUKA)" },
  { code: "21/09/08/007", lgaId: "21/09", wardId: "21/09/08", name: "PRI SCH NAMATA (K.GALADIMA RES)" },
  { code: "21/09/08/008", lgaId: "21/09", wardId: "21/09/08", name: "PRI SCH T. ZAMA (S.D RES)" },
  { code: "21/09/08/009", lgaId: "21/09", wardId: "21/09/08", name: "PRI SCH MAIDAMISA (S.DAJI RES)" },
  { code: "21/09/08/010", lgaId: "21/09", wardId: "21/09/08", name: "OPEN SPACE (BASO RES)" },
  { code: "21/09/08/011", lgaId: "21/09", wardId: "21/09/08", name: "PRI SCH MORI KULUH (K.GURA-GURI RES)" },
  { code: "21/09/08/012", lgaId: "21/09", wardId: "21/09/08", name: "OPEN SPACE (M.I BADARIYA RES)" },
  { code: "21/09/08/013", lgaId: "21/09", wardId: "21/09/08", name: "ISLAMIYYA FAKAI KANGO" },
  { code: "21/09/09/001", lgaId: "21/09", wardId: "21/09/09", name: "LEA PRI SCH (UBANKASA RES)" },
  { code: "21/09/09/002", lgaId: "21/09", wardId: "21/09/09", name: "J.S.S MARAFA (WAZIRI RES)" },
  { code: "21/09/09/003", lgaId: "21/09", wardId: "21/09/09", name: "LEA PRI SCH GUNABI (M. GUNABI RES)" },
  { code: "21/09/09/004", lgaId: "21/09", wardId: "21/09/09", name: "LEA PRI SCH MAIDANGWAMI (U. ADAMU RES)" },
  { code: "21/09/09/005", lgaId: "21/09", wardId: "21/09/09", name: "LEA PRI SCH RUMFA (S/UMARU RES)" },
  { code: "21/09/09/006", lgaId: "21/09", wardId: "21/09/09", name: "LEA PRI SCH AMIRU (ADAMU AMIRU RES)" },
  { code: "21/09/09/007", lgaId: "21/09", wardId: "21/09/09", name: "DISPENSARY KIRGI (HAKIMI ALIYU RES)" },
  { code: "21/09/09/008", lgaId: "21/09", wardId: "21/09/09", name: "LEA PRI SCH (ALH ATTAHIRU RES)" },
  { code: "21/09/09/009", lgaId: "21/09", wardId: "21/09/09", name: "OPEN SPACE (HAKIMI HASHIMU RES)" },
  { code: "21/09/09/010", lgaId: "21/09", wardId: "21/09/09", name: "OPEN SPACE (HAKIMI SIFAWA RES)" },
  { code: "21/09/10/001", lgaId: "21/09", wardId: "21/09/10", name: "YOKO" },
  { code: "21/09/10/002", lgaId: "21/09", wardId: "21/09/10", name: "TUNGAR ANNAI" },
  { code: "21/09/10/003", lgaId: "21/09", wardId: "21/09/10", name: "UBIDU" },
  { code: "21/09/10/004", lgaId: "21/09", wardId: "21/09/10", name: "UKWORI" },
  { code: "21/09/10/005", lgaId: "21/09", wardId: "21/09/10", name: "FARIN RUWA" },
  { code: "21/09/10/006", lgaId: "21/09", wardId: "21/09/10", name: "JIKA FADA" },
  { code: "21/09/10/007", lgaId: "21/09", wardId: "21/09/10", name: "SHANTALI" },
  { code: "21/09/10/008", lgaId: "21/09", wardId: "21/09/10", name: "SOSE" },
  { code: "21/09/10/009", lgaId: "21/09", wardId: "21/09/10", name: "GARKUWA" },
  { code: "21/09/10/010", lgaId: "21/09", wardId: "21/09/10", name: "KIGOGO DISPENSARY" },
  { code: "21/10/01/001", lgaId: "21/10", wardId: "21/10/01", name: "AMORE BABBA - D/ FILI" },
  { code: "21/10/01/002", lgaId: "21/10", wardId: "21/10/01", name: "AMORE BABBA - MAKARANTA" },
  { code: "21/10/01/003", lgaId: "21/10", wardId: "21/10/01", name: "AMORE ADUWOYI" },
  { code: "21/10/01/004", lgaId: "21/10", wardId: "21/10/01", name: "DANJEMA" },
  { code: "21/10/01/005", lgaId: "21/10", wardId: "21/10/01", name: "MAGUN" },
  { code: "21/10/01/006", lgaId: "21/10", wardId: "21/10/01", name: "CHEBERU" },
  { code: "21/10/01/007", lgaId: "21/10", wardId: "21/10/01", name: "RUGGAR BOYE" },
  { code: "21/10/01/008", lgaId: "21/10", wardId: "21/10/01", name: "GANDATOBE" },
  { code: "21/10/01/009", lgaId: "21/10", wardId: "21/10/01", name: "MAITSANE" },
  { code: "21/10/01/010", lgaId: "21/10", wardId: "21/10/01", name: "MAMMAWA" },
  { code: "21/10/01/011", lgaId: "21/10", wardId: "21/10/01", name: "BADA" },
  { code: "21/10/01/012", lgaId: "21/10", wardId: "21/10/01", name: "RANGO" },
  { code: "21/10/01/013", lgaId: "21/10", wardId: "21/10/01", name: "WARARIN MAGAJI" },
  { code: "21/10/01/014", lgaId: "21/10", wardId: "21/10/01", name: "GANDU" },
  { code: "21/10/01/015", lgaId: "21/10", wardId: "21/10/01", name: "GARIN BUNZUGU" },
  { code: "21/10/01/016", lgaId: "21/10", wardId: "21/10/01", name: "DANJEMA GABAS OPEN SPACE" },
  { code: "21/10/01/017", lgaId: "21/10", wardId: "21/10/01", name: "PRIMARY HEALTH FACILITY WARARIN MAGAJI" },
  { code: "21/10/02/001", lgaId: "21/10", wardId: "21/10/02", name: "BARAMA" },
  { code: "21/10/02/002", lgaId: "21/10", wardId: "21/10/02", name: "LANGARMA" },
  { code: "21/10/02/003", lgaId: "21/10", wardId: "21/10/02", name: "BUNDU SULE A" },
  { code: "21/10/02/004", lgaId: "21/10", wardId: "21/10/02", name: "DALIJAN FILIN IBRO" },
  { code: "21/10/02/005", lgaId: "21/10", wardId: "21/10/02", name: "DALIJAN G/HASSAN" },
  { code: "21/10/02/006", lgaId: "21/10", wardId: "21/10/02", name: "DALIJAN G/BELLO B.C." },
  { code: "21/10/02/007", lgaId: "21/10", wardId: "21/10/02", name: "DALIJAN KASUWA" },
  { code: "21/10/02/008", lgaId: "21/10", wardId: "21/10/02", name: "DALIJAN FILIN NUHU" },
  { code: "21/10/02/009", lgaId: "21/10", wardId: "21/10/02", name: "NUFAWA" },
  { code: "21/10/02/010", lgaId: "21/10", wardId: "21/10/02", name: "GWANYAL" },
  { code: "21/10/02/011", lgaId: "21/10", wardId: "21/10/02", name: "WARARIN ZORAMWA" },
  { code: "21/10/02/012", lgaId: "21/10", wardId: "21/10/02", name: "GWABARE MAIKASUWA" },
  { code: "21/10/02/013", lgaId: "21/10", wardId: "21/10/02", name: "GWABARE MAIKASUWA MAKARANTA" },
  { code: "21/10/02/014", lgaId: "21/10", wardId: "21/10/02", name: "GWABARE SAKKE" },
  { code: "21/10/02/015", lgaId: "21/10", wardId: "21/10/02", name: "UNG KADE" },
  { code: "21/10/02/016", lgaId: "21/10", wardId: "21/10/02", name: "PRIMARY HEALTH CARE BUNDU SULE" },
  { code: "21/10/02/017", lgaId: "21/10", wardId: "21/10/02", name: "WATER BOARD/DAN LIM" },
  { code: "21/10/02/018", lgaId: "21/10", wardId: "21/10/02", name: "GIDAN T.V DALIJAN" },
  { code: "21/10/02/019", lgaId: "21/10", wardId: "21/10/02", name: "FILIN KIDI OPE SPACE" },
  { code: "21/10/02/020", lgaId: "21/10", wardId: "21/10/02", name: "GIDAN RUWA WARARIN ZORAMAWA" },
  { code: "21/10/02/021", lgaId: "21/10", wardId: "21/10/02", name: "HEALTH POST S/GOBIRAWA" },
  { code: "21/10/03/001", lgaId: "21/10", wardId: "21/10/03", name: "DODORU" },
  { code: "21/10/03/002", lgaId: "21/10", wardId: "21/10/03", name: "UNG. INNA" },
  { code: "21/10/03/003", lgaId: "21/10", wardId: "21/10/03", name: "GORKOMODO" },
  { code: "21/10/03/004", lgaId: "21/10", wardId: "21/10/03", name: "KALBANGA" },
  { code: "21/10/03/005", lgaId: "21/10", wardId: "21/10/03", name: "KAURARE KASUWA" },
  { code: "21/10/03/006", lgaId: "21/10", wardId: "21/10/03", name: "KAURARE DAN FILI" },
  { code: "21/10/03/007", lgaId: "21/10", wardId: "21/10/03", name: "BAKOSHI" },
  { code: "21/10/03/008", lgaId: "21/10", wardId: "21/10/03", name: "YOLE BAKAHALBUWA" },
  { code: "21/10/03/009", lgaId: "21/10", wardId: "21/10/03", name: "YOLE BIRNI" },
  { code: "21/10/03/010", lgaId: "21/10", wardId: "21/10/03", name: "YOLE BIRNI/RUGGAR WURI" },
  { code: "21/10/03/011", lgaId: "21/10", wardId: "21/10/03", name: "MAGORAWA" },
  { code: "21/10/03/012", lgaId: "21/10", wardId: "21/10/03", name: "GURAMAWA" },
  { code: "21/10/03/013", lgaId: "21/10", wardId: "21/10/03", name: "DODORO SHIYAR RUNJI" },
  { code: "21/10/04/001", lgaId: "21/10", wardId: "21/10/04", name: "GITTA BIRNI" },
  { code: "21/10/04/002", lgaId: "21/10", wardId: "21/10/04", name: "GITTA NOMA" },
  { code: "21/10/04/003", lgaId: "21/10", wardId: "21/10/04", name: "GULMARE MAKARANTA" },
  { code: "21/10/04/004", lgaId: "21/10", wardId: "21/10/04", name: "GULMARE G. S/GOBIR" },
  { code: "21/10/04/005", lgaId: "21/10", wardId: "21/10/04", name: "SAUNA KOCHI" },
  { code: "21/10/04/006", lgaId: "21/10", wardId: "21/10/04", name: "GUYAWA" },
  { code: "21/10/04/007", lgaId: "21/10", wardId: "21/10/04", name: "ILLELA" },
  { code: "21/10/04/008", lgaId: "21/10", wardId: "21/10/04", name: "MADADI" },
  { code: "21/10/04/009", lgaId: "21/10", wardId: "21/10/04", name: "TARI G/MAGAJI / DAN FILI" },
  { code: "21/10/04/010", lgaId: "21/10", wardId: "21/10/04", name: "TARI G/MAGAJI '/ MAKARANTA" },
  { code: "21/10/04/011", lgaId: "21/10", wardId: "21/10/04", name: "TARI KASUWA -GABAS" },
  { code: "21/10/04/012", lgaId: "21/10", wardId: "21/10/04", name: "TARI KASUWA YAMMA" },
  { code: "21/10/04/013", lgaId: "21/10", wardId: "21/10/04", name: "YOLE MAIMIYA" },
  { code: "21/10/04/014", lgaId: "21/10", wardId: "21/10/04", name: "RUGGA WURI" },
  { code: "21/10/04/015", lgaId: "21/10", wardId: "21/10/04", name: "MADADI GARKAR MAI GARI" },
  { code: "21/10/04/016", lgaId: "21/10", wardId: "21/10/04", name: "GITTA NOMA PHC" },
  { code: "21/10/04/017", lgaId: "21/10", wardId: "21/10/04", name: "ILLELA DAN FILI" },
  { code: "21/10/04/018", lgaId: "21/10", wardId: "21/10/04", name: "SAUNA KOCHI II" },
  { code: "21/10/05/001", lgaId: "21/10", wardId: "21/10/05", name: "DALHERAWA" },
  { code: "21/10/05/002", lgaId: "21/10", wardId: "21/10/05", name: "DALHERAWA G/S/YAKI" },
  { code: "21/10/05/003", lgaId: "21/10", wardId: "21/10/05", name: "GARKAR S/GABAS" },
  { code: "21/10/05/004", lgaId: "21/10", wardId: "21/10/05", name: "GARKAR S/GWANDU" },
  { code: "21/10/05/005", lgaId: "21/10", wardId: "21/10/05", name: "BINANCI G/MARAFA" },
  { code: "21/10/05/006", lgaId: "21/10", wardId: "21/10/05", name: "BINANCI G/MARAFA MARINA" },
  { code: "21/10/05/007", lgaId: "21/10", wardId: "21/10/05", name: "BINANCI KANWURI" },
  { code: "21/10/05/008", lgaId: "21/10", wardId: "21/10/05", name: "ADARAWA" },
  { code: "21/10/05/009", lgaId: "21/10", wardId: "21/10/05", name: "GARKAR M. JA'AFARU" },
  { code: "21/10/05/010", lgaId: "21/10", wardId: "21/10/05", name: "GARKAR M. JA'AFARU KOFAR BAGURI" },
  { code: "21/10/05/011", lgaId: "21/10", wardId: "21/10/05", name: "UNG. INUWA" },
  { code: "21/10/05/012", lgaId: "21/10", wardId: "21/10/05", name: "DELHERAWA SHIYAR NOMA" },
  { code: "21/10/05/013", lgaId: "21/10", wardId: "21/10/05", name: "RIJIYAR MAI KADA" },
  { code: "21/10/05/014", lgaId: "21/10", wardId: "21/10/05", name: "RIJIYAR BARIKU" },
  { code: "21/10/05/015", lgaId: "21/10", wardId: "21/10/05", name: "HUBBAREN LIMAN ZANGI" },
  { code: "21/10/05/016", lgaId: "21/10", wardId: "21/10/05", name: "DARBEJIYAR ALU SABO" },
  { code: "21/10/06/001", lgaId: "21/10", wardId: "21/10/06", name: "KURAGISHIRI" },
  { code: "21/10/06/002", lgaId: "21/10", wardId: "21/10/06", name: "GARBADAWA" },
  { code: "21/10/06/003", lgaId: "21/10", wardId: "21/10/06", name: "GARKAR DANHASSAN" },
  { code: "21/10/06/004", lgaId: "21/10", wardId: "21/10/06", name: "GARKAR ZAKI ZAKARA" },
  { code: "21/10/06/005", lgaId: "21/10", wardId: "21/10/06", name: "GARKAR NAGOGGO" },
  { code: "21/10/06/006", lgaId: "21/10", wardId: "21/10/06", name: "GARKAR GARBA ARGUNGU" },
  { code: "21/10/06/007", lgaId: "21/10", wardId: "21/10/06", name: "GARKAR S/FAWA" },
  { code: "21/10/06/008", lgaId: "21/10", wardId: "21/10/06", name: "HAMDALLAH" },
  { code: "21/10/06/009", lgaId: "21/10", wardId: "21/10/06", name: "YOLE MAKANGARA" },
  { code: "21/10/06/010", lgaId: "21/10", wardId: "21/10/06", name: "KURAR GISHIRI OPEN SPACE" },
  { code: "21/10/06/011", lgaId: "21/10", wardId: "21/10/06", name: "ASIBITI OPEN SPACE" },
  { code: "21/10/06/012", lgaId: "21/10", wardId: "21/10/06", name: "CHIEF MAGISTRATE COURT" },
  { code: "21/10/06/013", lgaId: "21/10", wardId: "21/10/06", name: "TASHAR KELE OPEN SPACE" },
  { code: "21/10/06/014", lgaId: "21/10", wardId: "21/10/06", name: "GUEST HOUSE OLD POLICE STATION" },
  { code: "21/10/07/001", lgaId: "21/10", wardId: "21/10/07", name: "KAMBAZA GARKAR UMARU" },
  { code: "21/10/07/002", lgaId: "21/10", wardId: "21/10/07", name: "KAMBAZA KASUWA" },
  { code: "21/10/07/003", lgaId: "21/10", wardId: "21/10/07", name: "KAMBAZA G/KULU HAJA" },
  { code: "21/10/07/004", lgaId: "21/10", wardId: "21/10/07", name: "TAKARIN HAUSAWA" },
  { code: "21/10/07/005", lgaId: "21/10", wardId: "21/10/07", name: "KAMBAZA FULANI G/MAGAJI" },
  { code: "21/10/07/006", lgaId: "21/10", wardId: "21/10/07", name: "KAMBAZA G/S/FAWA" },
  { code: "21/10/07/007", lgaId: "21/10", wardId: "21/10/07", name: "TAKARIN FULANI" },
  { code: "21/10/07/008", lgaId: "21/10", wardId: "21/10/07", name: "MATSERI" },
  { code: "21/10/07/009", lgaId: "21/10", wardId: "21/10/07", name: "DANMAGIRO" },
  { code: "21/10/07/010", lgaId: "21/10", wardId: "21/10/07", name: "MAKERA OLD BOREHOLE" },
  { code: "21/10/07/011", lgaId: "21/10", wardId: "21/10/07", name: "GIDAN TAKI" },
  { code: "21/10/07/012", lgaId: "21/10", wardId: "21/10/07", name: "PHC KAMBAZA" },
  { code: "21/10/08/001", lgaId: "21/10", wardId: "21/10/08", name: "GUMBAI G/KOKANI" },
  { code: "21/10/08/002", lgaId: "21/10", wardId: "21/10/08", name: "GUMBAI MAKARANTA" },
  { code: "21/10/08/003", lgaId: "21/10", wardId: "21/10/08", name: "KUYU" },
  { code: "21/10/08/004", lgaId: "21/10", wardId: "21/10/08", name: "JARIYAJE" },
  { code: "21/10/08/005", lgaId: "21/10", wardId: "21/10/08", name: "KURYA" },
  { code: "21/10/08/006", lgaId: "21/10", wardId: "21/10/08", name: "MARUDA KANWURI" },
  { code: "21/10/08/007", lgaId: "21/10", wardId: "21/10/08", name: "MARUDA G/S/FAWA" },
  { code: "21/10/08/008", lgaId: "21/10", wardId: "21/10/08", name: "NAMAN GOMA G/HAKIMI" },
  { code: "21/10/08/009", lgaId: "21/10", wardId: "21/10/08", name: "NAMAN GOMA MAKARANTA" },
  { code: "21/10/08/010", lgaId: "21/10", wardId: "21/10/08", name: "KWAZARI - DAN FILI" },
  { code: "21/10/08/011", lgaId: "21/10", wardId: "21/10/08", name: "KWAZARI - MAKARANTA" },
  { code: "21/10/08/012", lgaId: "21/10", wardId: "21/10/08", name: "RUGGARDAWA" },
  { code: "21/10/08/013", lgaId: "21/10", wardId: "21/10/08", name: "SABON BIRNI" },
  { code: "21/10/08/014", lgaId: "21/10", wardId: "21/10/08", name: "MAKERA NAMAN GOMA" },
  { code: "21/10/08/015", lgaId: "21/10", wardId: "21/10/08", name: "IFAD KANWURI" },
  { code: "21/10/08/016", lgaId: "21/10", wardId: "21/10/08", name: "BAICI S PAWA" },
  { code: "21/10/08/017", lgaId: "21/10", wardId: "21/10/08", name: "ASIBITI RUGGA DAWA" },
  { code: "21/10/09/001", lgaId: "21/10", wardId: "21/10/09", name: "GORA KWATTIDO G/DIKKO" },
  { code: "21/10/09/002", lgaId: "21/10", wardId: "21/10/09", name: "GORA KWATTIDO DANFILI" },
  { code: "21/10/09/003", lgaId: "21/10", wardId: "21/10/09", name: "GYARTAU" },
  { code: "21/10/09/004", lgaId: "21/10", wardId: "21/10/09", name: "ILLELAR GORA" },
  { code: "21/10/09/005", lgaId: "21/10", wardId: "21/10/09", name: "GORA SULLUBAWA G/MAIYAKI" },
  { code: "21/10/09/006", lgaId: "21/10", wardId: "21/10/09", name: "GORA SULLUBAWA G/LIMAN" },
  { code: "21/10/09/007", lgaId: "21/10", wardId: "21/10/09", name: "RUGGAR DUTSE" },
  { code: "21/10/09/008", lgaId: "21/10", wardId: "21/10/09", name: "DABAGI - KANWURI" },
  { code: "21/10/09/009", lgaId: "21/10", wardId: "21/10/09", name: "KARANGIYA MAKARANTA" },
  { code: "21/10/09/010", lgaId: "21/10", wardId: "21/10/09", name: "KETARE - G/MAIGARI" },
  { code: "21/10/09/011", lgaId: "21/10", wardId: "21/10/09", name: "TUFARA - G/MAIGARI" },
  { code: "21/10/09/012", lgaId: "21/10", wardId: "21/10/09", name: "MALISA G/DIKKO" },
  { code: "21/10/09/013", lgaId: "21/10", wardId: "21/10/09", name: "MALISA HUGIYAL" },
  { code: "21/10/09/014", lgaId: "21/10", wardId: "21/10/09", name: "RINAYE" },
  { code: "21/10/09/015", lgaId: "21/10", wardId: "21/10/09", name: "GURUNSHI - G/MAIGARI" },
  { code: "21/10/09/016", lgaId: "21/10", wardId: "21/10/09", name: "GWABARARE ASIBITI MALISA" },
  { code: "21/10/10/001", lgaId: "21/10", wardId: "21/10/10", name: "KWAZGARA MAKARANTA" },
  { code: "21/10/10/002", lgaId: "21/10", wardId: "21/10/10", name: "WUROYANDU G/HAKIMI" },
  { code: "21/10/10/003", lgaId: "21/10", wardId: "21/10/10", name: "BUDAI - G/HAKIMI" },
  { code: "21/10/10/004", lgaId: "21/10", wardId: "21/10/10", name: "SASSEDA - MAKARANTA" },
  { code: "21/10/10/005", lgaId: "21/10", wardId: "21/10/10", name: "MASAMA G/SANYINNA" },
  { code: "21/10/10/006", lgaId: "21/10", wardId: "21/10/10", name: "MASAMA G/LIMAN" },
  { code: "21/10/10/007", lgaId: "21/10", wardId: "21/10/10", name: "MASAMA MAKARANTA" },
  { code: "21/10/10/008", lgaId: "21/10", wardId: "21/10/10", name: "MASAMA G/NOMA" },
  { code: "21/10/10/009", lgaId: "21/10", wardId: "21/10/10", name: "BADADI" },
  { code: "21/10/10/010", lgaId: "21/10", wardId: "21/10/10", name: "YALANGO G/MAIYAKI" },
  { code: "21/10/10/011", lgaId: "21/10", wardId: "21/10/10", name: "RUMBUKI G/ HAKIMI" },
  { code: "21/10/10/012", lgaId: "21/10", wardId: "21/10/10", name: "KOFAR BIRNI MASAMA" },
  { code: "21/11/01/001", lgaId: "21/11", wardId: "21/11/01", name: "GUYAWA, ALELU MAKARANTA" },
  { code: "21/11/01/002", lgaId: "21/11", wardId: "21/11/01", name: "KASUWA, ALELU" },
  { code: "21/11/01/003", lgaId: "21/11", wardId: "21/11/01", name: "SARKAWA, ALELU FILIN SARKAWA" },
  { code: "21/11/01/004", lgaId: "21/11", wardId: "21/11/01", name: "ATTAGARA, DAN FILI" },
  { code: "21/11/01/005", lgaId: "21/11", wardId: "21/11/01", name: "BAWANKA, MAKARANTA" },
  { code: "21/11/01/006", lgaId: "21/11", wardId: "21/11/01", name: "DUKKUNA/RAFI FILIN CEDIYA" },
  { code: "21/11/01/007", lgaId: "21/11", wardId: "21/11/01", name: "FADA, GEHURU" },
  { code: "21/11/01/008", lgaId: "21/11", wardId: "21/11/01", name: "SARKAWA, GEHURU MAKARANTA" },
  { code: "21/11/01/009", lgaId: "21/11", wardId: "21/11/01", name: "JADADI, MAKARANTA" },
  { code: "21/11/01/010", lgaId: "21/11", wardId: "21/11/01", name: "JADADI/ASARARA, FILIN KASUWA JADADI" },
  { code: "21/11/01/011", lgaId: "21/11", wardId: "21/11/01", name: "TANZA, MAKARANTA" },
  { code: "21/11/01/012", lgaId: "21/11", wardId: "21/11/01", name: "GUYAWA FILIN KOKANI" },
  { code: "21/11/01/013", lgaId: "21/11", wardId: "21/11/01", name: "FILIN GWANNO" },
  { code: "21/11/01/014", lgaId: "21/11", wardId: "21/11/01", name: "RUNTU PRIMARY SCHOOL" },
  { code: "21/11/01/015", lgaId: "21/11", wardId: "21/11/01", name: "TSOHUWAR ASIBITI" },
  { code: "21/11/01/016", lgaId: "21/11", wardId: "21/11/01", name: "KANBAZAWA" },
  { code: "21/11/01/017", lgaId: "21/11", wardId: "21/11/01", name: "ATTAGARAWA MAKARANTA" },
  { code: "21/11/01/018", lgaId: "21/11", wardId: "21/11/01", name: "NASARAWA GEHURU" },
  { code: "21/11/01/019", lgaId: "21/11", wardId: "21/11/01", name: "FADA JADADI" },
  { code: "21/11/01/020", lgaId: "21/11", wardId: "21/11/01", name: "RUNJI GEHURU" },
  { code: "21/11/02/001", lgaId: "21/11", wardId: "21/11/02", name: "ALKALAWA 'A' / B, MAKARANTA" },
  { code: "21/11/02/002", lgaId: "21/11", wardId: "21/11/02", name: "BAMUNGABE, DAN FILI" },
  { code: "21/11/02/003", lgaId: "21/11", wardId: "21/11/02", name: "BABBAN DUTSE, DAN FILI" },
  { code: "21/11/02/004", lgaId: "21/11", wardId: "21/11/02", name: "BIRNIN - MADI, MAKARANTA" },
  { code: "21/11/02/005", lgaId: "21/11", wardId: "21/11/02", name: "KOFAR MARAFA, DANGAMAJI" },
  { code: "21/11/02/006", lgaId: "21/11", wardId: "21/11/02", name: "DANFILI KASUWA, DANGAMAJI" },
  { code: "21/11/02/007", lgaId: "21/11", wardId: "21/11/02", name: "SHIYAR KAURA, DANGAMAJI" },
  { code: "21/11/02/008", lgaId: "21/11", wardId: "21/11/02", name: "DANTAWAYE, MAKARANTA" },
  { code: "21/11/02/009", lgaId: "21/11", wardId: "21/11/02", name: "DUDDUKE, MAKARANTA" },
  { code: "21/11/02/010", lgaId: "21/11", wardId: "21/11/02", name: "UNG. YALAUDU LUGU, DAN FILI" },
  { code: "21/11/02/011", lgaId: "21/11", wardId: "21/11/02", name: "UNG. MADI 'A / B, DAN FILI" },
  { code: "21/11/02/012", lgaId: "21/11", wardId: "21/11/02", name: "UNG. HALI, DAN FILI" },
  { code: "21/11/02/013", lgaId: "21/11", wardId: "21/11/02", name: "UNG. ALU BUKARI, DAN FILI" },
  { code: "21/11/02/014", lgaId: "21/11", wardId: "21/11/02", name: "DARBEJIYA AKALAWA" },
  { code: "21/11/02/015", lgaId: "21/11", wardId: "21/11/02", name: "DAN FILI KOFA PRIMARY SCHOOL" },
  { code: "21/11/02/016", lgaId: "21/11", wardId: "21/11/02", name: "DAN FILI FADA BIRNIN MADI" },
  { code: "21/11/02/017", lgaId: "21/11", wardId: "21/11/02", name: "TSOHUWAR ASIBITI DAN GAMAJI" },
  { code: "21/11/02/018", lgaId: "21/11", wardId: "21/11/02", name: "DUDDUKE KAURA" },
  { code: "21/11/02/019", lgaId: "21/11", wardId: "21/11/02", name: "UNGUWAR MADI ASIBITI" },
  { code: "21/11/02/020", lgaId: "21/11", wardId: "21/11/02", name: "PRIMARY SCHOOL UNGUWAR MADI" },
  { code: "21/11/02/021", lgaId: "21/11", wardId: "21/11/02", name: "BADARIYA ABARMA DAN FILI" },
  { code: "21/11/03/001", lgaId: "21/11", wardId: "21/11/03", name: "DUNBEGU B/GIDA, DAN FILI" },
  { code: "21/11/03/002", lgaId: "21/11", wardId: "21/11/03", name: "DUNBEGU/JALLAWA, MAKARANTA" },
  { code: "21/11/03/003", lgaId: "21/11", wardId: "21/11/03", name: "MAZA - GOMA, DAN FILI" },
  { code: "21/11/03/004", lgaId: "21/11", wardId: "21/11/03", name: "BASAURA BABBAN GIDA, GARKAR DANJUMA" },
  { code: "21/11/03/005", lgaId: "21/11", wardId: "21/11/03", name: "BASAURA - E GALAWA, MAKARANTA" },
  { code: "21/11/03/006", lgaId: "21/11", wardId: "21/11/03", name: "LANGIDO, DAN FILI" },
  { code: "21/11/03/007", lgaId: "21/11", wardId: "21/11/03", name: "BARA, DAN FILI" },
  { code: "21/11/03/008", lgaId: "21/11", wardId: "21/11/03", name: "BAKABE, DAN FILI" },
  { code: "21/11/03/009", lgaId: "21/11", wardId: "21/11/03", name: "TSIRARRAI, DAN FILI" },
  { code: "21/11/03/010", lgaId: "21/11", wardId: "21/11/03", name: "UNG. MANU, DAN FILI" },
  { code: "21/11/03/011", lgaId: "21/11", wardId: "21/11/03", name: "UNG. GARJI, MAKARANTA" },
  { code: "21/11/03/012", lgaId: "21/11", wardId: "21/11/03", name: "UNG. DANMAIMUNA, MAKARANTA" },
  { code: "21/11/03/013", lgaId: "21/11", wardId: "21/11/03", name: "DUNBEGU ASIBITI" },
  { code: "21/11/03/014", lgaId: "21/11", wardId: "21/11/03", name: "DUNBEGU JALAWA DAN FILI" },
  { code: "21/11/03/015", lgaId: "21/11", wardId: "21/11/03", name: "ASIBITI BASAURA" },
  { code: "21/11/03/016", lgaId: "21/11", wardId: "21/11/03", name: "GOVERNMENT DAY SEC. SCH. BASAURA" },
  { code: "21/11/03/017", lgaId: "21/11", wardId: "21/11/03", name: "BASAURA IGALAWA DAN FILI" },
  { code: "21/11/03/018", lgaId: "21/11", wardId: "21/11/03", name: "UNGUWAR NA GINDI" },
  { code: "21/11/04/001", lgaId: "21/11", wardId: "21/11/04", name: "DANFILI GALBI" },
  { code: "21/11/04/002", lgaId: "21/11", wardId: "21/11/04", name: "MARINA GINDI" },
  { code: "21/11/04/003", lgaId: "21/11", wardId: "21/11/04", name: "KURNA GINDI" },
  { code: "21/11/04/004", lgaId: "21/11", wardId: "21/11/04", name: "GARKAR HALI GRA" },
  { code: "21/11/04/005", lgaId: "21/11", wardId: "21/11/04", name: "DANFILI, ILLELA" },
  { code: "21/11/04/006", lgaId: "21/11", wardId: "21/11/04", name: "SHIYAR BIRNI KYARMI, GIDAN T.V" },
  { code: "21/11/04/007", lgaId: "21/11", wardId: "21/11/04", name: "DANFILI KYARMI" },
  { code: "21/11/04/008", lgaId: "21/11", wardId: "21/11/04", name: "DANFILI MASSALACIN ZARYA" },
  { code: "21/11/04/009", lgaId: "21/11", wardId: "21/11/04", name: "FADA, NASSARAWA" },
  { code: "21/11/04/010", lgaId: "21/11", wardId: "21/11/04", name: "NASSARAWA PRIMARY SCHOOL" },
  { code: "21/11/04/011", lgaId: "21/11", wardId: "21/11/04", name: "GINDI DISPENSARY" },
  { code: "21/11/04/012", lgaId: "21/11", wardId: "21/11/04", name: "GINDI PRAMARY SCHOOL" },
  { code: "21/11/04/013", lgaId: "21/11", wardId: "21/11/04", name: "GRA SPECIAL PRIMARY SCHOOL I" },
  { code: "21/11/04/014", lgaId: "21/11", wardId: "21/11/04", name: "GRA SPECIAL PRIMARY SCHOOL II" },
  { code: "21/11/04/015", lgaId: "21/11", wardId: "21/11/04", name: "GRA SPECIAL PRIMARY SCHOOL III" },
  { code: "21/11/04/016", lgaId: "21/11", wardId: "21/11/04", name: "KYARMI PRIMARY SCHOOL" },
  { code: "21/11/04/017", lgaId: "21/11", wardId: "21/11/04", name: "KYARMI DISPENSRY" },
  { code: "21/11/04/018", lgaId: "21/11", wardId: "21/11/04", name: "NASSARAWA DESPENSRY" },
  { code: "21/11/05/001", lgaId: "21/11", wardId: "21/11/05", name: "AGWADA RIJIYAR D/BABARKA" },
  { code: "21/11/05/002", lgaId: "21/11", wardId: "21/11/05", name: "AGWAOBA KASUWA" },
  { code: "21/11/05/003", lgaId: "21/11", wardId: "21/11/05", name: "BIRNIN MALAM FADA A" },
  { code: "21/11/05/004", lgaId: "21/11", wardId: "21/11/05", name: "BIRNIN MALAM MAGAJI B, MAKARANTA" },
  { code: "21/11/05/005", lgaId: "21/11", wardId: "21/11/05", name: "HELENDE, DAN FILI" },
  { code: "21/11/05/006", lgaId: "21/11", wardId: "21/11/05", name: "INGARJE, DAN FILI" },
  { code: "21/11/05/007", lgaId: "21/11", wardId: "21/11/05", name: "JANDUTSE FADA / KASUWA" },
  { code: "21/11/05/008", lgaId: "21/11", wardId: "21/11/05", name: "JANDUTSE KAURA, GARKA DAN SANI" },
  { code: "21/11/05/009", lgaId: "21/11", wardId: "21/11/05", name: "MACIRI, GARKA ALU MACIRI" },
  { code: "21/11/05/010", lgaId: "21/11", wardId: "21/11/05", name: "TANZA, MANGWARO" },
  { code: "21/11/05/011", lgaId: "21/11", wardId: "21/11/05", name: "TABKIN KADA, KASUWA" },
  { code: "21/11/05/012", lgaId: "21/11", wardId: "21/11/05", name: "ASIBITI A GWADA" },
  { code: "21/11/05/013", lgaId: "21/11", wardId: "21/11/05", name: "INGARJE PRIMARY SCHOOL" },
  { code: "21/11/05/014", lgaId: "21/11", wardId: "21/11/05", name: "TRANSFORMER FADA" },
  { code: "21/11/05/015", lgaId: "21/11", wardId: "21/11/05", name: "MAGINA AYYA JAN DUTSI" },
  { code: "21/11/05/016", lgaId: "21/11", wardId: "21/11/05", name: "GANDU AREA JAN DUTSI" },
  { code: "21/11/05/017", lgaId: "21/11", wardId: "21/11/05", name: "MASAKA JAN DUTSI" },
  { code: "21/11/05/018", lgaId: "21/11", wardId: "21/11/05", name: "NASSARAWA JAN DUTSI" },
  { code: "21/11/06/001", lgaId: "21/11", wardId: "21/11/06", name: "FIRCINAWA 'A', GIDAN SHAWARA" },
  { code: "21/11/06/002", lgaId: "21/11", wardId: "21/11/06", name: "FIRCINAWA 'B', TSOHON BANKI" },
  { code: "21/11/06/003", lgaId: "21/11", wardId: "21/11/06", name: "NUFAWA A / B, KARA KANTIN D/LADI" },
  { code: "21/11/06/004", lgaId: "21/11", wardId: "21/11/06", name: "GOBIRAWA 'A' / 'B', GARKAR ALH. GYENDANE" },
  { code: "21/11/06/005", lgaId: "21/11", wardId: "21/11/06", name: "KOLAN - KOJI,DAN FILI" },
  { code: "21/11/06/006", lgaId: "21/11", wardId: "21/11/06", name: "MAI - JIRGI A / B, JEGA GARKAR MAIJIRGI" },
  { code: "21/11/06/007", lgaId: "21/11", wardId: "21/11/06", name: "SABON GARI A / B, JEGA MODEL PR. SCHOOL" },
  { code: "21/11/06/008", lgaId: "21/11", wardId: "21/11/06", name: "UNG. FIRCIN, DAN FILI" },
  { code: "21/11/06/009", lgaId: "21/11", wardId: "21/11/06", name: "ZABARMAWA 'A' / 'B', BAKIN GULBI PR. SCHOOL" },
  { code: "21/11/06/010", lgaId: "21/11", wardId: "21/11/06", name: "FIRCINAWA, GARKAR MAMMAN KARASHA" },
  { code: "21/11/06/011", lgaId: "21/11", wardId: "21/11/06", name: "MAKARANTA MALAM TSOHO GATE" },
  { code: "21/11/06/012", lgaId: "21/11", wardId: "21/11/06", name: "GIDAN SHAWARA ASIBITI" },
  { code: "21/11/06/013", lgaId: "21/11", wardId: "21/11/06", name: "MARKA ZIYA MAKARANTA" },
  { code: "21/11/06/014", lgaId: "21/11", wardId: "21/11/06", name: "GARKAR YABI MASALLACI" },
  { code: "21/11/06/015", lgaId: "21/11", wardId: "21/11/06", name: "MARJA'U SUNNAH GOBIRAWA" },
  { code: "21/11/06/016", lgaId: "21/11", wardId: "21/11/06", name: "KWAKWARE GIDAN ALH. ALMAJIRI" },
  { code: "21/11/06/017", lgaId: "21/11", wardId: "21/11/06", name: "NEPA DODORU AREA" },
  { code: "21/11/06/018", lgaId: "21/11", wardId: "21/11/06", name: "GOVERNMENT DAY SEC. SCH. JEGA" },
  { code: "21/11/06/019", lgaId: "21/11", wardId: "21/11/06", name: "GARBA MAI SANKO BAYAN POLICE STATION" },
  { code: "21/11/06/020", lgaId: "21/11", wardId: "21/11/06", name: "TUNGAR ZABARMAWA ALHASSAN COMPUTER" },
  { code: "21/11/06/021", lgaId: "21/11", wardId: "21/11/06", name: "TUNGAR ZABARMAWA ASIBITI" },
  { code: "21/11/06/022", lgaId: "21/11", wardId: "21/11/06", name: "TITIN ALU COSTOMER" },
  { code: "21/11/07/001", lgaId: "21/11", wardId: "21/11/07", name: "FADA COURT YARD" },
  { code: "21/11/07/002", lgaId: "21/11", wardId: "21/11/07", name: "FADA GIDAN KOKANI" },
  { code: "21/11/07/003", lgaId: "21/11", wardId: "21/11/07", name: "GINGA GIDAN ADAMU WAZAM" },
  { code: "21/11/07/004", lgaId: "21/11", wardId: "21/11/07", name: "FADA GORIBA" },
  { code: "21/11/07/005", lgaId: "21/11", wardId: "21/11/07", name: "GINGA GIDAN ALHAJI MASHAYABO" },
  { code: "21/11/07/006", lgaId: "21/11", wardId: "21/11/07", name: "MARINAR WAJE GIDAN HALILU GURMU" },
  { code: "21/11/07/007", lgaId: "21/11", wardId: "21/11/07", name: "MARINAR WAJE GIDAN ALH. GARBA" },
  { code: "21/11/07/008", lgaId: "21/11", wardId: "21/11/07", name: "MARINA KOFA, GARKAR AMADU ORGANIZER" },
  { code: "21/11/07/009", lgaId: "21/11", wardId: "21/11/07", name: "RAZAI, GARKAR MAGAWATA" },
  { code: "21/11/07/010", lgaId: "21/11", wardId: "21/11/07", name: "SADAM GIDAN SARKI" },
  { code: "21/11/07/011", lgaId: "21/11", wardId: "21/11/07", name: "UNG. DODO, DAN FILI" },
  { code: "21/11/07/012", lgaId: "21/11", wardId: "21/11/07", name: "UNG. RASIKU DANFILI" },
  { code: "21/11/07/013", lgaId: "21/11", wardId: "21/11/07", name: "YARGA DANFILI" },
  { code: "21/11/07/014", lgaId: "21/11", wardId: "21/11/07", name: "FADA DAN FILI" },
  { code: "21/11/07/015", lgaId: "21/11", wardId: "21/11/07", name: "OKE PRIMARY SCHOOL KOKANI" },
  { code: "21/11/07/016", lgaId: "21/11", wardId: "21/11/07", name: "MAKARANTA MALAM RABIU GINGA" },
  { code: "21/11/07/017", lgaId: "21/11", wardId: "21/11/07", name: "FADA" },
  { code: "21/11/07/018", lgaId: "21/11", wardId: "21/11/07", name: "MARINA PRIMARY HEALTH CARE" },
  { code: "21/11/07/019", lgaId: "21/11", wardId: "21/11/07", name: "DAN FILI SKY SCIENCE ACADEMY" },
  { code: "21/11/07/020", lgaId: "21/11", wardId: "21/11/07", name: "TAKALMAWA KWANAR YAN WANKI" },
  { code: "21/11/07/021", lgaId: "21/11", wardId: "21/11/07", name: "FILIN MARINA WAJE" },
  { code: "21/11/08/001", lgaId: "21/11", wardId: "21/11/08", name: "GAMU GAKU, DAN FILI" },
  { code: "21/11/08/002", lgaId: "21/11", wardId: "21/11/08", name: "GOMOZON JEGAWA, DAN FILI" },
  { code: "21/11/08/003", lgaId: "21/11", wardId: "21/11/08", name: "GOMOZON YARI, MAKARANTA" },
  { code: "21/11/08/004", lgaId: "21/11", wardId: "21/11/08", name: "SABON GARI, GIDAN DANKONTAGORA" },
  { code: "21/11/08/005", lgaId: "21/11", wardId: "21/11/08", name: "SABON GARI (NIIMA GIDAN TAKI)" },
  { code: "21/11/08/006", lgaId: "21/11", wardId: "21/11/08", name: "SABON GARI (NIIMA GARGAR SARDAUNA)" },
  { code: "21/11/08/007", lgaId: "21/11", wardId: "21/11/08", name: "SABON GARI, GARGAR AMADU TEACHER" },
  { code: "21/11/08/008", lgaId: "21/11", wardId: "21/11/08", name: "SABON GARI, GARGAR DUMBUJI" },
  { code: "21/11/08/009", lgaId: "21/11", wardId: "21/11/08", name: "SABON GARI, GARKAR MUSA KAFINTA" },
  { code: "21/11/08/010", lgaId: "21/11", wardId: "21/11/08", name: "SABON GARI, ZONAL LAND OFFICE" },
  { code: "21/11/08/011", lgaId: "21/11", wardId: "21/11/08", name: "DAN WURIN BUZAYE PRIMARY SCHOOL" },
  { code: "21/11/08/012", lgaId: "21/11", wardId: "21/11/08", name: "SABON GARIN JUNAIDU ROAD" },
  { code: "21/11/08/013", lgaId: "21/11", wardId: "21/11/08", name: "ALKHALI BELLO COURT" },
  { code: "21/11/08/014", lgaId: "21/11", wardId: "21/11/08", name: "SABON GARI GIDAN RUWA" },
  { code: "21/11/08/015", lgaId: "21/11", wardId: "21/11/08", name: "NI'IMA MASALLACI JUMA'AT GATE I" },
  { code: "21/11/08/016", lgaId: "21/11", wardId: "21/11/08", name: "NI'IMA MASALLACIN JUMA'AT II" },
  { code: "21/11/08/017", lgaId: "21/11", wardId: "21/11/08", name: "NI'IMA RIJIYAR DAN BARO" },
  { code: "21/11/08/018", lgaId: "21/11", wardId: "21/11/08", name: "NYSC PRIMARY SCHOOL" },
  { code: "21/11/08/019", lgaId: "21/11", wardId: "21/11/08", name: "NI'IMA BUHARI HALIDU" },
  { code: "21/11/08/020", lgaId: "21/11", wardId: "21/11/08", name: "NI'IMA HAJIYA HAUWA MAKARANTA" },
  { code: "21/11/08/021", lgaId: "21/11", wardId: "21/11/08", name: "UNITY SCHOOL" },
  { code: "21/11/08/022", lgaId: "21/11", wardId: "21/11/08", name: "ZAWUYYA MAKARANTA" },
  { code: "21/11/08/023", lgaId: "21/11", wardId: "21/11/08", name: "ISAH WASHE FILIN SABON GARI" },
  { code: "21/11/08/024", lgaId: "21/11", wardId: "21/11/08", name: "SABON GARI B. MOBLE MAX" },
  { code: "21/11/08/025", lgaId: "21/11", wardId: "21/11/08", name: "LABARAN GURMU GAWO" },
  { code: "21/11/08/026", lgaId: "21/11", wardId: "21/11/08", name: "SABON GARIN RAIRAN MALAM HAMZA" },
  { code: "21/11/08/027", lgaId: "21/11", wardId: "21/11/08", name: "SABON GARI KWANAR ADABULET" },
  { code: "21/11/08/028", lgaId: "21/11", wardId: "21/11/08", name: "SOLAR KWANAR FILIN GASKO" },
  { code: "21/11/08/029", lgaId: "21/11", wardId: "21/11/08", name: "COMPREHENSIVE PRIMARY SCHOOL" },
  { code: "21/11/08/030", lgaId: "21/11", wardId: "21/11/08", name: "FILIN TSAKUWA ASIBITI" },
  { code: "21/11/08/031", lgaId: "21/11", wardId: "21/11/08", name: "CHIKA NEPA DAN FILI TUDUN WADA" },
  { code: "21/11/08/032", lgaId: "21/11", wardId: "21/11/08", name: "KWANAR ALHAJI LAWALI MAI SHIYA TUDUN WADA" },
  { code: "21/11/08/033", lgaId: "21/11", wardId: "21/11/08", name: "RAUDATU SUNNAH" },
  { code: "21/11/08/034", lgaId: "21/11", wardId: "21/11/08", name: "FILIN TSAKUWA DARBEJIYA ABBAS" },
  { code: "21/11/08/035", lgaId: "21/11", wardId: "21/11/08", name: "SDP DUTSIN ZAGI AREA" },
  { code: "21/11/09/001", lgaId: "21/11", wardId: "21/11/09", name: "BIRNIN YARI PRIMARY SCHOOL ' A'" },
  { code: "21/11/09/002", lgaId: "21/11", wardId: "21/11/09", name: "FILIN BAJI 'A' / B, GARKAR ABUBAKAR MIJINYAWA" },
  { code: "21/11/09/003", lgaId: "21/11", wardId: "21/11/09", name: "BIRNIN YARI 'A', GARKAR BALA BATURE" },
  { code: "21/11/09/004", lgaId: "21/11", wardId: "21/11/09", name: "BIRNIN YARI 'B', GARKAR ALH. YUSUF BIYARI" },
  { code: "21/11/09/005", lgaId: "21/11", wardId: "21/11/09", name: "KAURAR ROGO A / B, GARKAR MAJIDADI" },
  { code: "21/11/09/006", lgaId: "21/11", wardId: "21/11/09", name: "TAKALIMAWA A / B, GARKAR ALH. ARJIKA SODA" },
  { code: "21/11/09/007", lgaId: "21/11", wardId: "21/11/09", name: "KAURAR LAILAI, GARKAR ALH. ABDU KAURA" },
  { code: "21/11/09/008", lgaId: "21/11", wardId: "21/11/09", name: "MALLAMAWA, GARKAR ALH. SAHABI" },
  { code: "21/11/09/009", lgaId: "21/11", wardId: "21/11/09", name: "KASURWAR RINI, KASUWAR RINI" },
  { code: "21/11/09/010", lgaId: "21/11", wardId: "21/11/09", name: "ADUWAR YAR MAYALO A / B" },
  { code: "21/11/09/011", lgaId: "21/11", wardId: "21/11/09", name: "TABUDA, GADAR TABUDA" },
  { code: "21/11/09/012", lgaId: "21/11", wardId: "21/11/09", name: "SABON GARI A / B, GADAR ABBA MAIBURODI" },
  { code: "21/11/09/013", lgaId: "21/11", wardId: "21/11/09", name: "SABON GARI, GARKAR S/KABI" },
  { code: "21/11/09/014", lgaId: "21/11", wardId: "21/11/09", name: "NIZAIMYYA PRIMARY SCHOOL 'A' / 'B'" },
  { code: "21/11/09/015", lgaId: "21/11", wardId: "21/11/09", name: "ABUBAKAR SADIQ INSTUTUTE" },
  { code: "21/11/09/016", lgaId: "21/11", wardId: "21/11/09", name: "KOFAR ALEIRO" },
  { code: "21/11/09/017", lgaId: "21/11", wardId: "21/11/09", name: "ABE MAI GORO" },
  { code: "21/11/09/018", lgaId: "21/11", wardId: "21/11/09", name: "BOREHOLE ALHAJI BARAYA" },
  { code: "21/11/09/019", lgaId: "21/11", wardId: "21/11/09", name: "BABBAN GIDA" },
  { code: "21/11/09/020", lgaId: "21/11", wardId: "21/11/09", name: "ASIBITI BIRNIN YARI" },
  { code: "21/11/09/021", lgaId: "21/11", wardId: "21/11/09", name: "ASIBITI KOFAR LAKA" },
  { code: "21/11/09/022", lgaId: "21/11", wardId: "21/11/09", name: "YAN TELOLI" },
  { code: "21/11/09/023", lgaId: "21/11", wardId: "21/11/09", name: "DAN TSOHO" },
  { code: "21/11/09/024", lgaId: "21/11", wardId: "21/11/09", name: "KAURA MALAN HALI" },
  { code: "21/11/09/025", lgaId: "21/11", wardId: "21/11/09", name: "BOREHOLE KAURA MAI DAJI" },
  { code: "21/11/09/026", lgaId: "21/11", wardId: "21/11/09", name: "MAKERAR BURKA" },
  { code: "21/11/09/027", lgaId: "21/11", wardId: "21/11/09", name: "BOREHOLE SALIHU MAI TURARE" },
  { code: "21/11/09/028", lgaId: "21/11", wardId: "21/11/09", name: "YAR YARIYA ADUWAR YAR MAYALO" },
  { code: "21/11/09/029", lgaId: "21/11", wardId: "21/11/09", name: "KASUWAR MANI" },
  { code: "21/11/09/030", lgaId: "21/11", wardId: "21/11/09", name: "MAI KABI TABUDA" },
  { code: "21/11/09/031", lgaId: "21/11", wardId: "21/11/09", name: "JIKANI SABON GARI" },
  { code: "21/11/09/032", lgaId: "21/11", wardId: "21/11/09", name: "UNGUWA ZAKIRAI" },
  { code: "21/11/09/033", lgaId: "21/11", wardId: "21/11/09", name: "KABIRU ALAILU SABON GARI" },
  { code: "21/11/09/034", lgaId: "21/11", wardId: "21/11/09", name: "DAN FODIYO ISLMAIC CENTER" },
  { code: "21/11/09/035", lgaId: "21/11", wardId: "21/11/09", name: "GATE NIZAMIYYA" },
  { code: "21/11/10/001", lgaId: "21/11", wardId: "21/11/10", name: "KATANGA AKALAWA, DAN FILI" },
  { code: "21/11/10/002", lgaId: "21/11", wardId: "21/11/10", name: "KATANGA KAURA, MAKARANTA" },
  { code: "21/11/10/003", lgaId: "21/11", wardId: "21/11/10", name: "KATANGA GUMBIN-DARI, DAN FILI" },
  { code: "21/11/10/004", lgaId: "21/11", wardId: "21/11/10", name: "KATANGA KANBARAWA 'A' / 'B', FAGADA KARAMA" },
  { code: "21/11/10/005", lgaId: "21/11", wardId: "21/11/10", name: "FAGADA UBANDAWAKI S/HALI" },
  { code: "21/11/10/006", lgaId: "21/11", wardId: "21/11/10", name: "FAGADA UBANDAWAKI SHIYAR KAURA" },
  { code: "21/11/10/007", lgaId: "21/11", wardId: "21/11/10", name: "KATANGA KAURA DAN FILI" },
  { code: "21/11/10/008", lgaId: "21/11", wardId: "21/11/10", name: "MAKARANTA MALAM ALI" },
  { code: "21/11/10/009", lgaId: "21/11", wardId: "21/11/10", name: "KANBARAWA MARINA" },
  { code: "21/11/11/001", lgaId: "21/11", wardId: "21/11/11", name: "AKALAWA, KIMBA MAKARANTA" },
  { code: "21/11/11/002", lgaId: "21/11", wardId: "21/11/11", name: "KIMBA FADA, GARKA MUZA" },
  { code: "21/11/11/003", lgaId: "21/11", wardId: "21/11/11", name: "KIMBA FAKKU, FAKKU DANKO D/FILI" },
  { code: "21/11/11/004", lgaId: "21/11", wardId: "21/11/11", name: "KIMBA GEZA, GEZA MAKARANTA" },
  { code: "21/11/11/005", lgaId: "21/11", wardId: "21/11/11", name: "KANKARAWAI A/B, GARKAR MAIGARI" },
  { code: "21/11/11/006", lgaId: "21/11", wardId: "21/11/11", name: "KAURA A / B, KIMBA GARKAR M. YAHYA" },
  { code: "21/11/11/007", lgaId: "21/11", wardId: "21/11/11", name: "KUITANE, MAKARANTA" },
  { code: "21/11/11/008", lgaId: "21/11", wardId: "21/11/11", name: "KUITANE, KASUWA" },
  { code: "21/11/11/009", lgaId: "21/11", wardId: "21/11/11", name: "SANAGI, DAN FILI" },
  { code: "21/11/11/010", lgaId: "21/11", wardId: "21/11/11", name: "TULLAYE, DAN FILI" },
  { code: "21/11/11/011", lgaId: "21/11", wardId: "21/11/11", name: "KIMBA AKALAWA COURT" },
  { code: "21/11/11/012", lgaId: "21/11", wardId: "21/11/11", name: "GEZA ASIBITI" },
  { code: "21/11/11/013", lgaId: "21/11", wardId: "21/11/11", name: "AREA DEVELOPMENT" },
  { code: "21/11/11/014", lgaId: "21/11", wardId: "21/11/11", name: "KWAITANI ASIBITI" },
  { code: "21/11/11/015", lgaId: "21/11", wardId: "21/11/11", name: "KWAITANI MURNA" },
  { code: "21/12/01/001", lgaId: "21/12", wardId: "21/12/01", name: "BADARIYA GARI" },
  { code: "21/12/01/002", lgaId: "21/12", wardId: "21/12/01", name: "BIRI GARI" },
  { code: "21/12/01/003", lgaId: "21/12", wardId: "21/12/01", name: "HIRISHI GARI" },
  { code: "21/12/01/004", lgaId: "21/12", wardId: "21/12/01", name: "MAGARE/UNG. TUDU" },
  { code: "21/12/01/005", lgaId: "21/12", wardId: "21/12/01", name: "MAGARZA SHIYAR GABAS" },
  { code: "21/12/01/006", lgaId: "21/12", wardId: "21/12/01", name: "MAGARZA SHIYAR YAMMA" },
  { code: "21/12/01/007", lgaId: "21/12", wardId: "21/12/01", name: "SHIYAR FAMFO" },
  { code: "21/12/02/001", lgaId: "21/12", wardId: "21/12/02", name: "ASARARA GARI" },
  { code: "21/12/02/002", lgaId: "21/12", wardId: "21/12/02", name: "BAKOSHI GARI" },
  { code: "21/12/02/003", lgaId: "21/12", wardId: "21/12/02", name: "DANGOMA SHIYAR LIMAN" },
  { code: "21/12/02/004", lgaId: "21/12", wardId: "21/12/02", name: "DANGOMA SHIYAR KUDU" },
  { code: "21/12/02/005", lgaId: "21/12", wardId: "21/12/02", name: "GAYISHIYAR RUNJI ASIBITI (GAYI SHIYAR RUNJI)" },
  { code: "21/12/02/006", lgaId: "21/12", wardId: "21/12/02", name: "GAYI SHIYAR HAKIMI" },
  { code: "21/12/02/007", lgaId: "21/12", wardId: "21/12/02", name: "TUNGAR NOMA GARI" },
  { code: "21/12/02/008", lgaId: "21/12", wardId: "21/12/02", name: "YANGA HAUSA/FULANI" },
  { code: "21/12/02/009", lgaId: "21/12", wardId: "21/12/02", name: "TSOLA GARI" },
  { code: "21/12/02/010", lgaId: "21/12", wardId: "21/12/02", name: "SHIYAR HAKIMI ASIBITI" },
  { code: "21/12/02/011", lgaId: "21/12", wardId: "21/12/02", name: "SHIYAR RUNJI GARAGE" },
  { code: "21/12/02/012", lgaId: "21/12", wardId: "21/12/02", name: "DANGOMA SHIYAR ASIBITI" },
  { code: "21/12/03/001", lgaId: "21/12", wardId: "21/12/03", name: "SIDIKU MARAFA PRI.SCH(DIGGI SHIYAR BOKKIRE)" },
  { code: "21/12/03/002", lgaId: "21/12", wardId: "21/12/03", name: "DIGGI SHIYAI ILLELA 'A'" },
  { code: "21/12/03/003", lgaId: "21/12", wardId: "21/12/03", name: "DIGGI SEC.SCH. DIGGI III (DIGGI KOFAR YAMMA)" },
  { code: "21/12/03/004", lgaId: "21/12", wardId: "21/12/03", name: "DIGGI SHIYAR DANGALADIMA" },
  { code: "21/12/03/005", lgaId: "21/12", wardId: "21/12/03", name: "DIGGI SHIYAR TURMAWA" },
  { code: "21/12/03/006", lgaId: "21/12", wardId: "21/12/03", name: "UNG. ARAWA" },
  { code: "21/12/03/007", lgaId: "21/12", wardId: "21/12/03", name: "DIGGI SHIYAR YALLABE" },
  { code: "21/12/03/008", lgaId: "21/12", wardId: "21/12/03", name: "SABON GARIN DIGGI OPEN SPACE" },
  { code: "21/12/03/009", lgaId: "21/12", wardId: "21/12/03", name: "SHARIA COURT AREA" },
  { code: "21/12/03/010", lgaId: "21/12", wardId: "21/12/03", name: "RAMEN KOFAR YAMMA YAMMA" },
  { code: "21/12/03/011", lgaId: "21/12", wardId: "21/12/03", name: "USMAN MAGAWATA NIZZAMIYA" },
  { code: "21/12/03/012", lgaId: "21/12", wardId: "21/12/03", name: "SABUWAR RAYUWA AREA" },
  { code: "21/12/04/001", lgaId: "21/12", wardId: "21/12/04", name: "GANGARE GARI" },
  { code: "21/12/04/002", lgaId: "21/12", wardId: "21/12/04", name: "KETA HAUSAWA" },
  { code: "21/12/04/003", lgaId: "21/12", wardId: "21/12/04", name: "KETA FULANI ASIBITI (KETA FULANI I)" },
  { code: "21/12/04/004", lgaId: "21/12", wardId: "21/12/04", name: "KETA FILANI II PRIMARY SCHOOL (KETA FULANI II)" },
  { code: "21/12/04/005", lgaId: "21/12", wardId: "21/12/04", name: "ETENE SHIYAR AREWA" },
  { code: "21/12/04/006", lgaId: "21/12", wardId: "21/12/04", name: "ETENE SHIYAR KUDU" },
  { code: "21/12/04/007", lgaId: "21/12", wardId: "21/12/04", name: "DANFILI KASUWA KETA HAUSAWA" },
  { code: "21/12/04/008", lgaId: "21/12", wardId: "21/12/04", name: "SHIYAR FADA KASUWA" },
  { code: "21/12/05/001", lgaId: "21/12", wardId: "21/12/05", name: "AMANAWA GARI ASIBITI (AMANAWA GARI )" },
  { code: "21/12/05/002", lgaId: "21/12", wardId: "21/12/05", name: "KALGO SHIYAR AREWA I" },
  { code: "21/12/05/003", lgaId: "21/12", wardId: "21/12/05", name: "KALGO SHIYAR AREWA II" },
  { code: "21/12/05/004", lgaId: "21/12", wardId: "21/12/05", name: "KALGO TSAKIYA I" },
  { code: "21/12/05/005", lgaId: "21/12", wardId: "21/12/05", name: "KALGO TSAKIYA II" },
  { code: "21/12/05/006", lgaId: "21/12", wardId: "21/12/05", name: "KALGO SHIYAR KUDU I" },
  { code: "21/12/05/007", lgaId: "21/12", wardId: "21/12/05", name: "KALGO SHIYAR KUDU II" },
  { code: "21/12/05/008", lgaId: "21/12", wardId: "21/12/05", name: "UNG. DIKKO" },
  { code: "21/12/05/009", lgaId: "21/12", wardId: "21/12/05", name: "UNG. JEJI" },
  { code: "21/12/05/010", lgaId: "21/12", wardId: "21/12/05", name: "UNG. SALE" },
  { code: "21/12/05/011", lgaId: "21/12", wardId: "21/12/05", name: "AREWA 1 B" },
  { code: "21/12/05/012", lgaId: "21/12", wardId: "21/12/05", name: "MODEL PRIMARY SCHOOL AREWA 2" },
  { code: "21/12/05/013", lgaId: "21/12", wardId: "21/12/05", name: "NEW MARKET OPEN SPACE" },
  { code: "21/12/05/014", lgaId: "21/12", wardId: "21/12/05", name: "LGA QUARTERS MARAFAKKA" },
  { code: "21/12/05/015", lgaId: "21/12", wardId: "21/12/05", name: "SHIYAR MARAFA MAGISTRATE COURT" },
  { code: "21/12/05/016", lgaId: "21/12", wardId: "21/12/05", name: "CIVIL DEFENSE OPEN SPACE" },
  { code: "21/12/05/017", lgaId: "21/12", wardId: "21/12/05", name: "DANFILI AREA OPEN SPACE" },
  { code: "21/12/05/018", lgaId: "21/12", wardId: "21/12/05", name: "TSOHON MASALLACIN IDI AREA OPEN SPACE" },
  { code: "21/12/05/019", lgaId: "21/12", wardId: "21/12/05", name: "SHIYAR KUDU 2 OLD DISPENSERY" },
  { code: "21/12/05/020", lgaId: "21/12", wardId: "21/12/05", name: "UNGUWAR ADUWA PRIMARY SCHOOL" },
  { code: "21/12/06/001", lgaId: "21/12", wardId: "21/12/06", name: "BODARON GOGE GARI" },
  { code: "21/12/06/002", lgaId: "21/12", wardId: "21/12/06", name: "GALARUN SANI GARI IA" },
  { code: "21/12/06/003", lgaId: "21/12", wardId: "21/12/06", name: "GALARU KONGORO PRI. SCH GARI / B PRI.SCH (KONGORO PRI.SCH (GALARU SANI GARI IB ))" },
  { code: "21/12/06/004", lgaId: "21/12", wardId: "21/12/06", name: "KUKA SHIYAR FADA" },
  { code: "21/12/06/005", lgaId: "21/12", wardId: "21/12/06", name: "KUKA SHIYAR KASUWA" },
  { code: "21/12/06/006", lgaId: "21/12", wardId: "21/12/06", name: "KUKA SHIYAR LIMANU" },
  { code: "21/12/06/007", lgaId: "21/12", wardId: "21/12/06", name: "KOKANI GARI" },
  { code: "21/12/06/008", lgaId: "21/12", wardId: "21/12/06", name: "SABANA GARI IA" },
  { code: "21/12/06/009", lgaId: "21/12", wardId: "21/12/06", name: "SABANA GARI IB" },
  { code: "21/12/06/010", lgaId: "21/12", wardId: "21/12/06", name: "UNG.KWALLE" },
  { code: "21/12/06/011", lgaId: "21/12", wardId: "21/12/06", name: "KUSA GA MASALLACI OPEN SPACE (UNGWA BAWACE)" },
  { code: "21/12/06/012", lgaId: "21/12", wardId: "21/12/06", name: "UNG. TUJI" },
  { code: "21/12/06/013", lgaId: "21/12", wardId: "21/12/06", name: "KUKANI KALLAI ASIBITI (013)" },
  { code: "21/12/07/001", lgaId: "21/12", wardId: "21/12/07", name: "BANGANNA GARI IA" },
  { code: "21/12/07/002", lgaId: "21/12", wardId: "21/12/07", name: "BANGANNA GARI 1B DISPENSARY (BANGANNA GARI 1B)" },
  { code: "21/12/07/003", lgaId: "21/12", wardId: "21/12/07", name: "MUTUBARI SHIYAR GABAS" },
  { code: "21/12/07/004", lgaId: "21/12", wardId: "21/12/07", name: "MUTUBARI SHIYAR YAMMA" },
  { code: "21/12/07/005", lgaId: "21/12", wardId: "21/12/07", name: "KUSA GA MASALLACI OPEN SPACE (HEREBE KWAIDOWO)" },
  { code: "21/12/07/006", lgaId: "21/12", wardId: "21/12/07", name: "KUSA GA MASALLACI OPEN SPACE (TUNGA SABO GARI)" },
  { code: "21/12/07/007", lgaId: "21/12", wardId: "21/12/07", name: "MUTUBARI DISPENSERY" },
  { code: "21/12/08/001", lgaId: "21/12", wardId: "21/12/08", name: "KUTUKULLU GARI" },
  { code: "21/12/08/002", lgaId: "21/12", wardId: "21/12/08", name: "MANDINKA GARI" },
  { code: "21/12/08/003", lgaId: "21/12", wardId: "21/12/08", name: "NAYILWA PRI.SCHOOL (NAYILWA GARI)" },
  { code: "21/12/08/004", lgaId: "21/12", wardId: "21/12/08", name: "SANDARE GARI" },
  { code: "21/12/08/005", lgaId: "21/12", wardId: "21/12/08", name: "UNG. DODO" },
  { code: "21/12/08/006", lgaId: "21/12", wardId: "21/12/08", name: "UNG. YALLI" },
  { code: "21/12/08/007", lgaId: "21/12", wardId: "21/12/08", name: "UNG. RAFI I" },
  { code: "21/12/08/008", lgaId: "21/12", wardId: "21/12/08", name: "UNG. RAFI II" },
  { code: "21/12/08/009", lgaId: "21/12", wardId: "21/12/08", name: "UNG. MAIYAKI I" },
  { code: "21/12/08/010", lgaId: "21/12", wardId: "21/12/08", name: "UNG. MAIYAKI II" },
  { code: "21/12/08/011", lgaId: "21/12", wardId: "21/12/08", name: "KWAKWARE DISPENSARY" },
  { code: "21/12/08/012", lgaId: "21/12", wardId: "21/12/08", name: "UNGUWAR WOWO PRIMARY SCHOOL" },
  { code: "21/12/08/013", lgaId: "21/12", wardId: "21/12/08", name: "SHIYAR ASIBITI NAYILWA" },
  { code: "21/12/08/014", lgaId: "21/12", wardId: "21/12/08", name: "WADATA OPEN SPACE" },
  { code: "21/12/09/001", lgaId: "21/12", wardId: "21/12/09", name: "WUROGAURI SHIYAR KOKANI" },
  { code: "21/12/09/002", lgaId: "21/12", wardId: "21/12/09", name: "WUROGAURI SHIYAR MAGAJI" },
  { code: "21/12/09/003", lgaId: "21/12", wardId: "21/12/09", name: "WUROGAURI SHIYAR GAREJI" },
  { code: "21/12/09/004", lgaId: "21/12", wardId: "21/12/09", name: "TUDUWO/SHADADI 'I'" },
  { code: "21/12/09/005", lgaId: "21/12", wardId: "21/12/09", name: "TUDUWO SHADADI 'II'" },
  { code: "21/12/10/001", lgaId: "21/12", wardId: "21/12/10", name: "ZUGURU SHIYAR KOGORE" },
  { code: "21/12/10/002", lgaId: "21/12", wardId: "21/12/10", name: "KWUIMI GARI" },
  { code: "21/12/10/003", lgaId: "21/12", wardId: "21/12/10", name: "ZUGURU SHIYAR LUNKE" },
  { code: "21/12/10/004", lgaId: "21/12", wardId: "21/12/10", name: "ZUIGURU SHIYAR KASUWA" },
  { code: "21/12/10/005", lgaId: "21/12", wardId: "21/12/10", name: "RIJIYAR KOGORE" },
  { code: "21/12/10/006", lgaId: "21/12", wardId: "21/12/10", name: "BAKIN KASUWA OPEN SPACE" },
  { code: "21/13/01/001", lgaId: "21/13", wardId: "21/13/01", name: "GARKAR SARKI" },
  { code: "21/13/01/002", lgaId: "21/13", wardId: "21/13/01", name: "BUMAWA" },
  { code: "21/13/01/003", lgaId: "21/13", wardId: "21/13/01", name: "BADARAWA" },
  { code: "21/13/01/004", lgaId: "21/13", wardId: "21/13/01", name: "DANDABI" },
  { code: "21/13/01/005", lgaId: "21/13", wardId: "21/13/01", name: "DANKADE" },
  { code: "21/13/01/006", lgaId: "21/13", wardId: "21/13/01", name: "GARKAR MAGAJI I" },
  { code: "21/13/01/007", lgaId: "21/13", wardId: "21/13/01", name: "GARKAR MAGAJI / YAKI DA JAHILCI" },
  { code: "21/13/01/008", lgaId: "21/13", wardId: "21/13/01", name: "GARKAR IDRIS KOKO" },
  { code: "21/13/01/009", lgaId: "21/13", wardId: "21/13/01", name: "GARKAR WAKILI" },
  { code: "21/13/01/010", lgaId: "21/13", wardId: "21/13/01", name: "GARKAR ISA NAGWARONYO" },
  { code: "21/13/01/011", lgaId: "21/13", wardId: "21/13/01", name: "ASIBITI (DISPENSARY)" },
  { code: "21/13/01/012", lgaId: "21/13", wardId: "21/13/01", name: "SHIYAR KASUWAR GARI KOKO" },
  { code: "21/13/01/013", lgaId: "21/13", wardId: "21/13/01", name: "WURYA MODEL PRIMARY SCHOOL" },
  { code: "21/13/01/014", lgaId: "21/13", wardId: "21/13/01", name: "GENERAL HOSPITAL KOKO" },
  { code: "21/13/01/015", lgaId: "21/13", wardId: "21/13/01", name: "SHIYAR GIDAN WAYA KOKO" },
  { code: "21/13/01/016", lgaId: "21/13", wardId: "21/13/01", name: "DAN-KADE B" },
  { code: "21/13/01/017", lgaId: "21/13", wardId: "21/13/01", name: "RIJIYAR KWAKWARA KOKO" },
  { code: "21/13/01/018", lgaId: "21/13", wardId: "21/13/01", name: "GOVERNMENT SCIENCE COLLEGE KOKO" },
  { code: "21/13/01/019", lgaId: "21/13", wardId: "21/13/01", name: "SHIYAR GWARNO" },
  { code: "21/13/01/020", lgaId: "21/13", wardId: "21/13/01", name: "TASHAR BOKA" },
  { code: "21/13/01/021", lgaId: "21/13", wardId: "21/13/01", name: "YAR CEDIYA" },
  { code: "21/13/01/022", lgaId: "21/13", wardId: "21/13/01", name: "TASHAR BOKO B" },
  { code: "21/13/01/023", lgaId: "21/13", wardId: "21/13/01", name: "SHIYAR MUSA TIMERI KOKO" },
  { code: "21/13/01/024", lgaId: "21/13", wardId: "21/13/01", name: "GIDAN GONA RIMA" },
  { code: "21/13/01/025", lgaId: "21/13", wardId: "21/13/01", name: "ROUNDABOUT KASUWA KOKO" },
  { code: "21/13/02/001", lgaId: "21/13", wardId: "21/13/02", name: "KOKO MAGAJI PRIMARY SCHOOL" },
  { code: "21/13/02/002", lgaId: "21/13", wardId: "21/13/02", name: "KAWON IDI TSOHO" },
  { code: "21/13/02/003", lgaId: "21/13", wardId: "21/13/02", name: "DAN DASHE" },
  { code: "21/13/02/004", lgaId: "21/13", wardId: "21/13/02", name: "GARKAR UMARU BA'ARE I" },
  { code: "21/13/02/005", lgaId: "21/13", wardId: "21/13/02", name: "GARKAR UMARU BA'ARE II" },
  { code: "21/13/02/006", lgaId: "21/13", wardId: "21/13/02", name: "GWADABAWA" },
  { code: "21/13/02/007", lgaId: "21/13", wardId: "21/13/02", name: "ILLELA GABAS" },
  { code: "21/13/02/008", lgaId: "21/13", wardId: "21/13/02", name: "ILLELA YAMMA" },
  { code: "21/13/02/009", lgaId: "21/13", wardId: "21/13/02", name: "TUNGAR M. BAKO" },
  { code: "21/13/02/010", lgaId: "21/13", wardId: "21/13/02", name: "TUNGAR ATTO" },
  { code: "21/13/02/011", lgaId: "21/13", wardId: "21/13/02", name: "NASSARAWA" },
  { code: "21/13/02/012", lgaId: "21/13", wardId: "21/13/02", name: "SABON GARI MURTSATSE" },
  { code: "21/13/02/013", lgaId: "21/13", wardId: "21/13/02", name: "GOVERNMENT ALMAJIRI SCHOOL KOKO" },
  { code: "21/13/02/014", lgaId: "21/13", wardId: "21/13/02", name: "SABON GARI OVERHEAD TANK" },
  { code: "21/13/02/015", lgaId: "21/13", wardId: "21/13/02", name: "SHIYAR MAKABARTA KOKO" },
  { code: "21/13/02/016", lgaId: "21/13", wardId: "21/13/02", name: "GIDAN WUTA R.E.B" },
  { code: "21/13/02/017", lgaId: "21/13", wardId: "21/13/02", name: "SABON GARI" },
  { code: "21/13/02/018", lgaId: "21/13", wardId: "21/13/02", name: "SABON GARI GIDAN RUWA" },
  { code: "21/13/02/019", lgaId: "21/13", wardId: "21/13/02", name: "NANA AISHA MEMORIAL CLINIC KOKO" },
  { code: "21/13/02/020", lgaId: "21/13", wardId: "21/13/02", name: "KOKO GOVERNMENT LODGE" },
  { code: "21/13/03/001", lgaId: "21/13", wardId: "21/13/03", name: "MAKARANTA / SALIHU M. P. S." },
  { code: "21/13/03/002", lgaId: "21/13", wardId: "21/13/03", name: "G. R. A. , KWANA" },
  { code: "21/13/03/003", lgaId: "21/13", wardId: "21/13/03", name: "GARKAR LIMAN" },
  { code: "21/13/03/004", lgaId: "21/13", wardId: "21/13/03", name: "GARKAR NOMA BAKI I" },
  { code: "21/13/03/005", lgaId: "21/13", wardId: "21/13/03", name: "GARKAR NOMA BAKI II" },
  { code: "21/13/03/006", lgaId: "21/13", wardId: "21/13/03", name: "AKASA KOKO" },
  { code: "21/13/03/007", lgaId: "21/13", wardId: "21/13/03", name: "GARKAR BAGIRE" },
  { code: "21/13/03/008", lgaId: "21/13", wardId: "21/13/03", name: "KOKO KAWO" },
  { code: "21/13/03/009", lgaId: "21/13", wardId: "21/13/03", name: "YAKI DA JAHILCI" },
  { code: "21/13/03/010", lgaId: "21/13", wardId: "21/13/03", name: "MAKARANTA NIZZAMIYYA" },
  { code: "21/13/03/011", lgaId: "21/13", wardId: "21/13/03", name: "GARKAR WAKILI" },
  { code: "21/13/03/012", lgaId: "21/13", wardId: "21/13/03", name: "MARINA BABBA" },
  { code: "21/13/03/013", lgaId: "21/13", wardId: "21/13/03", name: "MAKARANTA/SALIHU MPS B" },
  { code: "21/13/03/014", lgaId: "21/13", wardId: "21/13/03", name: "TURAKU TSOHUWAR KASUWA" },
  { code: "21/13/03/015", lgaId: "21/13", wardId: "21/13/03", name: "ASIBITIN JARIRAI MCH KOKO" },
  { code: "21/13/03/016", lgaId: "21/13", wardId: "21/13/03", name: "NUHU KOKO PRIMARY SCHOOL" },
  { code: "21/13/03/017", lgaId: "21/13", wardId: "21/13/03", name: "MALLAMAWA KOKO" },
  { code: "21/13/03/018", lgaId: "21/13", wardId: "21/13/03", name: "MAGISTRATE COURT KOKO" },
  { code: "21/13/03/019", lgaId: "21/13", wardId: "21/13/03", name: "GIGINYA PRIMARY SCHOOL KOKO" },
  { code: "21/13/03/020", lgaId: "21/13", wardId: "21/13/03", name: "TUDUN WADA TRANSFORMER" },
  { code: "21/13/03/021", lgaId: "21/13", wardId: "21/13/03", name: "MAHAUTA TSOHUWAR KASUWA KOKO" },
  { code: "21/13/03/022", lgaId: "21/13", wardId: "21/13/03", name: "MAYANKA KOKO" },
  { code: "21/13/03/023", lgaId: "21/13", wardId: "21/13/03", name: "KAURA MODEL PRIMARY SCHOOL" },
  { code: "21/13/03/024", lgaId: "21/13", wardId: "21/13/03", name: "RIJIYAR YONGU TEGA" },
  { code: "21/13/03/025", lgaId: "21/13", wardId: "21/13/03", name: "DAGWALAN KALIN ABU GARDI" },
  { code: "21/13/03/026", lgaId: "21/13", wardId: "21/13/03", name: "RIJIYAR GANGAREN DAGWALLA KOKO" },
  { code: "21/13/03/027", lgaId: "21/13", wardId: "21/13/03", name: "MAKARANTA NIZAMIYYA B" },
  { code: "21/13/04/001", lgaId: "21/13", wardId: "21/13/04", name: "MAKARANTA DADA" },
  { code: "21/13/04/002", lgaId: "21/13", wardId: "21/13/04", name: "YAMMA DADA" },
  { code: "21/13/04/003", lgaId: "21/13", wardId: "21/13/04", name: "GUSAU /T.LALLE" },
  { code: "21/13/04/004", lgaId: "21/13", wardId: "21/13/04", name: "JADADIN DADA" },
  { code: "21/13/04/005", lgaId: "21/13", wardId: "21/13/04", name: "ALELU" },
  { code: "21/13/04/006", lgaId: "21/13", wardId: "21/13/04", name: "DADA DISPENSARY" },
  { code: "21/13/05/001", lgaId: "21/13", wardId: "21/13/05", name: "JADADI YAMMA" },
  { code: "21/13/05/002", lgaId: "21/13", wardId: "21/13/05", name: "JADADI GABAS" },
  { code: "21/13/05/003", lgaId: "21/13", wardId: "21/13/05", name: "JADADI KUDU" },
  { code: "21/13/05/004", lgaId: "21/13", wardId: "21/13/05", name: "DANNIKI/T.ILLO/T.M. HANTSI" },
  { code: "21/13/05/005", lgaId: "21/13", wardId: "21/13/05", name: "JADADI YAMMA 'B'" },
  { code: "21/13/06/001", lgaId: "21/13", wardId: "21/13/06", name: "LANI GARKAR SARKI" },
  { code: "21/13/06/002", lgaId: "21/13", wardId: "21/13/06", name: "LANI KASUWA" },
  { code: "21/13/06/003", lgaId: "21/13", wardId: "21/13/06", name: "LANI S/GARI" },
  { code: "21/13/06/004", lgaId: "21/13", wardId: "21/13/06", name: "LANI MARGA YAWA" },
  { code: "21/13/06/005", lgaId: "21/13", wardId: "21/13/06", name: "MANYAN TAFUKKA YAMMA" },
  { code: "21/13/06/006", lgaId: "21/13", wardId: "21/13/06", name: "MANYAN TAFUKKA GABAS" },
  { code: "21/13/06/007", lgaId: "21/13", wardId: "21/13/06", name: "SHIBA/KAMFA" },
  { code: "21/13/06/008", lgaId: "21/13", wardId: "21/13/06", name: "LANI RIJIYAR FARENSI" },
  { code: "21/13/06/009", lgaId: "21/13", wardId: "21/13/06", name: "LANI KASUWA B" },
  { code: "21/13/06/010", lgaId: "21/13", wardId: "21/13/06", name: "KAMFA" },
  { code: "21/13/07/001", lgaId: "21/13", wardId: "21/13/07", name: "RANGO, GIDAN BAKI" },
  { code: "21/13/07/002", lgaId: "21/13", wardId: "21/13/07", name: "RANGO AGADI" },
  { code: "21/13/07/003", lgaId: "21/13", wardId: "21/13/07", name: "KURBA" },
  { code: "21/13/07/004", lgaId: "21/13", wardId: "21/13/07", name: "SIFAWA" },
  { code: "21/13/07/005", lgaId: "21/13", wardId: "21/13/07", name: "R. DIKKO ALIYA" },
  { code: "21/13/07/006", lgaId: "21/13", wardId: "21/13/07", name: "UNGUWAR MAGAJI" },
  { code: "21/13/07/007", lgaId: "21/13", wardId: "21/13/07", name: "UNGUWAR SAUNA" },
  { code: "21/13/07/008", lgaId: "21/13", wardId: "21/13/07", name: "UNG. HAUSAWA / MAKARANTA" },
  { code: "21/13/07/009", lgaId: "21/13", wardId: "21/13/07", name: "TUNGAR SAINI" },
  { code: "21/13/07/010", lgaId: "21/13", wardId: "21/13/07", name: "GWARAFA" },
  { code: "21/13/07/011", lgaId: "21/13", wardId: "21/13/07", name: "T/GAYYA" },
  { code: "21/13/07/012", lgaId: "21/13", wardId: "21/13/07", name: "TUDUN BUDE" },
  { code: "21/13/07/013", lgaId: "21/13", wardId: "21/13/07", name: "R/DIKKO MACCA" },
  { code: "21/13/07/014", lgaId: "21/13", wardId: "21/13/07", name: "PHC BESSE" },
  { code: "21/13/07/015", lgaId: "21/13", wardId: "21/13/07", name: "BESSE GIDAN RUWA" },
  { code: "21/13/07/016", lgaId: "21/13", wardId: "21/13/07", name: "SABON GARI NURSERY SCHOOL BESSE" },
  { code: "21/13/07/017", lgaId: "21/13", wardId: "21/13/07", name: "SIFAWA B" },
  { code: "21/13/07/018", lgaId: "21/13", wardId: "21/13/07", name: "UNGUWAR MAGAJI B" },
  { code: "21/13/07/019", lgaId: "21/13", wardId: "21/13/07", name: "UNGUWAR HAUSAWA MAKARANTA B" },
  { code: "21/13/08/001", lgaId: "21/13", wardId: "21/13/08", name: "RAFIN ALHAJI" },
  { code: "21/13/08/002", lgaId: "21/13", wardId: "21/13/08", name: "TUNGAR MAGAJI" },
  { code: "21/13/08/003", lgaId: "21/13", wardId: "21/13/08", name: "TUNGAR DIKKO" },
  { code: "21/13/08/004", lgaId: "21/13", wardId: "21/13/08", name: "TAKWARE" },
  { code: "21/13/08/005", lgaId: "21/13", wardId: "21/13/08", name: "TUNGAR TANKARI" },
  { code: "21/13/08/006", lgaId: "21/13", wardId: "21/13/08", name: "TUNGAR AMADU" },
  { code: "21/13/08/007", lgaId: "21/13", wardId: "21/13/08", name: "TSOHON ASIBITI TUNGAR MAGAJI" },
  { code: "21/13/09/001", lgaId: "21/13", wardId: "21/13/09", name: "DUTSIN MARI GABAS" },
  { code: "21/13/09/002", lgaId: "21/13", wardId: "21/13/09", name: "DUTSIN MARI YAMMA" },
  { code: "21/13/09/003", lgaId: "21/13", wardId: "21/13/09", name: "SAMANAJI" },
  { code: "21/13/09/004", lgaId: "21/13", wardId: "21/13/09", name: "BUMA" },
  { code: "21/13/09/005", lgaId: "21/13", wardId: "21/13/09", name: "NASSARAWA" },
  { code: "21/13/09/006", lgaId: "21/13", wardId: "21/13/09", name: "KARWA" },
  { code: "21/13/09/007", lgaId: "21/13", wardId: "21/13/09", name: "R.BUDA MUYALA I" },
  { code: "21/13/09/008", lgaId: "21/13", wardId: "21/13/09", name: "KALBADE" },
  { code: "21/13/09/009", lgaId: "21/13", wardId: "21/13/09", name: "TUNGAR SAKKE" },
  { code: "21/13/09/010", lgaId: "21/13", wardId: "21/13/09", name: "GWARGWABE" },
  { code: "21/13/09/011", lgaId: "21/13", wardId: "21/13/09", name: "DULMERU" },
  { code: "21/13/09/012", lgaId: "21/13", wardId: "21/13/09", name: "BUNGA" },
  { code: "21/13/09/013", lgaId: "21/13", wardId: "21/13/09", name: "KENDAWA" },
  { code: "21/13/09/014", lgaId: "21/13", wardId: "21/13/09", name: "TAHO" },
  { code: "21/13/09/015", lgaId: "21/13", wardId: "21/13/09", name: "DUNJERE" },
  { code: "21/13/09/016", lgaId: "21/13", wardId: "21/13/09", name: "TUNGA MUSA" },
  { code: "21/13/09/017", lgaId: "21/13", wardId: "21/13/09", name: "MAZOJI" },
  { code: "21/13/09/018", lgaId: "21/13", wardId: "21/13/09", name: "DUTSINMARI KASUWA" },
  { code: "21/13/09/019", lgaId: "21/13", wardId: "21/13/09", name: "KARWA ZABARMAWA" },
  { code: "21/13/09/020", lgaId: "21/13", wardId: "21/13/09", name: "MADALLA KASUWA" },
  { code: "21/13/09/021", lgaId: "21/13", wardId: "21/13/09", name: "SAMANAJI KASUWA" },
  { code: "21/13/09/022", lgaId: "21/13", wardId: "21/13/09", name: "BUMA B" },
  { code: "21/13/09/023", lgaId: "21/13", wardId: "21/13/09", name: "GWARGWABEN BUDA MUYALA" },
  { code: "21/13/09/024", lgaId: "21/13", wardId: "21/13/09", name: "TUNGAR RAIRAI" },
  { code: "21/13/10/001", lgaId: "21/13", wardId: "21/13/10", name: "BESSAWA I" },
  { code: "21/13/10/002", lgaId: "21/13", wardId: "21/13/10", name: "BESSAWA II" },
  { code: "21/13/10/003", lgaId: "21/13", wardId: "21/13/10", name: "ZAGGAWA I" },
  { code: "21/13/10/004", lgaId: "21/13", wardId: "21/13/10", name: "ZAGGAWA II" },
  { code: "21/13/10/005", lgaId: "21/13", wardId: "21/13/10", name: "KALA-KALA I" },
  { code: "21/13/10/006", lgaId: "21/13", wardId: "21/13/10", name: "KALA-KALA II" },
  { code: "21/13/10/007", lgaId: "21/13", wardId: "21/13/10", name: "TUNGAR TUWO" },
  { code: "21/13/10/008", lgaId: "21/13", wardId: "21/13/10", name: "TUNGAR JINGO" },
  { code: "21/13/10/009", lgaId: "21/13", wardId: "21/13/10", name: "WADATA/FARFAJIYA" },
  { code: "21/13/10/010", lgaId: "21/13", wardId: "21/13/10", name: "TUNGAR MAILYALI" },
  { code: "21/13/10/011", lgaId: "21/13", wardId: "21/13/10", name: "TUNGAR ALH. MODO/T.HASSAN" },
  { code: "21/13/10/012", lgaId: "21/13", wardId: "21/13/10", name: "TUNGAR BOMBO/M/SHINKAFA" },
  { code: "21/13/10/013", lgaId: "21/13", wardId: "21/13/10", name: "GABAILO/KABAWA" },
  { code: "21/13/10/014", lgaId: "21/13", wardId: "21/13/10", name: "T/TUNE/T.ATIKU" },
  { code: "21/13/10/015", lgaId: "21/13", wardId: "21/13/10", name: "ZARIYA KALA-KALA SECONDARY SCHOOL" },
  { code: "21/13/10/016", lgaId: "21/13", wardId: "21/13/10", name: "KASUWA/MAHAUTA" },
  { code: "21/13/11/001", lgaId: "21/13", wardId: "21/13/11", name: "GWARGWABE" },
  { code: "21/13/11/002", lgaId: "21/13", wardId: "21/13/11", name: "FIRINI" },
  { code: "21/13/11/003", lgaId: "21/13", wardId: "21/13/11", name: "MADACCI" },
  { code: "21/13/11/004", lgaId: "21/13", wardId: "21/13/11", name: "GWARAM" },
  { code: "21/13/11/005", lgaId: "21/13", wardId: "21/13/11", name: "MAIHAKO" },
  { code: "21/13/11/006", lgaId: "21/13", wardId: "21/13/11", name: "U/SANYI" },
  { code: "21/13/11/007", lgaId: "21/13", wardId: "21/13/11", name: "SAKKA" },
  { code: "21/13/11/008", lgaId: "21/13", wardId: "21/13/11", name: "TUNGAR BOKA" },
  { code: "21/13/11/009", lgaId: "21/13", wardId: "21/13/11", name: "TUNGAR HABIBU" },
  { code: "21/13/11/010", lgaId: "21/13", wardId: "21/13/11", name: "TUNGAR MAJE" },
  { code: "21/13/11/011", lgaId: "21/13", wardId: "21/13/11", name: "FIRINI BUNDU" },
  { code: "21/13/11/012", lgaId: "21/13", wardId: "21/13/11", name: "FIRINI KASUWA" },
  { code: "21/13/11/013", lgaId: "21/13", wardId: "21/13/11", name: "SAKKA B" },
  { code: "21/13/12/001", lgaId: "21/13", wardId: "21/13/12", name: "SHIYAR NOMA DAMBA" },
  { code: "21/13/12/002", lgaId: "21/13", wardId: "21/13/12", name: "KASUWA NAGWADE" },
  { code: "21/13/12/003", lgaId: "21/13", wardId: "21/13/12", name: "BAKOSHI" },
  { code: "21/13/12/004", lgaId: "21/13", wardId: "21/13/12", name: "MAIKWARI" },
  { code: "21/13/12/005", lgaId: "21/13", wardId: "21/13/12", name: "CHEGIRI" },
  { code: "21/13/12/006", lgaId: "21/13", wardId: "21/13/12", name: "TUNGAR GIMBA" },
  { code: "21/13/12/007", lgaId: "21/13", wardId: "21/13/12", name: "TALLE" },
  { code: "21/13/12/008", lgaId: "21/13", wardId: "21/13/12", name: "TUNGAR MAGAJI" },
  { code: "21/13/12/009", lgaId: "21/13", wardId: "21/13/12", name: "TUNGAR JATAU" },
  { code: "21/13/12/010", lgaId: "21/13", wardId: "21/13/12", name: "AMIRU GARBA" },
  { code: "21/13/12/011", lgaId: "21/13", wardId: "21/13/12", name: "DALIJAN" },
  { code: "21/13/12/012", lgaId: "21/13", wardId: "21/13/12", name: "TAFKIN KANYA" },
  { code: "21/13/12/013", lgaId: "21/13", wardId: "21/13/12", name: "TUNGAR WAYA" },
  { code: "21/13/12/014", lgaId: "21/13", wardId: "21/13/12", name: "IBERE" },
  { code: "21/13/12/015", lgaId: "21/13", wardId: "21/13/12", name: "TUNGAR BAKON GIWA" },
  { code: "21/13/12/016", lgaId: "21/13", wardId: "21/13/12", name: "SHIYAR NOMA PRIMARY SCHOOL DAMBA" },
  { code: "21/13/12/017", lgaId: "21/13", wardId: "21/13/12", name: "DAMBA GOVERNMENT DAY JUNIOR SECONDARY SCHOOL" },
  { code: "21/13/12/018", lgaId: "21/13", wardId: "21/13/12", name: "DAMBA DISPENSARY" },
  { code: "21/13/12/019", lgaId: "21/13", wardId: "21/13/12", name: "PRIMARY HEALTH CARE PHC BAKOSHI" },
  { code: "21/14/01/001", lgaId: "21/14", wardId: "21/14/01", name: "ANDARAI PRIMARY SCHOOL (ANDARAI KAURA)" },
  { code: "21/14/01/002", lgaId: "21/14", wardId: "21/14/01", name: "KASUWAR DAJI (ANDARAI BIRNI)" },
  { code: "21/14/01/003", lgaId: "21/14", wardId: "21/14/01", name: "ANDARI PRI. SCH. II (ANDARAI MAGAJI)" },
  { code: "21/14/01/004", lgaId: "21/14", wardId: "21/14/01", name: "ANDARI PRI. SCH. II (ANDARAI MALLAMAWA)" },
  { code: "21/14/01/005", lgaId: "21/14", wardId: "21/14/01", name: "SABON GARI PRI. SCH (SABON GARI TUNGA MAMMAN)" },
  { code: "21/14/01/006", lgaId: "21/14", wardId: "21/14/01", name: "FERMA OFFICE (KWARI KWASA)" },
  { code: "21/14/01/007", lgaId: "21/14", wardId: "21/14/01", name: "KURUNKUDU PRI SCH (KURUKUDU FADA)" },
  { code: "21/14/01/008", lgaId: "21/14", wardId: "21/14/01", name: "KURUNKUDU AREWA DISPENSARY (KURUN-KUDU AREWA)" },
  { code: "21/14/01/009", lgaId: "21/14", wardId: "21/14/01", name: "KURUNKUDU DISPENSARY (KURUNKUDU BAUCHI)" },
  { code: "21/14/01/010", lgaId: "21/14", wardId: "21/14/01", name: "ZUGUN LIBA PRI SCH (ZUGUN LIBA GARKA HAKIMI)" },
  { code: "21/14/01/011", lgaId: "21/14", wardId: "21/14/01", name: "ZUGUN LIBA DISPENSARY(ZUGUN LIBA SHIYAR YAMMA)" },
  { code: "21/14/01/012", lgaId: "21/14", wardId: "21/14/01", name: "KANARU PRI SCH (KANARU)" },
  { code: "21/14/01/013", lgaId: "21/14", wardId: "21/14/01", name: "ARAUSAYA PRI SCH (ARAUSAYA GARKA HAKIMI)" },
  { code: "21/14/01/014", lgaId: "21/14", wardId: "21/14/01", name: "GDSS ANDARAI" },
  { code: "21/14/01/015", lgaId: "21/14", wardId: "21/14/01", name: "PHC ANDARAI" },
  { code: "21/14/01/016", lgaId: "21/14", wardId: "21/14/01", name: "ANDARAI KASUWA GARI" },
  { code: "21/14/02/001", lgaId: "21/14", wardId: "21/14/02", name: "GIWATAZO PRI SCH (GIWATAZO FADA)" },
  { code: "21/14/02/002", lgaId: "21/14", wardId: "21/14/02", name: "GIWATAZO PRI SCH (GIWATAZO GINGA)" },
  { code: "21/14/02/003", lgaId: "21/14", wardId: "21/14/02", name: "TSALIBI PRI SCH (TSALIBI)" },
  { code: "21/14/02/004", lgaId: "21/14", wardId: "21/14/02", name: "UNGUWAR KURYA DISPENSARY (UNGUWAR KURYA FILIN KASUWA)" },
  { code: "21/14/02/005", lgaId: "21/14", wardId: "21/14/02", name: "UNGUWAR KURYA PRI SCH (UNGUWAR KURYA GARBAR ALH BALA)" },
  { code: "21/14/02/006", lgaId: "21/14", wardId: "21/14/02", name: "MAITAWAYE PRI SCH (MAITAWAYE)" },
  { code: "21/14/02/007", lgaId: "21/14", wardId: "21/14/02", name: "OPEN SPACE (GEZOJI GARKAR HAKIMI)" },
  { code: "21/14/02/008", lgaId: "21/14", wardId: "21/14/02", name: "RAFIN TOFA PRI SCH (RAFIN TOFA)" },
  { code: "21/14/02/009", lgaId: "21/14", wardId: "21/14/02", name: "NIKKI PRI SCH (NIKKI FILIN KASUWA)" },
  { code: "21/14/02/010", lgaId: "21/14", wardId: "21/14/02", name: "GIWATAZO DISPENSARY (GIWATAZO HERE/SHIYAR HERE)" },
  { code: "21/14/02/011", lgaId: "21/14", wardId: "21/14/02", name: "ZARA BIRNI PRI SCH (ZARA BIRNIN SHIYAR YAMMA )" },
  { code: "21/14/02/012", lgaId: "21/14", wardId: "21/14/02", name: "ZARA BIRNI DISPENSARY (ZARA BIRNI SHIYAR YAMMA)" },
  { code: "21/14/02/013", lgaId: "21/14", wardId: "21/14/02", name: "ZARA NOMA PRI SCH (ZARA NOMA GARKAR HAKIMI)" },
  { code: "21/14/02/014", lgaId: "21/14", wardId: "21/14/02", name: "GIWATAZO SHIYAR LIMAN DANFILI" },
  { code: "21/14/02/015", lgaId: "21/14", wardId: "21/14/02", name: "NIKKI PRIMARY SCHOOL" },
  { code: "21/14/02/016", lgaId: "21/14", wardId: "21/14/02", name: "GIWATAZO MAHAUTA" },
  { code: "21/14/02/017", lgaId: "21/14", wardId: "21/14/02", name: "ZARA BIRNI PRIMARY SCHOOL" },
  { code: "21/14/02/018", lgaId: "21/14", wardId: "21/14/02", name: "ZARA HILIN TUNI" },
  { code: "21/14/03/001", lgaId: "21/14", wardId: "21/14/03", name: "GUMBIN KURE PRI SCH (GUMBIN KURE FADA)" },
  { code: "21/14/03/002", lgaId: "21/14", wardId: "21/14/03", name: "GUMBIN KURE PRI SCH (GUMBIN KURE ADARAWA)" },
  { code: "21/14/03/003", lgaId: "21/14", wardId: "21/14/03", name: "OPEN SPACE (GUNDUN GAWA)" },
  { code: "21/14/03/004", lgaId: "21/14", wardId: "21/14/03", name: "RUNFA PRI SCH (RUNFA GARKAR HAKII)" },
  { code: "21/14/03/005", lgaId: "21/14", wardId: "21/14/03", name: "TSAMIYA PRI SCH (TSAMIYA)" },
  { code: "21/14/03/006", lgaId: "21/14", wardId: "21/14/03", name: "GUMAWA PRI SCH (GUMAWA GARKAR HAKIMI)" },
  { code: "21/14/03/007", lgaId: "21/14", wardId: "21/14/03", name: "GAMJEJI PRI SCH (GAMJEJI FADA GARKAR HAKIMI)" },
  { code: "21/14/03/008", lgaId: "21/14", wardId: "21/14/03", name: "GAMJEJI PRI SCH (GAMJEJI MARINA)" },
  { code: "21/14/03/009", lgaId: "21/14", wardId: "21/14/03", name: "GUMBIN KURE DISPENSARY (GUMBIN KURE MAFARAUTA)" },
  { code: "21/14/03/010", lgaId: "21/14", wardId: "21/14/03", name: "GAMJEJI MAHAUTA" },
  { code: "21/14/03/011", lgaId: "21/14", wardId: "21/14/03", name: "GUMBIN KURE MARINA" },
  { code: "21/14/04/001", lgaId: "21/14", wardId: "21/14/04", name: "KARAYE DISPENSARY (KARAYE FADA SHIYAR FADA)" },
  { code: "21/14/04/002", lgaId: "21/14", wardId: "21/14/04", name: "KARAYE PRI. SCH. (KARAYE MASAKA'A')" },
  { code: "21/14/04/003", lgaId: "21/14", wardId: "21/14/04", name: "KARAYE PRI. SCH. (KARAYE MASAKA'B')" },
  { code: "21/14/04/004", lgaId: "21/14", wardId: "21/14/04", name: "J.S.S KARAYE (KARAYE SHIYAR DISPENSARY)" },
  { code: "21/14/04/005", lgaId: "21/14", wardId: "21/14/04", name: "J.S.S KARAYE (KARAYE YAMMA DISPENSARY)" },
  { code: "21/14/04/006", lgaId: "21/14", wardId: "21/14/04", name: "DOGON DAJI PRI SCH (DOGON DAJI FADA)" },
  { code: "21/14/04/007", lgaId: "21/14", wardId: "21/14/04", name: "DOGON DAJI PRI. SCH. (DOGON DAJI SHIYAR GABAS)" },
  { code: "21/14/04/008", lgaId: "21/14", wardId: "21/14/04", name: "MDGS CLINIC (DOGON DAJI DOGON DAJI FILIN KASUWA)" },
  { code: "21/14/04/009", lgaId: "21/14", wardId: "21/14/04", name: "DOGONDAJI OLD DISPENSARY (DOGONDAJI GABAS GARKAR ALH" },
  { code: "21/14/04/010", lgaId: "21/14", wardId: "21/14/04", name: "DUHUWA PRI SCH (DUHUWA GARKAR WAKALI)" },
  { code: "21/14/04/011", lgaId: "21/14", wardId: "21/14/04", name: "DUHUWA DISPENSARY (DUHUWA SHIYAR YAMMA)" },
  { code: "21/14/04/012", lgaId: "21/14", wardId: "21/14/04", name: "TUNGA PRI. SCH. (TUNGAR GHARKAR HAKIMI)" },
  { code: "21/14/04/013", lgaId: "21/14", wardId: "21/14/04", name: "KARAYE PRI. SCH.(KARAYE YAMMA GARKAR TSOHO)" },
  { code: "21/14/04/014", lgaId: "21/14", wardId: "21/14/04", name: "PHC KARAYE" },
  { code: "21/14/04/015", lgaId: "21/14", wardId: "21/14/04", name: "KARAYE MODEL PRI. SCHOOL" },
  { code: "21/14/04/016", lgaId: "21/14", wardId: "21/14/04", name: "KARAYE GIDAN TAKI" },
  { code: "21/14/04/017", lgaId: "21/14", wardId: "21/14/04", name: "RAMIN NAKADI DANFILI KARAYE" },
  { code: "21/14/05/001", lgaId: "21/14", wardId: "21/14/05", name: "KAWARA PRI. SCH. (KAWARA FADA)" },
  { code: "21/14/05/002", lgaId: "21/14", wardId: "21/14/05", name: "KAWARA PRI. SCH. (KAWARA GARKAR GALADIMA 'A'))" },
  { code: "21/14/05/003", lgaId: "21/14", wardId: "21/14/05", name: "KAWARA PRI. SCH. (KAWARA GARKAR GALADIMA 'B')" },
  { code: "21/14/05/004", lgaId: "21/14", wardId: "21/14/05", name: "KAWARA DISPENSARY (KAWARA SHIYAR LIMAN)" },
  { code: "21/14/05/005", lgaId: "21/14", wardId: "21/14/05", name: "OPEN SPACE (TUNGAR YAHUZA NASSARAWA)" },
  { code: "21/14/05/006", lgaId: "21/14", wardId: "21/14/05", name: "MAJIDI PRI. SCH. (MAJIDI FADA)" },
  { code: "21/14/05/007", lgaId: "21/14", wardId: "21/14/05", name: "RUWAN FILI PRI. SCH. II (RUWAN FILI (GARKAR HAHINU)" },
  { code: "21/14/05/008", lgaId: "21/14", wardId: "21/14/05", name: "RUWAN FILI PRI. SCH. I (RUWAN FILI (SHIYAR ATTAH)" },
  { code: "21/14/05/009", lgaId: "21/14", wardId: "21/14/05", name: "RUWAN FILI PRI. SCH. I ( RUWAN FILI PRI SCH)" },
  { code: "21/14/05/010", lgaId: "21/14", wardId: "21/14/05", name: "YAR KAMBA PRI. SCHOOL (YAR KAMBA GARKAR HAKIMI)" },
  { code: "21/14/05/011", lgaId: "21/14", wardId: "21/14/05", name: "YARKAMBA DISPENSARY (YAR KAMBA GIDAN BAKI)" },
  { code: "21/14/05/012", lgaId: "21/14", wardId: "21/14/05", name: "SABON SARA DISPENSARY (SABON SARA GARKAR HAKIMI)" },
  { code: "21/14/05/013", lgaId: "21/14", wardId: "21/14/05", name: "SABON SARA PRI. SCH. (SABON SARA GARKAR ALH AUDU M)" },
  { code: "21/14/05/014", lgaId: "21/14", wardId: "21/14/05", name: "SABON SARA PRI SCH (SABON SARA GARKAR ALH SANI)" },
  { code: "21/14/05/015", lgaId: "21/14", wardId: "21/14/05", name: "KAWARA MODEL PRIMARY SCHOOL" },
  { code: "21/14/05/016", lgaId: "21/14", wardId: "21/14/05", name: "YARKAMBA DISPENSARY" },
  { code: "21/14/06/001", lgaId: "21/14", wardId: "21/14/06", name: "GIDIGA PRI. SCH. (GIDIGA FADA)" },
  { code: "21/14/06/002", lgaId: "21/14", wardId: "21/14/06", name: "GIDIGA PRI. SCH. (GIDIGA SHIYAR IDI)" },
  { code: "21/14/06/003", lgaId: "21/14", wardId: "21/14/06", name: "UNGUWAR SANDA PRI. SCH. (UNGUWAR SANDA)" },
  { code: "21/14/06/004", lgaId: "21/14", wardId: "21/14/06", name: "KUBERI PRI. SCH. (KUBERI MARINA)" },
  { code: "21/14/06/005", lgaId: "21/14", wardId: "21/14/06", name: "KUBERI DISPENSARY ( KUBERI GARKAR HAKIMI)" },
  { code: "21/14/06/006", lgaId: "21/14", wardId: "21/14/06", name: "RAFIN NAGINDI PRI. SCH. (RAFIN NAGINDI KASUWA)" },
  { code: "21/14/06/007", lgaId: "21/14", wardId: "21/14/06", name: "RAFIN NAGINDI DISPENSARY (RAFIN NAGINDI MARINA)" },
  { code: "21/14/06/008", lgaId: "21/14", wardId: "21/14/06", name: "GIDIGA DISPENSARY ( GIDIGA WOLAWA)" },
  { code: "21/14/06/009", lgaId: "21/14", wardId: "21/14/06", name: "KUBERI KAURA DANFILI" },
  { code: "21/14/06/010", lgaId: "21/14", wardId: "21/14/06", name: "KUBERI MASAKA" },
  { code: "21/14/07/001", lgaId: "21/14", wardId: "21/14/07", name: "LIBA DISPENSARY (LIBA FADA FILIN KASUWA )" },
  { code: "21/14/07/002", lgaId: "21/14", wardId: "21/14/07", name: "KWATALO PRI. SCH. (KWATALO GARKAR HAKIMI)" },
  { code: "21/14/07/003", lgaId: "21/14", wardId: "21/14/07", name: "KWATALO DISPENSARY (KWATALO FILIN KASUWA)" },
  { code: "21/14/07/004", lgaId: "21/14", wardId: "21/14/07", name: "RURA FADA DISPENSARY (RURAL FADA GARKAR HAKIMI)" },
  { code: "21/14/07/005", lgaId: "21/14", wardId: "21/14/07", name: "AIDA MDGS DISPENSARY (AIDA FADA FILIN KASUWA)" },
  { code: "21/14/07/006", lgaId: "21/14", wardId: "21/14/07", name: "MAGWARADA PRI. SCH. (MAGWARADA GARKAR HAKIMI)" },
  { code: "21/14/07/007", lgaId: "21/14", wardId: "21/14/07", name: "AIDA PRIMARY SCHOOL (AIDA MARKE)" },
  { code: "21/14/07/008", lgaId: "21/14", wardId: "21/14/07", name: "DANYEN GARI PRI. SCHOOL (DANYEN GARI MAKERA)" },
  { code: "21/14/07/009", lgaId: "21/14", wardId: "21/14/07", name: "KUKA KOGO PRI. SCHOOL (KUKA KOGO SHIYAR FADA)" },
  { code: "21/14/07/010", lgaId: "21/14", wardId: "21/14/07", name: "YAR JEGA PRI SCHOOL (YAR JEGA GARKAR HAKIMI)" },
  { code: "21/14/07/011", lgaId: "21/14", wardId: "21/14/07", name: "JARGABA PRI. SCHOOL (JAR GABA FILIN KASUWA)" },
  { code: "21/14/07/012", lgaId: "21/14", wardId: "21/14/07", name: "MAISHEKA DISPENSARY (MAISHEKA)" },
  { code: "21/14/07/013", lgaId: "21/14", wardId: "21/14/07", name: "DANWA PRI. SCH. (DANWA FADA GARKAR RAFI)" },
  { code: "21/14/07/014", lgaId: "21/14", wardId: "21/14/07", name: "DANWA DISPENSARY (DANWA GARKAR IDI MAGAJI)" },
  { code: "21/14/07/015", lgaId: "21/14", wardId: "21/14/07", name: "OPEN SPACE (TUNGAR MAGAJI GARKAR LIMAN)" },
  { code: "21/14/07/016", lgaId: "21/14", wardId: "21/14/07", name: "OPEN SPACE (TSATSUMBAI GARKAR HAKIMI)" },
  { code: "21/14/07/017", lgaId: "21/14", wardId: "21/14/07", name: "LIBA PRI SCHOOL (LIBA GARKAR AUWAL)" },
  { code: "21/14/07/018", lgaId: "21/14", wardId: "21/14/07", name: "MAISHEKA GIDAN RUWA" },
  { code: "21/14/08/001", lgaId: "21/14", wardId: "21/14/08", name: "MAIYAMA MODEL PRI. SCH. (MAIYAMA FADA 'A' GARKAR LIMAN)" },
  { code: "21/14/08/002", lgaId: "21/14", wardId: "21/14/08", name: "MAIYAMA MODEL PRI. SCH. (MAIYAMA FADA 'B' GARKAR DANGALADIMA)" },
  { code: "21/14/08/003", lgaId: "21/14", wardId: "21/14/08", name: "MAIYAMA MODEL PRI. SCH. (MAIYAMA FILIN KUNTUM 'A')" },
  { code: "21/14/08/004", lgaId: "21/14", wardId: "21/14/08", name: "MAIYAMA MODEL PRI. SCH. (MAIYAMA FILIN KUNTUM 'B')" },
  { code: "21/14/08/005", lgaId: "21/14", wardId: "21/14/08", name: "MAIYAMA GRA SSS OFFICE (MAIYAMA MARINA)" },
  { code: "21/14/08/006", lgaId: "21/14", wardId: "21/14/08", name: "MAIYAMA TUDUN ZARUMAI PRI. SCH. (MAIYAMA GARKAR ALH HARUNA JADA)" },
  { code: "21/14/08/007", lgaId: "21/14", wardId: "21/14/08", name: "MAIYAMA TUDUN ZARUMAI PRI. SCH. (MAIYAMA KAURA MAKERAR DAN KAKALE)" },
  { code: "21/14/08/008", lgaId: "21/14", wardId: "21/14/08", name: "G.D.S.S MAIYAMA (MAIYAMA KASUWAR KULI-KULI)" },
  { code: "21/14/08/009", lgaId: "21/14", wardId: "21/14/08", name: "MCH MAIYAMA" },
  { code: "21/14/08/010", lgaId: "21/14", wardId: "21/14/08", name: "MAIYAMA TSOHUWAR KASUWA DANFILI" },
  { code: "21/14/08/011", lgaId: "21/14", wardId: "21/14/08", name: "GIDAN RUWA KASUWAR INWALA MAIYAMA" },
  { code: "21/14/08/012", lgaId: "21/14", wardId: "21/14/08", name: "DANFILI RIJIYAR ALASAN ANU" },
  { code: "21/14/08/013", lgaId: "21/14", wardId: "21/14/08", name: "GRA MAIYAMA" },
  { code: "21/14/08/014", lgaId: "21/14", wardId: "21/14/08", name: "BOREHOLE, KATANGA ROAD S/GARI" },
  { code: "21/14/08/015", lgaId: "21/14", wardId: "21/14/08", name: "GDSS MAIYAMA" },
  { code: "21/14/09/001", lgaId: "21/14", wardId: "21/14/09", name: "MUNGADI PRI. SCH. (MUNGADI BIRNI 'A')" },
  { code: "21/14/09/002", lgaId: "21/14", wardId: "21/14/09", name: "MUNGADI DISPENSARY (MUNGADI BIRNI 'B')" },
  { code: "21/14/09/003", lgaId: "21/14", wardId: "21/14/09", name: "MUNGADI PRI. SCH. (MUNGADI RINAYE)" },
  { code: "21/14/09/004", lgaId: "21/14", wardId: "21/14/09", name: "MUNGADI KASUWAR DAJI (MUNGADI KAURA 'A')" },
  { code: "21/14/09/005", lgaId: "21/14", wardId: "21/14/09", name: "MUNGADI PRI. SCH. II (MUNGADI UNGUWAR FULANI)" },
  { code: "21/14/09/006", lgaId: "21/14", wardId: "21/14/09", name: "MUNGADI KASUWAR DAJIO (MUNGADI KAURA 'B')" },
  { code: "21/14/09/007", lgaId: "21/14", wardId: "21/14/09", name: "MUNGADI MDGS CLINIC (MUNGADI GARKAR DANDANE 'A')" },
  { code: "21/14/09/008", lgaId: "21/14", wardId: "21/14/09", name: "MUNGADI MDGS CLINIC (MUNGADI GARKAR DANDANE 'B')" },
  { code: "21/14/09/009", lgaId: "21/14", wardId: "21/14/09", name: "GYASUWA PRI. SCH. (GYASUWA GARKAR HAKIMI)" },
  { code: "21/14/09/010", lgaId: "21/14", wardId: "21/14/09", name: "BOTORO PRI. SCH. (BOTORO KAURA 'A')" },
  { code: "21/14/09/011", lgaId: "21/14", wardId: "21/14/09", name: "BOTORO PRI. SCH. (BOTORO KAURA 'B')" },
  { code: "21/14/09/012", lgaId: "21/14", wardId: "21/14/09", name: "MUNGADI COURT YARD" },
  { code: "21/14/09/013", lgaId: "21/14", wardId: "21/14/09", name: "UNGUWAR FULANI GIDAN RUWA" },
  { code: "21/14/09/014", lgaId: "21/14", wardId: "21/14/09", name: "TITIN HABBI MUNGADI" },
  { code: "21/14/09/015", lgaId: "21/14", wardId: "21/14/09", name: "RIJIYAR MUKWALLA MUNGADI" },
  { code: "21/14/09/016", lgaId: "21/14", wardId: "21/14/09", name: "BOTORO MAKERA" },
  { code: "21/14/09/017", lgaId: "21/14", wardId: "21/14/09", name: "BOTORO MAKWALLA DANFILI" },
  { code: "21/14/10/001", lgaId: "21/14", wardId: "21/14/10", name: "SAMBAWA PRI. SCH. (SAMBAWA FADA)" },
  { code: "21/14/10/002", lgaId: "21/14", wardId: "21/14/10", name: "SAMBAWA PRI. SCH. (SAMBAWA KAURA 'A')" },
  { code: "21/14/10/003", lgaId: "21/14", wardId: "21/14/10", name: "SAMBAWA OLD DISPENSARY (SAMBAWA KAURA 'B')" },
  { code: "21/14/10/004", lgaId: "21/14", wardId: "21/14/10", name: "SAMBAWA AREA COURT (SAMBAWA JARGABA)" },
  { code: "21/14/10/005", lgaId: "21/14", wardId: "21/14/10", name: "KANGIWA PRI. SCH. (KANGIWA GARKAR HAKIMI)" },
  { code: "21/14/10/006", lgaId: "21/14", wardId: "21/14/10", name: "UNGUWAR SHUAIBU PRI. SCH. (UNGUWAR SHUAIBU)" },
  { code: "21/14/10/007", lgaId: "21/14", wardId: "21/14/10", name: "UNGUWAR AUTA PRI. SCH. (UNGUWAR AUTA)" },
  { code: "21/14/10/008", lgaId: "21/14", wardId: "21/14/10", name: "UNGUWAR ABU DISPENSARY ( UNGUWAR ABU)" },
  { code: "21/14/10/009", lgaId: "21/14", wardId: "21/14/10", name: "MAYALO DISPENSARY (MAYALO FADA SHIYAR FADA)" },
  { code: "21/14/10/010", lgaId: "21/14", wardId: "21/14/10", name: "MAYALO DISPENSARY (MAYALO FADA 'A')" },
  { code: "21/14/10/011", lgaId: "21/14", wardId: "21/14/10", name: "MAYALO PRIMARY SCH. (MAYALO SHIYAR MAGAJI)" },
  { code: "21/14/10/012", lgaId: "21/14", wardId: "21/14/10", name: "WAWA KARASA PRI. SCH. ( WAWA KASARA)" },
  { code: "21/14/10/013", lgaId: "21/14", wardId: "21/14/10", name: "OPEN SPACE (BADARIYA GARKAR HAKIMI)" },
  { code: "21/14/10/014", lgaId: "21/14", wardId: "21/14/10", name: "SAMBAWA MARINA" },
  { code: "21/14/10/015", lgaId: "21/14", wardId: "21/14/10", name: "SAMBAWA KAURA RINI" },
  { code: "21/14/10/016", lgaId: "21/14", wardId: "21/14/10", name: "SAMBAWA PRIMARY SCHOOL" },
  { code: "21/14/10/017", lgaId: "21/14", wardId: "21/14/10", name: "KANGIWA PRIMARY SCHOOL" },
  { code: "21/14/10/018", lgaId: "21/14", wardId: "21/14/10", name: "MAYALO CIVIL DEFENCE" },
  { code: "21/14/10/019", lgaId: "21/14", wardId: "21/14/10", name: "MAYALO ASIBITI" },
  { code: "21/14/10/020", lgaId: "21/14", wardId: "21/14/10", name: "MAYALO PRIMARY SCHOOL" },
  { code: "21/14/11/001", lgaId: "21/14", wardId: "21/14/11", name: "SARANDOSA PRI. SCH. (SARANDOSA GARKAR HAKIMI)" },
  { code: "21/14/11/002", lgaId: "21/14", wardId: "21/14/11", name: "SARANDOSA DISPENSARY (SARANDOSA SHIYAR GABAS)" },
  { code: "21/14/11/003", lgaId: "21/14", wardId: "21/14/11", name: "SARANDOSA PRI. SCH. (SARANDOSA GARKAR MAL. MUAZU)" },
  { code: "21/14/11/004", lgaId: "21/14", wardId: "21/14/11", name: "GUBBA DISPENSARY (GUBBA GARKAR HAKIMI)" },
  { code: "21/14/11/005", lgaId: "21/14", wardId: "21/14/11", name: "GUBBA PRI. SCH. (GUBBA FILIN KASUWA)" },
  { code: "21/14/11/006", lgaId: "21/14", wardId: "21/14/11", name: "ACHIKARATU DODO PRIMARY SCH. ( ACHIKARATU DODO GARKAR HAKIMI)" },
  { code: "21/14/11/007", lgaId: "21/14", wardId: "21/14/11", name: "ACHIKARATU YAHAYA PRI. SCH. (ACHIKARATU YAHAYA GARKAR HAKIMI)" },
  { code: "21/14/11/008", lgaId: "21/14", wardId: "21/14/11", name: "ACHIKARATU DODO PRIMARY SCH. ( ACHIKARATU UBAN DAWAKI GARKAR HAKIMI)" },
  { code: "21/14/11/009", lgaId: "21/14", wardId: "21/14/11", name: "HULKUI DISPENSARY (HULKULI GARKAR HAKIMI)" },
  { code: "21/14/11/010", lgaId: "21/14", wardId: "21/14/11", name: "RAFIN GUZUMA PRI. SCH. (RAFIN GUZUMA GARKAR HALIMI)" },
  { code: "21/14/11/011", lgaId: "21/14", wardId: "21/14/11", name: "OPEN SPACE (SABON GARI GARKAR HAKIMI)" },
  { code: "21/14/11/012", lgaId: "21/14", wardId: "21/14/11", name: "SARANDOSA PRIMARY SCHOOL" },
  { code: "21/14/11/013", lgaId: "21/14", wardId: "21/14/11", name: "SARANDOSA SHIYAR YAMMA" },
  { code: "21/14/11/014", lgaId: "21/14", wardId: "21/14/11", name: "RAFIN GUZUMA PRIMARY SCHOOL" },
  { code: "21/15/01/001", lgaId: "21/15", wardId: "21/15/01", name: "BAMBIRI" },
  { code: "21/15/01/002", lgaId: "21/15", wardId: "21/15/01", name: "BIRNI YAURI \\A\\\"\"" },
  { code: "21/15/01/003", lgaId: "21/15", wardId: "21/15/01", name: "BIRNIN YAURI 'B'" },
  { code: "21/15/01/004", lgaId: "21/15", wardId: "21/15/01", name: "BIRNIN YAURI 'C' / F / JIRGI" },
  { code: "21/15/01/005", lgaId: "21/15", wardId: "21/15/01", name: "KIMO" },
  { code: "21/15/01/006", lgaId: "21/15", wardId: "21/15/01", name: "KARAGASHI" },
  { code: "21/15/01/007", lgaId: "21/15", wardId: "21/15/01", name: "KAMFANIN WAYA" },
  { code: "21/15/01/008", lgaId: "21/15", wardId: "21/15/01", name: "KWANANO" },
  { code: "21/15/01/009", lgaId: "21/15", wardId: "21/15/01", name: "LAKA" },
  { code: "21/15/01/010", lgaId: "21/15", wardId: "21/15/01", name: "TUNGAR GAZAU" },
  { code: "21/15/01/011", lgaId: "21/15", wardId: "21/15/01", name: "UNG. SHARIFAI" },
  { code: "21/15/01/012", lgaId: "21/15", wardId: "21/15/01", name: "BIRNIN YAURI MARKET" },
  { code: "21/15/01/013", lgaId: "21/15", wardId: "21/15/01", name: "TUDUN BARIKI" },
  { code: "21/15/01/014", lgaId: "21/15", wardId: "21/15/01", name: "DANKITA PRI. SCH" },
  { code: "21/15/01/015", lgaId: "21/15", wardId: "21/15/01", name: "PHC KIMO" },
  { code: "21/15/01/016", lgaId: "21/15", wardId: "21/15/01", name: "NIZAMIYYA PRI SCH KAMFANIN WAYA" },
  { code: "21/15/01/017", lgaId: "21/15", wardId: "21/15/01", name: "OVERHEAD TANK (OPEN SPACE) BESIDE GIDAN MAL. YAKUBU SHARIFAI" },
  { code: "21/15/02/001", lgaId: "21/15", wardId: "21/15/02", name: "BAKIN RUWA" },
  { code: "21/15/02/002", lgaId: "21/15", wardId: "21/15/02", name: "WAWU DANTAMUNGADI" },
  { code: "21/15/02/003", lgaId: "21/15", wardId: "21/15/02", name: "GAFARA 'A'" },
  { code: "21/15/02/004", lgaId: "21/15", wardId: "21/15/02", name: "GAFARA 'B'" },
  { code: "21/15/02/005", lgaId: "21/15", wardId: "21/15/02", name: "GIDAN KWANO" },
  { code: "21/15/02/006", lgaId: "21/15", wardId: "21/15/02", name: "KYANDAWA" },
  { code: "21/15/02/007", lgaId: "21/15", wardId: "21/15/02", name: "WAWU JAJI" },
  { code: "21/15/02/008", lgaId: "21/15", wardId: "21/15/02", name: "LOPA" },
  { code: "21/15/02/009", lgaId: "21/15", wardId: "21/15/02", name: "MASAMALE" },
  { code: "21/15/02/010", lgaId: "21/15", wardId: "21/15/02", name: "NTADE" },
  { code: "21/15/02/011", lgaId: "21/15", wardId: "21/15/02", name: "RAISHE" },
  { code: "21/15/02/012", lgaId: "21/15", wardId: "21/15/02", name: "DISPENSARY WAWU DANTAMUNGADI" },
  { code: "21/15/02/013", lgaId: "21/15", wardId: "21/15/02", name: "GAFARA DISPENSARY" },
  { code: "21/15/02/014", lgaId: "21/15", wardId: "21/15/02", name: "GIDAN KWANO PRI. SCH." },
  { code: "21/15/02/015", lgaId: "21/15", wardId: "21/15/02", name: "OUTSIDE DISPENSARY GIDAN KWANO (OPEN SPACE)" },
  { code: "21/15/03/001", lgaId: "21/15", wardId: "21/15/03", name: "MAKIRIN" },
  { code: "21/15/03/002", lgaId: "21/15", wardId: "21/15/03", name: "GWARZO" },
  { code: "21/15/03/003", lgaId: "21/15", wardId: "21/15/03", name: "GARIN BAKA" },
  { code: "21/15/03/004", lgaId: "21/15", wardId: "21/15/03", name: "MAKIRIN" },
  { code: "21/15/03/005", lgaId: "21/15", wardId: "21/15/03", name: "RIKWAFE" },
  { code: "21/15/03/006", lgaId: "21/15", wardId: "21/15/03", name: "UNG. BOKA" },
  { code: "21/15/03/007", lgaId: "21/15", wardId: "21/15/03", name: "FOOTBALL FIELD, OPP. DC'S RESIDENCE MAKIRIN (OPEN SPACE)" },
  { code: "21/15/03/008", lgaId: "21/15", wardId: "21/15/03", name: "GARIN BAKA OLD DISPENSARY" },
  { code: "21/15/03/009", lgaId: "21/15", wardId: "21/15/03", name: "SABUWAR HANYA PRI. SCH. MAKIRIN" },
  { code: "21/15/04/001", lgaId: "21/15", wardId: "21/15/04", name: "CHUPAMINI 'A'" },
  { code: "21/15/04/002", lgaId: "21/15", wardId: "21/15/04", name: "BAKARI" },
  { code: "21/15/04/003", lgaId: "21/15", wardId: "21/15/04", name: "GUNGUNTAGWAYE" },
  { code: "21/15/04/004", lgaId: "21/15", wardId: "21/15/04", name: "LANGWAN" },
  { code: "21/15/04/005", lgaId: "21/15", wardId: "21/15/04", name: "RAI SHE" },
  { code: "21/15/04/006", lgaId: "21/15", wardId: "21/15/04", name: "TUNGAR MAIKWALANSHE" },
  { code: "21/15/04/007", lgaId: "21/15", wardId: "21/15/04", name: "CHUPAMINI SHARI'A COURT" },
  { code: "21/15/04/008", lgaId: "21/15", wardId: "21/15/04", name: "P.H.C. CHUPAMINI" },
  { code: "21/15/04/009", lgaId: "21/15", wardId: "21/15/04", name: "CHUPAMINI MARKET" },
  { code: "21/15/04/010", lgaId: "21/15", wardId: "21/15/04", name: "DISPENSARY GUNGUNTAGWAYE" },
  { code: "21/15/05/001", lgaId: "21/15", wardId: "21/15/05", name: "KABIRBA" },
  { code: "21/15/05/002", lgaId: "21/15", wardId: "21/15/05", name: "KOCHORO" },
  { code: "21/15/05/003", lgaId: "21/15", wardId: "21/15/05", name: "KWANGA PRIMARY SCHOOL" },
  { code: "21/15/05/004", lgaId: "21/15", wardId: "21/15/05", name: "LIBATA PRIMARY SCHOOL 'A'" },
  { code: "21/15/05/005", lgaId: "21/15", wardId: "21/15/05", name: "LIBATA PRI. SCH. 'B'" },
  { code: "21/15/05/006", lgaId: "21/15", wardId: "21/15/05", name: "UNG. GALADIMA 'A'" },
  { code: "21/15/05/007", lgaId: "21/15", wardId: "21/15/05", name: "UNG. GALADIMA 'B'" },
  { code: "21/15/05/008", lgaId: "21/15", wardId: "21/15/05", name: "YALAWA" },
  { code: "21/15/05/009", lgaId: "21/15", wardId: "21/15/05", name: "TUNGAR IDI" },
  { code: "21/15/05/010", lgaId: "21/15", wardId: "21/15/05", name: "LOKON UBA" },
  { code: "21/15/05/011", lgaId: "21/15", wardId: "21/15/05", name: "UNG. SON ROM, OPP. ALH. ILLIYASU DARE'S RESIDENCE KWANGA (OPEN SPACE)" },
  { code: "21/15/05/012", lgaId: "21/15", wardId: "21/15/05", name: "FOOTBALL FIELD, OPP. YUSUF MOHD UMAR (NOA) RESIDENCE LIBATA (OPEN SPACE)" },
  { code: "21/15/05/013", lgaId: "21/15", wardId: "21/15/05", name: "UNG. MARIGAYI HUSSAINI DOCTOR, NEAR BOREHOLE LIBATA (OPEN SPACE)" },
  { code: "21/15/05/014", lgaId: "21/15", wardId: "21/15/05", name: "UNG. TSOHON SARKI NEAR BOREHOLE LIBATA (OPEN SPACE)" },
  { code: "21/15/06/001", lgaId: "21/15", wardId: "21/15/06", name: "DAMMARAYA" },
  { code: "21/15/06/002", lgaId: "21/15", wardId: "21/15/06", name: "GIDAN KAZUWO" },
  { code: "21/15/06/003", lgaId: "21/15", wardId: "21/15/06", name: "KUMBUWA" },
  { code: "21/15/06/004", lgaId: "21/15", wardId: "21/15/06", name: "KWALIYO" },
  { code: "21/15/06/005", lgaId: "21/15", wardId: "21/15/06", name: "SAKABA" },
  { code: "21/15/06/006", lgaId: "21/15", wardId: "21/15/06", name: "SHAGIYA" },
  { code: "21/15/06/007", lgaId: "21/15", wardId: "21/15/06", name: "TUNGAR BATURE" },
  { code: "21/15/06/008", lgaId: "21/15", wardId: "21/15/06", name: "TUNGAR KOLO" },
  { code: "21/15/06/009", lgaId: "21/15", wardId: "21/15/06", name: "TUNGAR UWAR YARA" },
  { code: "21/15/06/010", lgaId: "21/15", wardId: "21/15/06", name: "KAMBUWA P.H.C" },
  { code: "21/15/06/011", lgaId: "21/15", wardId: "21/15/06", name: "DISPENSARY BESIDE PRI. SCH. KWALIYO" },
  { code: "21/15/06/012", lgaId: "21/15", wardId: "21/15/06", name: "KWAKWARAN BESIDE PRI. SCH. SHAGIYA" },
  { code: "21/15/07/001", lgaId: "21/15", wardId: "21/15/07", name: "GUGUWA" },
  { code: "21/15/07/002", lgaId: "21/15", wardId: "21/15/07", name: "GUNGUN MASU" },
  { code: "21/15/07/003", lgaId: "21/15", wardId: "21/15/07", name: "UNG. GUNGUWA" },
  { code: "21/15/07/004", lgaId: "21/15", wardId: "21/15/07", name: "UNG. HAKIMI" },
  { code: "21/15/07/005", lgaId: "21/15", wardId: "21/15/07", name: "MAKARANTA" },
  { code: "21/15/07/006", lgaId: "21/15", wardId: "21/15/07", name: "UNG. MAKWASHI" },
  { code: "21/15/07/007", lgaId: "21/15", wardId: "21/15/07", name: "UNG. ALH. MONDE" },
  { code: "21/15/08/001", lgaId: "21/15", wardId: "21/15/08", name: "GIDAN DAYA" },
  { code: "21/15/08/002", lgaId: "21/15", wardId: "21/15/08", name: "KINKYA" },
  { code: "21/15/08/003", lgaId: "21/15", wardId: "21/15/08", name: "MAKURDI" },
  { code: "21/15/08/004", lgaId: "21/15", wardId: "21/15/08", name: "NGASKI GARKAR HAKIMI" },
  { code: "21/15/08/005", lgaId: "21/15", wardId: "21/15/08", name: "NGASKI MAKARANTA" },
  { code: "21/15/08/006", lgaId: "21/15", wardId: "21/15/08", name: "NGASKI MARINA" },
  { code: "21/15/08/007", lgaId: "21/15", wardId: "21/15/08", name: "NGASKI SABON GARI" },
  { code: "21/15/08/008", lgaId: "21/15", wardId: "21/15/08", name: "ATLACHERE PRI SCH. GIDAN DAYA" },
  { code: "21/15/08/009", lgaId: "21/15", wardId: "21/15/08", name: "P.H.C MAKURDI KETARE" },
  { code: "21/15/08/010", lgaId: "21/15", wardId: "21/15/08", name: "NGASKI II MODEL PRI SCHOOL NGASKI" },
  { code: "21/15/08/011", lgaId: "21/15", wardId: "21/15/08", name: "TSOHUWAR ASIBITI, BESIDE GOVT DAY SEC. SCH. NGASKI NGASKI" },
  { code: "21/15/08/012", lgaId: "21/15", wardId: "21/15/08", name: "SABUWAR KASUWA NGASKI" },
  { code: "21/15/09/001", lgaId: "21/15", wardId: "21/15/09", name: "HOGE" },
  { code: "21/15/09/002", lgaId: "21/15", wardId: "21/15/09", name: "GIDAN NDA" },
  { code: "21/15/09/003", lgaId: "21/15", wardId: "21/15/09", name: "TUNGAR LEDA" },
  { code: "21/15/09/004", lgaId: "21/15", wardId: "21/15/09", name: "GIDAN SALAI" },
  { code: "21/15/09/005", lgaId: "21/15", wardId: "21/15/09", name: "UTUNO MAKARANTA" },
  { code: "21/15/09/006", lgaId: "21/15", wardId: "21/15/09", name: "GIDAN AGUYA WATA" },
  { code: "21/15/09/007", lgaId: "21/15", wardId: "21/15/09", name: "OPP. MASALLACIN JUMA'A HOGE" },
  { code: "21/15/09/008", lgaId: "21/15", wardId: "21/15/09", name: "KASUWAR UTONO" },
  { code: "21/15/10/001", lgaId: "21/15", wardId: "21/15/10", name: "UNG. SARKIN ALARU" },
  { code: "21/15/10/002", lgaId: "21/15", wardId: "21/15/10", name: "UNG. SARKIN MAKADA" },
  { code: "21/15/10/003", lgaId: "21/15", wardId: "21/15/10", name: "UNG. MALAM HASSAN 'A' /'B'" },
  { code: "21/15/10/004", lgaId: "21/15", wardId: "21/15/10", name: "UNG. ALKALI HARUNA" },
  { code: "21/15/10/005", lgaId: "21/15", wardId: "21/15/10", name: "TUNGAR MAI RUWA" },
  { code: "21/15/10/006", lgaId: "21/15", wardId: "21/15/10", name: "WARA MODEL PRIMARY SCHOOL 'A'" },
  { code: "21/15/10/007", lgaId: "21/15", wardId: "21/15/10", name: "WARA MODEL PRIMARY SCHOOL 'B'" },
  { code: "21/15/10/008", lgaId: "21/15", wardId: "21/15/10", name: "UNG. SARKIN WARA" },
  { code: "21/15/10/009", lgaId: "21/15", wardId: "21/15/10", name: "UNG. SARKAWA" },
  { code: "21/15/10/010", lgaId: "21/15", wardId: "21/15/10", name: "YADI MODEL PRIMARY SCHOOL" },
  { code: "21/15/10/011", lgaId: "21/15", wardId: "21/15/10", name: "GOVT. GIRLS DAY SECONDARY SCHOOL WARRA" },
  { code: "21/15/10/012", lgaId: "21/15", wardId: "21/15/10", name: "GOVT. SEC SCH WARRA" },
  { code: "21/15/10/013", lgaId: "21/15", wardId: "21/15/10", name: "WARRA TOWN HALL" },
  { code: "21/15/10/014", lgaId: "21/15", wardId: "21/15/10", name: "KABATA STADIUM WARRA OPEN SPACE" },
  { code: "21/15/10/015", lgaId: "21/15", wardId: "21/15/10", name: "NYSC SECRETARIAT WARRA" },
  { code: "21/15/10/016", lgaId: "21/15", wardId: "21/15/10", name: "OPP. NURTW OFFICE WARRA OPEN SPACE" },
  { code: "21/15/10/017", lgaId: "21/15", wardId: "21/15/10", name: "MAGISTRATE COURT WARRA" },
  { code: "21/15/10/018", lgaId: "21/15", wardId: "21/15/10", name: "FOOTBALL FIELD (OPEN SPACE) BEHIND LGEA OFFICE WARRA" },
  { code: "21/15/10/019", lgaId: "21/15", wardId: "21/15/10", name: "VOLLEYBALL PITCH (OPEN SPACE) BEHIND HEADMASTERS OFFICE LGEA WARRA" },
  { code: "21/15/10/020", lgaId: "21/15", wardId: "21/15/10", name: "BOREHOLE (OPEN SPACE) ADJACENT TO ADO MAI -ENGINE NIKA OPP. MODEL PRI. SCH. WARRA" },
  { code: "21/15/10/021", lgaId: "21/15", wardId: "21/15/10", name: "UNG NUHU MAYE NEAR BOREHOLE (OPEN SPACE) WARRA" },
  { code: "21/15/10/022", lgaId: "21/15", wardId: "21/15/10", name: "KWAKWARAN OPP. DANLAMI ZANAIDU HOUSE (OPEN SPACE)" },
  { code: "21/15/10/023", lgaId: "21/15", wardId: "21/15/10", name: "TSOHON GIDAN RUWA BEHIND SARKIN YAKI D/GONGOLA HOUSE WARRA" },
  { code: "21/15/10/024", lgaId: "21/15", wardId: "21/15/10", name: "M.C.H YADI WARRA" },
  { code: "21/16/01/001", lgaId: "21/16", wardId: "21/16/01", name: "TSOHON BIRNIN PRIMARY SCHOOL (UNGUWAR MAGANDA)" },
  { code: "21/16/01/002", lgaId: "21/16", wardId: "21/16/01", name: "MAGANDA PRIMARY SCHOOL (GARKAR MAGANDA)" },
  { code: "21/16/01/003", lgaId: "21/16", wardId: "21/16/01", name: "MAE'E PRIMARY SCHOOL (MAEE)" },
  { code: "21/16/01/004", lgaId: "21/16", wardId: "21/16/01", name: "TUNGAR GWAMNA PRIMARY SCHOOL (TUNGAR GWAMNA)" },
  { code: "21/16/01/005", lgaId: "21/16", wardId: "21/16/01", name: "KURMIN HODO PRIARY SCHOOL (KURMIN HODO MAHUTA)" },
  { code: "21/16/01/006", lgaId: "21/16", wardId: "21/16/01", name: "PAMPAMA PRIMARY SCHOOL (PAMPAMA KWAGWANI)" },
  { code: "21/16/01/007", lgaId: "21/16", wardId: "21/16/01", name: "MARANDO OPEN SPACE (MARANDO)" },
  { code: "21/16/01/008", lgaId: "21/16", wardId: "21/16/01", name: "MAGA PRIMARY SCHOOL (MAGA/ABAGAI)" },
  { code: "21/16/01/009", lgaId: "21/16", wardId: "21/16/01", name: "MAHUTA PRIMARY SCHOOL (MAHUTA)" },
  { code: "21/16/01/010", lgaId: "21/16", wardId: "21/16/01", name: "MAGANDA DISPENSARY (MAGANDA)" },
  { code: "21/16/02/001", lgaId: "21/16", wardId: "21/16/02", name: "DANKOLO PRIMARY SCHOOL ?A (DANKOLO PRIMARY SCHOOL )" },
  { code: "21/16/02/002", lgaId: "21/16", wardId: "21/16/02", name: "UNG. OPEN SPACE (UNG. WADE)" },
  { code: "21/16/02/003", lgaId: "21/16", wardId: "21/16/02", name: "UNGUWAR CHITAU OPEN SPACE (UNGUWAR CHITAU)" },
  { code: "21/16/02/004", lgaId: "21/16", wardId: "21/16/02", name: "DAURA PRIMARY SCHOOL (DAURA)" },
  { code: "21/16/02/005", lgaId: "21/16", wardId: "21/16/02", name: "JADAMO PRIMARY SCHOOL (GARKAR JANDAMO)" },
  { code: "21/16/02/006", lgaId: "21/16", wardId: "21/16/02", name: "AGALE PRIMARY SCHOOL (AGALE)" },
  { code: "21/16/02/007", lgaId: "21/16", wardId: "21/16/02", name: "G.MESA OPEN SPACE (GARKAR MESA)" },
  { code: "21/16/02/008", lgaId: "21/16", wardId: "21/16/02", name: "DANKOLO PRIMARY SCHOOL ?B (DANKOLO PRIMARY SCHOOL )" },
  { code: "21/16/02/009", lgaId: "21/16", wardId: "21/16/02", name: "POLICE OUTPOST" },
  { code: "21/16/02/010", lgaId: "21/16", wardId: "21/16/02", name: "MA'AUNA" },
  { code: "21/16/03/001", lgaId: "21/16", wardId: "21/16/03", name: "DOKA PRIMARY SCHOOL (DOKA)" },
  { code: "21/16/03/002", lgaId: "21/16", wardId: "21/16/03", name: "UNG. MANGA PRIMARY SCHOOL (UNG. MANGA)" },
  { code: "21/16/03/003", lgaId: "21/16", wardId: "21/16/03", name: "RUKUKUJI PRIMARY SCHOOL (RUKURKUJI)" },
  { code: "21/16/03/004", lgaId: "21/16", wardId: "21/16/03", name: "MARI PRIMARY SCHOOL (GARKAR MARI)" },
  { code: "21/16/03/005", lgaId: "21/16", wardId: "21/16/03", name: "OPEN SPACE (GARKAR GUJIYA)" },
  { code: "21/16/03/006", lgaId: "21/16", wardId: "21/16/03", name: "TUNGAN BERE BINDI (TUNGAN BERE DINDI)" },
  { code: "21/16/03/007", lgaId: "21/16", wardId: "21/16/03", name: "BERE PRIMARY SCHOOL (BERE)" },
  { code: "21/16/03/008", lgaId: "21/16", wardId: "21/16/03", name: "P.H.C DOKA" },
  { code: "21/16/04/001", lgaId: "21/16", wardId: "21/16/04", name: "GELWASA PRIMARY SCHOOL (GELWASA)" },
  { code: "21/16/04/002", lgaId: "21/16", wardId: "21/16/04", name: "UNG.AJIYA PRIMARY SCHOOL (UNG, AJIYA)" },
  { code: "21/16/04/003", lgaId: "21/16", wardId: "21/16/04", name: "DUTSEN BIRI PRIMARY SCHOOL (DUTSEN BIRI)" },
  { code: "21/16/04/004", lgaId: "21/16", wardId: "21/16/04", name: "UNGUWAR NABITE (UNGUWAR NABIJE)" },
  { code: "21/16/04/005", lgaId: "21/16", wardId: "21/16/04", name: "UNG. YAMMA" },
  { code: "21/16/04/006", lgaId: "21/16", wardId: "21/16/04", name: "TUDUN WADA (TUDUN WABA)" },
  { code: "21/16/04/007", lgaId: "21/16", wardId: "21/16/04", name: "SAMI YUMU PRIMARY SCHOOL" },
  { code: "21/16/05/001", lgaId: "21/16", wardId: "21/16/05", name: "JANBIRNI PRIMARY SCHOOL (JANBIRNI)" },
  { code: "21/16/05/002", lgaId: "21/16", wardId: "21/16/05", name: "LARABA PRIMARY SCHOOL (LARABA)" },
  { code: "21/16/05/003", lgaId: "21/16", wardId: "21/16/05", name: "KWAGWANO PRIMARY SCHOOL (KWAGWANO)" },
  { code: "21/16/05/004", lgaId: "21/16", wardId: "21/16/05", name: "GWANJA PRIMARY SCHOOL (GWANJA)" },
  { code: "21/16/05/005", lgaId: "21/16", wardId: "21/16/05", name: "UNG. GISHIRI PRIMARY SCHOOL (UNG. GISHIRI)" },
  { code: "21/16/05/006", lgaId: "21/16", wardId: "21/16/05", name: "SANGANGAN PRIMARY SCHOOL (SANGANGA)" },
  { code: "21/16/05/007", lgaId: "21/16", wardId: "21/16/05", name: "WANGACHI PRIMARY SCHOOL (WANGACHI)" },
  { code: "21/16/05/008", lgaId: "21/16", wardId: "21/16/05", name: "UNGUWAR WADE" },
  { code: "21/16/05/009", lgaId: "21/16", wardId: "21/16/05", name: "SABON GARIN ISAH PRIMARY SCHOOL" },
  { code: "21/16/05/010", lgaId: "21/16", wardId: "21/16/05", name: "KANGO PRIMARY SCHOOL" },
  { code: "21/16/05/011", lgaId: "21/16", wardId: "21/16/05", name: "UNGUWAN KURE DISPENSARY" },
  { code: "21/16/06/001", lgaId: "21/16", wardId: "21/16/06", name: "SIKOKA PRIMARY SCHOOL (SIKOKA)" },
  { code: "21/16/06/002", lgaId: "21/16", wardId: "21/16/06", name: "MAZA MAZA PRIMARY SCHOOL (MAZA MAZA)" },
  { code: "21/16/06/003", lgaId: "21/16", wardId: "21/16/06", name: "UNG. BAYO DISPENSARY (UNG. BAYO)" },
  { code: "21/16/06/004", lgaId: "21/16", wardId: "21/16/06", name: "UNG. WANAHE PRIMARY SCHOOL (UNG. WANAHE)" },
  { code: "21/16/06/005", lgaId: "21/16", wardId: "21/16/06", name: "DUNHU BAIDU PRIMARY SCHOOL (DUNHU BAIDU)" },
  { code: "21/16/06/006", lgaId: "21/16", wardId: "21/16/06", name: "JONGA PRIMARY SCHOOL (JONGA)" },
  { code: "21/16/06/007", lgaId: "21/16", wardId: "21/16/06", name: "KAGETA PRIMARY SCHOOL" },
  { code: "21/16/07/001", lgaId: "21/16", wardId: "21/16/07", name: "MAKUKU PRIMARY SCHOOL (MAKUKU)" },
  { code: "21/16/07/002", lgaId: "21/16", wardId: "21/16/07", name: "IKOBI/BONDO PRIMARY SCHOOL (IKOBI/BONDO)" },
  { code: "21/16/07/003", lgaId: "21/16", wardId: "21/16/07", name: "DOKAN KAMBARI PRIMARY SCHOOL (DOKAN KAMBARI)" },
  { code: "21/16/07/004", lgaId: "21/16", wardId: "21/16/07", name: "JAN DUTSE PRIMARY SCHOOL (JAN DUTSE)" },
  { code: "21/16/07/005", lgaId: "21/16", wardId: "21/16/07", name: "BABURA PRIMARY SCHOOL (BABURA)" },
  { code: "21/16/07/006", lgaId: "21/16", wardId: "21/16/07", name: "USARA (USALA)" },
  { code: "21/16/07/007", lgaId: "21/16", wardId: "21/16/07", name: "OPEN SPACE (SHADADI)" },
  { code: "21/16/07/008", lgaId: "21/16", wardId: "21/16/07", name: "MALOLO PRIMARY SCHOOL (MALOLO)" },
  { code: "21/16/07/009", lgaId: "21/16", wardId: "21/16/07", name: "MA'AUNA MAKUKU" },
  { code: "21/16/08/001", lgaId: "21/16", wardId: "21/16/08", name: "SAKABA PRIMARY SCHOOL (MARARRABAN DANKOLO)" },
  { code: "21/16/08/002", lgaId: "21/16", wardId: "21/16/08", name: "MAZARKO PRIMARY SCHOOL (MAZALKO)" },
  { code: "21/16/08/003", lgaId: "21/16", wardId: "21/16/08", name: "KADANHO PRIMARY SCHOOL (KADANHO)" },
  { code: "21/16/08/004", lgaId: "21/16", wardId: "21/16/08", name: "TIKAWA PRIMARY SCHOOL (TIKAWA)" },
  { code: "21/16/08/005", lgaId: "21/16", wardId: "21/16/08", name: "OPEN SPACE (KATUNTUN)" },
  { code: "21/16/08/006", lgaId: "21/16", wardId: "21/16/08", name: "UNG. DISPENSARY (UNG. ZAMA)" },
  { code: "21/16/08/007", lgaId: "21/16", wardId: "21/16/08", name: "BAZAMA PRIMARY SCHOOL (BAZAMA)" },
  { code: "21/16/08/008", lgaId: "21/16", wardId: "21/16/08", name: "OPEN SPACE (UNG. MADI)" },
  { code: "21/16/08/009", lgaId: "21/16", wardId: "21/16/08", name: "P.H.C SAKABA" },
  { code: "21/16/09/001", lgaId: "21/16", wardId: "21/16/09", name: "NASHIYA PRIMARY SCHOOL (NASHIYA)" },
  { code: "21/16/09/002", lgaId: "21/16", wardId: "21/16/09", name: "OPEN SPACE (TUDUN KUKA)" },
  { code: "21/16/09/003", lgaId: "21/16", wardId: "21/16/09", name: "OPEN SPACE (UNG.MAIDAMMA)" },
  { code: "21/16/09/004", lgaId: "21/16", wardId: "21/16/09", name: "LINZAMIYYA PRIMARY SCHOOL (DAN MAJE)" },
  { code: "21/16/09/005", lgaId: "21/16", wardId: "21/16/09", name: "OPEN SPACE (UNG. FADA)" },
  { code: "21/16/09/006", lgaId: "21/16", wardId: "21/16/09", name: "OPEN SPACE (UNG. SARI)" },
  { code: "21/16/09/007", lgaId: "21/16", wardId: "21/16/09", name: "ISLAMIYYA PRIMARY SCHOOL (UNG. NAMADINA)" },
  { code: "21/16/09/008", lgaId: "21/16", wardId: "21/16/09", name: "NASHIYA PRIMARY SCHOOL (GARKAR LIMAN)" },
  { code: "21/16/09/009", lgaId: "21/16", wardId: "21/16/09", name: "OPEN SPACE (YANTURMI)" },
  { code: "21/16/09/010", lgaId: "21/16", wardId: "21/16/09", name: "NASHIYA MATERNITY HOME" },
  { code: "21/16/09/011", lgaId: "21/16", wardId: "21/16/09", name: "FANFON MANU GWALLE" },
  { code: "21/16/09/012", lgaId: "21/16", wardId: "21/16/09", name: "ALIYU JABO ASAS PRIMARY SCHOOL" },
  { code: "21/16/09/013", lgaId: "21/16", wardId: "21/16/09", name: "FANFON ALKALI SANI" },
  { code: "21/16/10/001", lgaId: "21/16", wardId: "21/16/10", name: "AYUBA DANBAUCHI PRIMSRY SCHOOL (UNG. TATTA)" },
  { code: "21/16/10/002", lgaId: "21/16", wardId: "21/16/10", name: "OPEN SPACE (GARKAR ALH. DANTATA)" },
  { code: "21/16/10/003", lgaId: "21/16", wardId: "21/16/10", name: "L.G SECRETARIAT (SAFIYO)" },
  { code: "21/16/10/004", lgaId: "21/16", wardId: "21/16/10", name: "ANEME PRIMARY SCHOOL (ANEME)" },
  { code: "21/16/10/005", lgaId: "21/16", wardId: "21/16/10", name: "OPEN SPACE (UNG.SALIHU BURODO)" },
  { code: "21/16/10/006", lgaId: "21/16", wardId: "21/16/10", name: "OPEN SPACE (UNG. MAGAWATA)" },
  { code: "21/16/10/007", lgaId: "21/16", wardId: "21/16/10", name: "OPEN SPACE (UNG. DANTARO)" },
  { code: "21/16/10/008", lgaId: "21/16", wardId: "21/16/10", name: "OPEN SPACE (UNG. MALLAM BELLO)" },
  { code: "21/16/10/009", lgaId: "21/16", wardId: "21/16/10", name: "FANFON TANA" },
  { code: "21/16/10/010", lgaId: "21/16", wardId: "21/16/10", name: "FANFON KUYAMA" },
  { code: "21/16/10/011", lgaId: "21/16", wardId: "21/16/10", name: "G.R.A DIRI" },
  { code: "21/16/10/012", lgaId: "21/16", wardId: "21/16/10", name: "FANFON KASUWAR GARI" },
  { code: "21/16/10/013", lgaId: "21/16", wardId: "21/16/10", name: "P.H.C FADA" },
  { code: "21/16/10/014", lgaId: "21/16", wardId: "21/16/10", name: "FANFON ALH. MALAM" },
  { code: "21/17/01/001", lgaId: "21/17", wardId: "21/17/01", name: "ATUWO PRIMARY SCHOOL (MARINA'A' G/HAKIMI)" },
  { code: "21/17/01/002", lgaId: "21/17", wardId: "21/17/01", name: "DISPENSARY ATUWO (MARINA'B' G/NOMA)" },
  { code: "21/17/01/003", lgaId: "21/17", wardId: "21/17/01", name: "OPEN SPACE (DANDIJE G/HAKIMI)" },
  { code: "21/17/01/004", lgaId: "21/17", wardId: "21/17/01", name: "OPEN SPACE (DIKKO GAJERE G/HAKIMI)" },
  { code: "21/17/01/005", lgaId: "21/17", wardId: "21/17/01", name: "PRIMARY SCHOOL KYASTU (KYASTU 'A' G/HAKIMI)" },
  { code: "21/17/01/006", lgaId: "21/17", wardId: "21/17/01", name: "DISPENSARY KYASTU (KYASTU 'B' G/HAKIMI)" },
  { code: "21/17/01/007", lgaId: "21/17", wardId: "21/17/01", name: "PRIMARY SCHOOL KISIRA (KISIRA G/HAKIMI)" },
  { code: "21/17/01/008", lgaId: "21/17", wardId: "21/17/01", name: "PRIMARY SCHOOL LIKWA (LIKWA G/HAKIMI)" },
  { code: "21/17/02/001", lgaId: "21/17", wardId: "21/17/02", name: "PRIMARY SCHOOL BANDAKWAI (BANDAKWAI G/HAKIMI)" },
  { code: "21/17/02/002", lgaId: "21/17", wardId: "21/17/02", name: "PRIMARY SCHOOL BINUWA (BINWA)" },
  { code: "21/17/02/003", lgaId: "21/17", wardId: "21/17/02", name: "PRIMARYSCHOOL BUKUNJI (BUKUNJI)" },
  { code: "21/17/02/004", lgaId: "21/17", wardId: "21/17/02", name: "PRIMARY SCHOOL GEBBE (GARKAR SARKI GEBBI)" },
  { code: "21/17/02/005", lgaId: "21/17", wardId: "21/17/02", name: "PRIMARY SCHOOL KALKAMI (KALKAMI G/LIMAN)" },
  { code: "21/17/02/006", lgaId: "21/17", wardId: "21/17/02", name: "PRIMARY SCHOOL KASOSHI (KASOCHI G/NOMA)" },
  { code: "21/17/02/007", lgaId: "21/17", wardId: "21/17/02", name: "PRIMARY SCHOOL MAGON AUTA (MAGON AUTA)" },
  { code: "21/17/02/008", lgaId: "21/17", wardId: "21/17/02", name: "OPEN SPACE (SARKAWA G/NOMA)" },
  { code: "21/17/02/009", lgaId: "21/17", wardId: "21/17/02", name: "PRIMARY SCHOOL SHABANDAN (SHABANDAN G/SAIDU)" },
  { code: "21/17/02/010", lgaId: "21/17", wardId: "21/17/02", name: "DISPENSARY TUNG. TSAMIYA (TUNG. TSAMIYA G/NOMA)" },
  { code: "21/17/02/011", lgaId: "21/17", wardId: "21/17/02", name: "OPEN SPACE (TUNGA MAIKIDI G/HAKIMI)" },
  { code: "21/17/02/012", lgaId: "21/17", wardId: "21/17/02", name: "AREA COURT GEBE" },
  { code: "21/17/02/013", lgaId: "21/17", wardId: "21/17/02", name: "GDSS GEBE" },
  { code: "21/17/02/014", lgaId: "21/17", wardId: "21/17/02", name: "PRIMARY SCHOOL 2 GEBE" },
  { code: "21/17/02/015", lgaId: "21/17", wardId: "21/17/02", name: "OPEN SPACE GARKAR SARKIN GEBE" },
  { code: "21/17/02/016", lgaId: "21/17", wardId: "21/17/02", name: "DISPENSARY DABE" },
  { code: "21/17/02/017", lgaId: "21/17", wardId: "21/17/02", name: "OPEN SPACE NEAR BOREHOLE, SAMA DUBI" },
  { code: "21/17/02/018", lgaId: "21/17", wardId: "21/17/02", name: "OPEN SPACE BATA RATAYA" },
  { code: "21/17/02/019", lgaId: "21/17", wardId: "21/17/02", name: "OPEN SPACE MARKET SHABANDAN" },
  { code: "21/17/02/020", lgaId: "21/17", wardId: "21/17/02", name: "OPEN SPACE TUDUN WADA SHANBANDAN" },
  { code: "21/17/03/001", lgaId: "21/17", wardId: "21/17/03", name: "DISPENSARY RAHA (DUGU RAHA G/HAKIMI 'A')" },
  { code: "21/17/03/002", lgaId: "21/17", wardId: "21/17/03", name: "PRIMARY SCHOOL RAHA (DUGU RAHA G/HAKIMI 'B')" },
  { code: "21/17/03/003", lgaId: "21/17", wardId: "21/17/03", name: "PRIMARY SCHOOL DUGU TSOHO (DUGU TSOHO PRIMARY SCHOOL)" },
  { code: "21/17/03/004", lgaId: "21/17", wardId: "21/17/03", name: "DISPENSARY DUGU TSOHO (DUGU TSOHO PRIMARY SCHOOL)" },
  { code: "21/17/03/005", lgaId: "21/17", wardId: "21/17/03", name: "OPEN SPACE (KALGO G/HAKIMI)" },
  { code: "21/17/03/006", lgaId: "21/17", wardId: "21/17/03", name: "PRIMARY SCHOOL KIYAFA (KIYAFA /GHAKIMI)" },
  { code: "21/17/03/007", lgaId: "21/17", wardId: "21/17/03", name: "SECONDARY SCHOOL TUDUN FAILA (DUDUN FAILA G/HAKIMI)" },
  { code: "21/17/03/008", lgaId: "21/17", wardId: "21/17/03", name: "PRIMARY SCHOOL TUNGAR BUNSURU (TUNGAR BUNSURU G/HAKIMI)" },
  { code: "21/17/03/009", lgaId: "21/17", wardId: "21/17/03", name: "PRIMARY SCHOOL TUNGAR NOMA (TUNGAR NOMA G/HAKIMI)" },
  { code: "21/17/03/010", lgaId: "21/17", wardId: "21/17/03", name: "PRIMARY SCHOOL TUNGAR TSAMIYA (TUNGAR TSAMIYA G/HAKIMI)" },
  { code: "21/17/03/011", lgaId: "21/17", wardId: "21/17/03", name: "OPEN SPACE (UMAMI G/HAKIMI)" },
  { code: "21/17/03/012", lgaId: "21/17", wardId: "21/17/03", name: "OPEN SPACE (ZARIYAWA G/HAKIMI)" },
  { code: "21/17/03/013", lgaId: "21/17", wardId: "21/17/03", name: "DISPENSARY RAHA( DUGU/RAHA G/HAKIMI 'A')" },
  { code: "21/17/03/014", lgaId: "21/17", wardId: "21/17/03", name: "PRI. SCH. RAHA D/RAHA G/HAKIMI 'B'" },
  { code: "21/17/03/015", lgaId: "21/17", wardId: "21/17/03", name: "PRI. SCH. RAHA (D/RAHA G/HAKIMI 'B')" },
  { code: "21/17/03/016", lgaId: "21/17", wardId: "21/17/03", name: "PRI. TSOHO PRI. SCH. A I" },
  { code: "21/17/03/017", lgaId: "21/17", wardId: "21/17/03", name: "PRI. SCH. D/TSOHO D/TSOHO PRI. SCH. AII" },
  { code: "21/17/03/018", lgaId: "21/17", wardId: "21/17/03", name: "PRI. SCH. 'A'" },
  { code: "21/17/03/019", lgaId: "21/17", wardId: "21/17/03", name: "T/FAILA G/HAKIMI 'A'" },
  { code: "21/17/03/020", lgaId: "21/17", wardId: "21/17/03", name: "PRI. SCH. T/TSAMIYA G/HAKIMI 'A'" },
  { code: "21/17/04/001", lgaId: "21/17", wardId: "21/17/04", name: "PRIMARY SCHOOL GURWO (GURWO G/GALADIMA)" },
  { code: "21/17/04/002", lgaId: "21/17", wardId: "21/17/04", name: "PRIMARY SCHOOL INUGU (INUGU PRIMARY SCHOOL)" },
  { code: "21/17/04/003", lgaId: "21/17", wardId: "21/17/04", name: "PRIMARY SCHOOL JARGABA (JARGABA G/HAKIMI)" },
  { code: "21/17/04/004", lgaId: "21/17", wardId: "21/17/04", name: "DISPENSARY KAWARA (KAWARA G/HAKIMI)" },
  { code: "21/17/04/005", lgaId: "21/17", wardId: "21/17/04", name: "PRIMARY SCHOOL KAWARA (KAWARA U/TSAMIYA)" },
  { code: "21/17/04/006", lgaId: "21/17", wardId: "21/17/04", name: "PRIMARY SCHOOL KWANJI (KWANJI G/ NOMA)" },
  { code: "21/17/04/007", lgaId: "21/17", wardId: "21/17/04", name: "PRIMARY SCHOOL KAIWA (KAIWA G/HAKIMI)" },
  { code: "21/17/04/008", lgaId: "21/17", wardId: "21/17/04", name: "PRIMARY SCHOOL SARGO (SARGO G/HAKIMI)" },
  { code: "21/17/04/009", lgaId: "21/17", wardId: "21/17/04", name: "PRIMARY SCHOOL T/LAILA (T/LAILA 'A')" },
  { code: "21/17/04/010", lgaId: "21/17", wardId: "21/17/04", name: "OPEN SPACE TAKALAFIYA (TAKALAFIYA)" },
  { code: "21/17/04/011", lgaId: "21/17", wardId: "21/17/04", name: "NIZZAMIYA PRI. SCH. KAWARA" },
  { code: "21/17/04/012", lgaId: "21/17", wardId: "21/17/04", name: "OPEN SPACE KILMAU MARKET" },
  { code: "21/17/04/013", lgaId: "21/17", wardId: "21/17/04", name: "OPEN SPACE WASADA KWARYA MARKET" },
  { code: "21/17/04/014", lgaId: "21/17", wardId: "21/17/04", name: "OPEN SPACE TUNGAR MALAN" },
  { code: "21/17/05/001", lgaId: "21/17", wardId: "21/17/05", name: "DISPENSARY RAFIN KIRYA (RAFIN KIRYA G/ HAKIMI)" },
  { code: "21/17/05/002", lgaId: "21/17", wardId: "21/17/05", name: "PRIMARY SCHOOL RAFIN KIRYA (RAFIN KIRYA G/HAKIMI)" },
  { code: "21/17/05/003", lgaId: "21/17", wardId: "21/17/05", name: "DISPENSARY TAFKI TARA (TAFKI TARA G/HAKIMI 'A')" },
  { code: "21/17/05/004", lgaId: "21/17", wardId: "21/17/05", name: "PRIMARYSCHOOL TAFKI TARA (TAFKI TARA 'B')" },
  { code: "21/17/05/005", lgaId: "21/17", wardId: "21/17/05", name: "PRIMARY SCHOOL KERI (KERI G/HAKIMI)" },
  { code: "21/17/05/006", lgaId: "21/17", wardId: "21/17/05", name: "PRIMARY SCHOOL WAIWAYI (WAIWAYI G/HAKIMI)" },
  { code: "21/17/05/007", lgaId: "21/17", wardId: "21/17/05", name: "SABON GARIN BALA G/HAKIMI OPEN SPACE (SABON GARIN BALA)" },
  { code: "21/17/05/008", lgaId: "21/17", wardId: "21/17/05", name: "PRIMARY SCHOOL SANGARA (SANGARA)" },
  { code: "21/17/05/009", lgaId: "21/17", wardId: "21/17/05", name: "PRI. SCH. RAFIN KIRYA" },
  { code: "21/17/05/010", lgaId: "21/17", wardId: "21/17/05", name: "TAFKI TARA DISPENSARY" },
  { code: "21/17/05/011", lgaId: "21/17", wardId: "21/17/05", name: "PRI. SCH. WAIWAYI II" },
  { code: "21/17/06/001", lgaId: "21/17", wardId: "21/17/06", name: "ARABU LAFIYA OPEN SPACE (ARABU LAFIYA)" },
  { code: "21/17/06/002", lgaId: "21/17", wardId: "21/17/06", name: "DISPENSARY BAKIN TURU (BAKIN TURU 'A')" },
  { code: "21/17/06/003", lgaId: "21/17", wardId: "21/17/06", name: "BAGARUWA OPEN SPACE (BAGARUWA 'A')" },
  { code: "21/17/06/004", lgaId: "21/17", wardId: "21/17/06", name: "PRIMARY SCHOOL DALA (DALA 'A')" },
  { code: "21/17/06/005", lgaId: "21/17", wardId: "21/17/06", name: "DISPENSARY TORO ( TORO)" },
  { code: "21/17/06/006", lgaId: "21/17", wardId: "21/17/06", name: "PRIMARY SCHOOL GOLONGO (GOLONGO G/HAKIMI 'A')" },
  { code: "21/17/06/007", lgaId: "21/17", wardId: "21/17/06", name: "DISPENSARY GOLONGO (GOLONGO 'B')" },
  { code: "21/17/06/008", lgaId: "21/17", wardId: "21/17/06", name: "PRIMARY SCHOOL HUNDEJI (HUNDEJI 'A')" },
  { code: "21/17/06/009", lgaId: "21/17", wardId: "21/17/06", name: "PRIMARY SCHOOL SAKACE (SAKACE G/HAKIMI 'A')" },
  { code: "21/17/06/010", lgaId: "21/17", wardId: "21/17/06", name: "PRIMARY SCHOOL TUNGAR MA'AJI (T. MA'AJI)" },
  { code: "21/17/06/011", lgaId: "21/17", wardId: "21/17/06", name: "PRIMARY SCHOOL TUNGAR TANKARI (T. TANKARI)" },
  { code: "21/17/06/012", lgaId: "21/17", wardId: "21/17/06", name: "PRIMARY SCHOOL TUNGAR FARI (T. FARI)" },
  { code: "21/17/06/013", lgaId: "21/17", wardId: "21/17/06", name: "PRIMARY SCHOOL WADATA (WADATA)" },
  { code: "21/17/06/014", lgaId: "21/17", wardId: "21/17/06", name: "GIDAN RUWA, BAKIN TURU" },
  { code: "21/17/06/015", lgaId: "21/17", wardId: "21/17/06", name: "PRI. SCH. DALA (DALA 'A') I" },
  { code: "21/17/06/016", lgaId: "21/17", wardId: "21/17/06", name: "GIDAN SHINKAFA" },
  { code: "21/17/06/017", lgaId: "21/17", wardId: "21/17/06", name: "PRI. SCH. GOLONGO (GOLONGO G/HAKIMI A)" },
  { code: "21/17/06/018", lgaId: "21/17", wardId: "21/17/06", name: "DISPENSARY GOLONGO (GOLONGO B) I" },
  { code: "21/17/06/019", lgaId: "21/17", wardId: "21/17/06", name: "PRI. SCH. HUNDEJI (HUNDEJI B) DISPEN." },
  { code: "21/17/06/020", lgaId: "21/17", wardId: "21/17/06", name: "OPEN SPACE PRI. SCH. SAKACE G/HAKIMI" },
  { code: "21/17/06/021", lgaId: "21/17", wardId: "21/17/06", name: "OPEN SPACE PRI. SCH. WADATA" },
  { code: "21/17/07/001", lgaId: "21/17", wardId: "21/17/07", name: "LINZAMIYYA PRIMARY SCHOOL GIRON MASA (GIRON MASA G/NOMA 'A')" },
  { code: "21/17/07/002", lgaId: "21/17", wardId: "21/17/07", name: "PRIMARY SCHOOL GIRON MASA (GIRON MASA 'B')" },
  { code: "21/17/07/003", lgaId: "21/17", wardId: "21/17/07", name: "DISPENSARY KESSAN (KESSAN G/HAKIMI)" },
  { code: "21/17/07/004", lgaId: "21/17", wardId: "21/17/07", name: "PRIMARY SCHOOL KWAKUTE (NASSARAWA T/KWAKUTE)" },
  { code: "21/17/07/005", lgaId: "21/17", wardId: "21/17/07", name: "PRIMARY SCHOOL NASSARAWA (NASSARAWA 'A')" },
  { code: "21/17/07/006", lgaId: "21/17", wardId: "21/17/07", name: "PRIMARY SCHOOL SAWASHI (SAWASHI PRIMARY SCHOOL 'A')" },
  { code: "21/17/07/007", lgaId: "21/17", wardId: "21/17/07", name: "PRIMARY SCHOOL SANTE (SANTE G/HAKIMI)" },
  { code: "21/17/07/008", lgaId: "21/17", wardId: "21/17/07", name: "OPEN SPACE TUNG. GALADIMA (TUNG. GALADIMA)" },
  { code: "21/17/07/009", lgaId: "21/17", wardId: "21/17/07", name: "LIZAMIYA PRI SCH. G/MASA (G/MASA)" },
  { code: "21/17/07/010", lgaId: "21/17", wardId: "21/17/07", name: "PRI. SCH. GIRON MASA (G/MASA B) C" },
  { code: "21/17/07/011", lgaId: "21/17", wardId: "21/17/07", name: "PRI. SCH. GIRON MASA (G/MASA B) D" },
  { code: "21/17/07/012", lgaId: "21/17", wardId: "21/17/07", name: "PRI. SCH. KWAKUTA (NASARAWA T/KWAKUTA)" },
  { code: "21/17/07/013", lgaId: "21/17", wardId: "21/17/07", name: "PRI. SCH. NASARAWA (NASARAWA 'A') B" },
  { code: "21/17/07/014", lgaId: "21/17", wardId: "21/17/07", name: "PRI. SCH. SAWASHI (SAWASHI PRI. SCH.) I" },
  { code: "21/17/07/015", lgaId: "21/17", wardId: "21/17/07", name: "PRI. SCH. SAWASHI (SAWASHI PRI. SCH.) II" },
  { code: "21/17/08/001", lgaId: "21/17", wardId: "21/17/08", name: "PRIMARY SCHOOL GANWO (GANWO B. KASUWA 'A')" },
  { code: "21/17/08/002", lgaId: "21/17", wardId: "21/17/08", name: "WAWA GIDAN HAKIMI OPEN SPACE (WAWA G. HAKIMI)" },
  { code: "21/17/08/003", lgaId: "21/17", wardId: "21/17/08", name: "PRIMARY SCHOOL KUBAI (KUBAI B. KASUWA 'A')" },
  { code: "21/17/08/004", lgaId: "21/17", wardId: "21/17/08", name: "PRIMARY SCHOOL SHANGA (SHANGA KWAKUTE 'A')" },
  { code: "21/17/08/005", lgaId: "21/17", wardId: "21/17/08", name: "SECONDARY SCHOOL SHANGA (SHANGA U/MAGAJI 'A')" },
  { code: "21/17/08/006", lgaId: "21/17", wardId: "21/17/08", name: "PRIMARY SCHOOL T/FANA (T. FANA G/HAKIMI 'A')" },
  { code: "21/17/08/007", lgaId: "21/17", wardId: "21/17/08", name: "DISPENSARY T/FANA (T. FANA G/HAKIMI 'B')" },
  { code: "21/17/08/008", lgaId: "21/17", wardId: "21/17/08", name: "PRIMARY SCHOOL T/MAKERA (T. MAKERA G/HAKIMI 'B')" },
  { code: "21/17/08/009", lgaId: "21/17", wardId: "21/17/08", name: "PRI. SCH. GANWO( BAKIN KASUWA 'B')" },
  { code: "21/17/08/010", lgaId: "21/17", wardId: "21/17/08", name: "PRIMARY HEALTH CARE (SHANGA KWAKUTE 'B')" },
  { code: "21/17/08/011", lgaId: "21/17", wardId: "21/17/08", name: "WOMEN DEVELOPMENT CENTRE (S/KWAKUTE 'A')" },
  { code: "21/17/08/012", lgaId: "21/17", wardId: "21/17/08", name: "SEC. SCH. SHANGA (S/U/MAGAJI 'B')" },
  { code: "21/17/08/013", lgaId: "21/17", wardId: "21/17/08", name: "OPEN SPACE WATER TANK UNGUWAR BAGADAZA (S/U/MAGAJI 'A')" },
  { code: "21/17/08/014", lgaId: "21/17", wardId: "21/17/08", name: "PRI. SCH. T/FANA/T/FANA G/HAKIMI 'A'" },
  { code: "21/17/08/015", lgaId: "21/17", wardId: "21/17/08", name: "DISPENSARY T/FANA T/FANA G/HAKIMI 'B' C" },
  { code: "21/17/09/001", lgaId: "21/17", wardId: "21/17/09", name: "DAN ZUGU GARBA OPEN SPACE (DAN ZUGU GARBA G/HAKIMI 'A')" },
  { code: "21/17/09/002", lgaId: "21/17", wardId: "21/17/09", name: "PRIMARY SCHOOL DAN ZUGU JAFARU (DAN ZUGU JA'AFARU/GHAKIMI 'B')" },
  { code: "21/17/09/003", lgaId: "21/17", wardId: "21/17/09", name: "PRIMARYSCHOOL TAKWAREN SANDA (TAKWARE G/SANDA 'A')" },
  { code: "21/17/09/004", lgaId: "21/17", wardId: "21/17/09", name: "PRIMARY SCHOOL TAKWAREN FADA (TAKWARE/FADA 'A')" },
  { code: "21/17/09/005", lgaId: "21/17", wardId: "21/17/09", name: "TUNGAR YAHAYA OPEN SPACE (T/YAHAYA G/HAKIMI)" },
  { code: "21/17/09/006", lgaId: "21/17", wardId: "21/17/09", name: "PRIMARY SCHOOL T/GIWA (T/GIWA PRIMARY SCHOOL 'A')" },
  { code: "21/17/09/007", lgaId: "21/17", wardId: "21/17/09", name: "PRIMARY SCHOOL T/NOMA (T/NOMA G/HAKIMI)" },
  { code: "21/17/09/008", lgaId: "21/17", wardId: "21/17/09", name: "KANGI G/HAKIMI OPEN SPACE (KANGI G/HAKIMI)" },
  { code: "21/17/09/009", lgaId: "21/17", wardId: "21/17/09", name: "S/GARI OPEN SPACE (S/GARI G/HAKIMI)" },
  { code: "21/17/09/010", lgaId: "21/17", wardId: "21/17/09", name: "DANZUGU JAFARU PRI. SCH. 2" },
  { code: "21/17/09/011", lgaId: "21/17", wardId: "21/17/09", name: "NIZZAMIYYA PRI. SCH." },
  { code: "21/17/09/012", lgaId: "21/17", wardId: "21/17/09", name: "TAKWARE PRI. SCH. 2" },
  { code: "21/17/09/013", lgaId: "21/17", wardId: "21/17/09", name: "T/GIWA PRI. SCH. 2" },
  { code: "21/17/09/014", lgaId: "21/17", wardId: "21/17/09", name: "TUNGAR NOMA PRI. SCH. II" },
  { code: "21/17/10/001", lgaId: "21/17", wardId: "21/17/10", name: "PRIMARY SCHOOL BALEWA (BELAWA G/HAKIMI)" },
  { code: "21/17/10/002", lgaId: "21/17", wardId: "21/17/10", name: "PRIMARY SCHOOL HORI GARI (HORI GARI G/HAKIMI)" },
  { code: "21/17/10/003", lgaId: "21/17", wardId: "21/17/10", name: "PRIMARY SCHOOL YARBESSE (G/HAKIMI YARBESSE 'A')" },
  { code: "21/17/10/004", lgaId: "21/17", wardId: "21/17/10", name: "DISPENSARY YARBESSE (YARBESSE UNG. MAGAJI )" },
  { code: "21/17/10/005", lgaId: "21/17", wardId: "21/17/10", name: "ZUGUN TANE OPEN SPACE (ZUGUTARE G/HAKIMI)" },
  { code: "21/17/10/006", lgaId: "21/17", wardId: "21/17/10", name: "DISPENSARY YARBESSE (YARBESSE U/MAGAJI) 2" },
  { code: "21/18/01/001", lgaId: "21/18", wardId: "21/18/01", name: "VETENARY CLINIC (ALJANNARE K/FADA)" },
  { code: "21/18/01/002", lgaId: "21/18", wardId: "21/18/01", name: "ALJANNARE MAKARANTA" },
  { code: "21/18/01/003", lgaId: "21/18", wardId: "21/18/01", name: "TSOHON FILIN BAGABADI (G/HAKIMI BAGABA)" },
  { code: "21/18/01/004", lgaId: "21/18", wardId: "21/18/01", name: "BAGONI PRIMARY SCHOOL (BAGONI G/HAKIMI)" },
  { code: "21/18/01/005", lgaId: "21/18", wardId: "21/18/01", name: "FILIN CIWA (CIWA G/HAKIMI)" },
  { code: "21/18/01/006", lgaId: "21/18", wardId: "21/18/01", name: "JUROKI PRIMARY SCHOOL (JUROKI)" },
  { code: "21/18/01/007", lgaId: "21/18", wardId: "21/18/01", name: "KABE PRIMARY SCHOOL (G/HAKIMI KABE)" },
  { code: "21/18/01/008", lgaId: "21/18", wardId: "21/18/01", name: "NASARAWA PRIMARY SCHOOL (G/HAKIMI NASARAWA)" },
  { code: "21/18/01/009", lgaId: "21/18", wardId: "21/18/01", name: "SULGURU PRIMARY SCHOOL (G/HAKIMI SULGURU)" },
  { code: "21/18/01/010", lgaId: "21/18", wardId: "21/18/01", name: "TSOHON FILI TANKWASARE (G/HAKIMI TAKWAS)" },
  { code: "21/18/01/011", lgaId: "21/18", wardId: "21/18/01", name: "T/AUDU PRIMARY SCHOOL (T/AUDU BAZAMARME)" },
  { code: "21/18/01/012", lgaId: "21/18", wardId: "21/18/01", name: "T/ALHAJI PRIMARY SCHOOL (G/HAKIMI ALHAJI)" },
  { code: "21/18/01/013", lgaId: "21/18", wardId: "21/18/01", name: "T/GERO PRIMARY SCHOOL (G/HAKIMI T/GERO)" },
  { code: "21/18/01/014", lgaId: "21/18", wardId: "21/18/01", name: "T/HAKIMI IBRAHIM PRIMARY SCHOOL (G/HAKIMI IBRAHIM)" },
  { code: "21/18/01/015", lgaId: "21/18", wardId: "21/18/01", name: "T/ABDULMUMINI PRIMARY SCHOOL (T/ABDULMUMINI)" },
  { code: "21/18/01/016", lgaId: "21/18", wardId: "21/18/01", name: "K/FANA PRIMARY SCHOOL (K/FANA ALJANNARE)" },
  { code: "21/18/01/017", lgaId: "21/18", wardId: "21/18/01", name: "K/FANA PRIMARY SCHOOL (K/FANA )" },
  { code: "21/18/01/018", lgaId: "21/18", wardId: "21/18/01", name: "ALJANNARE KOFAR FANA" },
  { code: "21/18/01/019", lgaId: "21/18", wardId: "21/18/01", name: "ALJANNARE TSOHUWAR ASIBITI" },
  { code: "21/18/01/020", lgaId: "21/18", wardId: "21/18/01", name: "ALJANNARE PRIMARY SCHOOL STAFF QUARTERS" },
  { code: "21/18/01/021", lgaId: "21/18", wardId: "21/18/01", name: "ALJANNARE KOFAR FANA GIDAN RUWA" },
  { code: "21/18/01/022", lgaId: "21/18", wardId: "21/18/01", name: "KOFAR FANA MAYANKA" },
  { code: "21/18/01/023", lgaId: "21/18", wardId: "21/18/01", name: "TUNGAR AUDU DISPENSARY" },
  { code: "21/18/01/024", lgaId: "21/18", wardId: "21/18/01", name: "TUNGAR ALHAJI CLINIC" },
  { code: "21/18/02/001", lgaId: "21/18", wardId: "21/18/02", name: "MAKARANTA BANDAN (G/HAKIMI)" },
  { code: "21/18/02/002", lgaId: "21/18", wardId: "21/18/02", name: "BAANDAN PRIMARY SCHOOL (K/FADA)" },
  { code: "21/18/02/003", lgaId: "21/18", wardId: "21/18/02", name: "BARBAREJON PRIMARY SCHOOL (BARBAREJON BANDAN)" },
  { code: "21/18/02/004", lgaId: "21/18", wardId: "21/18/02", name: "DOLEN BANDAN PRIMARY SCHOOL (G/HAKIMI)" },
  { code: "21/18/02/005", lgaId: "21/18", wardId: "21/18/02", name: "T/DOLENKWANDAGE PRIMARY SCHOOL (G/HAKIMI)" },
  { code: "21/18/02/006", lgaId: "21/18", wardId: "21/18/02", name: "GAWASA BANDAN PRIMARY SCHOOL (G/HAKIMI)" },
  { code: "21/18/02/007", lgaId: "21/18", wardId: "21/18/02", name: "G S S TINDIFAI (KALA TINDIFAI)" },
  { code: "21/18/02/008", lgaId: "21/18", wardId: "21/18/02", name: "MATANKARI PRIMARY SCHOOL (G/HAKIMI)" },
  { code: "21/18/02/009", lgaId: "21/18", wardId: "21/18/02", name: "SAKA PRIMARY SCHOOL (G/HAKIMI)" },
  { code: "21/18/02/010", lgaId: "21/18", wardId: "21/18/02", name: "TINFIDAI PRIMARY SCHOOL (G/HAKIMI)" },
  { code: "21/18/02/011", lgaId: "21/18", wardId: "21/18/02", name: "D/FILI WABBAKU (G/HAKIMI)" },
  { code: "21/18/02/012", lgaId: "21/18", wardId: "21/18/02", name: "ZAKUWA CLINIC (ASIBITI)" },
  { code: "21/18/02/013", lgaId: "21/18", wardId: "21/18/02", name: "T/MALAM PRIMARY SCHOOL (G/HAKIMI)" },
  { code: "21/18/02/014", lgaId: "21/18", wardId: "21/18/02", name: "TUNGAR MALAN G/HAKIMI" },
  { code: "21/18/02/015", lgaId: "21/18", wardId: "21/18/02", name: "TINDIFAI HOSPITAL" },
  { code: "21/18/02/016", lgaId: "21/18", wardId: "21/18/02", name: "BANDAN HOSPITAL" },
  { code: "21/18/02/017", lgaId: "21/18", wardId: "21/18/02", name: "FILIN SAMINAKA SAKA" },
  { code: "21/18/02/018", lgaId: "21/18", wardId: "21/18/02", name: "TUNGAR MALAM TSOHUWA" },
  { code: "21/18/02/019", lgaId: "21/18", wardId: "21/18/02", name: "FILIN KASUWA GAWASA" },
  { code: "21/18/02/020", lgaId: "21/18", wardId: "21/18/02", name: "ZAKUWA FILIN KASUWA" },
  { code: "21/18/03/001", lgaId: "21/18", wardId: "21/18/03", name: "BARBAREJO MAKARANTA" },
  { code: "21/18/03/002", lgaId: "21/18", wardId: "21/18/03", name: "BILIBILI KASUWA (BILIBILI FILI)" },
  { code: "21/18/03/003", lgaId: "21/18", wardId: "21/18/03", name: "FANA SABO PRIMARY SCHOOL (DALLA MAGAWATA)" },
  { code: "21/18/03/004", lgaId: "21/18", wardId: "21/18/03", name: "SABO PRIMARY SCHOOL (G/HAKIMI)" },
  { code: "21/18/03/005", lgaId: "21/18", wardId: "21/18/03", name: "GIMBA PRIMARY SCHOOL (G/HAKIMI)" },
  { code: "21/18/03/006", lgaId: "21/18", wardId: "21/18/03", name: "MASAMA PRIMARY SCHOOL (G/HAKIMI)" },
  { code: "21/18/03/007", lgaId: "21/18", wardId: "21/18/03", name: "SIRE PRIMARY SCHOOLG (G/HAKIMI)" },
  { code: "21/18/03/008", lgaId: "21/18", wardId: "21/18/03", name: "T/ARAWA PRIMARY SCHOOL (G/HAKIMI)" },
  { code: "21/18/03/009", lgaId: "21/18", wardId: "21/18/03", name: "T/GAWO PRIMARY SCHOOL (G/HAKIMI)" },
  { code: "21/18/03/010", lgaId: "21/18", wardId: "21/18/03", name: "T/IDRISU PRIMARY SCHOOL (G/HAKIMI)" },
  { code: "21/18/03/011", lgaId: "21/18", wardId: "21/18/03", name: "T/LANTA FILI PRIMARY SCHOOL (LANTA FILI)" },
  { code: "21/18/03/012", lgaId: "21/18", wardId: "21/18/03", name: "WADATA PRIMARY SCHOOL (G/HAKIMI)" },
  { code: "21/18/03/013", lgaId: "21/18", wardId: "21/18/03", name: "D/FILI ZUGUN BASU (G/HAKIMI)" },
  { code: "21/18/03/014", lgaId: "21/18", wardId: "21/18/03", name: "TUNGAR TINI FILIN BORE HOLE" },
  { code: "21/18/03/015", lgaId: "21/18", wardId: "21/18/03", name: "BARBAREJO DISPENSARY" },
  { code: "21/18/03/016", lgaId: "21/18", wardId: "21/18/03", name: "INGWANGA FILI" },
  { code: "21/18/04/001", lgaId: "21/18", wardId: "21/18/04", name: "BAKOSHI MAKARANTA" },
  { code: "21/18/04/002", lgaId: "21/18", wardId: "21/18/04", name: "FILIN KASUWA GOLGOLURE (GOLGOLURE FILI)" },
  { code: "21/18/04/003", lgaId: "21/18", wardId: "21/18/04", name: "KAINIKI PRIMARY SCHOOL (G/HAKIMI KAINIKI)" },
  { code: "21/18/04/004", lgaId: "21/18", wardId: "21/18/04", name: "KEJI MAKARANTA" },
  { code: "21/18/04/005", lgaId: "21/18", wardId: "21/18/04", name: "FILIN KASUWA KUNBORU (G/HAKIMI KUMBORU)" },
  { code: "21/18/04/006", lgaId: "21/18", wardId: "21/18/04", name: "KWAKWARE PRIMARY SCHOOL (D/FILI KWAKWARE)" },
  { code: "21/18/04/007", lgaId: "21/18", wardId: "21/18/04", name: "KWAKWARE PRIMARY SCHOOL (G/SARKI KWANDAGE)" },
  { code: "21/18/04/008", lgaId: "21/18", wardId: "21/18/04", name: "MATANKARE PRIMARY SCHOOL (G/SARKI MATANKARE)" },
  { code: "21/18/04/009", lgaId: "21/18", wardId: "21/18/04", name: "TAKA LAFIYA PRIMARY SCHOOL (G/HAKIMI SALMATEJI)" },
  { code: "21/18/04/010", lgaId: "21/18", wardId: "21/18/04", name: "TAKA LAFIYA PRIMARY SCHOOL (G/SARKI TAKA LAFIYA)" },
  { code: "21/18/04/011", lgaId: "21/18", wardId: "21/18/04", name: "FILIN KASUWA (S/AMIRU TAKA)" },
  { code: "21/18/04/012", lgaId: "21/18", wardId: "21/18/04", name: "D/FILI T/BORAI (G/HAKIMI T/BORAI)" },
  { code: "21/18/04/013", lgaId: "21/18", wardId: "21/18/04", name: "YARMA PRIMARY SCHOOL (G/HAKIMI YARMA)" },
  { code: "21/18/04/014", lgaId: "21/18", wardId: "21/18/04", name: "BAKUWAI MAKARANTA G/WAKILI" },
  { code: "21/18/04/015", lgaId: "21/18", wardId: "21/18/04", name: "KAINIKI DISPENSARY" },
  { code: "21/18/04/016", lgaId: "21/18", wardId: "21/18/04", name: "SHIYAR HOMA KAINIKI" },
  { code: "21/18/04/017", lgaId: "21/18", wardId: "21/18/04", name: "TAKALAFIYA NASARAWA GIDAN RUWA" },
  { code: "21/18/04/018", lgaId: "21/18", wardId: "21/18/04", name: "BAKUWAI CLINIC" },
  { code: "21/18/04/019", lgaId: "21/18", wardId: "21/18/04", name: "DANDEMAWO MATANKARI" },
  { code: "21/18/04/020", lgaId: "21/18", wardId: "21/18/04", name: "MATANKARI DISPENSARY" },
  { code: "21/18/04/021", lgaId: "21/18", wardId: "21/18/04", name: "ILLELA MATANKARI" },
  { code: "21/18/04/022", lgaId: "21/18", wardId: "21/18/04", name: "BAKOSHI DISPENSARY" },
  { code: "21/18/04/023", lgaId: "21/18", wardId: "21/18/04", name: "BANBALA PRIMARY SCHOOL" },
  { code: "21/18/04/024", lgaId: "21/18", wardId: "21/18/04", name: "YARMA DISPENSARY" },
  { code: "21/18/04/025", lgaId: "21/18", wardId: "21/18/04", name: "FILIN KASUWA KWAKWARE" },
  { code: "21/18/04/026", lgaId: "21/18", wardId: "21/18/04", name: "SHIYAR MAKERA KWAKWARE" },
  { code: "21/18/04/027", lgaId: "21/18", wardId: "21/18/04", name: "TSOHUWAR ASIBITI KWAKWARE" },
  { code: "21/18/05/001", lgaId: "21/18", wardId: "21/18/05", name: "DAKIN GARI KASUWA" },
  { code: "21/18/05/002", lgaId: "21/18", wardId: "21/18/05", name: "BENDU MAKARANTA" },
  { code: "21/18/05/003", lgaId: "21/18", wardId: "21/18/05", name: "MODEL PRIMARY SCHOOL" },
  { code: "21/18/05/004", lgaId: "21/18", wardId: "21/18/05", name: "READING ROOM" },
  { code: "21/18/05/005", lgaId: "21/18", wardId: "21/18/05", name: "KIGO ANNEX P/S (G/DANERI)" },
  { code: "21/18/05/006", lgaId: "21/18", wardId: "21/18/05", name: "D/FILIN KOKANI JIGARA TIYA (G/KOKANI)" },
  { code: "21/18/05/007", lgaId: "21/18", wardId: "21/18/05", name: "P/HEALTH CENTRE D/GARI (G/SAUNA)" },
  { code: "21/18/05/008", lgaId: "21/18", wardId: "21/18/05", name: "D/FILIN M/GARU (G/HAKIMI)" },
  { code: "21/18/05/009", lgaId: "21/18", wardId: "21/18/05", name: "FILIN MAKERA (MAKERA WAKILI)" },
  { code: "21/18/05/010", lgaId: "21/18", wardId: "21/18/05", name: "NOMA PRIMARY SCHOOL D/GARI NOMA PR.SCH." },
  { code: "21/18/05/011", lgaId: "21/18", wardId: "21/18/05", name: "SABON GARI PRIMARY SCHOOL D/G SAB./G PR.SCH" },
  { code: "21/18/05/012", lgaId: "21/18", wardId: "21/18/05", name: "MODEL PRIMARY SCHOOL D/GARI" },
  { code: "21/18/05/013", lgaId: "21/18", wardId: "21/18/05", name: "SABON BIRNI ROUNDABOUT" },
  { code: "21/18/05/014", lgaId: "21/18", wardId: "21/18/05", name: "TASHAR GARI GIDAN TAKI" },
  { code: "21/18/05/015", lgaId: "21/18", wardId: "21/18/05", name: "BARBAREJO JUNCTION DAKINGARI" },
  { code: "21/18/05/016", lgaId: "21/18", wardId: "21/18/05", name: "DAKINGARI TSOHUWAR MA'AUNA" },
  { code: "21/18/05/017", lgaId: "21/18", wardId: "21/18/05", name: "DAKINGARI BINJI" },
  { code: "21/18/05/018", lgaId: "21/18", wardId: "21/18/05", name: "MILLIONAIRE QUARTERS FILI" },
  { code: "21/18/05/019", lgaId: "21/18", wardId: "21/18/05", name: "RUNTOWO MAKARANTA" },
  { code: "21/18/05/020", lgaId: "21/18", wardId: "21/18/05", name: "DAKINGARI TOWN HALL" },
  { code: "21/18/05/021", lgaId: "21/18", wardId: "21/18/05", name: "OLD MAGISTRATE COURT" },
  { code: "21/18/05/022", lgaId: "21/18", wardId: "21/18/05", name: "DALLO FILI" },
  { code: "21/18/05/023", lgaId: "21/18", wardId: "21/18/05", name: "SS ROUNDABOUT" },
  { code: "21/18/05/024", lgaId: "21/18", wardId: "21/18/05", name: "TSOHON GIDAN BAKI (OLD GUEST HOUSE)" },
  { code: "21/18/05/025", lgaId: "21/18", wardId: "21/18/05", name: "FILIN BUNDUBAGO" },
  { code: "21/18/05/026", lgaId: "21/18", wardId: "21/18/05", name: "BUNDUBUKKI WATER TANK" },
  { code: "21/18/05/027", lgaId: "21/18", wardId: "21/18/05", name: "FILIN RINI SHIYAR HABE" },
  { code: "21/18/05/028", lgaId: "21/18", wardId: "21/18/05", name: "SHARIA COURT" },
  { code: "21/18/05/029", lgaId: "21/18", wardId: "21/18/05", name: "FILIN KUKAR INNA" },
  { code: "21/18/05/030", lgaId: "21/18", wardId: "21/18/05", name: "GIDAN RUWA OTOKE" },
  { code: "21/18/05/031", lgaId: "21/18", wardId: "21/18/05", name: "BENDU ASIBITI" },
  { code: "21/18/06/001", lgaId: "21/18", wardId: "21/18/06", name: "DANDANE MAKARANTA" },
  { code: "21/18/06/002", lgaId: "21/18", wardId: "21/18/06", name: "HORE G / MAIDUTSE" },
  { code: "21/18/06/003", lgaId: "21/18", wardId: "21/18/06", name: "HORE MAKARANTA" },
  { code: "21/18/06/004", lgaId: "21/18", wardId: "21/18/06", name: "DAN FILIN KASUWA HORE (HORE G.S ASKI)" },
  { code: "21/18/06/005", lgaId: "21/18", wardId: "21/18/06", name: "LAFIYA G/HAKIMI" },
  { code: "21/18/06/006", lgaId: "21/18", wardId: "21/18/06", name: "MAIKWARI MAKARANTA" },
  { code: "21/18/06/007", lgaId: "21/18", wardId: "21/18/06", name: "TUNGAR GERO G/HAKIMI" },
  { code: "21/18/06/008", lgaId: "21/18", wardId: "21/18/06", name: "DAN FILI T/KAJI (G/HAKIMI)" },
  { code: "21/18/06/009", lgaId: "21/18", wardId: "21/18/06", name: "WURO-GAURI MAKARANTA" },
  { code: "21/18/06/010", lgaId: "21/18", wardId: "21/18/06", name: "FILIN KASUWA TUNGAR MAGAJIYA (G/HAKIMI)" },
  { code: "21/18/06/011", lgaId: "21/18", wardId: "21/18/06", name: "HORE QUARTERS" },
  { code: "21/18/06/012", lgaId: "21/18", wardId: "21/18/06", name: "MAIKWARI GIDAN RUWA" },
  { code: "21/18/07/001", lgaId: "21/18", wardId: "21/18/07", name: "DANIYA MAKARANTA" },
  { code: "21/18/07/002", lgaId: "21/18", wardId: "21/18/07", name: "DAN FILIN KASUWA KWARMISA (G/HAKIMI)" },
  { code: "21/18/07/003", lgaId: "21/18", wardId: "21/18/07", name: "LEHURA G/HAKIMI" },
  { code: "21/18/07/004", lgaId: "21/18", wardId: "21/18/07", name: "DAN FILIN KASUWA MABORU (G/HAKIMI)" },
  { code: "21/18/07/005", lgaId: "21/18", wardId: "21/18/07", name: "SHEMA MAKARANTA" },
  { code: "21/18/07/006", lgaId: "21/18", wardId: "21/18/07", name: "TANI-KWARA G/HAKIMI" },
  { code: "21/18/07/007", lgaId: "21/18", wardId: "21/18/07", name: "ZUGUN MAIMARO Z. MAIMARO FILI" },
  { code: "21/18/07/008", lgaId: "21/18", wardId: "21/18/07", name: "SHIYAR SAKATARIYA SHEMA" },
  { code: "21/18/07/009", lgaId: "21/18", wardId: "21/18/07", name: "SHEMA CLINIC" },
  { code: "21/18/07/010", lgaId: "21/18", wardId: "21/18/07", name: "KORMISA MANU" },
  { code: "21/18/08/001", lgaId: "21/18", wardId: "21/18/08", name: "DUTSE PRIMARY SCHOOL (G/HAKIMI)" },
  { code: "21/18/08/002", lgaId: "21/18", wardId: "21/18/08", name: "DAN FILI GEGE (G/HAKIMI)" },
  { code: "21/18/08/003", lgaId: "21/18", wardId: "21/18/08", name: "GINGA G/HAKIMI" },
  { code: "21/18/08/004", lgaId: "21/18", wardId: "21/18/08", name: "FANADI FANADI FILI" },
  { code: "21/18/08/005", lgaId: "21/18", wardId: "21/18/08", name: "DAN FILI KASUWAR KUKAR (G/HAKIMI)" },
  { code: "21/18/08/006", lgaId: "21/18", wardId: "21/18/08", name: "SANGELU G/HAKIMI" },
  { code: "21/18/08/007", lgaId: "21/18", wardId: "21/18/08", name: "SANGELU MAKARANTA" },
  { code: "21/18/08/008", lgaId: "21/18", wardId: "21/18/08", name: "SANGELU MAKARANTA" },
  { code: "21/18/08/009", lgaId: "21/18", wardId: "21/18/08", name: "SANGELU CLINIC LAMIDO" },
  { code: "21/18/08/010", lgaId: "21/18", wardId: "21/18/08", name: "SABUWAR GINGA MAKARANTA" },
  { code: "21/18/09/001", lgaId: "21/18", wardId: "21/18/09", name: "DAN FILI DANBE ALSURU (ALSURU G/HAKIMI)" },
  { code: "21/18/09/002", lgaId: "21/18", wardId: "21/18/09", name: "FALA MAKARANTA" },
  { code: "21/18/09/003", lgaId: "21/18", wardId: "21/18/09", name: "OLD CLINIC GIRO (G/SARKI)" },
  { code: "21/18/09/004", lgaId: "21/18", wardId: "21/18/09", name: "GIRO G/YAMMA" },
  { code: "21/18/09/005", lgaId: "21/18", wardId: "21/18/09", name: "GOBIRAJE G/HAKIMI" },
  { code: "21/18/09/006", lgaId: "21/18", wardId: "21/18/09", name: "GWARE G/HAKIMI" },
  { code: "21/18/09/007", lgaId: "21/18", wardId: "21/18/09", name: "DAN FILI LABA KASUWA (G/HAKIMI LABA)" },
  { code: "21/18/09/008", lgaId: "21/18", wardId: "21/18/09", name: "TUNGAR NAGWAMBA T. NAGWAMBA FILI" },
  { code: "21/18/09/009", lgaId: "21/18", wardId: "21/18/09", name: "CLINIC .S. RUWA (G/HAKIMI)" },
  { code: "21/18/09/010", lgaId: "21/18", wardId: "21/18/09", name: "GIRO MAKARANTA" },
  { code: "21/18/09/011", lgaId: "21/18", wardId: "21/18/09", name: "GIRO VETERINARY" },
  { code: "21/18/10/001", lgaId: "21/18", wardId: "21/18/10", name: "BUMA G/HAKIMI" },
  { code: "21/18/10/002", lgaId: "21/18", wardId: "21/18/10", name: "DANDAWA G/SARKI" },
  { code: "21/18/10/003", lgaId: "21/18", wardId: "21/18/10", name: "GARIN GUNGU G/HAKIMI" },
  { code: "21/18/10/004", lgaId: "21/18", wardId: "21/18/10", name: "GUNGUN GARJAGA GARJAGA FILI" },
  { code: "21/18/10/005", lgaId: "21/18", wardId: "21/18/10", name: "GUNGUN TAURA G/HAKIMI" },
  { code: "21/18/10/006", lgaId: "21/18", wardId: "21/18/10", name: "GARKAR SARKI (KWAIFA)" },
  { code: "21/18/10/007", lgaId: "21/18", wardId: "21/18/10", name: "KWAIFA MAKARANTA" },
  { code: "21/18/10/008", lgaId: "21/18", wardId: "21/18/10", name: "MATANKARIN GIRO G/HAKIMI" },
  { code: "21/18/10/009", lgaId: "21/18", wardId: "21/18/10", name: "T/DANDARE G/HAKIMI" },
  { code: "21/18/10/010", lgaId: "21/18", wardId: "21/18/10", name: "TSUNTSAYE TSUNTSAYE FILI" },
  { code: "21/18/10/011", lgaId: "21/18", wardId: "21/18/10", name: "BUMA GIDAN RUWA" },
  { code: "21/18/10/012", lgaId: "21/18", wardId: "21/18/10", name: "KWAIFA GIDAN RUWA" },
  { code: "21/18/10/013", lgaId: "21/18", wardId: "21/18/10", name: "KWAIFA KASUWA GARI FILI" },
  { code: "21/18/10/014", lgaId: "21/18", wardId: "21/18/10", name: "DANDAWA CLINIC" },
  { code: "21/18/11/001", lgaId: "21/18", wardId: "21/18/11", name: "BAKELE G/HAKIMI" },
  { code: "21/18/11/002", lgaId: "21/18", wardId: "21/18/11", name: "BOMARE G/HAKIMI" },
  { code: "21/18/11/003", lgaId: "21/18", wardId: "21/18/11", name: "GWAFADI SABONGARI G/HAKIMI" },
  { code: "21/18/11/004", lgaId: "21/18", wardId: "21/18/11", name: "GWAFADI TSOHUWA G/HAKIMI TSOH/FILI" },
  { code: "21/18/11/005", lgaId: "21/18", wardId: "21/18/11", name: "ILLELA G/HAKIMI" },
  { code: "21/18/11/006", lgaId: "21/18", wardId: "21/18/11", name: "KATU MAKARANTA" },
  { code: "21/18/11/007", lgaId: "21/18", wardId: "21/18/11", name: "KANKURE G/HAKIMI" },
  { code: "21/18/11/008", lgaId: "21/18", wardId: "21/18/11", name: "KAWARA G/SARKI" },
  { code: "21/18/11/009", lgaId: "21/18", wardId: "21/18/11", name: "KAWARA MAKARANTA" },
  { code: "21/18/11/010", lgaId: "21/18", wardId: "21/18/11", name: "SURU FILIN ANTA FILIN ANTA" },
  { code: "21/18/11/011", lgaId: "21/18", wardId: "21/18/11", name: "SURU FILIN LAMIDO - FILIN LAMIDO" },
  { code: "21/18/11/012", lgaId: "21/18", wardId: "21/18/11", name: "SURU KASUWA GARI" },
  { code: "21/18/11/013", lgaId: "21/18", wardId: "21/18/11", name: "SURU MAKARANTA" },
  { code: "21/18/11/014", lgaId: "21/18", wardId: "21/18/11", name: "SHIWAKA MAKARANTA" },
  { code: "21/18/11/015", lgaId: "21/18", wardId: "21/18/11", name: "TALATA G/HAKIMI" },
  { code: "21/18/11/016", lgaId: "21/18", wardId: "21/18/11", name: "TUNGAR MANU BAHJO G/HAKIMI" },
  { code: "21/18/11/017", lgaId: "21/18", wardId: "21/18/11", name: "TUNGAR MALAM G/HAKIMI" },
  { code: "21/18/11/018", lgaId: "21/18", wardId: "21/18/11", name: "TUNGAR NAINI G/HAKIMI" },
  { code: "21/18/11/019", lgaId: "21/18", wardId: "21/18/11", name: "SURU FILIN LAMIDO" },
  { code: "21/18/11/020", lgaId: "21/18", wardId: "21/18/11", name: "SURU MAKARANTA" },
  { code: "21/18/11/021", lgaId: "21/18", wardId: "21/18/11", name: "BUMARE CLINIC" },
  { code: "21/18/11/022", lgaId: "21/18", wardId: "21/18/11", name: "KATU CLINIC" },
  { code: "21/18/11/023", lgaId: "21/18", wardId: "21/18/11", name: "SABUWAR KANKURE MAKARANTA" },
  { code: "21/18/11/024", lgaId: "21/18", wardId: "21/18/11", name: "SURU AMURZUM JUNCTION" },
  { code: "21/18/11/025", lgaId: "21/18", wardId: "21/18/11", name: "SURU BARIKI GIDAN RUWA" },
  { code: "21/18/11/026", lgaId: "21/18", wardId: "21/18/11", name: "SURU MAKARANTA DAN GULBI" },
  { code: "21/18/11/027", lgaId: "21/18", wardId: "21/18/11", name: "FILIN MIKE KAFA" },
  { code: "21/18/11/028", lgaId: "21/18", wardId: "21/18/11", name: "SURU FILIN BUDA GIDAN RUWA" },
  { code: "21/18/11/029", lgaId: "21/18", wardId: "21/18/11", name: "MAKARANTA SHINKAFA" },
  { code: "21/18/11/030", lgaId: "21/18", wardId: "21/18/11", name: "SURU PRIMARY HEALTH CENTRE" },
  { code: "21/18/11/031", lgaId: "21/18", wardId: "21/18/11", name: "SURU TASHA" },
  { code: "21/18/11/032", lgaId: "21/18", wardId: "21/18/11", name: "SURU BADA JUNCTION" },
  { code: "21/19/01/001", lgaId: "21/19", wardId: "21/19/01", name: "UNG. ALHAJI SANI" },
  { code: "21/19/01/002", lgaId: "21/19", wardId: "21/19/01", name: "KORAMAR ZAMA PRIMARY SCHOOL (KORAMAR ZAMA)" },
  { code: "21/19/01/003", lgaId: "21/19", wardId: "21/19/01", name: "AYU UNG. SARKI" },
  { code: "21/19/01/004", lgaId: "21/19", wardId: "21/19/01", name: "SAKAWA PRIMARY SCHOOL (SAKAWA)" },
  { code: "21/19/01/005", lgaId: "21/19", wardId: "21/19/01", name: "MALEKACHI PRIMARY SCHOOL (MALEKACHI)" },
  { code: "21/19/01/006", lgaId: "21/19", wardId: "21/19/01", name: "UNG. HAUSAWA PRIMARY SCHOOL (UNG. HAUSAWA)" },
  { code: "21/19/01/007", lgaId: "21/19", wardId: "21/19/01", name: "KIBIYA PRIMARY SCHOOL (UNG. KIBIYA)" },
  { code: "21/19/01/008", lgaId: "21/19", wardId: "21/19/01", name: "SAWADE PRIMARY SCHOOL (SAWADE)" },
  { code: "21/19/01/009", lgaId: "21/19", wardId: "21/19/01", name: "BAKIN GULBI PRIMARY SCH." },
  { code: "21/19/01/010", lgaId: "21/19", wardId: "21/19/01", name: "SAULAWA" },
  { code: "21/19/01/011", lgaId: "21/19", wardId: "21/19/01", name: "KIBIYA DISPENSARY" },
  { code: "21/19/02/001", lgaId: "21/19", wardId: "21/19/02", name: "UNGUWAR MARAFA" },
  { code: "21/19/02/002", lgaId: "21/19", wardId: "21/19/02", name: "TUDUN WADA" },
  { code: "21/19/02/003", lgaId: "21/19", wardId: "21/19/02", name: "MODEL PRIMARY SCHOOL (GANGARE)" },
  { code: "21/19/02/004", lgaId: "21/19", wardId: "21/19/02", name: "SABON GARI BENA" },
  { code: "21/19/02/005", lgaId: "21/19", wardId: "21/19/02", name: "RAWAIYA OPEN SPACE (RAWAIYA)" },
  { code: "21/19/02/006", lgaId: "21/19", wardId: "21/19/02", name: "BAKIN KASUWA" },
  { code: "21/19/02/007", lgaId: "21/19", wardId: "21/19/02", name: "K/DAN SALLAU OPEN SPACE(K/ DAN SALLAU) (K/DAN SALLAH OPEN SPACE (K/ DAN SALLAU))" },
  { code: "21/19/02/008", lgaId: "21/19", wardId: "21/19/02", name: "FADA" },
  { code: "21/19/02/009", lgaId: "21/19", wardId: "21/19/02", name: "DAN AYI" },
  { code: "21/19/02/010", lgaId: "21/19", wardId: "21/19/02", name: "MALEKACHI" },
  { code: "21/19/02/011", lgaId: "21/19", wardId: "21/19/02", name: "DANRIMI" },
  { code: "21/19/02/012", lgaId: "21/19", wardId: "21/19/02", name: "TOWN DISPENSARY (SABON GARI 'A')" },
  { code: "21/19/02/013", lgaId: "21/19", wardId: "21/19/02", name: "SABON GARI 'B'" },
  { code: "21/19/02/014", lgaId: "21/19", wardId: "21/19/02", name: "TSIRINDA MARKET" },
  { code: "21/19/02/015", lgaId: "21/19", wardId: "21/19/02", name: "UNGUWAR MAI SAMARI MAIRIMAYE" },
  { code: "21/19/02/016", lgaId: "21/19", wardId: "21/19/02", name: "MAN SADA" },
  { code: "21/19/02/017", lgaId: "21/19", wardId: "21/19/02", name: "UNGUWAR DAN TALATU" },
  { code: "21/19/02/018", lgaId: "21/19", wardId: "21/19/02", name: "UNGUWAR YAN YAWA" },
  { code: "21/19/02/019", lgaId: "21/19", wardId: "21/19/02", name: "UNGUWAR DOSA" },
  { code: "21/19/02/020", lgaId: "21/19", wardId: "21/19/02", name: "UNGUWAR SARKI DAKARKARI" },
  { code: "21/19/02/021", lgaId: "21/19", wardId: "21/19/02", name: "BURWAYE" },
  { code: "21/19/02/022", lgaId: "21/19", wardId: "21/19/02", name: "CEDIYA BIYU" },
  { code: "21/19/02/023", lgaId: "21/19", wardId: "21/19/02", name: "UNGUWAR YAN LUGGA" },
  { code: "21/19/02/024", lgaId: "21/19", wardId: "21/19/02", name: "JAMBALI PRIMARY SCH." },
  { code: "21/19/02/025", lgaId: "21/19", wardId: "21/19/02", name: "JAN, RUWA MANGORON KAKA" },
  { code: "21/19/02/026", lgaId: "21/19", wardId: "21/19/02", name: "UNGUWAR BALA DAN UMARU" },
  { code: "21/19/03/001", lgaId: "21/19", wardId: "21/19/03", name: "UNGUWAR KOLO" },
  { code: "21/19/03/002", lgaId: "21/19", wardId: "21/19/03", name: "TUMBURKU" },
  { code: "21/19/03/003", lgaId: "21/19", wardId: "21/19/03", name: "DANUMARU YAMMA" },
  { code: "21/19/03/004", lgaId: "21/19", wardId: "21/19/03", name: "MARAHEN KASA" },
  { code: "21/19/03/005", lgaId: "21/19", wardId: "21/19/03", name: "PRIMARY SCHOOL (DAN MAKARWA) (PRIMARY SCHOOL (DAN MAKWARWA))" },
  { code: "21/19/03/006", lgaId: "21/19", wardId: "21/19/03", name: "MUSURU" },
  { code: "21/19/03/007", lgaId: "21/19", wardId: "21/19/03", name: "TUNBURKU GANGIRE" },
  { code: "21/19/03/008", lgaId: "21/19", wardId: "21/19/03", name: "D/UMARU NA SHIGIFA" },
  { code: "21/19/03/009", lgaId: "21/19", wardId: "21/19/03", name: "SHADADI" },
  { code: "21/19/03/010", lgaId: "21/19", wardId: "21/19/03", name: "ASIBIT DANMUTARI (DANMUTARI)" },
  { code: "21/19/03/011", lgaId: "21/19", wardId: "21/19/03", name: "YAR MAITABA" },
  { code: "21/19/03/012", lgaId: "21/19", wardId: "21/19/03", name: "TOWN DISPENSARY MAIRAIRAI (MAIRAIRAI)" },
  { code: "21/19/03/013", lgaId: "21/19", wardId: "21/19/03", name: "RAMUNA" },
  { code: "21/19/03/014", lgaId: "21/19", wardId: "21/19/03", name: "UNGUWAR NABO DISPENSARY" },
  { code: "21/19/03/015", lgaId: "21/19", wardId: "21/19/03", name: "AIKI RESIDENT AREA" },
  { code: "21/19/03/016", lgaId: "21/19", wardId: "21/19/03", name: "DISPENSARY MAI RAIRAI" },
  { code: "21/19/03/017", lgaId: "21/19", wardId: "21/19/03", name: "MAKERT SQURE SABON TUNGA" },
  { code: "21/19/04/001", lgaId: "21/19", wardId: "21/19/04", name: "TARO GARI" },
  { code: "21/19/04/002", lgaId: "21/19", wardId: "21/19/04", name: "GIDAN DANGUNTU" },
  { code: "21/19/04/003", lgaId: "21/19", wardId: "21/19/04", name: "UNG. MAGAJI 'A'" },
  { code: "21/19/04/004", lgaId: "21/19", wardId: "21/19/04", name: "UNG. MAGAJI 'B'" },
  { code: "21/19/04/005", lgaId: "21/19", wardId: "21/19/04", name: "ISGEN" },
  { code: "21/19/04/006", lgaId: "21/19", wardId: "21/19/04", name: "MASAMA" },
  { code: "21/19/04/007", lgaId: "21/19", wardId: "21/19/04", name: "MUNI PRIMARY SCHOOL (DANKO YAMMA)" },
  { code: "21/19/04/008", lgaId: "21/19", wardId: "21/19/04", name: "MAGA FADA" },
  { code: "21/19/04/009", lgaId: "21/19", wardId: "21/19/04", name: "ZAIMA" },
  { code: "21/19/04/010", lgaId: "21/19", wardId: "21/19/04", name: "GARIN HAUSAWA" },
  { code: "21/19/04/011", lgaId: "21/19", wardId: "21/19/04", name: "DANKO FADA A." },
  { code: "21/19/04/012", lgaId: "21/19", wardId: "21/19/04", name: "DANKO FADA 'B' PRIMARY SCHOOL (DANKO FADA 'B')" },
  { code: "21/19/04/013", lgaId: "21/19", wardId: "21/19/04", name: "ILBO" },
  { code: "21/19/04/014", lgaId: "21/19", wardId: "21/19/04", name: "RIJIYAR RAFI" },
  { code: "21/19/04/015", lgaId: "21/19", wardId: "21/19/04", name: "VETERINARY CLINIC MAGA" },
  { code: "21/19/04/016", lgaId: "21/19", wardId: "21/19/04", name: "TSOHUWAR MA`AUNA KASUWAR DANKO" },
  { code: "21/19/04/017", lgaId: "21/19", wardId: "21/19/04", name: "KOKANAWA" },
  { code: "21/19/05/001", lgaId: "21/19", wardId: "21/19/05", name: "PRIMARY SCHOOL (KUMDUMKU) (PRIMARY SCHOOL (KUNDURKU))" },
  { code: "21/19/05/002", lgaId: "21/19", wardId: "21/19/05", name: "RAMBO PRIMARY SCHOOL (RANBO)" },
  { code: "21/19/05/003", lgaId: "21/19", wardId: "21/19/05", name: "RADE PRIMARY SCHOOL (RADE)" },
  { code: "21/19/05/004", lgaId: "21/19", wardId: "21/19/05", name: "TUDUN WADA RADE" },
  { code: "21/19/05/005", lgaId: "21/19", wardId: "21/19/05", name: "D. KWALA" },
  { code: "21/19/05/006", lgaId: "21/19", wardId: "21/19/05", name: "GWAZAWA PRIMARY SCHOOL (GWAZAWA)" },
  { code: "21/19/05/007", lgaId: "21/19", wardId: "21/19/05", name: "GAU" },
  { code: "21/19/05/008", lgaId: "21/19", wardId: "21/19/05", name: "MESA DAKARE" },
  { code: "21/19/05/009", lgaId: "21/19", wardId: "21/19/05", name: "BIKI PRIMARY SCHOOL (BIKI)" },
  { code: "21/19/05/010", lgaId: "21/19", wardId: "21/19/05", name: "GONAR KANYA" },
  { code: "21/19/05/011", lgaId: "21/19", wardId: "21/19/05", name: "PRIMARY SCHOOL UNG. SULE FADA (CHEDIYA)" },
  { code: "21/19/05/012", lgaId: "21/19", wardId: "21/19/05", name: "OPEN SPACE KORO (KORO)" },
  { code: "21/19/05/013", lgaId: "21/19", wardId: "21/19/05", name: "KANGO PRIMARY SCHOOL (KANGO)" },
  { code: "21/19/05/014", lgaId: "21/19", wardId: "21/19/05", name: "D' GOGA" },
  { code: "21/19/05/015", lgaId: "21/19", wardId: "21/19/05", name: "UDECHI" },
  { code: "21/19/05/016", lgaId: "21/19", wardId: "21/19/05", name: "ZUTTUN WATANA PRIMARY SCHOOL (ZUTTUN WATANA)" },
  { code: "21/19/05/017", lgaId: "21/19", wardId: "21/19/05", name: "KANYA A." },
  { code: "21/19/05/018", lgaId: "21/19", wardId: "21/19/05", name: "KANYA B" },
  { code: "21/19/05/019", lgaId: "21/19", wardId: "21/19/05", name: "D'PINDU PRIMARY SCHOOL (D'PINDI)" },
  { code: "21/19/05/020", lgaId: "21/19", wardId: "21/19/05", name: "KATUNA GALADIMA" },
  { code: "21/19/05/021", lgaId: "21/19", wardId: "21/19/05", name: "DLOMBO RIMARY SCHOOL" },
  { code: "21/19/05/022", lgaId: "21/19", wardId: "21/19/05", name: "BAKIN KASUWA MAGABA" },
  { code: "21/19/05/023", lgaId: "21/19", wardId: "21/19/05", name: "UNGUWAR DAN BAUCHI BIKI" },
  { code: "21/19/05/024", lgaId: "21/19", wardId: "21/19/05", name: "GORA PRIMARY SCHOOL" },
  { code: "21/19/05/025", lgaId: "21/19", wardId: "21/19/05", name: "UNGUWAR HARI" },
  { code: "21/19/05/026", lgaId: "21/19", wardId: "21/19/05", name: "MAI INUWA PRIMARY SCHOOL" },
  { code: "21/19/05/027", lgaId: "21/19", wardId: "21/19/05", name: "UNGUWAR DOMSO" },
  { code: "21/19/05/028", lgaId: "21/19", wardId: "21/19/05", name: "SARDAUNA AREA KANYA" },
  { code: "21/19/05/029", lgaId: "21/19", wardId: "21/19/05", name: "RAFIN GORA PRIMARY SCHOOL" },
  { code: "21/19/06/001", lgaId: "21/19", wardId: "21/19/06", name: "GIDIN ICCEN MANGORO OPEN SPACE(RUNTUWA HURANGA) (GIDIN ICCEN MANGORO OPEN SPACE (RUNTOWA HURANGA))" },
  { code: "21/19/06/002", lgaId: "21/19", wardId: "21/19/06", name: "PRIMARY SCHOOL SAME (SAME)" },
  { code: "21/19/06/003", lgaId: "21/19", wardId: "21/19/06", name: "TUNGAN BANRE" },
  { code: "21/19/06/004", lgaId: "21/19", wardId: "21/19/06", name: "MAKARANTA G. GOMO" },
  { code: "21/19/06/005", lgaId: "21/19", wardId: "21/19/06", name: "ASIBITI D'KENKE (D'KENKE)" },
  { code: "21/19/06/006", lgaId: "21/19", wardId: "21/19/06", name: "MASHIGI" },
  { code: "21/19/06/007", lgaId: "21/19", wardId: "21/19/06", name: "MADATTAI" },
  { code: "21/19/06/008", lgaId: "21/19", wardId: "21/19/06", name: "PRIMARY SCHOOL KANDU KARKARA (KANDU KARKARA)" },
  { code: "21/19/06/009", lgaId: "21/19", wardId: "21/19/06", name: "K/ZARBU" },
  { code: "21/19/06/010", lgaId: "21/19", wardId: "21/19/06", name: "GIDAN ICCEN BAURE OPEN SPACE (GIDAN MAI IDO) (GIDIN ICCEN BAURE OPEN SPACE (TUNGAR MAI DO))" },
  { code: "21/19/06/011", lgaId: "21/19", wardId: "21/19/06", name: "ASIBITI KUNTOMO (KUNTOMO)" },
  { code: "21/19/06/012", lgaId: "21/19", wardId: "21/19/06", name: "J.S.S KYABU" },
  { code: "21/19/06/013", lgaId: "21/19", wardId: "21/19/06", name: "TANKIN MAGAJI WALELE" },
  { code: "21/19/06/014", lgaId: "21/19", wardId: "21/19/06", name: "SHIKAUWA KYABU PRIMARY SCHOOL" },
  { code: "21/19/07/001", lgaId: "21/19", wardId: "21/19/07", name: "UNG. WELE" },
  { code: "21/19/07/002", lgaId: "21/19", wardId: "21/19/07", name: "PRIMARY SCHOOL (DUNGU) (PRIMARY SCHOOL (WUNGU))" },
  { code: "21/19/07/003", lgaId: "21/19", wardId: "21/19/07", name: "MAKARANTA RIBAH A" },
  { code: "21/19/07/004", lgaId: "21/19", wardId: "21/19/07", name: "MAKARANTA RIBAH B" },
  { code: "21/19/07/005", lgaId: "21/19", wardId: "21/19/07", name: "CIVIL DEFENCE OFFICE KASUWA AWALA POMPO (KASUWA AWALA POMPO)" },
  { code: "21/19/07/006", lgaId: "21/19", wardId: "21/19/07", name: "YAR ALI" },
  { code: "21/19/07/007", lgaId: "21/19", wardId: "21/19/07", name: "AWALA ASIBITI 'A'" },
  { code: "21/19/07/008", lgaId: "21/19", wardId: "21/19/07", name: "AWALA ASIBITI 'B'" },
  { code: "21/19/07/009", lgaId: "21/19", wardId: "21/19/07", name: "ERGA PRIMARY SCHOOL (ERGA)" },
  { code: "21/19/07/010", lgaId: "21/19", wardId: "21/19/07", name: "PRIMARY SCHOOL MASALLACHI VILLAGE (MASALLACHI VILLAGE)" },
  { code: "21/19/07/011", lgaId: "21/19", wardId: "21/19/07", name: "OPEN SPACE DUHU (DUHU)" },
  { code: "21/19/07/012", lgaId: "21/19", wardId: "21/19/07", name: "SABON GARI" },
  { code: "21/19/07/013", lgaId: "21/19", wardId: "21/19/07", name: "TUNGAR DORAWA" },
  { code: "21/19/07/014", lgaId: "21/19", wardId: "21/19/07", name: "OPEN SPACE MANGA (MANGA)" },
  { code: "21/19/07/015", lgaId: "21/19", wardId: "21/19/07", name: "MACHIKA PRIMARY SCHOOL (MACHIKA)" },
  { code: "21/19/07/016", lgaId: "21/19", wardId: "21/19/07", name: "MAKWAFA" },
  { code: "21/19/07/017", lgaId: "21/19", wardId: "21/19/07", name: "KAWON BAGA" },
  { code: "21/19/07/018", lgaId: "21/19", wardId: "21/19/07", name: "RIBA FADA" },
  { code: "21/19/07/019", lgaId: "21/19", wardId: "21/19/07", name: "MANGORORI OPEN SPACE (WASTANGE) (MANGORORI OPEN SPACE(WASE TANGE))" },
  { code: "21/19/07/020", lgaId: "21/19", wardId: "21/19/07", name: "G.D.S.S RIBAH" },
  { code: "21/19/07/021", lgaId: "21/19", wardId: "21/19/07", name: "BESIDE GABI`S RESIDENCE" },
  { code: "21/19/07/022", lgaId: "21/19", wardId: "21/19/07", name: "HAYIN AWALA PRIMARY SCHOOL" },
  { code: "21/19/07/023", lgaId: "21/19", wardId: "21/19/07", name: "RIBAH KARA AWALA" },
  { code: "21/19/07/024", lgaId: "21/19", wardId: "21/19/07", name: "TSOHON FILIN IDI" },
  { code: "21/19/07/025", lgaId: "21/19", wardId: "21/19/07", name: "AL-MASFALAH PHARMACY" },
  { code: "21/19/07/026", lgaId: "21/19", wardId: "21/19/07", name: "GLO MAST AREA" },
  { code: "21/19/07/027", lgaId: "21/19", wardId: "21/19/07", name: "NIPOST RIBAH" },
  { code: "21/19/07/028", lgaId: "21/19", wardId: "21/19/07", name: "MARARRABAN RAMBO PRIM. SCHOOL" },
  { code: "21/19/07/029", lgaId: "21/19", wardId: "21/19/07", name: "G.D.S.S MACHIKA" },
  { code: "21/19/07/030", lgaId: "21/19", wardId: "21/19/07", name: "DUTSEN KWANA PRIMARY SCHOOL" },
  { code: "21/19/07/031", lgaId: "21/19", wardId: "21/19/07", name: "KASUWAR GARI AREA" },
  { code: "21/19/07/032", lgaId: "21/19", wardId: "21/19/07", name: "KANGO AREA" },
  { code: "21/19/08/001", lgaId: "21/19", wardId: "21/19/08", name: "DOKAR KWAYA PRIMARY SCHOOL (KASUWA OPEN SPACE DOKAR KWAYA)" },
  { code: "21/19/08/002", lgaId: "21/19", wardId: "21/19/08", name: "K' DABO GALADIMA" },
  { code: "21/19/08/003", lgaId: "21/19", wardId: "21/19/08", name: "TUNGAR YABABA" },
  { code: "21/19/08/004", lgaId: "21/19", wardId: "21/19/08", name: "PRIMARY SCHOOL (D?GWENGWE) (PRIMARY SCHOOL (DEGWENGWE))" },
  { code: "21/19/08/005", lgaId: "21/19", wardId: "21/19/08", name: "SENIOR SECONDARY SCHOOL SHENGEL (SHENGEL 'A')" },
  { code: "21/19/08/006", lgaId: "21/19", wardId: "21/19/08", name: "SHENGEL 'B'" },
  { code: "21/19/08/007", lgaId: "21/19", wardId: "21/19/08", name: "RAGAM" },
  { code: "21/19/08/008", lgaId: "21/19", wardId: "21/19/08", name: "YARBUGA" },
  { code: "21/19/08/009", lgaId: "21/19", wardId: "21/19/08", name: "WARKATA" },
  { code: "21/19/08/010", lgaId: "21/19", wardId: "21/19/08", name: "TUNGAN GAYA PRIMARY SCHOOL (TUNGAN GAYA)" },
  { code: "21/19/08/011", lgaId: "21/19", wardId: "21/19/08", name: "ZAGAMI" },
  { code: "21/19/08/012", lgaId: "21/19", wardId: "21/19/08", name: "PRIMARY SCHOOL (SAKI) (PRIMARY SCHOOL (TSAKI))" },
  { code: "21/19/08/013", lgaId: "21/19", wardId: "21/19/08", name: "DURUN KURUNGU" },
  { code: "21/19/08/014", lgaId: "21/19", wardId: "21/19/08", name: "TURAMEN KYADO" },
  { code: "21/19/08/015", lgaId: "21/19", wardId: "21/19/08", name: "DANKADE" },
  { code: "21/19/08/016", lgaId: "21/19", wardId: "21/19/08", name: "OPEN SPACE T'BAKAYA MORAI (T'BAKAYA MORAI)" },
  { code: "21/19/08/017", lgaId: "21/19", wardId: "21/19/08", name: "KURKU" },
  { code: "21/19/08/018", lgaId: "21/19", wardId: "21/19/08", name: "WADAKO" },
  { code: "21/19/08/019", lgaId: "21/19", wardId: "21/19/08", name: "ZUTTUN KOLO PRIMARY SCHOOL (ZUTTUN KOLO)" },
  { code: "21/19/08/020", lgaId: "21/19", wardId: "21/19/08", name: "UNASHI I" },
  { code: "21/19/08/021", lgaId: "21/19", wardId: "21/19/08", name: "UNASHI" },
  { code: "21/19/08/022", lgaId: "21/19", wardId: "21/19/08", name: "YAR KNKA" },
  { code: "21/19/08/023", lgaId: "21/19", wardId: "21/19/08", name: "NIZAMIYYA PRIMARY SCHOOL WAJE (WAJE)" },
  { code: "21/19/08/024", lgaId: "21/19", wardId: "21/19/08", name: "GYAYA" },
  { code: "21/19/08/025", lgaId: "21/19", wardId: "21/19/08", name: "SILABI DISPENSARY" },
  { code: "21/19/08/026", lgaId: "21/19", wardId: "21/19/08", name: "PRIMARY SCHOOL GIMIN BAJIDDA" },
  { code: "21/19/08/027", lgaId: "21/19", wardId: "21/19/08", name: "UNGUWAR YAMMA" },
  { code: "21/19/08/028", lgaId: "21/19", wardId: "21/19/08", name: "KANDAMO" },
  { code: "21/19/08/029", lgaId: "21/19", wardId: "21/19/08", name: "TUNGAN DUMU PRIMARY SCHOOL" },
  { code: "21/19/08/030", lgaId: "21/19", wardId: "21/19/08", name: "CHONOKO DAY SECONDARY SCHOOL" },
  { code: "21/19/08/031", lgaId: "21/19", wardId: "21/19/08", name: "MAWESA PRIMARY SCHOOL" },
  { code: "21/19/08/032", lgaId: "21/19", wardId: "21/19/08", name: "ZUTTUN KWAYA" },
  { code: "21/19/09/001", lgaId: "21/19", wardId: "21/19/09", name: "TUDUN BICHI 'A'" },
  { code: "21/19/09/002", lgaId: "21/19", wardId: "21/19/09", name: "TUDUN BICHI 'B'" },
  { code: "21/19/09/003", lgaId: "21/19", wardId: "21/19/09", name: "FADA" },
  { code: "21/19/09/004", lgaId: "21/19", wardId: "21/19/09", name: "UNG. LIMAN SIRAJO" },
  { code: "21/19/09/005", lgaId: "21/19", wardId: "21/19/09", name: "MADAMI A" },
  { code: "21/19/09/006", lgaId: "21/19", wardId: "21/19/09", name: "SABON GARI YAMMA" },
  { code: "21/19/09/007", lgaId: "21/19", wardId: "21/19/09", name: "UNITY BANK UPPER COURT AUDU SARKIN KUDI (AUDU SARKIN KUDI 'A')" },
  { code: "21/19/09/008", lgaId: "21/19", wardId: "21/19/09", name: "OPEN SPACE SABUWAR TUNGA (SABUWAR TUNGA)" },
  { code: "21/19/09/009", lgaId: "21/19", wardId: "21/19/09", name: "SABON GARIN GABAS" },
  { code: "21/19/09/010", lgaId: "21/19", wardId: "21/19/09", name: "UNG. UMMARUJE A" },
  { code: "21/19/09/011", lgaId: "21/19", wardId: "21/19/09", name: "UNG. UMMARUJE B" },
  { code: "21/19/09/012", lgaId: "21/19", wardId: "21/19/09", name: "KURMACHI PRIMARY SCHOOL (KURMACHI)" },
  { code: "21/19/09/013", lgaId: "21/19", wardId: "21/19/09", name: "GANDU DAN-GOGGO" },
  { code: "21/19/09/014", lgaId: "21/19", wardId: "21/19/09", name: "AUDA PRIMARY SCHOOL" },
  { code: "21/19/09/015", lgaId: "21/19", wardId: "21/19/09", name: "TSINTSINA PRIMARY SCHOOL" },
  { code: "21/19/09/016", lgaId: "21/19", wardId: "21/19/09", name: "BEHIND WASAGU PALACE" },
  { code: "21/19/09/017", lgaId: "21/19", wardId: "21/19/09", name: "GIDAN GURYA" },
  { code: "21/19/09/018", lgaId: "21/19", wardId: "21/19/09", name: "DADINKOWA PRIMARY SCHOOL" },
  { code: "21/19/09/019", lgaId: "21/19", wardId: "21/19/09", name: "UNGUWAR NASARAWA" },
  { code: "21/19/09/020", lgaId: "21/19", wardId: "21/19/09", name: "UNGUWAR SA'IDU PRIMARY SCHOOL" },
  { code: "21/19/09/021", lgaId: "21/19", wardId: "21/19/09", name: "MODEL PRIMARY SCHOOL WASAGU" },
  { code: "21/19/09/022", lgaId: "21/19", wardId: "21/19/09", name: "UNGUWAR KIGO" },
  { code: "21/19/09/023", lgaId: "21/19", wardId: "21/19/09", name: "TOWN DISPENSARY WASAGU" },
  { code: "21/19/09/024", lgaId: "21/19", wardId: "21/19/09", name: "WASAGU JIBO PRIMARY SCHOOL" },
  { code: "21/19/09/025", lgaId: "21/19", wardId: "21/19/09", name: "KUKA PRIMARY SCHOOL" },
  { code: "21/19/09/026", lgaId: "21/19", wardId: "21/19/09", name: "TANGARAM PRIMARY SCHOOL" },
  { code: "21/19/09/027", lgaId: "21/19", wardId: "21/19/09", name: "KASUWAR GANDU DANGOGO" },
  { code: "21/19/10/001", lgaId: "21/19", wardId: "21/19/10", name: "GIDAN YALMO" },
  { code: "21/19/10/002", lgaId: "21/19", wardId: "21/19/10", name: "GANGAREN SHINDI" },
  { code: "21/19/10/003", lgaId: "21/19", wardId: "21/19/10", name: "GIDAN WARI" },
  { code: "21/19/10/004", lgaId: "21/19", wardId: "21/19/10", name: "DAN BANGANE" },
  { code: "21/19/10/005", lgaId: "21/19", wardId: "21/19/10", name: "OPEN SPACE KAMPANI GAWO (KAMPANI GAWO)" },
  { code: "21/19/10/006", lgaId: "21/19", wardId: "21/19/10", name: "DONKA" },
  { code: "21/19/10/007", lgaId: "21/19", wardId: "21/19/10", name: "RIJIYAR FROMA" },
  { code: "21/19/10/008", lgaId: "21/19", wardId: "21/19/10", name: "GIDAN SHINDI" },
  { code: "21/19/10/009", lgaId: "21/19", wardId: "21/19/10", name: "GANGAREN YALMO PRIMARY SCHOOL" },
  { code: "21/19/10/010", lgaId: "21/19", wardId: "21/19/10", name: "HELGE MELO" },
  { code: "21/19/10/011", lgaId: "21/19", wardId: "21/19/10", name: "UNGUWAR ROGO" },
  { code: "21/19/10/012", lgaId: "21/19", wardId: "21/19/10", name: "KUGDA DANWERE PRIMARY SCHOOL" },
  { code: "21/19/10/013", lgaId: "21/19", wardId: "21/19/10", name: "NOMAN WADE TAFKI" },
  { code: "21/19/11/001", lgaId: "21/19", wardId: "21/19/11", name: "GIDAN RANE" },
  { code: "21/19/11/002", lgaId: "21/19", wardId: "21/19/11", name: "ILLABRE" },
  { code: "21/19/11/003", lgaId: "21/19", wardId: "21/19/11", name: "KAPSAPI" },
  { code: "21/19/11/004", lgaId: "21/19", wardId: "21/19/11", name: "GIDAN SUYA" },
  { code: "21/19/11/005", lgaId: "21/19", wardId: "21/19/11", name: "GANGAREN YELE" },
  { code: "21/19/11/006", lgaId: "21/19", wardId: "21/19/11", name: "ISRANGE PRIMARY SCHOOL (ISRANGI)" },
  { code: "21/19/11/007", lgaId: "21/19", wardId: "21/19/11", name: "BERBERU PRIMARY SCHOOL (BERBERU)" },
  { code: "21/19/11/008", lgaId: "21/19", wardId: "21/19/11", name: "TUNGAN BIZO I" },
  { code: "21/19/11/009", lgaId: "21/19", wardId: "21/19/11", name: "TUNGAN BIZO II" },
  { code: "21/19/11/010", lgaId: "21/19", wardId: "21/19/11", name: "UKUHU" },
  { code: "21/19/11/011", lgaId: "21/19", wardId: "21/19/11", name: "TUNGAN MAJE PRIMARY SCHOOL" },
  { code: "21/20/01/001", lgaId: "21/20", wardId: "21/20/01", name: "KOMA MAKARANTA" },
  { code: "21/20/01/002", lgaId: "21/20", wardId: "21/20/01", name: "TUNGA ALH. SANI" },
  { code: "21/20/01/003", lgaId: "21/20", wardId: "21/20/01", name: "UNG. BAKIN RUWA" },
  { code: "21/20/01/004", lgaId: "21/20", wardId: "21/20/01", name: "TUNGAN MAKERI" },
  { code: "21/20/01/005", lgaId: "21/20", wardId: "21/20/01", name: "GUNGUN YARIMAWA" },
  { code: "21/20/01/006", lgaId: "21/20", wardId: "21/20/01", name: "CHULU G/HAKIMI" },
  { code: "21/20/01/007", lgaId: "21/20", wardId: "21/20/01", name: "CHULU G/NOMA SULE" },
  { code: "21/20/01/008", lgaId: "21/20", wardId: "21/20/01", name: "YITA VILLAGE" },
  { code: "21/20/01/009", lgaId: "21/20", wardId: "21/20/01", name: "KOMA MAKARANTA" },
  { code: "21/20/02/001", lgaId: "21/20", wardId: "21/20/02", name: "HIKIYA" },
  { code: "21/20/02/002", lgaId: "21/20", wardId: "21/20/02", name: "KOFAR MAGINGA" },
  { code: "21/20/02/003", lgaId: "21/20", wardId: "21/20/02", name: "BAHA G/HAKIMI" },
  { code: "21/20/02/004", lgaId: "21/20", wardId: "21/20/02", name: "RUKUBALO PRIMARY SCHOOL" },
  { code: "21/20/02/005", lgaId: "21/20", wardId: "21/20/02", name: "HIMAMBIRO G/HAKIMI ISYAKA 'A'" },
  { code: "21/20/02/006", lgaId: "21/20", wardId: "21/20/02", name: "HINAMBIRO G/HAKIMI 'B'" },
  { code: "21/20/02/007", lgaId: "21/20", wardId: "21/20/02", name: "BAHA PRIMARY SCHOOL" },
  { code: "21/20/02/008", lgaId: "21/20", wardId: "21/20/02", name: "RUKUBALO G/HAKIMI" },
  { code: "21/20/02/009", lgaId: "21/20", wardId: "21/20/02", name: "MURTALA SEC. SCH." },
  { code: "21/20/02/010", lgaId: "21/20", wardId: "21/20/02", name: "UNGUWAR BOHOLE" },
  { code: "21/20/02/011", lgaId: "21/20", wardId: "21/20/02", name: "NITEL" },
  { code: "21/20/03/001", lgaId: "21/20", wardId: "21/20/03", name: "KANGUNGU JIJIMA" },
  { code: "21/20/03/002", lgaId: "21/20", wardId: "21/20/03", name: "JIJIMA FARANSAWA" },
  { code: "21/20/03/003", lgaId: "21/20", wardId: "21/20/03", name: "TUNGAN MAISHAGALI" },
  { code: "21/20/03/004", lgaId: "21/20", wardId: "21/20/03", name: "UNG. KUKA" },
  { code: "21/20/03/005", lgaId: "21/20", wardId: "21/20/03", name: "JIJIMA SARKI" },
  { code: "21/20/03/006", lgaId: "21/20", wardId: "21/20/03", name: "BARIKI" },
  { code: "21/20/03/007", lgaId: "21/20", wardId: "21/20/03", name: "UTSUN" },
  { code: "21/20/03/008", lgaId: "21/20", wardId: "21/20/03", name: "T/NOMA/T/ROGO" },
  { code: "21/20/04/001", lgaId: "21/20", wardId: "21/20/04", name: "TONDI MAKARANTA HILALA" },
  { code: "21/20/04/002", lgaId: "21/20", wardId: "21/20/04", name: "TONDI MAKARANTA GGSC" },
  { code: "21/20/04/003", lgaId: "21/20", wardId: "21/20/04", name: "TILLO BUNZAWA" },
  { code: "21/20/04/004", lgaId: "21/20", wardId: "21/20/04", name: "TSOHON TONDI" },
  { code: "21/20/04/005", lgaId: "21/20", wardId: "21/20/04", name: "HILI KULA" },
  { code: "21/20/04/006", lgaId: "21/20", wardId: "21/20/04", name: "HELA/YABON RUWA/UHUN 'A'" },
  { code: "21/20/04/007", lgaId: "21/20", wardId: "21/20/04", name: "ROFIA/IKUM" },
  { code: "21/20/04/008", lgaId: "21/20", wardId: "21/20/04", name: "TONDI GADA/GUSAU" },
  { code: "21/20/04/009", lgaId: "21/20", wardId: "21/20/04", name: "GUNGUN SAKACE/TSAWA" },
  { code: "21/20/04/010", lgaId: "21/20", wardId: "21/20/04", name: "HELA / YABOUR RUNAN / UHUN 'B'" },
  { code: "21/20/04/011", lgaId: "21/20", wardId: "21/20/04", name: "TONDI GADA GUSAU DISPENSARY" },
  { code: "21/20/04/012", lgaId: "21/20", wardId: "21/20/04", name: "TSOHON TONDI/SAWABU (OPEN SPACE)" },
  { code: "21/20/04/013", lgaId: "21/20", wardId: "21/20/04", name: "TONDI MAKARANTA HILALA II" },
  { code: "21/20/04/014", lgaId: "21/20", wardId: "21/20/04", name: "COMPUTER BASED TESTING CENTRE" },
  { code: "21/20/04/015", lgaId: "21/20", wardId: "21/20/04", name: "LOW COST PRIMARY SCHOOL" },
  { code: "21/20/04/016", lgaId: "21/20", wardId: "21/20/04", name: "HELLA HIGH COURT" },
  { code: "21/20/04/017", lgaId: "21/20", wardId: "21/20/04", name: "HELA YABON KUKA" },
  { code: "21/20/04/018", lgaId: "21/20", wardId: "21/20/04", name: "HELA YABON RUWA UHU C OPEN SPACE" },
  { code: "21/20/05/001", lgaId: "21/20", wardId: "21/20/05", name: "SHAGON GORO" },
  { code: "21/20/05/002", lgaId: "21/20", wardId: "21/20/05", name: "SABON GARI PRIMARY SCHOOL" },
  { code: "21/20/05/003", lgaId: "21/20", wardId: "21/20/05", name: "GARKAR MALAM TSOHO" },
  { code: "21/20/05/004", lgaId: "21/20", wardId: "21/20/05", name: "GARKAR ALH. DANLADI" },
  { code: "21/20/05/005", lgaId: "21/20", wardId: "21/20/05", name: "GARKAR ALH. KANE" },
  { code: "21/20/05/006", lgaId: "21/20", wardId: "21/20/05", name: "GARKAR MAGATAKARDA" },
  { code: "21/20/05/007", lgaId: "21/20", wardId: "21/20/05", name: "GARKAR SARKI" },
  { code: "21/20/05/008", lgaId: "21/20", wardId: "21/20/05", name: "PALACE PRIMARY SCHOOL 'A'" },
  { code: "21/20/05/009", lgaId: "21/20", wardId: "21/20/05", name: "PALACE PRIMARY SCHOOL B" },
  { code: "21/20/05/010", lgaId: "21/20", wardId: "21/20/05", name: "SABON GARI PRIMARY SCHOOL II" },
  { code: "21/20/05/011", lgaId: "21/20", wardId: "21/20/05", name: "STATE LIBRARY" },
  { code: "21/20/05/012", lgaId: "21/20", wardId: "21/20/05", name: "UNGUWAR DANGALADIMA" },
  { code: "21/20/05/013", lgaId: "21/20", wardId: "21/20/05", name: "POLICE BARRACKS" },
  { code: "21/20/05/014", lgaId: "21/20", wardId: "21/20/05", name: "UNGUWAR MALAM ILIYA" },
  { code: "21/20/05/015", lgaId: "21/20", wardId: "21/20/05", name: "SABON GARI PRIMARY SCH." },
  { code: "21/20/05/016", lgaId: "21/20", wardId: "21/20/05", name: "MALTAL BUNU J S S" },
  { code: "21/20/05/017", lgaId: "21/20", wardId: "21/20/05", name: "KASUWAR KAMBARI" },
  { code: "21/20/05/018", lgaId: "21/20", wardId: "21/20/05", name: "GARKAR SARKI" },
  { code: "21/20/05/019", lgaId: "21/20", wardId: "21/20/05", name: "SARKIN YAKI OPEN SPACE" },
  { code: "21/20/05/020", lgaId: "21/20", wardId: "21/20/05", name: "POST OFFICE" },
  { code: "21/20/06/001", lgaId: "21/20", wardId: "21/20/06", name: "GANKAR ALH. MAIGANDI" },
  { code: "21/20/06/002", lgaId: "21/20", wardId: "21/20/06", name: "WALI PRIMARY SCHOOL 'A'" },
  { code: "21/20/06/003", lgaId: "21/20", wardId: "21/20/06", name: "WALI PRIMARY SCHOOL 'B'" },
  { code: "21/20/06/004", lgaId: "21/20", wardId: "21/20/06", name: "GARKAR MAL. NA FARANSI" },
  { code: "21/20/06/005", lgaId: "21/20", wardId: "21/20/06", name: "GARKAN SA'ADU MAI KWANO" },
  { code: "21/20/06/006", lgaId: "21/20", wardId: "21/20/06", name: "G/S.T." },
  { code: "21/20/06/007", lgaId: "21/20", wardId: "21/20/06", name: "NYSC ZONAL OFFICE" },
  { code: "21/20/06/008", lgaId: "21/20", wardId: "21/20/06", name: "G/M NABAKABE" },
  { code: "21/20/06/009", lgaId: "21/20", wardId: "21/20/06", name: "SAIDU MAKERI ILLELA (OPEN SPACE)" },
  { code: "21/20/06/010", lgaId: "21/20", wardId: "21/20/06", name: "YAURI TOWN HALL" },
  { code: "21/20/06/011", lgaId: "21/20", wardId: "21/20/06", name: "UNGUWAR DOSO" },
  { code: "21/20/06/012", lgaId: "21/20", wardId: "21/20/06", name: "UNGUWAR MALAMAI (OPEN SPACE)" },
  { code: "21/20/06/013", lgaId: "21/20", wardId: "21/20/06", name: "UNGUWAR MALAMAI DISPENSARY" },
  { code: "21/20/07/001", lgaId: "21/20", wardId: "21/20/07", name: "WAJE PRIMARY SCHOOL 'A'" },
  { code: "21/20/07/002", lgaId: "21/20", wardId: "21/20/07", name: "T/BINDIGA" },
  { code: "21/20/07/003", lgaId: "21/20", wardId: "21/20/07", name: "HUTAWA PRIMARY SCHOOL" },
  { code: "21/20/07/004", lgaId: "21/20", wardId: "21/20/07", name: "WORKSHOP" },
  { code: "21/20/07/005", lgaId: "21/20", wardId: "21/20/07", name: "PRISON YARD" },
  { code: "21/20/07/006", lgaId: "21/20", wardId: "21/20/07", name: "G/NOMA" },
  { code: "21/20/07/007", lgaId: "21/20", wardId: "21/20/07", name: "G/ALH. ANARUWA" },
  { code: "21/20/07/008", lgaId: "21/20", wardId: "21/20/07", name: "UNG. KABO" },
  { code: "21/20/07/009", lgaId: "21/20", wardId: "21/20/07", name: "UNG SARKAWA" },
  { code: "21/20/07/010", lgaId: "21/20", wardId: "21/20/07", name: "ABARSHI SEC. SCH." },
  { code: "21/20/07/011", lgaId: "21/20", wardId: "21/20/07", name: "GIDAN CUSTOM" },
  { code: "21/20/07/012", lgaId: "21/20", wardId: "21/20/07", name: "GOVT. SEC. SCHOOL" },
  { code: "21/20/07/013", lgaId: "21/20", wardId: "21/20/07", name: "UNGUWAR SARKAWA 'B' (OPEN SPACE)" },
  { code: "21/20/07/014", lgaId: "21/20", wardId: "21/20/07", name: "POLICE QUARTERS" },
  { code: "21/20/07/015", lgaId: "21/20", wardId: "21/20/07", name: "SUB TRAESURY" },
  { code: "21/20/07/016", lgaId: "21/20", wardId: "21/20/07", name: "UNG. MAI DAMA MAI KILISHI" },
  { code: "21/20/07/017", lgaId: "21/20", wardId: "21/20/07", name: "NASARAWA PRI. SCHOOL" },
  { code: "21/20/07/018", lgaId: "21/20", wardId: "21/20/07", name: "GIDAN KOTU" },
  { code: "21/20/08/001", lgaId: "21/20", wardId: "21/20/08", name: "GARKAR YAN TAWAYE" },
  { code: "21/20/08/002", lgaId: "21/20", wardId: "21/20/08", name: "GARKAR BASIRU" },
  { code: "21/20/08/003", lgaId: "21/20", wardId: "21/20/08", name: "G/ALH. MAIBARIKI 'A'" },
  { code: "21/20/08/004", lgaId: "21/20", wardId: "21/20/08", name: "G/ALH. MAIBARIKI 'B'" },
  { code: "21/20/08/005", lgaId: "21/20", wardId: "21/20/08", name: "G/SARKIN ALARU" },
  { code: "21/20/08/006", lgaId: "21/20", wardId: "21/20/08", name: "G/ALH - MANU" },
  { code: "21/20/08/007", lgaId: "21/20", wardId: "21/20/08", name: "G/WALI" },
  { code: "21/20/08/008", lgaId: "21/20", wardId: "21/20/08", name: "G/M NA ANNABI" },
  { code: "21/20/08/009", lgaId: "21/20", wardId: "21/20/08", name: "TSOHUWAR TASHA" },
  { code: "21/20/08/010", lgaId: "21/20", wardId: "21/20/08", name: "G/YAR YAURI" },
  { code: "21/20/08/011", lgaId: "21/20", wardId: "21/20/08", name: "TURAKU" },
  { code: "21/20/08/012", lgaId: "21/20", wardId: "21/20/08", name: "UNG. YANKILISHI" },
  { code: "21/20/08/013", lgaId: "21/20", wardId: "21/20/08", name: "UNG. BARMO" },
  { code: "21/20/08/014", lgaId: "21/20", wardId: "21/20/08", name: "KANDAHAR" },
  { code: "21/20/08/015", lgaId: "21/20", wardId: "21/20/08", name: "NIZAMIYYA PRI. SCH" },
  { code: "21/20/08/016", lgaId: "21/20", wardId: "21/20/08", name: "NIZAMIYYA NURSERY SCHOOL" },
  { code: "21/20/08/017", lgaId: "21/20", wardId: "21/20/08", name: "VETERINARY CLINIC" },
  { code: "21/20/08/018", lgaId: "21/20", wardId: "21/20/08", name: "KASUWAN YAN TANKWA" },
  { code: "21/20/09/001", lgaId: "21/20", wardId: "21/20/09", name: "GARKAN SARKIN PAWA JIDO" },
  { code: "21/20/09/002", lgaId: "21/20", wardId: "21/20/09", name: "G/ALH. SALELE TELA" },
  { code: "21/20/09/003", lgaId: "21/20", wardId: "21/20/09", name: "ZANGO PRIMARY SCHOOL" },
  { code: "21/20/09/004", lgaId: "21/20", wardId: "21/20/09", name: "GIDAN HABIBU BALA" },
  { code: "21/20/09/005", lgaId: "21/20", wardId: "21/20/09", name: "GIDAN AUDU TILLITI" },
  { code: "21/20/09/006", lgaId: "21/20", wardId: "21/20/09", name: "TSAMIYAR CINEMA" },
  { code: "21/20/09/007", lgaId: "21/20", wardId: "21/20/09", name: "G/TUNDE BAYARBE" },
  { code: "21/20/09/008", lgaId: "21/20", wardId: "21/20/09", name: "ILLELA PHC" },
  { code: "21/20/09/009", lgaId: "21/20", wardId: "21/20/09", name: "AMIR ABDULLAHI NIZAMIYYA" },
  { code: "21/20/09/010", lgaId: "21/20", wardId: "21/20/09", name: "UNG MALAM BABA" },
  { code: "21/20/09/011", lgaId: "21/20", wardId: "21/20/09", name: "L.G.E.A NI'IMA" },
  { code: "21/20/10/001", lgaId: "21/20", wardId: "21/20/10", name: "ZAMARE PRIMARY SCHOOL" },
  { code: "21/20/10/002", lgaId: "21/20", wardId: "21/20/10", name: "ZAMARE ALH. KUTA" },
  { code: "21/20/10/003", lgaId: "21/20", wardId: "21/20/10", name: "BARISHI" },
  { code: "21/20/10/004", lgaId: "21/20", wardId: "21/20/10", name: "ALH. SHARRU JALBABU" },
  { code: "21/20/10/005", lgaId: "21/20", wardId: "21/20/10", name: "G/HARUNA DOGOJI" },
  { code: "21/20/10/006", lgaId: "21/20", wardId: "21/20/10", name: "UNG. DAMISA 'A'" },
  { code: "21/20/10/007", lgaId: "21/20", wardId: "21/20/10", name: "GARKAR YAHAYA UKANGALA" },
  { code: "21/20/10/008", lgaId: "21/20", wardId: "21/20/10", name: "KANGUNGU ZAMARE" },
  { code: "21/20/10/009", lgaId: "21/20", wardId: "21/20/10", name: "HIBIRABU PRIMARY SCHOOL" },
  { code: "21/20/10/010", lgaId: "21/20", wardId: "21/20/10", name: "ZAMARE HEALTH CARE CENTRE" },
  { code: "21/20/10/011", lgaId: "21/20", wardId: "21/20/10", name: "ZAMARE CENTRE GARAGE" },
  { code: "21/20/10/012", lgaId: "21/20", wardId: "21/20/10", name: "BARISHI GDSS" },
  { code: "21/21/01/001", lgaId: "21/21", wardId: "21/21/01", name: "BEDI FADA 'A'" },
  { code: "21/21/01/002", lgaId: "21/21", wardId: "21/21/01", name: "UNG. PANSI UBANDAWAKI" },
  { code: "21/21/01/003", lgaId: "21/21", wardId: "21/21/01", name: "UNG. JOJI" },
  { code: "21/21/01/004", lgaId: "21/21", wardId: "21/21/01", name: "UNG. S/FAWA" },
  { code: "21/21/01/005", lgaId: "21/21", wardId: "21/21/01", name: "UNG. G/TAMBARI" },
  { code: "21/21/01/006", lgaId: "21/21", wardId: "21/21/01", name: "UNG. GARA" },
  { code: "21/21/01/007", lgaId: "21/21", wardId: "21/21/01", name: "KWANCI MANGA" },
  { code: "21/21/01/008", lgaId: "21/21", wardId: "21/21/01", name: "SOMDARO" },
  { code: "21/21/01/009", lgaId: "21/21", wardId: "21/21/01", name: "GAMJI DAKO" },
  { code: "21/21/01/010", lgaId: "21/21", wardId: "21/21/01", name: "DOMO YUMU" },
  { code: "21/21/01/011", lgaId: "21/21", wardId: "21/21/01", name: "ZAGDERI" },
  { code: "21/21/01/012", lgaId: "21/21", wardId: "21/21/01", name: "BEDI PADA B" },
  { code: "21/21/01/013", lgaId: "21/21", wardId: "21/21/01", name: "GOVT.DAY SES. SCH. BEDI" },
  { code: "21/21/01/014", lgaId: "21/21", wardId: "21/21/01", name: "U.M.U RIMI OPEN SPACE" },
  { code: "21/21/01/015", lgaId: "21/21", wardId: "21/21/01", name: "DONGO HARUNA KWANCI MANGA AREA" },
  { code: "21/21/01/016", lgaId: "21/21", wardId: "21/21/01", name: "DONGO PRIMARY SCHOOL" },
  { code: "21/21/01/017", lgaId: "21/21", wardId: "21/21/01", name: "FILIN JIRGI AREA" },
  { code: "21/21/01/018", lgaId: "21/21", wardId: "21/21/01", name: "KWEZGA PRIMARY SCHOOL" },
  { code: "21/21/01/019", lgaId: "21/21", wardId: "21/21/01", name: "ZAGDERI PRIMARY SCHOOL" },
  { code: "21/21/01/020", lgaId: "21/21", wardId: "21/21/01", name: "UNG. SARKIN HAUSAWA BEDI" },
  { code: "21/21/02/001", lgaId: "21/21", wardId: "21/21/02", name: "DABAI FADA" },
  { code: "21/21/02/002", lgaId: "21/21", wardId: "21/21/02", name: "SABON G/DABARI" },
  { code: "21/21/02/003", lgaId: "21/21", wardId: "21/21/02", name: "UMAMA MUSA 'A'" },
  { code: "21/21/02/004", lgaId: "21/21", wardId: "21/21/02", name: "UMANA MUSA" },
  { code: "21/21/02/005", lgaId: "21/21", wardId: "21/21/02", name: "B/GALADIMA" },
  { code: "21/21/02/006", lgaId: "21/21", wardId: "21/21/02", name: "RESGE DUMBI" },
  { code: "21/21/02/007", lgaId: "21/21", wardId: "21/21/02", name: "UNG. M. MARGISHI" },
  { code: "21/21/02/008", lgaId: "21/21", wardId: "21/21/02", name: "KWENDU" },
  { code: "21/21/02/009", lgaId: "21/21", wardId: "21/21/02", name: "UNG. S/UBAN DAWAKI" },
  { code: "21/21/02/010", lgaId: "21/21", wardId: "21/21/02", name: "BANTO WUYA" },
  { code: "21/21/02/011", lgaId: "21/21", wardId: "21/21/02", name: "DABAI MARKET" },
  { code: "21/21/02/012", lgaId: "21/21", wardId: "21/21/02", name: "UKOTO PRIMARY SCHOOL" },
  { code: "21/21/02/013", lgaId: "21/21", wardId: "21/21/02", name: "LAYIN BAKO TESE" },
  { code: "21/21/02/014", lgaId: "21/21", wardId: "21/21/02", name: "GOMMAWA" },
  { code: "21/21/02/015", lgaId: "21/21", wardId: "21/21/02", name: "AGATA USMAN S/KIDI" },
  { code: "21/21/02/016", lgaId: "21/21", wardId: "21/21/02", name: "ASIBITIN SEMSAWNE" },
  { code: "21/21/02/017", lgaId: "21/21", wardId: "21/21/02", name: "UNG. DAURA GALADIMA" },
  { code: "21/21/03/001", lgaId: "21/21", wardId: "21/21/03", name: "ISGOGO FADA" },
  { code: "21/21/03/002", lgaId: "21/21", wardId: "21/21/03", name: "KARKARA DAGO" },
  { code: "21/21/03/003", lgaId: "21/21", wardId: "21/21/03", name: "UNG. GALADIMA" },
  { code: "21/21/03/004", lgaId: "21/21", wardId: "21/21/03", name: "JAMBO" },
  { code: "21/21/03/005", lgaId: "21/21", wardId: "21/21/03", name: "ZANGINA" },
  { code: "21/21/03/006", lgaId: "21/21", wardId: "21/21/03", name: "UTUMU ISGOGO" },
  { code: "21/21/03/007", lgaId: "21/21", wardId: "21/21/03", name: "ISGOGO DAY SEC. SCH." },
  { code: "21/21/03/008", lgaId: "21/21", wardId: "21/21/03", name: "GAMBO GOMO DAGO" },
  { code: "21/21/03/009", lgaId: "21/21", wardId: "21/21/03", name: "DONKA(2) PRIMARY SCHOOL DAGO" },
  { code: "21/21/03/010", lgaId: "21/21", wardId: "21/21/03", name: "KAGADAMA DAGO PRI. SCH." },
  { code: "21/21/03/011", lgaId: "21/21", wardId: "21/21/03", name: "DONKA(1) PRIMARY SCHOOL" },
  { code: "21/21/03/012", lgaId: "21/21", wardId: "21/21/03", name: "JAMBO PRIMARY SCHOOL KADIMTI" },
  { code: "21/21/04/001", lgaId: "21/21", wardId: "21/21/04", name: "AMANAWA PRIMARY SCHOOL" },
  { code: "21/21/04/002", lgaId: "21/21", wardId: "21/21/04", name: "UNG. BAWA D/GUJIYA 'A'" },
  { code: "21/21/04/003", lgaId: "21/21", wardId: "21/21/04", name: "UNG. BAWA D/GUDIYA 'B'" },
  { code: "21/21/04/004", lgaId: "21/21", wardId: "21/21/04", name: "ELEMBELU" },
  { code: "21/21/04/005", lgaId: "21/21", wardId: "21/21/04", name: "UNG. GUJIYA MAGAJI" },
  { code: "21/21/04/006", lgaId: "21/21", wardId: "21/21/04", name: "MADUGU" },
  { code: "21/21/04/007", lgaId: "21/21", wardId: "21/21/04", name: "MAGORO" },
  { code: "21/21/04/008", lgaId: "21/21", wardId: "21/21/04", name: "UNG. MANGA" },
  { code: "21/21/04/009", lgaId: "21/21", wardId: "21/21/04", name: "RIO" },
  { code: "21/21/04/010", lgaId: "21/21", wardId: "21/21/04", name: "UNG. S/DUTSE" },
  { code: "21/21/04/011", lgaId: "21/21", wardId: "21/21/04", name: "UNG. DUSTE USHE" },
  { code: "21/21/04/012", lgaId: "21/21", wardId: "21/21/04", name: "MANGORON WABE" },
  { code: "21/21/04/013", lgaId: "21/21", wardId: "21/21/04", name: "UNGUWAR KUTARE LEPROSY CENTRE" },
  { code: "21/21/04/014", lgaId: "21/21", wardId: "21/21/04", name: "SARKU PRIMARY SCHOOL" },
  { code: "21/21/04/015", lgaId: "21/21", wardId: "21/21/04", name: "UNGUWAR RIMI TOLL GATE" },
  { code: "21/21/04/016", lgaId: "21/21", wardId: "21/21/04", name: "GOVERNMENT SCIENCE COLLEGE ZURU" },
  { code: "21/21/04/017", lgaId: "21/21", wardId: "21/21/04", name: "UKAMBO PRIMARY SCHOOL" },
  { code: "21/21/04/018", lgaId: "21/21", wardId: "21/21/04", name: "UDUNKUDU PRIMARY SCHOOL" },
  { code: "21/21/04/019", lgaId: "21/21", wardId: "21/21/04", name: "GAZZI PRIMARY SCHOOL" },
  { code: "21/21/04/020", lgaId: "21/21", wardId: "21/21/04", name: "MAGORO PRIMARY SCHOOL" },
  { code: "21/21/04/021", lgaId: "21/21", wardId: "21/21/04", name: "TUNGAR MAESA" },
  { code: "21/21/04/022", lgaId: "21/21", wardId: "21/21/04", name: "SUGA PRIMARY SCHOOL" },
  { code: "21/21/04/023", lgaId: "21/21", wardId: "21/21/04", name: "KBARMA DISPENSARY" },
  { code: "21/21/04/024", lgaId: "21/21", wardId: "21/21/04", name: "TARU DANGE PRIMARY SCHOOL" },
  { code: "21/21/04/025", lgaId: "21/21", wardId: "21/21/04", name: "AKUMU DISPENSARY" },
  { code: "21/21/05/001", lgaId: "21/21", wardId: "21/21/05", name: "G/AUDU BENA" },
  { code: "21/21/05/002", lgaId: "21/21", wardId: "21/21/05", name: "G/BAKI" },
  { code: "21/21/05/003", lgaId: "21/21", wardId: "21/21/05", name: "G/DAMATURU" },
  { code: "21/21/05/004", lgaId: "21/21", wardId: "21/21/05", name: "G/S/MAI DOYA" },
  { code: "21/21/05/005", lgaId: "21/21", wardId: "21/21/05", name: "G/TUKUR" },
  { code: "21/21/05/006", lgaId: "21/21", wardId: "21/21/05", name: "G/ALH BUDO" },
  { code: "21/21/05/007", lgaId: "21/21", wardId: "21/21/05", name: "SAMI GOMO PRIMARY SCHOOL 'A'" },
  { code: "21/21/05/008", lgaId: "21/21", wardId: "21/21/05", name: "SAMI GOMO PRIMARY SCHOOL 'B'" },
  { code: "21/21/05/009", lgaId: "21/21", wardId: "21/21/05", name: "DANGA GOMO PRIMARY SCHOOL" },
  { code: "21/21/05/010", lgaId: "21/21", wardId: "21/21/05", name: "EMIRS PALACE" },
  { code: "21/21/05/011", lgaId: "21/21", wardId: "21/21/05", name: "TASHAR RIMI" },
  { code: "21/21/05/012", lgaId: "21/21", wardId: "21/21/05", name: "GARKAR RAFIN ZURU A" },
  { code: "21/21/05/013", lgaId: "21/21", wardId: "21/21/05", name: "G.B.O. 'A'" },
  { code: "21/21/05/014", lgaId: "21/21", wardId: "21/21/05", name: "G.B.O." },
  { code: "21/21/05/015", lgaId: "21/21", wardId: "21/21/05", name: "G.R.A." },
  { code: "21/21/05/016", lgaId: "21/21", wardId: "21/21/05", name: "OLD ZIE" },
  { code: "21/21/05/017", lgaId: "21/21", wardId: "21/21/05", name: "DAMBO GOMO" },
  { code: "21/21/05/018", lgaId: "21/21", wardId: "21/21/05", name: "ZANGO LANGARE" },
  { code: "21/21/05/019", lgaId: "21/21", wardId: "21/21/05", name: "GARKAR MELI" },
  { code: "21/21/05/020", lgaId: "21/21", wardId: "21/21/05", name: "GARKAR AUDU BENA" },
  { code: "21/21/05/021", lgaId: "21/21", wardId: "21/21/05", name: "FAKAI GUEST HOUSE" },
  { code: "21/21/05/022", lgaId: "21/21", wardId: "21/21/05", name: "GARKAR ALH. MUSA AGEGE" },
  { code: "21/21/05/023", lgaId: "21/21", wardId: "21/21/05", name: "LATE ALH. ALMU RESIDENCE" },
  { code: "21/21/05/024", lgaId: "21/21", wardId: "21/21/05", name: "WATER BOARD" },
  { code: "21/21/05/025", lgaId: "21/21", wardId: "21/21/05", name: "UHOLA TUDUN WADA" },
  { code: "21/21/05/026", lgaId: "21/21", wardId: "21/21/05", name: "GARKAN SALIHU SAKABA" },
  { code: "21/21/05/027", lgaId: "21/21", wardId: "21/21/05", name: "GARKAR MAIBATALIYA" },
  { code: "21/21/05/028", lgaId: "21/21", wardId: "21/21/05", name: "STATE LIBRARY" },
  { code: "21/21/05/029", lgaId: "21/21", wardId: "21/21/05", name: "OPEN SPACE LATE GHANDI GANTA RESIDENCE" },
  { code: "21/21/05/030", lgaId: "21/21", wardId: "21/21/05", name: "ZANGA I GG GOMO" },
  { code: "21/21/05/031", lgaId: "21/21", wardId: "21/21/05", name: "TRAINING CENTER SABON KASUWA ZURU" },
  { code: "21/21/05/032", lgaId: "21/21", wardId: "21/21/05", name: "GIDAN RADIO ZURU" },
  { code: "21/21/05/033", lgaId: "21/21", wardId: "21/21/05", name: "KALHU" },
  { code: "21/21/05/034", lgaId: "21/21", wardId: "21/21/05", name: "UNGUWAN SARKIN HAUSAWA" },
  { code: "21/21/05/035", lgaId: "21/21", wardId: "21/21/05", name: "TASHAR RIMI ROUNDABOUT" },
  { code: "21/21/05/036", lgaId: "21/21", wardId: "21/21/05", name: "GARKAR WALI" },
  { code: "21/21/05/037", lgaId: "21/21", wardId: "21/21/05", name: "MANGORORIN BYE PASS" },
  { code: "21/21/05/038", lgaId: "21/21", wardId: "21/21/05", name: "NAGWANDU OVERHEAD TANK" },
  { code: "21/21/05/039", lgaId: "21/21", wardId: "21/21/05", name: "LATE UMARU MATO RESIDENCE" },
  { code: "21/21/05/040", lgaId: "21/21", wardId: "21/21/05", name: "OPEN SPACE GARKAN MANU GWALLI" },
  { code: "21/21/05/041", lgaId: "21/21", wardId: "21/21/05", name: "DOGA" },
  { code: "21/21/05/042", lgaId: "21/21", wardId: "21/21/05", name: "RAFIN MOSE DISPENSARY" },
  { code: "21/21/05/043", lgaId: "21/21", wardId: "21/21/05", name: "ZANGA III SHALA" },
  { code: "21/21/05/044", lgaId: "21/21", wardId: "21/21/05", name: "LOW COST" },
  { code: "21/21/05/045", lgaId: "21/21", wardId: "21/21/05", name: "ZANGA II BABA GWENTA" },
  { code: "21/21/05/046", lgaId: "21/21", wardId: "21/21/05", name: "MANGORORIN DAMBO GOMO" },
  { code: "21/21/05/047", lgaId: "21/21", wardId: "21/21/05", name: "GARKAR JIBO INEC" },
  { code: "21/21/06/001", lgaId: "21/21", wardId: "21/21/06", name: "G/KIRSO" },
  { code: "21/21/06/002", lgaId: "21/21", wardId: "21/21/06", name: "G/S/BUNU 'A'" },
  { code: "21/21/06/003", lgaId: "21/21", wardId: "21/21/06", name: "G/S/BUNU" },
  { code: "21/21/06/004", lgaId: "21/21", wardId: "21/21/06", name: "TUDUN WADA P.S. (G/R.S MAIDAWA)" },
  { code: "21/21/06/005", lgaId: "21/21", wardId: "21/21/06", name: "G/S/RIKOTO" },
  { code: "21/21/06/006", lgaId: "21/21", wardId: "21/21/06", name: "S/G/RIKOTO PRIMARY SCHOOL" },
  { code: "21/21/06/007", lgaId: "21/21", wardId: "21/21/06", name: "TWINS QUARTERS" },
  { code: "21/21/06/008", lgaId: "21/21", wardId: "21/21/06", name: "VET. CLINIC" },
  { code: "21/21/06/009", lgaId: "21/21", wardId: "21/21/06", name: "TUNGAR DORO" },
  { code: "21/21/06/010", lgaId: "21/21", wardId: "21/21/06", name: "PHC RIKOTO" },
  { code: "21/21/06/011", lgaId: "21/21", wardId: "21/21/06", name: "SAFIYANU UNIT OPEN SPACE" },
  { code: "21/21/06/012", lgaId: "21/21", wardId: "21/21/06", name: "UNGUWAR SABA (OPEN SPACE)" },
  { code: "21/21/06/013", lgaId: "21/21", wardId: "21/21/06", name: "GIDAN KIFI" },
  { code: "21/21/06/014", lgaId: "21/21", wardId: "21/21/06", name: "ZONAL H/COURT RIKOTO" },
  { code: "21/21/06/015", lgaId: "21/21", wardId: "21/21/06", name: "TOKO MAGAJI PRI. SCHOOL" },
  { code: "21/21/06/016", lgaId: "21/21", wardId: "21/21/06", name: "TUDUN WADA PRIMARY SCHOOL A" },
  { code: "21/21/06/017", lgaId: "21/21", wardId: "21/21/06", name: "TUDUN WADA PRIMARY SCHOOL B" },
  { code: "21/21/06/018", lgaId: "21/21", wardId: "21/21/06", name: "BORE HOLE S/RIKOTO" },
  { code: "21/21/06/019", lgaId: "21/21", wardId: "21/21/06", name: "UNGUWAR KONGO GALADIMA (OPEN SPACE)" },
  { code: "21/21/06/020", lgaId: "21/21", wardId: "21/21/06", name: "UNG HIGH COURT" },
  { code: "21/21/06/021", lgaId: "21/21", wardId: "21/21/06", name: "GOVT DAY S/SCHOOL RIKOTO" },
  { code: "21/21/06/022", lgaId: "21/21", wardId: "21/21/06", name: "UNG WANDA (KWATA)" },
  { code: "21/21/06/023", lgaId: "21/21", wardId: "21/21/06", name: "RIKOTO COPERS LODGE" },
  { code: "21/21/06/024", lgaId: "21/21", wardId: "21/21/06", name: "RIKOTO PRIMARY SCHOOL" },
  { code: "21/21/06/025", lgaId: "21/21", wardId: "21/21/06", name: "PRIMARY EDU. BOARD" },
  { code: "21/21/06/026", lgaId: "21/21", wardId: "21/21/06", name: "GARKAR SIDDI M GORORI (OPEN SPACE)" },
  { code: "21/21/06/027", lgaId: "21/21", wardId: "21/21/06", name: "ZONAL VET CLINIC" },
  { code: "21/21/06/028", lgaId: "21/21", wardId: "21/21/06", name: "T/DORO PRIMARY SCHOOL" },
  { code: "21/21/07/001", lgaId: "21/21", wardId: "21/21/07", name: "DABAN SEME FADA" },
  { code: "21/21/07/002", lgaId: "21/21", wardId: "21/21/07", name: "RUMU FADA" },
  { code: "21/21/07/003", lgaId: "21/21", wardId: "21/21/07", name: "S/DUTSE PRIMARY SCHOOL" },
  { code: "21/21/07/004", lgaId: "21/21", wardId: "21/21/07", name: "DELEMBO" },
  { code: "21/21/07/005", lgaId: "21/21", wardId: "21/21/07", name: "UNG/UKWARI" },
  { code: "21/21/07/006", lgaId: "21/21", wardId: "21/21/07", name: "DEHERGE" },
  { code: "21/21/07/007", lgaId: "21/21", wardId: "21/21/07", name: "UZOGU" },
  { code: "21/21/07/008", lgaId: "21/21", wardId: "21/21/07", name: "ZOMZOMO PRIMARY SCHOOL" },
  { code: "21/21/07/009", lgaId: "21/21", wardId: "21/21/07", name: "GARKAN MAI UNGUWAN DEGA" },
  { code: "21/21/07/010", lgaId: "21/21", wardId: "21/21/07", name: "GARKAN SARKIN RUMU" },
  { code: "21/21/07/011", lgaId: "21/21", wardId: "21/21/07", name: "S/ GARIN RUMU SKILL AQUIST. CENTER" },
  { code: "21/21/08/001", lgaId: "21/21", wardId: "21/21/08", name: "GAMJI PRIMARY SCHOOL 'A'" },
  { code: "21/21/08/002", lgaId: "21/21", wardId: "21/21/08", name: "SENCHI PRIMARY SCHOOL" },
  { code: "21/21/08/003", lgaId: "21/21", wardId: "21/21/08", name: "T/BAHAGO" },
  { code: "21/21/08/004", lgaId: "21/21", wardId: "21/21/08", name: "T/KIBIYA" },
  { code: "21/21/08/005", lgaId: "21/21", wardId: "21/21/08", name: "T/RIMI" },
  { code: "21/21/08/006", lgaId: "21/21", wardId: "21/21/08", name: "UNG. DUDU" },
  { code: "21/21/08/007", lgaId: "21/21", wardId: "21/21/08", name: "UNG. DUDU RITTI" },
  { code: "21/21/08/008", lgaId: "21/21", wardId: "21/21/08", name: "UNG/KUDUN GALADIMA" },
  { code: "21/21/08/009", lgaId: "21/21", wardId: "21/21/08", name: "UNG. KWALI DANDARESO" },
  { code: "21/21/08/010", lgaId: "21/21", wardId: "21/21/08", name: "SEMKOMOH PRI SCH" },
  { code: "21/21/08/011", lgaId: "21/21", wardId: "21/21/08", name: "UROPHO PRI SCH" },
  { code: "21/21/08/012", lgaId: "21/21", wardId: "21/21/08", name: "MAMA ARZIKI COMP SEC SCH" },
  { code: "21/21/08/013", lgaId: "21/21", wardId: "21/21/08", name: "TUNGAR BAHAGO DISPANSORY" },
  { code: "21/21/08/014", lgaId: "21/21", wardId: "21/21/08", name: "CHWAMARNA PRIM SCHOOL" },
  { code: "21/21/08/015", lgaId: "21/21", wardId: "21/21/08", name: "UNGUWAN DAMISA PRIMARY SCHOOL" },
  { code: "21/21/08/016", lgaId: "21/21", wardId: "21/21/08", name: "BADURU PRIMARY SCHOOL" },
  { code: "21/21/09/001", lgaId: "21/21", wardId: "21/21/09", name: "BERE UNG. KUDU" },
  { code: "21/21/09/002", lgaId: "21/21", wardId: "21/21/09", name: "JIKKA" },
  { code: "21/21/09/003", lgaId: "21/21", wardId: "21/21/09", name: "MAIKAHO" },
  { code: "21/21/09/004", lgaId: "21/21", wardId: "21/21/09", name: "RAFIN GOMO" },
  { code: "21/21/09/005", lgaId: "21/21", wardId: "21/21/09", name: "T/DUTSE" },
  { code: "21/21/09/006", lgaId: "21/21", wardId: "21/21/09", name: "TADURGA FADA" },
  { code: "21/21/09/007", lgaId: "21/21", wardId: "21/21/09", name: "UNG. HAUSAWA" },
  { code: "21/21/09/008", lgaId: "21/21", wardId: "21/21/09", name: "T/GULBI" },
  { code: "21/21/09/009", lgaId: "21/21", wardId: "21/21/09", name: "DIGORO PRIMARY SCHOOL." },
  { code: "21/21/09/010", lgaId: "21/21", wardId: "21/21/09", name: "G.D.S.S TADURGA" },
  { code: "21/21/09/011", lgaId: "21/21", wardId: "21/21/09", name: "AREA E.O OFFICE." },
  { code: "21/21/09/012", lgaId: "21/21", wardId: "21/21/09", name: "INDUNGU PRIMARY SCHOOL" },
  { code: "21/21/10/001", lgaId: "21/21", wardId: "21/21/10", name: "BOGU MAKERA" },
  { code: "21/21/10/002", lgaId: "21/21", wardId: "21/21/10", name: "DEKEINBE/DIGAGO" },
  { code: "21/21/10/003", lgaId: "21/21", wardId: "21/21/10", name: "GADA/UBANDAWAKI" },
  { code: "21/21/10/004", lgaId: "21/21", wardId: "21/21/10", name: "GOMAWA" },
  { code: "21/21/10/005", lgaId: "21/21", wardId: "21/21/10", name: "GOBO TAMBARI" },
  { code: "21/21/10/006", lgaId: "21/21", wardId: "21/21/10", name: "KERI DOGO LOKOMO" },
  { code: "21/21/10/007", lgaId: "21/21", wardId: "21/21/10", name: "MARAFA GUDU" },
  { code: "21/21/10/008", lgaId: "21/21", wardId: "21/21/10", name: "RAFI HITTA" },
  { code: "21/21/10/009", lgaId: "21/21", wardId: "21/21/10", name: "SALAMA GURAGORI" },
  { code: "21/21/10/010", lgaId: "21/21", wardId: "21/21/10", name: "KWARGINLA" },
  { code: "21/21/10/011", lgaId: "21/21", wardId: "21/21/10", name: "ZODI" },
  { code: "21/21/10/012", lgaId: "21/21", wardId: "21/21/10", name: "EDIBI LONGNO" },
];

// Fast O(1) Lookup Indexes for all 21 LGAs, 225 Wards, and 3,743 Polling Units
const LGA_BY_ID = new Map(KEBBI_INEC_LGAS.map(l => [l.id, l]));
const WARD_BY_ID = new Map(KEBBI_INEC_WARDS.map(w => [w.id, w]));
const WARDS_BY_LGA = new Map();
KEBBI_INEC_WARDS.forEach(w => {
  if (!WARDS_BY_LGA.has(w.lgaId)) WARDS_BY_LGA.set(w.lgaId, []);
  WARDS_BY_LGA.get(w.lgaId).push(w);
});
const PUS_BY_WARD = new Map();
const PU_BY_CODE = new Map();
KEBBI_INEC_POLLING_UNITS.forEach(pu => {
  PU_BY_CODE.set(pu.code, pu);
  if (!PUS_BY_WARD.has(pu.wardId)) PUS_BY_WARD.set(pu.wardId, []);
  PUS_BY_WARD.get(pu.wardId).push(pu);
});

const KEBBI_DATA = {
  state: {
    name: "Kebbi State",
    code: "21",
    shortCode: "KE",
    motto: "Land of Equity",
    zone: "North-West",
    capital: "Birnin Kebbi",
    registeredVoters: 2032041,
    totalPUs: KEBBI_INEC_POLLING_UNITS.length,
    totalWards: KEBBI_INEC_WARDS.length,
    totalLGAs: KEBBI_INEC_LGAS.length
  },

  parties: [
    { id: "adc", code: "ADC", name: "African Democratic Congress", color: "#059669", lightColor: "#34d399", emblem: "🤝" },
    { id: "apc", code: "APC", name: "All Progressives Congress", color: "#0284c7", lightColor: "#38bdf8", emblem: "🧹" },
    { id: "pdp", code: "PDP", name: "Peoples Democratic Party", color: "#b42318", lightColor: "#dc2626", emblem: "☂️" },
    { id: "ndc", code: "NDC", name: "Nigeria Democratic Congress", color: "#1d4ed8", lightColor: "#2563eb", emblem: "⭐" }
  ],

  contests: [
    { id: 4, title: "Governorship Election", date: "Feb 6, 2027", scope: "Statewide (Kebbi State — Code 21)" },
    { id: 1, title: "Presidential Election", date: "Jan 16, 2027", scope: "Statewide (Kebbi State — Code 21)" },
    { id: 2, title: "Senate (Senatorial District)", date: "Jan 16, 2027", scope: "District" },
    { id: 3, title: "House of Reps (Federal Constituency)", date: "Jan 16, 2027", scope: "Federal Constituency" },
    { id: 5, title: "State House of Assembly", date: "Feb 6, 2027", scope: "State Constituency" }
  ],

  senatorialDistricts: [
    {
      id: "central",
      code: "SD/061/KB",
      name: "Kebbi Central Senatorial District",
      lgas: ["21/01", "21/06", "21/07", "21/10", "21/11", "21/12", "21/13", "21/14"]
    },
    {
      id: "north",
      code: "SD/062/KB",
      name: "Kebbi North Senatorial District",
      lgas: ["21/02", "21/03", "21/04", "21/05", "21/08", "21/18"]
    },
    {
      id: "south",
      code: "SD/063/KB",
      name: "Kebbi South Senatorial District",
      lgas: ["21/09", "21/15", "21/16", "21/17", "21/19", "21/20", "21/21"]
    }
  ],

  federalConstituencies: [
    { id: "fed-1", name: "Birnin Kebbi / Kalgo / Bunza Federal Constituency", lgas: ["21/06", "21/12", "21/07"] },
    { id: "fed-2", name: "Aliero / Gwandu / Jega Federal Constituency", lgas: ["21/01", "21/10", "21/11"] },
    { id: "fed-3", name: "Argungu / Augie Federal Constituency", lgas: ["21/03", "21/04"] },
    { id: "fed-4", name: "Arewa / Dandi Federal Constituency", lgas: ["21/02", "21/08"] },
    { id: "fed-5", name: "Bagudo / Suru Federal Constituency", lgas: ["21/05", "21/18"] },
    { id: "fed-6", name: "Zuru / Fakai / Sakaba / Wasagu-Danko Federal Constituency", lgas: ["21/21", "21/09", "21/16", "21/19"] },
    { id: "fed-7", name: "Yauri / Shanga / Ngaski Federal Constituency", lgas: ["21/20", "21/17", "21/15"] },
    { id: "fed-8", name: "Koko/Besse / Maiyama Federal Constituency", lgas: ["21/13", "21/14"] }
  ],

  // All 24 Official INEC Kebbi State House of Assembly Constituencies mapped to exact INEC Ward codes
  stateConstituencies: [
    { id: "sc-21-01",   name: "Aliero State Constituency",            lgaId: "21/01", wards: (WARDS_BY_LGA.get("21/01") || []).map(w => w.id) },
    { id: "sc-21-02",   name: "Arewa State Constituency",             lgaId: "21/02", wards: (WARDS_BY_LGA.get("21/02") || []).map(w => w.id) },
    { id: "sc-21-03",   name: "Argungu State Constituency",           lgaId: "21/03", wards: (WARDS_BY_LGA.get("21/03") || []).map(w => w.id) },
    { id: "sc-21-04",   name: "Augie State Constituency",             lgaId: "21/04", wards: (WARDS_BY_LGA.get("21/04") || []).map(w => w.id) },
    { id: "sc-21-05-e", name: "Bagudo East State Constituency",       lgaId: "21/05", wards: ["21/05/01", "21/05/02", "21/05/03", "21/05/04", "21/05/05", "21/05/06"] },
    { id: "sc-21-05-w", name: "Bagudo West State Constituency",       lgaId: "21/05", wards: ["21/05/07", "21/05/08", "21/05/09", "21/05/10", "21/05/11"] },
    { id: "sc-21-06-n", name: "Birnin Kebbi North State Constituency",lgaId: "21/06", wards: ["21/06/01", "21/06/02", "21/06/03", "21/06/04", "21/06/05", "21/06/06", "21/06/07"] },
    { id: "sc-21-06-s", name: "Birnin Kebbi South State Constituency",lgaId: "21/06", wards: ["21/06/08", "21/06/09", "21/06/10", "21/06/11", "21/06/12", "21/06/13", "21/06/14", "21/06/15"] },
    { id: "sc-21-07",   name: "Bunza State Constituency",             lgaId: "21/07", wards: (WARDS_BY_LGA.get("21/07") || []).map(w => w.id) },
    { id: "sc-21-08",   name: "Dandi State Constituency",             lgaId: "21/08", wards: (WARDS_BY_LGA.get("21/08") || []).map(w => w.id) },
    { id: "sc-21-09",   name: "Fakai State Constituency",             lgaId: "21/09", wards: (WARDS_BY_LGA.get("21/09") || []).map(w => w.id) },
    { id: "sc-21-10",   name: "Gwandu State Constituency",            lgaId: "21/10", wards: (WARDS_BY_LGA.get("21/10") || []).map(w => w.id) },
    { id: "sc-21-11",   name: "Jega State Constituency",              lgaId: "21/11", wards: (WARDS_BY_LGA.get("21/11") || []).map(w => w.id) },
    { id: "sc-21-12",   name: "Kalgo State Constituency",             lgaId: "21/12", wards: (WARDS_BY_LGA.get("21/12") || []).map(w => w.id) },
    { id: "sc-21-13",   name: "Koko/Besse State Constituency",        lgaId: "21/13", wards: (WARDS_BY_LGA.get("21/13") || []).map(w => w.id) },
    { id: "sc-21-14",   name: "Maiyama State Constituency",           lgaId: "21/14", wards: (WARDS_BY_LGA.get("21/14") || []).map(w => w.id) },
    { id: "sc-21-15",   name: "Ngaski State Constituency",            lgaId: "21/15", wards: (WARDS_BY_LGA.get("21/15") || []).map(w => w.id) },
    { id: "sc-21-16",   name: "Sakaba State Constituency",            lgaId: "21/16", wards: (WARDS_BY_LGA.get("21/16") || []).map(w => w.id) },
    { id: "sc-21-17",   name: "Shanga State Constituency",            lgaId: "21/17", wards: (WARDS_BY_LGA.get("21/17") || []).map(w => w.id) },
    { id: "sc-21-18",   name: "Suru State Constituency",              lgaId: "21/18", wards: (WARDS_BY_LGA.get("21/18") || []).map(w => w.id) },
    { id: "sc-21-19-e", name: "Wasagu/Danko East State Constituency", lgaId: "21/19", wards: ["21/19/01", "21/19/02", "21/19/03", "21/19/04", "21/19/05"] },
    { id: "sc-21-19-w", name: "Wasagu/Danko West State Constituency", lgaId: "21/19", wards: ["21/19/06", "21/19/07", "21/19/08", "21/19/09", "21/19/10", "21/19/11"] },
    { id: "sc-21-20",   name: "Yauri State Constituency",             lgaId: "21/20", wards: (WARDS_BY_LGA.get("21/20") || []).map(w => w.id) },
    { id: "sc-21-21",   name: "Zuru State Constituency",              lgaId: "21/21", wards: (WARDS_BY_LGA.get("21/21") || []).map(w => w.id) }
  ],

  lgas: KEBBI_INEC_LGAS,
  wards: KEBBI_INEC_WARDS,
  pollingUnits: KEBBI_INEC_POLLING_UNITS
};

// ==========================================
// 2. OFFICIAL PARTY LOGOS & CANDIDATE PORTRAITS (EMBEDDED OFFLINE)
// ==========================================

const PARTY_LOGO_IMAGES = {
  "adc": "data:image/png;base64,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",
  "apc": "data:image/png;base64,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",
  "pdp": "data:image/png;base64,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",
  "ndc": "data:image/png;base64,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",
};

function getPartyLogoSvg(partyKey) {
  const p = (partyKey || "adc").toLowerCase();
  const src = PARTY_LOGO_IMAGES[p] || PARTY_LOGO_IMAGES.adc;
  return `<img src="${src}" alt="${p.toUpperCase()} Official Logo" class="party-logo-img" />`;
}

function renderBrandLogos() {
  const loginLogo = document.getElementById("login-brand-logo");
  const headerLogo = document.getElementById("header-brand-logo");
  const adcLogoHtml = getPartyLogoSvg("adc");
  if (loginLogo) loginLogo.innerHTML = adcLogoHtml;
  if (headerLogo) headerLogo.innerHTML = adcLogoHtml;
}

function getCandidatePortraitSvg(portraitKey, partyKey) {
  const p = (partyKey || "adc").toLowerCase();
  const palette = {
    adc: { bg1: "#065f46", bg2: "#022c22", robe: "#047857", cap: "#f8fafc", trim: "#facc15" },
    apc: { bg1: "#0369a1", bg2: "#0f172a", robe: "#0284c7", cap: "#059669", trim: "#facc15" },
    pdp: { bg1: "#991b1b", bg2: "#450a0a", robe: "#b91c1c", cap: "#ffffff", trim: "#22c55e" },
    ndc: { bg1: "#1e3a8a", bg2: "#0f172a", robe: "#1d4ed8", cap: "#1e293b", trim: "#f59e0b" }
  };
  const c = palette[p] || palette.adc;
  return `<svg viewBox="0 0 100 100" class="portrait-svg" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="avBg_${p}" cx="50%" cy="40%" r="60%">
      <stop offset="0%" stop-color="${c.bg1}"/>
      <stop offset="100%" stop-color="${c.bg2}"/>
    </radialGradient>
  </defs>
  <circle cx="50" cy="50" r="49" fill="url(#avBg_${p})"/>
  <path d="M 14 100 Q 20 72 34 68 Q 50 78 66 68 Q 80 72 86 100 Z" fill="${c.robe}" stroke="${c.trim}" stroke-width="0.9"/>
  <path d="M 42 68 L 50 82 L 58 68 Z" fill="#f8fafc" opacity="0.9"/>
  <rect x="44" y="58" width="12" height="14" fill="#9a5c32" rx="3"/>
  <ellipse cx="50" cy="46" rx="17" ry="19" fill="#ab6a3d"/>
  <path d="M 32 37 Q 50 20 68 37 Q 65 24 50 22 Q 35 24 32 37 Z" fill="${c.cap}" stroke="${c.trim}" stroke-width="0.9"/>
  <ellipse cx="43" cy="44" rx="2" ry="1.4" fill="#0f172a"/>
  <ellipse cx="57" cy="44" rx="2" ry="1.4" fill="#0f172a"/>
  <path d="M 50 44 L 48 51 L 52 51 Z" fill="#854a22"/>
  <path d="M 45 56 Q 50 58 55 56" fill="none" stroke="#3d1c08" stroke-width="1.2" stroke-linecap="round"/>
</svg>`;
}

const CANDIDATE_PHOTOS = {
  "abubakar_malami": "data:image/jpeg;base64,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",
  "nasir_idris": "data:image/jpeg;base64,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",
  "bello_yaki": "data:image/jpeg;base64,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",
  "aminu_bande": "data:image/jpeg;base64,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",
  "atiku_abubakar": "data:image/jpeg;base64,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",
  "bola_tinubu": "data:image/jpeg;base64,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",
  "sandy_onor": "data:image/jpeg;base64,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",
  "peter_obi": "data:image/jpeg;base64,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",
};

function getCandidatePhotoHtml(portraitKey, partyKey, altName) {
  const p = (partyKey || "adc").toLowerCase();
  const name = altName || "Candidate";
  if (portraitKey && typeof CANDIDATE_PHOTOS !== "undefined" && CANDIDATE_PHOTOS[portraitKey]) {
    return `<img src="${CANDIDATE_PHOTOS[portraitKey]}" alt="${name}" class="candidate-photo-img" />`;
  }
  return getCandidatePortraitSvg(portraitKey, p);
}

// ==========================================
// 3. AUTHENTIC 2027 INEC CANDIDATE REGISTRY — KEBBI STATE (CODE 21)
// ==========================================

const CANDIDATES_CATALOG = {
  // Contest 4: Governorship Election (Feb 6, 2027 — Kebbi State)
  4: {
    adc: {
      name: "Abubakar Malami SAN",
      runningMate: "Mal. Zagi Musa Mohammed",
      title: "ADC Gubernatorial Flagbearer",
      portrait: "abubakar_malami",
      party: "adc"
    },
    apc: {
      name: "Dr. Nasir Idris (Kauran Gwandu)",
      runningMate: "Sen. Umar Abubakar Tafida",
      title: "APC Gubernatorial Candidate",
      portrait: "nasir_idris",
      party: "apc"
    },
    pdp: {
      name: "Gen. (Rtd) Bello Sarkin Yaki",
      runningMate: "Alh. Aliyu Garba",
      title: "PDP Gubernatorial Candidate",
      portrait: "bello_yaki",
      party: "pdp"
    },
    ndc: {
      name: "Engr. Mansur Sanusi",
      runningMate: "Malama Fatima Usman",
      title: "NDC Gubernatorial Candidate",
      portrait: "generic_ndc",
      party: "ndc"
    }
  },

  // Contest 1: Presidential Election (Jan 16, 2027 — Official INEC List)
  1: {
    adc: {
      name: "Alh. Atiku Abubakar (GCON)",
      runningMate: "Rt. Hon. Chibuike Rotimi Amaechi",
      title: "ADC Presidential Standard Bearer",
      portrait: "atiku_abubakar",
      party: "adc"
    },
    apc: {
      name: "Asiwaju Bola Ahmed Tinubu (GCFR)",
      runningMate: "Sen. Kashim Shettima (GCON)",
      title: "APC Presidential Candidate",
      portrait: "bola_tinubu",
      party: "apc"
    },
    pdp: {
      name: "Sen. Sandy Ojang Onor",
      runningMate: "Umaru Babangida",
      title: "PDP Presidential Candidate",
      portrait: "sandy_onor",
      party: "pdp"
    },
    ndc: {
      name: "Mr. Peter Gregory Obi (CON)",
      runningMate: "Sen. Yusuf Datti Baba-Ahmed",
      title: "NDC Presidential Candidate",
      portrait: "peter_obi",
      party: "ndc"
    }
  },

  // Contest 2: Senate (Kebbi Central, North & South Senatorial Districts)
  2: {
    central: {
      adc: { name: "Maj-Gen (Rtd) Aminu Bande", runningMate: "Kebbi Central Senatorial District", title: "ADC Kebbi Central Senate", portrait: "aminu_bande", party: "adc" },
      apc: { name: "Sen. Adamu Muhammad Aliero", runningMate: "Kebbi Central Senatorial District", title: "APC Kebbi Central Senate", portrait: "generic_apc", party: "apc" },
      pdp: { name: "Sen. Abubakar Atiku Bagudu", runningMate: "Kebbi Central Senatorial District", title: "PDP Kebbi Central Senate", portrait: "generic_pdp", party: "pdp" },
      ndc: { name: "Dr. Ibrahim Kamba", runningMate: "Kebbi Central Senatorial District", title: "NDC Kebbi Central Senate", portrait: "generic_ndc", party: "ndc" }
    },
    north: {
      adc: { name: "DCG (Rtd) Ibrahim Mohammed Mera", runningMate: "Kebbi North Senatorial District", title: "ADC Kebbi North Senate", portrait: "generic_adc", party: "adc" },
      apc: { name: "Sen. Yahaya Abubakar Abdullahi", runningMate: "Kebbi North Senatorial District", title: "APC Kebbi North Senate", portrait: "generic_apc", party: "apc" },
      pdp: { name: "Alh. Sani Kalgo", runningMate: "Kebbi North Senatorial District", title: "PDP Kebbi North Senate", portrait: "generic_pdp", party: "pdp" },
      ndc: { name: "Comrade Usman Bagudo", runningMate: "Kebbi North Senatorial District", title: "NDC Kebbi North Senate", portrait: "generic_ndc", party: "ndc" }
    },
    south: {
      adc: { name: "Hon. Maidoki Garba Musa (Garba Limi)", runningMate: "Kebbi South Senatorial District", title: "ADC Kebbi South Senate", portrait: "generic_adc", party: "adc" },
      apc: { name: "Hon. Muhammed Ja'afaru", runningMate: "Kebbi South Senatorial District", title: "APC Kebbi South Senate", portrait: "generic_apc", party: "apc" },
      pdp: { name: "Sen. Bala Ibn Na'Allah", runningMate: "Kebbi South Senatorial District", title: "PDP Kebbi South Senate", portrait: "generic_pdp", party: "pdp" },
      ndc: { name: "Dr. Samuel Yauri", runningMate: "Kebbi South Senatorial District", title: "NDC Kebbi South Senate", portrait: "generic_ndc", party: "ndc" }
    }
  },

  // Contest 3: House of Representatives (All 8 Official Kebbi Federal Constituencies)
  3: {
    "fed-1": {
      adc: { name: "Hon. Bello Dantani", runningMate: "Birnin Kebbi / Kalgo / Bunza Fed. Const.", title: "ADC House of Reps", portrait: "generic_adc", party: "adc" },
      apc: { name: "Hon. Shehu Mohammed", runningMate: "Birnin Kebbi / Kalgo / Bunza Fed. Const.", title: "APC House of Reps", portrait: "generic_apc", party: "apc" },
      pdp: { name: "Hon. Abdullahi Muslim", runningMate: "Birnin Kebbi / Kalgo / Bunza Fed. Const.", title: "PDP House of Reps", portrait: "generic_pdp", party: "pdp" },
      ndc: { name: "Hon. Chindo Wasagu", runningMate: "Birnin Kebbi / Kalgo / Bunza Fed. Const.", title: "NDC House of Reps", portrait: "generic_ndc", party: "ndc" }
    },
    "fed-2": {
      adc: { name: "Hon. Muhammad Umar Jega", runningMate: "Aliero / Gwandu / Jega Fed. Const.", title: "ADC House of Reps", portrait: "generic_adc", party: "adc" },
      apc: { name: "Hon. Umar Farouk", runningMate: "Aliero / Gwandu / Jega Fed. Const.", title: "APC House of Reps", portrait: "generic_apc", party: "apc" },
      pdp: { name: "Hon. Mansur Gwandu", runningMate: "Aliero / Gwandu / Jega Fed. Const.", title: "PDP House of Reps", portrait: "generic_pdp", party: "pdp" },
      ndc: { name: "Hon. Lawal Aliero", runningMate: "Aliero / Gwandu / Jega Fed. Const.", title: "NDC House of Reps", portrait: "generic_ndc", party: "ndc" }
    },
    "fed-3": {
      adc: { name: "Hon. Sani Yakubu Noma", runningMate: "Argungu / Augie Fed. Const.", title: "ADC House of Reps", portrait: "generic_adc", party: "adc" },
      apc: { name: "Hon. Bashar Isah Argungu", runningMate: "Argungu / Augie Fed. Const.", title: "APC House of Reps", portrait: "generic_apc", party: "apc" },
      pdp: { name: "Hon. Abubakar Augie", runningMate: "Argungu / Augie Fed. Const.", title: "PDP House of Reps", portrait: "generic_pdp", party: "pdp" },
      ndc: { name: "Hon. Musa Gulma", runningMate: "Argungu / Augie Fed. Const.", title: "NDC House of Reps", portrait: "generic_ndc", party: "ndc" }
    },
    "fed-4": {
      adc: { name: "Hon. Rabiu Kamba", runningMate: "Arewa / Dandi Fed. Const.", title: "ADC House of Reps", portrait: "generic_adc", party: "adc" },
      apc: { name: "Hon. Garba Rabiu Kamba", runningMate: "Arewa / Dandi Fed. Const.", title: "APC House of Reps", portrait: "generic_apc", party: "apc" },
      pdp: { name: "Hon. Abdullahi Kangiwa", runningMate: "Arewa / Dandi Fed. Const.", title: "PDP House of Reps", portrait: "generic_pdp", party: "pdp" },
      ndc: { name: "Hon. Aminu Yeldu", runningMate: "Arewa / Dandi Fed. Const.", title: "NDC House of Reps", portrait: "generic_ndc", party: "ndc" }
    },
    "fed-5": {
      adc: { name: "Hon. Bello Kaoje", runningMate: "Bagudo / Suru Fed. Const.", title: "ADC House of Reps", portrait: "generic_adc", party: "adc" },
      apc: { name: "Hon. Bello Abdullahi Kaoje", runningMate: "Bagudo / Suru Fed. Const.", title: "APC House of Reps", portrait: "generic_apc", party: "apc" },
      pdp: { name: "Hon. Ibrahim Suru", runningMate: "Bagudo / Suru Fed. Const.", title: "PDP House of Reps", portrait: "generic_pdp", party: "pdp" },
      ndc: { name: "Hon. Salihu Dakingari", runningMate: "Bagudo / Suru Fed. Const.", title: "NDC House of Reps", portrait: "generic_ndc", party: "ndc" }
    },
    "fed-6": {
      adc: { name: "Hon. Kabir Tukura", runningMate: "Zuru / Fakai / Sakaba / Wasagu-Danko", title: "ADC House of Reps", portrait: "generic_adc", party: "adc" },
      apc: { name: "Hon. Kabir Ibrahim Tukura", runningMate: "Zuru / Fakai / Sakaba / Wasagu-Danko", title: "APC House of Reps", portrait: "generic_apc", party: "apc" },
      pdp: { name: "Hon. Danjuma Zuru", runningMate: "Zuru / Fakai / Sakaba / Wasagu-Danko", title: "PDP House of Reps", portrait: "generic_pdp", party: "pdp" },
      ndc: { name: "Hon. Bitrus Fakai", runningMate: "Zuru / Fakai / Sakaba / Wasagu-Danko", title: "NDC House of Reps", portrait: "generic_ndc", party: "ndc" }
    },
    "fed-7": {
      adc: { name: "Hon. Yusuf Tanko Sununu", runningMate: "Yauri / Shanga / Ngaski Fed. Const.", title: "ADC House of Reps", portrait: "generic_adc", party: "adc" },
      apc: { name: "Hon. Muhammad Garba Yauri", runningMate: "Yauri / Shanga / Ngaski Fed. Const.", title: "APC House of Reps", portrait: "generic_apc", party: "apc" },
      pdp: { name: "Hon. Abdullahi Ngaski", runningMate: "Yauri / Shanga / Ngaski Fed. Const.", title: "PDP House of Reps", portrait: "generic_pdp", party: "pdp" },
      ndc: { name: "Hon. Samuel Shanga", runningMate: "Yauri / Shanga / Ngaski Fed. Const.", title: "NDC House of Reps", portrait: "generic_ndc", party: "ndc" }
    },
    "fed-8": {
      adc: { name: "Hon. Salisu Koko", runningMate: "Koko/Besse / Maiyama Fed. Const.", title: "ADC House of Reps", portrait: "generic_adc", party: "adc" },
      apc: { name: "Hon. Shehu Koko", runningMate: "Koko/Besse / Maiyama Fed. Const.", title: "APC House of Reps", portrait: "generic_apc", party: "apc" },
      pdp: { name: "Hon. Musa Maiyama", runningMate: "Koko/Besse / Maiyama Fed. Const.", title: "PDP House of Reps", portrait: "generic_pdp", party: "pdp" },
      ndc: { name: "Hon. Haliru Besse", runningMate: "Koko/Besse / Maiyama Fed. Const.", title: "NDC House of Reps", portrait: "generic_ndc", party: "ndc" }
    },
    default: {
      adc: { name: "ADC Federal Constituency Candidate", runningMate: "Kebbi Federal Constituency", title: "ADC House of Reps", portrait: "generic_adc", party: "adc" },
      apc: { name: "APC Federal Constituency Candidate", runningMate: "Kebbi Federal Constituency", title: "APC House of Reps", portrait: "generic_apc", party: "apc" },
      pdp: { name: "PDP Federal Constituency Candidate", runningMate: "Kebbi Federal Constituency", title: "PDP House of Reps", portrait: "generic_pdp", party: "pdp" },
      ndc: { name: "NDC Federal Constituency Candidate", runningMate: "Kebbi Federal Constituency", title: "NDC House of Reps", portrait: "generic_ndc", party: "ndc" }
    }
  },

  // Contest 5: Kebbi State House of Assembly (All 24 Official State Constituencies)
  5: {
    "sc-21-06-n": {
      adc: { name: "Hon. Abubakar B. Sabo", runningMate: "Birnin Kebbi North State Constituency", title: "ADC State Assembly", portrait: "generic_adc", party: "adc" },
      apc: { name: "Hon. Umar Hassan", runningMate: "Birnin Kebbi North State Constituency", title: "APC State Assembly", portrait: "generic_apc", party: "apc" },
      pdp: { name: "Hon. Nuhu Abubakar", runningMate: "Birnin Kebbi North State Constituency", title: "PDP State Assembly", portrait: "generic_pdp", party: "pdp" },
      ndc: { name: "Hon. Yahaya Faruku", runningMate: "Birnin Kebbi North State Constituency", title: "NDC State Assembly", portrait: "generic_ndc", party: "ndc" }
    },
    "sc-21-05-e": {
      adc: { name: "Hon. Usman Abubakar", runningMate: "Bagudo East State Constituency", title: "ADC State Assembly", portrait: "generic_adc", party: "adc" },
      apc: { name: "Hon. Samaila Mohammed", runningMate: "Bagudo East State Constituency", title: "APC State Assembly", portrait: "generic_apc", party: "apc" },
      pdp: { name: "Hon. Garba Bello Bahindi", runningMate: "Bagudo East State Constituency", title: "PDP State Assembly", portrait: "generic_pdp", party: "pdp" },
      ndc: { name: "Hon. Suleiman Abdulrahman Kaoje", runningMate: "Bagudo East State Constituency", title: "NDC State Assembly", portrait: "generic_ndc", party: "ndc" }
    },
    "sc-21-03": {
      adc: { name: "Hon. Mohammed Lawal Ibrahim", runningMate: "Argungu State Constituency", title: "ADC State Assembly", portrait: "generic_adc", party: "adc" },
      apc: { name: "Hon. Na Amore Umar", runningMate: "Argungu State Constituency", title: "APC State Assembly", portrait: "generic_apc", party: "apc" },
      pdp: { name: "Hon. Abubakar Abdulaziz", runningMate: "Argungu State Constituency", title: "PDP State Assembly", portrait: "generic_pdp", party: "pdp" },
      ndc: { name: "Hon. Samaila Isa Argungu", runningMate: "Argungu State Constituency", title: "NDC State Assembly", portrait: "generic_ndc", party: "ndc" }
    },
    default: {
      adc: { name: "ADC State Assembly Flagbearer", runningMate: "Kebbi State Constituency", title: "ADC State Assembly", portrait: "generic_adc", party: "adc" },
      apc: { name: "APC State Assembly Candidate", runningMate: "Kebbi State Constituency", title: "APC State Assembly", portrait: "generic_apc", party: "apc" },
      pdp: { name: "PDP State Assembly Candidate", runningMate: "Kebbi State Constituency", title: "PDP State Assembly", portrait: "generic_pdp", party: "pdp" },
      ndc: { name: "NDC State Assembly Candidate", runningMate: "Kebbi State Constituency", title: "NDC State Assembly", portrait: "generic_ndc", party: "ndc" }
    }
  }
};

// ==========================================
// 4. USER ROLES & ALL 3,993 OFFICIAL INEC LOGINS (STATE 21)
// ==========================================

const USER_ROLES = {
  DIRECTOR: "ADC State Situation Room Director",
  SENATORIAL_COORD: "Senatorial District Coordinator",
  LGA_COORD: "LGA Coordinator",
  WARD_COORD: "Ward Coordinator",
  PU_AGENT: "Polling Unit (PU) Agent"
};

const OFFICIAL_CREDENTIALS = [];
const CREDENTIAL_LOOKUP = new Map();

function registerCredential(cred, aliases = []) {
  OFFICIAL_CREDENTIALS.push(cred);
  CREDENTIAL_LOOKUP.set(cred.username.toLowerCase(), cred);
  aliases.forEach(a => CREDENTIAL_LOOKUP.set(a.toLowerCase(), cred));
}

// 4.1 State Director (State Code: 21)
registerCredential({
  id: "state.21",
  username: "state.21",
  category: "top",
  name: "ADC Kebbi State Situation Room Director",
  role: USER_ROLES.DIRECTOR,
  scope: `State 21 — All ${KEBBI_DATA.state.totalLGAs} LGAs • ${KEBBI_DATA.state.totalWards} Wards • ${KEBBI_DATA.state.totalPUs.toLocaleString()} PUs`,
  lgaId: null,
  senatorialId: null,
  wardId: null,
  puCode: null,
  canUpload: false,
  badgeColor: "#eab308",
  searchText: "state.21 director.kebbi kebbi state director statewide 21"
}, ["director.kebbi", "21"]);

// 4.2 All 3 Senatorial District Coordinators
KEBBI_DATA.senatorialDistricts.forEach(d => {
  const puTotal = d.lgas.reduce((acc, lid) => acc + (LGA_BY_ID.get(lid)?.pusCount || 0), 0);
  registerCredential({
    id: `sen.21.${d.id}`,
    username: `sen.21.${d.id}`,
    category: "top",
    name: `${d.name} Coordinator`,
    role: USER_ROLES.SENATORIAL_COORD,
    scope: `${d.name} (${d.lgas.length} LGAs • ${puTotal.toLocaleString()} PUs)`,
    lgaId: null,
    senatorialId: d.id,
    wardId: null,
    puCode: null,
    canUpload: false,
    badgeColor: "#059669",
    searchText: `sen.21.${d.id} sen.kebbi.${d.id} ${d.name.toLowerCase()} ${d.code.toLowerCase()}`
  }, [`sen.kebbi.${d.id}`, d.code]);
});

// 4.3 All 21 Official INEC LGA Coordinators (lga.21/01 .. lga.21/21)
KEBBI_INEC_LGAS.forEach(l => {
  const dashCode = l.id.replace(/\//g, "-");
  registerCredential({
    id: `lga.${l.id}`,
    username: `lga.${l.id}`,
    category: "lga",
    name: `${l.name} LGA Collation Officer`,
    role: USER_ROLES.LGA_COORD,
    scope: `INEC LGA ${l.id} (${l.name}) • ${l.wardsCount} Wards • ${l.pusCount} PUs`,
    lgaId: l.id,
    senatorialId: l.senatorialId,
    wardId: null,
    puCode: null,
    canUpload: false,
    badgeColor: "#8b5cf6",
    searchText: `lga.${l.id} lga.${dashCode} ${l.id} ${dashCode} ${l.name.toLowerCase()} ${l.inecName.toLowerCase()} ${l.slug}`
  }, [`lga.${dashCode}`, `lc.ke.${l.slug}`, l.id, dashCode]);
});

// 4.4 All 225 Official INEC Ward Coordinators (ward.21/01/01 .. ward.21/21/10)
KEBBI_INEC_WARDS.forEach(w => {
  const lga = LGA_BY_ID.get(w.lgaId) || { name: w.lgaId, senatorialId: "central", slug: "" };
  const dashCode = w.id.replace(/\//g, "-");
  registerCredential({
    id: `ward.${w.id}`,
    username: `ward.${w.id}`,
    category: "ward",
    name: `${w.name} Ward Collation Officer`,
    role: USER_ROLES.WARD_COORD,
    scope: `INEC Ward ${w.id} (${w.name}, ${lga.name} LGA) • ${w.pusCount} PUs`,
    lgaId: w.lgaId,
    senatorialId: lga.senatorialId,
    wardId: w.id,
    puCode: null,
    canUpload: false,
    badgeColor: "#14b8a6",
    searchText: `ward.${w.id} ward.${dashCode} ${w.id} ${dashCode} ${w.name.toLowerCase()} ${lga.name.toLowerCase()}`
  }, [`ward.${dashCode}`, w.id, dashCode]);
});

// 4.5 All 3,743 Official INEC Polling Unit Agents (pu.21/01/01/001 .. pu.21/21/10/0XX)
KEBBI_INEC_POLLING_UNITS.forEach(pu => {
  const lga = LGA_BY_ID.get(pu.lgaId) || { name: pu.lgaId, senatorialId: "central" };
  const ward = WARD_BY_ID.get(pu.wardId) || { name: pu.wardId };
  const dashCode = pu.code.replace(/\//g, "-");
  registerCredential({
    id: `pu.${pu.code}`,
    username: `pu.${pu.code}`,
    category: "pu",
    name: `PU Agent (${pu.code})`,
    role: USER_ROLES.PU_AGENT,
    scope: `${pu.code} — ${pu.name} (${ward.name}, ${lga.name})`,
    lgaId: pu.lgaId,
    senatorialId: lga.senatorialId,
    wardId: pu.wardId,
    puId: pu.code,
    puCode: pu.code,
    canUpload: true,
    badgeColor: "#10b981",
    searchText: `pu.${pu.code} pu.${dashCode} ${pu.code} ${dashCode} ${pu.name.toLowerCase()} ${ward.name.toLowerCase()} ${lga.name.toLowerCase()}`
  }, [`pu.${dashCode}`, pu.code, dashCode]);
});

// ==========================================
// 5. PERSISTENT STATE MANAGEMENT (CLEAN LIVE SLATE — ZERO DEMO DATA)
// ==========================================

const STORAGE_KEYS = {
  SUBMISSIONS: "adc_kebbi_submissions_2027",
  INCIDENTS: "adc_kebbi_incidents_2027",
  AUDIT: "adc_kebbi_audit_2027",
  AUTH_USER: "adc_kebbi_auth_user_2027",
  OFFLINE_QUEUE: "adc_kebbi_offline_queue_2027"
};

class SituationRoomState {
  constructor() {
    this.currentUser = this.loadActiveUser();
    this.submissions = this.loadSubmissions();
    this.incidents = this.loadIncidents();
    this.auditLogs = this.loadAudit();
    this.offlineQueue = this.loadOfflineQueue();
    this.filters = {
      contestId: 4,
      senatorialId: "all",
      federalId: "fed-1",
      stateConstId: "sc-21-06-n",
      lgaId: "all",
      wardId: "all",
      puId: "all"
    };
    this.activeTab = "collation";
    this.activeEvidenceImage = null;
    this.activeOfflineEvidenceImage = null;
    this.zoomLevel = 1;
    this.rotationDegree = 0;
  }

  loadActiveUser() {
    const saved = localStorage.getItem(STORAGE_KEYS.AUTH_USER);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.username && CREDENTIAL_LOOKUP.has(parsed.username.toLowerCase())) {
          return CREDENTIAL_LOOKUP.get(parsed.username.toLowerCase());
        }
      } catch (e) {}
    }
    return null;
  }

  saveActiveUser(user) {
    this.currentUser = user;
    if (user) {
      localStorage.setItem(STORAGE_KEYS.AUTH_USER, JSON.stringify({ username: user.username }));
      this.logAudit("SIGN_IN", `Signed in as ${user.username} (${user.role})`, user.lgaId || "State 21");
      this.enforceRbacScope();
    } else {
      localStorage.removeItem(STORAGE_KEYS.AUTH_USER);
    }
  }

  loadSubmissions() {
    const saved = localStorage.getItem(STORAGE_KEYS.SUBMISSIONS);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return [];
  }

  saveSubmissions() {
    localStorage.setItem(STORAGE_KEYS.SUBMISSIONS, JSON.stringify(this.submissions));
  }

  loadOfflineQueue() {
    const saved = localStorage.getItem(STORAGE_KEYS.OFFLINE_QUEUE);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return [];
  }

  saveOfflineQueue() {
    localStorage.setItem(STORAGE_KEYS.OFFLINE_QUEUE, JSON.stringify(this.offlineQueue));
  }

  loadIncidents() {
    const saved = localStorage.getItem(STORAGE_KEYS.INCIDENTS);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return [];
  }

  saveIncidents() {
    localStorage.setItem(STORAGE_KEYS.INCIDENTS, JSON.stringify(this.incidents));
  }

  loadAudit() {
    const saved = localStorage.getItem(STORAGE_KEYS.AUDIT);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return [
      {
        id: "AUD-21-INIT",
        timestamp: new Date().toISOString(),
        actor: "System",
        action: "READY",
        scope: "Kebbi State (21)",
        details: `Platform ready with ${KEBBI_DATA.state.totalLGAs} LGAs, ${KEBBI_DATA.state.totalWards} Wards, and ${KEBBI_DATA.state.totalPUs.toLocaleString()} Polling Units.`
      }
    ];
  }

  saveAudit() {
    localStorage.setItem(STORAGE_KEYS.AUDIT, JSON.stringify(this.auditLogs));
  }

  logAudit(action, details, scope = "State 21") {
    const actor = this.currentUser ? `${this.currentUser.username} (${this.currentUser.role})` : "System";
    const entry = {
      id: "AUD-21-" + Date.now().toString(36).toUpperCase(),
      timestamp: new Date().toISOString(),
      actor,
      action,
      scope,
      details
    };
    this.auditLogs.unshift(entry);
    if (this.auditLogs.length > 500) this.auditLogs.pop();
    this.saveAudit();
  }

  enforceRbacScope() {
    const u = this.currentUser;
    if (!u) return;

    this.filters.contestId = 4;

    if (u.role === USER_ROLES.SENATORIAL_COORD && u.senatorialId) {
      this.filters.senatorialId = u.senatorialId;
      const dist = KEBBI_DATA.senatorialDistricts.find(d => d.id === u.senatorialId);
      const distFed = KEBBI_DATA.federalConstituencies.find(f => dist && f.lgas.some(lid => dist.lgas.includes(lid)));
      const distSc = KEBBI_DATA.stateConstituencies.find(sc => dist && dist.lgas.includes(sc.lgaId));
      this.filters.federalId = distFed ? distFed.id : "fed-1";
      this.filters.stateConstId = distSc ? distSc.id : "sc-21-06-n";
      this.filters.lgaId = "all";
      this.filters.wardId = "all";
    } else if (u.role === USER_ROLES.LGA_COORD && u.lgaId) {
      const lga = LGA_BY_ID.get(u.lgaId);
      const lgaSc = KEBBI_DATA.stateConstituencies.find(sc => sc.lgaId === u.lgaId);
      this.filters.senatorialId = u.senatorialId || (lga ? lga.senatorialId : "central");
      this.filters.federalId = (lga && lga.federalId) ? lga.federalId : "fed-1";
      this.filters.stateConstId = lgaSc ? lgaSc.id : "sc-21-06-n";
      this.filters.lgaId = u.lgaId;
      this.filters.wardId = "all";
    } else if (u.role === USER_ROLES.WARD_COORD && u.wardId) {
      const lga = LGA_BY_ID.get(u.lgaId);
      const wardSc = KEBBI_DATA.stateConstituencies.find(sc => sc.wards.includes(u.wardId));
      this.filters.senatorialId = u.senatorialId || (lga ? lga.senatorialId : "central");
      this.filters.federalId = (lga && lga.federalId) ? lga.federalId : "fed-1";
      this.filters.stateConstId = wardSc ? wardSc.id : "sc-21-06-n";
      this.filters.lgaId = u.lgaId || "all";
      this.filters.wardId = u.wardId;
    } else if (u.role === USER_ROLES.PU_AGENT && u.puCode) {
      const lga = LGA_BY_ID.get(u.lgaId);
      const wardSc = KEBBI_DATA.stateConstituencies.find(sc => sc.wards.includes(u.wardId));
      this.filters.senatorialId = u.senatorialId || (lga ? lga.senatorialId : "central");
      this.filters.federalId = (lga && lga.federalId) ? lga.federalId : "fed-1";
      this.filters.stateConstId = wardSc ? wardSc.id : "sc-21-06-n";
      this.filters.lgaId = u.lgaId || "all";
      this.filters.wardId = u.wardId || "all";
    } else {
      this.filters.senatorialId = "all";
      this.filters.federalId = "fed-1";
      this.filters.stateConstId = "sc-21-06-n";
      this.filters.lgaId = "all";
      this.filters.wardId = "all";
    }
  }
}

const STATE = new SituationRoomState();

// ==========================================
// 6. FORM EC8A CANVAS GENERATOR
// ==========================================

function generateOfficialFormEC8AImage(pu, contest, votes, audit) {
  const canvas = document.createElement("canvas");
  canvas.width = 1200;
  canvas.height = 1600;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#fdfbf7";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = "rgba(5, 150, 105, 0.05)";
  ctx.lineWidth = 1;
  for (let i = 0; i < canvas.width; i += 25) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.bezierCurveTo(i + 40, 500, i - 40, 1100, i, canvas.height);
    ctx.stroke();
  }

  ctx.strokeStyle = "#047857";
  ctx.lineWidth = 4;
  ctx.strokeRect(30, 30, canvas.width - 60, canvas.height - 60);
  ctx.lineWidth = 1.5;
  ctx.strokeRect(38, 38, canvas.width - 76, canvas.height - 76);

  ctx.fillStyle = "#047857";
  ctx.fillRect(40, 40, canvas.width - 80, 35);
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 16px Arial";
  ctx.textAlign = "center";
  ctx.fillText("FEDERAL REPUBLIC OF NIGERIA • INDEPENDENT NATIONAL ELECTORAL COMMISSION", canvas.width / 2, 63);

  ctx.fillStyle = "#0f172a";
  ctx.font = "900 28px Georgia, serif";
  ctx.fillText("STATEMENT OF RESULT OF POLL FROM POLLING UNIT", canvas.width / 2, 120);
  ctx.font = "bold 20px Arial";
  ctx.fillStyle = "#b42318";
  ctx.fillText("FORM EC 8 A", canvas.width / 2, 150);
  ctx.font = "bold 16px Arial";
  ctx.fillStyle = "#1e293b";
  ctx.fillText(`2027 GENERAL ELECTIONS • ${(contest?.title || "ELECTION").toUpperCase()}`, canvas.width / 2, 178);

  const startY = 210;
  ctx.strokeStyle = "#334155";
  ctx.lineWidth = 1;
  ctx.strokeRect(60, startY, canvas.width - 120, 145);
  ctx.fillStyle = "#f1f5f9";
  ctx.fillRect(61, startY + 1, canvas.width - 122, 30);
  ctx.fillStyle = "#0f172a";
  ctx.font = "bold 14px Arial";
  ctx.textAlign = "left";
  ctx.fillText("POLLING UNIT DETAILS", 75, startY + 21);

  const lga = LGA_BY_ID.get(pu.lgaId) || { id: pu.lgaId || "21/06", name: "Birnin Kebbi" };
  const ward = WARD_BY_ID.get(pu.wardId) || { id: pu.wardId || "21/06/01", name: "Nassarawa I" };
  ctx.font = "14px Arial";
  ctx.fillText("STATE: KEBBI STATE (CODE: 21)", 75, startY + 55);
  ctx.fillText(`LGA: ${lga.id} — ${lga.name.toUpperCase()}`, 520, startY + 55);
  ctx.fillText(`WARD: ${ward.id} — ${ward.name.toUpperCase()}`, 75, startY + 85);
  ctx.fillText(`POLLING UNIT CODE: ${pu.code}`, 75, startY + 115);
  ctx.fillText(`POLLING UNIT: ${(pu.name || "").toUpperCase().slice(0, 48)}`, 460, startY + 115);

  const auditY = startY + 165;
  ctx.strokeRect(60, auditY, canvas.width - 120, 150);
  ctx.fillStyle = "#f1f5f9";
  ctx.fillRect(61, auditY + 1, canvas.width - 122, 30);
  ctx.fillStyle = "#0f172a";
  ctx.font = "bold 14px Arial";
  ctx.fillText("ACCREDITATION & BALLOT AUDIT", 75, auditY + 21);

  ctx.font = "14px Arial";
  ctx.fillText("1. Accredited Voters (BVAS):", 75, auditY + 55);
  ctx.font = "bold 15px monospace";
  ctx.fillText(`${audit.acc}`, 500, auditY + 55);

  ctx.font = "14px Arial";
  ctx.fillText("2. Valid Votes:", 75, auditY + 85);
  ctx.font = "bold 15px monospace";
  ctx.fillText(`${audit.valid}`, 500, auditY + 85);

  ctx.font = "14px Arial";
  ctx.fillText("3. Rejected Ballots:", 75, auditY + 115);
  ctx.font = "bold 15px monospace";
  ctx.fillText(`${audit.rej}`, 500, auditY + 115);

  ctx.font = "bold 14px Arial";
  ctx.fillText("4. Total Votes Cast:", 75, auditY + 140);
  ctx.font = "bold 15px monospace";
  ctx.fillText(`${audit.tot}`, 500, auditY + 140);

  const tblY = auditY + 175;
  const colW = [80, 140, 440, 200, 220];
  ctx.strokeRect(60, tblY, canvas.width - 120, 310);
  ctx.fillStyle = "#047857";
  ctx.fillRect(61, tblY + 1, canvas.width - 122, 38);

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 14px Arial";
  let curX = 60;
  ["S/N", "PARTY", "CANDIDATE", "VOTES", "IN WORDS"].forEach((h, idx) => {
    ctx.fillText(h, curX + 12, tblY + 24);
    curX += colW[idx];
  });

  const rowsData = [
    { sn: "1", p: "ADC", name: getCandidateData(contest?.id || 4, pu.lgaId, "adc").name, v: votes.adc || 0, color: "#059669" },
    { sn: "2", p: "APC", name: getCandidateData(contest?.id || 4, pu.lgaId, "apc").name, v: votes.apc || 0, color: "#0284c7" },
    { sn: "3", p: "PDP", name: getCandidateData(contest?.id || 4, pu.lgaId, "pdp").name, v: votes.pdp || 0, color: "#b42318" },
    { sn: "4", p: "NDC", name: getCandidateData(contest?.id || 4, pu.lgaId, "ndc").name, v: votes.ndc || 0, color: "#1d4ed8" }
  ];

  rowsData.forEach((row, rIdx) => {
    const rY = tblY + 38 + (rIdx * 65);
    ctx.strokeStyle = "#cbd5e1";
    ctx.beginPath();
    ctx.moveTo(60, rY);
    ctx.lineTo(canvas.width - 60, rY);
    ctx.stroke();

    ctx.fillStyle = "#0f172a";
    ctx.font = "bold 16px Arial";
    ctx.fillText(row.sn, 85, rY + 38);
    ctx.fillStyle = row.color;
    ctx.font = "900 18px Arial";
    ctx.fillText(row.p, 165, rY + 38);
    ctx.fillStyle = "#1e293b";
    ctx.font = "15px Arial";
    ctx.fillText(row.name.slice(0, 34), 290, rY + 38);
    ctx.fillStyle = "#0f172a";
    ctx.font = "bold 22px monospace";
    ctx.fillText(`${row.v}`, 760, rY + 38);
    ctx.fillStyle = "#475569";
    ctx.font = "italic 14px Georgia, serif";
    ctx.fillText(numberToWordsSimple(row.v) + " only", 930, rY + 38);
  });

  const sigY = tblY + 360;
  ctx.fillStyle = "#0f172a";
  ctx.font = "bold 15px Arial";
  ctx.fillText("SIGNATURES & OFFICIAL STAMP", 60, sigY);
  ctx.font = "14px Arial";
  ctx.fillText("Presiding Officer (INEC): ____________________________   Date: 06/02/2027", 60, sigY + 45);
  ctx.fillText("ADC Polling Unit Agent:   ____________________________   Signed & Stamped", 60, sigY + 95);
  ctx.fillText("APC Polling Unit Agent:   ____________________________   Signed", 60, sigY + 145);

  ctx.save();
  ctx.translate(930, sigY + 90);
  ctx.rotate(-0.18);
  ctx.strokeStyle = "rgba(5, 150, 105, 0.78)";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(0, 0, 88, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(0, 0, 76, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = "rgba(5, 150, 105, 0.85)";
  ctx.textAlign = "center";
  ctx.font = "bold 14px Arial";
  ctx.fillText("INEC OFFICIAL STAMP", 0, -28);
  ctx.font = "900 18px Arial";
  ctx.fillText("KEBBI STATE (21)", 0, 4);
  ctx.font = "bold 13px monospace";
  ctx.fillText(pu.code, 0, 32);
  ctx.restore();

  return canvas.toDataURL("image/png");
}

function numberToWordsSimple(n) {
  if (n === 0) return "Zero";
  const ones = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"];
  const tens = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];
  let str = "";
  if (n >= 1000) { str += ones[Math.floor(n / 1000)] + " Thousand "; n %= 1000; }
  if (n >= 100) { str += ones[Math.floor(n / 100)] + " Hundred "; n %= 100; }
  if (n >= 20) { str += tens[Math.floor(n / 10)] + " "; n %= 10; }
  if (n > 0) str += ones[n];
  return str.trim();
}

function getCandidateData(contestId, lgaId, partyKey) {
  const cId = parseInt(contestId, 10) || 4;
  const pKey = (partyKey || "adc").toLowerCase();

  if (cId === 4 || cId === 1) {
    return CANDIDATES_CATALOG[cId][pKey];
  }
  if (cId === 2) {
    let distId = STATE.filters.senatorialId;
    if (!distId || distId === "all") {
      const lgaObj = LGA_BY_ID.get(lgaId);
      distId = lgaObj ? lgaObj.senatorialId : "central";
    }
    return (CANDIDATES_CATALOG[2][distId] && CANDIDATES_CATALOG[2][distId][pKey])
      ? CANDIDATES_CATALOG[2][distId][pKey]
      : CANDIDATES_CATALOG[2].central[pKey];
  }
  if (cId === 3) {
    const lgaObj = LGA_BY_ID.get(lgaId);
    const fedId = STATE.filters.federalId || (lgaObj ? lgaObj.federalId : "fed-1");
    return (CANDIDATES_CATALOG[3][fedId] && CANDIDATES_CATALOG[3][fedId][pKey])
      ? CANDIDATES_CATALOG[3][fedId][pKey]
      : CANDIDATES_CATALOG[3].default[pKey];
  }
  if (cId === 5) {
    const scObj = KEBBI_DATA.stateConstituencies.find(sc => sc.id === STATE.filters.stateConstId)
      || KEBBI_DATA.stateConstituencies.find(sc => sc.lgaId === lgaId);
    const scKey = scObj ? scObj.id : null;
    const base = (scKey && CANDIDATES_CATALOG[5][scKey] && CANDIDATES_CATALOG[5][scKey][pKey])
      ? CANDIDATES_CATALOG[5][scKey][pKey]
      : CANDIDATES_CATALOG[5].default[pKey];
    return scObj ? { ...base, runningMate: scObj.name, title: scObj.name } : base;
  }
  return CANDIDATES_CATALOG[5].default[pKey];
}

// ==========================================
// 7. COLLATION & CONSTITUENCY SCOPING ENGINE
// ==========================================

function getActiveContestGeography() {
  const u = STATE.currentUser;
  const contestId = parseInt(STATE.filters.contestId, 10) || 4;

  let allowedLgas = KEBBI_INEC_LGAS.map(l => l.id);
  let allowedWards = null;
  let constituencyLabel = "Kebbi State (All 21 LGAs)";
  let activeDistrict = null;
  let activeFederal = null;
  let activeStateConst = null;

  if (contestId === 2) {
    let distId = STATE.filters.senatorialId;
    if (u?.role === USER_ROLES.SENATORIAL_COORD && u.senatorialId) distId = u.senatorialId;
    if ((u?.role === USER_ROLES.LGA_COORD || u?.role === USER_ROLES.WARD_COORD) && u.senatorialId) distId = u.senatorialId;
    if (!distId || distId === "all") distId = "central";
    const dist = KEBBI_DATA.senatorialDistricts.find(d => d.id === distId) || KEBBI_DATA.senatorialDistricts[0];
    activeDistrict = dist;
    allowedLgas = [...dist.lgas];
    constituencyLabel = dist.name;

  } else if (contestId === 3) {
    let fedsPool = KEBBI_DATA.federalConstituencies;
    if (u?.role === USER_ROLES.SENATORIAL_COORD && u.senatorialId) {
      const dist = KEBBI_DATA.senatorialDistricts.find(d => d.id === u.senatorialId);
      if (dist) fedsPool = fedsPool.filter(f => f.lgas.some(lid => dist.lgas.includes(lid)));
    }
    let fedId = STATE.filters.federalId;
    if ((u?.role === USER_ROLES.LGA_COORD || u?.role === USER_ROLES.WARD_COORD) && u.lgaId) {
      const lga = LGA_BY_ID.get(u.lgaId);
      if (lga) fedId = lga.federalId;
    }
    const fed = fedsPool.find(f => f.id === fedId) || fedsPool[0] || KEBBI_DATA.federalConstituencies[0];
    activeFederal = fed;
    allowedLgas = [...fed.lgas];
    constituencyLabel = fed.name;

  } else if (contestId === 5) {
    let scPool = KEBBI_DATA.stateConstituencies;
    if (u?.role === USER_ROLES.SENATORIAL_COORD && u.senatorialId) {
      const dist = KEBBI_DATA.senatorialDistricts.find(d => d.id === u.senatorialId);
      if (dist) scPool = scPool.filter(sc => dist.lgas.includes(sc.lgaId));
    } else if (u?.role === USER_ROLES.LGA_COORD && u.lgaId) {
      scPool = scPool.filter(sc => sc.lgaId === u.lgaId);
    } else if (u?.role === USER_ROLES.WARD_COORD && u.wardId) {
      scPool = scPool.filter(sc => sc.wards.includes(u.wardId));
    }
    const sc = scPool.find(s => s.id === STATE.filters.stateConstId) || scPool[0] || KEBBI_DATA.stateConstituencies[0];
    activeStateConst = sc;
    allowedLgas = [sc.lgaId];
    allowedWards = [...sc.wards];
    constituencyLabel = sc.name;

  } else {
    let distId = STATE.filters.senatorialId;
    if (u?.role === USER_ROLES.SENATORIAL_COORD && u.senatorialId) distId = u.senatorialId;
    if (distId && distId !== "all") {
      const dist = KEBBI_DATA.senatorialDistricts.find(d => d.id === distId);
      if (dist) {
        activeDistrict = dist;
        allowedLgas = [...dist.lgas];
        constituencyLabel = dist.name;
      }
    }
  }

  if (u) {
    if (u.role === USER_ROLES.SENATORIAL_COORD && u.senatorialId) {
      const dist = KEBBI_DATA.senatorialDistricts.find(d => d.id === u.senatorialId);
      if (dist) allowedLgas = allowedLgas.filter(lid => dist.lgas.includes(lid));
    } else if (u.role === USER_ROLES.LGA_COORD && u.lgaId) {
      allowedLgas = [u.lgaId];
    } else if (u.role === USER_ROLES.WARD_COORD && u.wardId) {
      allowedLgas = [u.lgaId];
      allowedWards = [u.wardId];
    }
  }

  if (!allowedWards) {
    allowedWards = [];
    allowedLgas.forEach(lid => {
      (WARDS_BY_LGA.get(lid) || []).forEach(w => allowedWards.push(w.id));
    });
  } else {
    allowedWards = allowedWards.filter(wid => {
      const w = WARD_BY_ID.get(wid);
      return w && allowedLgas.includes(w.lgaId);
    });
  }

  let scopedLgas = [...allowedLgas];
  let scopedWards = [...allowedWards];

  if (STATE.filters.lgaId && STATE.filters.lgaId !== "all" && scopedLgas.includes(STATE.filters.lgaId)) {
    scopedLgas = [STATE.filters.lgaId];
    scopedWards = scopedWards.filter(wid => WARD_BY_ID.get(wid)?.lgaId === STATE.filters.lgaId);
  }

  if (STATE.filters.wardId && STATE.filters.wardId !== "all" && scopedWards.includes(STATE.filters.wardId)) {
    scopedWards = [STATE.filters.wardId];
  }

  const scopedLgaSet = new Set(scopedLgas);
  const scopedWardSet = new Set(scopedWards);
  let totalPUs = 0;
  scopedWards.forEach(wid => {
    totalPUs += (PUS_BY_WARD.get(wid) || []).length;
  });

  return {
    contestId,
    constituencyLabel,
    activeDistrict,
    activeFederal,
    activeStateConst,
    allowedLgas,
    allowedWards,
    scopedLgas,
    scopedWards,
    scopedLgaSet,
    scopedWardSet,
    totalPUs
  };
}

function computeCollation(contestId) {
  const geo = getActiveContestGeography();
  const filtered = STATE.submissions.filter(s =>
    s.contestId === parseInt(contestId, 10) &&
    geo.scopedLgaSet.has(s.lgaId) &&
    geo.scopedWardSet.has(s.wardId)
  );

  let totalValid = 0;
  let totalAcc = 0;
  let totalRej = 0;
  let totalCast = 0;
  const partyVotes = { adc: 0, apc: 0, pdp: 0, ndc: 0 };

  filtered.forEach(s => {
    totalValid += s.valid;
    totalAcc += s.acc;
    totalRej += s.rej;
    totalCast += s.tot;
    partyVotes.adc += (s.votes.adc || 0);
    partyVotes.apc += (s.votes.apc || 0);
    partyVotes.pdp += (s.votes.pdp || 0);
    partyVotes.ndc += (s.votes.ndc || 0);
  });

  const rankings = KEBBI_DATA.parties.map(p => ({
    ...p,
    votes: partyVotes[p.id] || 0
  })).sort((a, b) => b.votes - a.votes);

  rankings.forEach(r => {
    r.pct = totalValid > 0 ? ((r.votes / totalValid) * 100).toFixed(1) : "0.0";
  });

  const winner = rankings[0];
  const runnerUp = rankings[1];
  const marginOfVictory = (winner.votes - runnerUp.votes);

  return {
    geo,
    filteredSubmissions: filtered,
    scopeTotalPUs: geo.totalPUs,
    totalValid,
    totalAcc,
    totalRej,
    totalCast,
    rankings,
    winner,
    runnerUp,
    marginOfVictory
  };
}

// ==========================================
// 8. UI CONTROLLER, NETWORK MONITOR & RBAC
// ==========================================

function initApp() {
  renderBrandLogos();
  populateIncidentLgaDropdown();
  initNetworkMonitor();
  bindAuthEvents();
  bindNavigationEvents();
  bindFilterEvents();
  bindAgentFormEvents();
  bindLightboxEvents();
  bindSmsGatewayEvents();
  bindOfflinePortalEvents();
  bindIncidentEvents();

  if (STATE.currentUser) {
    showDashboardView();
  } else {
    showLoginView();
  }
}

function updateNetworkIndicators() {
  const isOnline = navigator.onLine !== false;
  const headerBadge = document.getElementById("header-network-badge");
  const headerLabel = document.getElementById("header-network-label");
  const offlinePill = document.getElementById("offline-net-pill");

  if (headerBadge && headerLabel) {
    headerBadge.classList.toggle("is-offline", !isOnline);
    headerLabel.textContent = isOnline ? "ONLINE" : "OFFLINE MODE";
  }
  if (offlinePill) {
    offlinePill.className = `net-pill ${isOnline ? "online" : "offline"}`;
    offlinePill.textContent = isOnline ? "● Online" : "● Offline — Local Save Ready";
  }
}

function initNetworkMonitor() {
  updateNetworkIndicators();
  window.addEventListener("online", () => {
    updateNetworkIndicators();
    const pendingCount = STATE.offlineQueue.filter(item => !item.synced).length;
    if (pendingCount > 0) {
      showToast(`Internet restored! You have ${pendingCount} saved offline return(s) ready to sync.`);
    } else {
      showToast("Internet connection restored.");
    }
    if (STATE.activeTab === "sms") renderSmsGateway();
  });
  window.addEventListener("offline", () => {
    updateNetworkIndicators();
    showToast("You are offline. Use Offline Submission to save results locally or send via 2G SMS.", "warning");
    if (STATE.activeTab === "sms") renderSmsGateway();
  });
}

function populateIncidentLgaDropdown() {
  const incLgaSel = document.getElementById("incident-lga");
  if (!incLgaSel) return;
  incLgaSel.innerHTML = "";
  KEBBI_INEC_LGAS.forEach(l => {
    incLgaSel.innerHTML += `<option value="${l.id}">${l.id} — ${l.name}</option>`;
  });
}

function showLoginView() {
  const loginView = document.getElementById("view-login-screen");
  const authView = document.getElementById("app-authenticated-view");
  if (loginView) loginView.style.display = "flex";
  if (authView) authView.style.display = "none";
  initLoginDirectoryBrowser();
}

function showDashboardView() {
  const loginView = document.getElementById("view-login-screen");
  const authView = document.getElementById("app-authenticated-view");
  if (loginView) loginView.style.display = "none";
  if (authView) authView.style.display = "block";

  renderHeaderStatus();
  enforceRbacUi();
  updateNetworkIndicators();

  if (STATE.currentUser?.role === USER_ROLES.PU_AGENT) {
    switchTab("upload");
  } else {
    switchTab("collation");
  }
}

function renderHeaderStatus() {
  const u = STATE.currentUser;
  if (!u) return;

  const roleNameEl = document.getElementById("header-user-role");
  const userNameEl = document.getElementById("header-user-name");
  const userScopeEl = document.getElementById("header-user-scope");

  if (roleNameEl) {
    roleNameEl.textContent = u.role.split(" ")[0].toUpperCase();
    roleNameEl.style.backgroundColor = u.badgeColor || "var(--adc-primary)";
  }
  if (userNameEl) userNameEl.textContent = `${u.username} — ${u.name}`;
  if (userScopeEl) userScopeEl.textContent = u.scope;
}

let activeDropdownCategory = "all";
let activeDropdownLimit = 60;

function renderUsernameDropdown(filterText = "") {
  const dropdown = document.getElementById("auth-username-dropdown");
  if (!dropdown) return;

  const q = (filterText || "").trim().toLowerCase();
  const matches = [];
  for (let i = 0; i < OFFICIAL_CREDENTIALS.length; i++) {
    const p = OFFICIAL_CREDENTIALS[i];
    if (activeDropdownCategory !== "all" && p.category !== activeDropdownCategory) continue;
    if (q && !p.searchText.includes(q)) continue;
    matches.push(p);
  }

  const currentVal = (document.getElementById("auth-username-input")?.value || "").trim().toLowerCase();
  dropdown.innerHTML = "";

  const tabsWrap = document.createElement("div");
  tabsWrap.className = "dropdown-role-tabs";
  const tabDefs = [
    { id: "all", label: `All (${OFFICIAL_CREDENTIALS.length.toLocaleString()})` },
    { id: "top", label: "State/Sen (4)" },
    { id: "lga", label: `LGAs (${KEBBI_INEC_LGAS.length})` },
    { id: "ward", label: `Wards (${KEBBI_INEC_WARDS.length})` },
    { id: "pu", label: `PUs (${KEBBI_INEC_POLLING_UNITS.length.toLocaleString()})` }
  ];
  tabDefs.forEach(t => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "dropdown-role-tab" + (activeDropdownCategory === t.id ? " active" : "");
    btn.textContent = t.label;
    btn.addEventListener("mousedown", (e) => {
      e.preventDefault();
      activeDropdownCategory = t.id;
      activeDropdownLimit = 60;
      renderUsernameDropdown(document.getElementById("auth-username-input")?.value || "");
    });
    tabsWrap.appendChild(btn);
  });
  dropdown.appendChild(tabsWrap);

  const header = document.createElement("div");
  header.className = "username-dropdown-header";
  header.textContent = q
    ? `Showing ${Math.min(matches.length, activeDropdownLimit)} of ${matches.length.toLocaleString()} matching accounts`
    : `Showing ${Math.min(matches.length, activeDropdownLimit)} of ${matches.length.toLocaleString()} accounts`;
  dropdown.appendChild(header);

  if (matches.length === 0) {
    const empty = document.createElement("div");
    empty.style.cssText = "padding: 0.75rem; text-align: center; font-size: 0.8rem; color: var(--text-muted);";
    empty.textContent = "No matching account found. Try searching by code or LGA name.";
    dropdown.appendChild(empty);
    return;
  }

  const slice = matches.slice(0, activeDropdownLimit);
  const frag = document.createDocumentFragment();
  slice.forEach(p => {
    const item = document.createElement("button");
    item.type = "button";
    item.className = "username-dropdown-item" + (currentVal === p.username.toLowerCase() ? " selected" : "");
    item.innerHTML = `
      <div class="username-dropdown-top">
        <span class="username-dropdown-id">${p.username}</span>
        <span class="username-dropdown-badge" style="background: ${p.badgeColor};">${p.role.split(" ")[0]}</span>
      </div>
      <div class="username-dropdown-sub"><strong>${p.name}</strong> • ${p.scope}</div>
    `;
    item.addEventListener("mousedown", (e) => {
      e.preventDefault();
      selectLoginProfile(p.username);
    });
    frag.appendChild(item);
  });
  dropdown.appendChild(frag);

  if (matches.length > activeDropdownLimit) {
    const moreBtn = document.createElement("button");
    moreBtn.type = "button";
    moreBtn.className = "btn btn-secondary btn-sm btn-block";
    moreBtn.style.marginTop = "0.35rem";
    moreBtn.textContent = `Show More (+60) — ${(matches.length - activeDropdownLimit).toLocaleString()} remaining`;
    moreBtn.addEventListener("mousedown", (e) => {
      e.preventDefault();
      activeDropdownLimit += 60;
      renderUsernameDropdown(filterText);
    });
    dropdown.appendChild(moreBtn);
  }
}

function selectLoginProfile(username) {
  const unameInput = document.getElementById("auth-username-input");
  const passInput = document.getElementById("auth-password-input");
  const dropdown = document.getElementById("auth-username-dropdown");
  if (unameInput) unameInput.value = username;
  if (passInput) passInput.value = SYSTEM_PASSWORD;
  if (dropdown) dropdown.style.display = "none";
}

let loginDirBound = false;

function initLoginDirectoryBrowser() {
  const roleSel = document.getElementById("login-dir-role");
  const lgaSel = document.getElementById("login-dir-lga");
  const wardSel = document.getElementById("login-dir-ward");

  if (lgaSel && lgaSel.options.length === 0) {
    KEBBI_INEC_LGAS.forEach(l => {
      lgaSel.innerHTML += `<option value="${l.id}">${l.id} — ${l.name} (${l.wardsCount} Wards, ${l.pusCount} PUs)</option>`;
    });
  }

  const syncDirWards = () => {
    if (!wardSel || !lgaSel) return;
    const wards = WARDS_BY_LGA.get(lgaSel.value) || [];
    wardSel.innerHTML = "";
    wards.forEach(w => {
      wardSel.innerHTML += `<option value="${w.id}">${w.id} — ${w.name} (${w.pusCount} PUs)</option>`;
    });
  };

  const renderDirList = () => {
    const list = document.getElementById("auth-quick-select-list");
    if (!list || !roleSel) return;
    const roleMode = roleSel.value;

    if (lgaSel) lgaSel.style.display = (roleMode === "ward" || roleMode === "pu") ? "block" : "none";
    if (wardSel) wardSel.style.display = (roleMode === "pu") ? "block" : "none";

    let items = [];
    if (roleMode === "top") {
      items = OFFICIAL_CREDENTIALS.filter(c => c.category === "top");
    } else if (roleMode === "lga") {
      items = OFFICIAL_CREDENTIALS.filter(c => c.category === "lga");
    } else if (roleMode === "ward") {
      const targetLga = lgaSel?.value || "21/01";
      items = OFFICIAL_CREDENTIALS.filter(c => c.category === "ward" && c.lgaId === targetLga);
    } else if (roleMode === "pu") {
      const targetWard = wardSel?.value || "21/01/01";
      items = OFFICIAL_CREDENTIALS.filter(c => c.category === "pu" && c.wardId === targetWard);
    }

    list.innerHTML = "";
    const frag = document.createDocumentFragment();
    items.forEach(p => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "btn btn-secondary btn-sm";
      card.style.cssText = "text-align:left; justify-content:flex-start; font-size:0.78rem; padding:0.45rem 0.65rem;";
      card.innerHTML = `
        <span style="display:inline-block; width:9px; height:9px; border-radius:50%; background:${p.badgeColor}; margin-right:6px; flex-shrink:0;"></span>
        <span><strong>${p.username}</strong> — ${p.scope}</span>
      `;
      card.addEventListener("click", () => selectLoginProfile(p.username));
      frag.appendChild(card);
    });
    list.appendChild(frag);
  };

  if (!loginDirBound) {
    loginDirBound = true;
    roleSel?.addEventListener("change", () => {
      if (roleSel.value === "pu") syncDirWards();
      renderDirList();
    });
    lgaSel?.addEventListener("change", () => {
      syncDirWards();
      renderDirList();
    });
    wardSel?.addEventListener("change", renderDirList);
  }

  syncDirWards();
  renderDirList();
  renderUsernameDropdown("");
}

function bindAuthEvents() {
  const unameInput = document.getElementById("auth-username-input");
  const toggleBtn = document.getElementById("btn-toggle-username-dropdown");
  const dropdown = document.getElementById("auth-username-dropdown");

  const openDropdown = (showAll = true) => {
    if (!dropdown) return;
    activeDropdownLimit = 60;
    renderUsernameDropdown(showAll ? "" : (unameInput?.value || ""));
    dropdown.style.display = "block";
  };

  unameInput?.addEventListener("focus", () => openDropdown(true));
  unameInput?.addEventListener("click", () => openDropdown(true));
  unameInput?.addEventListener("input", (e) => {
    activeDropdownLimit = 60;
    renderUsernameDropdown(e.target.value);
    if (dropdown) dropdown.style.display = "block";
  });

  toggleBtn?.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!dropdown) return;
    if (dropdown.style.display === "block") {
      dropdown.style.display = "none";
    } else {
      openDropdown(true);
      unameInput?.focus();
    }
  });

  document.addEventListener("click", (e) => {
    if (!dropdown) return;
    if (e.target !== unameInput && e.target !== toggleBtn && !dropdown.contains(e.target)) {
      dropdown.style.display = "none";
    }
  });

  const form = document.getElementById("standalone-login-form");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (dropdown) dropdown.style.display = "none";
    const uname = (document.getElementById("auth-username-input")?.value || "").trim().toLowerCase();
    const pass = (document.getElementById("auth-password-input")?.value || "").trim();

    if (pass !== SYSTEM_PASSWORD) {
      showToast("Incorrect passcode. Please try again.", "error");
      return;
    }

    const found = CREDENTIAL_LOOKUP.get(uname);
    if (found) {
      STATE.saveActiveUser(found);
      showDashboardView();
      showToast(`Signed in as ${found.username}`);
    } else {
      showToast(`Account "${uname}" not found. Select an account from the list.`, "error");
    }
  });

  const logoutBtn = document.getElementById("btn-do-logout");
  logoutBtn?.addEventListener("click", () => {
    if (confirm("Sign out of the ADC Kebbi State Situation Room?")) {
      STATE.saveActiveUser(null);
      showLoginView();
      showToast("Signed out.");
    }
  });
}

function enforceRbacUi() {
  const u = STATE.currentUser;
  if (!u) return;

  const btnCollation = document.getElementById("tab-btn-collation");
  const btnUpload = document.getElementById("tab-btn-upload");
  const btnVerification = document.getElementById("tab-btn-verification");
  const btnIncidents = document.getElementById("tab-btn-incidents");
  const btnSms = document.getElementById("tab-btn-sms");
  const btnAudit = document.getElementById("tab-btn-audit");

  const contestSel = document.getElementById("filter-contest");
  if (contestSel) contestSel.value = String(STATE.filters.contestId || 4);

  if (u.role === USER_ROLES.PU_AGENT) {
    if (btnCollation) btnCollation.style.display = "none";
    if (btnVerification) btnVerification.style.display = "none";
    if (btnAudit) btnAudit.style.display = "none";

    if (btnUpload) {
      btnUpload.style.display = "inline-flex";
      btnUpload.innerHTML = `<span>🗳️ Submit Result</span>`;
    }
    if (btnSms) {
      btnSms.style.display = "inline-flex";
      btnSms.innerHTML = `<span>📴 Offline Submission</span>`;
    }
    if (btnIncidents) {
      btnIncidents.style.display = "inline-flex";
      btnIncidents.innerHTML = `<span>🚨 Report Incident</span>`;
    }

    if (u.senatorialId) STATE.filters.senatorialId = u.senatorialId;
    if (u.lgaId) STATE.filters.lgaId = u.lgaId;
    if (u.wardId) STATE.filters.wardId = u.wardId;
    if (u.puCode) STATE.filters.puCode = u.puCode;

  } else {
    if (btnUpload) btnUpload.style.display = "none";

    if (btnCollation) btnCollation.style.display = "inline-flex";
    if (btnVerification) btnVerification.style.display = "inline-flex";
    if (btnIncidents) btnIncidents.style.display = "inline-flex";
    if (btnSms) {
      btnSms.style.display = "inline-flex";
      btnSms.innerHTML = `<span>📥 Offline &amp; SMS</span>`;
    }
    if (btnAudit) btnAudit.style.display = "inline-flex";

    if (u.role === USER_ROLES.WARD_COORD) {
      if (btnCollation) btnCollation.innerHTML = `<span>📊 Ward Collation</span>`;
      const lga = LGA_BY_ID.get(u.lgaId);
      const wardSc = KEBBI_DATA.stateConstituencies.find(sc => sc.wards.includes(u.wardId));
      STATE.filters.senatorialId = u.senatorialId || (lga ? lga.senatorialId : "central");
      if (lga && lga.federalId) STATE.filters.federalId = lga.federalId;
      if (wardSc) STATE.filters.stateConstId = wardSc.id;
      STATE.filters.lgaId = u.lgaId;
      STATE.filters.wardId = u.wardId;

    } else if (u.role === USER_ROLES.LGA_COORD) {
      if (btnCollation) btnCollation.innerHTML = `<span>📊 LGA Collation</span>`;
      const lga = LGA_BY_ID.get(u.lgaId);
      const lgaSc = KEBBI_DATA.stateConstituencies.find(sc => sc.lgaId === u.lgaId);
      STATE.filters.senatorialId = u.senatorialId || (lga ? lga.senatorialId : "central");
      if (lga && lga.federalId) STATE.filters.federalId = lga.federalId;
      if (lgaSc) STATE.filters.stateConstId = lgaSc.id;
      STATE.filters.lgaId = u.lgaId;
      STATE.filters.wardId = "all";

    } else if (u.role === USER_ROLES.SENATORIAL_COORD) {
      if (btnCollation) btnCollation.innerHTML = `<span>📊 District Collation</span>`;
      const dist = KEBBI_DATA.senatorialDistricts.find(d => d.id === u.senatorialId);
      const distFed = KEBBI_DATA.federalConstituencies.find(f => dist && f.lgas.some(lid => dist.lgas.includes(lid)));
      const distSc = KEBBI_DATA.stateConstituencies.find(sc => dist && dist.lgas.includes(sc.lgaId));
      STATE.filters.senatorialId = u.senatorialId;
      if (distFed) STATE.filters.federalId = distFed.id;
      if (distSc) STATE.filters.stateConstId = distSc.id;
      STATE.filters.lgaId = "all";
      STATE.filters.wardId = "all";

    } else if (u.role === USER_ROLES.DIRECTOR) {
      if (btnCollation) btnCollation.innerHTML = `<span>📊 State Collation</span>`;
      STATE.filters.senatorialId = "all";
      STATE.filters.lgaId = "all";
      STATE.filters.wardId = "all";
    }
  }

  updateConstituencyDropdown();
  updateLgaDropdown();
  updateAgentPortalRoleAccess();
}

function bindNavigationEvents() {
  document.querySelectorAll(".nav-tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      switchTab(btn.getAttribute("data-tab"));
    });
  });
}

function switchTab(tabId) {
  const u = STATE.currentUser;

  if (u && u.role === USER_ROLES.PU_AGENT) {
    if (tabId === "collation" || tabId === "verification" || tabId === "audit") {
      tabId = "upload";
    }
  } else if (u && u.role !== USER_ROLES.PU_AGENT) {
    if (tabId === "upload") {
      tabId = "collation";
    }
  }

  STATE.activeTab = tabId;
  document.querySelectorAll(".nav-tab-btn").forEach(b => {
    b.classList.toggle("active", b.getAttribute("data-tab") === tabId);
  });

  ["collation", "upload", "verification", "incidents", "sms", "audit"].forEach(v => {
    const el = document.getElementById(`tab-view-${v}`);
    if (el) el.style.display = (v === tabId) ? "block" : "none";
  });

  if (tabId === "collation") renderCollationDashboard();
  if (tabId === "upload") renderAgentPortal();
  if (tabId === "verification") renderVerificationQueue();
  if (tabId === "incidents") renderIncidentsFeed();
  if (tabId === "audit") renderAuditLedger();
  if (tabId === "sms") renderSmsGateway();
}

// ==========================================
// 9. COLLATION DASHBOARD & CONSTITUENCY FILTERS
// ==========================================

function bindFilterEvents() {
  const contestSel = document.getElementById("filter-contest");
  const constituencySel = document.getElementById("filter-senatorial");
  const lgaSel = document.getElementById("filter-lga");
  const wardSel = document.getElementById("filter-ward");

  updateConstituencyDropdown();
  updateLgaDropdown();

  contestSel?.addEventListener("change", (e) => {
    const newContestId = parseInt(e.target.value, 10);
    STATE.filters.contestId = newContestId;

    const u = STATE.currentUser;
    if (u?.role === USER_ROLES.WARD_COORD) {
      STATE.filters.lgaId = u.lgaId;
      STATE.filters.wardId = u.wardId;
    } else if (u?.role === USER_ROLES.LGA_COORD) {
      STATE.filters.lgaId = u.lgaId;
      STATE.filters.wardId = "all";
    } else {
      STATE.filters.lgaId = "all";
      STATE.filters.wardId = "all";
    }

    updateConstituencyDropdown();
    updateLgaDropdown();
    renderCollationDashboard();
  });

  constituencySel?.addEventListener("change", (e) => {
    const contestId = parseInt(STATE.filters.contestId, 10) || 4;
    const val = e.target.value;
    const u = STATE.currentUser;

    if (contestId === 3) {
      STATE.filters.federalId = val;
    } else if (contestId === 5) {
      STATE.filters.stateConstId = val;
    } else {
      STATE.filters.senatorialId = val;
    }

    if (u?.role === USER_ROLES.WARD_COORD) {
      STATE.filters.lgaId = u.lgaId;
      STATE.filters.wardId = u.wardId;
    } else if (u?.role === USER_ROLES.LGA_COORD) {
      STATE.filters.lgaId = u.lgaId;
      STATE.filters.wardId = "all";
    } else {
      STATE.filters.lgaId = "all";
      STATE.filters.wardId = "all";
    }

    updateLgaDropdown();
    renderCollationDashboard();
  });

  lgaSel?.addEventListener("change", (e) => {
    STATE.filters.lgaId = e.target.value;
    if (STATE.currentUser?.role !== USER_ROLES.WARD_COORD) {
      STATE.filters.wardId = "all";
    }
    updateWardDropdown();
    renderCollationDashboard();
  });

  wardSel?.addEventListener("change", (e) => {
    STATE.filters.wardId = e.target.value;
    renderCollationDashboard();
  });
}

function updateConstituencyDropdown() {
  const sel = document.getElementById("filter-senatorial");
  const lbl = document.getElementById("filter-constituency-label");
  if (!sel) return;

  const contestId = parseInt(STATE.filters.contestId, 10) || 4;
  const u = STATE.currentUser;
  sel.innerHTML = "";

  if (contestId === 2) {
    if (lbl) lbl.textContent = "2. Senatorial District (3)";
    let districts = KEBBI_DATA.senatorialDistricts;
    if (u && (u.role === USER_ROLES.SENATORIAL_COORD || u.role === USER_ROLES.LGA_COORD || u.role === USER_ROLES.WARD_COORD) && u.senatorialId) {
      districts = districts.filter(d => d.id === u.senatorialId);
    }
    districts.forEach(d => {
      sel.innerHTML += `<option value="${d.id}">${d.name} (${d.lgas.length} LGAs)</option>`;
    });
    if (!districts.some(d => d.id === STATE.filters.senatorialId)) {
      STATE.filters.senatorialId = districts[0]?.id || "central";
    }
    sel.value = STATE.filters.senatorialId;
    sel.disabled = districts.length <= 1;

  } else if (contestId === 3) {
    let feds = KEBBI_DATA.federalConstituencies;
    if (u?.role === USER_ROLES.SENATORIAL_COORD && u.senatorialId) {
      const dist = KEBBI_DATA.senatorialDistricts.find(d => d.id === u.senatorialId);
      if (dist) feds = feds.filter(f => f.lgas.some(lid => dist.lgas.includes(lid)));
    } else if ((u?.role === USER_ROLES.LGA_COORD || u?.role === USER_ROLES.WARD_COORD) && u.lgaId) {
      const lga = LGA_BY_ID.get(u.lgaId);
      if (lga) feds = feds.filter(f => f.id === lga.federalId);
    }
    if (lbl) lbl.textContent = `2. Federal Constituency (${feds.length})`;
    feds.forEach(f => {
      const lgaNames = f.lgas.map(id => LGA_BY_ID.get(id)?.name || id).join(" / ");
      sel.innerHTML += `<option value="${f.id}">${f.name} (${f.lgas.length} LGAs: ${lgaNames})</option>`;
    });
    if (!feds.some(f => f.id === STATE.filters.federalId)) {
      STATE.filters.federalId = feds[0]?.id || "fed-1";
    }
    sel.value = STATE.filters.federalId;
    sel.disabled = feds.length <= 1;

  } else if (contestId === 5) {
    let scs = KEBBI_DATA.stateConstituencies;
    if (u?.role === USER_ROLES.SENATORIAL_COORD && u.senatorialId) {
      const dist = KEBBI_DATA.senatorialDistricts.find(d => d.id === u.senatorialId);
      if (dist) scs = scs.filter(sc => dist.lgas.includes(sc.lgaId));
    } else if (u?.role === USER_ROLES.LGA_COORD && u.lgaId) {
      scs = scs.filter(sc => sc.lgaId === u.lgaId);
    } else if (u?.role === USER_ROLES.WARD_COORD && u.wardId) {
      scs = scs.filter(sc => sc.wards.includes(u.wardId));
    }
    if (lbl) lbl.textContent = `2. State Constituency (${scs.length})`;
    scs.forEach(sc => {
      const lgaName = LGA_BY_ID.get(sc.lgaId)?.name || sc.lgaId;
      sel.innerHTML += `<option value="${sc.id}">${sc.name} (${lgaName} • ${sc.wards.length} Wards)</option>`;
    });
    if (!scs.some(sc => sc.id === STATE.filters.stateConstId)) {
      STATE.filters.stateConstId = scs[0]?.id || "sc-21-06-n";
    }
    sel.value = STATE.filters.stateConstId;
    sel.disabled = scs.length <= 1;

  } else {
    if (lbl) lbl.textContent = "2. Senatorial District";
    if (!u || u.role === USER_ROLES.DIRECTOR) {
      sel.innerHTML += `<option value="all">All Kebbi State (21 LGAs • 3 Districts)</option>`;
      KEBBI_DATA.senatorialDistricts.forEach(d => {
        sel.innerHTML += `<option value="${d.id}">${d.name} (${d.lgas.length} LGAs)</option>`;
      });
      if (STATE.filters.senatorialId !== "all" && !KEBBI_DATA.senatorialDistricts.some(d => d.id === STATE.filters.senatorialId)) {
        STATE.filters.senatorialId = "all";
      }
      sel.value = STATE.filters.senatorialId || "all";
      sel.disabled = false;
    } else {
      const dist = KEBBI_DATA.senatorialDistricts.find(d => d.id === u.senatorialId) || KEBBI_DATA.senatorialDistricts[0];
      sel.innerHTML += `<option value="${dist.id}">${dist.name} (${dist.lgas.length} LGAs)</option>`;
      STATE.filters.senatorialId = dist.id;
      sel.value = dist.id;
      sel.disabled = true;
    }
  }
}

function updateLgaDropdown() {
  const lgaSel = document.getElementById("filter-lga");
  if (!lgaSel) return;

  const geo = getActiveContestGeography();
  const allowedLgaObjs = geo.allowedLgas.map(id => LGA_BY_ID.get(id)).filter(Boolean);
  lgaSel.innerHTML = "";

  if (allowedLgaObjs.length === 1) {
    const onlyLga = allowedLgaObjs[0];
    const wardCountInScope = geo.allowedWards.length;
    lgaSel.innerHTML = `<option value="${onlyLga.id}">${onlyLga.id} — ${onlyLga.name} (${wardCountInScope} Wards)</option>`;
    STATE.filters.lgaId = onlyLga.id;
    lgaSel.value = onlyLga.id;
    lgaSel.disabled = true;
  } else {
    lgaSel.innerHTML = `<option value="all">All ${allowedLgaObjs.length} LGAs</option>`;
    allowedLgaObjs.forEach(l => {
      lgaSel.innerHTML += `<option value="${l.id}">${l.id} — ${l.name} (${l.wardsCount} Wards)</option>`;
    });
    if (STATE.filters.lgaId !== "all" && !geo.allowedLgas.includes(STATE.filters.lgaId)) {
      STATE.filters.lgaId = "all";
    }
    lgaSel.value = STATE.filters.lgaId || "all";
    lgaSel.disabled = false;
  }

  updateWardDropdown();
}

function updateWardDropdown() {
  const wardSel = document.getElementById("filter-ward");
  if (!wardSel) return;

  const geo = getActiveContestGeography();
  let wardIds = geo.allowedWards;
  if (STATE.filters.lgaId && STATE.filters.lgaId !== "all" && geo.allowedLgas.includes(STATE.filters.lgaId)) {
    wardIds = wardIds.filter(wid => WARD_BY_ID.get(wid)?.lgaId === STATE.filters.lgaId);
  }
  const wardObjs = wardIds.map(id => WARD_BY_ID.get(id)).filter(Boolean);
  wardSel.innerHTML = "";

  if (STATE.currentUser?.role === USER_ROLES.WARD_COORD && STATE.currentUser.wardId) {
    const w = WARD_BY_ID.get(STATE.currentUser.wardId);
    if (w) {
      wardSel.innerHTML = `<option value="${w.id}">${w.id} — ${w.name} (${w.pusCount} PUs)</option>`;
      STATE.filters.wardId = w.id;
      wardSel.value = w.id;
    }
    wardSel.disabled = true;
  } else {
    wardSel.innerHTML = `<option value="all">All ${wardObjs.length} Wards</option>`;
    wardObjs.forEach(w => {
      wardSel.innerHTML += `<option value="${w.id}">${w.id} — ${w.name} (${w.pusCount} PUs)</option>`;
    });
    if (STATE.filters.wardId !== "all" && !wardIds.includes(STATE.filters.wardId)) {
      STATE.filters.wardId = "all";
    }
    wardSel.value = STATE.filters.wardId || "all";
    wardSel.disabled = false;
  }
}

function renderCollationDashboard() {
  const u = STATE.currentUser;
  if (u && u.role === USER_ROLES.PU_AGENT) {
    switchTab("upload");
    return;
  }

  const { geo, filteredSubmissions, scopeTotalPUs, totalValid, totalAcc, totalRej, totalCast, rankings, winner, runnerUp, marginOfVictory } =
    computeCollation(STATE.filters.contestId);

  const activeContest = KEBBI_DATA.contests.find(c => c.id === STATE.filters.contestId) || KEBBI_DATA.contests[0];
  const titleEl = document.getElementById("dashboard-contest-title");
  if (titleEl) {
    let dashboardTitle = "";
    const selectedWardObj = (STATE.filters.wardId !== "all" && geo.scopedWards.length === 1)
      ? WARD_BY_ID.get(geo.scopedWards[0])
      : null;

    if (u && u.role === USER_ROLES.WARD_COORD) {
      const ward = WARD_BY_ID.get(u.wardId) || { id: u.wardId, name: "Ward" };
      const lga = LGA_BY_ID.get(u.lgaId) || { id: u.lgaId, name: "LGA" };
      dashboardTitle = `${activeContest.title} • Ward ${ward.id} ${ward.name} (${lga.name})`;
    } else if (u && u.role === USER_ROLES.LGA_COORD) {
      const lga = LGA_BY_ID.get(u.lgaId) || { id: u.lgaId, name: "LGA" };
      const wardText = selectedWardObj
        ? `Ward ${selectedWardObj.id} ${selectedWardObj.name}`
        : `${geo.scopedWards.length} Wards • ${geo.totalPUs} PUs`;
      const constTag = (geo.contestId === 3 || geo.contestId === 5 || geo.contestId === 2)
        ? `${geo.constituencyLabel} • `
        : "";
      dashboardTitle = `${activeContest.title} — ${lga.name} LGA (${constTag}${wardText})`;
    } else if (u && u.role === USER_ROLES.SENATORIAL_COORD) {
      const drillText = selectedWardObj
        ? `Ward ${selectedWardObj.id} ${selectedWardObj.name}`
        : geo.scopedLgas.length === 1
          ? `${LGA_BY_ID.get(geo.scopedLgas[0])?.name || geo.scopedLgas[0]} (${geo.scopedWards.length} Wards)`
          : `${geo.scopedLgas.length} LGAs • ${geo.scopedWards.length} Wards`;
      dashboardTitle = `${activeContest.title} — ${geo.constituencyLabel} (${drillText})`;
    } else {
      const drillText = selectedWardObj
        ? `Ward ${selectedWardObj.id} ${selectedWardObj.name} (${geo.totalPUs} PUs)`
        : (geo.contestId === 5)
          ? `${geo.scopedWards.length} Wards • ${geo.totalPUs} PUs`
          : geo.scopedLgas.length === 1
            ? `${LGA_BY_ID.get(geo.scopedLgas[0])?.name || geo.scopedLgas[0]} (${geo.scopedWards.length} Wards • ${geo.totalPUs} PUs)`
            : `${geo.scopedLgas.length} LGAs • ${geo.scopedWards.length} Wards • ${geo.totalPUs.toLocaleString()} PUs`;
      dashboardTitle = `${activeContest.title} — ${geo.constituencyLabel} (${drillText})`;
    }
    titleEl.textContent = dashboardTitle;
  }

  document.getElementById("metric-total-votes").textContent = totalValid.toLocaleString();
  document.getElementById("metric-total-accredited").textContent = totalAcc.toLocaleString();
  document.getElementById("metric-total-cast").textContent = totalCast.toLocaleString();
  document.getElementById("metric-reported-pus").textContent = `${filteredSubmissions.length.toLocaleString()} / ${scopeTotalPUs.toLocaleString()} PUs`;

  const lookupLga = geo.scopedLgas[0] || geo.allowedLgas[0] || "21/06";

  const winnerCard = document.getElementById("winner-spotlight-card");
  if (winnerCard) {
    const cand = getCandidateData(STATE.filters.contestId, lookupLga, winner.id);
    const portraitHtml = getCandidatePhotoHtml(cand.portrait, winner.id, cand.name);
    const logoHtml = getPartyLogoSvg(winner.id);
    const marginHtml = totalValid === 0
      ? `Awaiting first Polling Unit result (${scopeTotalPUs.toLocaleString()} Polling Units in scope)`
      : `🏆 Leading by +${marginOfVictory.toLocaleString()} votes ahead of ${runnerUp.code}`;

    winnerCard.innerHTML = `
      <div class="winner-info">
        <div class="winner-candidate-portrait-wrap">
          <div class="winner-portrait">${portraitHtml}</div>
          <div class="winner-party-logo-badge" title="${winner.name} (${winner.code})">${logoHtml}</div>
        </div>
        <div class="winner-details">
          <div class="winner-party-title">${winner.name} (${winner.code})</div>
          <h2 class="winner-candidate-name">${cand.name}</h2>
          <div class="winner-subtext">${cand.runningMate} &bull; <em>${cand.title || "Candidate"}</em></div>
          <div class="winner-margin-badge">${marginHtml}</div>
        </div>
      </div>
      <div class="winner-stats-pane">
        <div class="winner-vote-count">${winner.votes.toLocaleString()}</div>
        <div class="winner-percent">${winner.pct}% of Valid Votes</div>
      </div>
    `;
  }

  const rankingsContainer = document.getElementById("rankings-cards-container");
  if (rankingsContainer) {
    rankingsContainer.innerHTML = "";
    const medals = ["🥇", "🥈", "🥉", "4th"];
    rankings.forEach((r, idx) => {
      const cand = getCandidateData(STATE.filters.contestId, lookupLga, r.id);
      const portraitHtml = getCandidatePhotoHtml(cand.portrait, r.id, cand.name);
      const logoHtml = getPartyLogoSvg(r.id);
      const card = document.createElement("div");
      card.className = `rank-card rank-${idx + 1}`;
      card.innerHTML = `
        <div class="rank-card-header">
          <div class="rank-medal-group">
            <span class="rank-medal">${medals[idx]}</span>
            <span class="party-badge-pill ${r.id}">${r.code}</span>
          </div>
          <div class="rank-party-logo-small" title="${r.name}">${logoHtml}</div>
          <span style="font-size:0.85rem; font-weight:800; color:var(--text-main);">${r.pct}%</span>
        </div>
        <div class="rank-card-body">
          <div class="rank-portrait-wrap">
            <div class="rank-portrait">${portraitHtml}</div>
          </div>
          <div class="rank-details">
            <div class="rank-candidate-name" title="${cand.name}">${cand.name}</div>
            <div class="rank-running-mate" title="${cand.runningMate}">${cand.runningMate}</div>
            <div class="rank-office-badge">${cand.title || r.name}</div>
          </div>
        </div>
        <div class="rank-vote-metrics">
          <span class="rank-vote-num">${r.votes.toLocaleString()}</span>
          <span class="rank-vote-pct">votes</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill ${r.id}" style="width: ${r.pct}%;"></div>
        </div>
      `;
      rankingsContainer.appendChild(card);
    });
  }

  renderTabulationTable(filteredSubmissions, geo);
}

function renderTabulationTable(submissions, geo) {
  const tbody = document.getElementById("tabulation-table-body");
  const thead = document.getElementById("tabulation-table-head");
  if (!tbody || !thead) return;

  if (!geo) geo = getActiveContestGeography();
  tbody.innerHTML = "";

  // LEVEL 3: WARD VIEW -> Polling Units
  if (geo.scopedWards.length === 1) {
    const activeWardId = geo.scopedWards[0];
    const canStepBackToWards = STATE.currentUser?.role !== USER_ROLES.WARD_COORD && geo.allowedWards.length > 1;
    thead.innerHTML = `
      <tr>
        <th>Polling Unit ${canStepBackToWards ? `<button class="btn btn-secondary btn-sm" style="margin-left:0.5rem; padding:0.15rem 0.5rem; font-size:0.72rem;" onclick="stepUpToWards()">← Back to Wards</button>` : ""}</th>
        <th class="cell-num">ADC</th>
        <th class="cell-num">APC</th>
        <th class="cell-num">PDP</th>
        <th class="cell-num">NDC</th>
        <th class="cell-num">Accredited</th>
        <th class="cell-num">Valid Votes</th>
        <th>Status</th>
        <th>Form EC8A</th>
      </tr>
    `;

    const subByPu = new Map();
    submissions.forEach(s => {
      if (!subByPu.has(s.puCode)) subByPu.set(s.puCode, s);
    });

    const wardPUs = PUS_BY_WARD.get(activeWardId) || [];
    const frag = document.createDocumentFragment();
    wardPUs.forEach(pu => {
      const s = subByPu.get(pu.code);
      const tr = document.createElement("tr");
      if (s) {
        tr.innerHTML = `
          <td><strong>${pu.code}</strong><br><small style="color:var(--text-dim);">${pu.name}</small></td>
          <td class="cell-num" style="color:var(--adc-accent-light); font-weight:700;">${s.votes.adc.toLocaleString()}</td>
          <td class="cell-num">${s.votes.apc.toLocaleString()}</td>
          <td class="cell-num">${s.votes.pdp.toLocaleString()}</td>
          <td class="cell-num">${s.votes.ndc.toLocaleString()}</td>
          <td class="cell-num">${s.acc.toLocaleString()}</td>
          <td class="cell-num"><strong>${s.valid.toLocaleString()}</strong></td>
          <td><span class="status-pill ${s.status.toLowerCase()}">${s.status}</span></td>
          <td>
            <button class="btn btn-secondary btn-sm" onclick="openLightboxForSubmission('${s.ref}')">
              🔍 Inspect EC8A
            </button>
          </td>
        `;
      } else {
        tr.innerHTML = `
          <td><strong>${pu.code}</strong><br><small style="color:var(--text-dim);">${pu.name}</small></td>
          <td class="cell-num" style="color:var(--text-dim);">0</td>
          <td class="cell-num" style="color:var(--text-dim);">0</td>
          <td class="cell-num" style="color:var(--text-dim);">0</td>
          <td class="cell-num" style="color:var(--text-dim);">0</td>
          <td class="cell-num" style="color:var(--text-dim);">0</td>
          <td class="cell-num" style="color:var(--text-dim);">0</td>
          <td><span class="status-pill pending">Pending</span></td>
          <td style="font-size:0.75rem; color:var(--text-dim);">—</td>
        `;
      }
      frag.appendChild(tr);
    });
    tbody.appendChild(frag);
    return;
  }

  // LEVEL 2: WARDS VIEW
  if (geo.scopedLgas.length === 1) {
    const canStepBackToLgas = geo.allowedLgas.length > 1;
    thead.innerHTML = `
      <tr>
        <th>Ward ${canStepBackToLgas ? `<button class="btn btn-secondary btn-sm" style="margin-left:0.5rem; padding:0.15rem 0.5rem; font-size:0.72rem;" onclick="stepUpToLgas()">← All ${geo.allowedLgas.length} LGAs</button>` : ""}</th>
        <th class="cell-num">PUs Reported</th>
        <th class="cell-num">ADC</th>
        <th class="cell-num">APC</th>
        <th class="cell-num">PDP</th>
        <th class="cell-num">NDC</th>
        <th class="cell-num">Valid Votes</th>
        <th>Leading</th>
        <th>Action</th>
      </tr>
    `;

    const scopedWardObjs = geo.scopedWards.map(id => WARD_BY_ID.get(id)).filter(Boolean);
    const frag = document.createDocumentFragment();
    scopedWardObjs.forEach(w => {
      const wSubs = submissions.filter(s => s.wardId === w.id);
      let adc = 0, apc = 0, pdp = 0, ndc = 0, valid = 0;
      wSubs.forEach(s => {
        adc += (s.votes.adc || 0);
        apc += (s.votes.apc || 0);
        pdp += (s.votes.pdp || 0);
        ndc += (s.votes.ndc || 0);
        valid += s.valid;
      });

      const scores = [{ party: "ADC", v: adc }, { party: "APC", v: apc }, { party: "PDP", v: pdp }, { party: "NDC", v: ndc }];
      scores.sort((a, b) => b.v - a.v);
      const topParty = valid > 0 ? scores[0].party : "Pending";
      const topLogoHtml = valid > 0 ? `<span class="table-party-logo">${getPartyLogoSvg(topParty.toLowerCase())}</span>` : "";

      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td><strong>${w.id}</strong> — ${w.name}</td>
        <td class="cell-num">${wSubs.length} / ${w.pusCount}</td>
        <td class="cell-num" style="color:var(--adc-accent-light); font-weight:700;">${adc.toLocaleString()}</td>
        <td class="cell-num">${apc.toLocaleString()}</td>
        <td class="cell-num">${pdp.toLocaleString()}</td>
        <td class="cell-num">${ndc.toLocaleString()}</td>
        <td class="cell-num"><strong>${valid.toLocaleString()}</strong></td>
        <td>${topLogoHtml}<span class="party-badge-pill ${topParty.toLowerCase()}">${topParty}</span></td>
        <td>
          <button class="btn btn-secondary btn-sm" onclick="drillDownWard('${w.id}')">
            View ${w.pusCount} PUs
          </button>
        </td>
      `;
      frag.appendChild(tr);
    });
    tbody.appendChild(frag);
    return;
  }

  // LEVEL 1: LGAS VIEW
  const secondColHeader = geo.contestId === 3 ? "Federal Constituency" : "Senatorial District";
  thead.innerHTML = `
    <tr>
      <th>Local Government Area (${geo.scopedLgas.length})</th>
      <th>${secondColHeader}</th>
      <th class="cell-num">PUs Reported</th>
      <th class="cell-num">ADC</th>
      <th class="cell-num">APC</th>
      <th class="cell-num">PDP</th>
      <th class="cell-num">NDC</th>
      <th class="cell-num">Valid Votes</th>
      <th>Leading</th>
      <th>Action</th>
    </tr>
  `;

  const scopedLgaObjs = geo.scopedLgas.map(id => LGA_BY_ID.get(id)).filter(Boolean);
  const frag = document.createDocumentFragment();
  scopedLgaObjs.forEach(lga => {
    const lgaSubs = submissions.filter(s => s.lgaId === lga.id);
    let adc = 0, apc = 0, pdp = 0, ndc = 0, valid = 0;
    lgaSubs.forEach(s => {
      adc += (s.votes.adc || 0);
      apc += (s.votes.apc || 0);
      pdp += (s.votes.pdp || 0);
      ndc += (s.votes.ndc || 0);
      valid += s.valid;
    });

    const dist = KEBBI_DATA.senatorialDistricts.find(d => d.id === lga.senatorialId);
    const fed = KEBBI_DATA.federalConstituencies.find(f => f.id === lga.federalId);
    const col2Text = geo.contestId === 3
      ? (fed ? fed.name.replace(" Federal Constituency", "") : "")
      : (dist ? dist.name.replace(" Senatorial District", "") : "");

    const scores = [{ party: "ADC", v: adc }, { party: "APC", v: apc }, { party: "PDP", v: pdp }, { party: "NDC", v: ndc }];
    scores.sort((a, b) => b.v - a.v);
    const topParty = valid > 0 ? scores[0].party : "Pending";
    const topLogoHtml = valid > 0 ? `<span class="table-party-logo">${getPartyLogoSvg(topParty.toLowerCase())}</span>` : "";

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${lga.id}</strong> — ${lga.name}</td>
      <td>${col2Text}</td>
      <td class="cell-num">${lgaSubs.length} / ${lga.pusCount}</td>
      <td class="cell-num" style="color:var(--adc-accent-light); font-weight:700;">${adc.toLocaleString()}</td>
      <td class="cell-num">${apc.toLocaleString()}</td>
      <td class="cell-num">${pdp.toLocaleString()}</td>
      <td class="cell-num">${ndc.toLocaleString()}</td>
      <td class="cell-num"><strong>${valid.toLocaleString()}</strong></td>
      <td>${topLogoHtml}<span class="party-badge-pill ${topParty.toLowerCase()}">${topParty}</span></td>
      <td>
        <button class="btn btn-secondary btn-sm" onclick="drillDownLGA('${lga.id}')">
          View ${lga.wardsCount} Wards
        </button>
      </td>
    `;
    frag.appendChild(tr);
  });
  tbody.appendChild(frag);
}

window.drillDownLGA = function(lgaId) {
  STATE.filters.lgaId = lgaId;
  STATE.filters.wardId = "all";
  const lgaSel = document.getElementById("filter-lga");
  if (lgaSel) lgaSel.value = lgaId;
  updateWardDropdown();
  renderCollationDashboard();
};

window.drillDownWard = function(wardId) {
  STATE.filters.wardId = wardId;
  const wardSel = document.getElementById("filter-ward");
  if (wardSel) wardSel.value = wardId;
  renderCollationDashboard();
};

window.stepUpToLgas = function() {
  if (STATE.currentUser?.role === USER_ROLES.LGA_COORD || STATE.currentUser?.role === USER_ROLES.WARD_COORD) return;
  STATE.filters.lgaId = "all";
  STATE.filters.wardId = "all";
  updateLgaDropdown();
  renderCollationDashboard();
};

window.stepUpToWards = function() {
  if (STATE.currentUser?.role === USER_ROLES.WARD_COORD) return;
  STATE.filters.wardId = "all";
  updateWardDropdown();
  renderCollationDashboard();
};

// ==========================================
// 10. ONLINE PU RESULT ENTRY
// ==========================================

function updateAgentPortalRoleAccess() {
  const noticeCard = document.getElementById("agent-role-notice");
  const formWrap = document.getElementById("agent-form-wrapper");
  if (!noticeCard || !formWrap) return;

  const u = STATE.currentUser;
  if (!u) return;

  if (u.role !== USER_ROLES.PU_AGENT) {
    noticeCard.style.display = "flex";
    noticeCard.style.backgroundColor = "rgba(239, 68, 68, 0.1)";
    noticeCard.style.borderColor = "rgba(239, 68, 68, 0.3)";
    noticeCard.style.color = "#fca5a5";
    noticeCard.innerHTML = `<div style="flex:1;">Only Polling Unit Agents can submit Polling Unit results.</div>`;
    formWrap.querySelectorAll("input, select, button[type='submit']").forEach(el => { el.disabled = true; });
  } else {
    noticeCard.style.display = "flex";
    noticeCard.style.backgroundColor = "rgba(16, 185, 129, 0.1)";
    noticeCard.style.borderColor = "rgba(16, 185, 129, 0.4)";
    noticeCard.style.color = "#34d399";
    noticeCard.innerHTML = `<div><strong>Assigned Polling Unit:</strong> ${u.scope}</div>`;
    formWrap.querySelectorAll("input, select, button").forEach(el => { el.disabled = false; });
  }
}

function renderAgentPortal() {
  updateAgentPortalRoleAccess();
  bindAgentFormCascadingSelectors();
  updateAgentCandidateCards();
  recalculateAgentRadar();
}

let agentSelectorsBound = false;

function bindAgentFormCascadingSelectors() {
  const contestSel = document.getElementById("agent-contest-select");
  const lgaSel = document.getElementById("agent-lga-select");
  const wardSel = document.getElementById("agent-ward-select");
  const puSel = document.getElementById("agent-pu-select");

  if (lgaSel && lgaSel.options.length <= 1) {
    lgaSel.innerHTML = "";
    KEBBI_INEC_LGAS.forEach(l => {
      lgaSel.innerHTML += `<option value="${l.id}">${l.id} — ${l.name}</option>`;
    });
  }

  const syncPUs = () => {
    if (!wardSel || !puSel) return;
    const pus = PUS_BY_WARD.get(wardSel.value) || [];
    puSel.innerHTML = "";
    pus.forEach(p => {
      puSel.innerHTML += `<option value="${p.code}">${p.code} — ${p.name}</option>`;
    });
  };

  const syncWards = () => {
    if (!lgaSel || !wardSel) return;
    const wards = WARDS_BY_LGA.get(lgaSel.value) || [];
    wardSel.innerHTML = "";
    wards.forEach(w => {
      wardSel.innerHTML += `<option value="${w.id}">${w.id} — ${w.name}</option>`;
    });
    syncPUs();
  };

  if (!agentSelectorsBound) {
    agentSelectorsBound = true;
    contestSel?.addEventListener("change", updateAgentCandidateCards);
    lgaSel?.addEventListener("change", () => {
      syncWards();
      updateAgentCandidateCards();
    });
    wardSel?.addEventListener("change", syncPUs);
  }

  const u = STATE.currentUser;
  if (u && u.role === USER_ROLES.PU_AGENT) {
    if (lgaSel && u.lgaId) { lgaSel.value = u.lgaId; lgaSel.disabled = true; }
    syncWards();
    if (wardSel && u.wardId) { wardSel.value = u.wardId; wardSel.disabled = true; }
    syncPUs();
    if (puSel && u.puCode) { puSel.value = u.puCode; puSel.disabled = true; }
  } else {
    syncWards();
  }
}

function updateAgentCandidateCards() {
  const contestId = parseInt(document.getElementById("agent-contest-select")?.value || "4", 10);
  const lgaId = STATE.currentUser?.lgaId || document.getElementById("agent-lga-select")?.value || "21/06";

  ["adc", "apc", "pdp", "ndc"].forEach(p => {
    const cand = getCandidateData(contestId, lgaId, p);
    const titleEl = document.getElementById(`agent-cand-name-${p}`);
    const subEl = document.getElementById(`agent-cand-sub-${p}`);
    const portraitEl = document.getElementById(`agent-cand-portrait-${p}`);
    const logoEl = document.getElementById(`agent-cand-logo-${p}`);

    if (titleEl) titleEl.textContent = cand.name;
    if (subEl) subEl.textContent = cand.runningMate;
    if (portraitEl) portraitEl.innerHTML = getCandidatePhotoHtml(cand.portrait, p, cand.name);
    if (logoEl) logoEl.innerHTML = getPartyLogoSvg(p);
  });
}

function bindAgentFormEvents() {
  const voteInputs = ["adc", "apc", "pdp", "ndc"].map(p => document.getElementById(`agent-vote-${p}`));
  const accInput = document.getElementById("agent-audit-acc");
  const rejInput = document.getElementById("agent-audit-rej");

  [...voteInputs, accInput, rejInput].forEach(inp => {
    inp?.addEventListener("input", recalculateAgentRadar);
  });

  // Carry values cleanly to Offline Submission tab if network drops
  document.getElementById("btn-switch-to-offline-tab")?.addEventListener("click", () => {
    const mapIds = [
      ["agent-contest-select", "offline-contest-select"],
      ["agent-vote-adc", "offline-vote-adc"],
      ["agent-vote-apc", "offline-vote-apc"],
      ["agent-vote-pdp", "offline-vote-pdp"],
      ["agent-vote-ndc", "offline-vote-ndc"],
      ["agent-audit-acc", "offline-audit-acc"],
      ["agent-audit-rej", "offline-audit-rej"]
    ];
    mapIds.forEach(([fromId, toId]) => {
      const f = document.getElementById(fromId);
      const t = document.getElementById(toId);
      if (f && t) t.value = f.value;
    });
    if (STATE.activeEvidenceImage) {
      STATE.activeOfflineEvidenceImage = STATE.activeEvidenceImage;
      displayOfflineEvidencePreview(STATE.activeOfflineEvidenceImage, "Form-EC8A-Offline.png");
    }
    switchTab("sms");
    showToast("Switched to Offline Submission with your entered figures.");
  });

  const fileInput = document.getElementById("evidence-file");
  const uploadDropzone = document.getElementById("ec8a-dropzone-label");
  const previewImg = document.getElementById("agent-preview-img");

  fileInput?.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (evt) => {
        STATE.activeEvidenceImage = evt.target.result;
        displayEvidencePreview(evt.target.result, file.name);
      };
      reader.readAsDataURL(file);
    }
  });

  uploadDropzone?.addEventListener("dragover", (e) => {
    e.preventDefault();
    uploadDropzone.style.borderColor = "var(--adc-accent-light)";
  });

  uploadDropzone?.addEventListener("dragleave", () => {
    uploadDropzone.style.borderColor = "";
  });

  uploadDropzone?.addEventListener("drop", (e) => {
    e.preventDefault();
    uploadDropzone.style.borderColor = "";
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      const reader = new FileReader();
      reader.onload = (evt) => {
        STATE.activeEvidenceImage = evt.target.result;
        displayEvidencePreview(evt.target.result, file.name);
      };
      reader.readAsDataURL(file);
    }
  });

  previewImg?.addEventListener("click", () => { fileInput?.click(); });

  document.getElementById("btn-generate-canvas-ec8a")?.addEventListener("click", () => {
    const contestId = parseInt(document.getElementById("agent-contest-select").value, 10);
    const contest = KEBBI_DATA.contests.find(c => c.id === contestId);
    const lgaId = STATE.currentUser?.lgaId || document.getElementById("agent-lga-select").value;
    const wardId = STATE.currentUser?.wardId || document.getElementById("agent-ward-select").value;
    const puCode = STATE.currentUser?.puCode || document.getElementById("agent-pu-select").value;
    const pu = PU_BY_CODE.get(puCode) || { code: puCode, name: puCode, lgaId, wardId };

    const votes = {
      adc: parseInt(document.getElementById("agent-vote-adc").value, 10) || 0,
      apc: parseInt(document.getElementById("agent-vote-apc").value, 10) || 0,
      pdp: parseInt(document.getElementById("agent-vote-pdp").value, 10) || 0,
      ndc: parseInt(document.getElementById("agent-vote-ndc").value, 10) || 0
    };

    const acc = parseInt(document.getElementById("agent-audit-acc").value, 10) || 0;
    const rej = parseInt(document.getElementById("agent-audit-rej").value, 10) || 0;
    const valid = votes.adc + votes.apc + votes.pdp + votes.ndc;
    const tot = valid + rej;

    const dataUrl = generateOfficialFormEC8AImage(pu, contest, votes, { acc, rej, valid, tot });
    STATE.activeEvidenceImage = dataUrl;
    displayEvidencePreview(dataUrl, `Form-EC8A-${pu.code.replace(/\//g, "-")}.png`);
    showToast(`Form EC8A generated for ${pu.code}`);
  });

  const form = document.getElementById("pu-agent-entry-form");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();

    const u = STATE.currentUser;
    if (u?.role !== USER_ROLES.PU_AGENT) {
      showToast("Only Polling Unit Agents can submit results.", "error");
      return;
    }

    if (!STATE.activeEvidenceImage) {
      showToast("Please upload or generate a Form EC8A photo before submitting.", "error");
      return;
    }

    const contestId = parseInt(document.getElementById("agent-contest-select").value, 10);
    const lgaId = u.lgaId;
    const wardId = u.wardId;
    const puCode = u.puCode;

    const votes = {
      adc: parseInt(document.getElementById("agent-vote-adc").value, 10) || 0,
      apc: parseInt(document.getElementById("agent-vote-apc").value, 10) || 0,
      pdp: parseInt(document.getElementById("agent-vote-pdp").value, 10) || 0,
      ndc: parseInt(document.getElementById("agent-vote-ndc").value, 10) || 0
    };

    const acc = parseInt(document.getElementById("agent-audit-acc").value, 10) || 0;
    const rej = parseInt(document.getElementById("agent-audit-rej").value, 10) || 0;
    const valid = votes.adc + votes.apc + votes.pdp + votes.ndc;
    const tot = valid + rej;

    if (valid === 0 && acc === 0) {
      showToast("Enter vote counts and accreditation figures before submitting.", "warning");
      return;
    }

    let status = "Submitted";
    let disputeReason = null;
    if (tot > acc && acc > 0) {
      status = "Disputed";
      disputeReason = "Total votes cast exceeds accredited voters.";
    }

    const newReturn = {
      ref: `ADC-${puCode.replace(/\//g, "-")}-C${contestId}-${Date.now().toString(36).toUpperCase()}`,
      puCode,
      lgaId,
      wardId,
      contestId,
      votes,
      acc,
      valid,
      rej,
      tot,
      status,
      disputeReason,
      evName: `Form-EC8A-${puCode.replace(/\//g, "-")}.png`,
      evImage: STATE.activeEvidenceImage,
      submittedAt: new Date().toLocaleTimeString(),
      submittedBy: u.username
    };

    const existingIdx = STATE.submissions.findIndex(s => s.puCode === puCode && s.contestId === contestId);
    if (existingIdx >= 0) STATE.submissions.splice(existingIdx, 1);

    STATE.submissions.unshift(newReturn);
    STATE.saveSubmissions();
    STATE.logAudit("SUBMIT_RESULT", `Submitted result for PU ${puCode} (Valid: ${valid})`, lgaId);

    const receipt = document.getElementById("agent-submit-receipt");
    if (receipt) {
      receipt.style.display = "block";
      receipt.innerHTML = `
        <strong>✅ Result Submitted:</strong> PU <strong>${puCode}</strong> (Ref: <code>${newReturn.ref}</code>) at ${newReturn.submittedAt}. 
        ADC: ${votes.adc} | APC: ${votes.apc} | PDP: ${votes.pdp} | NDC: ${votes.ndc}
      `;
    }

    showToast(`Result submitted for PU ${puCode}`);
  });
}

function displayEvidencePreview(dataUrl, fileName) {
  const previewWrap = document.getElementById("agent-preview-wrapper");
  const previewImg = document.getElementById("agent-preview-img");
  const fileNameEl = document.getElementById("agent-preview-filename");

  if (previewWrap && previewImg) {
    previewWrap.style.display = "flex";
    previewImg.src = dataUrl;
    if (fileNameEl) fileNameEl.textContent = fileName || "Form-EC8A.png";
  }
}

function recalculateAgentRadar() {
  const adc = parseInt(document.getElementById("agent-vote-adc")?.value, 10) || 0;
  const apc = parseInt(document.getElementById("agent-vote-apc")?.value, 10) || 0;
  const pdp = parseInt(document.getElementById("agent-vote-pdp")?.value, 10) || 0;
  const ndc = parseInt(document.getElementById("agent-vote-ndc")?.value, 10) || 0;
  const acc = parseInt(document.getElementById("agent-audit-acc")?.value, 10) || 0;
  const rej = parseInt(document.getElementById("agent-audit-rej")?.value, 10) || 0;

  const valid = adc + apc + pdp + ndc;
  const tot = valid + rej;

  const validEl = document.getElementById("agent-calc-valid");
  const totEl = document.getElementById("agent-calc-tot");
  if (validEl) validEl.textContent = valid.toLocaleString();
  if (totEl) totEl.textContent = tot.toLocaleString();

  renderRadarBox("discrepancy-radar-alert", valid, rej, tot, acc, "Ready for Entry");
}

function renderRadarBox(elId, valid, rej, tot, acc, emptyTitle) {
  const radar = document.getElementById(elId);
  if (!radar) return;

  if (valid === 0 && acc === 0 && rej === 0) {
    radar.className = "discrepancy-radar alert-clean";
    radar.innerHTML = `
      <span class="radar-icon">📝</span>
      <div class="radar-content">
        <h4>${emptyTitle}</h4>
        <p>Enter vote counts and accreditation figures from Form EC8A.</p>
      </div>
    `;
  } else if (tot > acc && acc > 0) {
    radar.className = "discrepancy-radar alert-danger";
    radar.innerHTML = `
      <span class="radar-icon">🚨</span>
      <div class="radar-content">
        <h4>Over-Voting Alert</h4>
        <p>Total votes cast (${tot}) exceeds Accredited Voters (${acc}).</p>
      </div>
    `;
  } else if (valid === 0 && acc > 0) {
    radar.className = "discrepancy-radar alert-danger";
    radar.innerHTML = `
      <span class="radar-icon">⚠️</span>
      <div class="radar-content">
        <h4>No Votes Entered</h4>
        <p>Accredited voters is ${acc}, but party votes total zero.</p>
      </div>
    `;
  } else {
    radar.className = "discrepancy-radar alert-clean";
    radar.innerHTML = `
      <span class="radar-icon">✅</span>
      <div class="radar-content">
        <h4>Balanced</h4>
        <p>Valid (${valid}) + Rejected (${rej}) = Total Cast (${tot}) • Accredited: ${acc}</p>
      </div>
    `;
  }
}

// ==========================================
// 11. STRUCTURED OFFLINE SUBMISSION PORTAL & 2G SMS
// ==========================================

function renderSmsGateway() {
  const u = STATE.currentUser;
  const puPortal = document.getElementById("offline-pu-portal");
  const coordPortal = document.getElementById("offline-coordinator-portal");

  updateNetworkIndicators();

  if (u && u.role === USER_ROLES.PU_AGENT) {
    if (puPortal) puPortal.style.display = "block";
    if (coordPortal) coordPortal.style.display = "none";
    syncOfflineLocationSelectors();
    updateOfflineCandidateCards();
    recalculateOfflineRadar();
    renderOfflineOutbox();
  } else {
    if (puPortal) puPortal.style.display = "none";
    if (coordPortal) coordPortal.style.display = "block";
    renderCoordinatorOfflineOutbox();
  }
}

function syncOfflineLocationSelectors() {
  const u = STATE.currentUser;
  if (!u || u.role !== USER_ROLES.PU_AGENT) return;

  const lgaSel = document.getElementById("offline-lga-select");
  const wardSel = document.getElementById("offline-ward-select");
  const puSel = document.getElementById("offline-pu-select");

  const lga = LGA_BY_ID.get(u.lgaId) || { id: u.lgaId, name: u.lgaId };
  const ward = WARD_BY_ID.get(u.wardId) || { id: u.wardId, name: u.wardId };
  const pu = PU_BY_CODE.get(u.puCode) || { code: u.puCode, name: u.puCode };

  if (lgaSel) {
    lgaSel.innerHTML = `<option value="${lga.id}">${lga.id} — ${lga.name}</option>`;
    lgaSel.value = lga.id;
    lgaSel.disabled = true;
  }
  if (wardSel) {
    wardSel.innerHTML = `<option value="${ward.id}">${ward.id} — ${ward.name}</option>`;
    wardSel.value = ward.id;
    wardSel.disabled = true;
  }
  if (puSel) {
    puSel.innerHTML = `<option value="${pu.code}">${pu.code} — ${pu.name}</option>`;
    puSel.value = pu.code;
    puSel.disabled = true;
  }
}

function updateOfflineCandidateCards() {
  const contestId = parseInt(document.getElementById("offline-contest-select")?.value || "4", 10);
  const lgaId = STATE.currentUser?.lgaId || "21/06";

  ["adc", "apc", "pdp", "ndc"].forEach(p => {
    const cand = getCandidateData(contestId, lgaId, p);
    const titleEl = document.getElementById(`offline-cand-name-${p}`);
    const subEl = document.getElementById(`offline-cand-sub-${p}`);
    const portraitEl = document.getElementById(`offline-cand-portrait-${p}`);
    const logoEl = document.getElementById(`offline-cand-logo-${p}`);

    if (titleEl) titleEl.textContent = cand.name;
    if (subEl) subEl.textContent = cand.runningMate;
    if (portraitEl) portraitEl.innerHTML = getCandidatePhotoHtml(cand.portrait, p, cand.name);
    if (logoEl) logoEl.innerHTML = getPartyLogoSvg(p);
  });
}

function recalculateOfflineRadar() {
  const adc = parseInt(document.getElementById("offline-vote-adc")?.value, 10) || 0;
  const apc = parseInt(document.getElementById("offline-vote-apc")?.value, 10) || 0;
  const pdp = parseInt(document.getElementById("offline-vote-pdp")?.value, 10) || 0;
  const ndc = parseInt(document.getElementById("offline-vote-ndc")?.value, 10) || 0;
  const acc = parseInt(document.getElementById("offline-audit-acc")?.value, 10) || 0;
  const rej = parseInt(document.getElementById("offline-audit-rej")?.value, 10) || 0;

  const valid = adc + apc + pdp + ndc;
  const tot = valid + rej;

  const validEl = document.getElementById("offline-calc-valid");
  const totEl = document.getElementById("offline-calc-tot");
  if (validEl) validEl.textContent = valid.toLocaleString();
  if (totEl) totEl.textContent = tot.toLocaleString();

  renderRadarBox("offline-discrepancy-radar", valid, rej, tot, acc, "Ready for Offline Entry");
}

function displayOfflineEvidencePreview(dataUrl, fileName) {
  const previewWrap = document.getElementById("offline-preview-wrapper");
  const previewImg = document.getElementById("offline-preview-img");
  const fileNameEl = document.getElementById("offline-preview-filename");

  if (previewWrap && previewImg) {
    previewWrap.style.display = "flex";
    previewImg.src = dataUrl;
    if (fileNameEl) fileNameEl.textContent = fileName || "Form-EC8A-Offline.png";
  }
}

function buildSmsPayloadFromValues(puCode, contestId, votes, acc, valid, rej, tot) {
  return `ADC*21*${puCode}*C:${contestId}*V:${votes.adc},${votes.apc},${votes.pdp},${votes.ndc}*A:${acc}*VAL:${valid}*REJ:${rej}*TOT:${tot}#`;
}

function bindOfflinePortalEvents() {
  const contestSel = document.getElementById("offline-contest-select");
  contestSel?.addEventListener("change", updateOfflineCandidateCards);

  const voteInputs = ["adc", "apc", "pdp", "ndc"].map(p => document.getElementById(`offline-vote-${p}`));
  const accInput = document.getElementById("offline-audit-acc");
  const rejInput = document.getElementById("offline-audit-rej");
  [...voteInputs, accInput, rejInput].forEach(inp => {
    inp?.addEventListener("input", recalculateOfflineRadar);
  });

  const fileInput = document.getElementById("offline-evidence-file");
  const dropzone = document.getElementById("offline-ec8a-dropzone");
  const previewImg = document.getElementById("offline-preview-img");

  fileInput?.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (evt) => {
        STATE.activeOfflineEvidenceImage = evt.target.result;
        displayOfflineEvidencePreview(evt.target.result, file.name);
      };
      reader.readAsDataURL(file);
    }
  });

  dropzone?.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropzone.style.borderColor = "var(--adc-accent-light)";
  });
  dropzone?.addEventListener("dragleave", () => { dropzone.style.borderColor = ""; });
  dropzone?.addEventListener("drop", (e) => {
    e.preventDefault();
    dropzone.style.borderColor = "";
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      const reader = new FileReader();
      reader.onload = (evt) => {
        STATE.activeOfflineEvidenceImage = evt.target.result;
        displayOfflineEvidencePreview(evt.target.result, file.name);
      };
      reader.readAsDataURL(file);
    }
  });

  previewImg?.addEventListener("click", () => { fileInput?.click(); });

  document.getElementById("btn-offline-generate-ec8a")?.addEventListener("click", () => {
    const u = STATE.currentUser;
    const contestId = parseInt(document.getElementById("offline-contest-select")?.value || "4", 10);
    const contest = KEBBI_DATA.contests.find(c => c.id === contestId);
    const puCode = u?.puCode || "21/06/01/001";
    const pu = PU_BY_CODE.get(puCode) || { code: puCode, name: puCode, lgaId: u?.lgaId || "21/06", wardId: u?.wardId || "21/06/01" };

    const votes = {
      adc: parseInt(document.getElementById("offline-vote-adc")?.value, 10) || 0,
      apc: parseInt(document.getElementById("offline-vote-apc")?.value, 10) || 0,
      pdp: parseInt(document.getElementById("offline-vote-pdp")?.value, 10) || 0,
      ndc: parseInt(document.getElementById("offline-vote-ndc")?.value, 10) || 0
    };
    const acc = parseInt(document.getElementById("offline-audit-acc")?.value, 10) || 0;
    const rej = parseInt(document.getElementById("offline-audit-rej")?.value, 10) || 0;
    const valid = votes.adc + votes.apc + votes.pdp + votes.ndc;
    const tot = valid + rej;

    const dataUrl = generateOfficialFormEC8AImage(pu, contest, votes, { acc, rej, valid, tot });
    STATE.activeOfflineEvidenceImage = dataUrl;
    displayOfflineEvidencePreview(dataUrl, `Form-EC8A-${pu.code.replace(/\//g, "-")}.png`);
    showToast(`Form EC8A generated for ${pu.code}`);
  });

  // Save to Device Offline Outbox
  const offlineForm = document.getElementById("pu-offline-entry-form");
  offlineForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const u = STATE.currentUser;
    if (u?.role !== USER_ROLES.PU_AGENT) {
      showToast("Only Polling Unit Agents can save Polling Unit returns.", "error");
      return;
    }

    const contestId = parseInt(document.getElementById("offline-contest-select")?.value || "4", 10);
    const votes = {
      adc: parseInt(document.getElementById("offline-vote-adc")?.value, 10) || 0,
      apc: parseInt(document.getElementById("offline-vote-apc")?.value, 10) || 0,
      pdp: parseInt(document.getElementById("offline-vote-pdp")?.value, 10) || 0,
      ndc: parseInt(document.getElementById("offline-vote-ndc")?.value, 10) || 0
    };
    const acc = parseInt(document.getElementById("offline-audit-acc")?.value, 10) || 0;
    const rej = parseInt(document.getElementById("offline-audit-rej")?.value, 10) || 0;
    const valid = votes.adc + votes.apc + votes.pdp + votes.ndc;
    const tot = valid + rej;

    if (valid === 0 && acc === 0) {
      showToast("Enter vote counts and accreditation figures first.", "warning");
      return;
    }

    const smsPayload = buildSmsPayloadFromValues(u.puCode, contestId, votes, acc, valid, rej, tot);
    const offlineRecord = {
      id: `OFF-${u.puCode.replace(/\//g, "-")}-C${contestId}-${Date.now().toString(36).toUpperCase()}`,
      puCode: u.puCode,
      lgaId: u.lgaId,
      wardId: u.wardId,
      contestId,
      votes,
      acc,
      valid,
      rej,
      tot,
      evImage: STATE.activeOfflineEvidenceImage || null,
      smsPayload,
      savedAt: new Date().toLocaleTimeString(),
      savedBy: u.username,
      synced: false
    };

    const existingIdx = STATE.offlineQueue.findIndex(item => item.puCode === u.puCode && item.contestId === contestId && !item.synced);
    if (existingIdx >= 0) STATE.offlineQueue.splice(existingIdx, 1);

    STATE.offlineQueue.unshift(offlineRecord);
    STATE.saveOfflineQueue();
    STATE.logAudit("OFFLINE_SAVE", `Saved offline return for PU ${u.puCode} (Valid: ${valid})`, u.lgaId);

    const receipt = document.getElementById("offline-submit-receipt");
    if (receipt) {
      receipt.style.display = "block";
      receipt.innerHTML = `
        <strong>💾 Saved Offline:</strong> PU <strong>${u.puCode}</strong> saved safely on this device at ${offlineRecord.savedAt}. 
        Sync from the Offline Outbox below once internet returns, or send via 2G SMS immediately.
      `;
    }

    renderOfflineOutbox();
    showToast(`Saved offline for PU ${u.puCode}`);
  });

  document.getElementById("btn-copy-offline-sms")?.addEventListener("click", () => {
    const code = document.getElementById("agent-sms-code-output")?.textContent?.trim();
    if (!code) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).then(() => showToast("SMS code copied.")).catch(() => showToast("Select and copy the SMS code above.", "warning"));
    } else {
      showToast("Select and copy the SMS code above.", "warning");
    }
  });

  document.getElementById("btn-sync-all-offline-pu")?.addEventListener("click", syncAllOfflineReturns);
  document.getElementById("btn-sync-all-offline-coord")?.addEventListener("click", syncAllOfflineReturns);
}

function renderOfflineOutbox() {
  const listEl = document.getElementById("offline-outbox-list");
  const badgeEl = document.getElementById("offline-outbox-count-badge");
  const summaryEl = document.getElementById("offline-pending-summary");
  const syncAllBtn = document.getElementById("btn-sync-all-offline-pu");
  if (!listEl) return;

  const u = STATE.currentUser;
  const items = u?.role === USER_ROLES.PU_AGENT
    ? STATE.offlineQueue.filter(i => i.puCode === u.puCode)
    : STATE.offlineQueue;
  const pendingCount = items.filter(i => !i.synced).length;

  if (badgeEl) {
    badgeEl.textContent = `${pendingCount} Pending`;
    badgeEl.className = `status-pill ${pendingCount > 0 ? "disputed" : "verified"}`;
  }
  if (summaryEl) {
    summaryEl.textContent = pendingCount > 0
      ? `${pendingCount} saved return(s) waiting to sync to the Collation Center.`
      : "Save results safely without internet or send instantly via 2G SMS.";
  }
  if (syncAllBtn) {
    syncAllBtn.style.display = pendingCount > 0 ? "inline-flex" : "none";
  }

  if (items.length === 0) {
    listEl.innerHTML = `<div style="padding:1rem; text-align:center; color:var(--text-muted); font-size:0.86rem;">No offline returns saved on this device yet.</div>`;
    return;
  }

  listEl.innerHTML = "";
  items.forEach(item => {
    const contest = KEBBI_DATA.contests.find(c => c.id === item.contestId) || { title: "Election" };
    const card = document.createElement("div");
    card.className = `offline-outbox-item ${item.synced ? "synced" : ""}`;
    card.innerHTML = `
      <div class="offline-outbox-top">
        <div>
          <strong>${item.puCode}</strong> — ${contest.title}
          <div style="font-size:0.75rem; color:var(--text-dim);">Saved at ${item.savedAt}${item.evImage ? " • Form EC8A attached" : ""}</div>
        </div>
        <span class="status-pill ${item.synced ? "verified" : "pending"}">${item.synced ? "Synced" : "Pending Sync"}</span>
      </div>
      <div class="offline-outbox-scores">
        <span>ADC: <strong style="color:var(--adc-accent-light);">${item.votes.adc}</strong></span>
        <span>APC: <strong>${item.votes.apc}</strong></span>
        <span>PDP: <strong>${item.votes.pdp}</strong></span>
        <span>NDC: <strong>${item.votes.ndc}</strong></span>
        <span>Accredited: <strong>${item.acc}</strong></span>
        <span>Valid: <strong>${item.valid}</strong></span>
      </div>
      <div class="offline-outbox-actions">
        ${!item.synced ? `<button type="button" class="btn btn-primary btn-sm" onclick="syncOfflineReturn('${item.id}')">🔄 Sync Now</button>` : ""}
        <a class="btn btn-warning btn-sm" href="sms:+234800ADCSMS?body=${encodeURIComponent(item.smsPayload)}" target="_blank">📲 Send 2G SMS</a>
        <button type="button" class="btn btn-secondary btn-sm" onclick="deleteOfflineReturn('${item.id}')">🗑️ Remove</button>
      </div>
    `;
    listEl.appendChild(card);
  });
}

function renderCoordinatorOfflineOutbox() {
  const card = document.getElementById("coord-offline-outbox-card");
  const listEl = document.getElementById("coord-offline-outbox-list");
  if (!card || !listEl) return;

  const pending = STATE.offlineQueue.filter(i => !i.synced);
  if (pending.length === 0) {
    card.style.display = "none";
    return;
  }

  card.style.display = "block";
  listEl.innerHTML = "";
  pending.forEach(item => {
    const contest = KEBBI_DATA.contests.find(c => c.id === item.contestId) || { title: "Election" };
    const row = document.createElement("div");
    row.className = "offline-outbox-item";
    row.innerHTML = `
      <div class="offline-outbox-top">
        <div><strong>${item.puCode}</strong> — ${contest.title} <small style="color:var(--text-dim);">(Saved ${item.savedAt})</small></div>
        <button type="button" class="btn btn-primary btn-sm" onclick="syncOfflineReturn('${item.id}')">🔄 Sync Now</button>
      </div>
      <div class="offline-outbox-scores">
        <span>ADC: <strong style="color:var(--adc-accent-light);">${item.votes.adc}</strong></span>
        <span>APC: <strong>${item.votes.apc}</strong></span>
        <span>PDP: <strong>${item.votes.pdp}</strong></span>
        <span>NDC: <strong>${item.votes.ndc}</strong></span>
        <span>Valid: <strong>${item.valid}</strong></span>
      </div>
    `;
    listEl.appendChild(row);
  });
}

window.syncOfflineReturn = function(offlineId) {
  const item = STATE.offlineQueue.find(i => i.id === offlineId);
  if (!item || item.synced) return;

  const contest = KEBBI_DATA.contests.find(c => c.id === item.contestId) || KEBBI_DATA.contests[0];
  const pu = PU_BY_CODE.get(item.puCode) || { code: item.puCode, name: item.puCode, lgaId: item.lgaId, wardId: item.wardId };
  const evImage = item.evImage || generateOfficialFormEC8AImage(pu, contest, item.votes, { acc: item.acc, rej: item.rej, valid: item.valid, tot: item.tot });

  let status = "Submitted";
  let disputeReason = null;
  if (item.tot > item.acc && item.acc > 0) {
    status = "Disputed";
    disputeReason = "Total votes cast exceeds accredited voters.";
  }

  const syncedReturn = {
    ref: `ADC-${item.puCode.replace(/\//g, "-")}-C${item.contestId}-OFF-${Date.now().toString(36).toUpperCase()}`,
    puCode: item.puCode,
    lgaId: item.lgaId,
    wardId: item.wardId,
    contestId: item.contestId,
    votes: { ...item.votes },
    acc: item.acc,
    valid: item.valid,
    rej: item.rej,
    tot: item.tot,
    status,
    disputeReason,
    evName: `Form-EC8A-${item.puCode.replace(/\//g, "-")}.png`,
    evImage,
    submittedAt: new Date().toLocaleTimeString() + " (Offline Sync)",
    submittedBy: item.savedBy
  };

  const existingIdx = STATE.submissions.findIndex(s => s.puCode === item.puCode && s.contestId === item.contestId);
  if (existingIdx >= 0) STATE.submissions.splice(existingIdx, 1);

  STATE.submissions.unshift(syncedReturn);
  STATE.saveSubmissions();

  item.synced = true;
  STATE.saveOfflineQueue();
  STATE.logAudit("OFFLINE_SYNC", `Synced offline return for PU ${item.puCode} (Valid: ${item.valid})`, item.lgaId);

  renderSmsGateway();
  if (STATE.currentUser?.role !== USER_ROLES.PU_AGENT) {
    renderCollationDashboard();
  }
  showToast(`Synced PU ${item.puCode} to Collation Center`);
};

function syncAllOfflineReturns() {
  const u = STATE.currentUser;
  const targets = STATE.offlineQueue.filter(i => !i.synced && (u?.role !== USER_ROLES.PU_AGENT || i.puCode === u.puCode));
  if (targets.length === 0) return;
  targets.forEach(t => window.syncOfflineReturn(t.id));
}

window.deleteOfflineReturn = function(offlineId) {
  const idx = STATE.offlineQueue.findIndex(i => i.id === offlineId);
  if (idx >= 0) {
    STATE.offlineQueue.splice(idx, 1);
    STATE.saveOfflineQueue();
    renderOfflineOutbox();
    renderCoordinatorOfflineOutbox();
    showToast("Removed from Offline Outbox.");
  }
};

function bindSmsGatewayEvents() {
  document.getElementById("btn-generate-offline-sms")?.addEventListener("click", () => {
    const contestId = document.getElementById("offline-contest-select")?.value || "4";
    const puCode = STATE.currentUser?.puCode || "21/06/01/001";
    const votes = {
      adc: parseInt(document.getElementById("offline-vote-adc")?.value, 10) || 0,
      apc: parseInt(document.getElementById("offline-vote-apc")?.value, 10) || 0,
      pdp: parseInt(document.getElementById("offline-vote-pdp")?.value, 10) || 0,
      ndc: parseInt(document.getElementById("offline-vote-ndc")?.value, 10) || 0
    };
    const acc = parseInt(document.getElementById("offline-audit-acc")?.value, 10) || 0;
    const rej = parseInt(document.getElementById("offline-audit-rej")?.value, 10) || 0;
    const valid = votes.adc + votes.apc + votes.pdp + votes.ndc;
    const tot = valid + rej;

    const smsPayload = buildSmsPayloadFromValues(puCode, contestId, votes, acc, valid, rej, tot);

    const panel = document.getElementById("offline-sms-panel");
    const box = document.getElementById("agent-sms-code-output");
    const openSmsBtn = document.getElementById("btn-open-sms-app");
    if (panel) panel.style.display = "block";
    if (box) box.textContent = smsPayload;
    if (openSmsBtn) openSmsBtn.href = `sms:+234800ADCSMS?body=${encodeURIComponent(smsPayload)}`;

    showToast("2G SMS code ready to send.");
  });

  document.getElementById("btn-load-sample-sms")?.addEventListener("click", () => {
    const input = document.getElementById("sms-ingest-input");
    const targetPu = STATE.currentUser?.puCode || "21/06/01/001";
    if (input) {
      input.value = `ADC*21*${targetPu}*C:4*V:0,0,0,0*A:0*VAL:0*REJ:0*TOT:0#`;
    }
  });

  document.getElementById("btn-ingest-sms-payload")?.addEventListener("click", () => {
    const input = document.getElementById("sms-ingest-input")?.value?.trim();
    if (!input) {
      showToast("Paste an SMS result code first.", "warning");
      return;
    }

    try {
      const regex = /^ADC\*21\*(\d{2}[\/-]\d{2}[\/-]\d{2}[\/-]\d{3})\*C:(\d+)\*V:(\d+),(\d+),(\d+),(\d+)\*A:(\d+)\*VAL:(\d+)\*REJ:(\d+)\*TOT:(\d+)#$/;
      const match = input.match(regex);
      if (!match) {
        showToast("Invalid SMS format. Check the format guide below.", "error");
        return;
      }

      const [_, rawPuCode, contestId, adc, apc, pdp, ndc, acc, valid, rej, tot] = match;
      const puCode = rawPuCode.replace(/-/g, "/");
      const pu = PU_BY_CODE.get(puCode);
      if (!pu) {
        showToast(`Polling Unit "${puCode}" not found in Kebbi State (21).`, "error");
        return;
      }

      const newReturn = {
        ref: `ADC-${puCode.replace(/\//g, "-")}-C${contestId}-SMS-${Date.now().toString(36).toUpperCase()}`,
        puCode: pu.code,
        lgaId: pu.lgaId,
        wardId: pu.wardId,
        contestId: parseInt(contestId, 10),
        votes: {
          adc: parseInt(adc, 10),
          apc: parseInt(apc, 10),
          pdp: parseInt(pdp, 10),
          ndc: parseInt(ndc, 10)
        },
        acc: parseInt(acc, 10),
        valid: parseInt(valid, 10),
        rej: parseInt(rej, 10),
        tot: parseInt(tot, 10),
        status: "Submitted",
        evName: `SMS-${pu.code.replace(/\//g, "-")}.txt`,
        evImage: null,
        submittedAt: new Date().toLocaleTimeString() + " (2G SMS)",
        submittedBy: `SMS (${pu.code})`
      };

      const existingIdx = STATE.submissions.findIndex(s => s.puCode === pu.code && s.contestId === newReturn.contestId);
      if (existingIdx >= 0) STATE.submissions.splice(existingIdx, 1);

      STATE.submissions.unshift(newReturn);
      STATE.saveSubmissions();
      STATE.logAudit("SMS_COLLATE", `Collated 2G SMS return for PU ${pu.code}`, pu.lgaId);

      showToast(`SMS result collated for PU ${pu.code}`);
      if (STATE.currentUser?.role !== USER_ROLES.PU_AGENT) {
        renderCollationDashboard();
        switchTab("collation");
      }
    } catch (err) {
      showToast("Unable to decode SMS: " + err.message, "error");
    }
  });
}

// ==========================================
// 12. LIGHTBOX INSPECTION & VERIFICATION
// ==========================================

function bindLightboxEvents() {
  const closeBtn = document.getElementById("lightbox-close-btn");
  const overlay = document.getElementById("lightbox-modal-overlay");

  closeBtn?.addEventListener("click", closeLightbox);
  overlay?.addEventListener("click", (e) => {
    if (e.target === overlay) closeLightbox();
  });

  document.getElementById("btn-zoom-in")?.addEventListener("click", () => {
    STATE.zoomLevel = Math.min(STATE.zoomLevel + 0.25, 3.0);
    applyViewerTransform();
  });
  document.getElementById("btn-zoom-out")?.addEventListener("click", () => {
    STATE.zoomLevel = Math.max(STATE.zoomLevel - 0.25, 0.5);
    applyViewerTransform();
  });
  document.getElementById("btn-rotate")?.addEventListener("click", () => {
    STATE.rotationDegree = (STATE.rotationDegree + 90) % 360;
    applyViewerTransform();
  });
  document.getElementById("btn-reset-zoom")?.addEventListener("click", () => {
    STATE.zoomLevel = 1.0;
    STATE.rotationDegree = 0;
    applyViewerTransform();
  });

  document.getElementById("btn-verify-return")?.addEventListener("click", () => {
    if (!currentInspectingRef) return;
    const sub = STATE.submissions.find(s => s.ref === currentInspectingRef);
    if (sub) {
      sub.status = "Verified";
      sub.disputeReason = null;
      STATE.saveSubmissions();
      STATE.logAudit("VERIFY", `Verified return for PU ${sub.puCode} (${sub.ref})`, sub.lgaId);
      showToast(`PU ${sub.puCode} marked Verified`);
      closeLightbox();
      renderCollationDashboard();
      renderVerificationQueue();
    }
  });

  document.getElementById("btn-dispute-return")?.addEventListener("click", () => {
    if (!currentInspectingRef) return;
    const reason = prompt("Enter reason for flagging this return:", "Mismatch with Form EC8A");
    if (reason) {
      const sub = STATE.submissions.find(s => s.ref === currentInspectingRef);
      if (sub) {
        sub.status = "Disputed";
        sub.disputeReason = reason;
        STATE.saveSubmissions();
        STATE.logAudit("FLAG", `Flagged PU ${sub.puCode}: ${reason}`, sub.lgaId);
        showToast(`PU ${sub.puCode} flagged`, "warning");
        closeLightbox();
        renderCollationDashboard();
        renderVerificationQueue();
      }
    }
  });
}

let currentInspectingRef = null;

window.openLightboxForSubmission = function(ref) {
  const sub = STATE.submissions.find(s => s.ref === ref);
  if (!sub) return;

  currentInspectingRef = ref;
  STATE.zoomLevel = 1.0;
  STATE.rotationDegree = 0;

  const overlay = document.getElementById("lightbox-modal-overlay");
  const imgEl = document.getElementById("lightbox-image");
  const titleEl = document.getElementById("lightbox-title");

  if (titleEl) titleEl.textContent = `Form EC8A — ${sub.puCode}`;

  let imgSrc = sub.evImage;
  if (!imgSrc) {
    const contest = KEBBI_DATA.contests.find(c => c.id === sub.contestId) || KEBBI_DATA.contests[0];
    const pu = PU_BY_CODE.get(sub.puCode) || { code: sub.puCode, name: sub.puCode, lgaId: sub.lgaId, wardId: sub.wardId };
    imgSrc = generateOfficialFormEC8AImage(pu, contest, sub.votes, { acc: sub.acc, rej: sub.rej, valid: sub.valid, tot: sub.tot });
    sub.evImage = imgSrc;
    STATE.saveSubmissions();
  }

  if (imgEl) {
    imgEl.src = imgSrc;
    applyViewerTransform();
  }

  document.getElementById("lb-meta-ref").textContent = sub.ref;
  document.getElementById("lb-meta-pu").textContent = sub.puCode;
  document.getElementById("lb-meta-status").textContent = sub.status;
  document.getElementById("lb-meta-adc").textContent = sub.votes.adc;
  document.getElementById("lb-meta-apc").textContent = sub.votes.apc;
  document.getElementById("lb-meta-pdp").textContent = sub.votes.pdp;
  document.getElementById("lb-meta-ndc").textContent = sub.votes.ndc;
  document.getElementById("lb-meta-acc").textContent = sub.acc;
  document.getElementById("lb-meta-valid").textContent = sub.valid;

  if (overlay) overlay.classList.add("active");
};

function closeLightbox() {
  const overlay = document.getElementById("lightbox-modal-overlay");
  if (overlay) overlay.classList.remove("active");
  currentInspectingRef = null;
}

function applyViewerTransform() {
  const imgEl = document.getElementById("lightbox-image");
  if (imgEl) {
    imgEl.style.transform = `scale(${STATE.zoomLevel}) rotate(${STATE.rotationDegree}deg)`;
  }
}

function renderVerificationQueue() {
  const container = document.getElementById("verification-queue-cards");
  if (!container) return;

  container.innerHTML = "";
  let subs = STATE.submissions;

  const u = STATE.currentUser;
  if (u && u.role === USER_ROLES.SENATORIAL_COORD && u.senatorialId) {
    const dist = KEBBI_DATA.senatorialDistricts.find(d => d.id === u.senatorialId);
    if (dist) subs = subs.filter(s => dist.lgas.includes(s.lgaId));
  } else if (u && u.role === USER_ROLES.LGA_COORD && u.lgaId) {
    subs = subs.filter(s => s.lgaId === u.lgaId);
  } else if (u && u.role === USER_ROLES.WARD_COORD && u.wardId) {
    subs = subs.filter(s => s.wardId === u.wardId);
  }

  if (subs.length === 0) {
    container.innerHTML = `<div style="padding:2rem; text-align:center; color:var(--text-muted); grid-column:1/-1;">No Form EC8A returns submitted yet.</div>`;
    return;
  }

  subs.forEach(s => {
    const pu = PU_BY_CODE.get(s.puCode);
    const card = document.createElement("div");
    card.className = "rank-card";
    card.innerHTML = `
      <div class="rank-card-header">
        <div>
          <strong>${s.puCode}</strong>
          <div style="font-size:0.75rem; color:var(--text-muted);">${pu ? pu.name : s.ref}</div>
        </div>
        <span class="status-pill ${s.status.toLowerCase()}">${s.status}</span>
      </div>
      <div style="margin: 0.5rem 0; font-size:0.85rem;">
        ADC: <strong style="color:var(--adc-accent-light);">${s.votes.adc}</strong> | APC: <strong>${s.votes.apc}</strong> | PDP: <strong>${s.votes.pdp}</strong> | NDC: <strong>${s.votes.ndc}</strong>
      </div>
      <div style="font-size:0.75rem; color:var(--text-dim); margin-bottom: 0.75rem;">
        Accredited: ${s.acc} • Valid: ${s.valid} • ${s.submittedAt}
      </div>
      ${s.disputeReason ? `<div style="background:rgba(220,38,38,0.15); border-left:3px solid #dc2626; padding:0.4rem; font-size:0.75rem; color:#fca5a5; margin-bottom:0.75rem;">${s.disputeReason}</div>` : ""}
      <button class="btn btn-secondary btn-sm btn-block" onclick="openLightboxForSubmission('${s.ref}')">
        🔍 Inspect Form EC8A
      </button>
    `;
    container.appendChild(card);
  });
}

// ==========================================
// 13. INCIDENT REPORTING
// ==========================================

function bindIncidentEvents() {
  const form = document.getElementById("incident-submission-form");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const category = document.getElementById("incident-category")?.value;
    const severity = document.getElementById("incident-severity")?.value;
    const lgaId = document.getElementById("incident-lga")?.value;
    const puCode = document.getElementById("incident-pu")?.value || "General";
    const desc = document.getElementById("incident-desc")?.value;

    const newInc = {
      id: "INC-21-" + Date.now().toString(36).toUpperCase(),
      category,
      severity,
      lgaId,
      puCode,
      description: desc,
      status: "Open",
      timestamp: new Date().toLocaleTimeString(),
      reportedBy: STATE.currentUser ? STATE.currentUser.username : "Agent"
    };

    STATE.incidents.unshift(newInc);
    STATE.saveIncidents();
    STATE.logAudit("INCIDENT", `${category} (${severity}) at ${puCode}`, lgaId);

    showToast(`Incident submitted: ${category}`);
    form.reset();
    renderIncidentsFeed();
  });
}

function renderIncidentsFeed() {
  const feed = document.getElementById("incidents-feed-list");
  if (!feed) return;

  feed.innerHTML = "";
  if (STATE.incidents.length === 0) {
    feed.innerHTML = `<div style="padding:1.5rem; text-align:center; color:var(--text-muted);">No incidents reported.</div>`;
    return;
  }

  STATE.incidents.forEach(inc => {
    const lga = LGA_BY_ID.get(inc.lgaId) || { id: inc.lgaId, name: inc.lgaId };
    const item = document.createElement("div");
    item.className = `incident-item ${inc.severity.toLowerCase()}`;
    item.innerHTML = `
      <div class="incident-header">
        <div>
          <span class="incident-badge ${inc.severity.toLowerCase()}">${inc.severity}</span>
          <strong style="margin-left:0.5rem;">${inc.category}</strong>
        </div>
        <small style="color:var(--text-dim);">${inc.timestamp}</small>
      </div>
      <p style="font-size:0.85rem; color:var(--text-main);">${inc.description}</p>
      <div style="font-size:0.75rem; color:var(--text-muted); display:flex; justify-content:space-between; align-items:center;">
        <span>📍 ${lga.id} ${lga.name} • ${inc.puCode}</span>
        <span>By: <strong>${inc.reportedBy}</strong></span>
      </div>
    `;
    feed.appendChild(item);
  });
}

// ==========================================
// 14. REPORTS, LOGS & CSV EXPORTS
// ==========================================

let auditButtonsBound = false;

function renderAuditLedger() {
  const container = document.getElementById("audit-ledger-list");
  if (!container) return;

  container.innerHTML = "";
  STATE.auditLogs.forEach(a => {
    const item = document.createElement("div");
    item.className = "audit-item";
    item.innerHTML = `
      <div>
        <span class="audit-item-actor">${a.actor}</span>
        <span style="margin: 0 0.5rem; color:var(--text-dim);">•</span>
        <strong style="color:var(--text-main);">${a.action}</strong>
        <p style="margin-top:0.2rem; color:var(--text-muted); font-size:0.8rem;">${a.details}</p>
      </div>
      <div class="audit-item-time">${new Date(a.timestamp).toLocaleTimeString()}</div>
    `;
    container.appendChild(item);
  });

  if (!auditButtonsBound) {
    auditButtonsBound = true;
    document.getElementById("btn-export-collation-csv")?.addEventListener("click", exportCollationCSV);
    document.getElementById("btn-export-audit-csv")?.addEventListener("click", exportAuditCSV);
    document.getElementById("btn-print-summary")?.addEventListener("click", () => window.print());
    document.getElementById("btn-reset-factory-data")?.addEventListener("click", resetFactoryData);
  }
}

function exportCollationCSV() {
  const headers = ["INEC_PU_Code", "PU_Name", "INEC_Ward_Code", "Ward_Name", "INEC_LGA_Code", "LGA_Name", "Contest_ID", "ADC_Votes", "APC_Votes", "PDP_Votes", "NDC_Votes", "Total_Valid", "Accredited", "Rejected", "Total_Cast", "Status", "Timestamp"];
  const rows = STATE.submissions.map(s => {
    const lga = LGA_BY_ID.get(s.lgaId) || { id: s.lgaId, name: s.lgaId };
    const ward = WARD_BY_ID.get(s.wardId) || { id: s.wardId, name: s.wardId };
    const pu = PU_BY_CODE.get(s.puCode) || { name: s.puCode };
    return [
      s.puCode,
      `"${(pu.name || "").replace(/"/g, '""')}"`,
      ward.id,
      `"${(ward.name || "").replace(/"/g, '""')}"`,
      lga.id,
      `"${(lga.name || "").replace(/"/g, '""')}"`,
      s.contestId,
      s.votes.adc,
      s.votes.apc,
      s.votes.pdp,
      s.votes.ndc,
      s.valid,
      s.acc,
      s.rej,
      s.tot,
      s.status,
      `"${s.submittedAt}"`
    ].join(",");
  });

  const csv = [headers.join(","), ...rows].join("\n");
  downloadCSV(csv, `ADC-Kebbi-2027-Results-${Date.now()}.csv`);
}

function exportAuditCSV() {
  const headers = ["Timestamp", "Actor", "Action", "Scope", "Details"];
  const rows = STATE.auditLogs.map(a => [
    `"${a.timestamp}"`,
    `"${a.actor}"`,
    `"${a.action}"`,
    `"${a.scope}"`,
    `"${a.details.replace(/"/g, '""')}"`
  ].join(","));

  const csv = [headers.join(","), ...rows].join("\n");
  downloadCSV(csv, `ADC-Kebbi-2027-Activity-Log-${Date.now()}.csv`);
}

function downloadCSV(content, filename) {
  const blob = new Blob([content], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  showToast(`Downloaded ${filename}`);
}

function resetFactoryData() {
  if (confirm("Clear all submitted results, offline queue items, incidents, and logs?")) {
    localStorage.removeItem(STORAGE_KEYS.SUBMISSIONS);
    localStorage.removeItem(STORAGE_KEYS.OFFLINE_QUEUE);
    localStorage.removeItem(STORAGE_KEYS.INCIDENTS);
    localStorage.removeItem(STORAGE_KEYS.AUDIT);
    location.reload();
  }
}

function showToast(msg, type = "success") {
  const container = document.getElementById("toast-container");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = `toast ${type === "error" ? "toast-error" : type === "warning" ? "toast-warning" : ""}`;
  toast.innerHTML = `
    <span>${type === "error" ? "❌" : type === "warning" ? "⚠️" : "✅"}</span>
    <span>${msg}</span>
  `;

  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transition = "opacity 0.3s ease";
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

document.addEventListener("DOMContentLoaded", initApp);