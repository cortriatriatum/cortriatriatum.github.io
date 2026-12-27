---
title: "The Sampling Rate in Healthcare Is Abysmal"
date: 2022-04-13
updated: 2026-12-27
pdf: /docs/essays/Mathews_2022_Sampling_Rate_Healthcare.pdf
keywords: "sampling rate, remote patient monitoring, preventive care, health data, ambulatory blood pressure, wearables, essay"
description: "More frequent check-ins and monitoring, combined with integrated data, could make care measurably preventive."
route: "S"
route_color: "#808183"
route_text: "#FFFFFF"
transfers: [medicines-missing-experiments]
image: /img/og/sampling-rate-healthcare.png

# Check yourself (see WRITING.md). Each "source" is copied word for word from the essay below;
# tools/check_site.py fails the build if the essay stops saying it.
prompts:
  - id: aliasing
    q: "Sampling a signal too slowly loses detail. What worse thing can it do?"
    a: "It can make you misread the signal entirely. Engineers call this distortion aliasing."
    source: "Sample too slowly and the signal is misread"
  - id: rate
    q: "By the essay’s rough estimate, how often do physicians sample the health of the U.S. population?"
    a: "About three times a year, for about four in five people. It is approximate: the visit count is from 2018 and the share of people seen is from 2020."
    source: "physicians sample the health of four in five people about three times a year"
  - id: masked
    q: "How does blood pressure show that sparse sampling can mislead, not just miss things?"
    a: "In masked hypertension, the clinic reading looks normal while pressure over the day runs high. In a study of 59,124 patients, it carried about the same added risk of death as sustained hypertension, which the clinic does catch."
    source: "normal in clinic but high over the day"
  - id: cost
    q: "In signal processing, sampling faster costs storage and power. What does it cost in medicine?"
    a: "Each extra measurement is another chance for noise, a false alarm, or a finding that leads to unneeded tests and treatment. In the Apple Heart Study, only 34 percent of notified participants who later wore an ECG patch showed atrial fibrillation on it."
    source: "every extra measurement is another chance for noise, a false alarm"
  - id: conditions
    q: "An implanted monitor found three times as much atrial fibrillation but did not significantly reduce strokes. Under what three conditions does the essay say faster sampling helps?"
    a: "The signal tracks the harm we want to prevent, the rate matches how fast the signal changes, and someone can act before the next sample."
    source: "the signal tracks the harm we want to prevent, the rate matches how fast that signal changes, and someone can act before the next sample"
  - id: apply
    kind: apply
    q: "Pick one signal you rely on, in yourself, a patient, or a machine. How often is it sampled, what could happen between samples, and what would you do differently if you saw it?"

# Provenance. The original is shown on the page under "Original", compared word by word under "Markup",
# and printed in the PDF appendix. Never edit it after publishing.
original_title: "Venture’s Opportunity to Commercialize a Preventative Healthcare System"
original_date: "2022-04-13"
original: |
  When I was first introduced to the concept of sampling rates, I was too anxious about getting through signal processing class to expand its implications in other contexts. Sampling is the process of discretely (separately and individually) recording a continuous event or signal at multiple time points i.e. breaking up a long continuous signal into multiple individual recordings. At an appropriate sampling rate, although there is a limit, the continuous signal could be recreated.

  I think of flip books – individually drawn pictures sequenced to produce a moving animation. In fact, recorded videos are simply individual pictures sequenced at an appropriate frame rate, that is, individual pictures shown in a fast enough succession. If the sampling rate is too low or too high, the continuous signal may be inappropriately interpreted. As I listen to recorded music or stream a movie, I’m enjoying the fruits of optimized sampling rates.

  The concept of sampling rate has stuck with me from my undergraduate education through my medical training. When applied to healthcare, the question arises, how often do we “sample” our own health? How is this data recorded, where is it available, and who is it available to? Which signals of our bodies should be paid attention to? Is this data being sent to the local hospital? Are there engineers and software developers working with physicians and epidemiologists to scale data monitoring efforts and prevent adverse outcomes? Are these efforts integrated across institutions and communities? Sadly, some technological advances arrive at a snail’s pace to the realm of healthcare. This leaves a gap between increasing consumer demand and lagging service and product delivery. Herein lies an opportunity for venture capital to invest in companies creating a healthcare system that drives better outcomes for patients and communities through remote monitoring and data integration.

  Increasing healthcare consumer demand as a result of an aging population is a worrying scenario. There is indeed a pressing case to drastically increase the efficiency and nature of healthcare delivery, not only in the United States but globally over the next decade. As of October 2021, the World Health Organization recorded an increase in both the size and the proportion of older persons in the population for every country. By 2030, an estimated 40% increase will have occurred from 2020, in surviving persons aged 60 and over, and by 2050 this proportion will double. The US Census Bureau projects that the proportion of adults aged 65 and over will surpass the proportion of children under the age of 18 by 2035. Why does this matter? Intuitively we might correctly guess that our bodies are more prone to morbidity and mortality as we age, increasing both the complexity and likelihood of disease. Furthermore, analyzing lifetime distributions of healthcare costs clearly shows an exponential increase as we age, especially for the proportion of people aged over 65. This evidence supports the ongoing increase in the demand for healthcare product and service delivery to communities across the globe. So where do we stand in our progress towards meeting our goals? How are we improving our healthcare systems, so they can meet this increase in demand?

  The last two years through the COVID-19 Pandemic have highlighted crippling weaknesses in the healthcare infrastructure of low-, middle-, and high-income countries, with the United States as no exception. We are lagging behind comparable country averages with approximately 2 beds per 1000 persons available for acute care, hospital density decreasing at a faster rate, and consistently fewer practicing physicians for our communities. Increasing the number of beds, hospitals, and practicing physicians require capital and time-intensive endeavors across increasing hospital investments, navigating federal, state, and local regulations, increasing medical school and residency training programs, and deploying skilled practitioners to required areas. This is a gargantuan task by any measure and best left to be undertaken by appropriately equipped institutions. However, with our existing technology and capabilities, there lie opportunities in drastically increasing the efficiency and utilization of our existing healthcare infrastructure and redefining the role of hospitals and healthcare institutions in caring for the communities relying on them.

  As of 2018, the CDC reported 267.1 annual visits to physicians for every 100 persons. However, only 83.4% of people visited any healthcare professional in 2020 with the largest proportion of visits attributed to the 65 and over age group. That roughly translates to a licensed physician “sampling” 84% of the population’s health 3 times each year. The cost of inefficient utilization of healthcare systems is unfortunately measured in preventable deaths and increased disease burden on communities. An analysis of amenable deaths in 137 countries exposed a lack of appropriate utilization of health care services and low quality of healthcare systems translating to 15.6 million excess deaths each year.

  The role for venture capital catalyzing commercialization of high growth industries has long been recognized. Opportunities not only lie in investing in this growing market, but also in playing an important role in catalyzing the changing commercial healthcare landscape. Data sources are already available and being integrated but remain under-utilized. Banks and personal finance apps already have access to crucial healthcare data such as how often consumers eat out at restaurants, fast food chains, or shop for groceries. While granularity may be missing, not only is data already available to calculate individual consumption trends, but the data could be applied to models informed by studies to predict risks of adverse healthcare outcomes.

  Integrating data from remote monitoring and other sources allows for a redefined role for healthcare systems to leverage data and technological innovation toward preventative care. It expands their impact and increases the efficiency and utilization of existing healthcare infrastructure. Companies looking to capitalize on integrating data from multiple sources and creating healthcare profiles of both patients and communities stand to make an outsized impact and directly redefine and restructure the role of healthcare institutions in charge of public health outcomes. The confluence of healthcare data integration is likely to reveal trends greater than the sum of its parts in both individual and community health trajectories, informing healthcare policy and proving extremely valuable in scaling evidence-based healthcare delivery.

# What changed between the original and this version, and who did it.
editing: >-
  I wrote the original on April 13, 2022, as the first of two drafts of an op-ed on venture capital and
  preventive care; the second draft led with the venture case instead of sampling rates. On November 19,
  2026, I gave it a new title and opening from my notes, and revised it with editorial help from Claude,
  an AI model made by Anthropic. Claude checked every source, corrected figures that were wrong or out of
  date, brought in a few lines from my second draft, and drafted edits, some on its own suggestion and some
  at my direction; I chose what to keep. The Markup view shows every change from the original. Every quote
  in the references is copied word for word from the source as published on November 19, 2026. Later
  that day I revised it again by hand, moving it away from the venture capital pitch and adding the cost of
  sampling faster; Claude then tightened it and added the blood pressure and smartwatch evidence.
  On December 27 I asked Claude to argue
  the case against this essay. It drafted this revision, replaced a source that had been retracted, and I
  am reviewing its new sources one by one.

# Edit log, shown under "Edits". by: who decided it; words: who wrote the new words.
edits:
  - where: "Title"
    what: "“Venture’s Opportunity to Commercialize a Preventative Healthcare System” became “The Sampling Rate in Healthcare Is Abysmal.”"
    why: "My new title; the essay is about the sampling idea first and venture second."
    by: Rick
    key: true
  - where: "¶1"
    what: "New opening: there is no such thing as a moving picture, only still frames shown fast enough to fool the eye; flip books moved up from ¶2."
    why: "From my notes. My note said “24 still frames a second” for video; 24 is the frame rate of film, so the sentence now says film."
    by: Rick
    words: Rick
  - where: "¶1"
    what: "Cut the parenthetical definition “(separately and individually)” and “i.e. breaking up a long continuous signal into multiple individual recordings.”"
    why: "Said the same thing three times."
    by: Claude
  - where: "¶1"
    what: "“If the sampling rate is too low or too high, the continuous signal may be inappropriately interpreted” became “Sample too slowly and the signal is misread, a distortion called aliasing.”"
    why: "Aliasing comes from sampling too slowly. Sampling faster than needed wastes data but does not misread the signal."
    by: Claude
  - where: "¶3"
    what: "Moved the CDC visit figures up, right after the sampling questions, and added that most visits happen when patients are already unwell and “For a body that changes by the minute, that is an abysmal sampling rate.”"
    why: "This is the claim in the new title, so it comes first. “Outside of annual visits, patients interact with their healthcare providers when they are unwell” is from my second draft."
    by: Rick
    words: Claude
  - where: "¶3"
    what: "“visits to physicians” became “visits to physician offices”; “a licensed physician ‘sampling’ 84% of the population’s health 3 times each year” became “roughly four in five people, about three times a year.”"
    why: "The CDC figure counts office visits. 267.1 visits per 100 people spread over the 83.4% who were seen is about 3.2 visits each. The two numbers come from different years (2018 and 2020), so the result is approximate."
    by: Claude
  - where: "¶4"
    what: "WHO figures: “by 2050 this proportion will double” became “by 2050 their number will double, to 2.1 billion”; “As of October 2021” dropped."
    why: "The fact sheet says the number doubles, not the proportion. The current fact sheet is dated October 2025 and keeps the same figures."
    by: Claude
  - where: "¶4"
    what: "“surpass the proportion of children under the age of 18 by 2035” became “outnumber children under 18 by 2034.”"
    why: "The Census Bureau revised its projection from 2035 to 2034 after the story was published."
    by: Claude
  - where: "¶4"
    what: "“clearly shows an exponential increase as we age, especially for the proportion of people aged over 65” became “rise slowly through adult life and climb exponentially after age 50; nearly half of a lifetime’s health care spending falls in the senior years.”"
    why: "Matches what the paper reports."
    by: Claude
  - where: "¶4"
    what: "Cut “Increasing healthcare consumer demand as a result of an aging population is a worrying scenario,” “This evidence supports…,” and the closing questions."
    why: "Shorter; the figures make the case."
    by: Claude
  - where: "¶5"
    what: "“The last two years through the COVID-19 Pandemic” became “Two years of the COVID-19 pandemic”; “approximately 2 beds per 1000 persons” became “2.5 acute care beds per 1,000 people in 2017, against a comparable-country average of 4.2.”"
    why: "The source gives 2.5, not about 2, and the comparison makes the gap concrete. “Two years” is as of April 2022, when this was written."
    by: Claude
  - where: "¶5"
    what: "Shortened the list of what building more beds, hospitals, and physicians would take; “best left to be undertaken by appropriately equipped institutions” became “slow and expensive.”"
    why: "Shorter."
    by: Claude
  - where: "¶6"
    what: "“An analysis of amenable deaths in 137 countries … 15.6 million excess deaths each year” became “In 137 low- and middle-income countries in 2016, 8.6 million deaths were amenable to health care: 5.0 million among people who received poor-quality care and 3.6 million among people who did not use care at all.”"
    why: "The 15.6 million figure counts all excess deaths, including those preventable by public health measures; the study puts deaths amenable to health care at 8.6 million. The study covers low- and middle-income countries only, not the United States."
    by: Claude
    key: true
  - where: "¶7"
    what: "“The role for venture capital catalyzing commercialization of high growth industries has long been recognized” became “Venture capital is best known for nurturing young industries, as it did computing,” with Zider’s caution that the legend is partly myth."
    why: "The cited HBR article argues that most venture money goes to later-stage companies, not that venture’s catalytic role is settled."
    by: Claude
  - where: "¶7"
    what: "“this growing market” now cites how the COVID-19 pandemic accelerated adoption of remote patient monitoring and digital health platforms."
    why: "The original link was to that paper, which is about adoption rather than market size."
    by: Claude
  - where: "¶7"
    what: "“Banks and personal finance apps already have access to crucial healthcare data” became “already hold data that bear on health”; the fried-food study is now named."
    why: "Spending data are not healthcare data; they are behavioral data related to health. The model sentence was vague without saying what the study found."
    by: Claude
  - where: "¶7"
    what: "Added: “None of it works without consent: people should choose what is shared, with whom, and for what.”"
    why: "Using bank data to predict health risk raises an obvious privacy question that the original did not address."
    by: Claude
    words: Claude
  - where: "¶8"
    what: "Added the individual and community views of a health profile and the closing sentence on shifting healthcare from cure to prevention."
    why: "From my second draft."
    by: Rick
  - where: "Throughout"
    what: "“Preventative” became “preventive”; serial (Oxford) commas made consistent; “healthcare consumer demand” became “demand for care.”"
    why: "Consistent style."
    by: Claude

  - where: "Byline"
    what: "Now “More frequent check-ins and monitoring, combined with integrated data, could make care measurably preventive.”"
    why: "My revision; Claude smoothed “quantitatively” to “measurably.”"
    by: Rick
  - where: "¶2"
    what: "“an opportunity for venture capital: to invest in companies building” became “an opportunity: to build”; monitoring is now “more frequent,” integrating “signals that allow proactive intervention”; “bad outcomes” became “adverse outcomes.”"
    why: "My revision: the essay is about sampling, not a pitch to investors."
    by: Rick
  - where: "¶3"
    what: "“For a body that changes by the minute” became “That is an abysmal sampling rate at which to appreciate a signal.”"
    why: "My revision."
    by: Rick
  - where: "¶4"
    what: "New paragraph: a low sampling rate can misread the signal, not just miss detail; masked hypertension and 24-hour blood pressure as the example, and the Apple Heart Study as proof that far more frequent sampling is possible, with two citations."
    why: "The title claims the rate is abysmal; this shows what that rate actually gets wrong."
    by: Claude
    words: Claude
  - where: "¶6"
    what: "“Two years of the COVID-19 pandemic have exposed” became “The COVID-19 pandemic exposed,” in the past tense."
    why: "My revision."
    by: Rick
  - where: "¶8"
    what: "Cut the opening on venture capital and the market the pandemic accelerated, with its two citations (Zider; Mantena and Keshavjee); new opening “Useful data streams also lie under unturned stones.” Kept the consent sentence."
    why: "My revision, away from the venture pitch. My words were “Efficient data streams exist under unturned rocks.”"
    by: Rick
    key: true
  - where: "¶9"
    what: "New paragraph: sampling faster is not free; a bet that populations sampling at higher rates will see lower morbidity and mortality and, after a few cycles, fewer interventions, with the first generations paying through too much or too little intervention."
    why: "My idea and draft wording, from my hand edit; Claude rewrote it and added the contrast with signal processing, the Apple Heart Study figures on unconfirmed notifications and follow-up care, and the closing “calibrated system.”"
    by: Rick
    key: true
    words: Claude
  - where: "¶10"
    what: "“that widens a physician’s view of their patient’s physiology and disease” became “behavior and disease patterns”; “By backing the companies … venture capital can” became “By backing teams … funders and communities can.”"
    why: "My revision."
    by: Rick
  - where: "Check yourself"
    what: "Added six review questions under the essay. The essay’s text did not change."
    why: "Every essay now has them, so readers can test what they kept and return to it."
    by: Rick
    words: Claude

# References, in order of first citation. `quote` is verbatim from `where`.
  - where: "¶4"
    what: "Replaced the blood pressure source. Banegas et al. (N Engl J Med, 2018) was retracted in January 2020 for inaccuracies in its database and analyses. The new source, Staplin et al. (Lancet, 2023), analyzes the same Spanish registry with longer follow-up; Yang et al. (JAMA, 2019) is an independent cohort. The claim changed with the evidence: masked hypertension carried about the same added risk as sustained hypertension, not a greater one."
    why: "The original source should not have been cited. The self-check question that repeated it is corrected too."
    by: Claude
    key: true
  - where: "¶2"
    what: "Credited Amin Arbabian of Stanford, who called for “Nyquist rate” health monitoring in a 2018 talk at the University of Washington."
    why: "He framed the problem this way before I did."
    by: Rick
    key: true
    words: Claude
  - where: "¶3"
    what: "Added that general health checks have not reduced deaths in randomized trials."
    why: "The strongest evidence against a simple “see the doctor more often” reading of this essay."
    by: Claude
    key: true
  - where: "¶10"
    what: "New paragraph: two trials where closer monitoring did not help, two where it did, and three conditions under which a higher sampling rate is useful. The bet that follows now depends on those conditions."
    why: "Answers the best opposing case. The essay previously argued for more sampling without saying when it fails."
    by: Claude
    key: true
  - where: "¶9"
    what: "A higher sampling rate “only costs storage” became “costs storage and power.”"
    why: "Accuracy."
    by: Claude

references:
  - id: arbabian2018
    cite: "Arbabian A. Nyquist-rate healthcare: silicon systems to close the sub-sampling gap in health monitoring [colloquium talk]. University of Washington, Department of Electrical Engineering; 2018 Feb 20."
    url: https://www.ece.uw.edu/colloquia/winter-2018-february-20/
    quote: "Preventive screening through continuous monitoring has the potential to fundamentally revamp our understanding of disease as well as targeted therapy. Today, the human body is monitored infrequently, perhaps on an annual basis and with a low “resolution”. This is in contrast with advanced electronic systems (many of which our community designs and ships), which are frequently monitored and calibrated."
    where: "Talk abstract"
  - id: malasinghe2019
    cite: "Malasinghe LP, Ramzan N, Dahal K. Remote patient monitoring: a comprehensive study. <i>J Ambient Intell Humaniz Comput</i>. 2019;10(1):57–76."
    url: https://doi.org/10.1007/s12652-017-0598-x
    quote: "the technology has developed to the extent that the patient can be allowed normal daily activities at home while still being monitored with the use of modern communication and sensor technologies"
    where: Abstract
  - id: cdc
    cite: "National Center for Health Statistics. FastStats: Ambulatory care use and physician office visits. Centers for Disease Control and Prevention."
    url: https://www.cdc.gov/nchs/fastats/physician-visits.htm
    quote: ""
    where: ""
  - id: krogsboll2019
    cite: "Krogsbøll LT, Jørgensen KJ, Gøtzsche PC. General health checks in adults for reducing morbidity and mortality from disease. <i>Cochrane Database Syst Rev</i>. 2019;1(1):CD009009."
    url: https://doi.org/10.1002/14651858.CD009009.pub3
    quote: "Health checks have little or no effect on total mortality"
    where: "Abstract, Main results (11 trials, 233,298 participants)"
  - id: staplin2023
    cite: "Staplin N, de la Sierra A, Ruilope LM, et al. Relationship between clinic and ambulatory blood pressure and mortality: an observational cohort study in 59 124 patients. <i>Lancet</i>. 2023;401(10393):2041–2050."
    url: https://doi.org/10.1016/S0140-6736(23)00733-X
    quote: "Ambulatory blood pressure, particularly night-time blood pressure, was more informative about the risk of all-cause death and cardiovascular death than clinic blood pressure."
    where: "Abstract, Interpretation (hazard ratio for death, from Findings: masked hypertension 1.24, sustained hypertension 1.24)"
  - id: yang2019
    cite: "Yang WY, Melgarejo JD, Thijs L, et al. Association of office and ambulatory blood pressure with mortality and cardiovascular outcomes. <i>JAMA</i>. 2019;322(5):409–420."
    url: https://doi.org/10.1001/jama.2019.9811
    quote: "In this population-based cohort study, higher 24-hour and higher nighttime BP, compared with other BP indexes, were associated with greater risk of all-cause mortality and a composite cardiovascular outcome. These associations remained significant after adjusting for conventional and automated office BP and after adjusting for the daytime BP and dipping ratio or status. These findings were also largely consistent for secondary outcomes and in sensitivity analyses performed to evaluate the influence of antihypertensive drug treatment at baseline, the use of fixed clock-time intervals vs the diary method to define day and night, and the weight of different cohorts in the overall pooled results."
    where: "Discussion"
  - id: perez2019
    cite: "Perez MV, Mahaffey KW, Hedlin H, et al. Large-scale assessment of a smartwatch to identify atrial fibrillation. <i>N Engl J Med</i>. 2019;381(20):1909–1917."
    url: https://doi.org/10.1056/NEJMoa1901183
    quote: "We recruited 419,297 participants over 8 months. Over a median of 117 days of monitoring, 2161 participants (0.52%) received notifications of irregular pulse. … Among participants who received notification of an irregular pulse, 34% had atrial fibrillation on subsequent ECG patch readings and 84% of notifications were concordant with atrial fibrillation. … Of 1376 notified participants who returned a 90-day survey, 57% contacted health care providers outside the study."
    where: Abstract, Results and Conclusions
  - id: who2025
    cite: "World Health Organization. Ageing and health [fact sheet]. Geneva: WHO; 2025 Oct 1."
    url: https://www.who.int/news-room/fact-sheets/detail/ageing-and-health
    quote: "By 2030, 1 in 6 people in the world will be aged 60 years or over. At this time the share of the population aged 60 years and over will increase from 1 billion in 2020 to 1.4 billion. By 2050, the world’s population of people aged 60 years and older will double (2.1 billion)."
    where: Key facts and Overview
  - id: vespa2018
    cite: "Vespa J. The graying of America: more older adults than kids by 2035. U.S. Census Bureau; 2018 Mar 13 (revised)."
    url: https://www.census.gov/library/stories/2018/03/graying-america.html
    quote: "the country will reach a new milestone in 2034 (previously 2035)"
    where: Story text
  - id: alemayehu2004
    cite: "Alemayehu B, Warner KE. The lifetime distribution of health care costs. <i>Health Serv Res</i>. 2004;39(3):627–642."
    url: https://doi.org/10.1111/j.1475-6773.2004.00248.x
    quote: "Nearly one-third of lifetime expenditures is incurred during middle age, and nearly half during the senior years."
    where: Abstract, Principal Findings
  - id: shanosky2020
    cite: "Shanosky N, McDermott D, Kurani N. How do U.S. healthcare resources compare to other countries? Peterson-KFF Health System Tracker; 2020 Aug 12."
    url: https://www.healthsystemtracker.org/chart-collection/u-s-health-care-resources-compare-countries/
    quote: "The number of acute hospital beds per 1,000 population fell in the U.S. from 3.0 in 2000 to 2.5 in 2017. Over the same period, the comparable country average declined from 5.4 to 4.2 beds per 1,000 population."
    where: Acute care hospital beds
  - id: kruk2018
    cite: "Kruk ME, Gage AD, Joseph NT, Danaei G, García-Saisó S, Salomon JA. Mortality due to low-quality health systems in the universal health coverage era: a systematic analysis of amenable deaths in 137 countries. <i>Lancet</i>. 2018;392(10160):2203–2212."
    url: https://doi.org/10.1016/S0140-6736(18)31668-4
    quote: "After excluding deaths that could be prevented through public health measures, 8·6 million excess deaths were amenable to health care of which 5·0 million were estimated to be due to receipt of poor-quality care and 3·6 million were due to non-utilisation of health care."
    where: Abstract, Findings
  - id: sun2019
    cite: "Sun Y, Liu B, Snetselaar LG, Robinson JG, Wallace RB, Peterson LL, Bao W. Association of fried food consumption with all cause, cardiovascular, and cancer mortality: prospective cohort study. <i>BMJ</i>. 2019;364:k5420."
    url: https://doi.org/10.1136/bmj.k5420
    quote: "Frequent consumption of fried foods, especially fried chicken and fried fish/shellfish, was associated with a higher risk of all cause and cardiovascular mortality in women in the US."
    where: Abstract, Conclusions
  - id: svendsen2021
    cite: "Svendsen JH, Diederichsen SZ, Højberg S, et al. Implantable loop recorder detection of atrial fibrillation to prevent stroke (The LOOP Study): a randomised controlled trial. <i>Lancet</i>. 2021;398(10310):1507–1516."
    url: https://doi.org/10.1016/S0140-6736(21)01698-6
    quote: "no significant reduction in the risk of stroke or systemic arterial embolism"
    where: "Abstract, Interpretation"
  - id: chaudhry2010
    cite: "Chaudhry SI, Mattera JA, Curtis JP, et al. Telemonitoring in patients with heart failure. <i>N Engl J Med</i>. 2010;363(24):2301–2309."
    url: https://doi.org/10.1056/NEJMoa1010029
    quote: "Among patients recently hospitalized for heart failure, telemonitoring did not improve outcomes."
    where: "Abstract, Conclusions"
  - id: koehler2018
    cite: "Koehler F, Koehler K, Deckwart O, et al. Efficacy of telemedical interventional management in patients with heart failure (TIM-HF2): a randomised, controlled, parallel-group, unmasked trial. <i>Lancet</i>. 2018;392(10152):1047–1057."
    url: https://doi.org/10.1016/S0140-6736(18)31880-4
    quote: "could reduce the percentage of days lost due to unplanned cardiovascular hospital admissions"
    where: "Abstract, Interpretation"
  - id: beck2017
    cite: "Beck RW, Riddlesworth T, Ruedy K, et al. Effect of continuous glucose monitoring on glycemic control in adults with type 1 diabetes using insulin injections: the DIAMOND randomized clinical trial. <i>JAMA</i>. 2017;317(4):371–378."
    url: https://doi.org/10.1001/jama.2016.19975
    quote: "the use of CGM compared with usual care resulted in a greater decrease"
    where: "Abstract, Conclusions (of HbA1c, over 24 weeks)"
---
<p>In engineering school, I learned about sampling rates, though I was too anxious about getting through signal processing to see what they meant beyond the class. There is no such thing as a moving picture. Film is 24 still frames a second, shown fast enough to fool the eye; a flip book is the same trick, drawn by hand. Sampling records a continuous signal at separate points in time. Sample often enough and the continuous signal can be recreated, up to a <a href="https://en.wikipedia.org/wiki/Nyquist_frequency">limit</a>. Sample too slowly and the signal is misread, a distortion called <a href="https://en.wikipedia.org/wiki/Aliasing">aliasing</a>. Every song I stream and every movie I watch runs on well-chosen sampling rates.</p>

<p>The idea stuck with me from my undergraduate education through my medical training. Applied to healthcare, it raises a question: how often do we sample our own health? I am not the first to ask it this way: <span class="claim" data-ref="arbabian2018">in 2018 the Stanford engineer Amin Arbabian called for continuous, “Nyquist rate” imaging and screening to close what he termed the sub-sampling gap in health monitoring</span><sup class="ref"><a href="#ref-arbabian2018">1</a></sup>. How is that data recorded, where does it live, and who can see it? Which signals from our bodies deserve attention? Does the data reach the local hospital? Are engineers and software developers working with physicians and epidemiologists to scale monitoring and prevent adverse outcomes, and are those efforts connected across institutions and communities? Some technologies arrive in healthcare at a snail’s pace, leaving a gap between rising demand for care and lagging services and products. Herein lies an opportunity: to build a healthcare system that improves outcomes for patients and communities through more frequent <span class="claim" data-ref="malasinghe2019">remote monitoring</span><sup class="ref"><a href="#ref-malasinghe2019">2</a></sup> and the integration of signals that allow proactive intervention.</p>

<p>Today, outside of annual visits, patients mostly see their providers once they are already unwell. <span class="claim" data-ref="cdc">In 2018, the CDC counted 267.1 visits to physician offices for every 100 people, and in 2020 only 83.4 percent of people saw any health professional at all</span><sup class="ref"><a href="#ref-cdc">3</a></sup>, with the largest share of visits made by people 65 and over. Roughly, then, physicians sample the health of four in five people about three times a year. That is an abysmal sampling rate at which to appreciate a signal. Yet more checkups alone are not the answer: <span class="claim" data-ref="krogsboll2019">across randomized trials with more than 230,000 adults, general health checks had little or no effect on deaths</span><sup class="ref"><a href="#ref-krogsboll2019">4</a></sup>. A checkup takes one sample of many signals at once, on a schedule that fits none of them.</p>

<p>A low sampling rate does not just miss detail; it can misread the signal entirely. Blood pressure is the clearest case. A reading taken in clinic can look normal while pressure across a whole day runs high, or look high only because the patient is in a clinic. <span class="claim" data-ref="staplin2023">In 59,124 primary care patients in Spain, 24-hour ambulatory blood pressure predicted death more strongly than clinic readings, and masked hypertension, normal in clinic but high over the day, carried about the same added risk of death as sustained hypertension</span><sup class="ref"><a href="#ref-staplin2023">5</a></sup>. <span class="claim" data-ref="yang2019">A separate study of 11,135 adults on three continents also tied 24-hour and nighttime pressure to death, whatever the office reading, though the gain in prediction was small</span><sup class="ref"><a href="#ref-yang2019">6</a></sup>. Intermittent rhythms such as paroxysmal atrial fibrillation can come and go entirely between visits. Sampling far more often is already possible: <span class="claim" data-ref="perez2019">in the Apple Heart Study, a smartwatch monitored 419,297 people for a median of 117 days and flagged an irregular pulse in 0.52 percent of them, and 84 percent of its notifications matched atrial fibrillation on a simultaneous ECG</span><sup class="ref"><a href="#ref-perez2019">7</a></sup>.</p>

<p>Meanwhile, demand for care is rising with an aging population, in the United States and worldwide. <span class="claim" data-ref="who2025">Every country is seeing growth in both the size and the proportion of its older population. By 2030, the number of people aged 60 and over will grow by 40 percent from 2020, to 1.4 billion, and by 2050 their number will double, to 2.1 billion</span><sup class="ref"><a href="#ref-who2025">8</a></sup>. <span class="claim" data-ref="vespa2018">In the United States, adults 65 and over are projected to outnumber children under 18 by 2034</span><sup class="ref"><a href="#ref-vespa2018">9</a></sup>. Our bodies are more prone to illness as we age, and disease becomes both more likely and more complex. Health care costs rise slowly through adult life and climb exponentially after age 50; <span class="claim" data-ref="alemayehu2004">nearly half of a lifetime’s health care spending falls in the senior years</span><sup class="ref"><a href="#ref-alemayehu2004">10</a></sup>.</p>

<p>The COVID-19 pandemic exposed crippling weaknesses in the healthcare infrastructure of low-, middle-, and high-income countries, and the United States was no exception. <span class="claim" data-ref="shanosky2020">The United States had 2.5 acute care beds per 1,000 people in 2017, against a comparable-country average of 4.2; its hospital density is falling faster, and it has fewer practicing physicians per person than most comparable countries</span><sup class="ref"><a href="#ref-shanosky2020">11</a></sup>. Adding beds, hospitals, and physicians takes capital, regulatory approval at every level of government, more medical school and residency positions, and years of training: slow and expensive by any measure. With the technology we already have, however, we can use our existing infrastructure far more efficiently and redefine how hospitals care for the communities that rely on them.</p>

<p>The cost of using health systems poorly is counted in preventable deaths and added disease. <span class="claim" data-ref="kruk2018">In 137 low- and middle-income countries in 2016, 8.6 million deaths were amenable to health care: 5.0 million among people who received poor-quality care and 3.6 million among people who did not use care at all</span><sup class="ref"><a href="#ref-kruk2018">12</a></sup>.</p>

<p>Useful data streams also lie under unturned stones. Banks and personal finance apps already hold data that bear on health, such as how often people eat out, buy fast food, or shop for groceries. The data are coarse, but they could feed risk models built on studies such as one that <span class="claim" data-ref="sun2019">linked frequent fried food with higher all-cause and cardiovascular mortality</span><sup class="ref"><a href="#ref-sun2019">13</a></sup>. None of it works without consent: people should choose what is shared, with whom, and for what.</p>

<p>Sampling faster is not free. In signal processing, a higher sampling rate costs storage and power; in medicine, every extra measurement is another chance for noise, a false alarm, or a finding that leads to tests and treatment no one needed. <span class="claim" data-ref="perez2019">In the Apple Heart Study, only 34 percent of notified participants who later wore an ECG patch showed atrial fibrillation on it, and 57 percent of those who answered a follow-up survey had contacted a health care provider outside the study</span><sup class="ref"><a href="#ref-perez2019">7</a></sup>.</p>

<p>Nor is sampling faster enough. <span class="claim" data-ref="svendsen2021">In a Danish trial of 6,004 people at risk of stroke, an implanted monitor that watched the heart continuously found three times as much atrial fibrillation as usual care, but did not significantly reduce strokes</span><sup class="ref"><a href="#ref-svendsen2021">14</a></sup>. <span class="claim" data-ref="chaudhry2010">After a hospital stay for heart failure, daily automated calls about symptoms and weight did not reduce readmissions or deaths</span><sup class="ref"><a href="#ref-chaudhry2010">15</a></sup>. Other trials went the other way. <span class="claim" data-ref="koehler2018">A structured program that paired remote monitoring with management cut the days heart failure patients lost to unplanned cardiovascular admissions or death</span><sup class="ref"><a href="#ref-koehler2018">16</a></sup>, and <span class="claim" data-ref="beck2017">continuous glucose monitoring improved blood sugar control in adults with type 1 diabetes</span><sup class="ref"><a href="#ref-beck2017">17</a></sup>, who can act on a reading within minutes. My reading of the difference is that a higher sampling rate helps under three conditions: the signal tracks the harm we want to prevent, the rate matches how fast that signal changes, and someone can act before the next sample. Miss one, and we only collect more data.</p>

<p>Where those conditions hold, I would bet that populations that monitor themselves at higher sampling rates will come to enjoy lower morbidity and mortality and, after a few cycles, need fewer interventions. The first generations may pay for that learning, through too much intervention in some places and too little in others, so that later generations inherit a calibrated system: which signals matter, how often to sample them, and when to act.</p>

<p>Integrating data from remote monitoring and other sources lets health systems turn toward preventive care, expanding their reach and making better use of the infrastructure they already have. Instead of a few encounters a year, often when patients are already sick, each patient would have a continuous health profile built from monitoring, consumption, and activity data. For individuals, that widens a physician’s view of their patient’s behavior and disease patterns, and may improve treatment and outcomes. For communities, aggregate trends allow public health monitoring, resources allocated by measured need, and a cycle of innovation that follows changing needs. Integrated across communities, these data are likely to reveal trends greater than the sum of their parts, informing policy and scaling evidence-based care. By backing teams that build this system of shared, integrated data between patients and providers, funders and communities can help shift healthcare from cure to prevention.</p>

*If you are working on solutions to this problem, or would like to discuss this further, [please get in touch](/#contact).*

Rick Mathews, PhD, is an MD/PhD candidate at the Oregon Health & Science University (OHSU), currently on leave.
