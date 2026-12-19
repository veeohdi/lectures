// FULL DATA EXTRACTION
const initialData = [
    {
            subject: "Anatomical Pathology",
            icon: "Microscope",
            color: "bg-blue-50 border-blue-200 text-blue-800",
            sections: [
              {
                instructor: "HOD, Dr. Amadi D.C.",
                topics: [
                  { id: 'ap1', title: "Intro to path", gdoc: "https://docs.google.com/document/d/1BbKXQBlcnq7FzrQFX_wbtG-DvKbB6ncPgyOjPRmHyiE/edit", nlm: "https://notebooklm.google.com/notebook/51e78f90-e04f-4557-ba74-da75654fc6cd", slide: "https://drive.google.com/file/d/1-7ECyV9oBQNKTjQMdtcI162-dWTBt6UY/view" },
                  { id: 'ap2', title: "Cellular injury, cellular adaptation, and cell death", gdoc: "https://docs.google.com/document/d/1fIgfyYg9Z44BmrpNc3O6XNxjZFptIbXq6ysZc8fbHpo/edit", nlm: "https://notebooklm.google.com/notebook/3b00f84c-83e7-4b73-87fa-1e7425521010", slide: "https://drive.google.com/file/d/1EXZFgNtqSGowUNyG5_OUbfO8hiEn2Xgz/view" },
                  { id: 'ap4', title: "Wound Healing", gdoc: "https://docs.google.com/document/d/136H6lk4wmKARZ2uuDPhrCOy2cGpZ0EtpiEP3c9yQKMA/edit", nlm: "https://notebooklm.google.com/notebook/e120beac-6090-4b59-85dc-e1841b6fd2ae", slide: "https://drive.google.com/file/d/1zdEiMBv7nwzNXr1OOuFgl287_DmxeOBE/view" },
                  { id: 'ap5', title: "Genetic disorders", gdoc: "https://docs.google.com/document/d/1C6tEuYnh82rgceop5WXUqdraqTUDWcmtm8FhuJrd2eE/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/426a6478-8ba5-4f3b-9ec8-6c4ed840bf70", slide: "https://drive.google.com/file/d/117SzDrQAVHAfzMfp8lNP385Zn1lw1Cao/view" },
                  { id: 'ap6', title: "Genetic disorders 2", gdoc: "https://docs.google.com/document/d/1nmJfUzEs_EDXlBxveBQHaCiP_i7N0dNlZoqqeJq6gBU/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/a7bc4f04-8f93-4f2e-a27a-bd156c137a58", slide: "https://drive.google.com/file/d/1wxDFejTJ4T6fPKq4L7VsqFSj6lcRGISV/view" },
                  { id: 'ap7', title: "Environmental and Nutritional Disease", gdoc: "https://docs.google.com/document/d/1qEzOad79ZKxjx4D7ij7rUn1eoWO30hER3ZCejQv5D8c/edit", nlm: "https://notebooklm.google.com/notebook/3e9a0b05-8f06-4b02-8f7e-bee8e8a04357", slide: "https://drive.google.com/file/d/17tQFNPtPxVQPG7fVM07iTFJoL165NXb5/view" },
                  { id: 'ap8', title: "Hemodynamic Disorders, Thromboembolism, and Shock", gdoc: "https://docs.google.com/document/d/1dpXXwAt8qJz8btkJ7FfFGsLFYoiqqFmpkz7PGTifZZ4/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/095ee2c8-4eae-47e5-885f-887284e365d3", slide: "https://drive.google.com/file/d/1wAITpBGq8Tc0G4RbaVdPl0-1fiEnKhdn/view" },
                  { id: 'ap9', title: "Cardiovascular System 1", gdoc: "https://docs.google.com/document/d/1te6NVsmORH6pJj1w14rXodXFK44i21hrRUQyhXSFvnQ/edit", nlm: "https://notebooklm.google.com/notebook/2c075600-2d64-412a-9eef-7308d40b1d91", slide: "https://drive.google.com/file/d/1n_Y7slKafbo3qHbulfIeM19TMmRmIIhO/view" },
                  { id: 'ap10', title: "Cardiovascular Pathology 2", gdoc: "https://docs.google.com/document/d/1L1XHGhjwPBbyWtILoJorcYRiMvqy-fueGfJ5CcFvNEQ/edit", nlm: "https://notebooklm.google.com/notebook/885490a0-d91b-4e86-9927-618d77bed028", slide: "https://drive.google.com/file/d/1Zu-ptUO6i6c95y0toHbtNYNsnGpvHhl_/view" },
                  { id: 'ap11', title: "Hepatobiliary System 1", gdoc: "https://docs.google.com/document/d/1RAGvaKiRffmOf1Jl75UewAEBZM0pI81gSX4GAZGjlbg/edit", nlm: "https://notebooklm.google.com/notebook/aa523d7f-a649-4332-8025-fda3637187a4", slide: "https://drive.google.com/file/d/13iYMAF_JG7aSTN5IZc03KLPk7ZD5qoq6/view" },
                  { id: 'ap12', title: "Hepatobiliary System 2", gdoc: "https://docs.google.com/document/d/1FXtkwQ7hBdxOPPcq9PnY4TzxfqYfbF1u1TcbQgeGgYQ/edit", nlm: "https://notebooklm.google.com/notebook/4d193d34-e850-444e-b488-d5d1a057b080", slide: "https://drive.google.com/file/d/1G4t0QqcMD59ZlbyMKMegXH1qJpm08TeU/view" },
                  { id: 'ap12a', title: "Pathology of the Uterus: Leiomyoma (Fibroids)", gdoc: "", nlm: "", slide: "https://drive.google.com/file/d/1QwHrHl0dafZ1leTmo8CO7ure-rKJItQC/view" },
                     // ADD NEW TOPIC RIGHT HERE:
                //{ id: 'cp11', title: "My Brand New Topic", gdoc: "https://...", nlm: "https://..." },
                ]
              },
              {
                instructor: "Dr. I. G. Nweke",
                topics: [
                  { id: 'ap13', title: "Inflammation", gdoc: "https://docs.google.com/document/d/1guHgFE4HQKnRKRU_a_birPux947pdJan_H8JSt8edTg/edit", nlm: "https://notebooklm.google.com/notebook/a9324d2c-34c9-4502-8f61-d88b072c65a3" },
                  { id: 'ap17', title: "General Pathology of Infectious Diseases", gdoc: "https://docs.google.com/document/d/1XB2Bot7GjZBggzO8OH-ouQsXpWaQYUBQh9ck7ohoRlE/edit", nlm: "https://notebooklm.google.com/notebook/49e1d422-4816-4abb-bb78-b9480281f312", slide: "https://drive.google.com/file/d/1JCk52-P1I0XIdqhmK4tthnj6boZNWrFZ/view" },
                  { id: 'ap18', title: "General Pathology of Infectious Diseases - Pulmonary Tuberculosis", gdoc: "https://docs.google.com/document/d/1KOhR-Vv5bm0F-FrR6XY-xe0B3Kt6Wr7YwH7Z-2FvBMg/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/71c0bdbd-7c9d-4a10-a486-f4ba55952c7e", slide: "https://drive.google.com/file/d/1JCk52-P1I0XIdqhmK4tthnj6boZNWrFZ/view" },
                  { id: 'ap19', title: "Pathology of the Lungs", gdoc: "https://docs.google.com/document/d/1NjYEgVD2LUXTsfb0hKRbTIoEVKvo2EZAg6bcUVdtGj0/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/df65cfb4-90e5-4629-bb55-ce0785061f75", slide: "https://drive.google.com/file/d/1X905_cMZGfjdhLPqL_3K3RJPa-NQC9VW/view" },
                  { id: 'ap21', title: "Pulmonary Infections and Tumours", gdoc: "https://docs.google.com/document/d/1XxC0qM9B5UFsTqhLKRaev4Z9OYF3MPW8x_MiXFZIDac/edit", nlm: "https://notebooklm.google.com/notebook/ab38c1a2-8ef0-4d3f-9839-fc4a3cb3dc75", slide: "https://drive.google.com/file/d/1X905_cMZGfjdhLPqL_3K3RJPa-NQC9VW/view" },
                  { id: 'ap22', title: "GIT Pathology: Esophagus, Stomach", gdoc: "https://docs.google.com/document/d/1ufxwEsG1Q7EwUopJ5SHToQwXorhgGzflcUM-_UqeywM/edit", nlm: "https://notebooklm.google.com/notebook/0412e7b6-19f1-4066-8724-99ad08b2d8fc", slide: "https://drive.google.com/file/d/18lUxTimgfcQk2Ec2fo9c-Pz8yYWL4m-i/view" },
                  { id: 'ap22a', title: "Acute appendicitis and Colonic Adenocarcinoma", gdoc: "https://docs.google.com/document/d/1MuApsKt4eDAy-xzizsWe6QbqW7OZL8f222Fjt1qZxwA/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/f36d3304-b6fd-4ee3-91c0-88c6a8e06f0a", slide: "https://drive.google.com/file/d/1YoT9S0iXhTJ3QWfhNrER34urJUtrB9jo/view" },
                  { id: 'ap22b', title: "Diseases of the salivary glands", gdoc: "https://docs.google.com/document/d/1qDjtdXH8GCyimXvx3ZSPS_d6QIYhWULjD2RMk4cW7EU/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/49e1d422-4816-4abb-bb78-b9480281f312", slide: "https://drive.google.com/file/d/1YoT9S0iXhTJ3QWfhNrER34urJUtrB9jo/view" },
                  { id: 'ap22c', title: "Non Neoplastic Lesions of the Ear, Nose and Throat", gdoc: "https://docs.google.com/document/d/10R919G7DJR72KVMB6NCcClojJSPepyQ-WmISUPBSJhQ/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/313d354c-5e24-4860-b121-7dc6171a5068", slide: "https://drive.google.com/file/d/1eq94YRjrFkX16n7szyz0Ad57YtLG22-G/view" },
                  { id: 'ap22d', title: "Inflammatory and Structural Conditions Affecting the Ear", gdoc: "https://docs.google.com/document/d/1d70JZkSHjfbA4ncKMVnYXNPzuP2DrjN27dyILX9UEsM/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/8638c70d-f45d-4623-b66d-bb67e53c2ccd", slide: "https://drive.google.com/file/d/1QwHrHl0dafZ1leTmo8CO7ure-rKJItQC/view" },
                     // ADD NEW TOPIC RIGHT HERE:
                //{ id: 'cp11', title: "My Brand New Topic", gdoc: "https://...", nlm: "https://..." },
                ]
              },
              {
                instructor: "Dr Nnadi Godfrey Ikechukwu",
                topics: [
                  { id: 'ap25', title: "Neoplasia - Neoplasm", gdoc: "https://docs.google.com/document/d/1gvEB3f4QSS9_HYwlAAAZFIdxuyB60CtlDpqSRqyfWNY/edit", nlm: "https://notebooklm.google.com/notebook/248db989-a344-491a-b290-2751557b4ae9", slide: "https://drive.google.com/file/d/1KXx7W7nm0epzlylWTS6OTrXE-QvQWwYr/view" },
                  { id: 'ap26', title: "Hemodynamics", gdoc: "https://docs.google.com/document/d/1CbU7_lAcDYwqPV7k1YSaNlKMBvSQRggx1HP-d-xMMAY/edit", nlm: "https://notebooklm.google.com/notebook/199ff529-9657-44cd-abd2-e28fdd092daf", slide: "https://drive.google.com/file/d/14RXYuTfzZxwp8BjN755pJOcQNYNWrQgT/view" },
                  { id: 'ap29', title: "Breast Pathology", gdoc: "https://docs.google.com/document/d/1UDYSxtir27lqIFBPuqg2qBMX0StgQwJuMsVgGrYoFgA/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/af98efbd-5c87-40d0-9ed2-1c669612f6a2", slide: "https://drive.google.com/file/d/1Mn13aEG-uVm9Vo9gaG5K02eRGQhbeE5x/view" },
                  { id: 'ap30', title: "CNS I", gdoc: "https://docs.google.com/document/d/1xgZbll3_gceDbR2lzorOaPN89ShpeZXb2f8p4ftfQN8/edit", nlm: "https://notebooklm.google.com/notebook/f4b7a066-ff80-4701-b932-8b88a6bd52fd", slide: "https://drive.google.com/file/d/1uU3cyjnk53OYelKkEHIbu6hlN8OIbwto/view" },
                  { id: 'ap31', title: "CNS II - Principles of CNS Tumors", gdoc: "https://docs.google.com/document/d/1z-O79WJhLoWtJ6TRX9Aerl6eUCEL-R2YLz9gADgu2Yk/edit", nlm: "https://notebooklm.google.com/notebook/0a7daea4-85b5-4719-bb48-d957a116aeb8", slide: "https://drive.google.com/file/d/1zYbgiAmHSXbZSVn3l2PwveTHwtLr54sg/view" },
                  { id: 'ap26a', title: "Hemostasis, Hemorrhagic Disorders and Thrombosis", gdoc: "", nlm: "", slide: "https://drive.google.com/file/d/1P8G81ymeL61lBEe98p3ow1ZuRVYfqfIX/view" },
                     // ADD NEW TOPIC RIGHT HERE:
                //{ id: 'cp11', title: "My Brand New Topic", gdoc: "https://...", nlm: "https://..." },
                ]
              },
              {
                instructor: "Prof. Chiemeka Michael",
                topics: [
                  { id: 'ap32', title: "Amyloidosis", gdoc: "https://docs.google.com/document/d/1-q-8_Km2cZDQ5hCmibEPB2RogUbVdF-0xdfKJfP-lFM/edit", nlm: "https://notebooklm.google.com/notebook/a5cefb66-a662-4078-a3c0-1a0786219ac1", slide: "https://drive.google.com/file/d/1xELZHMBvvUFd58MVGDRAVU0JBKaatANu/view" },
                  { id: 'ap33', title: "Introduction to Hypersensitivity Reactions", gdoc: "https://docs.google.com/document/d/18hdqdX8DZy20zcODQB7EOgbuUq8xZo7Rt7wuguc_PMI/edit", nlm: "https://notebooklm.google.com/notebook/210a2e16-8fb1-4a07-be8f-dbe11fd0c6a5", slide: "https://drive.google.com/file/d/1gLEDInJfnNUO2slgwMuCg5zMkaiu93Wb/view" },
                  { id: 'ap34', title: "Diseases of Infancy and Childhood 1", gdoc: "https://docs.google.com/document/d/1sSElVYEoWmSfT--Hj65EUKTqPP1bEHoCmzP9Fj83v4A/edit", nlm: "https://notebooklm.google.com/notebook/6218a5a1-2340-40c5-8436-0b0e8b0d6a14", slide: "https://drive.google.com/file/d/1m4v1MutA4ZWXVmn7_jvnifx3vhKkvGcy/view" },
                  { id: 'ap34a', title: "Diseases of Infancy and Childhood 2", gdoc: "https://docs.google.com/document/d/1rkWiji4F8YDwNIIjLwflMWZb4783nIBvGa337fel1c8/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/a8ba9768-636b-439b-8bc7-3380ea4f7af3", slide: "https://drive.google.com/file/d/1Tppd4el77sUYpjn92rwJI-NWpIocBai9/view" },
                  { id: 'ap34b', title: "Endocrine Pathology", gdoc: "https://docs.google.com/document/d/13e1IqxJa9hwSBhQOJZyYiQOnD-jxg8K-nhlmQQkq33s/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/ad36ca80-14e2-4c10-a1f7-5245b2796373", slide: "https://drive.google.com/file/d/1W2OCM1r47ctWoCC3onkt48dkYnZj_eQj/view" },
                  { id: 'ap34c', title: "Forensic Pathology", gdoc: "https://docs.google.com/document/d/1TTwWEF83lazfN7DO-hPYIkxfKdhOMehJc6PvyRFINm8/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/3d41a8ec-edad-4d6b-90f1-100df18540c9", slide: "https://drive.google.com/file/d/1FrHvnPjj4YqsX7N-XMMuAO9qKliPvCfA/view" },
                     // ADD NEW TOPIC RIGHT HERE:
                //{ id: 'cp11', title: "My Brand New Topic", gdoc: "https://...", nlm: "https://..." },
                ]
              },
              {
                instructor: "Presentation Topics (Anatomical Pathology)",
                topics: [
                  { id: 'ap35', title: "Malaria - Group 7", gdoc: "https://docs.google.com/document/d/1MPnKnLdSkYIC85IcVE4OflY-STPpKgNqIqyMN2kW7z4/edit", nlm: "https://notebooklm.google.com/notebook/3869bc7c-6a41-44c9-b371-3965830b7a4f", slide: "https://drive.google.com/file/d/1vYwZzL6iVg0AKd_gkd78x12-8JPD-qqT/view" },
                  { id: 'ap36', title: "Schistosomiasis - Group 5", gdoc: "https://docs.google.com/document/d/131IkCIdYUvlgmfdoVRwc9ZQKiImgupOnAvNwdWNToYs/edit", nlm: "https://notebooklm.google.com/notebook/18789746-af1e-47eb-9c0a-1beaed5899c7", slide: "https://drive.google.com/file/d/1S6AJdK5YjWr-GJyiYKINctJ80oJNPqf5/view" },
                  { id: 'ap37', title: "Tissue Processing - Group 11", gdoc: "https://docs.google.com/document/d/1oovnZ2OrYg6tWC_OkZ0RxZje0VwVk3KcyqJHufr3rVA/edit", nlm: "", slide: "https://drive.google.com/file/d/1WyRy-25YFL4v6Nnl2SKG3RkORHuENF6f/view" },
                  { id: 'ap38', title: "Special Techniques in Histopathology - Group 6", gdoc: "https://docs.google.com/document/d/1DNPkIjND6R4ynq0ZGccViWFoV4tiEJzW4lvYWIp0lAk/edit", nlm: "https://notebooklm.google.com/notebook/204a3feb-4e8f-46fe-9478-5262ed3a97a0", slide: "https://drive.google.com/file/d/1olHHbnbSew0KLNCZCT2VB3AhkulEH2UU/view" },
                  { id: 'ap39', title: "Pathology of Shock - Group 3", gdoc: "https://docs.google.com/document/d/1o9GScPpbQKYk-1dB5Epb0J5ZJmNZcATRTiEe0Do7Lmc/edit", nlm: "https://notebooklm.google.com/notebook/0b4c38e4-74f3-49a6-9374-63d80bcd2c99", slide: "https://drive.google.com/file/d/1GJJbUu8iafePvgJRT6PS6Keqtjx0AH4B/view" },
                  { id: 'ap40', title: "Pathology of Syphilis - Group 8", gdoc: "https://docs.google.com/document/d/1ErciImobjimwU1fWuTb7M4nEceCuN6mgPbAUSsFqSFA/edit", nlm: "https://notebooklm.google.com/notebook/a548cad0-4a48-4970-b584-a4afeaec26e5", slide: "https://drive.google.com/file/d/1Oaer84kegH-Y1P19Il0Quby3I-M2r-zx/view" },
                  { id: 'ap41', title: "Pathology of Leprosy - Group 9", gdoc: "https://docs.google.com/document/d/1C7jgJj1lk19gJnIwYnmeRTigHgyGFCf13X04hMfM9IM/edit", nlm: "https://notebooklm.google.com/notebook/b3d00f05-fec1-4d6e-9a29-4555a06cf800", slide: "https://drive.google.com/file/d/1mvWfwwh690PBZOSOthwkY1feLFTtW19x/view" },
                  { id: 'ap42', title: "Pathology of Amoebiasis - Group 2", gdoc: "https://docs.google.com/document/d/1wpPKPxEdHnJ2tn2Gz1kpFkTQDCA1i4QGf7CKlO79PA4/edit", nlm: "https://notebooklm.google.com/notebook/f491b235-f0f1-4a73-9718-4403f5d82fcf", slide: "https://drive.google.com/file/d/1gjXUsp0W5oQAFLm5xvVbjhxAoTliCKo8/view" },
                  { id: 'ap43', title: "Pathology of Tuberculosis - Group 10", gdoc: "https://docs.google.com/document/d/1zC06osFhtzb5aLKW7xlQN0ccHrq_pSTQJDdFL0NKEoo/edit", nlm: "https://notebooklm.google.com/notebook/7294b6fc-299b-4576-a7e5-1b327c2bacf4", slide: "https://drive.google.com/file/d/1zWaFvy0e_DFBavGf-Mw1ATrUP2HUsMR7/view" },
                  { id: 'ap44', title: "Pathology of Hypertensive Cardiovascular Diseases - Group 1", gdoc: "https://docs.google.com/document/d/1Sep0_A1pDdTmV_t4lqbraKLiAqk2jGWfLwyYFDGRdO8/edit", nlm: "https://notebooklm.google.com/notebook/abdbd592-8415-42d8-bc7a-ec4a55f3ba59", slide: "https://drive.google.com/file/d/1EMO84dd3etq8XrSoslKzAg_SKfTWpPZg/view" },
                  { id: 'ap45', title: "Pathology of Single Gene Disorders - Group 4", gdoc: "https://docs.google.com/document/d/16LLCVaS-VY2SYF4D3Whlh3SpJ7H6D51c-oT5ndVJhLY/edit", nlm: "https://notebooklm.google.com/notebook/22a11f13-3fb5-429f-a2de-a48b27b940fe", slide: "https://drive.google.com/file/d/1-6-hE_b74fivjp_TQbMVkbQ1zesySxIq/view" },
                     // ADD NEW TOPIC RIGHT HERE:
                //{ id: 'cp11', title: "My Brand New Topic", gdoc: "https://...", nlm: "https://..." },
                ]
              }
            ]
          },
    {
            subject: "Chemical Pathology",
            icon: "Beaker",
            color: "bg-amber-50 border-amber-200 text-amber-800",
            sections: [
              {
                instructor: "HOD Dr. Chibuzor A.",
                topics: [
                  { id: 'cp1', title: "Introduction to Chemical Pathology", gdoc: "https://docs.google.com/document/d/1YwZgwaOFawra7A9lkTKTdhal6EZRiEQC1S9rz7T10EI/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/e45d4c80-35bb-4971-9db4-54714b361686" },
                  { id: 'cp2', title: "Specimen Handling and Pre-analytical Variables", gdoc: "https://docs.google.com/document/d/118Bcz1AOWOsp25Tm7iuwjWfsKWzBODPllZk8IfknT-Y/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/7650997e-a587-479f-b810-4e578580e842", slide: "https://drive.google.com/file/d/1btmgy-WwuZPpNVeyPdBj2zCit45NCs1q/view" },
                  { id: 'cp3', title: "Non-Controllable Variables & Biological Rhythm", gdoc: "https://docs.google.com/document/d/1DL3zKs9FjE0MC5EttatHqiCCYe7ilQJdjhCMq8Tu6Rk/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/9393f142-d356-4544-b269-0a5614d04d17", slide: "https://drive.google.com/file/d/1btmgy-WwuZPpNVeyPdBj2zCit45NCs1q/view" },
                  { id: 'cp4', title: "Specimen Collection, Sources & Error", gdoc: "https://docs.google.com/document/d/1l5nNo4ziVquZ3YOR0qg_-QxJRBGsOrw9fMrMsOYbZx8/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/299ddaad-d0e0-484b-bc7c-9b2bf2cc63dc", slide: "https://drive.google.com/file/d/1btmgy-WwuZPpNVeyPdBj2zCit45NCs1q/view" },
                  { id: 'cp5', title: "Presentation on Instrumentation: Analytical Instrumentation in Chemical Pathology Laboratory", gdoc: "https://docs.google.com/document/d/1YPEIWTmBAMCs8-gJfZj7Vt0LcoK5C7eI-SOalvYeRvU/edit", nlm: "https://notebooklm.google.com/notebook/9361dab0-d1ef-45e9-b554-9ce7b4d0b450", slide: "https://drive.google.com/file/d/15B1aVoP9vmQ5dFyYn5V-pfwieiKd7ngn/view" },
                  { id: 'cp6', title: "Potassium Homeostasis", gdoc: "https://docs.google.com/document/d/1yjaxk_gx0NEPLWKvTc0Fs_OvCBD2Gm4tAIzE6znT7SA/edit", nlm: "https://notebooklm.google.com/notebook/67fea190-8b0a-4b4c-ae2a-e732a7e274b4" },
                  { id: 'cp8', title: "Urinalysis", gdoc: "https://docs.google.com/document/d/1UlyntXi_Evp3n8f1kA-rdVUqeIY8K3JIUc8P_nbZZRo/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/508bb26a-1dd0-4574-8820-13c6bf14c15b", slide: "https://drive.google.com/file/d/1KciE4eZLXletlv_pNUKLeWro_EkInTHb/view" },
                  { id: 'cp9', title: "Chemical and Microscopic Examination of Urine", gdoc: "https://docs.google.com/document/d/1oxmMFBAGlMsaAutgbBamAo7XuOHd4XkXV33WMtgLVVY/edit?usp=sharing", nlm: "", slide: "https://drive.google.com/file/d/1tYLeCBA8EeEKTa8JwKSPQ6TecIDG-WgS/view" },
                  { id: 'cp9a', title: "Lipids", gdoc: "https://docs.google.com/document/d/1o89h0sJKEKjdKJk-A5_19c3MJJTuhmLHT7bmkgnun34/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/80654b94-151e-445c-abb4-900344ee0f00", slide: "https://drive.google.com/file/d/1SszEBhh5M6SxDFRCC3IenrJ5l0Lzz_Lc/view" },
                  { id: 'cp9b', title: "Endocrinology", gdoc: "https://docs.google.com/document/d/19jR9U_lBQIAhs_u22WXmGzII5mCQ1RKCItdPdsccjcI/edit?usp=sharing", nlm: "", slide: "https://drive.google.com/file/d/1jL0NcDnZHK0-aYmB50_5q17indKKTymi/view" },
                  { id: 'cp9c', title: "Tumour Markers", gdoc: "", nlm: "", slide: "https://drive.google.com/file/d/1HBxSImWXfuvIIbPQ2pikr3agU4mKcm9b/view" },
                    
                     // ADD NEW TOPIC RIGHT HERE:
                //{ id: 'cp11', title: "My Brand New Topic", gdoc: "https://...", nlm: "https://..." },
                ]
              },
              {
                instructor: "Dr. John Ohiri",
                topics: [
                  { id: 'cp11', title: "Laboratory Safety, S.I. Units and Reference Ranges", gdoc: "https://docs.google.com/document/d/1pS-N71Plz_MERmWtHVDNw4eFVcj7GYgW7c_rGcoFcW8/edit", nlm: "https://notebooklm.google.com/notebook/ab3ccde6-26b8-49ee-b1a8-f025af3fbdcd", slide: "https://drive.google.com/file/d/16naGtjpgylYR8mAoQD4edo5WmYZhCxm5/view" },
                  { id: 'cp12', title: "Fluid and Electrolyte Balance", gdoc: "https://docs.google.com/document/d/19GgYSthUwA7tR33zABWVeIJd9-XhSz6zs3gTPy17DLg/edit", nlm: "https://notebooklm.google.com/notebook/f139fcb2-b0a4-4f6b-9e61-194d0d051584", slide: "https://drive.google.com/file/d/1JdzmmMr9bDcE9ZfCnu-kUcenh4pXSR8t/view" },
                  { id: 'cp13', title: "The Kidney Function Tests (KFT)", gdoc: "https://docs.google.com/document/d/1tugBkBd3N1kb2VWVnAlSfD8K1HuhF8YzvcAPSNrdGJ0/edit", nlm: "https://notebooklm.google.com/notebook/c985558c-435b-44a5-8489-e29edaf388b9", slide: "https://drive.google.com/file/d/1vjPNmjEbh-S5YSoaO_C7VyOfXlVltkFS/view" },
                  { id: 'cp14', title: "Acid - Base balance", gdoc: "https://docs.google.com/document/d/1-cNYpr1ZBZk0UBKp7tUpgbxQfVLq3DZg6ETMJE7dEA4/edit", nlm: "https://notebooklm.google.com/notebook/baa484c0-3231-416c-9b1c-688a2548ede6", slide: "https://drive.google.com/file/d/1ybmhcv3eUESDfpmHZDB-DiTWdsVBLD25/view" },
                  { id: 'cp15', title: "Diabetes", gdoc: "https://docs.google.com/document/d/14RkjdKHiYLDdkl2czTc2LOgupNQQwrPmegXmW8nrg0A/edit", nlm: "https://notebooklm.google.com/notebook/096bb51b-3b80-47e9-8f53-d03f7621f388", slide: "https://drive.google.com/file/d/14zYsqZ18bOc0Y1RlrTH0E8cmCvUxu5dO/view" },
                  { id: 'cp16', title: "Thyroid Function", gdoc: "https://docs.google.com/document/d/1t88soCqhaqKoKKDd-bjmFb0UJKoZ2qt4t_zWLzmmBMw/edit", nlm: "https://notebooklm.google.com/notebook/f807c54c-398e-4789-b719-1cc4dbfb921d", slide: "https://drive.google.com/file/d/1YIKweaO7PyKKYtlcTHW9XjoFF1V6rg0X/view" },
                  { id: 'cp16a', title: "Gastric Function, Pancreatic Function and Malabsorption syndromes", gdoc: "https://docs.google.com/document/d/10oM44Bn-kYOZOMygNdUChFVAiDbutxf0vyjhIn84DVQ/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/c8abdec3-ecb8-468b-a61b-6cf8d11e0093", slide: "https://drive.google.com/file/d/1_4CwuaxrWGfQVy-3ChnBgjRB03v-b9Xt/view" },
                  { id: 'cp16b', title: "Porphyrias", gdoc: "https://docs.google.com/document/d/1GMst7vm6oZ2bVBe72y4huBrFyUx7m-WY_w-ZubwjXX0/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/0af95cc2-1a97-449f-8f83-404c878dd1fd", slide: "https://drive.google.com/file/d/1AX7VfPNyxhkObMH1w_WPDg41SljwZe53/view" },
                     // ADD NEW TOPIC RIGHT HERE:
                //{ id: 'cp11', title: "My Brand New Topic", gdoc: "https://...", nlm: "https://..." },
                ]
              },
              {
                instructor: "Mr. Obinna Nwabueze",
                topics: [
                  { id: 'cp17', title: "Introduction to Chemical Pathology Practicals, Different types of body fluids, Methods of Collection", gdoc: "", nlm: "" },
                     // ADD NEW TOPIC RIGHT HERE:
                //{ id: 'cp11', title: "My Brand New Topic", gdoc: "https://...", nlm: "https://..." },
                ]
              },
              {
                instructor: "Dr Okwara E. Chidiebere",
                topics: [
                  { id: 'cp18', title: "Metabolic Bone Disease", gdoc: "https://docs.google.com/document/d/1WYKbPUpznldjHXkbAodlGdwc3u62AvXvAn1QDuIkJGY/edit", nlm: "https://notebooklm.google.com/notebook/8e5a87b8-c30b-4134-83b2-495c6e2e96b6", slide: "https://drive.google.com/file/d/1BIrFYT-fRzYUE6WvyZLmAqDdRaE2wt-A/view" },
                  { id: 'cp19', title: "Renal Tubular Acidosis", gdoc: "https://docs.google.com/document/d/1M-Gfb8HFDyPU3YqFEEEf0MVGmaEwaEyoGvoPTdJBUmg/edit", nlm: "https://notebooklm.google.com/notebook/a34f1834-8754-427e-9f16-ec99455f878f", slide: "https://drive.google.com/file/d/1UvkQbffY7_xVGd5pvkVnEaOIyZQF2Oau/view" },
                  { id: 'cp20', title: "Bilirubin Metabolism", gdoc: "https://docs.google.com/document/d/1sff8ICVo-FLhneaeHSOkgjByZy9bDeO2nUBi080xSts/edit", nlm: "https://notebooklm.google.com/notebook/9dc1aa65-5e80-4662-b627-ad89d636bcb7", slide: "https://drive.google.com/file/d/1jV7VfNU7eONt50wiNzFMoD3o0SrLb_E9/view" },
                  { id: 'cp21', title: "Hyperuricaemia & Gout", gdoc: "https://docs.google.com/document/d/14AXjCEPbFeu5rBc_8gO4R0Udep4jr6-8l6jektw_QQ4/edit", nlm: "https://notebooklm.google.com/notebook/5e1b86e7-c520-4f54-9ba4-409dfc04fdd9", slide: "https://drive.google.com/file/d/1BxFGfBgSLAu_UeXqT1yjve0KqNkzkzh1/view" },
                  { id: 'cp21a', title: "Chemical Pathology of Hypertension", gdoc: "", nlm: "", slide: "https://drive.google.com/file/d/1YgCFSFj66zXhDZUidcyGY2tkwGgy2JPW/view" },
                  { id: 'cp21b', title: "Enzymes in Clinical Diagnosis", gdoc: "", nlm: "", slide: "https://drive.google.com/file/d/1e9xvJnCqEFvmTqRkTd7o50Azf9wkmGoa/view" },
                  { id: 'cp21c', title: "Metabolic Syndrome", gdoc: "", nlm: "", slide: "https://drive.google.com/file/d/1a6ZmQLXA_-8Rbi5wOKNFmtO1GSqtNcT5/view" },
                  { id: 'cp21d', title: "Therapeutic Drug Monitoring (TDM)", gdoc: "", nlm: "", slide: "https://drive.google.com/file/d/1oZJqi054xyIFnrnE2pUkJk3txnDxb_UH/view" },
                  { id: 'cp21e', title: "Hypersensitivity Reactions", gdoc: "", nlm: "", slide: "https://drive.google.com/file/d/1NbkI1n_aGEgCqzrBtIasoUy5kHgmD2UB/view" },
                  { id: 'cp21f', title: "Humoral Immune Response", gdoc: "", nlm: "", slide: "https://drive.google.com/file/d/1E_iFmMlBhVV1Is1CexK-xqkeSRDUJsxr/view" },
                     // ADD NEW TOPIC RIGHT HERE:
                //{ id: 'cp11', title: "My Brand New Topic", gdoc: "https://...", nlm: "https://..." },
                ]
              },
              {
                instructor: "Dr. Nwadinigwe Fortune",
                topics: [
                  { id: 'cp22', title: "Liver Function Tests", gdoc: "https://docs.google.com/document/d/1v93mdSMgYlh4j1P4ic0YyuzCF9pnseRJFC23pH5dPPA/edit", nlm: "https://notebooklm.google.com/notebook/a40c7e00-0be0-4055-b456-89d70ffb2bab", slide: "https://drive.google.com/file/d/1W_uyZs-zwrnnPY1I5sHIwQDJW-MMNJqg/view" },
                  { id: 'cp23', title: "Magnesium Metabolism", gdoc: "https://docs.google.com/document/d/1y8qDUOCQvjf6LmNloRP_nSEIzArFGIiRGmbDQsBqWzA/edit", nlm: "https://notebooklm.google.com/notebook/1a1c7028-d83a-458a-b0f2-a3a7caa298b3", slide: "https://drive.google.com/file/d/13RP25_U7-yadkdjwWS34YFOIzVJNkHBN/view" },
                  { id: 'cp24', title: "Plasma Proteins and its Disorders", gdoc: "https://docs.google.com/document/d/15b9b5nBtGVpJOjizqB0L8OL5wcq32Vg9iVcAFTzv1O4/edit", nlm: "https://notebooklm.google.com/notebook/593707fb-2a09-4855-ae7d-83e4ddaf12d9", slide: "https://drive.google.com/file/d/1ux3hSfKpRRfTUzFqhEsU7QKoGnPgIwEj/view" },
                  { id: 'cp24a', title: "Adrenal Gland", gdoc: "", nlm: "", slide: "https://drive.google.com/file/d/1fy95IfWRH7SG7MBljNo2vLFi5cgKsA1E/view" },
                  { id: 'cp24b', title: "Biochemical Changes in Pregnancy", gdoc: "", nlm: "", slide: "https://drive.google.com/file/d/1wQ0F3bg8cc82kUvE_BaN9W78Pgg0Etk7/view" },
                     // ADD NEW TOPIC RIGHT HERE:
                //{ id: 'cp11', title: "My Brand New Topic", gdoc: "https://...", nlm: "https://..." },
                ]
              },
              {
                instructor: "Dr. Udeji Venus Chinyere",
                topics: [
                  { id: 'cp25', title: "Point of Care Testing and Application", gdoc: "https://docs.google.com/document/d/1YDDE6u5bTCCI1ODGpQg1Y9E6irGQj0zE1FIVnVTCTEk/edit", nlm: "https://notebooklm.google.com/notebook/c8844f4c-b18a-4ee0-8597-0c63c424f0b3" },
                  { id: 'cp26', title: "Cerebrospinal Fluid (CSF) in Health and Diseases", gdoc: "https://docs.google.com/document/d/1h4dVSsEhjBrTKetU3w9dSyTrID4GSfzAi6rC0zsgsWA/edit", nlm: "https://notebooklm.google.com/notebook/414da67d-72cb-47ef-90a9-6fa5395f5dfc", slide: "https://drive.google.com/file/d/1PsgxMITymGEJPtSvLsts_FDj5n2kcx2K/view" },
                  { id: 'cp26a', title: "Diagnosis of Pregnancy & Assessment of Foetal and Placental Integrity", gdoc: "https://docs.google.com/document/d/1FykPqcfOFUPu-upwjM5ygeFtVZOnL-HkY_SDYBuBEtg/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/e0835bca-b521-4c14-a4f3-30f4afd544c1", slide: "https://drive.google.com/file/d/1OT3coxZQNaqFSED4Zyku001Wpp1tmfik/view" },
                  { id: 'cp26b', title: "Disorders of Trace Elements and Major Minerals", gdoc: "https://docs.google.com/document/d/1R_FhZvWQdlq_cKi92J03eArPXiY2gNEwq5qs5jG2dc0/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/a5ff95df-7c18-4af4-b92b-9a00d8e9b46a", slide: "https://drive.google.com/file/d/1BJvYKj8O-dWjx7KO-Cfkt_Kio_bdAHGp/view" },
                  { id: 'cp26c', title: "Diabetes Insipidus", gdoc: "https://docs.google.com/document/d/1RMS1swt7QjVvsk3a9zMVKEB-X_KidBKPWDRtvPRvD5w/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/43276ba9-26bf-4481-b325-b87370b97239", slide: "https://drive.google.com/file/d/1Z-xTSA8vJcJJZZyfdCo50tmF-lcLCenU/view" },
                    // ADD NEW TOPIC RIGHT HERE:
                //{ id: 'cp11', title: "My Brand New Topic", gdoc: "https://...", nlm: "https://..." },
                ]
              }
            ]
          },
    {
            subject: "Haematology",
            icon: "Droplet",
            color: "bg-red-50 border-red-200 text-red-800",
            sections: [
              {
                instructor: "Dr. Opara HOD",
                topics: [
                  { id: 'ha1', title: "Introduction to Immunology, Lymph node Structure and Immune Function Overview", gdoc: "https://docs.google.com/document/d/1AMSzFe2kXiYuEuEBw6_ZN-BgqX2NR4edHSahm11Z7i0/edit", nlm: "https://notebooklm.google.com/notebook/f5ada1dd-0539-4eff-a5c0-fe69947e14e5", slide: "https://drive.google.com/file/d/1f6v9D8L4BbQtIdfM1mPai3qibO5JhN5K/view" },
                  { id: 'ha2', title: "Lymphopoiesis and Types of Lymphocytes", gdoc: "https://docs.google.com/document/d/1nAurg0lPqG-G_lTe8fZjibz9vtTibNAFIUIJMh3ZWxE/edit?usp=sharing", nlm: "", slide: "" },
                  { id: 'ha3', title: "Anemia: Definition, Classification, Assessment, Physiologic Adaptations", gdoc: "https://docs.google.com/document/d/1iNlbuJpq-uaI6_kZCIaIFsKrPFo2dt7Gpev3xFLTtk4/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/b8172c22-537d-4fcd-ae2c-1091f05a3dbd", slide: "https://drive.google.com/file/d/13g0YaAeXCo7gtk3AIr6_g42wXUaNOZuI/view" },
                  { id: 'ha4', title: "Benign Disorders of WBC's", gdoc: "", nlm: "" },
                  { id: 'ha6', title: "Iron Metabolism", gdoc: "https://docs.google.com/document/d/1A3drOW34eLhmFYPpxT7m2d9bcZBfEHKMIcvj7_oud_U/edit", nlm: "https://notebooklm.google.com/notebook/b8e6176a-49ee-4c23-ac04-32052d90fc8e", slide: "https://drive.google.com/file/d/1giWHsm0Jo4kNYtWTG5PGCAQKpm3QGVjS/view" },
                  { id: 'ha7', title: "Iron Deficiency Anaemia - IDA", gdoc: "https://docs.google.com/document/d/1F6LEMeDIgZnKAhSE8WoonPnOnGX06Qd9_F7puwCabfI/edit", nlm: "https://notebooklm.google.com/notebook/0eb29b93-48a8-4cd9-89c7-900cc8a105f5", slide: "https://drive.google.com/file/d/1X_GSpX68Vnl430zLtvPwQ7BxsbTRSwo-/view" },
                  { id: 'ha8', title: "Iron Overload", gdoc: "https://docs.google.com/document/d/1gPzfDj8pCyshT_or0-G3jjHUYWGRvHrWE5dyvob88Cg/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/972e796a-bd65-4202-9911-2303ee1e262b", slide: "https://drive.google.com/file/d/1rKmvdP205NYBHn8YuTjz0OB0ErwoDCRi/view" },
                  { id: 'ha9', title: "Thalassemia", gdoc: "https://docs.google.com/document/d/1s-y2mViUpVq6KivCC0922YQYnKzIGpkiQ75R4Qvjw3w/edit", nlm: "https://notebooklm.google.com/notebook/a8156cec-faba-4b42-87bc-ba590f6f9b2f", slide: "https://drive.google.com/file/d/1URZ3fVFhrFtUDKE--n9ykgBQyFgBD3YB/view" },
                  { id: 'ha9a', title: "Hemolytic disease of the newborn", gdoc: "https://docs.google.com/document/d/1amjZ8WGe6393ZUfsS4p93mdD5h0hdhHr9Foy4d39wak/edit", nlm: "https://notebooklm.google.com/notebook/815ec2df-e95a-41a8-afec-812f29dcc39b", slide: "https://drive.google.com/file/d/1N2B3x4DrhTy6BZH_ED5EjwJLPprEsY39/view" },
                  { id: 'ha9b', title: "Acute Blood Loss and Massive Haemorrhage", gdoc: "", nlm: "" },
                  { id: 'ha9c', title: "Thrombosis", gdoc: "https://docs.google.com/document/d/1AVY0z6CFQEIbZPjBjL2Qv4IdTyVgX5F3irh0OxyG2z0/edit", nlm: "https://notebooklm.google.com/notebook/57e12532-adae-49cc-be9a-7ecf3f1b6183", slide: "https://drive.google.com/file/d/1zTzaDEe_Sm9H85aTbnkZtelD5gTUNNk7/view" },
                  { id: 'ha9d', title: "Tumour Markers in Haematological Malignancies", gdoc: "https://docs.google.com/document/d/1IndAsyPZKQDDgwkxI1L10Oo3XnV5bqGCxRuj1wRV5v8/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/0c3e715e-8d95-46e1-80f2-30677a047aa1", slide: "https://drive.google.com/file/d/14QrCGPSHFbkw1cLA7GkFa9D8l8OIJCpa/view" },
                  { id: 'ha9e', title: "Chemotherapy in Immunological Malignancies", gdoc: "https://docs.google.com/document/d/1ygJmXfegZERkRw62XsQ73lAC3mZejYfOJHQyx8nDGFg/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/a6952a03-dd33-4569-bfab-db5acdb26473", slide: "https://drive.google.com/file/d/1iN7TnpUUMq4YSbuFuSG8pMPHph_MfwDj/view" },
                  { id: 'ha9f', title: "The Thymus", gdoc: "", nlm: "", slide: "https://drive.google.com/file/d/1a-TTXdw5hARkfn5fqAch0zFpR0cnzoNe/view" },
                  { id: 'ha9g', title: "Hypersensitivity Reactions", gdoc: "", nlm: "", slide: "https://drive.google.com/file/d/1Ccukf40N_yUuc--P5ia31g8j4Z7ljNIz/view" },
                     // ADD NEW TOPIC RIGHT HERE:
                //{ id: 'cp11', title: "My Brand New Topic", gdoc: "https://...", nlm: "https://..." },
                ]
              },
              {
                instructor: "Dr. Malachi Iheanacho",
                topics: [
                  { id: 'ha14', title: "Introduction to Hematology and Overview of Hemopoiesis", gdoc: "https://docs.google.com/document/d/1cq3jLGOIDn0g89Rq-gA1GUtaiFJBSiSzUxGt99V_WT8/edit", nlm: "https://notebooklm.google.com/notebook/976f8a08-2cfe-4443-a699-70e4483b5ac6", slide: "https://drive.google.com/file/d/16rA9yRqZINvi4SG1VihFgYzEJTZMp0qb/view" },
                  { id: 'ha15', title: "Bone Marrow Microenvironment", gdoc: "https://docs.google.com/document/d/1lwkGRa-VWc-P5UTrjRLZ9WX7W5olPlvMAhjVWCpvJxQ/edit", nlm: "https://notebooklm.google.com/notebook/599fed2b-f1b7-4623-a9a2-8fb33f9d52f6", slide: "https://drive.google.com/file/d/1DUkBWyDLRp-RAjk1a226Jt-Mfd2R4r1C/view" },
                  { id: 'ha16', title: "Introduction to RBC Biochemistry", gdoc: "https://docs.google.com/document/d/1EzbGQanbjJqnI5uI0IJH3b7w_Es3bGPyBKHPpzukKHw/edit", nlm: "https://notebooklm.google.com/notebook/b15d6491-a88e-4ea8-8dfd-7f75f14ab251", slide: "https://drive.google.com/file/d/1gozoUBGb0c1FtHkIyNZ4g5WXpryk_tMp/view" },
                  { id: 'ha17', title: "Red Cell Membrane", gdoc: "https://docs.google.com/document/d/1LsSjIIdJcWPBynCcpTrp-QR8OGe8vFJC4FuFRYbN3pM/edit", nlm: "https://notebooklm.google.com/notebook/1334a88f-f40c-46a9-8353-6c88fa42c0e3", slide: "https://drive.google.com/file/d/1bL-jE_j-hGdL13ZbqhA-zdc-9oz4se8z/view" },
                  { id: 'ha18', title: "Hemoglobin Synthesis", gdoc: "https://docs.google.com/document/d/1FzwlfGcsFrWGeObzFXt746iuJVgB56Ri_Mv_QYxFVts/edit", nlm: "https://notebooklm.google.com/notebook/0b8435ce-0224-4ab7-80e7-b58fdf1eb6e9", slide: "https://drive.google.com/file/d/1hT3dHyFJsLnkJEU-NyiOUentSEWYqo9g/view" },
                  { id: 'ha19', title: "Immune Hemolytic Anemias", gdoc: "", nlm: "", slide: "https://drive.google.com/file/d/1XXgBdrNplGNIMdaLZ6JWbVntcNoR1o2o/view" },
                  { id: 'ha20', title: "Immunology of HIV/AIDS", gdoc: "", nlm: "" },
                  { id: 'ha21', title: "Acute and Chronic Leukemias", gdoc: "https://docs.google.com/document/d/1b_aYf3lnT8rd7zURqS1nOdYdrq1fIwYTFwjlwjdHzpw/edit", nlm: "https://notebooklm.google.com/notebook/6cd18b4e-70c6-4504-84a3-5450695993c9", slide: "https://drive.google.com/file/d/1XpV2S2dv6I0BzBJDzUwvBRXGu9fA3UH4/view" },
                  { id: 'ha21a', title: "Paroxysmal Nocturnal Hemoglobinuria (Bone Marrow Failure)", gdoc: "https://docs.google.com/document/d/1o1on_vdMbqU9tzgaBlAw1qt9bCCFuqoRPqUypgluNWE/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/164546cc-bbd0-4376-8b26-f3974c085018", slide: "https://drive.google.com/file/d/1E2VUwCMQSM5oKLJkV34vjEx0OdQQ7-TZ/view" },
                  { id: 'ha21b', title: "Aplastic Anaemia (Bone Marrow Failure)", gdoc: "https://docs.google.com/document/d/1z7iEt0hpRpsvjZr2WeZwOoGFRsGZYJ7qv7XX9eugEfI/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/b91ba363-a020-401b-81b0-8d6dad9e9aa6", slide: "https://drive.google.com/file/d/1DmdeiLSnZJ7RzIe-oFgQQPsLYCjPU7rx/view" },
                  { id: 'ha21c', title: "Systemic Lupus Erythematosus (SLE)", gdoc: "https://docs.google.com/document/d/1eNKp-Fwbnur2jDQrPB_FO8M78QNKc7X6dwBJKpZzNCI/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/9ba1150d-f5e0-4070-bd1e-f6e75e51368c", slide: "https://drive.google.com/file/d/1-U9W8NSwMLYN2fa-dM30u1dH-Fg38IXD/view" },
                     // ADD NEW TOPIC RIGHT HERE:
                //{ id: 'cp11', title: "My Brand New Topic", gdoc: "https://...", nlm: "https://..." },
                ]
              },
              {
                instructor: "Ms. Nnenna Uguru Kalus",
                topics: [
                  { id: 'ha22', title: "Anatomy and Physiology of the Bone Marrow", gdoc: "https://docs.google.com/document/d/1BYa3-9PvHrUFZz_NWlPNzAY1Hey7pifeLoWG_XWuOac/edit", nlm: "https://notebooklm.google.com/notebook/818e5208-6958-48ff-9aba-5ab824f9c89c", slide: "https://drive.google.com/file/d/13uf_nxWFO8SDTX_BirXQ90sTOHa-pNTc/view" },
                  { id: 'ha23', title: "Spleen: Structure and Function", gdoc: "https://docs.google.com/document/d/1pRlavzqwD-n4kzWe_sqfauY5nCpb76HniXpLeGYT5_I/edit", nlm: "https://notebooklm.google.com/notebook/54685abf-5f60-4bb6-8fed-d98a7b25dbd1", slide: "https://drive.google.com/file/d/1u34lMLfKsdONHnHwM34YvIZmtjDA6VWY/view" },
                  { id: 'ha24', title: "Innate and Adaptive Immunity", gdoc: "https://docs.google.com/document/d/14DB1bc4iyYqDqkbMIE9VXWEeTIVw7XaQDc4lOHD5rlo/edit", nlm: "https://notebooklm.google.com/notebook/91bc799c-62d1-45c3-a023-03d3e7f3c6ca", slide: "https://drive.google.com/file/d/11CcCt5qV_ci-6s6UzvrXl4rmTOEj8Fbw/view" },
                  { id: 'ha25', title: "Immune Tolerance", gdoc: "https://docs.google.com/document/d/1xBr2KpYTFro9wNZaHUpPYeijDWh9Ve6eEQbTtfjP10k/edit", nlm: "https://notebooklm.google.com/notebook/b5e21a54-4fd5-486f-af0b-07b9c844fd78", slide: "https://drive.google.com/file/d/1VlQ4rArcchqECPQcOh80nU1o-opsTfYp/view" },
                  { id: 'ha26', title: "WBC Physiology: Granulocytes, Monocytes, and Lymphocytes", gdoc: "https://docs.google.com/document/d/1WcapBAMvEhw270ZBO_Gk-_3pJzjYMztwSIjkKgENKKw/edit", nlm: "https://notebooklm.google.com/notebook/ec33dba5-e479-4105-b2fe-a37f7252e46b", slide: "https://drive.google.com/file/d/1xsw86qHdzKcECxCJGkfkjESOLHaygaZi/view" },
                  { id: 'ha27', title: "Haemolytic Anemia", gdoc: "https://docs.google.com/document/d/1KkZQfdyqflXCs-8HuqtWIr_N7q72F2EhGKvCmcEuqro/edit", nlm: "https://notebooklm.google.com/notebook/21b80f98-b5ba-4bf3-a95e-3a143b848858", slide: "https://drive.google.com/file/d/1ddUtSWHQYFLrhyjKWUuaZeJ03jF3_29s/view" },
                  { id: 'ha28', title: "Intro to Transfusions", gdoc: "https://docs.google.com/document/d/1HNG6IfI6TeVqrtXOsZcKK1qDxJRgMpOLhsDDSKAc6GM/edit", nlm: "https://notebooklm.google.com/notebook/3f3aef1c-75d8-4e6c-af9c-e0ca252d2d2e", slide: "https://drive.google.com/file/d/13XMtXfV4uxabFaO_DKm6Xotn4YBsKZvt/view" },
                  { id: 'ha28a', title: "Hemostasis", gdoc: "https://docs.google.com/document/d/1mKEOwRXwUpfxpqHYmynJfxz4IYFnVd5_irGUr9la1js/edit?usp=drivesdk", nlm: "https://notebooklm.google.com/notebook/59f1d0f1-1403-492c-a4a4-4bc6cde643a0", slide: "https://drive.google.com/file/d/11Tx_ULp0b2FJkzJSUpqgoi2uj5oSfOd7/view" },
                  { id: 'ha28b', title: "Venothromboembolism", gdoc: "https://docs.google.com/document/d/107Paa_OFSS4L9zHnM8EFVZANJf4I8DKL4jSTA880nWk/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/a90a93d2-c4ac-4f27-a48e-1aba4fb66eae", slide: "https://drive.google.com/file/d/1w7FSGUtay3OuCmeXj3Lzp6ZULoQAIjT0/view" },
                     // ADD NEW TOPIC RIGHT HERE:
                //{ id: 'cp11', title: "My Brand New Topic", gdoc: "https://...", nlm: "https://..." },
                ]
              },
              {
                instructor: "Dr. Ehirim Chinedu O.",
                topics: [
                  { id: 'ha29', title: "Erythropoiesis", gdoc: "https://docs.google.com/document/d/1uMVo0DmQ-K7FJiqoCbb_yFIF3-__jCKD7-AaeHjUYqo/edit", nlm: "https://notebooklm.google.com/notebook/8640ad83-4405-4769-9ae6-9f72601fa8ea", slide: "https://drive.google.com/file/d/1se6uoPRzYfAeX9HIzI_rwIhNVRIsgra2/view" },
                  { id: 'ha30', title: "Thrombopoiesis", gdoc: "https://docs.google.com/document/d/1B_Dgn6YtUXdRgy1GqhvsrZiEK5k8fOVFZbjViNLYKR4/edit", nlm: "https://notebooklm.google.com/notebook/02bb4c51-1a8d-46e6-81b8-b3ad84042aec", slide: "https://drive.google.com/file/d/1w04nEIezwtfq9lB2Y7ker2lU_PhBbkRP/view" },
                  { id: 'ha31', title: "Cell Signalling in Haematology", gdoc: "https://docs.google.com/document/d/1F_8viWY5j3irOzZKgEGSLYYNg3LOdfEWy069RzQI4Xg/edit", nlm: "https://notebooklm.google.com/notebook/9861f794-81ea-429d-bfdf-3cbcf4a5d68d", slide: "https://drive.google.com/file/d/1CEzrx1N-8CFvst8AsWRMFrsmNsD32ZMy/view" },
                  { id: 'ha32', title: "Immune Response: Primary and Secondary", gdoc: "https://docs.google.com/document/d/1Td9pTVz8aoWXXFBEROD_ugdbVXz0LlBTQZKyP00mT6g/edit", nlm: "https://notebooklm.google.com/notebook/de3f57bb-0060-46af-82f6-36434427eabf", slide: "https://drive.google.com/file/d/1MOH3VE7RRM8nKlW4zGCwI7eV2pzKO1Bv/view" },
                  { id: 'ha32a', title: "Sickle Cell Disease", gdoc: "https://docs.google.com/document/d/1K_ZCsIn_LGYGerjIiVYJvx8grNwpeFrrZD9saykULXY/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/782087c9-eebf-4886-b2d9-d534b964f8d1", slide: "https://drive.google.com/file/d/1Qg7-ZK4ZDQPAJtHmERrBUrkPw8AMvE9i/view" },
                  { id: 'ha32b', title: "Blood products & components", gdoc: "https://docs.google.com/document/d/1PRbcUDzSmiw7V-beOg65tECBzIZ_3ZNNeellq7qd3mo/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/ad1dce4e-3394-4484-a7e1-caabf23700a0", slide: "https://drive.google.com/file/d/1P1jQTsEZUSs0QnKBgag4AkqSmM8r4BDn/view" },
                     // ADD NEW TOPIC RIGHT HERE:
                //{ id: 'cp11', title: "My Brand New Topic", gdoc: "https://...", nlm: "https://..." },
                ]
              },
              {
                instructor: "Dr. Mrs. Confidence Nwabugwu",
                topics: [
                  { id: 'ha33', title: "Myelopoiesis", gdoc: "", nlm: "" },
                  { id: 'ha34', title: "Plasma cell development", gdoc: "https://docs.google.com/document/d/1V1m2gSOHvLz4yhGDks1H8VtaTs2OKJQ_0jCS21zK1OI/edit", nlm: "https://notebooklm.google.com/notebook/9a30eddf-89f6-4a85-911b-0ad475b43d4d", slide: "https://drive.google.com/file/d/17Aye8ByXzb31wXooqH2yE_n6IUBrLwZi/view" },
                  { id: 'ha35', title: "Antigens, Immunogens, Haptens: Antigenic Determinants", gdoc: "https://docs.google.com/document/d/1vKrReAdXnGibRXhRKMPp2hDUjFSHlpc7V7R0VYZlmH8/edit", nlm: "https://notebooklm.google.com/notebook/9f65033b-00f8-4ae1-9e4c-b9de25095e9d", slide: "https://drive.google.com/file/d/179GDhzgooksnc2srYRWuqOF9wVowALsT/view" },
                  { id: 'ha36', title: "Blood Cell Count", gdoc: "", nlm: "" },
                  { id: 'ha38', title: "Peripheral Blood Cells - Microscopy (lots of pictures)", gdoc: "", nlm: "" },
                  { id: 'ha38a', title: "Immunoglobulins", gdoc: "https://notebooklm.google.com/notebook/63c4654c-bf87-4a1c-abc9-eaf794c3b426", nlm: "https://notebooklm.google.com/notebook/4a5a0373-3652-45c5-ba7b-f398689ae852", slide: "https://drive.google.com/file/d/1gWnCV2ltbzO37rp9AG6-w9DRdwj2rVAJ/view" },
                  { id: 'ha38b', title: "Blood Transfusion Reactions", gdoc: "https://notebooklm.google.com/notebook/ce865efe-ac3e-43e0-89f9-d4f6c621ff1d", nlm: "https://notebooklm.google.com/notebook/ee9a414c-8bc6-4b96-b060-e460c7d22aef", slide: "https://drive.google.com/file/d/1M9St8UzH-JbC8YzKZ6JuhbYZy8LlMpIx/view" },
                  { id: 'ha38c', title: "Provision Of Safe Blood: Blood Donor Selection/ Haemovigilance", gdoc: "https://notebooklm.google.com/notebook/d3800046-9251-430a-a131-7804708c7fce", nlm: "https://notebooklm.google.com/notebook/7953e092-9ba3-4438-9313-cb337d553b0f", slide: "https://drive.google.com/file/d/1Dp5SojfF9RMx2TsJgFKeXIc73ch7myKJ/view" },
                  { id: 'ha38d', title: "Abnormal Bleeding", gdoc: "https://docs.google.com/document/d/1kdkAcY3PkXXYBpinTV39aYRdjv46y8r2Ak8ekWplVXw/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/67197c90-48e4-48db-bb46-378bd9c24381", slide: "https://drive.google.com/file/d/1K2aXB4xz2K95FXn3Mj1w36vjZwHddk2x/view" },
                  { id: 'ha38e', title: "Thrombocytopenia and Disorders of Platelet Function", gdoc: "https://docs.google.com/document/d/1Rhzabtymsc8GXhacKMd3jwEvBOIliPvmTTd7SfM2ip4/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/d737348a-1e99-465b-9c6f-aeaa542eb1c1", slide: "https://drive.google.com/file/d/1aa2KoauIz0lwKtzHQ8Djyl9VWiYj3Tmb/view" },
                  { id: 'ha38f', title: "Immune Thrombocytopenia (ITP)", gdoc: "", nlm: "", slide: "https://drive.google.com/file/d/15Hf9FKi9wNPEWniTS3nzQVtIJ95pDs4W/view" },
                     // ADD NEW TOPIC RIGHT HERE:
                //{ id: 'cp11', title: "My Brand New Topic", gdoc: "https://...", nlm: "https://..." },
                ]
              },
              {
                instructor: "Dr. Mrs. Ralu Emeka-Obi",
                topics: [
                  { id: 'ha39', title: "Haematology Laboratory Quality and Safety", gdoc: "", nlm: "" },
                  { id: 'ha40', title: "Haematology and the Microscope", gdoc: "", nlm: "" },
                  { id: 'ha41', title: "Haematology Laboratory Form", gdoc: "", nlm: "" },
                  { id: 'ha42', title: "Sample Collection, Specimen Types and Bottles, Sample Preparation", gdoc: "", nlm: "" },
                  { id: 'ha43', title: "Haematological Investigations", gdoc: "", nlm: "" },
                  { id: 'ha44', title: "Introduction to Morphology", gdoc: "", nlm: "" },
                  { id: 'ha45', title: "Peripheral Blood Film/Smear", gdoc: "", nlm: "" },
                  { id: 'ha46', title: "PBF Cell Identification", gdoc: "", nlm: "" },
                  { id: 'ha47', title: "Phlebotomy and Film Preparation", gdoc: "", nlm: "" },
                  { id: 'ha48', title: "Stains and Staining", gdoc: "", nlm: "" },
                  { id: 'ha49', title: "Abnormal PBF in Some Conditions - Diagnosis: Sepsis, Hereditary Spherocytosis (HS), IDA, Megaloblastic Anaemia", gdoc: "", nlm: "" },
                  { id: 'ha50', title: "Introduction to Practical Haematology", gdoc: "", nlm: "" },
                  { id: 'ha51', title: "Introduction to Practical Haematology Cont'd", gdoc: "", nlm: "" },
                  { id: 'ha52', title: "Blood Group Serology Techniques: Blood (Cell) Typing and Reverse (Serum) Typing", gdoc: "", nlm: "" },
                  { id: 'ha53', title: "Pretransfusion Testing", gdoc: "", nlm: "" },
                  { id: 'ha54', title: "Hemoglobin Electrophoresis", gdoc: "", nlm: "" },
                  { id: 'ha55', title: "Abnormal Red Cell Morphology", gdoc: "", nlm: "" },
                  { id: 'ha56', title: "Coagulation", gdoc: "", nlm: "", slide: "https://drive.google.com/file/d/1eZZvcQc1wZhcICTRftolwiXpQ02sA7eQ/view" },
                  { id: 'ha56a', title: "Morphology of MPN, CLL and MM", gdoc: "https://docs.google.com/document/d/13O5JfqmK7ojVyDcsrgtetHEHiOwj3u6xnaP6Ds8OUsM/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/f8d7d896-2dc8-4601-a9bf-ae0244c4f2f7", slide: "https://drive.google.com/file/d/1s8UhdPYmleOPQ1WTl7sJ9ciE-iA1KDz5/view" },
                  { id: 'ha56b', title: "Bone Marrow Examination", gdoc: "", nlm: "", slide: "https://drive.google.com/file/d/1rr2uuaCLnOJmoYzYOEmI7Z6oZNJv03aq/view" },
                     // ADD NEW TOPIC RIGHT HERE:
                //{ id: 'cp11', title: "My Brand New Topic", gdoc: "https://...", nlm: "https://..." },
                ]
              }
            ]
          },
    {
            subject: "Medical Microbiology",
            icon: "ShieldAlert",
            color: "bg-emerald-50 border-emerald-200 text-emerald-800",
            sections: [
              {
                instructor: "General: HOD Prof Nwokeji",
                topics: [
                  { id: 'mm1', title: "Sterilization, Disinfection, and Infection Control", gdoc: "https://docs.google.com/document/d/1QfWU1jrQugCvoDZmBfSkvP0cOGjgCzFadvcIrqbxBqI/edit", nlm: "https://notebooklm.google.com/notebook/9fd1f584-1943-4358-a388-71cfe59e77a9", slide: "https://drive.google.com/file/d/1uXgP3PLVWy6b0DhIKrgpfghbCC6oOM9S/view" },
                     // ADD NEW TOPIC RIGHT HERE:
                //{ id: 'cp11', title: "My Brand New Topic", gdoc: "https://...", nlm: "https://..." },
                ]
              },
              {
                instructor: "General: Dr. Chigo U.N.",
                topics: [
                  { id: 'mm2', title: "Antimicrobial Drug Resistance", gdoc: "https://docs.google.com/document/d/1_a-04luhaOd7YB964F2xCzhQWhRAkHlmv_CBFlPLAiw/edit", nlm: "https://notebooklm.google.com/notebook/ce51da27-26b5-4eb8-a2b5-6f6796ec1766", slide: "https://drive.google.com/file/d/1eas2tXoVOfeyOBETqCwhyBs1NU9bcMNo/view" },
                  { id: 'mm3', title: "Antimicrobial Agents and Chemotherapy", gdoc: "", nlm: "" },
                  { id: 'mm4', title: "Serological Diagnosis of Infections", gdoc: "https://docs.google.com/document/d/1HNYzB4kl4Lvg9fDIv11SrEqLYIAMj3oP-c9iM9hLB70/edit", nlm: "https://notebooklm.google.com/notebook/8a99fda6-9488-42ee-8cae-15666d311a2b", slide: "https://drive.google.com/file/d/1cuMcqOAF0BJNUq5iqBGYp-B533rQKSUs/view" },
                  { id: 'mm5', title: "Microbes of Dental Importance", gdoc: "https://docs.google.com/document/d/1aZBX2cy2zfZWTrLvYJpP2FrRiYkXjbc5mXDYGzZsJJs/edit", nlm: "https://notebooklm.google.com/notebook/3ce79bf3-2f92-4e8e-bf5e-2e04bc091ebe", slide: "https://drive.google.com/file/d/1flDMC4tnfYioh1FIn_Rw-YizhuNqyToL/view" },
                  { id: 'mm6', title: "Opportunistic Infections (HIV/AIDS)", gdoc: "https://docs.google.com/document/d/1l1NA5XAZg2_q0sG3sGzmGjUgOQ0dIAX_Y9Em1YA-19M/edit", nlm: "https://notebooklm.google.com/notebook/5e1c2c6a-1f37-46bd-aef1-434c6499b44c", slide: "https://drive.google.com/file/d/14cpwaY5FAv67OuwikrSZfbNkFhcn5orh/view" },
                  { id: 'mm7', title: "Control of Infectious Diseases", gdoc: "https://docs.google.com/document/d/1el21FrfI64YSQk5NbNTgqaGU8fPhF0I3dClTfMv5SBU/edit", nlm: "https://notebooklm.google.com/notebook/7102a190-dccb-4438-b9d0-b8eddfb4bd4a", slide: "https://drive.google.com/file/d/1OwD4X0TflIyRmmcpNrhY-hq3q5L_7o6O/view" },
                  { id: 'mm8', title: "SSTIs", gdoc: "https://docs.google.com/document/d/1RHYxoIcNUS-NVqVjAVee9C49-dkqAxpDk3-u9tZwq40/edit", nlm: "https://notebooklm.google.com/notebook/41bd223b-739b-499d-bad3-5091d2983758", slide: "https://drive.google.com/file/d/140gWAQBZUjLXoHNsAO-XNhVMu2jWx2i0/view" },
                  { id: 'mm8a', title: "Urinary Tract Infections", gdoc: "https://docs.google.com/document/d/1_q-vdfvR6EiJgDPXdMrBhdtmNg1hNnh-xfXTzVHWWsA/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/81a29b24-de96-4af1-8cc6-1c3692b11d0e", slide: "https://drive.google.com/file/d/1bJSnHaEgAJHwZT90pOGyrf-X4Z1gKoUO/view" },
                  { id: 'mm8b', title: "Anaerobic Infections", gdoc: "https://docs.google.com/document/d/1PFsF-U-sMnX4-Ey9e9tvru57wIPKYvXgSpdytL0vnI0/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/e20db15e-682a-4081-bff9-282161929eb7", slide: "https://drive.google.com/file/d/1Or1fq_3ZMeiuLybp3ksT_TjwrL_xRiQt/view" },
                  { id: 'mm8c', title: "Reproductive Tract and Sexually Transmitted Infections", gdoc: "", nlm: "https://notebooklm.google.com/notebook/d47e5750-1a1e-4188-92c1-e5bd49b0622f", slide: "https://drive.google.com/file/d/1Eybgf1N_wDPa3ORrDDDdduxooiv-cmcZ/view" },
                  { id: 'mm8d', title: "Immune Response to Infections", gdoc: "", nlm: "", slide: "https://drive.google.com/file/d/1_swqKrNeBcjygC-WoXzuGGjgR7zRWFzC/view" },
                     // ADD NEW TOPIC RIGHT HERE:
                //{ id: 'cp11', title: "My Brand New Topic", gdoc: "https://...", nlm: "https://..." },
                ]
              },
              {
                instructor: "Lab Prep: Dr. Nwachukwu",
                topics: [
                  { id: 'mm9', title: "Viral Specimens Selection and Collection", gdoc: "", nlm: "" },
                  { id: 'mm10', title: "Preliminary of Laboratory Exercise", gdoc: "", nlm: "", slide: "https://drive.google.com/file/d/1XJDW618wdLmqZ_o4KqvKPN-3uRQ9AHoR/view" },
                  { id: 'mm11', title: "Preliminary of Laboratory Exercise cont'd", gdoc: "", nlm: "", slide: "https://drive.google.com/file/d/1XJDW618wdLmqZ_o4KqvKPN-3uRQ9AHoR/view" },
                  { id: 'mm12', title: "Laboratory Diagnosis of Fungi", gdoc: "", nlm: "" },
                  { id: 'mm14', title: "Practical 3 (Staining and Staining Techniques)", gdoc: "https://docs.google.com/document/d/17l08GBLt4GNoI6_Ul_7LPQFAKo2hWsgziVKlItCiXsk/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/0e26fa6b-249d-430b-89e5-7f38ae0cba85" },
                  { id: 'mm15', title: "Practical 4 (Culture Techniques)", gdoc: "https://docs.google.com/document/d/1xN4J2EIuLyGWNb7WHyW9krvFmTzRc7DlhX1rjHqI6UM/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/f7698e3f-3af6-4caf-abdf-cae268b45e96" },
                  { id: 'mm16', title: "Practical 5 (Bacteriological Examination of Clinical Samples)", gdoc: "https://docs.google.com/document/d/1tkW3PLvKnSfdqHsxiy5_LNmlyH82NKLXlsAuMVzwbZI/edit", nlm: "", slide: "https://drive.google.com/file/d/1isZs7o8-eVJpTvyYBRhhAXVLRW-7Amla/view" },
                  { id: 'mm17', title: "Practical 6 (Examination of Samples for Fungi)", gdoc: "https://docs.google.com/document/d/10DnDBdpUuBUeNaU1nrTXDaNgYygWfZXYq11_7yzfXu4/edit", nlm: "https://notebooklm.google.com/notebook/5f7945d5-1fb7-4f32-918d-1ece43e3800d", slide: "https://drive.google.com/file/d/1isZs7o8-eVJpTvyYBRhhAXVLRW-7Amla/view" },
                  { id: 'mm18', title: "Practical 7 (Immunology and Serology)", gdoc: "https://docs.google.com/document/d/1W5Jus90wvnOe49eTMFSAznvoGyYsdpdwqjTozKwL9ms/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/f283d0cd-be15-4138-9175-d4d42e89c275", slide: "https://drive.google.com/file/d/1isZs7o8-eVJpTvyYBRhhAXVLRW-7Amla/view" },
                  { id: 'mm19', title: "Practical 8 (Virology)", gdoc: "https://docs.google.com/document/d/13uD8u61CBJm99pUsNaGIqqStxbojAWMJCKfRNQV5kgI/edit?usp=drivesdk", nlm: "", slide: "https://drive.google.com/file/d/1isZs7o8-eVJpTvyYBRhhAXVLRW-7Amla/view" },
                  { id: 'mm20', title: "Practical 9 (Parasitology)", gdoc: "https://docs.google.com/document/d/1Pn7wvWsTHONBUr793y-5Q2JEIfUfpi8dicwahBMINsQ/edit?usp=sharing", nlm: "", slide: "https://drive.google.com/file/d/1isZs7o8-eVJpTvyYBRhhAXVLRW-7Amla/view" },
                  { id: 'mm21', title: "Practical 10 (Laboratory Animals)", gdoc: "https://docs.google.com/document/d/1OsjzBC-2UjfLZI5uC8vnv_RFmpKY9UUrzprO8beexS0/edit?usp=sharing", nlm: "", slide: "https://drive.google.com/file/d/1isZs7o8-eVJpTvyYBRhhAXVLRW-7Amla/view" },
                     // ADD NEW TOPIC RIGHT HERE:
                //{ id: 'cp11', title: "My Brand New Topic", gdoc: "https://...", nlm: "https://..." },
                ]
              },
              {
                instructor: "Bacteriology: HOD Prof. Nwokeji Calistus",
                topics: [
                  { id: 'mm23', title: "Introductory Bacteriology", gdoc: "https://docs.google.com/document/d/1L6L7nb9BUxOKXTPnecTzl64-IACDh6Q4c_n1YTMj3V0/edit", nlm: "https://notebooklm.google.com/notebook/28af95c9-92e4-4b6f-8c78-3a1c5789ebef", slide: "https://drive.google.com/file/d/15CE9JVobTZ5MYw5wIn8dm4YChsr9vpJK/view" },
                  { id: 'mm24', title: "Bacterial Pathogenesis", gdoc: "https://docs.google.com/document/d/1qQ5dJRyw0oh3TTVqkcX_U14D6SpBaSIna8l7zifL_Ds/edit", nlm: "https://notebooklm.google.com/notebook/1a81c285-5ca9-4aef-8964-8843d5fa930e", slide: "https://drive.google.com/file/d/1HFZEhNljPmStoTTrsRWwxxMhNGhl9A6P/view" },
                  { id: 'mm25', title: "Staphylococcus", gdoc: "https://docs.google.com/document/d/1dLEF6o49tnIAyOwYMfloyc-9IpFwg2fpvvHu7PwPvzE/edit", nlm: "https://notebooklm.google.com/notebook/15ecaf31-e18d-475d-ac94-3d2cdd25c2a4", slide: "https://drive.google.com/file/d/1-U4_kGFyvUV7gptJrZsD1u6c1UoADxPf/view" },
                  { id: 'mm26', title: "Streptococcus", gdoc: "https://docs.google.com/document/d/1Fk2esAWvBDsjYDJ8dgamqQ5zf-rp-NiObiB1dfMa-1g/edit", nlm: "https://notebooklm.google.com/notebook/bf2721e8-1357-4409-8f05-3fd03d3c0e02", slide: "https://drive.google.com/file/d/1GpkSPZJwqZQROOUQqCtJGuZaukgM9fqA/view" },
                  { id: 'mm28', title: "Enterobacteriaceae", gdoc: "https://docs.google.com/document/d/1xz4IGWDUHfDJ4S-zcDCe4mz7Fp71lm9nJmmZhxVAAWU/edit", nlm: "https://notebooklm.google.com/notebook/2db85d33-169a-4ed9-b4ce-5b2522f05a82", slide: "https://drive.google.com/file/d/10UqKvbhjoGxzbsbACyXo19ztCj1lZ4xG/view" },
                  { id: 'mm29', title: "Normal Flora, Microbial Ecology, and Pathogenicity", gdoc: "https://docs.google.com/document/d/1pwRy7nNBL2G4dEs5ZxrdaaUgCMi-ehvSENXEEc2RbFM/edit", nlm: "https://notebooklm.google.com/notebook/42905dbd-01d8-47c0-98b6-896aa40afbd4", slide: "https://drive.google.com/file/d/1vCK4So5GmhxZH_Y8qaPGcHEsiRkCzXjM/view" },
                  { id: 'mm30', title: "Spirochetes", gdoc: "https://docs.google.com/document/d/1o-qhptJlYj-CIG1n9iyV8sFVyteVVaBPHmUyTwxWsnI/edit", nlm: "https://notebooklm.google.com/notebook/5de1c18a-269a-452c-aa4f-7178097565e9", slide: "https://drive.google.com/file/d/1h6CqiNfz-R9hqvkdZwi3eV28eDLlfeye/view" },
                  { id: 'mm31', title: "Gram Positive Cocci", gdoc: "https://docs.google.com/document/d/1SGBIb7cp-JIQbpPxSogTMLJYQX31hHBSoR9uj4w8nHY/edit", nlm: "https://notebooklm.google.com/notebook/725e5ad8-ecee-42c1-aa08-0c23235986db", slide: "https://drive.google.com/file/d/1aFhnmaFR2ZvEL9NxnDuSm0kVwBWCvIpa/view" },
                  { id: 'mm34', title: "Gram Negative Cocci", gdoc: "https://docs.google.com/document/d/1k2QyW0SE0AdV3coELmrwZGj_DTsMBo8QUjLO--c8h6U/edit", nlm: "https://notebooklm.google.com/notebook/fdfad7af-05ad-40a3-9a01-7e1a66df7e37", slide: "https://drive.google.com/file/d/1rdqhKg1sK5i9drwfs-UViVmSoRnZPkBI/view" },
                  { id: 'mm36', title: "Gram Positive Rods", gdoc: "https://docs.google.com/document/d/1ijocbLwLXCzD61_P2XA4ARRbIfLdsy_7jhQf9TiaB18/edit", nlm: "https://notebooklm.google.com/notebook/d36f0cff-7da7-40cb-bb3a-c2c5482c1115", slide: "https://drive.google.com/file/d/1l3gFt3pUSXQwOkTEQBrarWT_rC9BjZKO/view" },
                  { id: 'mm40', title: "STIs and UTIs: Neisseria Gonorrhoeae", gdoc: "https://docs.google.com/document/d/1LP5Z-Ns3p7MZ8Ke34X_aFuzcMu6aXSuqDjWLzXXJgeM/edit", nlm: "https://notebooklm.google.com/notebook/ab2e2936-32ba-4647-b8ba-3b6d81f2428e", slide: "https://drive.google.com/file/d/1-KDXNfcHh8wsnLgaDZRReV6Bw4Ei-Fol/view" },
                  { id: 'mm41', title: "STIs and UTIs: Pseudomonas", gdoc: "https://docs.google.com/document/d/1ft4ju-eBYjghojQ14_TUwIgPzEU9i4p4ztu4m2glk-0/edit", nlm: "https://notebooklm.google.com/notebook/7ae16db9-7c76-4d6f-843d-806b66af5630", slide: "https://drive.google.com/file/d/1H0XwE60Ul6bULgHab29K3StLNFbCkg2F/view" },
                  { id: 'mm42', title: "Mycobacterium", gdoc: "https://docs.google.com/document/d/10Xd3j3RCExZ-2NoYh5FQqF7scB2oR2AvP46Vms2a8jw/edit", nlm: "https://notebooklm.google.com/notebook/3079a643-7cd3-46f6-9d76-f2424cdf461c", slide: "https://drive.google.com/file/d/1PGUKAC2qx1L2VfWLUVfe25flKbxtMl9F/view" },
                  { id: 'mm44', title: "Mycobacterium - M. leprae", gdoc: "https://docs.google.com/document/d/1-pk7e45xAAHXIEbqL-9KYFtNVPfliXrS2sOqWab-1Zc/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/4f6dc5a3-db2f-4f98-862d-8a2d3965b350", slide: "https://drive.google.com/file/d/1f-DkRHqWsCIIA5LOUhWbfQN5Tp29i-ur/view" },
                  { id: 'mm44a', title: "Sexually Transmitted Infections", gdoc: "https://docs.google.com/document/d/16BT6DHpTizAYlS1eGeX7f87wWGNc3NV0DUN10_zwrbc/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/91026276-a89c-4ab0-9fc5-37cf7726054d", slide: "https://drive.google.com/file/d/1egCveYw3YxcUSUUjJt3zgzOeoC3R-uml/view" },
                  { id: 'mm44b', title: "Campylobacter", gdoc: "https://docs.google.com/document/d/1XVO3Ae1jXgPy6_BbvomUSf0BH1ZSFU9Qrqtrrtw_k_c/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/43b773e5-7a90-45d4-849c-4cda441ca775", slide: "https://drive.google.com/file/d/1zon7Z3H6WnHt0ucZHK7EKvvM4mZIXJnd/view" },
                  { id: 'mm44c', title: "Helicobacter", gdoc: "https://docs.google.com/document/d/16fonD8k7EY2gx1VPJXL6LRYasXroK9uZ4_YK5mCHwBI/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/1d280244-3af8-4d49-b34f-9544dd2aa585", slide: "https://drive.google.com/file/d/1cHebin3fEvorkx_unWAwREqIzbyonBQy/view" },
                  { id: 'mm44d', title: "Shigella", gdoc: "https://docs.google.com/document/d/188yFZW02M2EdWXNFmGjOGINCjOQnCOFawHNao5F_uZ8/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/a6e0d5a2-151e-4f78-9729-41db3bdd1843", slide: "https://drive.google.com/file/d/1RjjvIvmkNMLRdarhGHNz1Tgo0C6I4WmR/view" },
                  { id: 'mm44e', title: "Mycoplasma", gdoc: "https://docs.google.com/document/d/1Gk_ut2YLlQJm4Ma4oXnQYQfYnsNYzf6fYkDBlz6fuNo/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/450fd00d-4a89-4c7c-8783-a2767df98b29", slide: "https://drive.google.com/file/d/1tJn4dkSC8RiOtklOBdU3Ibq3czjbFR3Q/view" },
                  { id: 'mm44f', title: "Chlamydia", gdoc: "https://docs.google.com/document/d/1MbxPqhDV_F7YBrLEVjIIT-rdIMNIYT9H80p2qkj8f1s/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/9fee8aac-a17b-4f12-ae36-e0690248dff8", slide: "https://drive.google.com/file/d/1SEMr8Z_sy_IqEvJu97hgmb7WlQ9ZDDtO/view" },
                  { id: 'mm44g', title: "Rickettsiae", gdoc: "https://docs.google.com/document/d/1kuc_IKA7qmH1ibiOFC4hJpo5-c7K8SvPaLiSxAF5gqA/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/141b0a18-9aff-4cbb-b34b-7328f475ee9f", slide: "https://drive.google.com/file/d/1KJQp6fTYXI7u4K5jhPV9g6gnrNoAmx7R/view" },
                  { id: 'mm44h', title: "Propionibacterium (Cutibacterium)", gdoc: "", nlm: "https://notebooklm.google.com/notebook/22b57807-23de-49a4-b6ad-8c0b571d9c3f", slide: "https://drive.google.com/file/d/1wSj-D5BW42wu_Aeq_ryPCgKB_Ibny-HX/view" },
                  { id: 'mm23a', title: "Classification of Medically Important Bacteria", gdoc: "", nlm: "", slide: "https://drive.google.com/file/d/11kvSNdxjjMW1IlwxrEg0u5IhcvGlrqpY/view" },
                  { id: 'mm23b', title: "Bacterial Nutrition, Growth and Metabolism", gdoc: "", nlm: "", slide: "https://drive.google.com/file/d/1gkW0N5FI-uiV9VAhy4QOV8FRvzHA85nE/view" },
                  { id: 'mm44i', title: "Actinomycetes", gdoc: "", nlm: "", slide: "https://drive.google.com/file/d/1tti6QHwvI6FbEU0npLOGJ7sQDplWUQa-/view" },
                  { id: 'mm44j', title: "Borrelia and Leptospira", gdoc: "", nlm: "", slide: "https://drive.google.com/file/d/1CjEI5PwogU0JCLdqMAtEqRwH8cPT-fMn/view" },
                  { id: 'mm44k', title: "Corynebacterium and Listeria", gdoc: "", nlm: "", slide: "https://drive.google.com/file/d/1kBweu_4thBo_0WtvWAJvb2ulunhMCC4e/view" },
                  { id: 'mm44l', title: "Legionella", gdoc: "", nlm: "", slide: "https://drive.google.com/file/d/1bs6ui6V69D8siRk2VX0qgv4DnSVvtsfB/view" },
                     // ADD NEW TOPIC RIGHT HERE:
                //{ id: 'cp11', title: "My Brand New Topic", gdoc: "https://...", nlm: "https://..." },
                ]
              },
              {
                instructor: "Virology: Dr Chigo U.N.",
                topics: [
                  { id: 'mm45', title: "Introduction to Virology", gdoc: "https://docs.google.com/document/d/1tTF60Mw4OhTxzT3fKCHjCfj9VnkLYLGwK7nah95PoXg/edit", nlm: "https://notebooklm.google.com/notebook/186c873d-e8e4-4a70-bba4-93d78adfee23", slide: "https://drive.google.com/file/d/1p7RpBBv3zgRNCh7CRDJlDByBeo9JI5E6/view" },
                  { id: 'mm46', title: "Antiviral Chemotherapy", gdoc: "https://docs.google.com/document/d/1XEy-LkXTKDe3612Pyx_rdlLmnhYEckq5WueozwyaexM/edit", nlm: "https://notebooklm.google.com/notebook/6c36939d-9334-436f-92d2-801f6377b28e", slide: "https://drive.google.com/file/d/1Fkwv7JmQAAc_KbqI8_xMAcQt2WExLNk-/view" },
                  { id: 'mm48', title: "Antimicrobial Agents and Chemotherapy", gdoc: "", nlm: "" },
                  { id: 'mm50', title: "Picornavirus", gdoc: "https://docs.google.com/document/d/1u4IbDdufgaX30RNiyeyLXHERv0Nef6lO8yjbKiqkDtM/edit", nlm: "https://notebooklm.google.com/notebook/9ebba629-9fd5-4516-815d-533512f145ee", slide: "https://drive.google.com/file/d/1iJ8slCUNcA3rhtBcWg0AH6LEiRAEzjGk/view" },
                  { id: 'mm51', title: "Hepatitis Viruses (Hepatoviruses)", gdoc: "https://docs.google.com/document/d/1JO3bFwlbYiqj-XmVoR5IHiuaq7o-COP4NQSOp5SBmLU/edit", nlm: "https://notebooklm.google.com/notebook/b7389ce5-bc5d-445e-b82b-1a131662d9ac", slide: "https://drive.google.com/file/d/1DGigAzkzFK4Li7Dy9SulIL5IblyiVm3O/view" },
                  { id: 'mm52', title: "Herpesviridae", gdoc: "https://docs.google.com/document/d/1T5uLy5lmkIzQvMLDUxOdCKdkqgaY48yyV9la7wDFHIo/edit", nlm: "https://notebooklm.google.com/notebook/e99818d1-a7fe-4ce2-94fc-fe07b3a98ee4", slide: "https://drive.google.com/file/d/1Sp3xwB6bDtcuxNuTKjs5matnbr8-wCv9/view" },
                  { id: 'mm53', title: "Rhabdoviridae", gdoc: "https://docs.google.com/document/d/1WMgACh9cfZz7vkGEZnX516xrPT9emn9RMzF5Gp4w_uM/edit", nlm: "https://notebooklm.google.com/notebook/bff388e5-a48f-4e09-bfc2-3b1c20bf1431", slide: "https://drive.google.com/file/d/1u_Gv8iia9zk-kKidR-0oW0OPDDcXxJNy/view" },
                  { id: 'mm54', title: "Prion Diseases", gdoc: "https://docs.google.com/document/d/18MjC4vVX-kDqauAcddHbBmvUO2U3GrkP9LPgn8q4j9o/edit", nlm: "https://notebooklm.google.com/notebook/552c17a9-8e66-4703-af46-0ae1517a023f", slide: "https://drive.google.com/file/d/1PH_MGFB3rz9KkJlUcyWTBunNt06NNLkd/view" },
                  { id: 'mm55', title: "Myxoviridae", gdoc: "https://docs.google.com/document/d/1EWN64pPos3yJJvqkpKrY67WIZDM8k-c5TCCXQnbhp90/edit", nlm: "https://notebooklm.google.com/notebook/14fd5478-c08c-4398-8d29-110426eb0036", slide: "https://drive.google.com/file/d/1JiIUvgzXJOe5CKWbSdlGgH8vB7M7Y54f/view" },
                  { id: 'mm56', title: "Togaviridae", gdoc: "", nlm: "" },
                  { id: 'mm57', title: "Tumours of Viral Origin", gdoc: "https://docs.google.com/document/d/11YSUuJ1ca_6EQeY1EMrfZgCNM-Tg-sue-UFPxEl2RX4/edit", nlm: "https://notebooklm.google.com/notebook/3ecee55e-e9b4-47b0-ba7f-c33c1c4e6b25", slide: "https://drive.google.com/file/d/13FR5twROZo_zpGuYV7kZPsk-eTSZkJSP/view" },
                  { id: 'mm58', title: "Microbes of Dental Importance", gdoc: "https://docs.google.com/document/d/1aZBX2cy2zfZWTrLvYJpP2FrRiYkXjbc5mXDYGzZsJJs/edit", nlm: "https://notebooklm.google.com/notebook/2d28755c-7ee3-48b7-a250-4e2ef9f82106", slide: "https://drive.google.com/file/d/1flDMC4tnfYioh1FIn_Rw-YizhuNqyToL/view" },
                  { id: 'mm60', title: "Viral Gastroenteritis", gdoc: "https://docs.google.com/document/d/16l9PCEDHSmV9awdSTxE6t5PKrxiZW0IV0j75RbWypJo/edit", nlm: "https://notebooklm.google.com/notebook/ed4967b2-4d05-47c7-91c6-b53a7b288b77", slide: "https://drive.google.com/file/d/1bdVUoc7gJEZ9fayuyNJEpwFH5unmvw7X/view" },
                  { id: 'mm61a', title: "Retroviruses", gdoc: "https://docs.google.com/document/d/1YZ3BU9dFgSz30WgYo1jqyqkNsHUkEkvdo3pgBKx4vfQ/edit?usp=drivesdk", nlm: "https://notebooklm.google.com/notebook/fa002b5f-f246-4076-9ea8-76818ef90b11", slide: "https://drive.google.com/file/d/1CkUhignPstEtdLzF-bsafHfhCu_t5C83/view" },
                  { id: 'mm45a', title: "Cultivation of Viruses", gdoc: "", nlm: "", slide: "https://drive.google.com/file/d/17zmLRzDbdPi70X83rvd6dAyaP6Rx2xTZ/view" },
                     // ADD NEW TOPIC RIGHT HERE:
                //{ id: 'cp11', title: "My Brand New Topic", gdoc: "https://...", nlm: "https://..." },
                ]
              },
              {
                instructor: "Mycology: Prof. Akujobi",
                topics: [
                  { id: 'mm63', title: "Introduction to Mycology and Taxonomy", gdoc: "", nlm: "" },
                  { id: 'mm64', title: "Classification of Fungi and Fungal Diseases", gdoc: "https://docs.google.com/document/d/1PkieAE3VimJ8Zf4htMKgBbAz3-LwwO1pHRu-zRW-QR4/edit", nlm: "https://notebooklm.google.com/notebook/5b21b8ec-3a44-4f64-bfd9-87687c48b8f2", slide: "https://drive.google.com/file/d/18LFKIjh96zAYFBzdArKg5JfOp6T1-sE8/view" },
                  { id: 'mm65', title: "Superficial Mycoses", gdoc: "https://docs.google.com/document/d/1FL6h_GevDk7LZHd7DI7h0ZxcBKOm7aqOvWXxCSDZbiw/edit", nlm: "https://notebooklm.google.com/notebook/975d1918-4423-431e-8c32-b092932ccfa2", slide: "https://drive.google.com/file/d/1vyb45vz7yq6Ms-B3Xm7vEPP90rd0x2HK/view" },
                  { id: 'mm66', title: "Cutaneous Mycoses - Dermatophytes", gdoc: "https://docs.google.com/document/d/1eXUrBLDEJ0ky92JxJcHZyOIAUHC9MI3TPZ2edGcgfRw/edit", nlm: "https://notebooklm.google.com/notebook/4c7b4acd-39da-4d56-90b4-4d39a6fc2eaf", slide: "https://drive.google.com/file/d/1aCf7kn7zaz9hd7qtqrjegmOfhefahDsX/view" },
                  { id: 'mm67', title: "Subcutaneous Mycoses - Mycetoma", gdoc: "https://docs.google.com/document/d/1C2R7dfF_8TQWnEiZ0HeWAvk6PV10ZjjuBoa3BbZIAt4/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/820c74f3-7bc2-4f86-a653-8034175ebcd6", slide: "https://drive.google.com/file/d/1Zoi6blkGO0WFSKH4Y3ZMhA78zMRXloUR/view" },
                  { id: 'mm68', title: "Deep Mycoses", gdoc: "https://docs.google.com/document/d/1NLMHj0DCQvLiH9xxAF36kMWnNiMdPI68PhPSScjdltA/edit", nlm: "https://notebooklm.google.com/notebook/f9efa5f0-c17c-4218-a25b-e9a0503a8e0a", slide: "https://drive.google.com/file/d/1Wztia2KUrk_aINgnJyEOf3iQN4ieSyvj/view" },
                  { id: 'mm68a', title: "CNS Infections", gdoc: "https://docs.google.com/document/d/1hxJrp8QxMwj5GpUaUPH_X8D1kZGjaH2h7hu-VZEpXSw/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/73993615-a2cd-49ad-9a52-879d97058eb5", slide: "https://drive.google.com/file/d/1Ww8Ol5sS-oCjvi_Ry3veOFuG_nCIacqQ/view" },
                  { id: 'mm68b', title: "Anaerobic Bacteriology", gdoc: "https://docs.google.com/document/d/10R_e4wShmMViU4ZVSB8Q3KayM5qTLdn4JEvl1ooqlfQ/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/3c30078b-b650-4ed8-b1a9-283f5bb2a4b6", slide: "https://drive.google.com/file/d/15qHf1tS5sXqYEVvnjCzaFmEmQsRyf8Z3/view" },
                  { id: 'mm68c', title: "Sepsis", gdoc: "https://docs.google.com/document/d/1l9mBV2c-QELrTcQcBDemgZfdSffET5-bujxhpfRRO4o/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/f419161c-cad5-48b2-989e-868d4f8b58cd", slide: "https://drive.google.com/file/d/1fNrXTg3FpIIVq6oGFpi_l7l6cOpQ5BWg/view" },
                  { id: 'mm68d', title: "Cardiac Infections", gdoc: "https://docs.google.com/document/d/1gbknvB3CfYAO65HOxywuK82PN7mnRZ72kEG5WUhZcDc/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/5ec9b2a9-55a3-423f-a5b1-ad7bf36697c0", slide: "https://drive.google.com/file/d/1LqTf979Hp4l-4KhRR8yiIeXSL15zNEgc/view" },
                  {id: 'mm68e', title: "Nosocomial Infections", gdoc: "https://docs.google.com/document/d/124_0X_lgNnvioHoylPRuT9cB0hTGg85-hknUWdkvLdg/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/4d68864c-27f6-4b53-a4ed-06605673ebc0", slide: "https://drive.google.com/file/d/1cgdQ1ZEUivnhedsBsV52vR9z82hr6-kV/view" },
                  { id: 'mm68f', title: "Pneumocystis jirovecii Pneumonia (PJP)", gdoc: "", nlm: "", slide: "https://drive.google.com/file/d/1fJ5n26Ebp4tqApLZkfvTYOxiS_wackfA/view" },
                     // ADD NEW TOPIC RIGHT HERE:
                //{ id: 'cp11', title: "My Brand New Topic", gdoc: "https://...", nlm: "https://..." },
                ]
              },
              {
                instructor: "Parasitology: Prof Amadi",
                topics: [
                  { id: 'mm69', title: "Intro to Medical Parasitology", gdoc: "", nlm: "", slide: "https://drive.google.com/file/d/1f_OfmQC2ibWobwFFe0UzpjB8gFUYElpY/view" },
                  { id: 'mm70', title: "Learning Outcomes of Medical Microbiology/ Parasitology, Giardiasis", gdoc: "https://docs.google.com/document/d/193fyManjhS-kvtPaf9ANvphKUZQN50AIEUvuei6mfSI/edit?usp=sharing", nlm: "", slide: "https://drive.google.com/file/d/1Tx7o8IEouKZSrBMTf-1DXi8n2qkFJD86/view" },
                  { id: 'mm71', title: "Amoebiasis", gdoc: "", nlm: "", slide: "https://drive.google.com/file/d/1ylPY7fY9eed2Y6J05o0eGBZM70d8FGDE/view" },
                  { id: 'mm71a', title: "Malaria Parasitology", gdoc: "", nlm: "", slide: "https://drive.google.com/file/d/17PBaKRhcs-90qQQ0HtKQmbeeNuPWddsP/view" },
                  { id: 'mm71b', title: "Intestinal and Urogenital Protozoa", gdoc: "", nlm: "", slide: "https://drive.google.com/file/d/1DN0EQtVhQ2hCtuUQswqTnX5IO3fByye9/view" },
                  { id: 'mm71c', title: "Taeniasis", gdoc: "", nlm: "", slide: "https://drive.google.com/file/d/1qIgmhP8yCbI471TVjJZAHk5s3hRp0uIH/view" },
                  { id: 'mm71d', title: "Chemotherapy of Parasitic Infections", gdoc: "", nlm: "", slide: "https://drive.google.com/file/d/1zQj5k96QmQcn7fENl-q1Yrxid9bztmp8/view" },
                     // ADD NEW TOPIC RIGHT HERE:
                //{ id: 'cp11', title: "My Brand New Topic", gdoc: "https://...", nlm: "https://..." },
                ]
              }
            ]
          },
    {
            subject: "Pharmacology",
            icon: "Pill",
            color: "bg-purple-50 border-purple-200 text-purple-800",
            sections: [
              {
                instructor: "HOD Dr. P.U. Agasi",
                topics: [
                  { id: 'ph1', title: "Intro to Pharmacology", gdoc: "https://docs.google.com/document/d/1qCroISEmYbu2ASx6gQNkEUSMzyxVt36eYxcpnFqUWz8/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/f02430ba-1276-498d-85b7-2f5726c5db25", slide: "https://drive.google.com/file/d/16fzJTa8707C_s6XBjpondbNVlItZV3Hn/view" },
                  { id: 'ph2', title: "Intro to Pharm 2: Plasma Protein Binding", gdoc: "https://docs.google.com/document/d/1dFju238yoozTWkx0OQ0YxyDvcxZYw20W6URVGtMsZew/edit?usp=sharing", nlm: "", slide: "https://drive.google.com/file/d/16fzJTa8707C_s6XBjpondbNVlItZV3Hn/view" },
                  { id: 'ph4', title: "Intro to Autonomic Pharmacology - (ANS 1)", gdoc: "https://docs.google.com/document/d/1qvVEY060eYBdR13rEwiBXqg2TPmyQkIy0bJvOFfj6zQ/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/7934d0fe-66e5-4687-9621-3f17e557a722", slide: "https://drive.google.com/file/d/1f6ze8O3yT4sz7k-9F3JnZedOT7Lqwoex/view" },
                  { id: 'ph5', title: "Cholinoceptor-Activating & Cholinesterase-Inhibiting Drugs - (ANS 2)", gdoc: "https://docs.google.com/document/d/160tD8Ic88r2CjiHXUoD3g_2kM4X2ahkYovgvRV47f9s/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/eda5de4a-01a0-4324-b862-33973314e95d", slide: "https://drive.google.com/file/d/1PI5Hm5KBcYExezHoTBYsBH0gqocWIM0Y/view" },
                  { id: 'ph6', title: "Cholinoceptor-blocking drugs - (ANS 3)", gdoc: "https://docs.google.com/document/d/10vZCTtKtzfn5HuOdvL3AqU6W8uY2uNqbRjaxHBvLxGg/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/5631cc18-d3bf-48b5-a813-d676623d11b7", slide: "https://drive.google.com/file/d/1PI5Hm5KBcYExezHoTBYsBH0gqocWIM0Y/view" },
                  { id: 'ph8', title: "Autacoid Hormones", gdoc: "https://docs.google.com/document/d/1-CVFey5yLm6fSfSzqMkbHF0uDDIRasTiGN6Rcjc3X5k/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/de743c62-40ef-42cc-83bf-63722d7d4d06", slide: "https://drive.google.com/file/d/1iLNvTWFovqbBqpkyUaNXPA2cXeUPdxRV/view" },
                  { id: 'ph9', title: "Toxicology & Toxicological Dose Descriptors", gdoc: "https://docs.google.com/document/d/14jb3mExvPkUNDUSg5ycvuC9ESt9g-W5sbGXbhnTqQjg/edit", nlm: "https://notebooklm.google.com/notebook/85b3b058-41e1-453c-b794-a94f813c43ce", slide: "https://drive.google.com/file/d/1_btbM8Nvh6lF_FTb7nxKMGbuC26MqhnH/view" },
                  { id: 'ph10', title: "Acute and General Toxicology Studies", gdoc: "https://docs.google.com/document/d/1BrpxhDosopcxaO1Hu7VTKCWVZZD2raXehEUirEuhzQk/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/70fff558-ed68-48dc-b4d3-e2d48ca12ddb", slide: "https://drive.google.com/file/d/1DL87GLoTUbuEvNfcuupBL6A3f1r1Lzg7/view" },
                  { id: 'ph11', title: "Cancer Chemotherapy", gdoc: "https://docs.google.com/document/d/117ZUvtlQe4fgwFUlbXErokGxyaPFs97VGpikhO1tyuE/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/22307468-383f-4fe8-bbdb-78e80f257447", slide: "https://drive.google.com/file/d/10uZxS1fSwrTlIqiRDRKcRJZF-jt3l1Ou/view" },
                  { id: 'ph10a', title: "Toxicology III", gdoc: "", nlm: "", slide: "https://drive.google.com/file/d/1NteQpXF5njvs0XHwembuMgu0dbgPIMjm/view" },
                     // ADD NEW TOPIC RIGHT HERE:
                //{ id: 'cp11', title: "My Brand New Topic", gdoc: "https://...", nlm: "https://..." },
                ]
              },
              {
                instructor: "Prof. L.U. Amazu",
                topics: [
                  { id: 'ph12', title: "New Drug Development: Drug Discovery", gdoc: "https://docs.google.com/document/d/1uoabF1DCN6b4Tq_lLu6T9-0BBePWZ9I1OF1_kQYwTrA/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/7d85324a-3cac-4b52-a8b7-e711d04dfe66", slide: "https://drive.google.com/file/d/161ypcuyQ5KBB0xHM1Ja5dPwac_Pwc27B/view" },
                  { id: 'ph13', title: "Adverse drug effects", gdoc: "https://docs.google.com/document/d/1UQfTXPE2XFCX3KZOLpToaL5MSLO-SmWZ8JYnywMX_0c/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/fc8dfba0-6ea2-49de-ad2d-4607a3892684", slide: "https://drive.google.com/file/d/161ypcuyQ5KBB0xHM1Ja5dPwac_Pwc27B/view" },
                  { id: 'ph14', title: "Drug Interactions", gdoc: "https://docs.google.com/document/d/1-UZ-i8NOlzkYaxBDOyf9aPZXHCOR6Rtjjfxu4gEvVCQ/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/ad4caa2e-a839-4f7f-8bf4-9bad1b4e857e", slide: "https://drive.google.com/file/d/1Qnw3NMvEM9NPlwsI7SZdqBcpOOXoJdXo/view" },
                  { id: 'ph15', title: "Adrenoceptor Agonists & Sympathomimetic Drugs - (ANS 4)", gdoc: "https://docs.google.com/document/d/17g8vrhiVhd0AcK0CPg3Rdnq1qrKOgncawfcLwGkFCEg/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/306d7438-79ca-4da4-9654-6033f4199ea7", slide: "https://drive.google.com/file/d/1it26qdntYGj91BLkqqD8GdAKiq77ss84/view" },
                  { id: 'ph15a', title: "Adrenoceptor Antagonists - (ANS 5)", gdoc: "https://docs.google.com/document/d/19ciSjlTt-4IfPT9EJqyT4ZyPl0M2e3eu2RxpRV7-lQ8/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/6016b073-13a1-4f97-b52a-33ad5665c3df", slide: "https://drive.google.com/file/d/1it26qdntYGj91BLkqqD8GdAKiq77ss84/view" },
                  { id: 'ph16', title: "Cardiovascular System Pharmacology", gdoc: "https://docs.google.com/document/d/1liy8KpniE5zAUdohpM5TuOT7I-K0ZqxmrFmHMFO_MEk/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/da62c51c-1a23-4446-95fb-314b49c27fcf", slide: "https://drive.google.com/file/d/199V_KVOHOrCuN9HvupnQxPYq6_ndjCW-/view" },
                  { id: 'ph19', title: "Antiviral Agents", gdoc: "https://docs.google.com/document/d/13JWOGJyEcnSlomDYbB84r8iroXy7f6a0nq0Tg2kRANs/edit?usp=drivesdk", nlm: "https://notebooklm.google.com/notebook/63c8756c-ab2c-4ac2-b5ac-08ba785705e0", slide: "https://drive.google.com/file/d/1F-rFCIhI9ONiAWEA0tsyPhBiqxklGGwK/view" },
                  { id: 'ph20', title: "Drug abuse and dependence", gdoc: "https://docs.google.com/document/d/1hq-7MOPRXHI4-BiGpLzW1LrNmxg0qyNSAeEOcm-XK9c/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/c5a62ad3-d1cb-4fa9-b2f5-68d43217399a", slide: "https://drive.google.com/file/d/1B3Mqxh-T_kJ5yqi-zWFMvhela2s92fNa/view" },
                  { id: 'ph21', title: "Autacoids & Ergots Alkaloids", gdoc: "https://docs.google.com/document/d/1AyLuQAbPy_SKGJuacRFNfiCo_ZaAOLyTJw5xLEsFD0M/edit", nlm: "https://notebooklm.google.com/notebook/5231efbc-f8fe-45af-a9a9-bc799710077c", slide: "https://drive.google.com/file/d/1fBfXQeCFTQeoy5TxfO5Adw9-HpbGTgeO/view" },
                  { id: 'ph22', title: "Adrenocorticoids", gdoc: "https://docs.google.com/document/d/12TJn9VzvONqu6XC-zVsxoGOWTeQZNoXxHTrSHodQEIQ/edit", nlm: "https://notebooklm.google.com/notebook/5c434683-1fae-462f-9a0a-6a96821549fa", slide: "https://drive.google.com/file/d/1j7tr4ewRyadaLwZMP24KIB0rnGiQPjTj/view" },
                     // ADD NEW TOPIC RIGHT HERE:
                //{ id: 'cp11', title: "My Brand New Topic", gdoc: "https://...", nlm: "https://..." },
                ]
              },
              {
                instructor: "Dr. Anele Donatus Onyebuchi",
                topics: [
                  { id: 'ph24', title: "Anaesthesia", gdoc: "https://docs.google.com/document/d/1Xduseg6RCplYn23NbT34QFZlZ0TEjJKgjNiFkRDoYo0/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/68328ea6-7c4d-47ae-a518-fa4ea311d97d", slide: "https://drive.google.com/file/d/1T8i9bv3zQkO9Kjw8ME_uQfE1DT74NFYX/view" },
                  { id: 'ph25', title: "NSAIDs", gdoc: "https://docs.google.com/document/d/13eRIqU7wUswO5tGs7KkRc8KHjSfOpxaqQ_rfgFK9ACY/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/a3c91023-50c7-4943-861d-04c3b29075e9", slide: "https://drive.google.com/file/d/1XNw7qTy-jvkO_Ma0Emw-WwZ5Jx8KnboT/view" },
                  { id: 'ph26', title: "Pharmacodynamic Concepts", gdoc: "https://docs.google.com/document/d/1z-32_FCLUUtyMShm1UcZHLcIWM_iA_nWe1gJ_MGEjyE/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/98c3923b-baa3-4d23-a932-7264af385993", slide: "https://drive.google.com/file/d/1Q1tyl8V-pN5G3iFPlnD1MeG9ZrTVAQ5i/view" },
                  { id: 'ph27', title: "Antihypertensives", gdoc: "https://docs.google.com/document/d/1A5qtwlxnEJwqP2Ky3oIuIT31L3V8MVEq3LZZeZ17EJk/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/9e09e611-2d00-4c90-aea2-092895e07884", slide: "https://drive.google.com/file/d/1V_l2KhPDhpUFlvDPGuN2CNh9_ZcnIoO9/view" },
                  { id: 'ph28', title: "Anti anginal drugs", gdoc: "https://docs.google.com/document/d/1SLW82aXxAZRvcdtRZdGwEPBo14NhAJFkykWGy4XBv-I/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/063fe842-e894-4f3c-9a02-c2700baaecb4", slide: "https://drive.google.com/file/d/1kV4xNnGD40YntDSDyD3EBXyhyRt-BpaZ/view" },
                  { id: 'ph29', title: "Drug Treatment of Joint Diseases - Gout and Arthritis", gdoc: "https://docs.google.com/document/d/1P2vOHoaTnB_htCTiDXzDkZjKlv2PXiBAZY-aNaIq8Go/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/b2df7c66-e911-4312-a058-82200db99beb", slide: "https://drive.google.com/file/d/1eJZuFHJslBCasMUfirCidYbKmQb4OLJK/view" },
                  { id: 'ph30', title: "Drugs Used in Heart Failure", gdoc: "https://docs.google.com/document/d/1slT3B0Q33su8CT1FFrdSpRs8KV2HJmWgWLD5Ra0oseQ/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/64c379e4-ea8b-4f45-9631-de5840800eb5", slide: "https://drive.google.com/file/d/1QKoSiaNYfpkU7KnyMOLTKi5Zepr-C6uy/view" },
                  { id: 'ph31', title: "Antiarrhythmic Agents", gdoc: "https://docs.google.com/document/d/17gGb4J33j-exvtw88T1diGgdAR1TYhqyAcS-cPtAUQo/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/36593cdb-0ea7-4833-9205-448c40579aef", slide: "https://drive.google.com/file/d/1jbO7BSTi_Gq6eif3emzcJM7m_incvjNh/view" },
                  { id: 'ph32', title: "Prescription Writing", gdoc: "https://docs.google.com/document/d/1h5LQo-rC7qE98j1Y4Wpa3_IeEKJZlgSowxHDzLjqUCw/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/9ef16c4f-5905-48a6-8b87-cdfe9a24c8fe", slide: "https://drive.google.com/file/d/1iIWVkgRytB3sXL6ThzbjDBG_eHdUoZzy/view" },
                  { id: 'ph33', title: "Insulin and Oral Hypoglycemics", gdoc: "https://docs.google.com/document/d/1x_LD1LEowvoiXz7JjzehJsPdTMLsrUvzEmSJl6HD-8E/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/ad730696-9f29-46d1-a633-4996d6ed583f", slide: "https://drive.google.com/file/d/13cI8vvOI_S-TsDbttUdg-YQfS3KaTrw-/view" },
                  { id: 'ph34', title: "Vaccines: Pharmacology and Immunology", gdoc: "https://docs.google.com/document/d/1n-71SkcrNvw032birAOuX46YncwE14dCqZTNRd1C8WM/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/489cad00-d297-49de-abff-5f24a2fd8982", slide: "https://drive.google.com/file/d/16zjiRSbylsKt9-qsFU-wt9_pxYGZD_er/view" },
                  { id: 'ph35', title: "Estrogens/Progestins/Contraceptives", gdoc: "https://docs.google.com/document/d/10yd6fAW3vHC28dWtnVnLffr_E6dqMsb4XvEiq9_7Vf8/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/bca28936-9fd2-414d-bde4-e844397e6165", slide: "https://drive.google.com/file/d/111CYr74-Jos3fLY9UOVuEJvKn2-D1-AT/view" },
                  { id: 'ph36', title: "Chelators", gdoc: "https://docs.google.com/document/d/12J3KrHd2tmtj4JcYvdxtimqqnlMu_6B9z_9n7gNjbjo/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/4783b621-e3b1-433a-9e35-2f68870b0750", slide: "https://drive.google.com/file/d/1mWuDuoYXDcMHVLtlFEp4Kys2eCbUdiek/view" },
                  { id: 'ph37', title: "Antimalarials", gdoc: "https://docs.google.com/document/d/1Pz5Xeii-jYUo2nJMMnnpH9j1Xns1pLWzqdP4S6B_zfk/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/55075464-9e17-42b2-a3f5-1dd852ad2182", slide: "https://drive.google.com/file/d/1CM6AZXAad0b998Cr2rhZWM_0GFHhTxik/view" },
                  { id: 'ph38', title: "Anti - Parasitic Agents", gdoc: "https://docs.google.com/document/d/1vZF_8W2n0O-7eQEyzlA3cBBo8lkjfvHRspHMr9-AkE4/edit", nlm: "https://notebooklm.google.com/notebook/2fa9e108-2983-42b2-a614-b8b988286c31", slide: "https://drive.google.com/file/d/1krFT5V0f-3dLO0OgOMFpXUuUlYN0qNfz/view" },
                  { id: 'ph39', title: "Immunopharmacology", gdoc: "https://docs.google.com/document/d/1RuwVLgAvKaLGpZnh5cVWvpzNlRjOrn9xudLxZKBecw0/edit", nlm: "https://notebooklm.google.com/notebook/1fee9720-433d-4f99-8cd7-1ec4b6d183ea", slide: "https://drive.google.com/file/d/1SzzDAU4nFg1BDndbzb3qaBovyA5XZCN2/view" },
                  { id: 'ph40', title: "Anti - Parkinson Drugs", gdoc: "https://docs.google.com/document/d/1jP0vlmaiSCpqQOD6YtAgm29bftVbelzqfCXyfGziTGA/edit", nlm: "https://notebooklm.google.com/notebook/eb853cee-8370-4c5c-a006-b6932eb0c0a1", slide: "https://drive.google.com/file/d/17NEN9wLpY3CfPZ3BGSJgsnAtmELEzQee/view" },
                  { id: 'ph41', title: "Pharmacokinetics", gdoc: "https://docs.google.com/document/d/17yKM3ceJcOaFadP9ZRuRODIQfz9R1q7SCCJp4Fq2bMs/edit", nlm: "https://notebooklm.google.com/notebook/bb9afac9-7013-4104-b411-4ee93a7116c0", slide: "https://drive.google.com/file/d/1Ibz_6F2NWsv5-Iqj7McN0m3Y7tU53LoP/view" },
                  { id: 'ph41a', title: "Tocolytics & Oxytocics", gdoc: "https://docs.google.com/document/d/1v_lVDuge6An7MB2Xho8Cab63jVU3rQcXG98_NFMu8eE/edit?usp=drivesdk", nlm: "https://notebooklm.google.com/notebook/726aba3b-7e33-466f-88eb-bfe13521f93c", slide: "https://drive.google.com/file/d/1R35608mH__YPu9BhqLkbGyq8In8h5p60/view" },
                  { id: 'ph41b', title: "Drugs of Abuse", gdoc: "https://docs.google.com/document/d/1UtImkh52sLaPrQmxe0nsNxCpJKBj8w9CxCIHt5x3pIU/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/bb9cc387-37bf-4a8f-ba4e-a0ea5c5ed217", slide: "https://drive.google.com/file/d/1Iv7at22X78R1Erc5G6vRebbRZYGFA-Lh/view" },
                  { id: 'ph41c', title: "Cholinergics I", gdoc: "https://docs.google.com/document/d/1o6DtBtUuElp5pcUdhCuisbtvB1ssd-SI5NWrkoBtIC0/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/91414696-bb1a-4d67-93f6-d76c0a1f4722", slide: "https://drive.google.com/file/d/1AVmvk7Lb24C7lx6OBbfS1BkmRd50fpYy/view" },
                  { id: 'ph41d', title: "Cholinergics II", gdoc: "https://docs.google.com/document/d/1JXBhAyeQjqt4cJoRDTP5KGJN1GfNp18dKNFJwbVY6gE/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/2021942b-163e-48b0-a7e6-e852d03e8d7c", slide: "https://drive.google.com/file/d/1F_TthSS1P9t-oFCoeKwROrAjCHBkE767/view" },
                  { id: 'ph41e', title: "Acute and Chronic Metal Poisoning", gdoc: "", nlm: "", slide: "https://drive.google.com/file/d/1sfbtlSMOlipBritg4yoNgdsvQmN0LLJr/view" },
                     // ADD NEW TOPIC RIGHT HERE:
                //{ id: 'cp11', title: "My Brand New Topic", gdoc: "https://...", nlm: "https://..." },
                ]
              },
              {
                instructor: "Lecturer Emmanuel Emeka Ubah",
                topics: [
                  { id: 'ph42', title: "Principles of Antimicrobial Therapy", gdoc: "https://docs.google.com/document/d/1z1Der-n6RCXJfAnMJnFl5Tnch3DuT7V_m0sM0gyTMOw/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/3fa6ffcd-7ecd-4beb-a0b0-6c3a1e2dd27c", slide: "https://drive.google.com/file/d/194Ac8rRNwxqVmJTONmueJ_zmwqLwlrnA/view" },
                  { id: 'ph45', title: "Beta-Lactams and other Cell wall Inhibitors", gdoc: "https://docs.google.com/document/d/1-MAI7CZcXGHx8V9PMEjXid3HL-ZxtrMibCtGV0asDAg/edit", nlm: "https://notebooklm.google.com/notebook/52165bf7-2118-4ade-aec3-b1a4ba2c540e", slide: "https://drive.google.com/file/d/1e_YZ0Q1oykpm6zVbYfWA86F3AVzXJbFa/view" },
                  { id: 'ph48', title: "Tetracyclines, Macrolides, Clindamycin, Chloramphenicol, Streptogramins, & Oxazolidinones", gdoc: "https://docs.google.com/document/d/1TtP8Ge7rWJ_Wbu3C9NlX7H5IT_jQR-TDz9PPbiu4E8o/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/659de83c-3e4b-458f-a3a5-89cf712d3372", slide: "https://drive.google.com/file/d/1IvTPKHUKkG3avc_IQaW-gqfdAbjvbgUy/view" },
                  { id: 'ph51', title: "Drugs Used in Asthma", gdoc: "https://docs.google.com/document/d/1uvd7UHAc9crBhKobvgelRX_O0vq8IHYhjJ8Sk0XaUSU/edit", nlm: "https://notebooklm.google.com/notebook/cba0ecf8-dcc1-4e72-a6e5-d289445f9691", slide: "https://drive.google.com/file/d/1fP9qztWJltJGcV4ctmkGd-tuHToA9n6Q/view" },
                  { id: 'ph53', title: "Antitussives and Cough Suppressants", gdoc: "https://docs.google.com/document/d/16X__M-PEcOKx6ofqCH-A2B0nNO96ZlQEwuoKDU9nvFs/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/eb0eec5d-a592-4e37-a3fa-5dc3e8f85244", slide: "https://drive.google.com/file/d/1HX8uo3zb0pCTCqASG2pZTMopcErwqICu/view" },
                  { id: 'ph54', title: "COPD, Allergic Rhinitis, Antihistamines", gdoc: "https://docs.google.com/document/d/1BeIUhjtjhtq1gmMyLqtl2q1qzFD4_EXEgLW4RxTf7rI/edit?usp=sharing", nlm: "", slide: "https://drive.google.com/file/d/1zytEgQ8ni_tL-UzUOZzv-lSjsdCSjTM7/view" },
                  { id: 'ph55', title: "Respiratory Stimulants", gdoc: "https://docs.google.com/document/d/1gvWRweMwgKhmn7szIw1HUygpJ0rgLwmvhr-_KBUc6nk/edit?usp=sharing", nlm: "", slide: "https://drive.google.com/file/d/1Ag3XvtNwynBiXx8QiXiQdehtPUHVRmbw/view" },
                  { id: 'ph56', title: "Oxygen Therapy", gdoc: "https://docs.google.com/document/d/1D-Q7L5Pkuq6lYkUVyE3infC21KbQS0BN5xtM2n-SDv4/edit", nlm: "https://notebooklm.google.com/notebook/3d7a0e15-e151-44ba-8ac7-484660173fbf", slide: "https://drive.google.com/file/d/1u40tsiwsbvmIjAzR68jU4qxlw5SXx7AO/view" },
                  { id: 'ph57', title: "Alpha Adrenergic Agonists", gdoc: "", nlm: "" },
                  { id: 'ph58', title: "Intranasal Cromolyn", gdoc: "", nlm: "" },
                  { id: 'ph59', title: "Anaemia Drug Therapy", gdoc: "https://docs.google.com/document/d/1Ww61e8A3yV_kk8p1Cbn2W-_nYNyplXTw_JIQBMXpdVM/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/c96b46db-65a0-4808-a01c-c6bafd0a9a5f", slide: "https://drive.google.com/file/d/1l4WngXrXlzG5R1XvSPt0nStj1YKHAZwy/view" },
                  { id: 'ph61', title: "Vitamins", gdoc: "https://docs.google.com/document/d/1lEfL62x7BG7mt7H5f-vrunnV4xM_9oJwPC5SkYqw5v4/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/b8fcafe5-f175-4fd7-8ac2-f4d340a37c99", slide: "https://drive.google.com/file/d/18jrzZTwHYIxU924GPQJ5HWhJlS43vUbe/view" },
                  { id: 'ph61a', title: "Alzheimer's", gdoc: "https://docs.google.com/document/d/154s_moYPe5JHbrfzLBUbADgy1U0cyv4eFdql3Ip1UqU/edit?usp=drivesdk", nlm: "https://notebooklm.google.com/notebook/96321c66-e909-48ea-ad32-67c19b6e4297", slide: "https://drive.google.com/file/d/1ttPd5kKN4NUGwUTnMqv-nZ583acpQ2rZ/view" },
                  { id: 'ph61b', title: "Antidepressants", gdoc: "https://docs.google.com/document/d/19F9izPcsM2gJzWqVsEHmV3jaHxvG3ep1jWOLj71pOEU/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/57b987ec-62f0-4458-bb28-3f80075ef625", slide: "https://drive.google.com/file/d/1b_9loA02iPJfQTQ5huhIARQ5rS6VW7pF/view" },
                  { id: 'ph61c', title: "Opioids", gdoc: "https://docs.google.com/document/d/1fBPaaj0OR_kfVmYpMFSr7YyiE1RjD_rA5tq6ji_4iPM/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/7d9ffaef-93d0-4f8f-abdd-e7dd4095e84e", slide: "https://drive.google.com/file/d/1GMrEjELSRRrcTMBe5DnVicBArY64MwmS/view" },
                  { id: 'ph48a', title: "Fluoroquinolones (Ciprofloxacin)", gdoc: "", nlm: "", slide: "https://drive.google.com/file/d/1X9P1ZtV5VzotkenIIujA1_lY3Wsoqjoa/view" },
                  { id: 'ph61d', title: "Sedatives and Hypnotics", gdoc: "", nlm: "", slide: "https://drive.google.com/file/d/1kfLMv8-q442ap1gINlGN_AqKikIsSmW0/view" },
                     // ADD NEW TOPIC RIGHT HERE:
                //{ id: 'cp11', title: "My Brand New Topic", gdoc: "https://...", nlm: "https://..." },
                ]
              },
              {
                instructor: "Mr. Eric O. Irinmwinuwa",
                topics: [
                  { id: 'ph63', title: "Immunopharmacology", gdoc: "https://docs.google.com/document/d/16HOJPuxKY_ZUK8mHtDLH434vzmSy-0odqsb6SQgBeVA/edit?usp=sharing", nlm: "", slide: "https://drive.google.com/file/d/1PdPSQ_AfFz50XBbe6RMVFVMIxQSVC4-1/view" },
                  { id: 'ph66', title: "Minerals", gdoc: "https://docs.google.com/document/d/1zSewvCAJEB_fsnI4nRm2n4MGvoaVGPmfjPG2xM05ENc/edit?usp=sharing", nlm: "", slide: "https://drive.google.com/file/d/1XI9bg0VqpATTuLJ5iDlV3ZCFL0ApmzKv/view" },
                  { id: 'ph67', title: "Agents that affect Calcification", gdoc: "", nlm: "", slide: "https://drive.google.com/file/d/1Q4si2ubXmt0Brj2LoeXUeNVWrsuqthne/view" },
                  { id: 'ph68', title: "Anti-coagulants, Fibrinolytics, Antifibrinolytics and Antiplatelet Agents", gdoc: "https://docs.google.com/document/d/1aHsvb6BgzL5vRRBvKkHma2NqVLb-Df30OZLMPJlIQFI/edit", nlm: "", slide: "https://drive.google.com/file/d/1ACOxUQr4ZcPIvLYIOBrTLqzMvRvYOdtt/view" },
                  { id: 'ph73', title: "Lipid Lowering Agents", gdoc: "https://docs.google.com/document/d/1i7qn2PrOOk7XaOLNoc4T1cEEP6EUdgD-EUHvFLHEAgU/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/9ec9fa2c-313d-4cf6-93e8-b504bd24baff", slide: "https://drive.google.com/file/d/1ACOxUQr4ZcPIvLYIOBrTLqzMvRvYOdtt/view" },
                  { id: 'ph73b', title: "Androgens & Steroids", gdoc: "", nlm: "", slide: "https://drive.google.com/file/d/1ACOxUQr4ZcPIvLYIOBrTLqzMvRvYOdtt/view" },
                  { id: 'ph73ba', title: "Growth Hormone & Prolactin Pharmacology", gdoc: "https://docs.google.com/document/d/1zTzRiRm-zQ98w1E-wLU0_Nn3wHGx09vTLEXmF-dsRm4/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/2e0e1a63-201a-430a-8d94-23706cad0ce9", slide: "https://drive.google.com/file/d/1ACOxUQr4ZcPIvLYIOBrTLqzMvRvYOdtt/view" },
                  { id: 'ph73c', title: "Agents in Renal Failure & Antihelminths", gdoc: "https://docs.google.com/document/d/1VXkLCrupYoEDqpx3p2w53NJc-bxhvWYWDvpGOiBIXtQ/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/cd70aea7-5281-468d-b6e3-9bb7fb1bca5a", slide: "https://drive.google.com/file/d/1DGzbgk0zz0z2zf66tRSqpcLp-Dyt1U6M/view" },
                  { id: 'ph73d', title: "Thyroid & Anti-thyroid drugs", gdoc: "https://docs.google.com/document/d/1BUfYTsvdlwwUAOBILAzaIWwmjqqge0s9CYqhmtOEtUM/edit?usp=sharing", nlm: "", slide: "https://drive.google.com/file/d/1ACOxUQr4ZcPIvLYIOBrTLqzMvRvYOdtt/view" },
                  { id: 'ph73e', title: "Antimanic Agents", gdoc: "https://docs.google.com/document/d/1c2PV_a_0ZQrbumWlEyQ2XoawGDwdHqo8u5e7-KQtn8Q/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/5452fda3-cd4b-4096-9fd4-e2ae0a9ac661", slide: "https://drive.google.com/file/d/1phZEBYg6Dl6HrrWQN2OSMTNO98VBr-Jo/view" },
                  { id: 'ph63a', title: "Immunity Overview", gdoc: "", nlm: "", slide: "https://drive.google.com/file/d/1FK1u4SGZTEj5qHC73ql_vOEukcdfUD8e/view" },
                  { id: 'ph73f', title: "Antipsychotics (Neuroleptics)", gdoc: "", nlm: "", slide: "https://drive.google.com/file/d/1UNiOIlcDLolFTfGZsIPzpab-86N4xkA9/view" },
                     // ADD NEW TOPIC RIGHT HERE:
                //{ id: 'cp11', title: "My Brand New Topic", gdoc: "https://...", nlm: "https://..." },
                ]
              },
              {
                instructor: "Mrs Ezinne C. Okoroafor",
                topics: [
                  { id: 'ph74', title: "Antifungal Agents", gdoc: "https://docs.google.com/document/d/1tredmXB38sFNCmeKsag5A1kZc_lRJ-jo8oPcZ9AJklY/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/631782dd-9df6-4d53-b7a1-01513fbccdcf", slide: "https://drive.google.com/file/d/1hsEIZmrCm3s9a40-qxFl28aTKzGiyOIo/view" },
                  { id: 'ph75', title: "Drug Treatment of Malaria", gdoc: "https://docs.google.com/document/d/1K2yg2K8lPOdacTBvjb96kNSA1Jnd8T8X7LBgSK_nrYw/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/82ecafc0-a2a0-462e-9cc6-15575e3d5966", slide: "https://drive.google.com/file/d/1fNdR39tLkGWbmTvXvaunI5CblBWJq6ht/view" },
                  { id: 'ph76', title: "Amoebiasis", gdoc: "https://docs.google.com/document/d/1etPCDrHgojF5TltQQ5XGcF1BJtBfopBMLYU74VrvhIc/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/f6d9e015-22d1-4b72-99c0-d42d99945650", slide: "https://drive.google.com/file/d/1Fh04z-xIm9KXZ9LCsihdXGyoNZe_x3Iz/view" },
                  { id: 'ph77', title: "Chemotherapy of Tuberculosis & Leprosy", gdoc: "https://docs.google.com/document/d/1Bhx4m3Vnl1_JkJfLRkIuuTNm8FAXo5O9W_WM2NyEv6c/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/3e317448-ab3a-4b10-890a-130b8abde06f", slide: "https://drive.google.com/file/d/1-LxhMAWApOSJ9VqVM9kOxS6_WEmIRj00/view" },
                  { id: 'ph80', title: "Drugs active on skin and mucous membranes", gdoc: "https://docs.google.com/document/d/1SnaF00ottANS4DKg66Ftnjk-19sNU85-HizEey3439A/edit", nlm: "https://notebooklm.google.com/notebook/026ce241-d7c4-42d9-9e4b-f8851ca4b567", slide: "https://drive.google.com/file/d/1WEgSqxDmuiFzB441dh3LCTagMQGuWWi5/view" },
                  { id: 'ph81', title: "GIT Pharmacology", gdoc: "https://docs.google.com/document/d/1lQwmgxmfMWVDNX9JkV3nC8rrWsL0k-pQNGRQrGWheag/edit", nlm: "https://notebooklm.google.com/notebook/e7aacc5a-ee4a-41a9-a3cc-c4567dbbd4f6", slide: "https://drive.google.com/file/d/1w-RGQGJ9ZCPXCm-cYkRI4H_9p5gFBDN8/view" },
                  { id: 'ph83', title: "Renal Systemic Pharmacology", gdoc: "https://docs.google.com/document/d/1M5QsCOafxhFDijqt9iThH5ymcFDX1uipINaHGCMW_VQ/edit", nlm: "https://notebooklm.google.com/notebook/0c92108c-2ce0-4693-be80-6f4660f83242", slide: "https://drive.google.com/file/d/1sxOPEB8UPOMfaVgZfa-JCdEpixAn3FkX/view" },
                  { id: 'ph84', title: "CNS Pharmacology: CNS Stimulants, Psychomimetic Agents, Anti-epileptic Drugs", gdoc: "https://docs.google.com/document/d/1qYJLPxzNyG2xT4G5dVwz9a8SSw9YXG99_sTGiReDG28/edit?usp=sharing", nlm: "https://notebooklm.google.com/notebook/3b8c3f04-4eca-4554-a3b6-d11d35c876f1", slide: "https://drive.google.com/file/d/1Sm58p542_4OKzQmeIz0rzZxlsyiqqcLy/view" },
                     // ADD NEW TOPIC RIGHT HERE:
                //{ id: 'cp11', title: "My Brand New Topic", gdoc: "https://...", nlm: "https://..." },
                ]
              }
            ]
          }
];
