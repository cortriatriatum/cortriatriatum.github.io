---
title: "Peer Review Should Be Scaled and Continuous for Every Paper"
date: 2026-11-17
updated: 2026-12-27
pdf: /docs/essays/Mathews_2026_Peer_Review_Scaled_and_Continuous.pdf
keywords: "peer review, preprints, research integrity, scientific publishing, essay"
description: "A paper should not be peer reviewed just once."
route: "R"
route_color: "#FCCC0A"
route_text: "#111111"
transfers: [atomic-unit-single-experiment, medicines-missing-experiments]
image: /img/og/peer-review-scaled-and-continuous.png

# Check yourself (see WRITING.md). Each "source" is copied word for word from the essay below;
# tools/check_site.py fails the build if the essay stops saying it.
prompts:
  - id: weight
    q: "Why does the essay say peer review is given more weight than it earns?"
    a: "Two or three reviewers judge a paper once, usually without the raw data or the experiment in front of them, so they cannot verify provenance or reliably catch fraud. Yet that single judgment is treated as a permanent label of quality."
    source: "reviewers rarely see the raw data or the actual experiment being performed"
  - id: pay-twice
    q: "Where, in the essay’s account, do scientists pay twice for their own work?"
    a: "Publicly funded scientists pay journals to publish (about a billion dollars in open-access fees to the five largest publishers, 2015 to 2018), review for free, and then their institutions pay again to read the result."
    source: "charging the producer when they wish to consume their own collective product"
  - id: crowd
    q: "What early evidence does the essay give that review by a crowd can work?"
    a: "The journal Synlett gave about 100 reviewers 72 hours to comment on submissions, and crowd review is now its default. Separately, readers screening published papers found problematic images in 3.8 percent of more than 20,000."
    source: "crowd review is now its default method"
  - id: attention
    q: "Reviewing every paper forever would multiply unpaid work. How does the essay resolve that?"
    a: "Every paper stays open to review, but attention follows use: a paper earns a fresh look when something important is about to rest on it, when a replication fails, or when a reader raises a credible flag."
    source: "Every paper should stay open to review, but attention should follow use"
  - id: bottleneck
    q: "If reading and reviewing scale, where does the bottleneck move, and what matters then?"
    a: "To the wet lab. What matters is choosing the next most important experiment toward a goal, with the goal set by the clinic, and curating what comes back."
    source: "the bottleneck moves to the wet lab"
  - id: apply
    kind: apply
    q: "Pick one paper your own work rests on. Who reviewed it, how long ago, and what new evidence would change your trust in it?"

original_title: "Peer Review Should be Scaled and Continuous for Every Paper"
original_date: "2026-11-17"
original: |
  Formal peer-review as it is practiced today is significantly flawed and should be overhauled.

  The magnitude of plagiarism, falsification, fabrication and lack of reproducibility is testament to the inability of the peer review system to independently verify the findings of scientific output as it is practiced today.

  The guardian wrote a piece about how the publication system breaks the mechanisms of capitalism in sourcing unpaid labor and turning to the exact same consumer in sourcing paid demand for their own labor.

  While services such as researchhub have gone so far as creating entire new currencies to reimagine this system, the bureaucracy of academia has bent to the exorbitant fees to access their own output as a field as well as retain professional progression to h indices, publication counts, and impact factors, none of which are true measures of true research impact.

  For peer review at least, a scaled and continuous form seems to be an obvious solution applicable today. Scientific papers through preprint servers that may be able to invite comment and annotate consensus through a verifiably informed group of peers can make scientific papers into living, breathing documents with continuous peer review sourced from a scaled and an informed crowd vs the 2-3 peer reviewers editors struggle everyday to source who may not be the best suited to the task. The label it then provides for that paper is often unjustified.

editing: >-
  I wrote the original on November 17, 2026, and revised it the same day with editorial help from
  Claude, an AI model made by Anthropic. Claude critiqued the draft, found and checked the sources, and
  drafted edits, some on its own suggestion and some at my direction; I chose what to keep. The Markup
  view shows every change from the original. Every quote in the references is copied word for word from
  the published source, except where a reference says no excerpt is attached. On November 18 I revised it again by hand.
  On December 27 I asked Claude to argue
  the case against this essay. It drafted this revision, corrected two claims and answered the strongest objection, and I
  am reviewing its new sources one by one.

# Edit log, shown under "Edits". by: who decided it; words: who wrote the new words.
edits:
  - where: "Byline"
    what: "“A paper should not be peer reviewed just once.”"
    by: Rick
  - where: "¶2"
    what: "Added the estimate that billions of research dollars are avoidably wasted, partly through poorly designed studies and contorted incentives, with two citations."
    why: "From my earlier draft of the medicine essay; it belongs with the magnitude of the problem."
    by: Rick
  - where: "Title"
    what: "Capitalized “Be.” (Claude had also dropped “for Every Paper”; I kept it.)"
    why: "Title case."
    by: Claude
  - where: "Throughout"
    what: "Serial (Oxford) commas made consistent; “2–3” spelled out as “two or three”; “free form” became “free-form.”"
    why: "Consistent style."
    by: Claude
  - where: "¶1"
    what: "Ends at “significantly flawed”; added “A significant problem is that we treat the judgment of two or three people, made once, as a permanent label of quality.”"
    why: "Moves the essay’s key idea, the label, to the top."
    by: Rick
    key: true
    words: Claude
  - where: "¶2"
    what: "Replaced “testament to the inability…” with the label framing and added four cited figures (misconduct, retractions, replication, reviewer error detection)."
    why: "The original asserted magnitude without numbers, and peer review was never designed to catch fraud."
    by: Claude
  - where: "¶3"
    what: "Rewrote the Guardian sentence; added publisher concentration and reviewer-hours figures; merged the metrics sentence."
    why: "The original sentence was hard to parse and misstated the article’s point."
    by: Claude
  - where: "¶3"
    what: "ResearchHub moved to the paragraph on existing platforms."
    why: "It supports the proposal, not the critique."
    by: Claude
  - where: "¶4"
    what: "“seems to be an obvious solution” became “is a workable solution”; sentence split; added Synlett crowd-review and post-publication image-screening evidence."
    why: "“Obvious” invites pushback; evidence that crowd review works."
    by: Claude
  - where: "¶5"
    what: "New paragraph naming PubPeer, eLife and ResearchHub."
    why: "Acknowledges existing efforts and says what is still missing."
    by: Claude
  - where: "¶5"
    what: "Added “with methods, statistics and conclusions assessed separately.”"
    why: "One label is the problem; separate assessments are the alternative."
    by: Rick
    words: Claude
  - where: "¶6"
    what: "New paragraph on objections: low-quality commenting and herding, with citations."
    why: "Answers the most likely criticisms."
    by: Claude
  - where: "¶6"
    what: "Added: reward unique and valuable input, whether it challenges the crowd or confirms it."
    why: "Agreement can be valuable too; what matters is the contribution."
    by: Rick
    words: Claude
  - where: "¶6"
    what: "Added: AI-generated reviews should be heavily moderated or banned; reviewers write free form or redline the paper."
    why: "Ensures reviewers read the paper in full."
    by: Rick
  - where: "¶7"
    what: "New ending: “It should stay under review for as long as it is relevant to the scientific enterprise, or even longer.”"
    by: Rick
  - where: "Throughout"
    what: "No contractions; linked bioRxiv, PubPeer, eLife, ResearchHub and The Guardian."
    by: Rick
  - where: "Throughout"
    what: "Second smoothing pass: sentences shortened and reordered for flow; percentages written as “percent.” Entries above describe the substance of each change; the Markup view shows the exact text."
    why: "Reader experience."
    by: Rick
    words: Claude
  - where: "¶1"
    what: "“A significant problem is that…” became “Chief among its problems: …”"
    why: "Avoids “significantly flawed. A significant problem.”"
    by: Claude
  - where: "¶1"
    what: "“Perhaps chief among its problems is that…”; “made once” became “made at a single point in time”; added “At a minimum, we must scale the number of peer reviewers and the length of time a paper stays under review.”"
    why: "My revision; “the time period of peer review” smoothed."
    by: Rick
  - where: "¶2, ¶3, ¶6"
    what: "“how little that label verifies” became “how little peer review verifies”; “strange, too” became “strange, to say the least”; redlining “may help ensure” a full reading."
    why: "My revision."
    by: Rick
  - where: "¶3"
    what: "Added the money flow from my earlier notes: public funders pay scientists, who pay for the research, then pay journals to publish it, and institutions pay again to read it; cited the $1.06 billion in open-access fees paid to the five largest publishers from 2015 to 2018."
    why: "Lays out the economics step by step instead of only citing The Guardian."
    by: Rick
    key: true
    words: Claude
  - where: "¶3"
    what: "“Academia pays exorbitant fees to read its own output” became “Scientists should be paid for their own work, not pay again to read it.”"
    why: "My wording from earlier notes."
    by: Rick
  - where: "¶1, ¶2, ¶3, ¶6, ¶7"
    what: "“undergoes peer review”; “is evidence for how little peer review verifies”; removed the research-waste sentence and its two sources; “The economics of peer review are strange too”; “cannot fully trust and rely on”; “stamped clean forever… if not longer.”"
    why: "My revision."
    by: Rick

  - where: "¶2"
    what: "Now opens “Peer review verifies far less than its stamp suggests,” followed by the BMJ planted-errors study; the misconduct and replication figures follow as “points the same way.” References renumbered."
    why: "Claude’s suggestion, which I accepted. The BMJ study is the only figure here that measures what reviewers catch; the others show that the problems exist."
    by: Rick
    words: Claude
  - where: "¶3"
    what: "“Scientists are paid primarily by public funders” became “Much academic research is paid for by public funders”; added a closing line: “All of that money and time buys a judgment made once and never revisited.”"
    why: "Claude’s suggestion, which I accepted. Many scientists are paid by institutions or industry, and the closing line ties the economics back to the argument."
    by: Rick
    words: Claude
  - where: "¶3"
    what: "“That money pays for the salaries, machines, services, reagents, and employees” became “That funding covers salaries, machines, services, and reagents.”"
    why: "My revision, November 18."
    by: Rick
  - where: "¶4"
    what: "“The chemistry journal Synlett” became “The journal Synlett.”"
    why: "My revision, November 18."
    by: Rick
  - where: "¶7"
    what: "Added a paragraph: Google’s Deep Review has reviewed more than 16,000 manuscripts before submission and found critical errors in pilots, so research may become preprints under continuous automated review. Two new sources."
    why: "My direction, November 19. Automated review may make the crowd unnecessary; the paragraph also notes the tension with my call to moderate AI-generated reviews."
    by: Rick
    key: true
    words: Claude
  - where: "¶6"
    what: "“AI-generated reviews should be heavily moderated or banned” became “AI-generated reviews should be harnessed and steered, not pasted in unread.”"
    why: "My revision, November 19. AI content should be harnessed and steered, not banned."
    by: Rick
    words: Claude
  - where: "¶7"
    what: "Replaced the closing sentence about tension with my earlier stance with “AI-generated content should be harnessed and steered, as far as it can be and as far as we are capable of steering it,” followed by the point that checking is not judging."
    why: "My revision, November 19."
    by: Rick
    words: Claude
  - where: "¶8"
    what: "Added a paragraph: as review scales, the wet lab becomes the bottleneck; what matters is choosing the next most important experiment and curating results, with clinical goals set by the clinic (links to Medicine’s Missing Experiments)."
    why: "From my notes, November 19."
    by: Rick
    words: Claude
  - where: "¶2"
    what: "Opens “Peer review verifies far less than we allow its stamp to suggest”; the BMJ planted-errors sentence became “The current peer review process is demonstrably ill suited to finding errors in papers” (same source); removed the figure that about 2 percent of scientists admit fabricating or falsifying data, and its source (Fanelli 2009); “never designed to catch fraud” became “ill designed to catch fraud without verifiable provenance,” adding “or the actual experiment being performed”; now closes “Therefore peer review is assigned an unjustified weight.”"
    why: "My revision, November 24."
    by: Rick
  - where: "¶3"
    what: "“strange too” became “contorted”; “Much academic research” became “The bulk of academic research,” with the reason that research is capital intensive and its return runs on a horizon private investment will not accept; “public, non-dilutive grant funding”; added that journals then charge the producer to consume its own collective product; The Guardian “described” how publishers “leverage this unpaid labor”; now closes “Therefore the investment purchases a judgment made once and never revisited. This is a poor process unworthy of pioneering scientific progress at scale.”"
    why: "My revision, November 24."
    by: Rick
  - where: "¶4"
    what: "Opens “A scaled and continuous alternative must be established to replace current practices”; added that experiments should be published before peer-reviewed papers are curated, releasing all publicly funded experimental data; reviewers’ identities publicly listed; “and hopefully each experiment”; “overworked strangers” became “overworked and anonymous scientists.”"
    why: "My revision, November 24."
    by: Rick
    key: true
  - where: "¶6"
    what: "“only 12 percent” became “a minority”; added that incentives must pay scientists and compensate universities for infrastructure; removed the herding sentence and its source (Muchnik 2013); removed “AI-generated reviews should be harnessed and steered, not pasted in unread.”"
    why: "My revision, November 24."
    by: Rick
  - where: "Throughout"
    what: "Mechanical fixes to the November 24 text: capitalized sentence starts; “a unjustified” to “an unjustified”; “scientiest” to “scientists”; “endeavour” to “endeavor”; hyphenated “capital-intensive” and “peer-reviewed papers”; “whose identity is” to “whose identities are”; fixed a comma splice before “specifically” and a missing comma before “so.” References renumbered."
    why: "Spelling, grammar, and American style."
    by: Claude
  - where: "¶2"
    what: "Added “in one analysis” to the retractions figure, and a third figure with a new source (Errington 2021): none of 193 high-impact cancer biology experiments was described in enough detail to repeat without asking the original authors, after which only 50 could be repeated. References renumbered."
    why: "My revision, November 24. The replicability evidence from my atomic-unit essay belongs here too."
    by: Rick
  - where: "¶2"
    what: "“Only 50 experiments were repeatable” became “the team managed to repeat only 50.”"
    why: "The source says the team could complete only 50 because of barriers it met, not that the other experiments failed to replicate."
    by: Claude
    key: true
  - where: "¶3"
    what: "“Five publishers now account for” became “By 2013, five publishers accounted for.”"
    why: "The data end in 2013."
    by: Claude
    key: true
  - where: "¶5"
    what: "Credited Tennant et al. (2017), who surveyed these platforms and proposed a hybrid."
    why: "Earlier work making a similar proposal."
    by: Claude
  - where: "¶7"
    what: "New paragraph: endless review of every paper would multiply unpaid work, so every paper stays open to review but attention follows use."
    why: "Answers the best opposing case. The essay criticized the cost of reviewing while asking for more of it."
    by: Claude
    key: true

references:
  - id: schroter2008
    cite: "Schroter S, Black N, Evans S, Godlee F, Osorio L, Smith R. What errors do peer reviewers detect, and does training improve their ability to detect them? <i>J R Soc Med</i>. 2008;101(10):507–514."
    url: https://doi.org/10.1258/jrsm.2008.080062
    quote: "At baseline (Paper 1) reviewers found an average of 2.58 of the nine major errors"
    where: Abstract, Results
  - id: fang2012
    cite: "Fang FC, Steen RG, Casadevall A. Misconduct accounts for the majority of retracted scientific publications. <i>Proc Natl Acad Sci USA</i>. 2012;109(42):17028–17033."
    url: https://doi.org/10.1073/pnas.1212247109
    quote: "In contrast, 67.4% of retractions were attributable to misconduct"
    where: Abstract
  - id: osc2015
    cite: "Open Science Collaboration. Estimating the reproducibility of psychological science. <i>Science</i>. 2015;349(6251):aac4716."
    url: https://doi.org/10.1126/science.aac4716
    quote: "Thirty-six percent of replications had statistically significant results"
    where: Abstract
  - id: errington2021
    cite: "Errington TM, Denis A, Perfito N, Iorns E, Nosek BA. Challenges for assessing replicability in preclinical cancer biology. <i>eLife</i>. 2021;10:e67995."
    url: https://doi.org/10.7554/eLife.67995
    quote: "we were only able to repeat 50 experiments from 23 papers. … none of the 193 experiments were described in sufficient detail in the original paper to enable us to design protocols to repeat the experiments"
    where: Abstract
  - id: butler2023
    cite: "Butler LA, Matthias L, Simard MA, Mongeon P, Haustein S. The oligopoly’s shift to open access: how the big five academic publishers profit from article processing charges. <i>Quant Sci Stud</i>. 2023;4(4):778–799."
    url: https://doi.org/10.1162/qss_a_00272
    quote: "we estimate that globally authors paid $1.06 billion in publication fees to these publishers from 2015–2018."
    where: Abstract
  - id: buranyi2017
    cite: "Buranyi S. Is the staggeringly profitable business of scientific publishing bad for science? <i>The Guardian</i>. June 27, 2017."
    url: https://www.theguardian.com/science/2017/jun/27/profitable-business-scientific-publishing-bad-for-science
    quote: ""
    where: ""
  - id: lariviere2015
    cite: "Larivière V, Haustein S, Mongeon P. The oligopoly of academic publishers in the digital era. <i>PLoS ONE</i>. 2015;10(6):e0127502."
    url: https://doi.org/10.1371/journal.pone.0127502
    quote: "Combined, the top five most prolific publishers account for more than 50% of all papers published in 2013."
    where: Abstract
  - id: aczel2021
    cite: "Aczel B, Szaszi B, Holcombe AO. A billion-dollar donation: estimating the cost of researchers’ time spent on peer review. <i>Res Integr Peer Rev</i>. 2021;6:14."
    url: https://doi.org/10.1186/s41073-021-00118-2
    quote: "We found that the total time reviewers globally worked on peer reviews was over 100 million hours in 2020"
    where: Abstract, Results
  - id: koltun2021
    cite: "Koltun V, Hafner D. The h-index is no longer an effective correlate of scientific reputation. <i>PLoS ONE</i>. 2021;16(6):e0253397."
    url: https://doi.org/10.1371/journal.pone.0253397
    quote: "We find that the correlation of the h-index with awards that indicate recognition by the scientific community has substantially declined."
    where: Abstract
  - id: ritter2017
    cite: "Ritter S. Crowd-based peer review passes test. <i>Chem Eng News</i>. 2017;95(24)."
    url: https://doi.org/10.1021/cen-09524-notw4
    quote: "gave a stable of about 100 of the journal’s reviewers 72 hours to respond anonymously to papers of their choosing"
    where: Article text
  - id: vangemmeren2020
    cite: "van Gemmeren M, List B. How and why crowd reviewing works. <i>Synlett</i>. 2021;32(9):885–891."
    url: https://doi.org/10.1055/s-0040-1705955
    quote: "it is now used as the default method for the evaluation of manuscripts at Synlett and SynOpen"
    where: Abstract
  - id: bik2016
    cite: "Bik EM, Casadevall A, Fang FC. The prevalence of inappropriate image duplication in biomedical research publications. <i>mBio</i>. 2016;7(3):e00809-16."
    url: https://doi.org/10.1128/mBio.00809-16
    quote: "Overall, 3.8% of published papers contained problematic figures, with at least half exhibiting features suggestive of deliberate manipulation."
    where: Abstract
  - id: tennant2017
    cite: "Tennant JP, Dugan JM, Graziotin D, et al. A multi-disciplinary perspective on emergent and future innovations in peer review. <i>F1000Res</i>. 2017;6:1151."
    url: https://doi.org/10.12688/f1000research.12037.3
    quote: "We also propose a novel hybrid platform model"
    where: "Abstract"
  - id: malicki2021
    cite: "Malički M, Costello J, Alperin JP, Maggio LA. Analysis of single comments left for bioRxiv preprints till September 2019. <i>Biochem Med</i>. 2021;31(2):020201."
    url: https://doi.org/10.11613/BM.2021.020201
    quote: "Twelve percent of non-author comments (N = 168) were full review reports traditionally found during journal review"
    where: Abstract, Results
  - id: avissar2024
    cite: "Avissar-Whiting M, Belliard F, Bertozzi SM, et al. Recommendations for accelerating open preprint peer review to improve the culture of science. <i>PLoS Biol</i>. 2024;22(2):e3002502."
    url: https://doi.org/10.1371/journal.pbio.3002502
    quote: "Less than 2% of preprints have accompanying reviews"
    where: "Challenges of preprint review"
  - id: hardwicke2022
    cite: "Hardwicke TE, Thibault RT, Kosie JE, et al. Post-publication critique at top-ranked journals across scientific disciplines: a cross-sectional assessment of policies and practice. <i>R Soc Open Sci</i>. 2022;9(8):220139."
    url: https://doi.org/10.1098/rsos.220139
    quote: "often pose serious barriers to the cultivation, documentation and dissemination of post-publication critique"
    where: "Abstract (39 of 2,066 sampled articles, 1.9%, had a linked critique)"
  - id: nelson2022
    cite: "Nelson L, Ye H, Schwenn A, Lee S, Arabi S, Hutchins BI. Robustness of evidence reported in preprints during peer review. <i>Lancet Glob Health</i>. 2022;10(11):e1684–e1687."
    url: https://doi.org/10.1016/S2214-109X(22)00368-0
    quote: "Point estimate values changed an average of 6% during review"
    where: "Abstract"
  - id: jayaram2026
    cite: "Jayaram R, Cohen-Addad V. Analyzing technical documents with Deep Review. <i>Google Research Blog</i>. October 14, 2026."
    url: https://research.google/blog/analyzing-technical-documents-with-deep-review/
    quote: "to provide private, pre-submission feedback to authors of more than 16,000 manuscripts who opted in … Deep Review is now accessible worldwide … It addresses some of the most cognitively burdensome facets of review, while leaving higher-level judgements to humans."
    where: "Blog post text (three excerpts, in page order)"
  - id: jayaram2026pat
    cite: "Jayaram R, Tyler D, Woodruff D, Cortes C, Matias Y, Mirrokni V, Cohen-Addad V. Towards automating scientific review with Google’s Paper Assistant Tool. <i>arXiv</i>. 2026:2606.28277."
    url: https://doi.org/10.48550/arXiv.2606.28277
    quote: "Pilot deployments of PAT as a pre-submission tool for authors at two major Computer Science conferences -- STOC and ICML -- demonstrate its ability to identify critical errors and suggest substantive improvements to research papers."
    where: Abstract
---

<p>Formal peer review, as practiced today, is significantly flawed. Perhaps chief among its problems is that we treat the judgment of two or three people, made at a single point in time, as a permanent label of quality. At a minimum, we must scale the number of peer reviewers and the length of time a paper undergoes peer review.</p>

<p>Peer review verifies far less than we allow its stamp to suggest. <span class="claim" data-ref="schroter2008">The current peer review process is demonstrably ill suited to finding errors in papers</span><sup class="ref"><a href="#ref-schroter2008">1</a></sup>. Furthermore, the scale of plagiarism, falsification, fabrication, and irreproducibility is staggering: <span class="claim" data-ref="fang2012">in one analysis, two-thirds of retracted papers were pulled for misconduct, not honest error</span><sup class="ref"><a href="#ref-fang2012">2</a></sup>; <span class="claim" data-ref="osc2015">when researchers repeated 100 published psychology studies, only about a third held up</span><sup class="ref"><a href="#ref-osc2015">3</a></sup>; and <span class="claim" data-ref="errington2021">none of 193 experiments from 53 high-impact cancer biology papers was described in enough detail to repeat without asking the original authors, and in the end the team managed to repeat only 50</span><sup class="ref"><a href="#ref-errington2021">4</a></sup>. Peer review of papers is ill designed to catch fraud without verifiable provenance; reviewers rarely see the raw data or the actual experiment being performed. Therefore peer review is assigned an unjustified weight.</p>

<p>The economics of peer review are contorted. The bulk of academic research is paid for by public funders such as the NIH because it is a capital-intensive endeavor where the return on investment runs on a horizon that is not palatable to the appetite of private investment. Public, non-dilutive grant funding accounts for salaries, machines, services, and reagents needed to do research, and the output is a scientific paper. The paper must be published to count as a complete output, so scientists often pay journals thousands of dollars to publish their work; specifically, <span class="claim" data-ref="butler2023">authors paid the five largest publishers about a billion dollars in open-access fees from 2015 to 2018 alone</span><sup class="ref"><a href="#ref-butler2023">5</a></sup>. The strange part is, the journals then charge universities and libraries subscription or pay-per-view fees to read it, essentially charging the producer when they wish to consume their own collective product. <span class="claim" data-ref="buranyi2017"><a href="https://www.theguardian.com/science/2017/jun/27/profitable-business-scientific-publishing-bad-for-science"><i>The Guardian</i></a> described how publishers leverage this unpaid labor from scientists, who write and review the papers, and sell the results back to those same scientists’ institutions</span><sup class="ref"><a href="#ref-buranyi2017">6</a></sup>. <span class="claim" data-ref="lariviere2015">By 2013, five publishers accounted for more than half of all papers</span><sup class="ref"><a href="#ref-lariviere2015">7</a></sup>, and <span class="claim" data-ref="aczel2021">researchers donated more than 100 million hours to peer review in 2020 alone</span><sup class="ref"><a href="#ref-aczel2021">8</a></sup>. Scientists should be paid for their own work, not pay again to read it, yet academia still ties careers to <span class="claim" data-ref="koltun2021">h-indices, publication counts, and impact factors, none of which truly measure research impact</span><sup class="ref"><a href="#ref-koltun2021">9</a></sup>. Meanwhile, editors struggle every day to find two or three reviewers, who may not be the best suited to the task, and the label those reviewers confer is often unjustified. Therefore the investment purchases a judgment made once and never revisited. This is a poor process unworthy of pioneering scientific progress at scale.</p>

<p>A scaled and continuous alternative must be established to replace current practices. Experiments should be published prior to peer-reviewed papers being curated in order to release all publicly funded experimental data in the public domain. Subsequently, papers posted to preprint servers such as <a href="https://www.biorxiv.org/">bioRxiv</a> could invite comment and record consensus from a verifiably informed group of peers whose identities are publicly listed. Each paper, and hopefully each experiment, would become a living, breathing document, reviewed continuously by a scaled and informed crowd rather than a few overworked and anonymous scientists. There is early evidence this works. <span class="claim" data-ref="ritter2017">The journal <i>Synlett</i> gave a crowd of about 100 reviewers 72 hours to comment on submitted papers</span><sup class="ref"><a href="#ref-ritter2017">10</a></sup>, and <span class="claim" data-ref="vangemmeren2020">crowd review is now its default method</span><sup class="ref"><a href="#ref-vangemmeren2020">11</a></sup>. Readers already catch what reviewers miss: <span class="claim" data-ref="bik2016">screening published papers, one team found problematic images in 3.8 percent of more than 20,000 biomedical papers</span><sup class="ref"><a href="#ref-bik2016">12</a></sup>.</p>

<p>Pieces of this already exist. <a href="https://pubpeer.com/">PubPeer</a> hosts post-publication critique, <a href="https://elifesciences.org/about/peer-review">eLife</a> publishes reviewed preprints with public assessments, and <a href="https://www.researchhub.com/">ResearchHub</a> has gone as far as creating its own currency to pay reviewers. <span class="claim" data-ref="tennant2017">In 2017, a group of 33 authors surveyed such platforms and proposed a hybrid of them</span><sup class="ref"><a href="#ref-tennant2017">13</a></sup>. What is missing is the whole: verified expertise, real incentives to take part, and a visible, evolving record of where each paper stands, with methods, statistics, and conclusions assessed separately.</p>

<p>None of this is easy. Open commenting draws little real review: <span class="claim" data-ref="malicki2021">in one analysis of <a href="https://www.biorxiv.org/">bioRxiv</a> preprints, a minority of readers’ comments were full review reports</span><sup class="ref"><a href="#ref-malicki2021">14</a></sup>, so incentives must work through the regulatory process of providing scientists pay while also compensating universities for their role in providing the infrastructure allowing for the experiment and grant funding. A continuous system would have to verify who counts as an informed peer, reward unique and valuable input whether it challenges the crowd or confirms it, and hide the running score until each reviewer has given their own judgment. Reviewers should write free-form critiques or redline the paper itself, which may help ensure they have read it in full. These are design problems, not reasons to keep a system whose label we already know we cannot fully trust and rely on.</p>

<p>The strongest objection is arithmetic. Reviewers already give more than 100 million hours a year; if every paper needs review forever, that cost only grows, and most papers will still be ignored. <span class="claim" data-ref="avissar2024">Fewer than 2 percent of preprints have reviews attached</span><sup class="ref"><a href="#ref-avissar2024">15</a></sup>, and <span class="claim" data-ref="hardwicke2022">of 2,066 articles sampled from leading journals that accept published critiques, only 1.9 percent had drawn one</span><sup class="ref"><a href="#ref-hardwicke2022">16</a></sup>. Review does not always change much, either: <span class="claim" data-ref="nelson2022">in 100 COVID-19 preprints, the estimates moved by an average of 6 percent on the way to a journal</span><sup class="ref"><a href="#ref-nelson2022">17</a></sup>. So continuous cannot mean constant. Every paper should stay open to review, but attention should follow use. A paper earns a fresh look when a trial, a guideline, or a drug program is about to rest on it, when a replication fails, or when a reader raises a credible flag. The rest can wait, clearly marked as unexamined.</p>

<p>Perhaps none of this will matter. <span class="claim" data-ref="jayaram2026">Google’s <a href="https://research.google/deepreview/">Deep Review</a>, an AI system that checks a manuscript’s logic, mathematics, and claims, has given private feedback to the authors of more than 16,000 manuscripts before they were submitted to four major computer science conferences, and it is now open to anyone</span><sup class="ref"><a href="#ref-jayaram2026">18</a></sup>. <span class="claim" data-ref="jayaram2026pat">In pilots at two of those conferences, it identified critical errors and suggested substantive improvements to the papers</span><sup class="ref"><a href="#ref-jayaram2026pat">19</a></sup>. If tools like it keep improving, research may become a stream of preprints under continuous automated review, with people left to judge what matters. That is still scaled and continuous review, just not by a crowd of peers. AI-generated content should be harnessed and steered, as far as it can be and as far as we are capable of steering it. Checking a proof is not the same as writing the verdict, and Google says its tool leaves higher-level judgements to humans<sup class="ref"><a href="#ref-jayaram2026">18</a></sup>.</p>

<p>If reading and reviewing scale, the bottleneck moves to the wet lab, and a horde of companies are now trying to automate wet-lab operations. What matters then is the choice of experiment: knowing which piece of data is the next most important for progress toward a goal, and curating what comes back. In medicine, the goal should come from the clinic; I have written about that alignment in <a href="/essays/medicines-missing-experiments/">Medicine’s Missing Experiments</a>.</p>

<p>A paper should not be peer reviewed once and stamped clean forever. It should stay under review for as long as it is relevant to the scientific enterprise, if not longer.</p>

*If you are working on this problem, or would like to discuss it further, [please get in touch](/#contact).*

Rick Mathews, PhD, is an MD/PhD candidate at the Oregon Health & Science University (OHSU), currently on leave.
