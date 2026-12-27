---
title: "Medicine’s Missing Experiments"
date: 2026-11-16
updated: 2026-12-27
pdf: /docs/essays/Mathews_2026_Medicines_Missing_Experiments.pdf
keywords: "physician-scientist, clinical evidence, translational research, biodesign, essay"
description: "Biomedical Research Scientists and Engineers stand to benefit from improved clinical contextual awareness."
route: "M"
route_color: "#FF6319"
route_text: "#FFFFFF"
transfers: [peer-review-scaled-and-continuous, sampling-rate-healthcare]
image: /img/og/medicines-missing-experiments.png

# Check yourself (see WRITING.md). Each "source" is copied word for word from the essay below;
# tools/check_site.py fails the build if the essay stops saying it.
prompts:
  - id: two-rooms
    q: "Clinics are full of open questions. Why, in the essay’s account, do so few of them reach a laboratory?"
    a: "The people who see the questions rarely run experiments, and the people who run experiments rarely see patients. Few can do both, and fewer have protected, paid time for it."
    source: "few have both skill sets, and fewer still are provided protected and paid time to do both"
  - id: scale
    q: "Why not close the gap by training more physician-scientists?"
    a: "They are essential, but training them does not scale. They were about 1.5 percent of American physicians in 2012, and the two degrees take about eight years before residency even starts."
    source: "the physician-scientist cohort is not a scalable solution"
  - id: duets
    q: "The UK already had a public database of thousands of treatment uncertainties. What would the essay’s map add?"
    a: "Position. The database listed what was unknown; the map would show where in a patient’s care each question arises, next to the decision it affects."
    source: "it listed what was unknown, but not where in a patient’s care each question arises"
  - id: map
    q: "What does it mean to write out care the way programmers write code, and what would that show?"
    a: "Every step of a disease and its care is written explicitly and in order, with the evidence behind it noted. The weak spots show which decisions would benefit from a trial or an experiment."
    source: "every step must be written explicitly, and chronologically, or the program fails"
  - id: which
    q: "Not every clinical question deserves an experiment. Which three features mark the ones that do?"
    a: "They recur, they carry high stakes, and they rest on weak evidence."
    source: "the questions that recur, carry high stakes, and rest on weak evidence warrant further investigation"
  - id: apply
    kind: apply
    q: "Pick one clinical decision you make, study, or have faced as a patient. What comes just before and after it, and what is the best evidence behind it?"

# Provenance. The original is shown on the page under "Original", compared word by word under "Markup",
# and printed in the PDF appendix. Never edit it after publishing.
original_date: "2026-11-16"
original: |
  Every day, physicians encounter patients in circumstances that raise questions no scientific experiment or trial has investigated. Where evidence does exist, it often ranks low on the hierarchy that ranges from high-quality randomized trials to the lower rungs of expert opinion. Improving evidence quality for clinical decisions will directly impact clinical outcomes.

  For clinical questions and decisions to benefit from scientific experimentation, scientists must first be made aware of these questions within their appropriate clinical context. However, most scientists are not aware of broad swaths of clinical questions that could benefit from scientific experiments. This is because physicians are rarely the ones conducting benchtop science and researchers are rarely the ones treating patients at the bedside. Physician-scientists, who are trained in both environments, are a minority of the workforce and are resource intensive to train. Physician-scientist trainees average over eight years to obtain both an MD and a PhD. This follows a four-year undergraduate degree and precedes three to seven years of additional residency training prior to independent clinical practice. Therefore, physician-scientists are not a scalable solution in bridging benchtop science to the patient bedside. As a result, the majority of biomedical researchers remain unaware of the clinical questions and decisions made during routine clinical management of their disease of interest.

  Several programs attempt to bridge this gap; however, no solution has bridged the clinic to the laboratory at scale. Medical research remains blind to broad swaths of clinical questions, and a large number of clinical decisions today rely on suboptimal quality of evidence for everyday clinical decisions.

# What changed between the original and this version, and who did it.
editing: >-
  I wrote the original on November 16, 2026. On November 17 I revised it with editorial help from
  Claude, an AI model made by Anthropic. Claude critiqued the draft, found and checked the sources, and
  drafted edits, some on its own suggestion and some at my direction; I chose what to keep. The Markup
  view shows every change from the original. Every quote in the references is copied word for word from
  the published source. On November 18 I revised it again by hand.
  On December 27 I asked Claude to argue
  the case against this essay. It drafted this revision, credited earlier work and answered the strongest objections, and I
  am reviewing its new sources one by one.

# Edit log, shown under "Edits". by: who decided it; words: who wrote the new words.
edits:
  - where: "¶1"
    what: "Reference 1 changed from Del Fiol et al. (JAMA Intern Med, 2014) to Ely et al. (J Am Med Inform Assoc, 2007)."
    why: "Ely et al. better support the first sentence."
    by: Rick
  - where: "¶1"
    what: "Added that across U.S. guidelines in several specialties, only a small minority of recommendations rest on the strongest evidence and, in some specialties, nearly half or more on weaker types, with three citations (cardiology, oncology, infectious diseases); the hierarchy now “runs from high-quality randomized trials and meta-analyses down to expert opinion.”"
    why: "Gives evidence for “ranks low on the hierarchy.” Wording from my earlier draft; replaced Claude’s cardiology-only sentence."
    by: Rick
  - where: "¶1"
    what: "“will directly impact clinical outcomes” became “will change clinical outcomes.”"
    why: "Claude had softened this to “a necessary step toward improving”; I restored my claim in plainer words."
    by: Rick
  - where: "¶2"
    what: "Added “Clinical uncertainty is itself a rich source of scientific questions. However, …”"
    why: "States the premise of the essay outright."
    by: Rick
    words: Claude
  - where: "¶2"
    what: "“However, most scientists” became “Yet most scientists.”"
    why: "Avoids two sentences in a row starting with “However.”"
    by: Claude
  - where: "¶2"
    what: "“scientists” became “scientists and engineers”; added “or building devices.”"
    why: "The essay is addressed to engineers as well as researchers."
    by: Rick
    words: Claude
  - where: "¶2"
    what: "“This is because” became “This is partly because”; added “few have both skill sets, and fewer still have dedicated time to do both tasks well.”"
    why: "Separation is one cause among several. The added clause is from my earlier draft."
    by: Rick
  - where: "¶2"
    what: "Added that physicians’ insight into clinical context may inform innovation in science, engineering and capital allocation, citing the Wall Street Journal on healthcare venture studios."
    why: "Physicians defining needs from clinical context is already driving company building."
    by: Rick
  - where: "¶2"
    what: "Added the patient and clinician research-priority mismatch, with a citation."
    why: "Evidence that research questions and clinical questions really do diverge."
    by: Claude
  - where: "¶3"
    what: "“are a minority of the workforce” became “made up only about 1.5 percent of American physicians in 2012,” with a citation."
    why: "Wording from my email draft."
    by: Rick
  - where: "¶3"
    what: "“average over eight years” became “average about eight years,” with a citation."
    why: "The source reports 8.0 years."
    by: Claude
  - where: "¶3"
    what: "Added “are essential, but they” before “are not a scalable solution.”"
    why: "Keeps the point about scale from reading as a dismissal of physician-scientists."
    by: Claude
  - where: "¶3"
    what: "“the majority of biomedical researchers” became “many biomedical researchers.”"
    why: "No source measures the majority claim."
    by: Claude
  - where: "¶4"
    what: "Named the NIH Clinical and Translational Science Awards and the James Lind Alliance."
    why: "“Several programs” was vague."
    by: Claude
  - where: "¶4"
    what: "Added Stanford Biodesign, with a citation."
    why: "The engineering counterpart: training that starts from unmet clinical needs."
    by: Rick
    words: Claude
  - where: "¶4"
    what: "Added that there is no shared, standardized map of clinical questions; “Without one, we are sailing unknown waters blind.”"
    why: "The missing infrastructure, in my words from my email draft."
    by: Rick
    key: true
  - where: "¶4"
    what: "Final sentence shortened to “many everyday clinical decisions still rely on low-quality evidence,” joined to the sailing-blind sentence; “Medical research remains blind to broad swaths of clinical questions” dropped."
    why: "Removed the repeated “clinical decisions,” and avoided saying “blind” twice in a row."
    by: Claude
  - where: "¶3"
    what: "Added “Without insight into a treating team’s day, medical science is further and further removed from the bedside.”"
    why: "From my email draft."
    by: Rick
  - where: "¶5"
    what: "New paragraph: build the map now, laying out disease and clinical care the way programmers write code, from cradle to grave, with the evidence behind each step. Added engineers alongside physicians, scientists, and funders; dropped my aside “(used to?).”"
    why: "The proposal, from my email draft."
    by: Rick
    key: true
  - where: "¶6"
    what: "New closing paragraph: this is not an argument against curiosity-driven work; research claiming clinical relevance should point to an exact point on a shared map."
    why: "From my email draft. The essay now ends on the proposal rather than the problem."
    by: Rick
    key: true
  - where: "Throughout"
    what: "Serial (Oxford) commas made consistent."
    why: "Consistent style."
    by: Claude
  - where: "Removed"
    what: "Cut Claude’s additions: questions-per-patient figure, declining workforce, longer training, and a closing paragraph on the evidence-to-practice gap."
    why: "Kept the essay short and ending on the problem."
    by: Rick
    key: true

# References, in order of first citation. `quote` is verbatim from `where`.
  - where: "Throughout"
    what: "Second smoothing pass: sentences shortened and reordered for flow; most entries above now describe the substance of a change rather than its final wording. The Markup view shows the exact text."
    why: "Reader experience."
    by: Rick
    words: Claude
  - where: "¶1"
    what: "Added: “By questions, I do not mean what patients ask; I mean the uncertainty behind clinical decisions: which treatment, at what dose, for how long, and for whom.”"
    why: "Reddit readers took “questions” to mean patients’ questions."
    by: Claude
  - where: "¶2"
    what: "Added that most researchers never witness the clinical context of their disease of interest: the order and urgency in which questions arise, and where their work would fit."
    why: "From my reply to Reddit feedback."
    by: Rick
    words: Claude
  - where: "¶3"
    what: "New paragraph on incentives: research questions follow what can be funded and approved; not every clinical question deserves an experiment, and clinical judgment still matters, but recurring, high-stakes, weakly evidenced questions deserve better."
    why: "Answers Reddit points on funding incentives and the value of clinical gestalt."
    by: Claude
    key: true
  - where: "¶5"
    what: "Framed the programs as the aim of translational medicine; “Each helps, but none reaches every researcher in every disease.”"
    why: "Readers pointed out translational medicine already exists; I do not see Biodesign or the other programs as scalable either."
    by: Rick
    words: Claude
  - where: "¶7"
    what: "“point to an exact point” became “point to its exact place.”"
    why: "Avoids repeating “point.”"
    by: Claude
  - where: "¶1"
    what: "Questions now include “not just” what patients ask, and the uncertainty is “which treatment or diagnostic, in which permutation, across all the ugly, variable ways any patient can present”; “for these decisions” added twice."
    why: "My revision; “present in” smoothed to “can present.”"
    by: Rick
  - where: "¶2"
    what: "“those who can see it” became “those who can appreciate it”; added “Physicians, the ones best positioned to do so.”"
    why: "My revision."
    by: Rick
  - where: "¶3"
    what: "Clinical judgment “is key to the quality of care they deliver”; “But” became “Nonetheless.”"
    why: "My revision."
    by: Rick
  - where: "¶4"
    what: "Physician-scientists are “the natural and publicly invested bridge.”"
    why: "My revision."
    by: Rick
  - where: "Byline"
    what: "“Scientists and engineers” became “Biomedical Research Scientists and Engineers.”"
    why: "My revision, November 18."
    by: Rick
  - where: "¶1"
    what: "Questions now include clinical decisions that no trial has investigated “or guidelines neatly support”; cut the sentence defining “questions”; the evidence hierarchy now “ranges from meta-analyses to expert opinion”; “a small minority” became “a minority”; evidence is now improved “for key clinical questions and decisions.”"
    why: "My revision, November 18."
    by: Rick
  - where: "¶2"
    what: "Few clinicians “are provided protected and paid time to do both”; “order” became “chronology”; physician insight shapes innovation “not only in science and engineering but also in capital allocation.”"
    why: "My revision, November 18."
    by: Rick
  - where: "¶3"
    what: "“Incentives widen the gap” became “Misaligned incentives further widen the gap between the bench and the bedside”; dropped “and approved”; priorities “measurably differ”; recurring high-stakes questions now “warrant further investigation.”"
    why: "My revision, November 18."
    by: Rick
  - where: "¶4"
    what: "Physician-scientists are “trained at both the laboratory bench and the patient bedside” and “resource intensive to train”; rewrote the last two sentences: the cohort “is not a scalable solution,” and “most of the medical research workforce is removed from the bedside.”"
    why: "My revision, November 18."
    by: Rick
  - where: "¶5"
    what: "Opening now “Bridging the bench to the bedside is the aim of translational medicine”; dropped “carers”; Stanford Biodesign “clinically immerses” engineers; “none is the scalable solution that addresses the bench to bedside gap”; “Perhaps what is missing.”"
    why: "My revision, November 18."
    by: Rick
  - where: "¶6"
    what: "The platform is “between, by, and for patients, physicians, scientists, and engineers”; software “cannot afford to” leave anything implied, written “chronologically”; decisions that “would benefit from” a trial; patients and physicians added to who chooses; each question “tethered to a clinical decision point.”"
    why: "My revision, November 18."
    by: Rick
  - where: "¶7"
    what: "Dropped “and should be”; the essay now argues “for a scaled solution, bridging biomedical labs to the patient bedside”; the map is “a shared map of clinical context.”"
    why: "My revision, November 18."
    by: Rick
  - where: "Check yourself"
    what: "Added six review questions under the essay. The essay’s text did not change."
    why: "Every essay now has them, so readers can test what they kept and return to it."
    by: Rick
    words: Claude
  - where: "¶5"
    what: "Added UK DUETs, a public database of treatment uncertainties, and what a map would add to it."
    why: "The closest earlier attempt; an informed reader would ask about it."
    by: Claude
    key: true
  - where: "¶6"
    what: "Added that guidelines have already been made computer-readable, chiefly for decision support."
    why: "Credits an existing field the proposal can build on."
    by: Claude
    key: true
  - where: "¶7"
    what: "New paragraph answering three objections (care is not a program, not every gap needs a trial, maps go stale) and narrowing the first step to one disease."
    why: "Answers the best opposing case and makes the proposal testable."
    by: Claude
    key: true

references:
  - id: ely2007
    cite: "Ely JW, Osheroff JA, Maviglia SM, Rosenbaum ME. Patient-care questions that physicians are unable to answer. <i>J Am Med Inform Assoc</i>. 2007;14(4):407–414."
    url: https://doi.org/10.1197/jamia.M2398
    quote: "Most questions that arise in practice go unanswered, either because the physician does not search for an answer, or because an answer is difficult to find."
    where: Introduction
  - id: fanaroff2019
    cite: "Fanaroff AC, Califf RM, Windecker S, Smith SC Jr, Lopes RD. Levels of evidence supporting American College of Cardiology/American Heart Association and European Society of Cardiology guidelines, 2008–2018. <i>JAMA</i>. 2019;321(11):1069–1080."
    url: https://doi.org/10.1001/jama.2019.1122
    quote: "248 recommendations (8.5%) were classified as LOE A, 1465 (50.0%) as LOE B, and 1217 (41.5%) as LOE C."
    where: Abstract, Results (cardiology)
  - id: poonacha2011
    cite: "Poonacha TK, Go RS. Level of scientific evidence underlying recommendations arising from the National Comprehensive Cancer Network clinical practice guidelines. <i>J Clin Oncol</i>. 2011;29(2):186–191."
    url: https://doi.org/10.1200/JCO.2010.31.6414
    quote: "Recommendations issued in the NCCN guidelines are largely developed from lower levels of evidence but with uniform expert opinion."
    where: Abstract, Conclusion (oncology)
  - id: lee2011
    cite: "Lee DH, Vielemeyer O. Analysis of overall level of evidence behind Infectious Diseases Society of America practice guidelines. <i>Arch Intern Med</i>. 2011;171(1):18–22."
    url: https://doi.org/10.1001/archinternmed.2010.482
    quote: "More than half of the current recommendations of the IDSA are based on level III evidence only."
    where: Abstract, Conclusions (infectious diseases)
  - id: wsj
    cite: "Venture studio model gains traction in healthcare. <i>The Wall Street Journal</i> (WSJ Pro Venture Capital)."
    url: https://www.wsj.com/pro/venture-capital/venture-studio-model-gains-traction-in-healthcare-91ce7f69
    quote: ""
    where: ""
  - id: crowe2015
    cite: "Crowe S, Fenton M, Hall M, Cowan K, Chalmers I. Patients’, clinicians’ and the research communities’ priorities for treatment research: there is an important mismatch. <i>Res Involv Engagem</i>. 2015;1:2."
    url: https://doi.org/10.1186/s40900-015-0003-x
    quote: "There is some evidence that there is a mismatch between what patients and health professionals want to see researched and the research that is actually done."
    where: Plain English summary
  - id: milewicz2015
    cite: "Milewicz DM, Lorenz RG, Dermody TS, Brass LF. Rescuing the physician-scientist workforce: the time for action is now. <i>J Clin Invest</i>. 2015;125(10):3742–3747. Reporting the NIH Physician-Scientist Workforce Working Group report (2014)."
    url: https://doi.org/10.1172/JCI84170
    quote: "only 14,000 (1.5%) consider research to be their primary focus"
    where: Article text
  - id: brass2010
    cite: "Brass LF, Akabas MH, Burnley LD, Engman DM, Wiley CA, Andersen OS. Are MD-PhD programs meeting their goals? An analysis of career choices made by graduates of 24 MD-PhD programs. <i>Acad Med</i>. 2010;85(4):692–701."
    url: https://doi.org/10.1097/ACM.0b013e3181d3ca17
    quote: "The average program enrolled 90 trainees, required 8.0 years to complete, and had an attrition rate of 10%."
    where: Abstract, Results
  - id: yock2015
    cite: "Yock PG. Needs-based innovation: the biodesign process. <i>BMJ Innov</i>. 2015;1(1):3."
    url: https://doi.org/10.1136/bmjinnov-2014-000024
    quote: "a focus on needs-based innovation has emerged as an alternate strategy for medical product development"
    where: Article text
  - id: chalmers2013
    cite: "Chalmers I, Atkinson P, Fenton M, Firkins L, Crowe S, Cowan K. Tackling treatment uncertainties together: the evolution of the James Lind Initiative, 2003–2013. <i>J R Soc Med</i>. 2013;106(12):482–491."
    url: https://doi.org/10.1177/0141076813493063
    quote: "By the end of 2012, UK DUETs contained 4760 uncertainties"
    where: "Article text"
  - id: peleg2013
    cite: "Peleg M. Computer-interpretable clinical guidelines: a methodological review. <i>J Biomed Inform</i>. 2013;46(4):744–763."
    url: https://doi.org/10.1016/j.jbi.2013.06.009
    quote: "formalization as computer-interpretable guidelines (CIGs) makes it possible to develop CIG-based decision-support systems"
    where: "Abstract"
  - id: shojania2007
    cite: "Shojania KG, Sampson M, Ansari MT, Ji J, Doucette S, Moher D. How quickly do systematic reviews go out of date? A survival analysis. <i>Ann Intern Med</i>. 2007;147(4):224–233."
    url: https://doi.org/10.7326/0003-4819-147-4-200708210-00179
    quote: "Median duration of survival free of a signal for updating was 5.5 years"
    where: "Abstract, Results"
---

<p><span class="claim" data-ref="ely2007">Every day, physicians encounter patients in circumstances that raise questions or require clinical decisions no scientific experiment or trial has investigated</span><sup class="ref"><a href="#ref-ely2007">1</a></sup> or guidelines neatly support. Where evidence does exist, it often ranks low on the hierarchy that ranges from meta-analyses to expert opinion. <span class="claim" data-ref="fanaroff2019">Across major U.S. guidelines in several specialties, only a minority of recommendations rest on the strongest type of evidence, and in some specialties nearly half or more rest on weaker types</span><sup class="ref"><a href="#ref-fanaroff2019">2</a></sup><sup class="ref">,</sup><sup class="ref"><a href="#ref-poonacha2011">3</a></sup><sup class="ref">,</sup><sup class="ref"><a href="#ref-lee2011">4</a></sup>. Improving evidence for key clinical questions and decisions will change clinical outcomes.</p>

<p>Clinical uncertainty is a rich source of scientific questions, but only for those who can appreciate it. Physicians, the ones best positioned to do so, are rarely the ones running benchtop experiments or building devices, and researchers and engineers are rarely the ones treating patients at the bedside: few have both skill sets, and fewer still are provided protected and paid time to do both. As a result, most researchers never witness the clinical context of their disease of interest: the chronology and urgency in which questions arise, and where their own work would fit. <span class="claim" data-ref="wsj">Physicians therefore hold unique, informed insight into that context, insight that can shape innovation not only in science and engineering but also in capital allocation</span><sup class="ref"><a href="#ref-wsj">5</a></sup>.</p>

<p>Misaligned incentives further widen the gap between the bench and the bedside. Research questions are often chosen less by what clinicians and patients need to know than by what can be funded. <span class="claim" data-ref="crowe2015">When patients and clinicians are asked what they want studied, their priorities measurably differ from the research actually being done</span><sup class="ref"><a href="#ref-crowe2015">6</a></sup>. Not every clinical question deserves an experiment, and a clinician’s accumulated judgment is key to the quality of care they deliver. Nonetheless, the questions that recur, carry high stakes, and rest on weak evidence warrant further investigation.</p>

<p>Physician-scientists, trained at both the laboratory bench and the patient bedside, are the natural and publicly invested bridge. <span class="claim" data-ref="milewicz2015">Yet they made up only about 1.5 percent of American physicians in 2012</span><sup class="ref"><a href="#ref-milewicz2015">7</a></sup>, and they are resource intensive to train: <span class="claim" data-ref="brass2010">approximately eight years to earn both an MD and a PhD</span><sup class="ref"><a href="#ref-brass2010">8</a></sup>, after a four-year undergraduate degree and preceding three to seven years of residency. While essential, the physician-scientist cohort is not a scalable solution. Consequently, without insight into a treating team’s day, most of the medical research workforce is removed from the bedside.</p>

<p>Bridging the bench to the bedside is the aim of translational medicine. The NIH’s <a href="https://ncats.nih.gov/ctsa">Clinical and Translational Science Awards</a> fund institutional hubs for translational research, the <a href="https://www.jla.nihr.ac.uk/">James Lind Alliance</a> brings patients and clinicians together to set research priorities<sup class="ref"><a href="#ref-crowe2015">6</a></sup>, and <a href="https://biodesign.stanford.edu/">Stanford Biodesign</a> <span class="claim" data-ref="yock2015">clinically immerses engineers to start from unmet clinical needs rather than from a technology in search of a use</span><sup class="ref"><a href="#ref-yock2015">9</a></sup>. However, none is the scalable solution that addresses the bench to bedside gap. The closest attempt I have found is UK DUETs, a public database of treatment uncertainties launched in 2006. <span class="claim" data-ref="chalmers2013">By the end of 2012 it held 4,760 of them, two-thirds drawn from systematic reviews and guidelines</span><sup class="ref"><a href="#ref-chalmers2013">10</a></sup>. As far as I can tell, it listed what was unknown, but not where in a patient’s care each question arises. Perhaps what is missing is a shared, standardized map of the clinical questions that need better evidence, placed along the path of care. Without one, we are sailing unknown waters blind, and many everyday clinical decisions still rely on low-quality evidence.</p>

<p>The map can and must be built today, as a collaborative platform between, by, and for patients, physicians, scientists, and engineers. Lay out the path of disease and clinical care the way programmers write code. Software cannot afford to leave anything implied: every step must be written explicitly, and chronologically, or the program fails. Disease and care pathways are rarely written at that granularity. <span class="claim" data-ref="peleg2013">Guidelines have been translated into computer-readable form, chiefly to power decision support for clinicians</span><sup class="ref"><a href="#ref-peleg2013">11</a></sup>; the same structure could show researchers where the evidence runs out. Mapping each disease this way, every clinically relevant interaction from cradle to grave, and annotating the evidence behind each step would show which decisions would benefit from a trial or an experiment. Patients, physicians, scientists, engineers, and funders could then choose which to pursue, each tethered to a clinical decision point.</p>

<p>There are fair objections. Care does not run like a program: patients bring several diseases at once, and clinicians deviate for good reasons. The map should therefore show each decision and its evidence, not dictate the answer. Nor does weak evidence always call for a trial; some answers are plain without one, and some trials would be unethical. The hardest objection is upkeep: <span class="claim" data-ref="shojania2007">among 100 systematic reviews, half showed signs of needing an update within about five and a half years</span><sup class="ref"><a href="#ref-shojania2007">12</a></sup>. So the place to start is one disease, small enough to keep current. Deep vein thrombosis, the subject of my PhD, would be a natural first test. If researchers do not use that map, there is no case for the next one.</p>

<p>None of this argues against curiosity-driven work, which is free to wander. It argues for a scaled solution, bridging biomedical labs to the patient bedside. Research that claims clinical relevance should be able to point to its exact place on a shared map of clinical context.</p>

*If you are working on solutions to this problem, or would like to discuss this further, [please get in touch](/#contact).*

Rick Mathews, PhD, is an MD/PhD candidate at the Oregon Health & Science University (OHSU), currently on leave.
