---
title: "The Atomic Unit of Scientific Information Is a Single Experiment"
date: 2026-11-17
updated: 2026-12-27
pdf: /docs/essays/Mathews_2026_Atomic_Unit_Single_Experiment.pdf
keywords: "publication bias, negative results, experimental design, reproducibility, p-values, scientific publishing, essay"
description: "Incentivizing robust design and single-experiment publication may be the antidote to publication bias."
route: "A"
route_color: "#0039A6"
route_text: "#FFFFFF"
transfers: [peer-review-scaled-and-continuous]
image: /img/og/atomic-unit-single-experiment.png

# Check yourself (see WRITING.md). Each "source" is copied word for word from the essay below;
# tools/check_site.py fails the build if the essay stops saying it.
prompts:
  - id: unit
    q: "What does the essay say is the basic unit of scientific information, and what is the literature built from instead?"
    a: "A single experiment. The literature is built from papers instead, which get molded into tidy narratives."
    source: "The atomic unit of scientific information is a single experiment"
  - id: file-drawer
    q: "Why do null results go missing: mostly because journals reject them, or for some other reason?"
    a: "Mostly because no one writes them up. In the study the essay cites, strong results were 40 percentage points more likely to be published than null ones."
    source: "mostly because the null results are never written up"
  - id: design-first
    q: "What happens to the share of positive results when journals accept a study on its design, before the results are known?"
    a: "In psychology, it falls from 96 percent to 44 percent. The essay takes this as a sign that rewarding design works."
    source: "the share of positive results falls from 96 percent to 44 percent"
  - id: record
    q: "A single small experiment is easily wrong. How can it still be the basic unit of science?"
    a: "It is the unit of record, not of belief. Each experiment is deposited with its design and sample size, then judged alongside every other test of the same question."
    source: "The experiment is the unit of record, not the unit of belief"
  - id: machines
    q: "Why can better AI not simply make up for experiments that were never shared?"
    a: "A model learns only from what was shared. Trained on a literature that favors positive results, it amplifies that bias. The essay does leave open whether better models will make a database of experiments unnecessary."
    source: "they absorb what we choose to include and remain blind to what we leave out"
  - id: apply
    kind: apply
    q: "Pick one experiment, yours or a colleague’s, that never reached a paper. What would a stranger need to know about its design, protocol, and result to use it?"

# Provenance: my own draft, before any edits by Claude.
original_title: "The atomic unit of scientific information is a single experiment"
original_byline: "Rewarding robust design is the antidote to the mangled mess that is the published and peer reviewed scientific corpus today"
original_date: "2026-11-17"
original: |
  Having recently completed a phd, a few frustrating experiences across multiple years have culminated in an insight i thought was worth sharing. I believe the atomic unit of scientific information is a single experiment. And for as long as we ignore this fact and do not operate based on it, we’re often shooting ourselves in the foot.

  Too often have i run an experiment that never worked, in my personal estimation, at least a magnitude more. In fact, informal conversations of phd progress usually relate the first 3 years of experiments not working with the last year where everything works and then is scaled. Too often have i failed to replicate failed experiments due to obscure protocol details not included in the published methods or even the supplement. Not because of falsification, just lack of detail, leading to inefficiency i had to pay for in time, reagents, money, and (perhaps soon to be professionally managed) anxiety.

  I’ve just finished writing some thoughts on why peer review should be overhauled - see link. Further malignant is the misaligned moulding of scienitifc papers and narratives, with positive publication bias being a regular practice of the formal peer review process today. What goes in submission to the peer review process is rarely what comes out in publication and not always for the better of the science itself. Perhaps provenance publication, preprints, and peer review logs are critical to the process as much as the polished output is.

  Science is somehow both a stochastic and deterministic process - governing processing ranging from strictly in each domain to everything gray in between. The scientific method is a torch, lamp, or light in the dark, it lights the way ahead, and hopefully we’re all agreed that forward is the way we’re all travelling.

  However, when we fail to share oru failures, we shoot ourselves and everyone behind us in the foot and doom ourselves to spirals of inefficiency which are now scaling with ai tools. When ai tools - llms, and other machine learning algos - run on the biased, published, scientific corpus, they exemplify our biases, what we choose to include, and remain blind to what we choose to leave out.

  In the scientific method, every result, whether negative, inconclusive, or positive informs the next experiment. We have largely treated ourselves as the only one who needs to learn from our failures when we needed to be sharing any and all results with everyone. A negative experiment points a different way, an inconclusive one drives better design. And it is the robustness and strength of the design that ultimately decides how well the path is lit, not the significant figures of a p value and its magnitude below the 0.05 threshold.

  Rewarding robust design and incentivizing experimental publication may be an antidote to combating the publication bias and the mangled mess that is the publuished and peer reviewed scientific corpus today. As we begin to scale hypothesis generation and data analyses, it is critical we do not scale our ineffiencies lest we go further off course in our path forward.

editing: >-
  I wrote this on November 17, 2026, and revised it the same day with editorial help from Claude, an AI
  model made by Anthropic. Claude critiqued the draft, found and checked the sources, and drafted edits,
  some on its own suggestion and some at my direction; I chose what to keep. The Markup view shows every
  change from my draft. Every quote in the references is copied word for word from the published source.
  On November 18 I revised it again by hand.
  On December 27 I asked Claude to argue
  the case against this essay. It drafted this revision, credited earlier work and answered the strongest objection, and I
  am reviewing its new sources one by one.

# Edit log, shown under "Edits". by: who decided it; words: who wrote the new wording.
edits:
  - where: "Title and byline"
    what: "Title case; “published and peer reviewed” became “published and peer-reviewed.”"
    why: "Standard title style and hyphenation."
    by: Claude
  - where: "Throughout"
    what: "Fixed typos (phd, oru, scienitifc, publuished, ineffiencies); spelled out contractions and numbers; US spelling (“molding,” “traveling”); “percent” used consistently."
    why: "Matches the rest of the site."
    by: Claude
  - where: "Throughout"
    what: "Smoothing pass: shorter sentences, fewer repeated words, more direct verbs, keeping my phrasing wherever it read cleanly."
    why: "I found the draft clunky."
    by: Rick
    words: Claude
  - where: "¶1"
    what: "Recast so that I, not the experiences, completed the PhD; “I believe” became a colon introducing the thesis."
    why: "Dangling modifier; the thesis reads more directly."
    by: Claude
  - where: "¶2"
    what: "Failed experiments now outnumber “those that worked, or that fit my original research program”; the final year is “rushed to the finish.”"
    why: "My revision."
    by: Rick
    words: Claude
  - where: "¶2"
    what: "“failed to replicate failed experiments” became “failed to replicate published experiments.”"
    why: "Says what I meant."
    by: Claude
  - where: "¶2"
    what: "Added “I am not alone” and the Reproducibility Project finding: none of 193 high-impact cancer biology experiments was described in enough detail to repeat."
    why: "Shows the protocol problem is not just my experience."
    by: Claude
  - where: "¶3"
    what: "Linked the peer review essay; “Further malignant” became “An even more malignant facet of the current system.”"
    why: "My revision, smoothed."
    by: Rick
    words: Claude
  - where: "¶3"
    what: "Added the file-drawer finding (strong results 40 percentage points more likely to be published)."
    why: "Evidence for publication bias, and for where it happens."
    by: Claude
  - where: "¶3"
    what: "Added that by favoring positive results over robust design we inherited a literature short on negative and inconclusive results, citing Dwan et al. 2008."
    why: "From my email draft."
    by: Rick
  - where: "¶3"
    what: "Added that 40 to 62 percent of published trials changed, introduced, or omitted a primary outcome relative to their protocols, citing Dwan et al. 2013."
    why: "Evidence for “what goes in is rarely what comes out.”"
    by: Claude
  - where: "¶3"
    what: "Ended on provenance, preprints, and peer review logs, and on this site showing each essay’s original draft, edits, and sources."
    why: "My revision; replaces “so I’m particularly happy about the process employed on this website.”"
    by: Rick
    words: Claude
  - where: "¶4"
    what: "“governing processing ranging from strictly in each domain” became “investigating processes that range from strictly one or the other”; “torch, lamp, or light” became “a light in the dark that reveals the path ahead.”"
    why: "My revision; the original phrase did not parse."
    by: Rick
    words: Claude
  - where: "¶5"
    what: "“AI tools” became “machine learning tools”; “exemplify our biases” became “amplify our biases.”"
    why: "More precise; “amplify” is the paragraph’s claim."
    by: Rick
    words: Claude
  - where: "¶5"
    what: "Added my estimate that an order of magnitude or more of negative and inconclusive results sits unpublished in lab notebooks, and the line about data as valuable as oil. Dropped “As I mentioned earlier,” since ¶2’s estimate is about my own experiments."
    why: "From my email draft."
    by: Rick
  - where: "¶6"
    what: "Cited the American Statistical Association on p-value thresholds; the last sentence tightened to “not how far a p-value falls below 0.05.”"
    why: "Support from the statisticians themselves; shorter."
    by: Claude
  - where: "¶7"
    what: "New paragraph: registered reports cut positive results from 96 to 44 percent; microPublication Biology already publishes single experiments; a null result from weak design teaches little."
    why: "Shows that rewarding design works, that the atomic unit is already publishable, and answers the obvious objection."
    by: Claude
  - where: "¶8"
    what: "“an antidote to combating the publication bias” became “the antidote to publication bias”; the last sentence now ends “or we will drift even further off course.”"
    why: "“Antidote to combating” doubles the verb; smoother ending."
    by: Claude
  - where: "¶1"
    what: "Opens “Having recently completed my PhD”; we shoot “ourselves, and the growing base of future knowledge, in the foot.”"
    why: "My revision; recast so the opening is grammatical."
    by: Rick
    words: Claude
  - where: "¶2, ¶7"
    what: "“Too often, too, I failed” became “Too often I failed”; dropped “And” before “The single experiment is already publishable.”"
    why: "My revision."
    by: Rick
  - where: "¶8"
    what: "New paragraph from my earlier notes: no human can read every paper; summarizing papers is not the solution; the calculator comparison (new numbers) and atherosclerosis. Characterized existing tools (Consensus, Elicit, scite, SemMedDB, nanopublications) and said where they stop: none that I know of is built around the experiment itself."
    why: "Places my idea honestly against what already exists."
    by: Rick
    key: true
    words: Claude
  - where: "¶9"
    what: "New paragraph: semaglutide (Ozempic) and smoking, cited; Swanson’s fish oil and Raynaud’s syndrome; literature-based discovery and computational drug repurposing as formalized fields; their limit is the biased, detail-poor literature they mine."
    why: "Replaces the sildenafil example, which I dropped; shows the idea has formal precedent."
    by: Rick
    words: Claude
  - where: "¶10"
    what: "New paragraph: language-model agents may make this architecture unnecessary, or general intelligence may; or experiment-level data may keep lasting value. I say plainly I lack the expertise to judge."
    why: "My direction; honesty about the strongest counterargument and my limits."
    by: Rick
    key: true
    words: Claude
  - where: "¶3, ¶8"
    what: "“What goes into peer review is rarely what comes out” became “What goes in is rarely what comes out in publication”; “Each works from what papers chose to report” became “Most work…”"
    why: "The cited evidence compares protocols with publications, not submissions with published papers; nanopublications can carry data directly."
    by: Claude
  - where: "¶2, ¶8, ¶10"
    what: "“tell the same story” became “told me a similar story”; “the experiment as the atomic unit”; the calculator and atherosclerosis lines reworded (“in some very specific scenario”); “I am neither the expert nor the fortune teller to judge which”; a model learns from the experiments we share “and the database it derives from.”"
    why: "My revision; “i’m” spelled out, and a comma splice made a semicolon."
    by: Rick
  - where: "¶1"
    what: "Opening recast: “My PhD taught me that the atomic unit of scientific information is a single experiment, and that our literature is not built around it,” followed by a definition of an experiment (hypothesis, design, protocol down to the reagent lot, raw data, and result)."
    why: "Claude’s suggestion, which I accepted. States the thesis at once and defines the essay’s central noun, which the rest of the argument depends on."
    by: Rick
    words: Claude
  - where: "¶4"
    what: "Added: “Because so much of biology is stochastic, a single result rarely settles anything; only the full set of results, failures included, shows the true shape of an effect.”"
    why: "Claude’s suggestion, which I accepted. Ties the stochastic and deterministic paragraph to the argument for sharing every result."
    by: Rick
    words: Claude
  - where: "¶5"
    what: "Removed the second “shoot ourselves… in the foot”; the paragraph now opens “When we fail to share our failures, we doom ourselves to spirals of inefficiency.”"
    why: "Claude’s suggestion, which I accepted. The phrase already appears in ¶1."
    by: Rick
    words: Claude
  - where: "¶9"
    what: "“Biologically, that effect was always there; the human body does not evolve that fast” became “The effect was always there; it surfaced through patients’ remarks, not through the literature.”"
    why: "Claude’s suggestion, which I accepted. Makes the point about where the discovery came from, rather than about evolution."
    by: Rick
    words: Claude
  - where: "Byline"
    what: "Became “Robust design and single experiment publication may be the antidote to publication bias.”"
    why: "My revision, November 18."
    by: Rick
  - where: "¶1"
    what: "Removed “My PhD taught me”; cut the sentence defining an experiment; “literature” became “literature base.”"
    why: "My revision, November 18."
    by: Rick
  - where: "¶3"
    what: "“seemingly tidy narratives”; bias “becoming” routine; a literature base “blind to” negative results; “What goes in is rarely what comes out” became “What is submitted to a journal is rarely what is published.”"
    why: "My revision, November 18."
    by: Rick
  - where: "¶4"
    what: "Cut the paragraph on stochastic and deterministic science."
    why: "My revision, November 18."
    by: Rick
    key: true
  - where: "¶5"
    what: "Moved after the paragraph on the scientific method; cut my estimate that unpublished negative and inconclusive results outnumber published positive results."
    why: "My revision, November 18."
    by: Rick
  - where: "¶8"
    what: "The atherosclerosis question became “So why would we expect any scientist to know a vast and growing literature base…?” followed by “We need standardized annotation of experiments, claims, and intelligent aggregation.”"
    why: "My revision, November 18."
    by: Rick
  - where: "¶9"
    what: "“The effect was always there yet not capitalized on immediately”; the last sentence now says a comprehensive corpus of individual experiments “will connect what no individual can.”"
    why: "My revision, November 18."
    by: Rick
  - where: "¶11"
    what: "Closing now says “an antidote to publication bias,” dropping “the mangled mess”; “we must attempt to avoid scaling our inefficiencies.”"
    why: "My revision, November 18."
    by: Rick
  - where: "Byline"
    what: "“Robust design and single experiment publication may be…” became “Incentivizing robust design and single-experiment publication may be the antidote to publication bias.”"
    why: "My revision, November 24. (Claude capitalized the first word, lowercased “robust,” and hyphenated “single-experiment.”)"
    by: Rick
    key: true
  - where: "Check yourself"
    what: "Added six review questions under the essay. The essay’s text did not change."
    why: "Every essay now has them, so readers can test what they kept and return to it."
    by: Rick
    words: Claude
  - where: "¶6"
    what: "“Rewarding design already works” became “appears to work,” and the 96 and 44 percent figures are now identified as psychology."
    why: "The study compares two kinds of psychology papers; it does not prove cause or cover other fields."
    by: Claude
    key: true
  - where: "¶7"
    what: "New paragraph on trial registries as a working example of the single experiment as a public record, including the missed deadlines."
    why: "The best real-world evidence for the idea, and its best warning."
    by: Claude
    key: true
  - where: "¶9"
    what: "Replaced “None that I know of is built around the experiment itself” with a paragraph crediting an ontology of experiments (2006), single figure publications (2015), and Octopus."
    why: "The old claim was too strong; earlier projects come close."
    by: Claude
    key: true
  - where: "¶11"
    what: "New paragraph: the case that single, small experiments mislead, and the answer that the experiment is “the unit of record, not the unit of belief.”"
    why: "Answers the best opposing case and sharpens the thesis."
    by: Claude
    key: true

references:
  - id: errington2021
    cite: "Errington TM, Denis A, Perfito N, Iorns E, Nosek BA. Challenges for assessing replicability in preclinical cancer biology. <i>eLife</i>. 2021;10:e67995."
    url: https://doi.org/10.7554/eLife.67995
    quote: "none of the 193 experiments were described in sufficient detail in the original paper to enable us to design protocols to repeat the experiments"
    where: Abstract
  - id: franco2014
    cite: "Franco A, Malhotra N, Simonovits G. Publication bias in the social sciences: unlocking the file drawer. <i>Science</i>. 2014;345(6203):1502–1505."
    url: https://doi.org/10.1126/science.1255484
    quote: "Strong results are 40 percentage points more likely to be published than are null results"
    where: Abstract
  - id: dwan2008
    cite: "Dwan K, Altman DG, Arnaiz JA, et al. Systematic review of the empirical evidence of study publication bias and outcome reporting bias. <i>PLoS ONE</i>. 2008;3(8):e3081."
    url: https://doi.org/10.1371/journal.pone.0003081
    quote: "studies that report positive or significant results are more likely to be published"
    where: Abstract, Conclusions
  - id: dwan2013
    cite: "Dwan K, Gamble C, Williamson PR, Kirkham JJ; Reporting Bias Group. Systematic review of the empirical evidence of study publication bias and outcome reporting bias: an updated review. <i>PLoS ONE</i>. 2013;8(7):e66844."
    url: https://doi.org/10.1371/journal.pone.0066844
    quote: "In comparing trial publications to protocols, we found that 40-62% of studies had at least one primary outcome that was changed, introduced, or omitted."
    where: Abstract, Results
  - id: asa2016
    cite: "Wasserstein RL, Lazar NA. The ASA statement on p-values: context, process, and purpose. <i>Am Stat</i>. 2016;70(2):129–133."
    url: https://doi.org/10.1080/00031305.2016.1154108
    quote: "Scientific conclusions and business or policy decisions should not be based only on whether a p-value passes a specific threshold."
    where: Principle 3
  - id: scheel2021
    cite: "Scheel AM, Schijen MRMJ, Lakens D. An excess of positive results: comparing the standard psychology literature with registered reports. <i>Adv Methods Pract Psychol Sci</i>. 2021;4(2)."
    url: https://doi.org/10.1177/25152459211007467
    quote: "we found 96% positive results in standard reports but only 44% positive results in RRs."
    where: Abstract
  - id: raciti2018
    cite: "Raciti D, Yook K, Harris TW, Schedl T, Sternberg PW. Micropublication: incentivizing community curation and placing unpublished data into the public domain. <i>Database</i>. 2018;2018:bay013."
    url: https://doi.org/10.1093/database/bay013
    quote: "results are omitted from science narratives due to publication bias where certain results are considered irrelevant for the publication."
    where: Abstract
  - id: kaplan2015
    cite: "Kaplan RM, Irvin VL. Likelihood of null effects of large NHLBI clinical trials has increased over time. <i>PLoS ONE</i>. 2015;10(8):e0132382."
    url: https://doi.org/10.1371/journal.pone.0132382
    quote: "Pre-registration in clinical trials.gov was strongly associated with the trend toward null findings."
    where: "Abstract, Results"
  - id: devito2020
    cite: "DeVito NJ, Bacon S, Goldacre B. Compliance with legal requirement to report clinical trial results on ClinicalTrials.gov: a cohort study. <i>Lancet</i>. 2020;395(10221):361–369."
    url: https://doi.org/10.1016/S0140-6736(19)33220-9
    quote: "Compliance with the FDAAA 2007 is poor, and not improving."
    where: "Abstract, Interpretation"
  - id: nicholson2021
    cite: "Nicholson JM, Mordaunt M, Lopez P, et al. scite: a smart citation index that displays the context of citations and classifies their intent using deep learning. <i>Quant Sci Stud</i>. 2021;2(3):882–898."
    url: https://doi.org/10.1162/qss_a_00146
    quote: "indicates whether the statement provides supporting or contrasting evidence for a referenced work, or simply mentions it."
    where: Abstract
  - id: kilicoglu2012
    cite: "Kilicoglu H, Shin D, Fiszman M, Rosemblat G, Rindflesch TC. SemMedDB: a PubMed-scale repository of biomedical semantic predications. <i>Bioinformatics</i>. 2012;28(23):3158–3160."
    url: https://doi.org/10.1093/bioinformatics/bts591
    quote: "a repository of semantic predications (subject-predicate-object triples) extracted from the entire set of PubMed citations."
    where: Abstract
  - id: schultes2022
    cite: "Schultes E, Magagna B, Kuhn T, Suchánek M, Bonino da Silva Santos L, Mons B. The comparative anatomy of nanopublications and FAIR digital objects. <i>Res Ideas Outcomes</i>. 2022;8:e94150."
    url: https://doi.org/10.3897/rio.8.e94150
    quote: "Nanopublications can be used to expose quantitative and qualitative data, as well as hypotheses, claims, negative results, and opinions that are typically unavailable as structured data or go unpublished altogether."
    where: Abstract
  - id: soldatova2006
    cite: "Soldatova LN, King RD. An ontology of scientific experiments. <i>J R Soc Interface</i>. 2006;3(11):795–803."
    url: https://doi.org/10.1098/rsif.2006.0134
    quote: "formalizing the generic concepts of experimental design, methodology and results representation"
    where: "Abstract"
  - id: do2015
    cite: "Do L, Mobley W. Single figure publications: towards a novel alternative format for scholarly communication. <i>F1000Res</i>. 2015;4:268."
    url: https://doi.org/10.12688/f1000research.6742.1
    quote: "a novel, efficient format by which to communicate scholarly advances"
    where: "Abstract"
  - id: octopus
    cite: "Jisc. Octopus: creating a new primary research record for science."
    url: https://www.jisc.ac.uk/innovation/projects/octopus-creating-a-new-primary-research-record-for-science
    quote: "the platform breaks the research process up into eight publication types"
    where: "Project page"
  - id: wang2024
    cite: "Wang W, Volkow ND, Berger NA, Davis PB, Kaelber DC, Xu R. Association of semaglutide with tobacco use disorder in patients with type 2 diabetes: target trial emulation using real-world data. <i>Ann Intern Med</i>. 2024;177(8):1016–1027."
    url: https://doi.org/10.7326/M23-2718
    quote: "Reports of reduced desire to smoke in patients treated with semaglutide … have raised interest about its potential benefit for tobacco use disorders"
    where: Abstract, Background
  - id: swanson1986
    cite: "Swanson DR. Fish oil, Raynaud’s syndrome, and undiscovered public knowledge. <i>Perspect Biol Med</i>. 1986;30(1):7–18."
    url: https://doi.org/10.1353/pbm.1986.0087
    quote: "Fish oil, Raynaud’s syndrome, and undiscovered public knowledge"
    where: Title
  - id: henry2017
    cite: "Henry S, McInnes BT. Literature based discovery: models, methods, and trends. <i>J Biomed Inform</i>. 2017;74:20–32."
    url: https://doi.org/10.1016/j.jbi.2017.08.011
    quote: "an overview of the application areas of drug development, drug repurposing, and adverse drug event prediction"
    where: Abstract, Scope
  - id: pushpakom2019
    cite: "Pushpakom S, Iorio F, Eyers PA, et al. Drug repurposing: progress, challenges and recommendations. <i>Nat Rev Drug Discov</i>. 2019;18(1):41–58."
    url: https://doi.org/10.1038/nrd.2018.168
    quote: "Various data-driven and experimental approaches have been suggested for the identification of repurposable drug candidates"
    where: Abstract
  - id: bertamini2012
    cite: "Bertamini M, Munafò MR. Bite-size science and its undesired side effects. <i>Perspect Psychol Sci</i>. 2012;7(1):67–71."
    url: https://doi.org/10.1177/1745691611429353
    quote: "the false positive rate remains constant, whereas the true positive rate (the power) declines"
    where: "Abstract"
  - id: dewinter2013
    cite: "de Winter J, Happee R. Why selective publication of statistically significant results can be effective. <i>PLoS ONE</i>. 2013;8(6):e66463."
    url: https://doi.org/10.1371/journal.pone.0066463
    quote: "fewer publications are needed for obtaining an accurate meta-analytic estimation of the true effect"
    where: "Abstract"
  - id: vanassen2014
    cite: "van Assen MALM, van Aert RCM, Nuijten MB, Wicherts JM. Why publishing everything is more effective than selective publishing of statistically significant results. <i>PLoS ONE</i>. 2014;9(1):e84896."
    url: https://doi.org/10.1371/journal.pone.0084896
    quote: "Publishing everything is more effective than only reporting significant outcomes."
    where: "Abstract, Conclusion"
  - id: skarlinski2024
    cite: "Skarlinski MD, Cox S, Laurent JM, et al. Language agents achieve superhuman synthesis of scientific knowledge. <i>arXiv</i>. 2024:2409.13740."
    url: https://doi.org/10.48550/arXiv.2409.13740
    quote: "PaperQA2, a frontier language model agent optimized for improved factuality, matches or exceeds subject matter expert performance on three realistic literature research tasks"
    where: Abstract
  - id: asai2026
    cite: "Asai A, He J, Shao R, et al. Synthesizing scientific literature with retrieval-augmented language models. <i>Nature</i>. 2026;650(8103):857–863."
    url: https://doi.org/10.1038/s41586-025-10072-4
    quote: "Although GPT-4o hallucinates citations 78–90% of the time, OpenScholar achieves citation accuracy on par with human experts."
    where: Abstract
---

<p>The atomic unit of scientific information is a single experiment, and our literature base is not built around it. Until we build on that unit, we are shooting ourselves, and the growing base of future knowledge, in the foot.</p>

<p>Too often, I ran an experiment that did not work. By my own estimate, the experiments that failed outnumbered those that worked, or that fit my original research program, by at least an order of magnitude. Informal conversations about PhD progress told me a similar story: three years of experiments that do not work, then a final year in which everything works and is rushed to the finish. Too often I failed to replicate published experiments because of obscure protocol details left out of the methods and even the supplement. Not because of falsification, just a lack of detail, and I paid for the inefficiency in time, reagents, money, and (perhaps soon to be professionally managed) anxiety. I am not alone. <span class="claim" data-ref="errington2021">When one project set out to repeat 193 experiments from high-impact cancer biology papers, not one was described in enough detail to repeat without asking the original authors</span><sup class="ref"><a href="#ref-errington2021">1</a></sup>.</p>

<p>I recently wrote about why <a href="/essays/peer-review-scaled-and-continuous/">peer review should be overhauled</a>. An even more malignant facet of the current system is the molding of papers into seemingly tidy narratives, with positive publication bias becoming a routine part of formal peer review. <span class="claim" data-ref="franco2014">Studies with strong results are 40 percentage points more likely to be published than studies with null results, mostly because the null results are never written up</span><sup class="ref"><a href="#ref-franco2014">2</a></sup>. <span class="claim" data-ref="dwan2008">By favoring positive results over robust design, we have inherited a literature base blind to negative and inconclusive results</span><sup class="ref"><a href="#ref-dwan2008">3</a></sup>. What is submitted to a journal is rarely what is published, and not always for the better: <span class="claim" data-ref="dwan2013">when published trials are compared with their own protocols, 40 to 62 percent have at least one primary outcome that was changed, introduced, or omitted</span><sup class="ref"><a href="#ref-dwan2013">4</a></sup>. Provenance, <a href="https://www.biorxiv.org/">preprints</a>, and <a href="https://elifesciences.org/about/peer-review">peer review logs</a> may be as critical as the polished output, which is why every essay on this site shows its original draft, its edits, and its sources.</p>



<p>In the scientific method, every result, whether negative, inconclusive, or positive, informs the next experiment. Yet we have treated ourselves as the only ones who need to learn from our failures, when we should have been sharing every result with everyone. A negative experiment points a different way; an inconclusive one drives better design. <span class="claim" data-ref="asa2016">Ultimately, it is the robustness of the design that decides how well the path is lit, not how far a p-value falls below 0.05</span><sup class="ref"><a href="#ref-asa2016">5</a></sup>.</p>

<p>When we fail to share our failures, we doom ourselves to spirals of inefficiency that machine learning tools are now scaling. When large language models and other machine learning algorithms learn from the biased, published scientific corpus, they amplify our biases: they absorb what we choose to include and remain blind to what we leave out. If data today is truly as valuable as oil, we have poured a fair amount of it down the drain, and it will not be easy to retrieve.</p>

<p>Rewarding design appears to work. <span class="claim" data-ref="scheel2021">In psychology, when journals agree to publish a study on the strength of its design, before the results are known, the share of positive results falls from 96 percent to 44 percent</span><sup class="ref"><a href="#ref-scheel2021">6</a></sup>. The single experiment is already publishable: <a href="https://www.micropublication.org/">microPublication Biology</a> <span class="claim" data-ref="raciti2018">publishes individual, peer-reviewed findings, including results that would otherwise be left out of a paper’s narrative</span><sup class="ref"><a href="#ref-raciti2018">7</a></sup>. A null result from a weak design teaches little, which is exactly why we should reward design, not outcome.</p>

<p>Medicine has already tried a version of this. A registry such as <a href="https://clinicaltrials.gov/">ClinicalTrials.gov</a> is built around the single experiment: the design is declared before the results are known, and for many trials the law requires the results, whatever they show. <span class="claim" data-ref="kaplan2015">Among 55 large NIH-funded trials of drugs or supplements for cardiovascular disease, 57 percent of those published before 2000 reported a significant benefit; after 2000, once trials were registered in advance, 8 percent did</span><sup class="ref"><a href="#ref-kaplan2015">8</a></sup>. The authors caution that they cannot show registration was the cause. The registry also shows the limits of a rule without enforcement: <span class="claim" data-ref="devito2020">only 41 percent of trials due to report did so within the one-year deadline</span><sup class="ref"><a href="#ref-devito2020">9</a></sup>. I know of no comparable requirement for most bench research.</p>

<p>Treating the experiment as the atomic unit would also change what machines can do with the literature. There are millions of papers, and more come every day; no human can read them all. What is 8,317,406 × 2,749? You would not even attempt to calculate that by hand; you would use a calculator. So why would we expect any scientist to know a vast and growing literature base that likely is beyond the capacity of any human to cover in a lifetime? We need standardized annotation of experiments, claims, and intelligent aggregation. Plenty of software already summarizes papers well, but that is not the solution. <a href="https://consensus.app/">Consensus</a> and <a href="https://elicit.com/">Elicit</a> search and summarize papers; <span class="claim" data-ref="nicholson2021"><a href="https://scite.ai/">scite</a> classifies whether each citation supports or contrasts the work it cites</span><sup class="ref"><a href="#ref-nicholson2021">10</a></sup>; <span class="claim" data-ref="kilicoglu2012">SemMedDB extracts subject–predicate–object statements from all of PubMed</span><sup class="ref"><a href="#ref-kilicoglu2012">11</a></sup>; and <span class="claim" data-ref="schultes2022">nanopublications package single assertions, negative results included, as citable units</span><sup class="ref"><a href="#ref-schultes2022">12</a></sup>. Most work from what papers chose to report, at the level of a paper or a claim.</p>

<p>Nor is a smaller unit my idea. <span class="claim" data-ref="soldatova2006">In 2006, Soldatova and King built a formal vocabulary for describing any experiment, from its design to its results</span><sup class="ref"><a href="#ref-soldatova2006">13</a></sup>. <span class="claim" data-ref="do2015">In 2015, Do and Mobley proposed the single figure publication</span><sup class="ref"><a href="#ref-do2015">14</a></sup>. <span class="claim" data-ref="octopus"><a href="https://www.octopus.ac/">Octopus</a> now publishes methods, results, and analyses as separate, linked records</span><sup class="ref"><a href="#ref-octopus">15</a></sup>. The pieces exist. What I have not found in routine use at the bench is the whole: one machine-readable record per experiment, holding its design, its protocol, and every result, whether positive, negative, or inconclusive.</p>

<p>That level matters because discoveries hide in connections no single reader makes. <span class="claim" data-ref="wang2024">Semaglutide, sold as Ozempic, was developed for type 2 diabetes; patients’ reports of a reduced desire to smoke later prompted studies of its effect on addiction</span><sup class="ref"><a href="#ref-wang2024">16</a></sup>. The effect was always there yet not capitalized on immediately. Making such connections deliberately is not a new idea. <span class="claim" data-ref="swanson1986">In 1986, Don Swanson linked fish oil to Raynaud’s syndrome by connecting findings from separate literatures</span><sup class="ref"><a href="#ref-swanson1986">17</a></sup>, and <span class="claim" data-ref="henry2017">literature-based discovery</span><sup class="ref"><a href="#ref-henry2017">18</a></sup> and <span class="claim" data-ref="pushpakom2019">computational drug repurposing</span><sup class="ref"><a href="#ref-pushpakom2019">19</a></sup> have since been formalized as fields. But those methods can only mine the literature we have, which favors positive results and omits experimental detail. Working from a comprehensive corpus of individual experiments, negative and inconclusive ones included, will connect what no individual can.</p>

<p>The strongest objection is that one experiment proves little. <span class="claim" data-ref="bertamini2012">The smaller the study, the more likely a positive finding is to be false, so a flood of small papers could make the literature worse</span><sup class="ref"><a href="#ref-bertamini2012">20</a></sup>. <span class="claim" data-ref="dewinter2013">One simulation found that publishing selectively can reach an accurate answer with fewer papers</span><sup class="ref"><a href="#ref-dewinter2013">21</a></sup>; <span class="claim" data-ref="vanassen2014">a reanalysis of the same scenario concluded that publishing everything works better</span><sup class="ref"><a href="#ref-vanassen2014">22</a></sup>. I take the objection as a design rule. The experiment is the unit of record, not the unit of belief. Each one should be deposited with its design and sample size, then read alongside every other test of the same question. A paper becomes what it should have been all along: an argument built on many experiments, with all of them in view.</p>

<p>Perhaps none of this architecture will matter. <span class="claim" data-ref="skarlinski2024">Language-model agents already match or exceed subject-matter experts on some literature research tasks</span><sup class="ref"><a href="#ref-skarlinski2024">23</a></sup>, <span class="claim" data-ref="asai2026">even as a leading general-purpose model fabricated most of its citations on one benchmark</span><sup class="ref"><a href="#ref-asai2026">24</a></sup>. If large language models keep improving, or general intelligence arrives, they may synthesize the literature as it is, mess and all, better than any structured alternative. Or there may be lasting value in data built from single experiments that no model can reconstruct from narrative papers. Unfortunately, I am neither the expert nor the fortune teller to judge which. Either way, a model can only learn from the experiments we share and the database it derives from.</p>

<p>Rewarding robust design and incentivizing experimental publication may be an antidote to publication bias. As we begin to scale hypothesis generation and data analysis, we must attempt to avoid scaling our inefficiencies, or we will drift even further off course.</p>

*If you are working on this problem, or would like to discuss it further, [please get in touch](/#contact).*

Rick Mathews, PhD, is an MD/PhD candidate at the Oregon Health & Science University (OHSU), currently on leave.
