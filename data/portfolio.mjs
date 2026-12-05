// Edit this file, then run: node scripts/build.mjs
export const person = {
  name: 'Farhan Noor Dehan', bangla: 'ফারহান নূর দিহান',
  role: 'Graduate Research Assistant', university: 'Georgia Southern University',
  lab: 'Biovision and Social Language Lab', advisor: 'Dr. Salim Sazzed',
  cvFile: 'uploads/Farhan_Noor_Dehan_CV.pdf',
  place: 'Statesboro, Georgia', email: 'fd02629@georgiasouthern.edu',
  url: 'https://dehan001.github.io/', reviewed: '2026-12-05',
  profiles: {
    'Google Scholar':'https://scholar.google.com/citations?user=neAnNCwAAAAJ&hl=en',
    'LinkedIn':'https://www.linkedin.com/in/farhan-noor-dehan-6554ba21a/',
    'GitHub':'https://github.com/Dehan001', 'DBLP':'https://dblp.org/pid/392/5767.html',
    'ACM DL':'https://dl.acm.org/profile/99661441104', 'ResearchGate':'https://www.researchgate.net/profile/Farhan-Dehan',
    'Kaggle':'https://www.kaggle.com/farhannoordehan'
  }
};
export const topics = {imaging:'Structural imaging',clinical:'Clinical & social NLP',bangla:'Bangla NLP'};
const f=person.name, s='Salim Sazzed', p='Md Ehashan Rabbi Pial', ps='Pronoy Sarker';
export const papers = [
  {id:'surface-aligned-fitting',topic:'imaging',date:'2026-12',type:'Preprint',venue:'bioRxiv',authors:[f,s],
   title:'Surface-Aligned Fitting (SAF): A Geometric Method for Assessing Surface-Level Fit of Beta-sheets to Medium-Resolution Cryo-EM Density Maps',
   featureTitle:'A geometric check on β-sheet fit in cryo-EM maps',
   doi:'10.64898/2026.12.01.770647',summary:'A model can fit a density map overall while one β-sheet sits in the wrong place. SAF asks a local question: how closely does the surface of that sheet follow the density around it?',
   note:'Posted December 2, 2026. This is a preprint; it has not been certified by peer review.'},
  {id:'secondary-structure-benchmark',topic:'imaging',date:'2026-10',type:'Journal article',venue:'ACS Omega',authors:[p,f,s],
   title:'Deep Learning for Protein Secondary-Structure Segmentation in Intermediate-Resolution Cryo-EM Maps: A Resolution-Stratified Benchmark Dataset and Controlled Evaluation',
   doi:'10.1021/acsomega.6c06887',summary:'We compared five segmentation architectures on 972 protein chains from 495 structures, separating the evaluation into three resolution ranges. Residual U-Net had the best macro-averaged foreground F1 in each range.',
   links:[['Benchmark dataset','https://github.com/sazzadcsedu/ProteinSecondaryStructureBenchmark'],['PubMed','https://pubmed.ncbi.nlm.nih.gov/42959586/']]},
  {id:'beyond-co-occurrence',topic:'clinical',date:'2026-10',type:'Poster paper',venue:'ACM CSCW Companion 2026',authors:[s,f,ps],sourceLabel:'Conference program',
   title:'Beyond Co-occurrence: Context-Sensitive Interpretation of Substance Use in Suicidal Discourse among Individuals Self-Identifying with Bipolar Disorder',
   url:'https://programs.sigchi.org/cscw/2026/program/content/268480',
   summary:'A substance reference is not, on its own, evidence of increased risk. In this study, nearly half of the 808 annotated references were incidental. The poster examines what changes when readers look at the surrounding context.'},
  {id:'asonam-functional-roles',topic:'clinical',date:'2026-08',type:'Accepted full paper',group:'accepted',venue:'ASONAM 2026 · Multidisciplinary Track',authors:[f,s,ps],
   title:'Automatic Functional-Role Classification of Substance-Use References in Suicidal Discourse Using Machine Learning and LLM Prompting',
   summary:'We compared classical machine learning and language-model prompting on a more specific task than detecting a mention: identifying the role a substance reference plays in the surrounding narrative.',
   note:'First-author full paper, accepted in the Multidisciplinary Track (paper 335). I gave the oral presentation virtually at ASONAM 2026 in Rabat, Morocco.',
   url:'https://www.linkedin.com/posts/farhan-noor-dehan-6554ba21a_asonam2026-machinelearning-llm-activity-7498025847753248769-vWO2',sourceLabel:'Author’s talk recap',
   links:[['Lab announcement','https://sites.google.com/site/salimsazzed/home'],['Conference track','https://asonam.cpsc.ucalgary.ca/2026/CFPMulti.php']]},
  {id:'beyond-risk-detection',topic:'clinical',date:'2026-06',type:'Workshop paper',venue:'IEEE ICHI · cNLP4QoL',authors:[s,f,ps,p],
   title:'Beyond Risk Detection: Functional Roles of Substance Use in Suicidal Discourse among Individuals with Autism Spectrum Disorder and Eating Disorders',
   doi:'10.1109/ICHI69079.2026.00237',summary:'We examined how substance use is described in online accounts of suicidal distress. Annotating the role of a reference, rather than just its presence, lets us compare how it functions in two different communities.'},
  {id:'eating-disorders-suicidal-distress',topic:'clinical',date:'2026-06',type:'Poster paper',venue:'IEEE ICHI 2026',authors:[s,p,f],
   title:'Modeling Co-occurring Mental Health Conditions in Eating Disorder-Related Suicidal Distress Discourse on Reddit',
   doi:'10.1109/ICHI69079.2026.00236',summary:'This short paper studies how other mental-health conditions are described alongside eating disorders in posts about suicidal distress. It examines self-reported discourse rather than clinical diagnoses.'},
  {id:'actin-filament-segmentation',topic:'imaging',date:'2025-12',type:'Workshop paper',venue:'IEEE BIBM · AIBH',authors:[p,f,'Willy Wriggers',s],equal:[p,f],
   title:'Evaluating Deep Learning Architectures for Actin Filament Segmentation Under Varying Noise Conditions in Simulated Cryo-ET Tomograms',
   doi:'10.1109/BIBM66473.2025.11356090',summary:'We use simulated tomograms to vary the noise while keeping the target filaments known. This separates what a network really traces from what it loses when a volume becomes harder to read.',note:'Md Ehashan Rabbi Pial and Farhan Noor Dehan contributed equally.'},
  {id:'social-demo-extract',topic:'clinical',date:'2025-12',type:'Workshop paper',venue:'IEEE BIBM · LLMBDA',authors:[s,p,f],
   title:'SocialDemoExtract: A Tool for Extracting Self-Reported Age and Gender from Social Media Text',
   doi:'10.1109/BIBM66473.2025.11356865',summary:'SocialDemoExtract extracts age and gender when people report them in text. The distinction matters: the task is to recognize what was said, not to guess an identity that was never given.'},
  {id:'few-shot-clinical-risk',topic:'clinical',date:'2025-12',type:'Conference paper',venue:'IEEE Big Data 2025',authors:[s,'Rafe Sumnan Azade',f,p],
   title:'Evaluating the Few-Shot Performance of Large Language Models for Classifying Clinical Risk Factors in Mental Health Text',
   doi:'10.1109/BigData66926.2025.11400847',summary:'A few examples in a prompt can change how an LLM labels a passage. We evaluate this approach for classifying risk factors described in mental-health text.'},
  {id:'tinyllm-bangla',topic:'bangla',date:'2024-12',citeYear:'2025',type:'Conference paper',venue:'ICPR 2024 · Springer',authors:[f,'Md Fahim','A. K. M. Mahabubur Rahman','M. Ashraful Amin','Amin Ahsan Ali'],equal:[f,'Md Fahim'],
   title:'TinyLLM Efficacy in Low-Resource Language: An Experiment on Bangla Text Classification Task',
   doi:'10.1007/978-3-031-78495-8_30',summary:'We compared small language models on Bangla tasks including emotion, sentiment, and sarcasm classification. The aim was to see which capabilities survive when the model gets smaller.',
   note:'Farhan Noor Dehan and Md Fahim contributed equally. First online December 2024; the Springer proceedings citation is dated 2025.'},
  {id:'dehan-etal-2023-investigating',topic:'bangla',date:'2023-12',type:'Workshop paper',venue:'BLP · EMNLP 2023',authors:[f,'Md Fahim','Amin Ahsan Ali','M Ashraful Amin','A K M Mahbubur Rahman'],
   title:'Investigating the Effectiveness of Graph-based Algorithm for Bangla Text Classification',
   doi:'10.18653/v1/2023.banglalp-1.12',url:'https://aclanthology.org/2023.banglalp-1.12/',
   summary:'We tested whether relationships between documents and words can help a classifier read Bangla. Across five datasets, combining graph models with BERT outperformed using the graph models alone.',
   links:[['Open paper (PDF)','https://aclanthology.org/2023.banglalp-1.12.pdf'],['Publisher BibTeX','https://aclanthology.org/2023.banglalp-1.12.bib']]}
];
export const projects = [
  {id:'cryo-em-structural-analysis',theme:'imaging',art:'density',label:'Cryo-EM',title:'Reading protein density',
   lead:'How well does a fitted β-sheet agree with the density immediately around it?',
   body:'A cryo-EM map contains evidence about shape, but the boundary of a sheet is not always clear. I work on geometric checks of the fit between a proposed structure and its local density, alongside benchmarks for finding helices and sheets in the first place.',
   method:'Two complementary tests: measure surface agreement for an individual sheet, and compare segmentation architectures at like-for-like resolutions.',papers:['surface-aligned-fitting','secondary-structure-benchmark']},
  {id:'clinical-nlp',theme:'clinical',art:'context',label:'Clinical & social NLP',title:'Reading words in context',
   lead:'When does a mention change the meaning of a mental-health narrative?',
   body:'A reference to a substance can describe a present difficulty, a past experience, or something incidental. I study what text annotations and language models can distinguish without turning a mention into a diagnosis.',
   method:'Compare context-sensitive annotation, few-shot prompting, and extraction of information people explicitly report.',papers:['asonam-functional-roles','beyond-co-occurrence','beyond-risk-detection','eating-disorders-suicidal-distress','social-demo-extract','few-shot-clinical-risk']},
  {id:'cryo-et-filament-segmentation',theme:'imaging',art:'filament',label:'Cryo-ET',title:'Tracing actin through noise',
   lead:'Which parts of a filament can a model still trace when the image gets noisier?',
   body:'Actin forms long, thin filaments that can fade into the background of a tomogram. In simulated volumes, we know the filament positions, so we can ask where a model loses the structure as noise changes.',
   method:'Compare segmentation architectures on controlled simulated cryo-electron tomograms with known targets.',papers:['actin-filament-segmentation']},
  {id:'bangla-nlp',theme:'bangla',art:'bangla',label:'Bangla NLP',title:'Language models for Bangla',
   lead:'Do smaller models or word–document graphs make better use of limited language data?',
   body:'My early work in Bangla NLP compared graph-based classifiers and compact language models. My undergraduate thesis, BaTEClaCor, focused on a different piece of the problem: identifying and correcting errors in Bangla text.',
   method:'Evaluate models on multiple tasks instead of treating one accuracy score as a proxy for an entire language.',papers:['tinyllm-bangla','dehan-etal-2023-investigating'],thesis:true}
];
export const notes = [
  {date:'2026-08',tag:'Virtual talk',venue:'ASONAM 2026',title:'What role does a substance reference play?',
   text:'I presented our comparison of machine learning and LLM prompting for classifying the role a reference plays in a passage.',url:'https://www.linkedin.com/posts/farhan-noor-dehan-6554ba21a_asonam2026-machinelearning-llm-activity-7498025847753248769-vWO2'},
  {date:'2026-06',tag:'Workshop talk',venue:'IEEE ICHI 2026',title:'Taking context-sensitive NLP to ICHI',
   text:'My recap from the first Clinical NLP for Quality of Life workshop at the University of Minnesota, where I presented our work on substance-use narratives.',url:'https://www.linkedin.com/posts/farhan-noor-dehan-6554ba21a_ieeeichi2026-cnlp4qol-clinicalnlp-activity-7467304279947751424-s-61'},
  {date:'2025-12',tag:'Conference recap',venue:'IEEE BIBM 2025',title:'Two BIBM workshops, two kinds of data',
   text:'A co-author presented our work on self-reported demographics and on tracing actin filaments. I wrote about how both collaborations came together at BIBM.',url:'https://www.linkedin.com/posts/farhan-noor-dehan-6554ba21a_bibm2025-llmbda-aibh-activity-7407233620047953920-EvLy'}
];
export const education = [
  ['2025–present','M.S. in Computer Science, thesis track','Georgia Southern University','GPA: 4.00/4.00. Biovision and Social Language Lab; advised by Dr. Salim Sazzed.'],
  ['2019–2024','B.Sc. in Computer Science and Engineering','Independent University, Bangladesh','Cum laude, GPA: 3.78/4.00. Thesis: BaTEClaCor, a dataset for Bangla text error classification and correction.']
];
export const experience = [
  ['Aug 2025–present','Graduate Research Assistant','Biovision and Social Language Lab, Georgia Southern University','Evaluate 3D segmentation across imaging conditions, test local fits between protein models and density maps, and design and adjudicate context-sensitive NLP annotations.'],
  ['Mar 2024–Aug 2025','Research Intern','Center for Computational & Data Sciences, Independent University, Bangladesh','Fine-tuned compact language models for Bangla text classification and compared zero- and few-shot prompting strategies.'],
  ['Oct 2022–Aug 2025','Student Researcher','Center for Computational & Data Sciences, Independent University, Bangladesh','Worked with roughly 25,000 annotated Bangla YouTube comments and built graph and transformer baselines for identifying and correcting text errors.'],
  ['Oct–Nov 2023','Teaching Assistant, CSC203 Data Structures','Independent University, Bangladesh','Created visual explanations of data structures, updated lecture materials, and supported individual programming tutorials.']
];
export const distinctions = [
  ['May 2026–present','Sports Secretary (volunteer)','Bangladesh Student Association, Georgia Southern University','Organized the Statesboro Summer Futsal tournament in June 2026, coordinating teams, scheduling, and participant communication.'],
  ['May 2026','Allen E. Paulson Student Scholarship Endowment','Georgia Southern University','Graduate scholarship.'],
  ['2020–2023','Merit Scholarship and academic honor lists','Independent University, Bangladesh','70% tuition waiver; Vice Chancellor’s List (Autumn 2022 and Spring 2023) and Dean’s List (2020).'],
  ['2021–2022','General Member, JUKTI','Independent University, Bangladesh','Participated in technical events and student activities through the computer science and engineering club.']
];
export const presentations = [
  ['Aug 2026','Classifying the roles of substance-use references','ASONAM · Rabat, Morocco','First author; virtual oral presentation in the Multidisciplinary Track.'],
  ['Jun 2026','Beyond risk detection','cNLP4QoL at IEEE ICHI · Minneapolis, Minnesota','Workshop presentation on the functional roles of substance use in mental-health discourse.'],
  ['Jun 2026','Eating disorders and co-occurring mental-health conditions','cNLP4QoL at IEEE ICHI · Minneapolis, Minnesota','Poster presentation on eating disorder-related suicidal distress discourse on Reddit.']
];
export const skillGroups = [
  ['Programming','Python, C++, C, Java, JavaScript, SQL'],
  ['Machine learning','PyTorch, TensorFlow, Keras, scikit-learn, Hugging Face, XGBoost'],
  ['Scientific tools','ChimeraX, IMOD, MMseqs2, SciPy, NumPy, pandas, Git, LaTeX'],
  ['Languages','Bangla (native), English (fluent), Hindi (conversational), French (elementary)']
];
export const groupOf=p=>p.group||(p.type==='Preprint'?'preprint':'published');
