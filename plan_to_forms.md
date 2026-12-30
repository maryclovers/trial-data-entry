# From the plan to the forms

Every form, the part of the plan it comes from, and the visits it is filled in at. ET is leaving early and RT is coming back after leaving. This page is written by `build_files.js`, so it cannot disagree with the real forms.

| Form | From | 1 | 2 | 3 | 4 | 5 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | ET | RT |
|---|---|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| Visit date | SoE | x | x | x | x | x | x | x | x | x | x | x | x | x | x |
| Consent | S3.4.1 | x |  |  |  |  |  |  |  |  |  |  |  |  |  |
| About the patient | S3.4.2.1 | x |  |  |  |  |  |  |  |  |  |  |  |  |  |
| Hachinski score | S3.4.2.1 [4] | x |  |  |  |  |  |  |  |  |  |  |  |  |  |
| Memory test (MMSE) | S3.4.2.1 [3] | x |  |  |  |  |  |  |  |  |  |  |  |  |  |
| Physical exam | SoE | x |  |  |  |  |  |  |  |  |  |  | x | x |  |
| Past illnesses | SoE | x |  |  |  |  |  |  |  |  |  |  |  |  |  |
| Habits | SoE | x |  |  |  |  |  |  |  |  |  |  |  |  |  |
| Chest X-ray | SoE | x |  |  |  |  |  |  |  |  |  |  |  |  |  |
| Brain scan | S3.4.2.1 [5] | x |  |  |  |  |  |  |  |  |  |  |  |  |  |
| Blood for Apo E | SoE |  |  |  | x |  |  |  |  |  |  |  |  |  |  |
| Can they join? | S3.4.2 | x |  |  |  |  |  |  |  |  |  |  |  |  |  |
| Given a study number | SoE |  |  | x |  |  |  |  |  |  |  |  |  |  |  |
| Blood pressure, pulse and temperature | S3.9.3.4.1 | x | x | x | x | x | x | x | x | x | x | x | x | x | x |
| 24-hour heart monitor on | S3.9.3.4.2 |  | x |  |  |  |  |  |  |  |  |  |  |  |  |
| 24-hour heart monitor off | S3.9.3.4.2 |  |  | x |  |  |  |  |  |  |  |  |  |  |  |
| ECG | S3.9.3.4.2 | x |  |  | x | x | x | x | x | x | x | x | x | x |  |
| Test patch, no drug in it | SoE | x |  |  |  |  |  |  |  |  |  |  |  |  |  |
| Blood tests | S3.9.3.3 | x |  |  | x | x | x | x | x | x | x | x | x | x |  |
| Extra blood tests, first visit only | S3.4.2.2 [28] | x |  |  |  |  |  |  |  |  |  |  |  |  |  |
| HbA1c | S3.4.2.2 [30] | x |  |  |  |  |  |  |  |  |  |  |  |  |  |
| Urine test | S3.9.3.3 | x |  |  | x |  |  |  | x |  |  | x |  | x |  |
| Blood for drug level | S3.9.2 |  |  | x | x | x | x |  | x |  | x |  |  | x |  |
| Patches | S3.6 |  |  | x | x | x | x | x | x | x | x | x | x | x |  |
| ADAS-Cog | S3.9.1.1 |  |  | x |  |  |  | x |  | x |  | x |  | x | x |
| CIBIC+ | S3.9.1.1 |  |  | x |  |  |  | x |  | x |  | x |  | x | x |
| DAD | S3.9.1.1 |  |  | x |  |  |  | x |  | x |  | x |  | x | x |
| NPI-X | S3.9.1.1 |  |  | x | x | x | x | x | x | x | x | x | x | x | x |
| What the carer thinks of the patches | S3.9.1.1 |  |  |  |  |  |  |  |  |  |  |  | x | x |  |
| Why they stopped | the real trial's own form |  |  |  |  |  |  |  |  |  |  |  | x | x |  |
| Other medicines | SoE | x |  | x | x | x | x | x | x | x | x | x | x | x | x |
| Anything that went wrong | S3.9.3.2 | x | x | x | x | x | x | x | x | x | x | x | x | x | x |

## The 64 checks

22 of them are mine. The plan does not ask for those, I put them in because somebody typing fast will need them.

| | Form | What the nurse reads | What happens | From |
|---|---|---|---|---|
| 1 | Visit date | That date has not happened yet. | Will not save | mine |
| 2 | Visit date | That is before an earlier visit. | Will not save | mine |
| 3 | Visit date | This visit is more than 7 days away from when the plan wants it. | Saves and asks | SoE, and the 7 days is mine |
| 4 | Consent | Both the patient (or their legal representative) and the carer have to sign before anything else happens. | Will not save | S3.4.1 |
| 5 | Consent | Consent is dated after the first visit. Nothing can be done to them before they sign. | Will not save | S3.4.1 |
| 6 | About the patient | They are under 50. | Cannot join | S3.4.2.1 [1] |
| 7 | About the patient | Women have to be past the menopause to join. | Cannot join | S3.4.2.1 [1] |
| 8 | About the patient | That makes them over 100. Is the year right? | Saves and asks | mine |
| 9 | Memory test (MMSE) | The memory test only goes from 0 to 30. | Will not save | attachment LZZT.6 |
| 10 | Memory test (MMSE) | The score has to be between 10 and 23 to join. | Cannot join | S3.4.2.1 [3] |
| 11 | Hachinski score | The Hachinski score is over 4. | Cannot join | S3.4.2.1 [4] |
| 12 | Brain scan | The brain scan is more than a year old, so they need a new one. | Cannot join | S3.4.2.1 [5] |
| 13 | Brain scan | The scan does not fit Alzheimer's. | Cannot join | S3.4.2.1 [5] |
| 14 | Can they join? | One of the things that must be yes is a no. | Cannot join | S3.4.2.1 |
| 15 | Can they join? | One of the things that must be no is a yes. | Cannot join | S3.4.2.2 |
| 16 | Can they join? | This does not agree with the scores you already put in. | Saves and asks | S3.4.2.1 [3] and [4] |
| 17 | Given a study number | They have not passed every joining question, so they cannot get a study number. | Will not save | S3.4.2.3 |
| 18 | Given a study number | There is no signed consent. | Will not save | S3.4.1 |
| 19 | Given a study number | The first visit's blood tests, ECG and exam have to be in first. | Will not save | SoE |
| 20 | Blood pressure, pulse and temperature | The top number has to be higher than the bottom one. | Will not save | mine |
| 21 | Blood pressure, pulse and temperature | That blood pressure is unusual. Is it typed right? | Saves and asks | mine |
| 22 | Blood pressure, pulse and temperature | That pulse is unusual. Is it typed right? | Saves and asks | mine |
| 23 | Blood pressure, pulse and temperature | Resting pulse under 50 or over 100 keeps them out. | Cannot join | S3.4.2.2 [17] |
| 24 | Blood pressure, pulse and temperature | That looks like Fahrenheit. This box is Celsius. | Will not save | mine |
| 25 | Blood pressure, pulse and temperature | That temperature is unusual. Is it typed right? | Saves and asks | mine |
| 26 | Blood pressure, pulse and temperature | The top number dropped by 20 or more when they stood up. Ask if they felt dizzy. | Saves and asks | mine, because the plan watches for fainting |
| 27 | Physical exam | That weight or height is unusual. Is it typed right? | Saves and asks | mine |
| 28 | Physical exam | The weight changed by more than 10% since the last exam. | Saves and asks | mine |
| 29 | Physical exam | Say what was found. | Will not save | mine |
| 30 | ECG | A heart rate of 50 or less on the first ECG keeps them out. | Cannot join | S3.4.2.2 [16] |
| 31 | ECG | That heart rate is unusual. Is it typed right? | Saves and asks | mine |
| 32 | 24-hour heart monitor off | It needs at least 8 hours, with 3 of them asleep, to be any use. | Saves and asks | S3.9.3.4.2 |
| 33 | 24-hour heart monitor off | More hours asleep than it recorded. | Will not save | mine |
| 34 | Blood tests | ALT is over 120. Test again every week. | Tells you to do something | S3.9.3.3 |
| 35 | Blood tests | The liver results are very high. Test again within 2 days and tell the sponsor. | Tells you to do something | S3.9.3.3 |
| 36 | Blood tests | Eosinophils are over 1.5. Test every 2 weeks and tell the medical monitor. | Tells you to do something | S3.9.3.4 |
| 37 | Blood tests | Eosinophils are over 0.6. Repeat the blood count at every visit until it settles. | Tells you to do something | S3.9.3.4 |
| 38 | Blood tests | One of these is so far out it may be a typing mistake. | Saves and asks | mine |
| 39 | Extra blood tests, first visit only | Folate or B12 is outside the limits in the plan. | Cannot join | S3.4.2.2 [28] |
| 40 | Extra blood tests, first visit only | TSH is outside the limits in the plan. | Cannot join | S3.4.2.2 [28] |
| 41 | Extra blood tests, first visit only | A positive syphilis screen needs the second test, and it keeps them out unless something else explains it. | Saves and asks | S3.4.2.2 [29] |
| 42 | HbA1c | HbA1c over 9.5% keeps them out. | Cannot join | S3.4.2.2 [30] |
| 43 | HbA1c | They need an HbA1c, because they are diabetic or their glucose was over 200. | Saves and asks | S3.4.2.2 [30] |
| 44 | Blood for drug level | Without the exact time, the drug level is no use. | Will not save | S3.9.2 |
| 45 | Blood for drug level | The patch went on after the blood was taken, or more than 2 days before it. Check both times. | Saves and asks | S3.9.2 |
| 46 | Patches | They cannot bring back more than they were given. | Will not save | mine |
| 47 | Patches | The dose was cut or missed in the last 24 hours, so this visit should be moved. | Tells you to do something | S3.6 |
| 48 | Patches | A patch came off on 3 or more days this month. Tell the research doctor. | Tells you to do something | S3.6 |
| 49 | ADAS-Cog | The first 11 parts go from 0 to 70, and all 14 from 0 to 90. | Will not save | attachment LZZT.2 |
| 50 | ADAS-Cog | All 14 parts cannot be less than the first 11, or more than 20 above them. | Will not save | attachment LZZT.2 |
| 51 | CIBIC+ | This score is a whole number from 1 to 7. | Will not save | attachment LZZT.3 |
| 52 | DAD | A percent goes from 0 to 100. | Will not save | mine |
| 53 | NPI-X | This score goes from 0 to 108. | Will not save | the analysis plan, 14.1 |
| 54 | Anything that went wrong | It stopped before it started. | Will not save | mine |
| 55 | Anything that went wrong | It cannot be still going on and have a stop date. | Will not save | mine |
| 56 | Anything that went wrong | This started before they signed consent, so it belongs in past illnesses. | Saves and asks | S3.9.3.2 |
| 57 | Anything that went wrong | Serious needs a reason, such as death, hospital or life-threatening. | Will not save | S3.9.3.2.2 |
| 58 | Anything that went wrong | Serious. Phone it in now, then put the date you did it. | Tells you to do something | S3.9.3.2.1 |
| 59 | Anything that went wrong | They fainted. The research doctor has to know straight away. | Tells you to do something | S3.9.3.4.2 |
| 60 | Anything that went wrong | A death or a hospital stay is always serious. | Saves and asks | S3.9.3.2.2 |
| 61 | Other medicines | It stopped before it started. | Will not save | mine |
| 62 | Other medicines | They cannot still be taking it and have stopped. | Will not save | mine |
| 63 | Other medicines | That medicine is on the plan's list, and they have not been off it long enough. | Saves and asks | S3.4.2.2 [31] |
| 64 | Consent | Put the date it was signed. | Will not save | mine |
