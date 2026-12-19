/**
 * MedVault Curriculum Study Blocks
 * Organizes lectures from data.js into 4 Parts and 42 Systems-Based Blocks
 * without duplicating titles or URLs.
 */

const studyCurriculum = [
  {
    id: "part-1",
    eyebrow: "Part I",
    navLabel: "Foundations",
    title: "Part I: Foundations, Lab Diagnostics & General Principles",
    displayTitle: "Foundations, lab diagnostics and general principles",
    shortTitle: "Part I · Foundations",
    accentKey: "pathology",
    iconKey: "layers",
    blocks: [
      {
        id: "block-1",
        number: 1,
        title: "Foundations of Pathology & Lab Medicine",
        shortTitle: "Foundations of pathology",
        topicIds: ["ap1", "ap2", "ap4", "cp1", "cp11", "ha14", "cp21b"]
      },
      {
        id: "block-2",
        number: 2,
        title: "Pre-Analytical Variables, Specimen Handling & Practicals",
        shortTitle: "Pre-analytical variables",
        topicIds: ["cp2", "cp3", "cp4", "cp5", "cp17", "cp25", "ha42"]
      },
      {
        id: "block-3",
        number: 3,
        title: "Haematology Lab Setup, Microscopy & Blood Films",
        shortTitle: "Haematology lab setup",
        topicIds: ["ha39", "ha40", "ha41", "ha43", "ha44", "ha45", "ha47"]
      },
      {
        id: "block-4",
        number: 4,
        title: "Histology Techniques, Stains & Practical Diagnostics",
        shortTitle: "Histology & stains",
        topicIds: ["ap37", "ap38", "ha38", "ha46", "ha48", "mm10", "mm11"]
      },
      {
        id: "block-5",
        number: 5,
        title: "General Pharmacokinetics & Pharmacodynamics",
        shortTitle: "Pharmacokinetics & PD",
        topicIds: ["ph1", "ph2", "ph12", "ph13", "ph14", "ph26", "ph41", "cp21d"]
      },
      {
        id: "block-6",
        number: 6,
        title: "Toxicology, Environmental Disease & Forensic Pathology",
        shortTitle: "Toxicology & forensics",
        topicIds: ["ph9", "ph10", "ph32", "ph36", "ap7", "ap34c", "cp26b", "ph10a", "ph41e"]
      },
      {
        id: "block-7",
        number: 7,
        title: "Genetics, Metabolic Errors & Pediatric Pathology",
        shortTitle: "Genetics & pediatrics",
        topicIds: ["ap5", "ap6", "ap45", "ap34", "ap34a", "cp16b", "ha9"]
      }
    ]
  },
  {
    id: "part-2",
    eyebrow: "Part II",
    navLabel: "Immunology & Haem",
    title: "Part II: Inflammation, Immunology & Haematology",
    displayTitle: "Inflammation, immunology and haematology",
    shortTitle: "Part II · Immunology & Haem",
    accentKey: "haematology",
    iconKey: "droplet",
    blocks: [
      {
        id: "block-8",
        number: 8,
        title: "Inflammation, Hypersensitivity & Autacoids",
        shortTitle: "Inflammation & autacoids",
        topicIds: ["ap13", "ap32", "ap33", "ph8", "ph21", "ph25", "ph54", "cp21e", "ha9g"]
      },
      {
        id: "block-9",
        number: 9,
        title: "Innate/Adaptive Immunity & Lymphoid Organs",
        shortTitle: "Immunity & lymphoid organs",
        topicIds: ["ha1", "ha2", "ha23", "ha24", "ha25", "ha32", "ha35", "ha9f"]
      },
      {
        id: "block-10",
        number: 10,
        title: "Immunoglobulins, Autoimmunity & Immunopharmacology",
        shortTitle: "Autoimmunity & immuno-pharm",
        topicIds: ["ha34", "ha38a", "ha21c", "ph34", "ph39", "ph63", "mm18", "cp21f", "ph63a"]
      },
      {
        id: "block-11",
        number: 11,
        title: "Bone Marrow & Hematopoiesis Foundations",
        shortTitle: "Bone marrow & hematopoiesis",
        topicIds: ["ha15", "ha22", "ha26", "ha29", "ha30", "ha31", "ha33", "ha56b"]
      },
      {
        id: "block-12",
        number: 12,
        title: "Red Cell Biochemistry, Hemoglobin & Bilirubin",
        shortTitle: "Red cells, Hb & bilirubin",
        topicIds: ["ha16", "ha17", "ha18", "ha32a", "ha54", "ha55", "cp20"]
      },
      {
        id: "block-13",
        number: 13,
        title: "Iron Metabolism, Overload & Nutritional Anaemias",
        shortTitle: "Iron & nutritional anaemias",
        topicIds: ["ha3", "ha6", "ha7", "ha8", "ha49", "ph59", "ph61"]
      },
      {
        id: "block-14",
        number: 14,
        title: "Hemolytic Anaemias & Bone Marrow Failure",
        shortTitle: "Hemolytic anaemias & BMF",
        topicIds: ["ha9a", "ha9b", "ha19", "ha21a", "ha21b", "ha27", "ha36"]
      },
      {
        id: "block-15",
        number: 15,
        title: "Hemostasis, Coagulation & Bleeding Disorders",
        shortTitle: "Hemostasis & coagulation",
        topicIds: ["ha28a", "ha38d", "ha38e", "ha56", "ph68", "ap8", "ap26", "ap26a", "ha38f"]
      },
      {
        id: "block-16",
        number: 16,
        title: "Thrombosis, Shock & Hemodynamic Crises",
        shortTitle: "Thrombosis & shock",
        topicIds: ["ha9c", "ha28b", "ap39", "ph55", "ph57", "mm68c", "ha4"]
      },
      {
        id: "block-17",
        number: 17,
        title: "Blood Transfusion Medicine & Blood Group Serology",
        shortTitle: "Transfusion & blood groups",
        topicIds: ["ha28", "ha32b", "ha38b", "ha38c", "ha50", "ha51", "ha52"]
      },
      {
        id: "block-18",
        number: 18,
        title: "Neoplasia & Haematologic Malignancies",
        shortTitle: "Neoplasia & haem malignancies",
        topicIds: ["ha53", "ha9d", "ha9e", "ha21", "ha56a", "ap25", "ph11", "cp9c"]
      }
    ]
  },
  {
    id: "part-3",
    eyebrow: "Part III",
    navLabel: "Organ systems",
    title: "Part III: Autonomic, Cardiovascular, Renal, Endocrine & Organ Systems",
    displayTitle: "Autonomic, cardiovascular, renal, endocrine and organ systems",
    shortTitle: "Part III · Organ Systems",
    accentKey: "pharmacology",
    iconKey: "activity",
    blocks: [
      {
        id: "block-19",
        number: 19,
        title: "Autonomic Pharmacology: Cholinergics & Anaesthesia",
        shortTitle: "Cholinergics & anaesthesia",
        topicIds: ["ph4", "ph5", "ph6", "ph41c", "ph41d", "ph61a", "ph24"]
      },
      {
        id: "block-20",
        number: 20,
        title: "Autonomic Adrenergics & Cardiovascular Pharmacology",
        shortTitle: "Adrenergics & CV drugs",
        topicIds: ["ph15", "ph15a", "ph16", "ph27", "ph28", "ph30", "ph31"]
      },
      {
        id: "block-21",
        number: 21,
        title: "Cardiovascular Pathology, Lipids & Plasma Proteins",
        shortTitle: "CV pathology & lipids",
        topicIds: ["ap9", "ap10", "ap44", "cp9a", "ph73", "mm68d", "cp24", "cp21a"]
      },
      {
        id: "block-22",
        number: 22,
        title: "Fluid, Electrolytes, Acid-Base & Urinalysis",
        shortTitle: "Fluids, acid-base & urine",
        topicIds: ["cp6", "cp8", "cp9", "cp12", "cp14", "cp19", "cp23"]
      },
      {
        id: "block-23",
        number: 23,
        title: "Renal Function, Reproductive & Breast Pathology",
        shortTitle: "Renal, repro & breast",
        topicIds: ["cp13", "ph73c", "ph83", "ap29", "cp26a", "ph35", "ph41a", "ap12a", "cp24b"]
      },
      {
        id: "block-24",
        number: 24,
        title: "Endocrine Pathology, Thyroid & Pituitary/Adrenal Drugs",
        shortTitle: "Endocrine & thyroid drugs",
        topicIds: ["ap34b", "cp9b", "cp16", "ph22", "ph73b", "ph73ba", "ph73d", "cp24a"]
      },
      {
        id: "block-25",
        number: 25,
        title: "Diabetes, Water Balance & Metabolic Bone/Joint Disease",
        shortTitle: "Diabetes & bone disease",
        topicIds: ["cp15", "cp26c", "ph33", "cp18", "cp21", "ph29", "ph66", "cp21c"]
      },
      {
        id: "block-26",
        number: 26,
        title: "Hepatobiliary Pathology, LFTs & Upper GI Pathology",
        shortTitle: "Hepatobiliary & upper GI",
        topicIds: ["ph67", "ap11", "ap12", "cp22", "mm51", "ap22", "ap22a"]
      },
      {
        id: "block-27",
        number: 27,
        title: "GI Function, Oral/Salivary Pathology & GI Pharmacology",
        shortTitle: "GI function & GI drugs",
        topicIds: ["cp16a", "ph81", "ap22b", "mm5", "mm58", "mm44b", "mm44c"]
      },
      {
        id: "block-28",
        number: 28,
        title: "Pulmonary Pathology, Tuberculosis & Respiratory Drugs",
        shortTitle: "Pulmonary, TB & resp drugs",
        topicIds: ["ap18", "ap19", "ap21", "ap43", "ph51", "ph53", "ph56"]
      },
      {
        id: "block-29",
        number: 29,
        title: "ENT, Skin & Soft Tissue Pathology/Infections",
        shortTitle: "ENT, skin & soft tissue",
        topicIds: ["ap22c", "ap22d", "ph58", "ph80", "mm8", "mm25", "mm26"]
      },
      {
        id: "block-30",
        number: 30,
        title: "CNS Pathology, CSF & Neuropharmacology",
        shortTitle: "CNS pathology & neuropharm",
        topicIds: ["ap30", "ap31", "cp26", "mm68a", "ph40", "ph61b", "ph61c", "ph61d"]
      },
      {
        id: "block-31",
        number: 31,
        title: "Psychopharmacology, CNS Infections & Neurotropic Viruses",
        shortTitle: "Psychopharm & CNS viruses",
        topicIds: ["ph20", "ph41b", "ph73e", "ph84", "mm54", "mm53", "mm52", "ph73f"]
      }
    ]
  },
  {
    id: "part-4",
    eyebrow: "Part IV",
    navLabel: "Microbiology",
    title: "Part IV: Medical Microbiology & Antimicrobial Chemotherapy",
    displayTitle: "Medical microbiology and antimicrobial chemotherapy",
    shortTitle: "Part IV · Microbiology",
    accentKey: "microbiology",
    iconKey: "shield",
    blocks: [
      {
        id: "block-32",
        number: 32,
        title: "Infection Control & Bacteriology Foundations",
        shortTitle: "Infection control & bacteria",
        topicIds: ["mm1", "mm7", "mm14", "mm15", "mm16", "mm23", "mm24", "mm8d", "mm23a", "mm23b"]
      },
      {
        id: "block-33",
        number: 33,
        title: "Normal Flora, Gram-Positive Rods & Anaerobes",
        shortTitle: "Normal flora & anaerobes",
        topicIds: ["mm29", "mm31", "mm36", "mm44h", "mm8b", "mm68b", "mm68e", "mm44i", "mm44k"]
      },
      {
        id: "block-34",
        number: 34,
        title: "Enteric Gram-Negative Bacteria, UTIs & Gram-Negative Cocci",
        shortTitle: "Enteric GNB, UTIs & cocci",
        topicIds: ["mm28", "mm44d", "mm41", "mm8a", "mm34", "mm40", "mm8c"]
      },
      {
        id: "block-35",
        number: 35,
        title: "STIs, Spirochetes & Atypical/Intracellular Bacteria",
        shortTitle: "STIs, spirochetes & atypicals",
        topicIds: ["ap40", "mm30", "mm44a", "mm44e", "mm44f", "mm44g", "ap17", "mm44j", "mm44l"]
      },
      {
        id: "block-36",
        number: 36,
        title: "Mycobacteria & Antimicrobial Resistance Overview",
        shortTitle: "Mycobacteria & AMR",
        topicIds: ["ap41", "mm42", "mm44", "ph77", "mm2", "mm3", "mm48"]
      },
      {
        id: "block-37",
        number: 37,
        title: "Antibacterial Pharmacology & Serologic/Virologic Lab Prep",
        shortTitle: "Antibacterials & serology",
        topicIds: ["ph42", "ph45", "ph48", "mm4", "mm21", "mm9", "mm19", "ph48a"]
      },
      {
        id: "block-38",
        number: 38,
        title: "General Virology, Antivirals, HIV/AIDS & Oncogenic Viruses",
        shortTitle: "General virology & HIV",
        topicIds: ["mm45", "mm46", "ph19", "mm6", "mm61a", "ha20", "mm57", "mm45a"]
      },
      {
        id: "block-39",
        number: 39,
        title: "Specific Viral Families & Mycology Lab Prep",
        shortTitle: "Viral families & mycology lab",
        topicIds: ["mm50", "mm55", "mm56", "mm60", "mm12", "mm17", "mm63"]
      },
      {
        id: "block-40",
        number: 40,
        title: "Medical Mycology & Antifungal Pharmacology",
        shortTitle: "Mycology & antifungals",
        topicIds: ["mm64", "mm65", "mm66", "mm67", "mm68", "ph74", "mm20", "mm68f"]
      },
      {
        id: "block-41",
        number: 41,
        title: "Medical Parasitology: Malaria, Schistosomiasis & Protozoa",
        shortTitle: "Parasitology & malaria",
        topicIds: ["mm69", "mm70", "mm71", "ap35", "ap36", "ap42", "ph37", "mm71a", "mm71b", "mm71c"]
      },
      {
        id: "block-42",
        number: 42,
        title: "Antiparasitic Therapeutics",
        shortTitle: "Antiparasitic therapeutics",
        topicIds: ["ph38", "ph75", "ph76", "mm71d"]
      }
    ]
  }
];
