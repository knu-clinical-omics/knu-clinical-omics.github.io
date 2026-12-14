// 한국어, 영어 순으로 입력합니다. 이 파일에는 공개할 정보만 남겨 두세요.
const center = {
  email: 'medcluster@knu.ac.kr',
  knu: 'https://www.knu.ac.kr/',
  medicine: 'https://med.knu.ac.kr/',
  hospital: 'https://knuh.kr/content/02doctor/detail_area01.asp?m_num=229250&ct_idx=1042'
};

// 이름은 화면에서 가나다순으로 정렬됩니다. profile은 경북의대 공개 교수소개 링크입니다.
const faculty = [
  {"name":"강경훈","en":"Kyunghun Kang","dept":["신경과학","Neurology"],"profile":"https://med.knu.ac.kr/pages/sub.htm?nav_code=knu1670413496&mode=view&mv_data=aWR4PTMyJm1vZGU9JnN0YXJ0UGFnZT0wJmxpc3RObz0zNDMmdGFibGU9Y3NfYmJzX2RhdGEmc2VhcmNoX2l0ZW09JnNlYXJjaF9vcmRlcj0mb3JkZXJfbGlzdD0mdmlld19sZXZlbD1wMSZsaXN0X3NjYWxlPSZ2aWV3X2NhdGU9JnZpZXdfY2F0ZTI9JnZpZXdfY2F0ZTM9JnZpZXdfY2F0ZTQ9JnZpZXdfY2F0ZTU9JnZpZXdfY2F0ZTY9%7C%7C"},
  {"name":"권미리","en":"Mi-Ri Gwon","dept":["연구교수","Research Professor"]},
  {"committee":true,"name":"김건엽","en":"Geonyeop Kim","dept":["예방의학","Preventive Medicine"],"profile":"https://med.knu.ac.kr/pages/sub.htm?nav_code=knu1670413496&mode=view&mv_data=aWR4PTI5MSZtb2RlPSZzdGFydFBhZ2U9MjAmbGlzdE5vPTMxNyZ0YWJsZT1jc19iYnNfZGF0YSZzZWFyY2hfaXRlbT0mc2VhcmNoX29yZGVyPSZvcmRlcl9saXN0PSZ2aWV3X2xldmVsPXAxJmxpc3Rfc2NhbGU9JnZpZXdfY2F0ZT0mdmlld19jYXRlMj0mdmlld19jYXRlMz0mdmlld19jYXRlND0mdmlld19jYXRlNT0mdmlld19jYXRlNj0=%7C%7C"},
  {"name":"김주형","en":"","dept":["참여교수","Faculty"]},
  {"name":"박서영","en":"","dept":["신진연구교수","Research Professor"]},
  {"committee":true,"name":"박지영","en":"","dept":["",""]},
  {"committee":true,"name":"서인철","en":"Incheol Seo","dept":["면역학","Immunology"],"profile":"https://med.knu.ac.kr/pages/sub.htm?nav_code=knu1670413496&mode=view&mv_data=aWR4PTI3NyZtb2RlPSZzdGFydFBhZ2U9MTYwJmxpc3RObz0xODQmdGFibGU9Y3NfYmJzX2RhdGEmc2VhcmNoX2l0ZW09JnNlYXJjaF9vcmRlcj0mb3JkZXJfbGlzdD0mdmlld19sZXZlbD1wMSZsaXN0X3NjYWxlPSZ2aWV3X2NhdGU9JnZpZXdfY2F0ZTI9JnZpZXdfY2F0ZTM9JnZpZXdfY2F0ZTQ9JnZpZXdfY2F0ZTU9JnZpZXdfY2F0ZTY9%7C%7C"},
  {"committee":true,"name":"성숙진","en":"Sukjin Sung","dept":["융합연구진료센터","Clinical Research Center"],"profile":"https://med.knu.ac.kr/pages/sub.htm?nav_code=knu1670413496&mode=view&mv_data=aWR4PTQmbW9kZT0mc3RhcnRQYWdlPTE2MCZsaXN0Tm89MTc4JnRhYmxlPWNzX2Jic19kYXRhJnNlYXJjaF9pdGVtPSZzZWFyY2hfb3JkZXI9Jm9yZGVyX2xpc3Q9JnZpZXdfbGV2ZWw9cDEmbGlzdF9zY2FsZT0mdmlld19jYXRlPSZ2aWV3X2NhdGUyPSZ2aWV3X2NhdGUzPSZ2aWV3X2NhdGU0PSZ2aWV3X2NhdGU1PSZ2aWV3X2NhdGU2PQ==%7C%7C"},
  {"director":true,"name":"윤영란","en":"Youngran Yoon","dept":["분자의학","Molecular Medicine"],"profile":"https://med.knu.ac.kr/pages/sub.htm?nav_code=knu1670413496&mode=view&mv_data=aWR4PTI2NiZtb2RlPSZzdGFydFBhZ2U9MTgwJmxpc3RObz0xNDUmdGFibGU9Y3NfYmJzX2RhdGEmc2VhcmNoX2l0ZW09JnNlYXJjaF9vcmRlcj0mb3JkZXJfbGlzdD0mdmlld19sZXZlbD1wMSZsaXN0X3NjYWxlPSZ2aWV3X2NhdGU9JnZpZXdfY2F0ZTI9JnZpZXdfY2F0ZTM9JnZpZXdfY2F0ZTQ9JnZpZXdfY2F0ZTU9JnZpZXdfY2F0ZTY9%7C%7C"},
  {"name":"이상원","en":"Sangwon Lee","dept":["정신건강의학","Psychiatry"],"profile":"https://med.knu.ac.kr/pages/sub.htm?nav_code=knu1670413496&mode=view&mv_data=aWR4PTExNiZtb2RlPSZzdGFydFBhZ2U9MjAwJmxpc3RObz0xMzImdGFibGU9Y3NfYmJzX2RhdGEmc2VhcmNoX2l0ZW09JnNlYXJjaF9vcmRlcj0mb3JkZXJfbGlzdD0mdmlld19sZXZlbD1wMSZsaXN0X3NjYWxlPSZ2aWV3X2NhdGU9JnZpZXdfY2F0ZTI9JnZpZXdfY2F0ZTM9JnZpZXdfY2F0ZTQ9JnZpZXdfY2F0ZTU9JnZpZXdfY2F0ZTY9%7C%7C"},
  {"name":"정근오","en":"Geuno Jung","dept":["산부인과학","Obstetrics and Gynecology"],"profile":"https://med.knu.ac.kr/pages/sub.htm?nav_code=knu1670413496&mode=view&mv_data=aWR4PTEzMSZtb2RlPSZzdGFydFBhZ2U9MjYwJmxpc3RObz02OSZ0YWJsZT1jc19iYnNfZGF0YSZzZWFyY2hfaXRlbT0mc2VhcmNoX29yZGVyPSZvcmRlcl9saXN0PSZ2aWV3X2xldmVsPXAxJmxpc3Rfc2NhbGU9JnZpZXdfY2F0ZT0mdmlld19jYXRlMj0mdmlld19jYXRlMz0mdmlld19jYXRlND0mdmlld19jYXRlNT0mdmlld19jYXRlNj0=%7C%7C"},
  {"name":"정성문","en":"Sungmoon Jeong","dept":["의료정보학","Medical Informatics"],"profile":"https://med.knu.ac.kr/pages/sub.htm?nav_code=knu1670413496&mode=view&mv_data=aWR4PTI3NCZtb2RlPSZzdGFydFBhZ2U9MjYwJmxpc3RObz02NiZ0YWJsZT1jc19iYnNfZGF0YSZzZWFyY2hfaXRlbT0mc2VhcmNoX29yZGVyPSZvcmRlcl9saXN0PSZ2aWV3X2xldmVsPXAxJmxpc3Rfc2NhbGU9JnZpZXdfY2F0ZT0mdmlld19jYXRlMj0mdmlld19jYXRlMz0mdmlld19jYXRlND0mdmlld19jYXRlNT0mdmlld19jYXRlNj0=%7C%7C"},
  {"formerDirector":true,"name":"한형수","en":"Hyung Soo Han","dept":["생리학","Physiology"],"profile":"https://med.knu.ac.kr/pages/sub.htm?nav_code=knu1670413496&mode=view&mv_data=aWR4PTMxOSZtb2RlPSZzdGFydFBhZ2U9MzIwJmxpc3RObz0xOCZ0YWJsZT1jc19iYnNfZGF0YSZzZWFyY2hfaXRlbT0mc2VhcmNoX29yZGVyPSZvcmRlcl9saXN0PSZ2aWV3X2xldmVsPXAxJmxpc3Rfc2NhbGU9JnZpZXdfY2F0ZT0mdmlld19jYXRlMj0mdmlld19jYXRlMz0mdmlld19jYXRlND0mdmlld19jYXRlNT0mdmlld19jYXRlNj0=%7C%7C"}
];

const fields = [
  {id:'omics', img:'lab', name:['다중오믹스 분석','Multi-omics'],
   question:['혈액과 소변에 담긴 분자 정보는 건강 상태를 어떻게 보여 줄까요?', 'What can molecules in blood and urine tell us about health?'],
   body:['대사체와 지질체 정보를 임상 자료와 함께 분석합니다. 식습관이나 약물 복용에 따른 분자 변화를 살피고, 질환과 관련된 생체지표를 찾습니다.', 'We study metabolites and lipids alongside clinical data to investigate how diet, medication and disease shape molecular profiles.'],
   tags:['Metabolomics','Lipidomics','Biomarkers']},
  {id:'imaging', img:'imaging', name:['의료영상 분석','Medical Imaging'],
   question:['영상 속 조직과 뇌 활동에서 어떤 변화를 읽을 수 있을까요?', 'What changes can we see in tissue and brain activity?'],
   body:['디지털 병리영상에서 조직의 특징을 찾고, 기능적 뇌영상으로 뇌 영역 사이의 연결성을 연구합니다. 영상에서 얻은 단서가 임상 해석에 어떤 도움을 주는지 살핍니다.', 'Our research examines tissue patterns in digital pathology and connectivity between brain regions in functional imaging. We study how these patterns can inform clinical interpretation.'],
   tags:['Digital Pathology','Functional Imaging']},
  {id:'ai', img:'ai', name:['의료 인공지능','Medical AI'],
   question:['복잡한 의학 데이터에서 중요한 단서를 어떻게 찾을까요?', 'How can we identify meaningful signals in complex medical data?'],
   body:['기계학습을 활용해 병리영상의 중요한 영역을 찾고, 학습 모델이 경험과 보상에 따라 어떻게 행동을 바꾸는지 분석합니다. 의학과 정보과학의 관점에서 모델의 판단 과정을 연구합니다.', 'We use machine learning to identify informative regions in pathology images and study how models adapt to experience and reward. This work brings together medicine and computational science.'],
   tags:['Machine Learning','Computational Modeling','AI in Medicine']}
];

// 논문은 출판 연도, 주제, 학술지, 첫 저자, 제목, DOI, PMID 순서입니다.
const papers = [
  [2026,'omics','Journal of Chromatography B','Jin Ju Park','Optimization of untargeted lipidomics analysis of human plasma after Dangguijakyak-san administration','10.1016/j.jchromb.2026.125304','42772000'],
  [2026,'ai','Cognitive Neurodynamics','Incheol Seo','Eligibility-trace-gated depression in predecessor feature learning enables post-reward exploration','10.1007/s11571-026-10477-5','42255352'],
  [2026,'omics','European Journal of Clinical Nutrition','Jae Hwa Lee','Urinary metabolomic profiling to identify the impact of the increased intake of whole grains, vegetables, and fruits in healthy adolescents','10.1038/s41430-026-01703-8','42527574'],
  [2026,'omics','Medicine','Hyun Ji Han','Plasma metabolomic profiling reveals lipid biomarkers for early detection of exercise-induced myocardial ischemia','10.1097/MD.0000000000047995','41861189'],
  [2025,'imaging','Clinical Psychopharmacology and Neuroscience','Seungho Kim','An Exploratory Functional Near-infrared Spectroscopy Study of Prefrontal Cortex Connectivity during Body Scan Meditation','10.9758/cpn.25.1277','41139603'],
  [2025,'imaging ai','Computers in Biology and Medicine','Seokhwan Ko','A cluster attention-based multiple instance learning network for enhancing histopathological image interpretation','10.1016/j.compbiomed.2025.110353','40403636'],
  [2025,'clinical','Psychiatry Investigation','Sang Won Lee','Development and Validation of an Online Intervention Program to Augment Psychological Resilience: A Randomized Waitlist-Controlled Trial','10.30773/pi.2024.0319','40404384'],
  [2024,'omics','Metabolites','Myungsoo Kim','Alterations in Plasma Lipid Profile before and after Surgical Removal of Soft Tissue Sarcoma','10.3390/metabo14050250','38786727']
];

const news = [
  {id:'plasma-lipids',date:'2026.12.01',type:['연구 소식','Research'],
   title:['혈장에서 다양한 지질을 일관되게 측정하려면','Measuring plasma lipids more consistently'],
   text:['같은 혈장 시료도 분석 방법에 따라 검출되는 지질의 종류와 양이 달라집니다. 연구진은 여러 분석 조건을 비교해 반복 측정의 일관성을 높이고, 당귀작약산 복용 후 채취한 혈장에서 지질 321종을 확인했습니다. 연구 결과는 Journal of Chromatography B에 실렸습니다.', 'The same plasma sample can yield different lipid profiles depending on how it is analyzed. Researchers compared approaches to improve reproducibility and identified 321 lipid species in plasma collected after participants took Dangguijakyak-san. The study appeared in the Journal of Chromatography B.'],
   url:'https://doi.org/10.1016/j.jchromb.2026.125304',label:['논문 보기','Read the paper']},
  {id:'director',date:'2026.11.01', type:['연구소 소식','Center news'],
   title:['윤영란 교수, 임상오믹스연구소장 취임','Youngran Yoon appointed Director of the Clinical Omics Center'],
   text:['2026년 11월 1일 윤영란 교수가 한형수 교수에 이어 경북대학교 임상오믹스연구소장으로 취임했습니다.', 'Professor Youngran Yoon succeeded Professor Hyung Soo Han as Director of the Clinical Omics Center on November 1, 2026.'],
   url:'#people', label:['구성원 보기','Meet the team']},
  {id:'exploration',date:'2026.06.04',type:['연구 소식','Research'],
   title:['보상을 얻은 뒤에도 새로운 길을 탐색하는 학습 모델','How learning models explore after finding a reward'],
   text:['미로에서 보상을 찾은 뒤에도 가 보지 않은 길을 탐색하려면 어떤 학습 방식이 필요할까요? 연구진은 컴퓨터 모의실험에서 최근에 지나온 경로가 선택에 미치는 영향을 줄였을 때 탐색 행동이 어떻게 달라지는지 분석했습니다. 이 연구는 Cognitive Neurodynamics에 온라인으로 발표됐습니다.', 'What helps a model keep exploring a maze after finding a reward? In a computer simulation, researchers studied how exploration changes when a model gives less weight to recently traveled paths. The study was published online in Cognitive Neurodynamics.'],
   url:'https://pubmed.ncbi.nlm.nih.gov/42255352/', label:['논문 보기','Read the paper']},
  {id:'name',date:'2019', type:['연구소 소식','Center news'],
   title:['임상오믹스연구소로 명칭 변경','The center adopts its current name'],
   text:['첨단진단예측의료기술연구소가 2019년 임상오믹스연구소로 명칭을 변경했습니다.', 'In 2019, the institute for advanced diagnostics and predictive medicine became the Clinical Omics Center.'],
   url:'#about/history',label:['연구소 연혁','Our history']},
  {id:'awards',date:'2010.10.26',type:['언론 보도','Press'],
   title:['김인산 교수와 박재용 교수, 의학상 수상','Medical research honors for two KNU professors'],
   text:['매일신문이 김인산 교수의 분쉬의학상과 박재용 교수의 화이자의학상 수상 소식을 전했습니다.', 'Maeil Shinmun covered two medical awards recognizing research at Kyungpook National University.'],
   url:'https://www.imaeil.com/page/view/2010102607194839682', label:['매일신문 기사','Maeil Shinmun']},
  {id:'transfer',date:'2010.07.28',type:['언론 보도','Press'],
   title:['경북대 첨단진단예측의료기술연구소, 암 진단 플랫폼 기술이전','KNU transfers cancer diagnostics technology'],
   text:['전자신문이 연구소의 암 진단 플랫폼 기술이전 협약을 소개했습니다.', 'ETNews reported on a technology transfer agreement for a cancer diagnostics platform developed at KNU.'],
   url:'https://www.etnews.com/201007280065',label:['전자신문 기사','ETNews']},
  {id:'cluster',date:'2004.08.11',type:['언론 보도','Press'],
   title:['경북의대, 지역 연구개발 클러스터 구축사업 선정','KNU selected for regional research cluster program'],
   text:['매일신문이 경북대학교 의과대학의 첨단진단·예측의료기술 클러스터 사업 선정 배경을 보도했습니다.', 'Maeil Shinmun reported on the selection of the School of Medicine for a regional research cluster in advanced diagnostics and predictive medicine.'],
   url:'https://www.imaeil.com/page/view/2004081112054049106', label:['매일신문 기사','Maeil Shinmun']}
];

const milestones = [
  ['2026.11',['윤영란 교수 연구소장 취임','Professor Youngran Yoon appointed director']],
  ['2019',['임상오믹스연구소로 명칭 변경','Renamed Clinical Omics Center']],
  ['2010.07',['암 진단 플랫폼 기술이전 협약 체결','Technology transfer agreement for a cancer diagnostics platform']],
  ['2005.02',['첨단진단예측의료기술연구소로 출발','Research in advanced diagnostics and predictive medicine begins']],
  ['2004.08',['경북대학교 의과대학, 지역 연구개발 클러스터 사업 선정','School of Medicine selected for the regional research cluster program']]
];
