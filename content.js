// 운영자가 직접 고치는 파일입니다. 항목을 추가하고 저장하면 화면에 반영됩니다.
const SITE = {
  // 공지: { date: "2027-01-05", title: "제목", body: "내용" }
  notices: [],
  // Webinars 화면 위쪽의 소개 글
  webinarIntro: "K4DN holds a regular online Scientific Webinar where researchers present their latest work on 3D genome organization, epigenomics, imaging and related fields.",
  // 참여 방법
  webinarSteps: [
    { title: "Contact us", text: "Send us an e-mail at one of the addresses at the bottom of this page. There are no membership requirements." },
    { title: "Receive the link", text: "We will send you the online meeting link." },
    { title: "Join online", text: "Listen, ask questions and discuss with the speaker." }
  ],
  // 웨비나: { date: "2027-03-02", time: "17:00 KST", title: "", speaker: "", affiliation: "", link: "", video: "" }
  webinars: [
    // date는 정렬과 자동 숨김에 쓰고, 화면에는 dateLabel이 있으면 그것을 보여줍니다
    { date: "2027-01-22", time: "10:00", title: "New insights into TOX function and regulation", speaker: "Wantae Kim", affiliation: "University of Seoul", link: "", video: "",
      // 초록: 아래 두 ` 기호 사이에 붙여넣으세요 (여러 줄 가능)
      abstract: `` }
  ],
  // 지난 웨비나 연사(연도별)
  // 첫 화면 소개 글
  intro: [
    { title: "What is 4D Nucleome?", text: "Our genome is not a straight string of letters. About two meters of DNA is folded inside a nucleus only a few micrometers wide, and the way it folds helps decide which genes are turned on or off. This organization keeps changing as cells divide, differentiate, age and become diseased. 4D Nucleome research studies the three-dimensional structure of the nucleus together with its fourth dimension, time." },
    { title: "Why K4DN?", text: "No single discipline can solve this problem. It takes genomics and epigenomics, high-resolution imaging, biophysics, bioinformatics and cell biology. K4DN brings together Korean scientists from these fields to share the latest advances and technologies, to start collaborations, to support young researchers, and to connect Korea with the international 4D Nucleome community.\n\nK4DN is an open research community with no membership requirements and no formal hierarchy. What matters to us is sharing research openly and presenting as much of it as we can, so that everyone who joins can learn something new. All researchers and students are welcome." }
  ],
  // 연도별 심포지엄 chair (History에 표시)
  chairs: {
    "2026": "Chul-Hwan Lee",
    "2025": "Inkyung Jung, Wei Xie, Danny Leung",
    "2024": "Inkyung Jung",
    "2023": "Inkyung Jung",
    "2022": "Inkyung Jung",
    "2019": "Inkyung Jung"
  },
  // 연구회 담당자 (첫 화면 맨 아래, 한 줄에 하나)
  coordination: [
    "K4DN Coordinator: Chul-Hwan Lee (Seoul National University College of Medicine), since 2026 · 2019–2025: Inkyung Jung (KAIST)",
    "Korea Representative, Pan-Asia 4DN Symposium: Inkyung Jung (KAIST)"
  ],
  // History에 덧붙이는 설명
  historyNotes: { "2020–2021": "No symposium due to the COVID-19 pandemic" },
  // 연도별 대표 단체사진 (행사 페이지, Photo Reports에 표시)
  groupPhotos: {
    "2023": "images/group/2023.jpg",
    "2024": "images/group/2024.jpg",
    "2025": "images/group/2025.jpg",
    "2026": "images/group/2026.jpg"
  },
  // 지난 웨비나 일시와 발표 제목: 연도 → "이름": { date: "2023-02-21 14:00", title: "" }  (모르면 비워 둡니다)
  webinarTalks: {
    "2020–2021": {
      "Sang-Hee Shim": { date: "2020-05-29 14:00", title: "" },
      "Inkyung Jung": { date: "2020-07-23 10:00", title: "" },
      "Dong-Hwee Kim": { date: "2020-09-23 16:00", title: "" },
      "Youngjo Kim": { date: "2020-11-19 15:00", title: "Lamins organize 3D nuclear structure at the nuclear periphery and involve in age-associated tissue degeneration" },
      "Kok Hao Chen": { date: "2021-01-21 11:30", title: "Highly specific multiplexed RNA imaging with split-FISH" },
      "Chang Ho Sohn": { date: "2021-03-18 16:00", title: "Frontiers in Experimental Methodologies in Single-cell Analyses" },
      "Ki-Jun Yoon": { date: "2021-05-21 13:00", title: "Deciphering the neural epitranscriptome using mouse and human brain organoid models" },
      "Jeong-Mo Choi": { date: "2021-07-22 10:30", title: "The Stickers and Spacers Framework: Understanding Biomolecular Phase Separation Behaviors" },
      "Je-Kyung Ryu": { date: "2021-09-16 16:00", title: "Molecular mechanism of DNA loop extrusion mediated by the SMC protein" },
      "Won-Ki Cho": { date: "2021-11-19 10:00", title: "CTCF-mediated chromatin looping provides a topological framework for the formation of phase-separated transcriptional condensates" }
    },
    "2022": {
      "Dong-Sung Lee": { date: "2022-01-19 10:00", title: "Simultaneous profiling of 3D genome structure and DNA methylation in single human cells" },
      "Chul-Hwan Lee": { date: "2022-03-17 16:00", title: "Molecular mechanisms of heterochromatin formation centered on PRC2" },
      "Minhee Park": { date: "2022-05-12 16:00", title: "To build and visualize chromatin: Understanding epigenetic memory" },
      "Seung-Woo Cho": { date: "2022-08-18 10:00", title: "Exploring DNA-regulatory elements associated with drug resistance in blood cancer" },
      "Do-Hwan Lim": { date: "2022-10-13 09:30", title: "Initiation of Parental Genome Reprogramming in Fertilized Oocyte by Splicing Kinase SRPK1-Catalyzed Protamine Phosphorylation" },
      "Hanseul Yang": { date: "2022-12-19 14:00", title: "Hair follicle stem cells and skin regeneration" }
    },
    "2023": {
      "Taejoon Kwon": { date: "2023-02-21 14:00", title: "Evolutionary perspective for the transcriptional regulation of ciliogenesis" },
      "Soohwan Oh": { date: "2023-04-13 16:00", title: "Enhancer Activation, Release and Retargeting in Transcription" },
      "Ji Hun Kim": { date: "2023-05-18 16:00", title: "LADL: Light-Activated Dynamic Looping and its functional effects" },
      "Jae Won Yun": { date: "2023-08-17 16:00", title: "Exploring Cancer Drivers Not Been Discovered Yet" },
      "Tae-Kyung Kim": { date: "2023-10-19 14:00", title: "Molecular insight into the eRNA function" },
      "Ji-Min Lee": { date: "2023-12-21 16:00", title: "Reprogramming epigenetic crosstalk in disease" }
    },
    "2024": {
      "Kyung Kyu Kim": { date: "2024-04-05 10:00", title: "Role of G-quadruplex in transcriptional activation by molecular condensation" },
      "Pil Joon Seo": { date: "2024-05-03 10:00", title: "Basic 3D chromatin architecture is determined by accessible gene borders in Arabidopsis" },
      "Kyung Lock Kim": { date: "2024-05-31 10:00", title: "Genome Topology and Aberrant Enhancer-Oncogene Communication in Gastrointestinal Stromal Tumor" },
      "Jae Cheol Lee": { date: "2024-07-05 10:00", title: "Deciphering Chromatin Conformational Signature in Genetic Disorders using iPSC-Derived Disease Model" },
      "Taekjip Ha": { date: "2024-08-02 10:00", title: "Intrinsic encoding of genome organization principles within single native nucleosomes" },
      "Hun-Goo Lee": { date: "2024-09-13 10:00", title: "Tackling the Cause of Fragile X Syndrome (Autism) by R-loop Mediated Epigenetic Mechanisms on Repeats" },
      "Kyung-Tae Kim": { date: "2024-11-01 13:00", title: "Condensin function in meiosis" },
      "Inwha Baek": { date: "2025-01-03 13:00", title: "Spatiotemporal regulation of enhancer-promoter communication" }
    },
    "2025": {
      "Chul-Hwan Lee": { date: "2025-03-21 10:00", title: "EZH1 orchestrates 3D chromatin architecture for de novo heterochromatin formation and cardiomyocyte maturation" },
      "Ja Yil Lee": { date: "2025-04-18 10:00", title: "DNA damage search in the chromatin" },
      "Ho-Sung Rhee": { date: "2025-07-18 10:00", title: "Genomic Mechanisms of Chromatin Regulation during Neural Development" },
      "Soonjoung Kim": { date: "2025-08-01 10:00", title: "Mechanism of DNA break processing in mouse meiosis" },
      "Kyuha Choi": { date: "2025-08-22 10:00", title: "Unlocking pericentromeric crossovers through the regulation of histone variant H2A.W" },
      "Jung-Woong Kim": { date: "2025-09-19 10:00", title: "More than a Nuclear Shell: B-type Lamins Orchestrate 3D Chromatin Positioning and Transcriptional Fidelity" },
      "Su Chin Heo": { date: "2025-10-20 10:00", title: "Nuclear Mechanobiology and Epigenetic Regulation in Musculoskeletal Regeneration" },
      "Changbong Hyeon": { date: "2025-11-21 10:00", title: "A polymer model to infer 3D chromosome structures and dynamics from Hi-C" },
      "Sunwoo Min": { date: "2026-01-16", title: "Chromatin Dynamics and DNA Damage Response in Maintaining Genome Integrity" },
      "Hyeji Cha": { date: "2026-02-20", title: "Nuclear structure and chromatin involvement during hematopoietic cell development" }
    },
    "2026": {
      "Wantae Kim": { date: "2027-01-22 10:00", title: "New insights into TOX function and regulation" },
      "Joon Kim": { date: "2026-03-27 10:00", title: "Molecular Determinants of Nuclear Morphology in Cancer" },
      "Tae Wan Kim": { date: "2026-05-29 10:00", title: "Development of human stem cell-based cell therapy" },
      "Song-Yi Lee": { date: "2026-07-31 10:00", title: "Development of proximity labeling enzymes for local proteome mapping" },
      "Yonghwan Kim": { date: "2026-09-18 10:00", title: "Spatial Regulation of Protein Stability within the PML Nuclear Bodies" },
      "Minseong Kim": { date: "2026-11-20 10:00", title: "Human Pluripotent Stem Cells (hPSCs)-based Neurological Disease Modeling and Therapeutic Development" }
    }
  },
  webinarHistory: [
    { year: "2026", speakers: "Joon Kim, Tae Wan Kim, Song-Yi Lee, Yonghwan Kim, Minseong Kim, Wantae Kim" },
    { year: "2025", speakers: "Chul-Hwan Lee, Ja Yil Lee, Soonjoung Kim, Ho-Sung Rhee, Kyuha Choi, Jung-Woong Kim, Su Chin Heo, Changbong Hyeon, Sunwoo Min, Hyeji Cha" },
    { year: "2024", speakers: "Kyung Kyu Kim, Pil Joon Seo, Kyung Lock Kim, Jae Cheol Lee, Taekjip Ha, Hun-Goo Lee, Kyung-Tae Kim, Inwha Baek" },
    { year: "2023", speakers: "Taejoon Kwon, Jae Won Yun, Soohwan Oh, Tae-Kyung Kim, Ji Hun Kim, Ji-Min Lee" },
    { year: "2022", speakers: "Dong-Sung Lee, Seung-Woo Cho, Chul-Hwan Lee, Do-Hwan Lim, Minhee Park, Hanseul Yang" },
    { year: "2020–2021", speakers: "Sang-Hee Shim, Chang Ho Sohn, Inkyung Jung, Ki-Jun Yoon, Dong-Hwee Kim, Jeong-Mo Choi, Youngjo Kim, Je-Kyung Ryu, Kok Hao Chen, Won-Ki Cho" },
  ],
  // 연자 사진: "이름": "파일 위치" (없으면 이니셜로 표시)
  // 연자의 연구실 홈페이지. "이름": "주소" 한 줄을 넣으면 그분이 나오는 곳마다 버튼이 생깁니다.
  labLinks: {
    "Joon Kim": "https://sites.google.com/site/kaistjkimlab",
    "Seung-Kyoon Kim": "https://sites.google.com/view/cnu-epigeneticslab/professor",
    "Kyung Hyun Yoo": "https://sites.google.com/sookmyung.ac.kr/lbg",
    "Sun Kim": "https://bhi-kimlab.github.io/",
    "Wei Xie": "http://xielab.org.cn/",
    "Song-Yi Lee": "https://scholar.dgist.ac.kr/handle/20.500.11750/58112",
    "Hanseul Yang": "https://hyang881.wixsite.com/yanglab",
    "Inkyung Jung": "https://sites.google.com/view/junglab-kaist",
    "Sangsu Bae": "https://sites.google.com/view/baelab",
    "Jinhyuk Bhin": "https://cgi.yonsei.ac.kr",
    "Jae-Seok Roe": "https://sites.google.com/view/roelab-yonsei",
    "Younghoon Kee": "https://sites.google.com/view/dgist-gilab",
    "Anny Xiaobo Zhou": "https://med.virginia.edu/zhou-lab/",
    "Su Chin Heo": "https://www.med.upenn.edu/orl/heolab/",
    "Song Li": "https://li-lab.seas.ucla.edu/",
    "Vivek B. Shenoy": "https://shenoy.engineering.upenn.edu/",
    "Yekaterina Miroshnikova": "https://www.mpi-muenster.mpg.de/researchgroups/miroshnikova",
    "Yongdae Shin": "https://shinlab.snu.ac.kr",
    "Ji Min Lee": "https://sites.google.com/view/jimin-lab",
    "Minhee Park": "https://sites.google.com/view/minheeparklabkaist",
    "Hajin Kim": "https://single.unist.ac.kr",
    "Wenbo Li": "https://med.uth.edu/bmb/li-laboratory/",
    "Jiyeon Choi": "https://dceg.cancer.gov/about/organization/tdrp/ltg/choi-lab",
    "Yongwon Jung": "https://sites.google.com/site/ywjunglab",
    "Dongsung Lee": "https://dongsunglab.snu.ac.kr/",
    "Hyun-Woo Rhee": "https://sites.google.com/view/rheesnu",
    "Sun-Shin Cha": "https://myr.ewha.ac.kr/chagroup/index.do",
    "Ji Hun Kim": "https://jihunkim.kaist.ac.kr/",
    "Minsuk Kwak": "https://sites.google.com/view/kwak-lab/home",
    "Won-Ki Cho": "https://sites.google.com/view/wonkicholab",
    "Jeong-Mo Choi": "https://sites.google.com/view/pnummdl",
    "Dong-Hwee Kim": "https://sites.google.com/site/amgkoreauniv",
    "Chang Ho Sohn": "https://sites.google.com/view/sohnlab",
    "Ki-Jun Yoon": "https://www.yoonlab.info/",
    "Wantae Kim": "https://lifesci.uos.ac.kr/snl",
    "Kyuha Choi": "https://www.pgr.postech.ac.kr/",
    "Taekjip Ha": "https://www.tjhalab.com/",
    "Soohwan Oh": "https://sites.google.com/view/soohwanlab",
  },

  // 연구실 홈페이지 대신 소속 기관의 교수 소개 페이지를 쓰는 경우
  profileLinks: {
    "Tae Wan Kim": "https://scholar.dgist.ac.kr/researcher/b7cde4b1-910e-424d-951b-47f46e1c7001",
    "Yoori Kim": "https://scholar.dgist.ac.kr/researcher-profile?ep=4202",
    "Choongman Lee": "https://pols-yonsei.notion.site/Professional-Profile-278397e464f780bdb140e9386c64a67f",
    "Danny Leung": "https://life-sci.hkust.edu.hk/team/danny-chi-yeu-leung/",
    "Dong Xing": "https://biopic.pku.edu.cn/en/researchteam/108bdswyxqycxzxywgb511479.htm",
    "Minji Kim": "https://medschool.umich.edu/profile/10026/minji-kim",
    "Jaeyoung Sung": "https://www.gcsc.cau.ac.kr/people/center-director",
    "Jun Kim": "https://cbb.cnu.ac.kr/graduate/division/Jun.do",
    "Yu Li": "https://www.cse.cuhk.edu.hk/people/faculty/yu-li/",
    "Quan Zhu": "https://profiles.ucsd.edu/quan.zhu",
    "Bogdan Bintu": "https://profiles.ucsd.edu/bogdan.bintu",
    "Guohong Li": "https://bio.whu.edu.cn/info/1290/98946.htm",
    "Hyonchol Jang": "https://ncc-gcsp.ac.kr/n_academics/janghyonchol.jsp",
    "Taejoon Kwon": "https://bme.unist.ac.kr/eng/taejoon-kwon/",
  },

  speakerPhotos: {
    "Kyung Lock Kim": "images/speakers/kyunglockkim.jpg",
    "Jae Won Yun": "images/speakers/jaewonyun.jpg",
    "Jung-Woong Kim": "images/speakers/jungwoongkim.jpg",
    "Changbong Hyeon": "images/speakers/changbonghyeon.jpg",
    "Kyung-Tae Kim": "images/speakers/kyungtaekim.jpg",
    "Joon Kim": "images/speakers/joonkim.jpg",
    "Yonghwan Kim": "images/speakers/yonghwankim.jpg",
    "Ja Yil Lee": "images/speakers/jayillee.jpg",
    "Soonjoung Kim": "images/speakers/soonjoungkim.jpg",
    "Kyuha Choi": "images/speakers/kyuhachoi.jpg",
    "Hyeji Cha": "images/speakers/hyejicha.jpg",
    "Pil Joon Seo": "images/speakers/piljoonseo.jpg",
    "Hun-Goo Lee": "images/speakers/hungoolee.jpg",
    "Tae Wan Kim": "images/speakers/taewankim.jpg",
    "Song-Yi Lee": "images/speakers/songyilee.jpg",
    "Ho-Sung Rhee": "images/speakers/hosungrhee.jpg",
    "Inwha Baek": "images/speakers/inwhabaek.jpg",
    "Jae Cheol Lee": "images/speakers/jaecheollee.jpg",
    "Kok Hao Chen": "images/speakers/kokhaochen.jpg",
    "Kyung Kyu Kim": "images/speakers/kyungkyukim.jpg",
    "Minseong Kim": "images/speakers/minseongkim.jpg",
    "Soohwan Oh": "images/speakers/soohwanoh.jpg",
    "Sunwoo Min": "images/speakers/sunwoomin.jpg",
    "Taejoon Kwon": "images/speakers/taejoonkwon.jpg",
    "Taekjip Ha": "images/speakers/taekjipha.jpg",
    "Wantae Kim": "images/speakers/wantaekim.jpg",
    "Chul-Hwan Lee": "images/speakers/chulhwanlee.jpg",
    "Jun-Yeong Lee": "images/speakers/junyeonglee.jpg",
    "Hyun Jung Oh": "images/speakers/hyunjungoh.jpg",
    "Inkyung Jung": "images/speakers/inkyungjung.jpg",
    "Hyun-Woo Rhee": "images/speakers/hyunwoorhee.jpg",
    "Dongsung Lee": "images/speakers/dongsunglee.jpg",
    "Yongwon Jung": "images/speakers/yongwonjung.jpg",
    "Yongdae Shin": "images/speakers/yongdaeshin.jpg",
    "Je-Kyung Ryu": "images/speakers/jekyungryu.jpg",
    "Myeong-Gyun Kang": "images/speakers/myeonggyunkang.jpg",
    "Mijoung Yoo": "images/speakers/mijoungyoo.jpg",
    "Anny Xiaobo Zhou": "images/speakers/annyxiaobozhou.jpg",
    "Su Chin Heo": "images/speakers/suchinheo.jpg",
    "Yu Li": "images/speakers/yuli.jpg",
    "Quan Zhu": "images/speakers/quanzhu.jpg",
    "Song Li": "images/speakers/songli.jpg",
    "Vivek B. Shenoy": "images/speakers/vivekbshenoy.jpg",
    "Yekaterina (Kate) Miroshnikova": "images/speakers/yekaterinakatemiroshnikova.jpg",
    "Minji Kim": "images/speakers/minjikim.jpg",
    "Yijun Ruan": "images/speakers/yijunruan.jpg",
    "Wei Xie": "images/speakers/weixie.jpg",
    "Jia-Ray Yu": "images/speakers/jiarayyu.jpg",
    "Sang-Hee Shim": "images/speakers/sangheeshim.jpg",
    "Ji Min Lee": "images/speakers/jiminlee.jpg",
    "Minhee Park": "images/speakers/minheepark.jpg",
    "Jung-Hwan Lee": "images/speakers/junghwanlee.jpg",
    "Hajin Kim": "images/speakers/hajinkim.jpg",
    "Tae-Kyung Kim": "images/speakers/taekyungkim.jpg",
    "Wenbo Li": "images/speakers/wenboli.jpg",
    "Jiyeon Choi": "images/speakers/jiyeonchoi.jpg",
    "Guohong Li": "images/speakers/guohongli.jpg",
    "Bogdan Bintu": "images/speakers/bogdanbintu.jpg",
    "Dong Xing": "images/speakers/dongxing.jpg",
    "Danny Leung": "images/speakers/dannyleung.jpg",
    "Ji Hun Kim": "images/speakers/jihunkim.jpg",
    "Yoori Kim": "images/speakers/yoorikim.jpg",
    "Youngjo Kim": "images/speakers/youngjokim.jpg",
    "Do-Hwan Lim": "images/speakers/dohwanlim.jpg",
    "Chang Ho Sohn": "images/speakers/changhosohn.jpg",
    "Hyobin Jeong": "images/speakers/hyobinjeong.jpg",
    "Won Jung": "images/speakers/wonjung.jpg",
    "Jaeyoung Sung": "images/speakers/jaeyoungsung.jpg",
    "Choongman Lee": "images/speakers/choongmanlee.jpg",
    "Sangsu Bae": "images/speakers/sangsubae.jpg",
    "Dong-Gyu Jo": "images/speakers/donggyujo.jpg",
    "Il-Geun Park": "images/speakers/ilgeunpark.jpg",
    "Kyung Hyun Yoo": "images/speakers/kyunghyunyoo.jpg",
    "Yong-Yeon Cho": "images/speakers/yongyeoncho.jpg",
    "Sung-Yup Cho": "images/speakers/sungyupcho.jpg",
    "Jinhyuk Bhin": "images/speakers/jinhyukbhin.jpg",
    "Sucheol Shin": "images/speakers/sucheolshin.jpg",
    "Jae-Seok Roe": "images/speakers/jaeseokroe.jpg",
    "Jueng Soo You": "images/speakers/juengsooyou.jpg",
    "Seung-Kyoon Kim": "images/speakers/seungkyoonkim.jpg",
    "Mijung Kwon": "images/speakers/mijungkwon.jpg",
    "Younghoon Kee": "images/speakers/younghoonkee.jpg",
    "Jun Kim": "images/speakers/junkim.jpg",
    "Jaegeon Joo": "images/speakers/jaegeonjoo.jpg",
    "Chanyoung Noh": "images/speakers/chanyoungnoh.jpg",
    "Tae-Young Roh": "images/speakers/taeyoungroh.jpg",
    "Jinwook Choi": "images/speakers/jinwookchoi.jpg",
    "Jae-Hyun Yang": "images/speakers/jaehyunyang.jpg",
    "Sun-Shin Cha": "images/speakers/sunshincha.jpg",
    "Hyonchol Jang": "images/speakers/hyoncholjang.jpg",
    "Minsuk Kwak": "images/speakers/minsukkwak.jpg",
    "Ki-Jun Yoon": "images/speakers/kijunyoon.jpg",
    "Hanseul Yang": "images/speakers/hanseulyang.jpg",
    "Kyoung-Dong Kim": "images/speakers/kyoungdongkim.jpg",
    "Won-Ki Cho": "images/speakers/wonkicho.jpg",
    "Sun Kim": "images/speakers/sunkim.jpg",
    "Seung Woo Cho": "images/speakers/seungwoocho.jpg",
    "Jeong-Mo Choi": "images/speakers/jeongmochoi.jpg",
    "Dong-Hwee Kim": "images/speakers/donghweekim.jpg"
  },
  // 해외 유관 학회: { name: "", date: "", place: "", url: "" }
  // Pan-Asia 4DN 화면 위쪽의 소개 글
  meetingsIntro: "The Pan-Asia 4DN Symposium began with three researchers who were postdoctoral fellows together in Bing Ren's laboratory: Wei Xie (Tsinghua University), Danny Leung (The Hong Kong University of Science and Technology) and Inkyung Jung (KAIST). They decided to actively promote international exchange in 4D Nucleome research across Asia.\n\nThe first meeting was held at KAIST, Korea, in 2025, followed by Hong Kong in 2026, and discussions have since extended to Japan and Singapore. Our goal is for five participating countries and regions (Korea, Hong Kong, China, Japan and Singapore) to host the Pan-Asia 4DN Symposium in rotation.",
  // 순환 개최: 실제로 개최한 곳만 적습니다
  rotation: [
    { place: "Korea", year: "2025" }, { place: "Hong Kong", year: "2026" }
  ],
  meetings: [
    { name: "K4DN2025: Frontiers in 3D Genomics", date: "2025-11-10 to 11-14", place: "KAIST, Daejeon, Korea", url: "#/conference/2025",
      desc: "The first meeting of the Pan-Asia 4DN series, bringing together researchers from physics, chemistry, biology and computational sciences. Conference chair: Inkyung Jung (KAIST). Co-organizers: Wei Xie (Tsinghua) and Danny Leung (HKUST)." },
    { name: "EpiHK-4DN: Nuclear Architecture & Epigenome Dynamics", date: "2026-11-04 to 11-07", place: "HKUST Jockey Club Institute for Advanced Study, Hong Kong", url: "https://ias.hkust.edu.hk/events/epihk-4dn-nuclear-architecture-epigenome-dynamics",
      desc: "IAS International Conference on 3D genome organization and epigenomics. Program coordinators: Melissa Fullwood (NTU), Ichiro Hiratani (RIKEN), Inkyung Jung (KAIST), Danny Leung (HKUST) and Wei Xie (Tsinghua University)." }
  ],
  // 후원사: { name: "", url: "", logo: "images/파일명.png", years: "" }
  sponsors: [
    { name: "Suh Kyungbae Foundation", url: "https://www.suhf.org/", logo: "images/sponsors/SUHF.png", years: "2022 · 2023 · 2024 · 2025 · 2026" },
    { name: "DAON BioSciences, Inc.", url: "http://www.daonbs.com/", logo: "", years: "2022 · 2023 · 2024" },
    { name: "Novogene", url: "", logo: "", years: "2026" },
    { name: "DASAN", url: "", logo: "images/sponsors/dasan.png", years: "2025" },
    { name: "BMS", url: "", logo: "images/sponsors/bms.png", years: "2025" },
    { name: "MDxK", url: "", logo: "images/sponsors/mdxk.png", years: "2025" },
    { name: "INDNA Biosciences", url: "", logo: "images/sponsors/indna.png", years: "2025" },
    { name: "Dovetail Genomics", url: "", logo: "images/sponsors/dovetail.png", years: "2025" },
    { name: "Oxford Instruments", url: "", logo: "images/sponsors/oxford.png", years: "2025" },
  ],
  // 행사 후 사진 리포트: { year: "2026", title: "", summary: "", photos: ["images/2026/01.jpg"] }
  reports: []
};
