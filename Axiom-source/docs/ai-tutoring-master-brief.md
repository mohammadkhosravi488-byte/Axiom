# AI Tutoring — Master Idea Register and Product Brainstorm

Version: 0.1  
Created: 12 December 2026, Australia/Sydney  
Stage: concept exploration; no app has been built or published.

This document preserves the founder's original requirements and develops them into a product concept. Recommendations, hypotheses and working names are proposals, not decisions already made. A staged launch does not remove any part of the wider vision.

## 1. The founder's original brief

> I want to create a new tutoring idea that may disrupt the tutoring business using AI.
>
> I want to create a web app, that acts like maths space, leibniz etc, for all subjects. The AI must have access to ALL curriculums, syllabuses, marking guidelines, sample responses (B6 minimum), things teachers look for, and textbooks (which the student can select). I want a SUPER interactive yet simple app that allows both pen usage and keyboard maths. I want the AI to produce very good questions for the student as well. The app must be able to connect students to specialists (me and my collogues), but is only available for paid users. the app must have a recognisable symbol (maybe maths?). The app must be able to create understandable complex diagrams and visuals for any question. The app has to have access to all papers on thsc.
>
> I want this app for all HSC maths levels (ext 2 emphasis), physics, chemistry, and English Advanced. I want to add VCE later and then GCSE... .
>
> Brainstorm and keep all my ideas.

Founder-provided references:

- https://start.leibniz.com.au/
- https://mathspace.co/au

## 2. Original requirements — all retained

| ID | Original requirement | Proposed interpretation or implementation | Dependency or decision |
| --- | --- | --- | --- |
| O01 | Create an AI tutoring business that could disrupt tutoring | Test whether expert-quality routine feedback plus focused human help improves learning and makes specialist time more productive | Disruption is a hypothesis to prove through student outcomes and business economics |
| O02 | Deliver a web app | Responsive browser experience, with particular attention to tablet pen input and laptop typing | Test real device/browser combinations early |
| O03 | Take inspiration from Mathspace and Leibniz | Use their practice and feedback workflows as competitive benchmarks | Independently design branding, content and interface |
| O04 | Support all subjects in the broader vision | Shared learning workspace with subject-specific teaching, marking and visual tools | Start with the named HSC subjects; broaden deliberately |
| O05 | Give the AI access to all relevant curricula | Maintain a board, qualification, course, year and version-aware curriculum catalogue | Complete coverage is an ambition; show actual coverage visibly |
| O06 | Include all relevant syllabuses | Map resources and student evidence to syllabus outcomes, content and prerequisites | Account for reform dates and historical questions |
| O07 | Include marking guidelines | Use question-specific criteria and explain the evidence for proposed marks | Obtain applicable rights and have specialists check marking behaviour |
| O08 | Include sample responses of B6 minimum quality | Provide carefully selected top-band target exemplars and original specialist-reviewed models | Preserve official labels; use E4 terminology for Extension courses; do not invent official endorsement |
| O09 | Teach what teachers look for | Explain command terms, reasoning, justification, communication, evidence and common weaknesses | Separate published criteria from specialist judgement and school-specific preferences |
| O10 | Let students select textbooks | Select publisher, title and edition; align the learning path and explanations to the chosen book | Full text, exercises, excerpts and AI uses depend on publisher permissions |
| O11 | Be extremely interactive while remaining simple | One main notebook, contextual tools, progressive hints and optional visuals | Measure whether students can start and recover from errors without instruction |
| O12 | Support pen input | Natural handwriting, diagrams, annotation and erasing; retain original ink | Recognition must be correctable; ambiguous symbols should trigger clarification |
| O13 | Support keyboard maths | Structured equation entry with useful shortcuts, symbols, matrices and mixed prose | Allow switching between keyboard, pen and plain text in one attempt |
| O14 | Generate very good questions | Curated real-paper practice plus original problems checked for correctness, intent, difficulty and marking | Label source, generation status and review status |
| O15 | Connect students to the founder and colleagues as specialists | In-app asynchronous review, shared notebook sessions, clinics and optional bookings | Define staffing, expertise, capacity and service promises |
| O16 | Make specialist connection paid-only | Specialist requests and bookings available only on paid plans, with server-side entitlement checks | Decide included credits versus paid add-ons; do not promise unlimited human time |
| O17 | Have a recognisable symbol, possibly mathematical | Develop a simple symbol and wordmark suitable for an app icon, notebook and social presence | Names and symbols below are unvetted concepts |
| O18 | Create understandable complex diagrams and visuals for any question | Aim for broad visual coverage, using accurate graphing, geometry, science diagrams and conceptual maps | Support defined visual types first and disclose unsupported cases rather than fabricate |
| O19 | Access all papers on THSC | Preserve comprehensive THSC catalogue access as a goal; connect metadata, topic tags and permitted paper access | Rights and availability must be resolved per resource; public availability alone does not establish commercial AI-use permission |
| O20 | Cover all HSC maths levels, emphasising Extension 2 | Plan for Standard 1, Standard 2, Advanced, Extension 1 and Extension 2, with Extension 2 as the initial quality benchmark | Clarify whether Life Skills and Numeracy are also included in “all”; they are not silently excluded or promised at launch |
| O21 | Cover Physics | Concept explanation, calculations, experiments, data analysis, scientific argument and visualisation | Subject specialist and current syllabus mapping |
| O22 | Cover Chemistry | Calculations, representations, reactions, experimental design and extended responses | Subject specialist and current syllabus mapping |
| O23 | Cover English Advanced | Text-specific interpretation, argument, evidence, writing practice and rubric-based review | Match prescribed texts and focus areas to cohort and syllabus |
| O24 | Add VCE later, then GCSE | Add jurisdiction-specific content, assessment and exam-board configurations after HSC | GCSE needs exam-board and tier distinctions; do not treat either expansion as renaming HSC content |
| O25 | Keep all original ideas while brainstorming | Retain this register and distinguish original requirements from additions and launch proposals | Future revisions should record changes explicitly |

## 3. Recommended product thesis

An interactive study notebook that understands how a student thinks, helps them produce defensible exam responses, and brings in a subject specialist with the student's working and history already attached.

The proposed advantage is the quality and continuity of the learning experience: accurate reasoning feedback, a useful next task, visual explanations and expert continuity. Having AI, handwriting, a syllabus dashboard or many questions is already common enough to require stronger differentiation.

The commercial hypothesis is that AI can handle repeated routine explanation and practice, while specialists focus on ambiguous reasoning, sophisticated responses and high-value coaching. This could give students more individual support at an accessible subscription price, but both cost and educational benefit need validation.

## 4. Competitive observations

These are observations from public product documentation, not independent performance tests. Feature descriptions and prices can change.

| Reference | Publicly described capability | Implication for this concept |
| --- | --- | --- |
| Leibniz | Handwritten work returned with line-specific comments and reasons for marks; syllabus tracking and practice priorities | These capabilities are a competitive baseline, not sufficient proof of uniqueness [S1] |
| Mathspace | Handwriting entry on supported touch devices and correction of misrecognised symbols | Reliable input and recognition correction are part of the expected experience [S2] |
| Mathspace Test Mode, documented as beta | Method-based marking, follow-through across question parts, rationale and teacher override | Partial credit and teacher review also need quality differentiation rather than a claim to be first [S3] |

The next research task would be hands-on comparative testing of difficult attempts. No claim has been established that either reference is poor at Extension 2, lacks every proposed feature, or is outperformed by a product that has not yet been built.

## 5. The proposed student experience

The main surface is a notebook. Keep the question visible, give the student generous working space, and show help beside the relevant part of the work. Keep chat available as a supporting tool.

Suggested navigation: **Today**, **Notebook**, **Library** and **Progress**. Paid specialist help appears contextually inside the notebook and through an appointments area.

1. The student selects their HSC cohort, course, assessment goals and textbook edition.
2. A short diagnostic identifies prerequisites and selects an appropriate first task.
3. The student writes, types, imports a permitted question, or photographs paper working.
4. The tutor responds to the chosen line or waits until submission, depending on mode.
5. If a step is unclear, the student can request a hint, an explanation, a visual or an alternative method.
6. The student completes a fresh problem without the earlier scaffolding.
7. A delayed review checks whether the idea has been retained.
8. A paid student can request specialist help from the same notebook.

Use three clear modes:

- **Learn:** conceptual explanation, worked examples and interactive visuals.
- **Practise:** adaptive questions with optional, graduated help.
- **Exam:** timed work with help withheld until the attempt is complete.

Help used should remain attached to the attempt. A problem solved after a full worked solution is different evidence from an independently solved unseen problem.

## 6. Proposed features that could matter most

### 6.1 Feedback attached to reasoning

Let students highlight a line and ask, “Is this valid?”, “Why did I lose a mark?” or “Can I use this method?” Preserve the original work and show recognition separately when useful. Never treat an OCR interpretation as infallible.

For mathematical arguments, inspect assumptions, domain restrictions, equivalence of steps, missing cases, proof structure, notation and the final conclusion. Accept genuinely valid alternative methods. Correct final answers with invalid arguments should receive appropriate feedback.

Feedback can distinguish a calculation slip, a misunderstood concept, a missing justification and an expression problem. Proposed marks must be tied to the specific task's criteria. Follow-through should be applied where those criteria support it rather than by a universal rule.

### 6.2 A memory of misconceptions

Track specific patterns such as losing denominator exclusions after cancellation, proving only one direction of an equivalence, confusing a vector statement with a scalar one, or giving evidence that does not support an essay's thesis.

Show a short, actionable description and the attempts that support it. Permit students and specialists to correct the diagnosis. Use this history to choose the next task and later review.

### 6.3 Question generation driven by teaching intent

Offer tasks selected for a particular purpose: repair one misconception, connect two concepts, test an unfamiliar application, reduce reliance on hints or rehearse time management.

Use a progression from specialist-authored problems to validated parameter variants and then more open-ended generation. More difficult questions should involve meaningful reasoning and synthesis, not merely longer arithmetic.

Each question needs:

- Course, syllabus version, learning target and prerequisite tags.
- Clear assumptions, appropriate marks and a worked solution.
- A marking guide and common error analysis.
- Appropriate visual assets when needed.
- Checks for solvability, unintended ambiguity and alternate valid answers.
- A visible origin and review state: real past paper, specialist-authored, AI-generated, automatically checked or specialist-reviewed.

Computer algebra and numerical checks can help verify many calculations. They do not establish that every proof, essay, question or marking decision is correct. Independent review is particularly important for hard proofs and subjective responses.

### 6.4 Visual explanations that students can manipulate

| Subject | Proposed visual experiences |
| --- | --- |
| Extension 2 | Complex-plane loci, vectors and planes in 3D, transformations, integration geometry and motion |
| Other mathematics | Functions, statistical distributions, financial models, geometry and dynamic parameter changes |
| Physics | Free-body diagrams, fields, circuits, waves, motion graphs and linked simulations |
| Chemistry | Particle models, molecular structures, energy profiles, titration curves and linked macroscopic observations |
| English Advanced | Argument maps, evidence-to-claim links, motif networks and comparison structures |

Generate precise diagrams from mathematical or structured scientific descriptions. Link labels and values to the underlying model so that changing a parameter updates the picture consistently. Keep still diagrams printable and clear enough to resemble exam conventions where appropriate.

For visual types the system cannot reliably construct, state the limitation and offer a supported alternative or specialist review. “Any question” remains the coverage ambition, not a claim that arbitrary diagrams are already reliable.

### 6.5 Specialist continuity

An escalation packet should include the question and source, original ink, interpreted working, the student's stated problem, assistance already used and relevant earlier attempts. The student should see what will be shared.

Possible paid services include annotated asynchronous replies, short live interventions, essay reviews and group clinics. Display expected response times and actual availability. The founder and colleagues can author model explanations and review difficult questions as well as tutor.

Approved, de-identified specialist explanations could become reusable lessons under appropriate permissions. Repeated student difficulties can identify where the product needs a better lesson or a new validated question. Private student work should not silently become public training content.

## 7. Subject-specific priorities

### Mathematics Extension 2

Make Extension 2 the initial test of teaching quality: unfamiliar problems, proof validity, mathematical insight and alternative solution paths. Build the diagnostic and explanation system around the actual selected syllabus rather than a general “advanced maths” label.

For the 2024 syllabus, NESA identifies Proof, Vectors, Complex numbers, Calculus and Mechanics as the five areas of study [S4]. The top-band target for Extension courses is E4; Band 6 remains the corresponding top-band terminology for the relevant non-Extension courses [S5].

A compelling demo would show a sophisticated-looking proof that contains a genuine logical gap, identify the gap without revealing the whole solution, accept a different valid approach and then test transfer with a fresh problem.

### Physics and Chemistry

Go beyond numerical correctness. Help students connect representations, explain causal reasoning, use units, interpret unfamiliar data and evaluate experiments. Chemistry needs its own handling of chemical representations and conventions; physics needs its own handling of models, vectors and physical assumptions.

### English Advanced

Use a distinct writing experience within the shared notebook: editable paragraphs, annotations and evidence links. Coach relevance to the question, thesis quality, textual accuracy, analysis, structure and expression. Preserve the student's voice and distinguish teaching examples from the student's authored response.

Anchor marking in the task and the correct focus area, text list and cohort. Provide a justified assessment with uncertainty where appropriate. Do not invent quotations or present one interpretation as the only acceptable reading.

Top-band model responses should have provenance: an official source with its actual classification, or an original response assessed by a qualified specialist. AI-written text must not be labelled as an official Band 6 exemplar.

## 8. Content access and curriculum intelligence

The requirement is a trustworthy, accessible knowledge system. It does not require training a new foundation model on every document. A practical design would retrieve permitted material relevant to the student, task and syllabus version, with source references visible where useful.

Suggested hierarchy:

1. Official syllabus, assessment requirements, marking materials and examiner feedback, used under applicable permissions.
2. Licensed publisher textbooks and question banks, with edition-aware access.
3. Permitted past papers and school trials, retaining source and question metadata.
4. Original specialist-authored questions, lessons and assessed exemplar responses.
5. Student-provided school instructions and work, with appropriate access controls.

Record document provenance, owner, edition, applicable cohorts, permitted uses and update history. Distinguish curriculum facts, official marking criteria, a specialist's judgement and a school's preferred presentation. A school preference should not silently override valid mathematics or be presented as a universal NESA rule.

### Syllabus reform is an immediate product requirement

As at 12 December 2026, the new NSW senior mathematics syllabuses are being taught, and their first HSC examination is in 2027 [S6]. English Advanced also has its first HSC examination under the new syllabus in 2027 [S7].

Store exam cohort and syllabus version explicitly. Map older questions individually to the current syllabus and indicate when their content or format is no longer applicable. For 2027 cohorts, new-syllabus HSC papers do not yet exist; older papers and original practice need careful mapping. English also requires attention to the correct prescriptions and focus-area requirements.

### THSC and textbooks

Preserve the goal of comprehensive THSC access. A sensible initial product proposal is a searchable catalogue of permitted metadata and links, combined with in-app licensed material and original questions. Record coverage and unavailable resources instead of implying that every paper is included.

THSC describes its site as non-profit and intended for study, research and education [S8]. That description does not itself establish permission for a commercial app to reproduce or process every paper. Identify the relevant owners and obtain the necessary permissions for hosting, extraction, AI processing and reuse. A permission from a catalogue operator may not resolve rights in every underlying paper.

NESA's published copyright policy restricts reproduction and electronic storage and expressly excludes private tutoring companies from its special non-commercial school-use arrangement [S9]. Publisher agreements also need to cover the actual intended uses of textbooks. Student ownership of a book should not be treated as a blanket publisher licence for the app.

This is a material product dependency. The concept can be piloted with original specialist-owned material while permissions and partnerships are developed.

## 9. Branding concepts — unvetted proposals

| Working direction | Symbol idea | Why it might fit |
| --- | --- | --- |
| Axiom | Three-dot “therefore” symbol, ∴ | Suggests reasoning and conclusions; simple enough to explore as an icon |
| Prism | Minimal prism or refracted light | Suggests making complicated ideas clearer across subjects |
| Lumen | A simple light point with an opening arc | Broad learning identity that can extend beyond maths |
| Nabla | A custom treatment inspired by ∇ | Strong mathematical association for a maths-led launch |

The strongest symbol to explore first is ∴. A custom visual treatment would still be needed: a common mathematical character alone may be hard to distinguish or protect. No trademark, company-name, domain or app-store availability checks have been done, and none of these names is reserved.

Possible product line: “Understand the step. Master the subject.” This is proposed copy, not a performance guarantee.

## 10. Business model hypotheses

| Plan concept | Student experience | Specialist entitlement |
| --- | --- | --- |
| Free discovery | Diagnostic, selected practice and limited feedback sufficient to experience the product | No specialist connection |
| Paid AI | Broader course practice, feedback, visuals and revision tools | Eligible to book or buy specialist help |
| Paid support bundle | AI product plus a clearly specified allowance of reviews or clinics | Included credits and transparent additional booking prices |

Actual prices are undecided. Test willingness to pay after students experience the quality. Measure costs per active student, model usage, specialist minutes, licensing, infrastructure, payment fees and support. Track contribution margin as usage grows; do not confuse revenue with profit.

Initial acquisition could come from existing tutoring relationships, school-year groups, demonstration problems, specialist clinics and student referrals. Do not publish claims of higher marks or replacing tutoring before the evidence supports them.

The founder's teaching approach and colleagues' original content could become an advantage if converted into reliable lessons and review systems. A large document collection alone is unlikely to be enough to establish an enduring business advantage.

## 11. Proposed launch sequence

| Stage | Scope | Evidence needed to progress |
| --- | --- | --- |
| Prototype | One complete Extension 2 workflow: write, receive feedback, explore a visual, attempt a new problem, request a specialist | Students can use it easily and specialists judge the teaching useful |
| Private pilot | A small Extension 2 cohort, a carefully reviewed topic subset, both pen and keyboard entry, paid-help workflow exercised with a limited staffed group | Reliable input, meaningful marking, appropriate questions, usable response times and learning evidence |
| Initial commercial release | Expand Extension 2 coverage and selected neighbouring mathematics content as quality permits | Repeat use, retention, willingness to pay, manageable costs and clear coverage statements |
| HSC expansion | Complete the intended maths courses; add Physics, Chemistry and English Advanced with dedicated subject review | Each subject passes its own content, marking and experience checks |
| Qualification expansion | VCE, then GCSE | Qualified local reviewers, curriculum and assessment mapping, rights and board-specific validation |

This sequence is a recommendation for reducing uncertainty. It retains every original subject, input mode, resource ambition and expansion idea.

## 12. What to validate before claiming differentiation

- **Learning:** Can students solve delayed, unseen, unaided questions better after using the app? Record assistance use and compare with an appropriate baseline.
- **Marking:** Compare proposed marks and reasoning with independently assessed expert responses. Include correct unconventional solutions, flawed arguments with correct answers, ambiguous handwriting and incomplete working.
- **Input:** Test real stylus and keyboard use on selected tablet and laptop browsers, including corrections, palm rejection behaviour, scrolling, saving and resuming.
- **Generated content:** Review a held-out set for correctness, syllabus fit, difficulty, clarity and marking quality. Do not count repeated number substitutions as evidence of broad coverage.
- **Visuals:** Check the underlying mathematical or scientific model, labels, units, degeneracies and accessibility.
- **English:** Use expert-reviewed calibration samples and acknowledge legitimate differences in judgement; no exact-score guarantee.
- **Human support:** Measure time spent per review, response delays, escalation quality and student benefit.
- **Business:** Track conversion, recurring use, cancellations, cost per active learner and specialist capacity.

Useful pilot evidence would combine blind specialist review with a small student study. It should not be based solely on student enjoyment, completed question counts or AI-assigned improvement scores.

Include account permissions, private student notebooks, clear control over what specialists receive, and options to export or delete work in the product design. These support a service used by school students without making the main learning workflow complicated.

## 13. Decisions still open

1. Primary first customer: Extension 2 students, their parents, tutoring centres or schools.
2. Initial specialist roster, subject expertise and available hours.
3. First topic and first device combinations for the prototype.
4. The intended meaning of all HSC maths levels, including Life Skills and Numeracy.
5. Exact paid-plan entitlements, review allowances and booking model.
6. Publisher and paper-access partnerships to pursue first.
7. Brand name and visual identity after availability checks.
8. Budget, build team and target launch window.

These are planning decisions, not blockers to the present brainstorm. No particular budget, price, legal permission, technical delivery date or business result has been assumed.

## 14. Source notes

Sources were reviewed on 12 December 2026. Competitor documentation describes advertised functionality; it is not an independent assessment of accuracy. Direct access to the Mathspace AU landing page was unavailable during this review, so the relevant official help documentation was used. THSC's official about page was accessible through its GitHub-hosted site.

- [S1] Leibniz public product description: https://start.leibniz.com.au/
- [S2] Mathspace, handwriting support: https://help.mathspace.co/handwrite-answers
- [S3] Mathspace, Test Mode beta: https://help.mathspace.co/test-mode
- [S4] NESA, Mathematics Extension 2 11–12 (2024), course overview: https://curriculum.nsw.edu.au/learning-areas/mathematics/mathematics-extension-2-11-12-2024/overview
- [S5] NESA, understanding HSC results and bands: https://www.nsw.gov.au/education-and-training/nesa/hsc/results-and-certificates/understanding-your-results
- [S6] NESA, senior mathematics syllabus development and implementation: https://www.nsw.gov.au/education-and-training/nesa/curriculum/mathematics/syllabus-development
- [S7] NESA, senior English syllabus development and implementation: https://www.nsw.gov.au/education-and-training/nesa/curriculum/english/syllabus-development
- [S8] THSC, about the site: https://thsconline.github.io/s/about.html
- [S9] NESA copyright policy: https://www.nsw.gov.au/education-and-training/nesa/copyright

## 15. Update policy

Keep O01–O25 as the baseline requirements. Add future ideas as new entries and label their origin. If the founder changes a requirement, record the change explicitly. Preserve the distinction between the complete vision, a staged release, a business hypothesis and a verified capability.
