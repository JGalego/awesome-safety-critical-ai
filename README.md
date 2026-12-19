# Awesome Safety-Critical AI

[![Awesome](https://awesome.re/badge-flat.svg)](https://awesome.re) ![mission](https://img.shields.io/badge/mission-build_a_better_and_safer_world-purple) ![license](https://img.shields.io/badge/license-MIT-lightgrey.svg) ![languages](https://img.shields.io/badge/languages-MULTI-blue.svg) ![PR Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen) ![last commit](https://img.shields.io/github/last-commit/JGalego/awesome-safety-critical-ai)

**👋 Welcome to Awesome Safety-Critical AI** - a curated space for practitioners, researchers and engineers committed to building intelligent systems that are as *reliable* as they are *capable*.

Inspired by systems thinking and engineering rigour, this project focuses on how to move from clever prototypes to fault-tolerant, production-grade ML systems.

Whether you're working on autonomous vehicles, medical diagnosis, or airbone systems, this collection offers a blueprint for AI that can be trusted when it matters most.

AI in critical systems is not about polishing demos or chasing benchmarks. It's about anticipating chaos - and designing for it.

This isn't just another (awesome) list. It's a call to action!

![AI for Safety Critical](assets/images/ai4sc.png)

## <a id="toc"></a>Table of Contents

* [🐇 Introduction](#introduction)
  - [What is a Critical System?](#what-is-a-critical-system)
  - [AI in Critical Systems](#ai-in-critical-systems)
  - [The Bottom Line](#the-bottom-line)
* [🌟 Editor's Choice](#top-picks)
* [🏃 TLDR](#tldr)
* [📝 Articles](#articles)
* [✍️ Blogs / News](#blogs)
* [📚 Books](#books)
* [📜 Certifications](#certifications)
* [🎤 Conferences](#conferences)
* [👩‍🏫 Courses](#courses)
* [📙 Guidelines](#guidelines)
* [🤝 Initiatives](#initiatives)
* [⚖️ Legislation](#legislation)
* [💡 Patents](#patents)
* [📋 Reports](#reports)
* [🛣️ Roadmaps](#roadmaps)
* [📐 Standards](#standards)
* [🛠️ Tools](#tools)
* [📺 Videos](#videos)
* [📄 Whitepapers](#whitepapers)
* [👷🏼 Working Groups](#working-groups)
* [👾 Miscellaneous](#miscellaneous)
* [🏁 Meta](#meta)
* [Contributions](#contributions)
* [Citation](#citation)

## <a id="introduction"></a>🐇 Introduction

### <a id="what-is-a-critical-system"></a>What is a critical system?

Critical systems are systems whose failure can lead to injury 🤕, loss of life ☠️, environmental harm 🌱🚱, infrastructure damage 🏗️💥, or mission failure 🎯.

| **Application**                   | **Industry Vertical** | **Description**                       | **Failure Impact**                     |
| --------------------------------- | --------------------- | ------------------------------------- | ------------------------------------------- |
| **Patient Monitoring**            | Healthcare            | Tracks vital signs                    | Failure can delay life-saving interventions |
| **Aircraft Navigation**           | Aerospace / Aviation  | Ensures safe flight paths             | Errors can lead to accidents                |
| **Power Grid Control**            | Energy                | Manages electricity distribution      | Failures can cause blackouts                |
| **Command & Control**             | Defence               | Coordinates military actions          | Failure risks national security             |
| **Industrial Automation Control** | Manufacturing         | Oversees production processes         | Malfunction can cause damage or injury      |
| **Core Banking System**           | Finance               | Handles transactions and account data | Downtime can affect financial operations    |

These systems are expected to operate with exceptionally high levels of safety, reliability and availability, often under *unclear* and *unpredictable* conditions.

They're the kind of systems we rarely think about... until something goes terribly wrong 🫣

<img src="assets/images/therac25.png" height="80px" alt="Therac-25"/> <img src="assets/images/lufthansa2904.jpg" height="80px" alt="Lufthansa Flight 2904"/> <img src="assets/images/mars_climate_orbiter.jpg" height="80px" alt="Mars Climate Orbiter"/> <img src="assets/images/patriot_missile_failure.jpg" height="80px" alt="Patriot missile failure"/> <img src="assets/images/knight_capital_loss.jpg" height="80px" alt="Knight Capital"/> <img src="assets/images/toyota_unintended_acceleration.png" height="80px" alt="Toyota unintended acceleration"/> <img src="assets/images/t_mobile_sidekick_data_loss.jpg" height="80px" alt="T-Mobile Sidekick"/> <img src="assets/images/ariane_501_explosion.jpg" height="80px" alt="Ariane Flight V88"/> <img src="assets/images/f22_hickam_2007.jpg" height="80px" alt="F-22 Raptor"/> <img src="assets/images/heartbleed_xkcd.png" height="80px" alt="Heartbleed"/>

| **Incident**                   | **Year**  | **Description**                                                                 | **Root Cause**                                                                 | **Industry Vertical**         | **References** |
|--------------------------------|-----------|----------------------------------------------------------------------------------|------------------------------------------------------------------------------------------|-------------------------------|----------------|
| **Therac-25 Radiation Overdose** | `1985–1987` | Radiation therapy machine gave fatal overdoses to multiple patients             | Race conditions and lack of safety interlocks; poor error handling                       | Healthcare                    | [Wikipedia](https://en.wikipedia.org/wiki/Therac-25), [Stanford](https://web.stanford.edu/class/cs208e/lectures/17-Computers-and-Ethics/Therac25.pdf) |
| **Lufthansa Flight 2904**       | `1993`      | Airbus A320 crashed during landing in Warsaw due to thrust reverser failure     | Reversers disabled by software logic when gear compression conditions weren't met        | Aviation                      | [Wikipedia](https://en.wikipedia.org/wiki/Lufthansa_Flight_2904), [Simple Flying](https://simpleflying.com/lufthansa-flight-2904-runway-overrun-story/) |
| **Ariane Flight V88**           | `1996`      | Ariane 5 rocket self-destructed seconds after launch                            | Unhandled overflow converting 64-bit float to 16-bit integer                             | Aerospace                     | [Wikipedia](https://en.wikipedia.org/wiki/Ariane_flight_V88), [MIT](https://esamultimedia.esa.int/docs/esa-x-1819eng.pdf) |
| **Mars Climate Orbiter**        | `1999`      | NASA probe lost due to trajectory miscalculation                                | Metric vs imperial unit mismatch between subsystems                                      | Space Exploration             | [NASA](https://web.archive.org/web/20260519145732/https://sma.nasa.gov/docs/default-source/safety-messages/safetymessage-2009-08-01-themarsclimateorbitermishap.pdf) |
| **Patriot Missile Failure**     | `1991`      | Failed interception of Scud missile during Gulf War                             | Rounding error in floating-point time tracking caused significant drift                  | Defence                       | [Barr Group](https://barrgroup.com/sites/default/files/case-study-patriot-missile-defects.pdf), [GAO](https://apps.dtic.mil/sti/citations/ADA344865) |
| **Knight Capital Loss**         | `2012`      | Trading system triggered erratic market orders causing massive financial loss   | Deployment of obsolete test code; no safeguards for live operations                      | Finance / Trading             | [Henrico Dolfing](https://www.henricodolfing.com/2019/06/project-failure-case-study-knight-capital.html), [CNN](https://edition.cnn.com/videos/bestoftv/2012/08/10/exp-erin-the-number-knight-capital.cnn) |
| **Toyota Unintended Acceleration** | `2009–10` | Reports of unexpected vehicle acceleration and crashes                          | Stack overflow and memory corruption in embedded ECU software                            | Automotive                    | [SAE](https://www.sae.org/publications/technical-papers/content/2011-01-0995/), [Wikipedia](https://en.wikipedia.org/wiki/Toyota_vehicle_recalls) |
| **F-22 Raptor GPS Failure**     | `2007`      | Multiple jets lost navigation after crossing the International Date Line        | Software couldn't handle date transition; triggered reboot                               | Aerospace / Defence           | [FlightGlobal](https://www.flightglobal.com/pictures-navigational-software-glitch-forces-lockheed-martin-f-22-raptors-back-to-hawaii-abandoning-first-foreign-deployment-to-japan/72004.article), [Wikipedia](https://en.wikipedia.org/wiki/F-22_Raptor#Incidents) |
| **Heartbleed Bug**              | `2014`      | Security vulnerability in SSL exposed private server data                       | Improper bounds checking in the heartbeat extension of OpenSSL                           | Cybersecurity / IT            | [Heartbleed](https://heartbleed.com/), [CNET](https://www.cnet.com/news/privacy/heartbleed-bug-what-you-need-to-know-faq/) |
| **T-Mobile Sidekick Data Loss** | `2009`      | Users lost personal data during server migration                                | Software mishandling during data center transition led to irreversible loss              | Telecom / Cloud Services      | [TechCrunch](https://techcrunch.com/2009/10/13/sidekick-user-data-may-be-recovered-after-all/), [PCWorld](https://www.pcworld.com/article/520107/sidekick_data_loss_t_mobiles_unending_nightmare.html) |

When the stakes are this high, conventional software engineering practices must be complemented by rigorous verification, validation and certification processes that are designed to ensure system integrity.

<img src="assets/images/v_model.png" height="200px" alt="The V-model: the verification phase on the left (requirement gathering, system analysis, software design, module design) and the validation phase on the right (unit, integration, system and acceptance testing), joined at coding"/>

**Critical systems don't forgive shortcuts**. Only engineering rigour stands between order and disaster.

> TL;DR Critical systems are built on trust - and trust is built on rock-solid engineering.

### AI in Critical Systems

So, where does that leave us? **Is there room for AI in critical systems?**

This isn't just a theoretical question - we're already well beyond the realm of hypotheticals.

From making life-or-death decisions in the ICU to controlling UAVs, performing surveillance and threat detection, and powering self-driving cars, intelligent systems aren't just emerging in these these domains - they're already fully operational.

| **Use Case**                                 | **Brief Description**                                                                                   | **Industry Domain**              | **References** |
|----------------------------------------------|----------------------------------------------------------------------------------------------------------|----------------------------------|----------------|
| **Predicting ICU Length of Stay**            | AI models use patient data to forecast ICU duration, improving resource allocation and care planning.   | Healthcare                       | [INFORMS](https://www.informs.org/News-Room/INFORMS-Releases/News-Releases/New-Study-Reveals-AI-s-Transformative-Impact-on-ICU-Care-with-Smarter-Predictions-and-Transparent-Insights), [Springer](https://link.springer.com/article/10.1007/s00134-023-07102-y) |
| **AI in Radiation Therapy Planning**         | Optimizes dose targeting using historical patient models, improving treatment precision and safety.      | Healthcare                       | [Siemens](https://www.siemens-healthineers.com/perspectives/AI-cancer-care) [Healthineers](https://www.siemens-healthineers.com/perspectives/futureshaper-radiation-therapy-planning-ai) |
| **Self-Driving Cars**                        | Powers perception, decision-making, and control systems for autonomous vehicles.                        | Transportation                   | [Built In](https://builtin.com/artificial-intelligence/artificial-intelligence-automotive-industry), [Rapid Innovation](https://www.rapidinnovation.io/post/ai-in-self-driving-cars) |
| **Autonomous Drone Navigation**              | Enables drones to navigate complex terrain without GPS; supports rescue and defense operations.         | Aerospace / Defense              | [MDPI](https://www.mdpi.com/2504-446X/8/7/296), [Fly Eye](https://www.flyeye.io/how-ai-is-used-in-drones/) |
| **AI-Based Conflict Detection in ATC**       | Forecasts aircraft trajectories to alert controllers of potential collision risks.                       | Aerospace / Defense              | [Raven Aero](https://raven.aero/news/ai-meets-aviation-smarter-air-traffic-control/), [AviationFile](https://www.aviationfile.com/artificial-intelligence-and-air-traffic-control/) |
| **Remote Digital Towers for Airports**       | AI interprets visual data to assist air traffic controllers in low-visibility conditions.                | Aerospace / Defense              | [Airways Magazine](https://www.airwaysmag.com/legacy-posts/artificial-intelligence-air-traffic-control) |
| **Predictive Maintenance in Nuclear Reactors**| Analyzes reactor sensor data to detect early failures, preventing major accidents.                       | Energy                           | [Accelerant](https://discoveraccelerant.com/ai-in-nuclear-plants/), [IAEA](https://www.iaea.org/bulletin/enhancing-nuclear-power-production-with-artificial-intelligence) |
| **AI-Assisted Reactor Control Systems**      | Supports operators by modeling physical processes and recommending safety actions in real time.         | Energy                           | [Uatom.org](https://www.uatom.org/en/2024/08/27/the-role-and-prospects-of-ai-in-strengthening-the-safety-of-nuclear-facilities.html), [Springer](https://link.springer.com/chapter/10.1007/978-3-030-96592-1_9) |
| **Autonomous Navigation for Cargo Ships**    | Enables real-time path planning to avoid obstacles and optimize maritime routes.                         | Transportation                   | [MaritimeEd](https://maritimeducation.com/ai-in-autonomous-vessels-the-future-of-crewless-ships-smart-navigation-and-collision-prevention/), [ShipFinex](https://www.shipfinex.com/blog/autonomous-ships-in-the-maritime-industry) |
| **AI-Based Collision Avoidance at Sea**      | Detects and responds to high-risk vessel situations using visual and radar data fusion.                  | Transportation                   | [Ship Universe](https://www.shipuniverse.com/news/ai-transformations-in-maritime-shipping-navigating-2025/) |
| **AI-Driven Fraud Detection**                | Identifies anomalous financial transactions and flags potential fraud in real time.                      | Financial Systems                | [Upskillist](https://www.upskillist.com/blog/ai-agents-in-finance-applications-examples-and-usecases/), [Xenoss](https://xenoss.io/blog/real-time-ai-fraud-detection-in-banking) |
| **AI for Compliance Monitoring**             | Uses NLP to parse documents and logs for regulatory breaches, supporting audits and governance.          | Financial Systems                | [Digital Adoption](https://www.digital-adoption.com/ai-in-finance-examples/), [LeewayHertz](https://www.leewayhertz.com/ai-in-fraud-detection/) |
| **AI in Wildfire Early Detection**           | Processes satellite and sensor data to detect hotspots and alert emergency services.                     | Environmental Safety             | [NASA FireSense](https://esto.nasa.gov/firetech/), [PreventionWeb](https://www.preventionweb.net/news/nasa-wildfire-digital-twin-pioneers-new-ai-models-and-streaming-data-techniques-forecasting) |

Building these systems is no walk in the park. ML brings powerful capabilities, but also adds layers of complexity and risk that need to be addressed through careful engineering.

While its ability to learn patterns and make data-driven decisions is unmatched in some domains, the adoption of AI in high-stakes environments must be tempered with caution, transparency, and a sharp understanding of its limitations.

Let's briefly recap some of the most important...

#### 1. Models can and will make mistakes

<img src="assets/images/broken_dish.jpg" height="100px"  width="20%" alt="A broken blue plate"/>

Better models may make fewer mistakes, but mistakes are generally *unavoidable*.

Mistakes are not a sign of poor engineering - they are an intrinsic feature of intelligence.

Working with AI means accepting this uncertainty and designing systems that can handle it gracefully.

#### 2. Mistakes can be strange and unpredictable

<img src="assets/images/jackie_chan_confused.jpg" height="100px" width="20%" alt="A confused Jackie Chan"/>

AI doesn't always fail in ways that make sense to us.

It might [misclassify a stop sign with a sticker as a speed limit sign](https://spectrum.ieee.org/slight-street-sign-modifications-can-fool-machine-learning-algorithms) or [switch treatment recommendations based on the user's language](https://www.newscientist.com/article/2486372-typos-and-slang-spur-ai-to-discourage-seeking-medical-care/).

<img src="assets/images/stop_signs.jpg" height="140px" alt="Stop signs altered with small stickers, shown from several angles and distances"/>

Unlike traditional software, which follows explicit rules, AI learns from data and generalises. 

Generalization allows models to make predictions beyond what they've seen so far, but it's ultimately imperfect because the real world is messy, ever-changing, and rarely fits nicely into learned patterns.

<img src="assets/images/noisy_school_bus.png" height="100px" alt="A school bus plus imperceptible noise equals an image the model labels an ostrich"/>

#### 3. Model outputs are often probabilitic

<img src="assets/images/determinism.jpg" height="100px"  width="20%" alt="A chain of dominoes toppling in a spiral"/>

Traditional software is predictable: identical inputs yield identical outputs.

In contrast, ML models, especially those involving deep learning, can break this rule and exhibit **probabilistic** behavior.

Their outputs are a function not only of the input features, but also of things like model architecture, learned weights, training data distribution, hyperparameters (e.g. learning rate, batch size), optimization methods, and more.

That said, inference is often **deterministic**. Once trained, most models are capable of producing consistent outputs for a given input, assuming fixed weights and no funky runtime randomness.

This determinism means that systematic errors and biases are reproducible - models will consistently make the same mistakes.

Moreover, models trained on similar datasets often converge to similar representations, leading to shared failure modes and blind spots. So while ML systems may appear dynamic and random, their behavior can be quite predictable.

#### 4. Data and models can change over time

<img src="assets/images/time_changes.jpg" height="100px"  width="20%" alt="An hourglass standing on pebbles"/>

Data and models are not static things. They'll evolve continuously due to changes in the environment, user behavior, hardware, regulations and more.

Imagine you're building a supervised learning system to [detect early signs of pneumonia in chest X-rays](https://www.kaggle.com/datasets/paultimothymooney/chest-xray-pneumonia).

<img src="assets/images/chest_xray_pneumonia.png" height="140px" alt="Chest X-rays from different scanners and patients"/>

Over time, several factors can cause both the data and the model to evolve:

* **Data Drift:** the original training data may come from a specific hospital using a particular X-ray machine. As the system is deployed in new hospitals with different imaging equipment, patient demographics, or scanning protocols, the visual characteristics and quality of the X-ray images may vary significantly. This shift in the input distribution without an accompanying change in the task can reduce the model's diagnostic accuracy. This kind of drift doesn't actually crash the model, it just makes it *quietly wrong*.

* **Concept Drift:** clinical knowledge and medical understanding can also evolve. For instance, new variants of respiratory diseases may present differently on X-rays, or diagnostic criteria for pneumonia may be updated. The relationship between image features and the correct diagnosis changes, requiring updates to the labeling process and model retraining.

* **Model Updates:** the model is periodically retrained with new data to improve diagnostic performance or reduce false positives. These updates might involve changes in architecture, training objectives, or preprocessing steps. While performance may improve on average, these changes can introduce new failure modes and even regressions in certain edge cases. Model changes must be managed and monitored carefully, with rigorous testing and rollback plans.

* **External Factors:** regulatory changes or clinical guidelines may require the model to provide additional outputs, such as severity scores or explainability maps. This requires collecting new types of annotations and modifying the model's output structure.

In safety-critical domains like medical imaging, the evolution of data and models is inevitable. As such, systems must be designed with this in mind, embedding mechanisms for monitoring, validation, and traceability at every stage.

By proactively addressing data and model drift, automating model updates and defining processes for dealing with external influences, teams can ensure that AI systems remain not only accurate but also trustworthy, transparent, and robust over time.

#### 5. Zero-error performance is expensive and often impossible

<img src="assets/images/mirage.jpg" height="100px" width="20%" alt="A mirage on a desert highway"/>

Here's an uncomfortable truth: **no AI system will ever be perfect**.

No matter how sophisticated your architecture, how clean your data, or how rigorous your testing - your system will eventually encounter scenarios it can't handle.

The pursuit of perfection isn't just futile; it's dangerous because it creates a false sense of security. Perfection is a mirage.

Instead of chasing the impossible, safety-critical AI demands a different mindset: **assume failure and design for it**.

This means embracing design principles that prioritize resilience, transparency, and human-centered control:

* **Graceful Degradation:** When AI fails - and it will - what happens next? Does the system shut down safely, fall back to simpler heuristics, or alert human operators? The difference between a minor incident and a catastrophe often lies in how elegantly a system handles its own limitations.

* **Human-AI Collaboration:** AI doesn't have to carry the entire burden. The most reliable critical systems often combine AI capabilities with human oversight, creating multiple layers of validation and intervention. Think of AI as a highly capable assistant, not an infallible decision-maker.

* **Monitoring and Circuit Breakers:** Just as electrical systems have circuit breakers to prevent dangerous overloads, AI systems need mechanisms to detect when they're operating outside their safe boundaries. Confidence thresholds, anomaly detection, and performance monitoring aren't nice-to-haves - they're essential safety features.

* **Failure Mode Analysis:** Traditional safety engineering asks `what could go wrong?` and designs accordingly. AI systems demand the same rigor. What happens when your model encounters adversarial inputs, when data quality degrades, or when edge cases compound in unexpected ways?

The goal isn't to eliminate failure - it's to make failure *safe*, *detectable*, and *recoverable*. This isn't just good engineering practice; it's an architectural requirement that separates safe systems from disasters waiting to happen.

> TL;DR When failure costs lives, AI must be engineered like a scalpel, not a sledgehammer.

#### The Bottom Line

<img src="assets/images/obstacle.jpg" height="100px" width="20%" alt="A person pushing against a huge balanced boulder"/>

The challenges we've outlined aren't insurmountable obstacles; they're design constraints that demand respect, discipline, and *thoughtful* engineering. Each limitation - from unpredictable failures to shifting data landscapes - represents an opportunity to build more robust, transparent, and trustworthy systems.

The question isn't *whether* AI belongs in critical systems - it's already there, making life-and-death decisions every day. The real question is: **Are we developing these systems with the rigor they deserve?**

This collection exists because we believe the answer must be an emphatic **yes**. It's an open call to build AI systems that don't just perform well in the lab, but earn trust where it matters most.

In critical systems, **good enough isn't good enough**. The stakes are too high for anything less than our best engineering.

> *"Do you code with your loved ones in mind?"*
>
> ― Emily Durie-Johnson, [Strategies for Developing Safety-Critical Software in C++](https://www.youtube.com/watch?v=VJ6HrRtrbr8)

## <a id="top-picks"></a>🌟 Editor's Choice

<small>[🔼 Back to top](#toc)</small>

* If you're just starting, here's our recommended reading list:
  - [ML in Production](https://mlip-cmu.github.io/book/) by Christian Kästner // Chapters 2 (From Models to Systems) and 7 (Planning for Mistakes)
  - [Building Intelligent Systems](https://www.amazon.com/Building-Intelligent-Systems-Learning-Engineering/dp/1484234316) by Geoff Hulten // Chapters 6 (Why Creating Intelligent Experiences is Hard), 7 (Balancing Intelligent Experiences) and 24 (Dealing with Mistakes)
  - MJ's [The world and the machine](https://dl.acm.org/doi/10.1145/225014.225041), Kiri Wagstaff's [Machine Learning that Matters](https://arxiv.org/abs/1206.4656) and Varshney's [Engineering Safety in Machine Learning](https://arxiv.org/abs/1601.04126)
* 🧰 An awesome set of [tools for production-ready ML](https://github.com/EthicalML/awesome-production-machine-learning)
    > **A word of caution** ☝️ Use them wisely and remember that *"a sword is only as good as the man [or woman] who wields it"*
* 😈 A collection of scary [use cases](https://github.com/daviddao/awful-ai), [incidents](https://incidentdatabase.ai/) and [failures](https://avidml.org/) of AI, which will hopefully raise awareness to its misuses
* 💳 The now-classic [high-interest credit card of technical debt](https://static.googleusercontent.com/media/research.google.com/en//pubs/archive/43146.pdf) paper by Google
* 🤝 An introduction to [trustworthy AI](https://www.semanticscholar.org/paper/Trustworthy-AI-Part-1-Mariani-Rossi/2e550e23511711dae2689322741f9c113c6c506f) by NVIDIA
* 🚩 Lessons-learned from [red teaming hundreds of generative AI products](https://arxiv.org/abs/2501.07238) by Microsoft
* 🚨 Last but not least, the top 10 [risks for LLM applications and Generative AI](https://genai.owasp.org/) by OWASP

## <a id="tldr"></a>🏃 TLDR

<small>[🔼 Back to top](#toc)</small>

If you're in a hurry or just don't like reading, here's a podcast-style breakdown created with [NotebookLM](https://notebooklm.google/) (courtesy of [Pedro Nunes](https://github.com/pedrosaunu) 🙏)

[![Safety Critical AI Podcast](assets/images/safety_critical_ai_podcast.png)](https://soundcloud.com/safety-critical-podcasts/safety-critical-ai-101-podcast)

## <a id="articles"></a>📝 Articles

<small>[🔼 Back to top](#toc)</small>

* (Adedjouma *et al.*, 2024) [Engineering Dependable AI Systems](https://hal.science/hal-03700300v1)
* (Alshiekh *et al.*, 2017) [Safe Reinforcement Learning via Shielding](https://arxiv.org/abs/1708.08611)
* (Amershi *et al.*, 2014) [Power to the People: The Role of Humans in Interactive Machine Learning](https://ojs.aaai.org/aimagazine/index.php/aimagazine/article/view/2513)
* (Amershi *et al.*, 2019) [Software Engineering for Machine Learning: A Case Study](https://ieeexplore.ieee.org/document/8804457/)
* (Ames *et al.*, 2019) [Control Barrier Functions: Theory and Applications](http://ames.caltech.edu/ames2019control.pdf)
* (Amrani, Lúcio & Bibal, 2018) [ML + FV = <3? A Survey on the Application of Machine Learning to Formal Verification](https://arxiv.org/abs/1806.03600)
* (Arpteg *et al.*, 2018) [Software Engineering Challenges of Deep Learning](https://arxiv.org/abs/1810.12034)
* (Balduzzi *et al.*., 2021) [Neural Network Based Runway Landing Guidance for General Aviation Autoland](https://rosap.ntl.bts.gov/view/dot/62210)
* (Bach *et al.*, 2024) [Unpacking Human-AI Interaction in Safety-Critical Industries: A Systematic Literature Review](https://ieeexplore.ieee.org/document/10620168)
* (Balagopalan *et al.*, 2024) [Machine learning for healthcare that matters: Reorienting from technical novelty to equitable impact](https://www.repository.cam.ac.uk/items/598103cd-d947-4ed0-918f-390ecb347c6a)
* (Barman *et al.*, 2024) [The Brittleness of AI-Generated Image Watermarking Techniques: Examining Their Robustness Against Visual Paraphrasing Attacks](https://arxiv.org/abs/2408.10446)
* (Becker *et al.*, 2021) [AI at work – Mitigating safety and discriminatory risk with technical standards](https://www.interface-eu.org/publications/ai-work-mitigating-safety-and-discriminatory-risk-technical-standards)
* (Belani, Vukovic & Car, 2019) [Requirements Engineering Challenges in Building AI-Based Complex Systems](https://arxiv.org/abs/1908.11791)
* (Bernardi, Mavridis & Estevez, 2019) [150 Successful Machine Learning Models: 6 Lessons Learned at Booking.com](https://blog.kevinhu.me/2021/04/25/25-Paper-Reading-Booking.com-Experiences/bernardi2019.pdf)
* (Beyers *et al.*, 2019) [Quantification of the Impact of Random Hardware Faults on Safety-Critical AI Applications: CNN-Based Traffic Sign Recognition Case Study](https://ieeexplore.ieee.org/document/8990333)
* (Bharadwaj, 2022) [Assuring autonomous operations in aviation: is use of AI a good idea?](https://www.spiedigitallibrary.org/conference-proceedings-of-spie/12113/0000/Assuring-autonomous-operations-in-aviation--is-use-of-AI/10.1117/12.2631786.short)
* (Bloomfield *et al.*, 2021) [Safety Case Templates for Autonomous Systems](https://arxiv.org/abs/2102.02625)
* (Bojarski *et al.*, 2016) [End to End Learning for Self-Driving Cars](https://arxiv.org/abs/1604.07316)
* (Bolchini, Cassano & Miele, 2024) [Resilience of Deep Learning applications: a systematic literature review of analysis and hardening techniques](https://arxiv.org/abs/2309.16733)
* (Bondar, 2025) [Ukraine's Future Vision and Current Capabilities for Waging AI-Enabled Autonomous Warfare](https://www.csis.org/analysis/ukraines-future-vision-and-current-capabilities-waging-ai-enabled-autonomous-warfare)
* (Borg *et al.*, 2018) [Safely Entering the Deep: A Review of Verification and Validation for Machine Learning and a Challenge Elicitation in the Automotive Industry](https://arxiv.org/abs/1812.05389)
* (Borg *et al.*, 2022) [Ergo, SMIRK is Safe: A Safety Case for a Machine Learning Component in a Pedestrian Automatic Emergency Brake System](https://arxiv.org/abs/2204.07874)
* (Bloomfield & Rushby, 2025) [Where AI Assurance Might Go Wrong: Initial lessons from engineering of critical systems](https://arxiv.org/abs/2502.03467)
* (Breck *et al.*, 2016) [What's your ML test score? A rubric for ML production systems](https://research.google/pubs/whats-your-ml-test-score-a-rubric-for-ml-production-systems/)
* (Breiman, 2001) [Statistical Modeling: The Two Cultures](https://projecteuclid.org/journals/statistical-science/volume-16/issue-3/Statistical-Modeling--The-Two-Cultures-with-comments-and-a/10.1214/ss/1009213726.full)
* (Brooks, 1989) [How to Build Complete Creatures Rather than Isolated Cognitive Simulators](https://people.csail.mit.edu/brooks/papers/how-to-build.pdf)
* (Bullwinkel *et al.*, 2025) [Lessons From Red Teaming 100 Generative AI Products](https://arxiv.org/abs/2501.07238)
* (Burton & Herd, 2023) [Addressing uncertainty in the safety assurance of machine-learning](https://www.frontiersin.org/journals/computer-science/articles/10.3389/fcomp.2023.1132580/full)
* (Chance *et al.*, 2023) [Assessing Trustworthiness of Autonomous Systems](https://arxiv.org/abs/2305.03411)
* (Chen & Avizienis, 1978) [N-version programming: A fault-tolerance approach to reliability of software operation](https://www.inf.pucrs.br/~zorzo/cs/n-versionprogramming.pdf)
* (Chihani, 2021) [Formal Methods for AI: Lessons from the past, promisses of the future](https://hal.science/hal-04479570)
* (Clavière, 2023) [Safety verification of neural network based systems using formal methods](https://hal.science/tel-05023811)
* (Clavière, Kirov & Cofer, 2025) [How to Verify Generalization Capability of a Neural Network with Formal Methods](https://dl.acm.org/doi/10.1007/978-3-031-99991-8_7)
* (Clement *et al.*, 2023) [Process Assurance for Object Detection Through Deep Neural Networks to Accomplish the Autonomous Aerial Refueling Task](https://ieeexplore.ieee.org/abstract/document/10328136)
* (Cummings, 2021) [Rethinking the Maturity of Artificial Intelligence in Safety-Critical Settings](https://ojs.aaai.org/aimagazine/index.php/aimagazine/article/view/7394)
* (Dalrymple *et al.*, 2025) [Towards Guaranteed Safe AI: A Framework for Ensuring Robust and Reliable AI Systems](https://arxiv.org/abs/2405.06624)
* (Delseny *et al.*, 2021) [White Paper Machine Learning in Certified Systems](https://arxiv.org/abs/2103.10529)
* (Demir, Moslem & Duleba, 2024) [Artificial Intelligence in Aviation Safety: Systematic Review and Biometric Analysis](https://link.springer.com/article/10.1007/s44196-024-00671-w)
* (Dmitriev, Schumann & Holzapfel, 2022) [Toward Certification of Machine-Learning Systems for Low Criticality Airborne Applications](https://arxiv.org/abs/2209.13975)
* (Dmitriev *et al.*, 2023) [Runway Sign Classifier: A DAL C Certifiable Machine Learning System](https://arxiv.org/abs/2310.06506)
* (Dmitriev *et al.*, 2024) [Safety assessment of a machine learning-based aircraft emergency braking system: A case study](https://ntrs.nasa.gov/api/citations/20240008842/downloads/DASC_2024-ML_Cert_End_to_End.pdf)
* (Dragan & Srinivasa, 2013) [A policy-blending formalism for shared control](https://dl.acm.org/doi/10.1177/0278364913490324)
* (Dutta *et al.*, 2017) [Output range analysis for deep feedforward neural networks](https://arxiv.org/abs/1709.09130)
* (Endres *et al.*, 2023) [Can Large Language Models Transform Natural Language Intent into Formal Method Postconditions?](https://nl2postcond.github.io/)
* (Farahmand & Neu, 2025) [AI Safety for Physical Infrastructures: A Collaborative and Interdisciplinary Approach](https://onlinelibrary.wiley.com/doi/full/10.1111/ffe.14575)
* (Faria, 2018) [Machine learning safety: An overview](https://scsc.uk/e503prog)
* (Feather & Pinto, 2023) [Assurance for Autonomy – JPL's past research, lessons learned, and future directions](https://arxiv.org/abs/2305.11902)
* (Fisac *et al.*, 2017) [A General Safety Framework for Learning-Based Control in Uncertain Robotic Systems](https://arxiv.org/abs/1705.01292)
* (Fulton & Platzer, 2018) [Safe Reinforcement Learning via Formal Methods: Toward Safe Control Through Proof and Learning](https://ojs.aaai.org/index.php/AAAI/article/view/12107)
* (Gauerhof, Munk & Burton, 2018) [Structuring validation targets of a machine learning function applied to automated driving](https://link.springer.com/chapter/10.1007/978-3-319-99130-6_4)
* (Gebru *et al.*, 2018) [Datasheets for Datasets](https://arxiv.org/abs/1803.09010)
* (Gehr *et al.*, 2018) [AI2: Safety and Robustness Certification of Neural Networks with Abstract Interpretation](https://www.sri.inf.ethz.ch/publications/gehr2018ai)
* (George *et al.*, 2026) [TorchLean: Formalizing Neural Networks in Lean](https://arxiv.org/abs/2602.22631)
* (Guldimann *et al.*, 2024) [COMPL-AI Framework: A Technical Interpretation and LLM Benchmarking Suite for the EU Artificial Intelligence Act](https://www.sri.inf.ethz.ch/publications/guldimann2024euaia)
* (Gursel *et al.*, 2025) [The role of AI in detecting and mitigating human errors in safety-critical industries: A review](https://www.sciencedirect.com/science/article/abs/pii/S0951832024007531)
* (Habli, Lawton & Porter, 2020) [Artificial intelligence in health care: accountability and safety](https://pmc.ncbi.nlm.nih.gov/articles/PMC7133468/)
* (Haroun *et al.*, 2023) [Machine learning requirements for the airworthiness of structural health monitoring systems in aircraft](https://dspace.lib.cranfield.ac.uk/items/e3a605b3-2a67-4880-bd43-723e8a34ce6c)
* (Hasani *et al.*, 2022) [Trustworthy Artificial Intelligence in Medical Imaging](https://pmc.ncbi.nlm.nih.gov/articles/PMC8785402/)
* (Hawkins *et al.*, 2021) [Guidance on the Assurance of Machine Learning in Autonomous Systems (AMLAS)](https://arxiv.org/abs/2102.01564)
* (Heckemann *et al.*. 2011) [Safe Automotive Software](https://www.researchgate.net/publication/221017816_Safe_Automotive_Software)
* (Hendrycks & Gimpel, 2017) [A Baseline for Detecting Misclassified and Out-of-Distribution Examples in Neural Networks](https://arxiv.org/abs/1610.02136)
* (Hennigen *et al.*, 2023) [Towards Verifiable Text Generation with Symbolic References](https://arxiv.org/abs/2311.09188)
* (Holzinger *et al.*, 2017) [What do we need to build explainable AI systems for the medical domain?](https://arxiv.org/abs/1712.09923)
* (Höhndorf *et al.*, 2024) [Artificial Intelligence Verification Based on Operational Design Domain (ODD) Characterizations Utilizing Subset Simulation](https://ieeexplore.ieee.org/abstract/document/10749586/)
* (Hopkins & Booth, 2021) [Machine Learning Practices Outside Big Tech: How Resource Constraints Challenge Responsible Development](https://arxiv.org/abs/2110.02932)
* (Hou & Sun, 2025) [A Hybrid Deep Learning Architecture for Enhanced Vertical Wind and FBAR Estimation in Airborne Radar Systems](https://www.mdpi.com/2226-4310/12/8/679)
* (Houben *et al.*, 2022) [Inspect, Understand, Overcome: A Survey of Practical Methods for AI Safety](https://link.springer.com/chapter/10.1007/978-3-031-01233-4_1)
* (Jackson, 1995) [The world and the machine](https://dl.acm.org/doi/10.1145/225014.225041)
* (Jackson *et al.*, 2021) [Certified Control: An Architecture for Verifiable Safety of Autonomous Vehicles](https://arxiv.org/abs/2104.06178)
* (Jain, 2025) [A Unified AI System For Data Quality Control and DataOps Management in Regulated Environments](https://arxiv.org/abs/2512.05559)
* (Jamakatel *et al.*, 2024) [A Goal-Directed Dialogue System for Assistance in Safety-Critical Application](https://www.ijcai.org/proceedings/2024/870)
* (Jaß & Thomas, 2025) [Using N-Version Architectures for Railway Segmentation with Deep Neural Networks](https://www.mdpi.com/2504-4990/7/2/49)
* (Johnson, 2018) [The Increasing Risks of Risk Assessment: On the Rise of Artificial Intelligence and Non-Determinism in Safety-Critical Systems](https://www.dcs.gla.ac.uk/~johnson/papers/SCSC_18.pdf)
* (Jovanovic *et al.*, 2022) [Private and Reliable Neural Network Inference](https://www.sri.inf.ethz.ch/blog/phoenix)
* (Kaakai *et al.*, 2022) [Toward a Machine Learning Development Lifecycle for Product Certification and Approval in Aviation](https://legacy.sae.org/publications/technical-papers/content/01-15-02-0009/)
* (Kaakai *et al.*, 2023) [Data-Centric Operational Design Domain Characterization for Machine Learning-Based Aeronautical Products](https://link.springer.com/chapter/10.1007/978-3-031-40923-3_17)
* (Kapoor & Narayanan, 2023) [Leakage and the Reproducibility Crisis in ML-based Science](https://reproducible.cs.princeton.edu/)
* (Khattak *et al.*, 2024) [AI-supported estimation of safety critical wind shear-induced aircraft go-around events utilizing pilot reports](https://www.cell.com/heliyon/fulltext/S2405-8440(24)04600-0)
* (Kiseleva *et al.*, 2025) [The EU AI Act, Stakeholder Needs, and Explainable AI: Aligning Regulatory Compliance in a Clinical Decision Support System](https://arxiv.org/pdf/2505.20311)
* (Kuutti *et al.*, 2019) [Safe Deep Neural Network-Driven Autonomous Vehicles Using Software Safety Cages](https://www.researchgate.net/publication/337077990_Safe_Deep_Neural_Network-Driven_Autonomous_Vehicles_Using_Software_Safety_Cages)
* (Kuwajima, Yasuoka & Nakae, 2020) [Engineering problems in machine learning systems](https://link.springer.com/article/10.1007/s10994-020-05872-w)
* (Lacasa *et al.*, 2025) [Towards certification: A complete statistical validation pipeline for supervised learning in industry](https://www.sciencedirect.com/science/article/pii/S0957417425007912)
* (Leike *et al.*, 2017) [AI Safety Gridworlds](https://arxiv.org/abs/1711.09883)
* (Leofante *et al.*, 2018) [Automated Verification of Neural Networks: Advances, Challenges and Perspectives](https://arxiv.org/abs/1805.09938)
* (Lesage *et al.*, 2025) [Challenges of neural network accelerators for aeronautics—position paper](https://link.springer.com/article/10.1007/s11241-025-09448-6)
* (Leyli-Abadi *et al.*, 2025) [A Conceptual Framework for AI-based Decision Systems in Critical Infrastructures](https://www.arxiv.org/abs/2504.16133)
* (Li *et al.*, 2022) [Trustworthy AI: From Principles to Practices](https://arxiv.org/abs/2110.01167)
* (Li *et al.*, 2024) [Formal-LLM: Integrating Formal Language and Natural Language for Controllable LLM-based Agents](https://arxiv.org/abs/2402.00798)
* (Lones, 2021) [How to avoid machine learning pitfalls: a guide for academic researchers
](https://arxiv.org/abs/2108.02497)
* (Lubana, 2024) [Understanding and Identifying Challenges in Design of Safety-Critical AI Systems](https://deepblue.lib.umich.edu/handle/2027.42/196092)
* (Luckcuck *et al.*, 2019) [Formal Specification and Verification of Autonomous Robotic Systems: A Survey](https://arxiv.org/abs/1807.00048)
* (Lwakatare *et al.*, 2020) [Large-scale machine learning systems in real-world industrial settings: A review of challenges and solutions](https://www.sciencedirect.com/science/article/abs/pii/S0950584920301373)
* (Macher *et al.*, 2021) [Architectural Patterns for Integrating AI Technology into Safety-Critical System](https://dl.acm.org/doi/fullHtml/10.1145/3489449.3490014)
* (Machida, 2019) [N-Version Machine Learning Models for Safety Critical Systems](https://ieeexplore.ieee.org/document/8806018)
* (Mariani *et al.*, 2023) [Trustworthy AI - Part I](https://www.semanticscholar.org/paper/Trustworthy-AI-Part-1-Mariani-Rossi/2e550e23511711dae2689322741f9c113c6c506f), [II](https://www.semanticscholar.org/paper/Trustworthy-AI-Part-II-Mariani-Rossi/9f354b3a88e6d6512d22ec152e6c6131a1e44cab) and [III](https://www.semanticscholar.org/paper/Trustworthy-AI-Part-III-Mariani-Rossi/ff446b46c5b9b4c0d18849d479fe5645f6182a36)
* (Mattioli *et al.*, 2023) [AI Engineering to Deploy Reliable AI in Industry](https://ieeexplore.ieee.org/abstract/document/10387654)
* (Meyers, Löfstedt & Elmroth, 2023) [Safety-critical computer vision: an empirical survey of adversarial evasion attacks and defenses on computer vision systems](https://link.springer.com/article/10.1007/s10462-023-10521-4)
* (Mir & Perinpanayagam, 2022) [Certification of machine learning algorithms for safe-life assessment of landing gear](https://www.frontiersin.org/journals/astronomy-and-space-sciences/articles/10.3389/fspas.2022.896877/full)
* (Mitchell *et al.*, 2019) [Model cards for model reporting](https://arxiv.org/abs/1810.03993)
* (Nahar *et al.*, 2022) [Collaboration challenges in building ML-enabled systems: communication, documentation, engineering, and process](https://dl.acm.org/doi/10.1145/3510003.3510209)
* (Nesti *et al.*, 2025) [The Use of the Simplex Architecture to Enhance Safety in Deep-Learning-Powered Autonomous Systems](https://arxiv.org/abs/2509.21014)
* (Newcomb & Ochoa, 2026) [Formal methods for safety-critical machine learning: a systematic literature review](https://www.frontiersin.org/journals/artificial-intelligence/articles/10.3389/frai.2026.1749956/full)
* (Nouri *et al.*, 2025) [The DevSafeOps Dilemma: A Systematic Literature Review on Rapidity in Safe Autonomous Driving Development and Operation](https://arxiv.org/abs/2506.21693v1)
* (Ozkaya, 2020) [What Is Really Different in Engineering AI-Enabled Systems?](https://ieeexplore.ieee.org/document/9121629)
* (Papernot *et al.*, 2018) [SoK: Security and Privacy in Machine Learning](https://ieeexplore.ieee.org/document/8406613)
* (Passi & Sengers, 2020) [Making data science systems work](https://journals.sagepub.com/doi/10.1177/2053951720939605)
* (Patel *et al.*, 2025) [Towards Secure MLOps: Surveying Attacks, Mitigation Strategies, and Research Challenges](https://arxiv.org/abs/2506.02032v1)
* (Pattabiraman, Li & Chen, 2020) [Error Resilient Machine Learning for Safety-Critical Systems: Position Paper](https://ieeexplore.ieee.org/document/9159749)
* (Pereira & Thomas, 2024) [Challenges of Machine Learning Applied to Safety-Critical Cyber-Physical Systems](https://www.mdpi.com/2504-4990/2/4/31)
* (Perez-Cerrolaza *et al.*, 2024) [Artificial Intelligence for Safety-Critical Systems in Industrial and Transportation Domains: A Survey](https://dl.acm.org/doi/10.1145/3626314)
* (Phan *et al.*, 2019) [Neural Simplex Architecture](https://arxiv.org/abs/1908.00528)
* (Phelps & Ranson, 2023) [Of Models and Tin Men: A Behavioural Economics Study of Principal-Agent Problems in AI Alignment using Large-Language Models](https://arxiv.org/abs/2307.11137)
* (Picardi *et al.*, 2020) [Assurance Argument Patterns and Processes for Machine Learning in Safety-Related Systems](https://ceur-ws.org/Vol-2560/paper17.pdf)
* (Pushkarna, Zaldivar & Kjartansson, 2022) [Data Cards: Purposeful and Transparent Dataset Documentation for Responsible AI](https://arxiv.org/abs/2204.01075)
* (Raj, 2025) [Model-Based Approaches in Safety-Critical Embedded System Design](https://eajournals.org/ejcsit/wp-content/uploads/sites/21/2025/05/Model-Based-Approaches.pdf)
* (Rajabli *et al.*, 2021) [Software Verification and Validation of Safe Autonomous Cars: A Systematic Literature Review](https://ieeexplore.ieee.org/document/9310181/)
* (Rajagede *et al.*, 2025) [NAPER: Fault Protection for Real-Time Resource-Constrained Deep Neural Networks](https://arxiv.org/abs/2504.06591)
* (Ramos *et al.*, 2024) [Collaborative Intelligence for Safety-Critical Industries: A Literature Review](https://www.mdpi.com/2078-2489/15/11/728)
* (Reuel *et al.*, 2024) [Open Problems in Technical AI Governance](https://arxiv.org/abs/2407.14981)
* (Ribeiro, Singh & Guestrin, 2016) ["Why Should I Trust You?": Explaining the Predictions of Any Classifier](https://dl.acm.org/doi/10.1145/2939672.2939778)
* (Sambasivan, 2021) ["Everyone wants to do the model work, not the data work": Data Cascades in High-Stakes AI](https://research.google/pubs/everyone-wants-to-do-the-model-work-not-the-data-work-data-cascades-in-high-stakes-ai/)
* (Schulhoff *et al.*, 2025) [Ignore This Title and HackAPrompt: Exposing Systemic Vulnerabilities of LLMs through a Global Scale Prompt Hacking Competition](https://arxiv.org/abs/2311.16119)
* (Schulhoff *et al.*, 2024) [The Prompt Report: A Systematic Survey of Prompt Engineering Techniques](https://arxiv.org/abs/2406.06608)
* (Sculley *et al.*, 2011) [Detecting adversarial advertisements in the wild](https://dl.acm.org/doi/10.1145/2020408.2020455)
* (Sculley *et al.*, 2015) [Hidden Technical Debt in Machine Learning Systems](https://proceedings.neurips.cc/paper/2015/file/86df7dcfd896fcaf2674f757a2463eba-Paper.pdf)
* (Sendak *et al.*, 2020) [Real-World Integration of a Sepsis Deep Learning Technology Into Routine Clinical Care: Implementation Study](https://pmc.ncbi.nlm.nih.gov/articles/PMC7391165/)
* (Seshia, Sadigh & Sastry, 2020) [Towards Verified Artificial Intelligence](https://arxiv.org/abs/1606.08514)
* (Shalev-Schwartz, Shammah & Shashua, 2017) [On a Formal Model of Safe and Scalable Self-driving Cars](https://arxiv.org/abs/1708.06374)
* (Sharif *et al.*, 2016) [Accessorize to a Crime: Real and Stealthy Attacks on State-of-the-Art Face Recognition](https://dl.acm.org/doi/abs/10.1145/2976749.2978392)
* (Shaw & Zhu, 2022) [Can Software Engineering Harness the Benefits of Advanced AI?](https://ieeexplore.ieee.org/document/9928179)
* (Shuaia *et al.*, 2024) [Advances in Assuring Artificial Intelligence and Machine Learning Development Lifecycle and Their Applications in Aviation](https://ieeexplore.ieee.org/abstract/document/10503086)
* (Sinha *et al.*, 2020) [Neural Bridge Sampling for Evaluating Safety-Critical Autonomous Systems](https://arxiv.org/abs/2008.10581)
* (Sousa, Moutinho & Almeida, 2020) [Expert-in-the-loop Systems Towards Safety-critical Machine Learning Technology in Wildfire Intelligence](https://www.climatechange.ai/papers/neurips2020/90)
* (Sprockhoff *et al.*, 2024) [Model-Based Systems Engineering for AI-Based Systems](https://arc.aiaa.org/doi/abs/10.2514/6.2023-2587)
* (Sridhar *et al.*, 2025) [Approach Towards Semi-Automated Certification for Low Criticality ML-Enabled Airborne Applications](https://arxiv.org/abs/2501.17028)
* (Stoica *et al.*, 2017) [A Berkeley View of Systems Challenges for AI](https://arxiv.org/abs/1712.05855)
* (Strubell, Ganesh & McCallum, 2019) [Energy and Policy Considerations for Deep Learning in NLP](https://arxiv.org/abs/1906.02243)
* (Tambon *et al.*, 2021) [How to Certify Machine Learning Based Safety-critical Systems? A Systematic Literature Review](https://arxiv.org/abs/2107.12045)
* (Tegmark & Omohundro, 2023) [Provably safe systems: the only path to controllable AGI](https://arxiv.org/abs/2309.01933)
* (Torens *et al.*, 2024) [From Operational Design Domain to Runtime Monitoring of AI-based Aviation Systems](https://elib.dlr.de/212160/1/DASC___ODD_Generation_and_Validation___Full_Paper.pdf)
* (Torens *et al.*, 2025) [Runtime monitoring of operational design domain to safeguard machine learning components](https://link.springer.com/article/10.1007/s13272-025-00883-6)
* (Urban & Miné, 2021) [A Review of Formal Methods applied to Machine Learning](https://arxiv.org/abs/2104.02466)
* (Uuk *et al.*, 2025) [Effective Mitigations for Systemic Risks from General-Purpose AI](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=5021463)
* (Valot *et al.*, 2025) [Implementation of airborne ML models with semantics preservation](https://arxiv.org/abs/2509.18681)
* (Varshney, 2016) [Engineering Safety in Machine Learning](https://arxiv.org/abs/1601.04126)
* (Wagstaff, 2012) [Machine Learning that Matters](https://arxiv.org/abs/1206.4656)
* (Wang & Chung, 2021) [Artificial intelligence in safety-critical systems: a systematic review](https://ira.lib.polyu.edu.hk/bitstream/10397/94631/1/Wang_Artificial_Intelligence_Safety-Critical.pdf)
* (Webster *et al.*, 2019) [A corroborative approach to verification and validation of human-robot teams](https://arxiv.org/pdf/1608.07403)
* (Wei *et al.*, 2022) [On the Safety of Interpretable Machine Learning: A Maximum Deviation Approach](https://arxiv.org/abs/2211.01498)
* (Weiding *et al.*. 2024) [Holistic Safety and Responsibility Evaluations of Advanced AI Models](https://arxiv.org/abs/2404.14068v1)
* (Wen & Machida, 2025) [Reliability modeling for three-version machine learning systems through Bayesian networks](https://www.sciencedirect.com/science/article/pii/S0951832025002170)
* (Wiggerthale & Reich, 2024) [Explainable Machine Learning in Critical Decision Systems: Ensuring Safe Application and Correctness](https://www.mdpi.com/2673-2688/5/4/138)
* (Williams & Yampolskiy, 2021) [Understanding and Avoiding AI Failures: A Practical Guide](https://arxiv.org/abs/2104.12582v4)
* (Woodburn, 2021) [Machine Learning and Software Product Assurance: Bridging the Gap](https://ecss.nl/wp-content/uploads/2017/02/ESA-TECQQS-TN-022868_1_1.pdf)
* (Xie *et al.*, 2020) [DeepHunter: a coverage-guided fuzz testing framework for deep neural networks](https://dl.acm.org/doi/10.1145/3293882.3330579)
* (Yang, 2017) [The Role of Design in Creating Machine-Learning-Enhanced User Experience](https://cdn.aaai.org/ocs/15363/15363-68257-1-PB.pdf)
* (Yu *et al.*, 2024) [A Survey on Failure Analysis and Fault Injection in AI Systems](https://arxiv.org/abs/2407.00125)
* (Zhang *et al.*, 2018) [Efficient Neural Network Robustness Certification with General Activation Functions](https://arxiv.org/abs/1811.00866)
* (Zhang & Li, 2020) [Testing and verification of neural-network-based safety-critical control software: A systematic literature review](https://www.sciencedirect.com/science/article/pii/S0950584920300471)
* (Zhang *et al.*, 2020) [Machine Learning Testing: Survey, Landscapes and Horizons](https://ieeexplore.ieee.org/document/9000651)
* (Zhang *et al.*, 2024) [The Fusion of Large Language Models and Formal Methods for Trustworthy AI Agents: A Roadmap](https://arxiv.org/abs/2412.06512)
* (Zhong *et al.*, 2021) [Safe-visor Architecture for Sandboxing (AI-based) Unverified Controllers in Stochastic Cyber-Physical Systems](https://arxiv.org/abs/2102.05490)
* (Zrelli *et al.*, 2025) [Implementation of the Collision Avoidance System for DO-178C Compliance](https://arxiv.org/abs/2509.16844)

## <a id="blogs"></a>✍️ Blogs / News

<small>[🔼 Back to top](#toc)</small>

* (Acubed, 2023) [Airbus Validates Computer Vision-Based Technologies to Increase Safety Through Automation](https://acubed.airbus.com/blog/wayfinder/airbus-validates-computer-vision-based-technologies-to-increase-safety-through-automation/)
* (Amazon Science, 2020) [How to integrate formal proofs into software development](https://www.amazon.science/blog/how-to-integrate-formal-proofs-into-software-development)
* (Beca, 2025) [Can Machine Learning Systems be Certified on Aircraft?](https://www.beca.com/ignite-your-thinking/ignite-your-thinking/march-2025/can-machine-learning-systems-be-certified-on-aircraft)
* (Bits & Atoms, 2017) [Designing Effective Policies for Safety-Critical AI](https://web.archive.org/web/20220727040953/bitsandatoms.co/effective-policies-for-safety-critical-ai/)
* (Bits & Chips, 2024) [Verifying and validating AI in safety-critical systems](https://bits-chips.com/article/verifying-and-validating-ai-in-safety-critical-systems/)
* (Clear Prop, 2023) [Unpacking Human-AI Interaction in Safety-Critical Industries: A Systematic Literature Review](https://pamirsevincel.substack.com/p/clear-prop-9-forum-79-paper-spotlight)
* (CleverHans Lab, 2016) [Breaking things is easy](https://cleverhans.io/security/privacy/ml/2016/12/16/breaking-things-is-easy.html)
* (DeepMind, 2018) [Building safe artificial intelligence: specification, robustness, and assurance](https://deepmindsafetyresearch.medium.com/building-safe-artificial-intelligence-52f5f75058f1)
* (Doing AI Governance, 2025) [AI Governance Mega-map: Safe, Responsible AI and System, Data & Model Lifecycle](https://www.ethos-ai.org/p/ai-governance-mega-map-lifecycle)
* (EETimes, 2023) [Can We Trust AI in Safety Critical Systems?](https://www.eetimes.com/can-we-trust-ai-in-safety-critical-systems/)
* (Embedded, 2024) [The impact of AI/ML on qualifying safety-critical software](https://www.embedded.com/the-impact-of-ai-ml-on-qualifying-safety-critical-software/)
* (Forbes, 2022) [Part 2: Reflections On AI (Historical Safety Critical Systems)](https://www.forbes.com/sites/rahulrazdan/2022/03/13/reflections-on-a-decade-of-ai-part-2/)
* (Gartner, 2021) [Gartner Identifies the Top Strategic Technology Trends for 2021 ](https://www.gartner.com/en/newsroom/press-releases/2020-10-19-gartner-identifies-the-top-strategic-technology-trends-for-2021)
* (Ground Truths, 2025) [When Doctors With AI Are Outperformed by AI Alone](https://www.nytimes.com/2025/02/02/opinion/ai-doctors-medicine.html?unlocked_article_code=1.t04.AeZg.kT0qka6kerAi&smid=url-share)
* (Homeland Security, 2022) [Artificial Intelligence, Critical Systems, and the Control Problem](https://www.hstoday.us/featured/artificial-intelligence-critical-systems-and-the-control-problem/)
* (Kubiya, 2025a) [Deterministic AI vs Generative AI: A Developer’s Perspective](https://web.archive.org/web/20260416105539/https://www.kubiya.ai/blog/deterministic-ai-vs-generative-ai)
* (Kubiya, 2025b) [What is Deterministic AI: Concepts, Benefits, and Its Role in Building Reliable AI Agents (2025 Guide)](https://web.archive.org/web/20260314060026/https://www.kubiya.ai/blog/what-is-deterministic-ai)
* (Kubiya, 2025c) [Top 5 Challenges in Achieving Deterministic AI and How to Solve Them](https://web.archive.org/web/20260416110607/https://www.kubiya.ai/blog/challenges-in-achieving-deterministic-ai)
* (Lakera, 2025) [AI Red Teaming: Securing Unpredictable Systems](https://web.archive.org/web/20260618022347/https://www.lakera.ai/blog/ai-red-teaming)
* (Learn Prompting, 2025) [What is AI Red Teaming?](https://learnprompting.org/blog/what-is-ai-red-teaming)
* (Lynx, 2023) [How is AI being used in Aviation?](https://www.lynx.com/executive-blog/artificial-intelligence-in-avionics)
* (MathWorks, 2023) [The Road to AI Certification: The importance of Verification and Validation in AI](https://blogs.mathworks.com/deep-learning/2023/07/11/the-road-to-ai-certification-the-importance-of-verification-and-validation-in-ai)
* (Pivot to AI, 2025) [Vibe nuclear — let’s use AI shortcuts on reactor safety!](https://pivot-to-ai.com/2025/11/18/vibe-nuclear-lets-use-ai-shortcuts-on-reactor-safety/)
* (Perforce, 2019) [Why SOTIF (ISO/PAS 21448) Is Key For Safety in Autonomous Driving](https://www.perforce.com/blog/qac/sotif-iso-pas-21448-autonomous-driving)
* (Protect AI, 2025) [The Expanding Role of Red Teaming in Defending AI Systems](https://web.archive.org/web/20250907120936/https://protectai.com/blog/expanding-role-red-teaming-defending-ai-systems)
* (restack, 2025) [Safety In Critical AI Systems](https://www.restack.io/p/ai-application-safety-protocols-answer-safety-in-critical-ai-systems-cat-ai)
* (Safety4Sea, 2024) [The risks and benefits of AI translations in safety-critical industries](https://safety4sea.com/the-risks-and-benefits-of-ai-translations-in-safety-critical-industries/)
* (SE4ML, 2025) [Machine Learning Engineering Practices in Recent Years: Trends and Challenges](https://se-ml.github.io/blog/2025/five-y/)
* (Space and Time, 2024) [Verifiable LLMs for the Modern Enterprise](https://www.spaceandtime.io/blog/verifiable-llms-for-the-modern-enterprise)
* (Standard Compute, 2026) [EN 18286, the first EU AI Act harmonised standard, explained](https://standardcompute.com/eu-ai-act-harmonised-standard-en-18286)
* (Susana Cox, 2025) [We Need To Talk About Real Engineering](https://disesdi.substack.com/p/we-need-to-talk-about-real-engineering)
* (Taranis, 2025) [Datacenters in space are a terrible, horrible, no good idea](https://taranis.ie/datacenters-in-space-are-a-terrible-horrible-no-good-idea/)
* (think AI, 2024) [Artificial Intelligence in Safety-Critical Systems](https://medium.com/think-ai/ai-in-safety-critical-systems-6b778f26c965)
* (Thinking Machines, 2025) [Defeating Nondeterminism in LLM Inference](https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/)
* (VentureBeat, 2019) [Why do 87% of data science projects never make it into production?](https://venturebeat.com/ai/why-do-87-of-data-science-projects-never-make-it-into-production/)
* (Wiz, 2025) [What is AI Red Teaming?](https://www.wiz.io/academy/ai-red-teaming)

## <a id="books"></a>📚 Books

<small>[🔼 Back to top](#toc)</small>

* (Barocas, Hardt & Narayanan, 2023) [Fairness and Machine Learning](https://fairmlbook.org/)
* (Bass *et al.*, 2025) [Engineering AI Systems: Architecture and DevOps Essentials](https://www.oreilly.com/library/view/engineering-ai-systems/9780138261542/)
* (Chen *et al.*, 2022) [Reliable Machine Learning: Applying SRE Principles to ML in Production](https://www.amazon.com/Reliable-Machine-Learning-Principles-Production/dp/1098106229)
* (Christian, 2020) [The Alignment Problem: Machine Learning and Human Values](https://brianchristian.org/the-alignment-problem/)
* (Crowe *et al.*, 2024) [Machine Learning Production Systems: Engineering Machine Learning Models and Pipelines](https://www.amazon.com/Machine-Learning-Production-Systems-Engineering/dp/1098156013)
* (Dix, 2025) [Artificial Intelligence: Humans at the Heart of Algorithms](https://www.taylorfrancis.com/books/mono/10.1201/9781003082880/artificial-intelligence-alan-dix)
* (Hall, Curtis & Pandey, 2023) [Machine Learning for High-Risk Applications: Approaches to Responsible AI](https://www.oreilly.com/library/view/machine-learning-for/9781098102425/)
* (Hopgood, 2021) [Intelligent Systems for Engineers and Scientists: A Practical Guide to Artificial Intelligence](https://www.taylorfrancis.com/books/mono/10.1201/9781003226277/intelligent-systems-engineers-scientists-adrian-hopgood)
* (Huang, Jin & Ruan, 2023) [Machine Learning Safety](https://link.springer.com/book/10.1007/978-981-19-6814-3)
* (Hulten, 2018) [Building Intelligent Systems: A Guide to Machine Learning Engineering](https://www.amazon.com/Building-Intelligent-Systems-Learning-Engineering/dp/1484234316)
* (Huyen, 2022) [Designing Machine Learning Systems: An Iterative Process for Production-Ready Applications](https://www.amazon.com/Designing-Machine-Learning-Systems-Production-Ready/dp/1098107969?&_encoding=UTF8&tag=chiphuyen-20&linkCode=ur2&linkId=0a1dbab0e76f5996e29e1a97d45f14a5&camp=1789&creative=9325)
* (Jackson, Thomas & Millett, 2007) [Software for Dependable Systems: Sufficient Evidence?](https://nap.nationalacademies.org/catalog/11923/software-for-dependable-systems-sufficient-evidence)
* (Joseph *et al.*, 2019) [Adversarial Machine Learning](https://www.amazon.com/Adversarial-Machine-Learning-Anthony-Joseph/dp/1107043468)
* (Kastner, 2025) [Machine Learning in Production: From Models to Products](https://amazon.com/Machine-Learning-Production-Models-Products/dp/0262049724)
* (Koopman, 2025) [Embodied AI Safety: Reimagining safety engineering for artificial intelligence in physical systems](https://philkoopman.substack.com/p/my-new-book-embodied-ai-safety)
* (Levenson, 1995) [Safeware: System Safety and Computers](https://dl.acm.org/doi/book/10.1145/202709)
* (Levenson, 2023) [Engineering a Safer World: Systems Thinking Applied to Safety](https://mitpress.mit.edu/9780262533690/engineering-a-safer-world/)
* (Martin, 2025) [We, Programmers: A Chronicle of Coders from Ada to AI](https://www.oreilly.com/library/view/we-programmers-a/9780135344248/)
* (Molnar, 2025) [Interpretable Machine Learning: A Guide for Making Black Box Models Explainable](https://christophm.github.io/interpretable-ml-book/)
* (Pelillo & Scantamburlo, 2021) [Machines We Trust: Perspectives on Dependable AI](https://www.amazon.com/Machines-We-Trust-Perspectives-Dependable-ebook/dp/B08P46HDYG)
* (Razmi, 2024) [AI Doctor: The Rise of Artificial Intelligence in Healthcare - A Guide for Users, Buyers, Builders, and Investors](https://www.amazon.com/Doctor-Artificial-Intelligence-Healthcare-Investors/dp/1394240163)
* (Schneiderman, 2022) [Human-Centered AI](https://academic.oup.com/book/41126)
* (Spector *et al.*, 2022) [Data Science in Context: Foundations, Challenges, Opportunities](https://datascienceincontext.com/)
* (Suen, Scheinker & Enns, 2022) [Artificial Intelligence for Healthcare: Interdisciplinary Partnerships for Analytics-driven Improvements in a Post-COVID World](https://www.cambridge.org/core/books/abs/artificial-intelligence-for-healthcare/artificial-intelligence-for-healthcare/04CE337F579D3CF1EEB58DD147261DE8)
* (Topol, 2019) [Deep Medicine: How Artificial Intelligence Can Make Healthcare Human Again](https://www.amazon.com/Deep-Medicine-Artificial-Intelligence-Healthcare/dp/1541644638)
* (Tran, 2024) [Artificial Intelligence for Safety and Reliability Engineering: Methods, Applications, and Challenges](https://link.springer.com/book/10.1007/978-3-031-71495-5)
* (Rierson, 2013) [Developing Safety-Critical Software: A Practical Guide for Aviation Software and DO-178C Compliance](https://doi.org/10.1201/9781315218168)
* (Varshney, 2021) [Trust in Machine Learning](https://www.manning.com/books/trust-in-machine-learning-cx)
* (Visengeriyeva, 2025) [The AI Engineer's Guide to Surviving the EU AI Act: Navigating the EU Regulatory Requirements](https://www.oreilly.com/library/view/the-ai-engineers/9781098172480/)
* (Yampolskiy, 2018) [Artificial Intelligence Safety and Security](https://www.taylorfrancis.com/books/edit/10.1201/9781351251389/artificial-intelligence-safety-security-roman-yampolskiy)

## <a id="certifications"></a>📜 Certifications

<small>[🔼 Back to top](#toc)</small>

* (ISTQB) [Certified Tester AI Testing (CT-AI)](https://www.istqb.org/certifications/certified-tester-ai-testing-ct-ai/)
* (USAII) [Certified AI Scientist (CAIS)](https://www.usaii.org/artificial-intelligence-certifications/certified-artificial-intelligence-scientist)

## <a id="conferences"></a>🎤 Conferences

<small>[🔼 Back to top](#toc)</small>

* (EDCC2025) [20th European Dependable Computing Conference](https://edcc2025.campus.ciencias.ulisboa.pt/index.html)
* (ELLIS) [Robust ML Workshop 2024](https://sites.google.com/view/robustml2024/home)
* (HAI) [Workshop on Sociotechnical AI Safety](https://hai.stanford.edu/november-17-agenda-workshop-sociotechnical-ai-safety)
* (IJCAI-24) [AI for Critical Infrastructure](https://sites.google.com/view/aiforci-ijcai24/home)
* (KDD2023) [Trustworthy machine learning](https://mltrust.github.io/)
* (MITRE) [FAA Artificial Intelligence Safety Assurance: Roadmap and Technical Exchange Meetings](https://na.eventscloud.com/ereg/inactive.php?eventid=768017)
  * [AI/ML Components in Safety-Critical Aviation Systems: Selected Concepts and Underlying Principles](https://ntrs.nasa.gov/citations/20240009355)
  * [Developing Standards for AI/ML Systems in Civil Aviation: Challenges and Barriers](https://ntrs.nasa.gov/citations/20240000822)
* (NFM-AI-Safety-20) [NFM Workshop on AI Safety](https://sites.google.com/stanford.edu/nfm-ai-safety-20/)
* (MLOps Community) [AI in Production 2024](https://home.mlops.community/public/collections/ai-in-production-2024-02-18)
* (MLOps Community) [LLMs in Production 2023](https://home.mlops.community/public/collections/llms-in-production-conference-part-iii-2023)
* (Robust Intelligence) [ML:Integrity 2022](https://web.archive.org/web/20250803044028/https://www.mlintegrityconference.com/)
* (SAIV'24) [7th International Symposium on AI Verification](https://aiverification.org/2024/)
* (SCSC 2025) [Safety Critical Systems Symposium SSS'25](https://www.thescsc.org/e1099)
* (SGAC 2023) [South Wales Safety Groups Alliance Conference and Exhibition](https://swwsafetygroup.co.uk/event/south-and-west-wales-safety-groups-alliance-conference-and-exhibition-always-think-risk/)
* (SSS'24) [32nd annual Safety-Critical Systems Symposium](https://scsc.uk/e1007)
* (VerifAI) [VerifAI: AI Verification in the Wild @ ICLR 2026](https://verifai-workshop.github.io/)
* (WFVML'24) [3rd Workshop on Formal Verification and Machine Learning](https://www.ml-verification.com/)
* (WMC'2024) [Workshop on Machine-learning enabled safety-Critical systems](https://sites.google.com/view/wmc24)

## <a id="courses"></a>👩‍🏫 Courses

<small>[🔼 Back to top](#toc)</small>

* [AI for Good Specialization](https://www.deeplearning.ai/courses/ai-for-good/) @ DeepLearning.AI
* [AI for Social Good](https://web.stanford.edu/class/cs21si/) @ Stanford
* [AI Red Teaming](https://learn.microsoft.com/en-us/security/ai-red-team/) @ Microsoft
* [Dependable AI Systems](https://courses.grainger.illinois.edu/ece598rki/fa2023/) @ University of Illinois Urbana-Champaign
* [Ethics and policy in data science](https://web.archive.org/web/20241002214816/https://docs.google.com/document/d/1GV97qqvjQNvyM2I01vuRaAwHe9pQAZ9pbP7KkKveg1o/edit) @ Cornell
* [Ethics of Computing](https://www.cs.princeton.edu/courses/archive/fall23/cos350/) @ Princeton
* [Fairness in machine learning](https://fairmlclass.github.io/) @ Berkeley
* [Fairness in machine learning](https://docs.google.com/document/d/1XnbJXELA0L3CX41MxySdPsZ-HNECxPtAw4-kZRc7OPI/edit?usp=sharing) @ Princeton
* [Formal Methods in Machine Learning](https://www.cse.iitb.ac.in/~supratik/courses/cs781/) @ IIT Bombay
* [Introduction to AI Governance](http://web.stanford.edu/class/sts14/index.html) @ Stanford
* [Introduction to AI Safety](https://web.stanford.edu/class/cs120/index.html) @ Stanford
* [Limits to Prediction](https://msalganik.github.io/soc555-cos598J_s2024/) @ Princeton
* [Machine Learning for Healthcare](https://mlhcmit.github.io/) @ MIT
* [Machine Learning in Production](https://mlip-cmu.github.io/) @ Carnegie-Mellon
* [Machine Learning Security](https://secure-ai.systems/courses/MLSec/W22/index.html) @ Oregon State
* [Real-Time Mission-Critical Systems Design](https://www.coursera.org/learn/real-time-mission-critical-systems-design) @ University of Colorado Boulder / Coursera
* [Reliable and Interpretable Artificial Intelligence](https://www.sri.inf.ethz.ch/teaching/riai2020) @ ETH Zürich
* [Responsible AI](https://github.com/aws-samples/aws-machine-learning-university-responsible-ai) @ Amazon MLU
* [Robustness in Machine Learning](https://jerryzli.github.io/robust-ml-fall19.html) @ University of Washington
* [Safe and Interactive Robotics](https://dorsa.fyi/cs333/) @ Stanford
* [Safety Critical Systems](https://safetysystems.theiet.org/) @ IET
* [Safety Critical Systems](https://www.cs.ox.ac.uk/softeng/subjects/SCS.html) @ Oxford
* [Security and Privacy of Machine Learning](https://secml.github.io/) @ University of Virginia
* [Trustworthy Artificial Intelligence](https://trustworthy-ml-course.github.io/) @ University of Michigan, Dearborn
* [Trustworthy Machine Learning](https://secure-ai.systems/courses/MLSec/W22/index.html) @ Oregon State
* [Trustworthy Machine Learning](https://web.archive.org/web/20251217091445/https://scalabletrustworthyai.github.io/) @ University of Tübingen
* [Validation of Safety Critical Systems](https://aa228v.stanford.edu/) @ Stanford

## <a id="guidelines"></a>📙 Guidelines

<small>[🔼 Back to top](#toc)</small>

* (APT Research) [Artificial Intelligence/Machine Learning System Safety](https://www.apt-research.com/capabilities/artificial-intelligence-machine-learning-system-safety/)
* (CAIDP) [Universal Guidelines for AI](https://www.caidp.org)
* (CISA) [AI Data Security: Best Practices for Securing Data Used to Train and Operate AI Systems](https://www.cisa.gov/resources-tools/resources/ai-data-security-best-practices-securing-data-used-train-operate-ai-systems)
* (DIU) [Reponsible AI Guidelines](https://www.diu.mil/responsible-ai-guidelines)
* (ESA) [ECSS-E-HB-40-02A – Machine learning handbook](https://ecss.nl/home/ecss-e-hb-40-02a-15-november-2024/)
* (European Commission) [Ethics guidelines for trustworthy AI](https://digital-strategy.ec.europa.eu/en/library/ethics-guidelines-trustworthy-ai)
* (FDA) [Good Machine Learning Practice for Medical Device Development: Guiding Principles](https://www.fda.gov/medical-devices/software-medical-device-samd/good-machine-learning-practice-medical-device-development-guiding-principles)
* (Google) [AI Principles](https://ai.google/responsibility/principles/)
* (Google) [SAIF // Secure AI Framework: A practitioner's guide to navigating AI security](https://saif.google/)
* (Harvard University) [Initial guidelines for the use of Generative AI tools at Harvard](https://www.huit.harvard.edu/ai/guidelines)
* (Homeland Security) [Roles and Responsibilities Framework for Artificial Intelligence in Critical Infrastructure](https://www.dhs.gov/publication/roles-and-responsibilities-framework-artificial-intelligence-critical-infrastructure)
* (Homeland Security) [Safety and Security Guidelines for Critical Infrastructure Owners and Operators](https://www.dhs.gov/publication/safety-and-security-guidelines-critical-infrastructure-owners-and-operators)
* (Inter-Parliamentary Union) [Guidelines for AI in Parliaments](https://www.ipu.org/ai-guidelines)
* (Microsoft) [Responsible AI: Principles and Approach](https://www.microsoft.com/en-us/ai/principles-and-approach)
* (Ministry of Defense) [JSP 936: Dependable Artificial Intelligence (AI) in defense (part 1: directive)](https://www.gov.uk/government/publications/jsp-936-dependable-artificial-intelligence-ai-in-defence-part-1-directive)
* (NCSC) [Guidelines for secure AI system development](https://www.ncsc.gov.uk/collection/guidelines-secure-ai-system-development)
* (OECD) [AI Principles](https://oecd.ai/en/ai-principles)
* (Stanford) [Responsible AI at Stanford](https://uit.stanford.edu/security/responsibleai)

## <a id="initiatives"></a>🤝 Initiatives

<small>[🔼 Back to top](#toc)</small>

* (DARPA) [AIQ: Artificial Intelligence Quantified](https://www.darpa.mil/research/programs/aiq-artificial-intelligence-quantified)
* (Data, Responsible) [Foundations of responsible data management](https://dataresponsibly.github.io/)
* (DEEL) [Dependable, Certifiable & Explainable Artificial Intelligence for Critical Systems](https://web.archive.org/web/20250916200732/https://www.deel.ai/)
* (DSG) [Dependable Systems Group](https://www.hw.ac.uk/about/our-schools/mathematical-and-computer-sciences/research/computer-science/dependable-systems-group-dsg)
* (FUTURE-AI) [Best practices for trustworthy AI in medicine](https://future-ai.eu/)
* (IRT Saint Exupéry) [AI for Critical Systems Competence Center](https://web.archive.org/web/20260616221410/https://www.irt-saintexupery.com/ai-for-critical-systems-competence/)
* (ITU) [AI for Good](https://aiforgood.itu.int/)
* (Partnership on AI) [Safety Critical AI](https://partnershiponai.org/program/safety-critical-ai/)
* (SAFE) [Stanford Center for AI Safety](https://aisafety.stanford.edu/)
* (SAFEXPLAIN) [Safe and Explainable Critical Embedded Systems based on AI](https://safexplain.eu)
* (SAIL) [Systems for Artificial Intelligence Lab](https://sysml.cs.princeton.edu/index.html)
* (SCSC) [Safety Critical Systems Club](https://scsc.uk/index.php)
* (SISL) [Stanford Intelligent Systems Laboratory](https://sisl.stanford.edu/)
* (SRILAB) [Safe Artificial Intelligence](https://safeai.ethz.ch/)
* (SustainML) [Sustainable Machine Learning](https://sustainml.eu/)
* [Center for Responsible AI](https://centerforresponsible.ai/)
* [Future of Life Institute](https://futureoflife.org/)
* [Responsible AI Institute](https://www.responsible.ai/)
* [WASP WARA Public Safety](https://wasp-sweden.org/industrial-cooperation/research-arenas/wara-ps-public-safety/)

## <a id="legislation"></a>⚖️ Legislation

<small>[🔼 Back to top](#toc)</small>

> Covers safety-, mission- and business-critical systems. Entries tagged `Proposal` are not law yet, and entries tagged `Non-binding` create no legal obligations.

### General

* (California, 2025) [SB 53: Transparency in Frontier Artificial Intelligence Act](https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260SB53): safety frameworks and critical incident reporting for frontier model developers
* (Colorado, 2026) [SB 26-189: Automated Decision-Making Technology](https://leg.colorado.gov/bills/sb26-189): rules for automated systems used in consequential decisions, replacing the 2024 Colorado AI Act from January 2027
* (European Union, 2024) [Artificial Intelligence Act (2024/1689)](https://eur-lex.europa.eu/eli/reg/2024/1689/oj): harmonised, risk-based rules for AI, including requirements for high-risk systems
* (European Union, 2024) [Cyber Resilience Act (2024/2847)](https://eur-lex.europa.eu/eli/reg/2024/2847/oj): cybersecurity requirements for products with digital elements
* (European Union, 2026) [Digital Omnibus on AI (2026/1744)](https://eur-lex.europa.eu/eli/reg/2026/1744/oj): amends the AI Act, moving high-risk obligations to December 2027 (Annex III) and August 2028 (AI in regulated products)
* (European Union, 2023) [Machinery Regulation (2023/1230)](https://eur-lex.europa.eu/eli/reg/2023/1230/oj): health and safety requirements for machinery, including safety functions based on machine learning
* (European Union, 2024) [Product Liability Directive (2024/2853)](https://eur-lex.europa.eu/eli/dir/2024/2853/oj): no-fault liability for defective products, explicitly covering software and AI systems
* (Italy, 2025) [Legge 23 settembre 2025, n. 132](https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:legge:2025-09-23;132): national AI law with sector-specific rules, including for healthcare (in Italian)
* (Japan, 2025) [Act on Promotion of Research and Development, and Utilization of Artificial Intelligence-related Technology](https://www.japaneselawtranslation.go.jp/en/laws/view/5066): framework for national AI policy, including measures against misuse <sup>[1](#legislation-note-1)</sup>
* (New York, 2026) [Responsible AI Safety and Education (RAISE) Act](https://www.nysenate.gov/legislation/bills/2025/S8828): safety frameworks and incident reporting for frontier model developers, effective January 2027
* (South Korea, 2025) [Framework Act on the Development of Artificial Intelligence and the Creation of a Foundation for Trust](https://elaw.klri.re.kr/eng_service/lawViewContent.do?hseq=73499): the AI Basic Act, with safety obligations for high-impact AI <sup>[3](#legislation-note-3)</sup>
* (Taiwan, 2026) [Artificial Intelligence Basic Act](https://law.moj.gov.tw/ENG/LawClass/LawAll.aspx?pcode=H0160093): principles for AI governance and a mandate to adapt sectoral laws <sup>[1](#legislation-note-1)</sup>

### Automotive

* (California) [Vehicle Code §38750](https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=VEH&sectionNum=38750): conditions for testing and deploying autonomous vehicles on public roads
* (European Union, 2022) [Automated Driving Systems Implementing Regulation (2022/1426)](https://eur-lex.europa.eu/eli/reg_impl/2022/1426/oj): type-approval of the automated driving system of fully automated vehicles
* (European Union, 2019) [General Safety Regulation (2019/2144)](https://eur-lex.europa.eu/eli/reg/2019/2144/oj): type-approval requirements for motor vehicle safety, including driver assistance and automated vehicles
* (Germany, 2021) [Straßenverkehrsgesetz, §1d ff.](https://www.gesetze-im-internet.de/stvg/__1d.html): permits and regulates autonomous vehicles in defined operating areas (in German)
* (Singapore, 2017) [Road Traffic (Autonomous Motor Vehicles) Rules](https://sso.agc.gov.sg/SL/RTA1961-S464-2017): authorisation of autonomous vehicle trials and use on public roads
* (United Kingdom, 2024) [Automated Vehicles Act 2024](https://www.legislation.gov.uk/ukpga/2024/10/contents): authorisation, operation and legal responsibility for self-driving vehicles
* (United Nations, 2026) [UN Regulation on Automated Driving Systems](https://unece.org/sustainable-development/press/unece-adopts-first-ever-global-rules-allowing-fully-autonomous): safety case, safety management and in-service monitoring requirements for automated driving systems <sup>[2](#legislation-note-2)</sup>

### Aviation

* (European Union, 2018) [EASA Basic Regulation (2018/1139)](https://eur-lex.europa.eu/eli/reg/2018/1139/oj): common rules for civil aviation safety, amended in 2026 to account for AI
* (European Union, 2019) [Unmanned Aircraft Operations Regulation (2019/947)](https://eur-lex.europa.eu/eli/reg_impl/2019/947/oj): risk-based rules for drone operations

### Defence

* (United States, 2024) `Non-binding` [National Defense Authorization Act for Fiscal Year 2025, Sec. 1638](https://www.govinfo.gov/content/pkg/PLAW-118publ159/html/PLAW-118publ159.htm): position of Congress on the use of AI to support strategic deterrence <sup>[4](#legislation-note-4)</sup>

### Energy & Infrastructure

* (European Union, 2022) [Critical Entities Resilience Directive (2022/2557)](https://eur-lex.europa.eu/eli/dir/2022/2557/oj): resilience obligations for providers of essential services
* (European Union, 2024) [Network Code on Cybersecurity for Electricity (2024/1366)](https://eur-lex.europa.eu/eli/reg_del/2024/1366/oj): cybersecurity rules for cross-border electricity flows
* (European Union, 2022) [NIS2 Directive (2022/2555)](https://eur-lex.europa.eu/eli/dir/2022/2555/oj): cybersecurity risk management and incident reporting for essential and important entities
* (European Union, 2009) [Nuclear Safety Directive (2009/71/Euratom)](https://eur-lex.europa.eu/eli/dir/2009/71/oj): framework for the safety of nuclear installations

### Finance

* (European Union, 2022) [Digital Operational Resilience Act (2022/2554)](https://eur-lex.europa.eu/eli/reg/2022/2554/oj): ICT risk management, incident reporting and resilience testing for financial entities

### Maritime

* (IMO, 2026) `Non-binding` [International Code of Safety for Maritime Autonomous Surface Ships (MASS Code)](https://www.imo.org/en/mediacentre/meetingsummaries/pages/temporary-msc-111.aspx): safety code for autonomous and remotely operated ships <sup>[6](#legislation-note-6)</sup>

### Medical

* (European Union, 2017) [In Vitro Diagnostic Medical Devices Regulation (2017/746)](https://eur-lex.europa.eu/eli/reg/2017/746/oj): applies to AI-based diagnostic software, which the AI Act classes as high-risk when a notified body assessment is required
* (European Union, 2017) [Medical Device Regulation (2017/745)](https://eur-lex.europa.eu/eli/reg/2017/745/oj): applies to AI-based medical device software, which the AI Act classes as high-risk when a notified body assessment is required
* (United States, 2022) [21 U.S.C. §360e-4: Predetermined change control plans for devices](https://www.law.cornell.edu/uscode/text/21/360e-4): lets manufacturers make pre-authorised changes to approved devices, including AI models, without a new submission <sup>[5](#legislation-note-5)</sup>

### Rail

* (European Union, 2013) [Common Safety Method for Risk Evaluation and Assessment (402/2013)](https://eur-lex.europa.eu/eli/reg_impl/2013/402/oj): how significant changes to a railway system, including new technology, are risk-assessed
* (European Union, 2016) [Railway Safety Directive (2016/798)](https://eur-lex.europa.eu/eli/dir/2016/798/oj): safety management and certification requirements for railways

### Space

* (European Union, 2025) `Proposal` [EU Space Act](https://defence-industry-space.ec.europa.eu/eu-space-act_en): proposed rules on the safety, resilience and sustainability of space activities <sup>[7](#legislation-note-7)</sup>

#### Notes

1. <a id="legislation-note-1"></a>Promotional or framework law: sets policy and principles, with no penalties for non-compliance.
2. <a id="legislation-note-2"></a>Links to the UNECE announcement. The regulation applies only in countries that are party to the 1958 Agreement and choose to apply it.
3. <a id="legislation-note-3"></a>Links to an English translation with no legal force. The Korean text is authoritative.
4. <a id="legislation-note-4"></a>A "sense of Congress" provision, which is not legally binding.
5. <a id="legislation-note-5"></a>Links to Cornell LII's copy of the U.S. Code, which is not an official publication.
6. <a id="legislation-note-6"></a>In effect since July 2026 on a voluntary basis. A mandatory version is still being developed.
7. <a id="legislation-note-7"></a>Proposed by the European Commission in June 2025 and still under negotiation as of December 2026.

## <a id="patents"></a>💡 Patents

<small>[🔼 Back to top](#toc)</small>

* `US10809735B2`: [System and method for a framework of robust and safe reinforcement learning application in real world autonomous vehicle application](https://patents.google.com/patent/US10809735B2)
* `US10962972B2`: [Safety architecture for autonomous vehicles](https://patents.google.com/patent/US10962972B2/en)
* `US11644834B2`: [Systems and methods for safe and reliable autonomous vehicles](https://patents.google.com/patent/US11644834B2)

## <a id="roadmaps"></a>🛣️ Roadmaps

<small>[🔼 Back to top](#toc)</small>

* (CISA) [Roadmap for Artificial Intelligence](https://www.cisa.gov/ai): a whole-of-agency plan aligned with national AI strategy
* (EASA) [Artificial Intelligence Roadmap](https://www.easa.europa.eu/en/domains/research-innovation/ai): a human-centric approach to AI in aviation
* (FAA) [Roadmap for Artificial Intelligence Safety Assurance](https://www.faa.gov/aircraft/air_cert/step/roadmap_for_AI_safety_assurance)
* (RAILS) [Roadmaps for AI Integration in the Rail Sector](https://rails-project.eu/)

## <a id="reports"></a>📋 Reports

<small>[🔼 Back to top](#toc)</small>

* (AI Now Institute) [Fission for Algorithms: The Undermining of Nuclear Regulation in Service of AI](https://ainowinstitute.org/publications/fission-for-algorithms)
* (Air Street Capital) [State of AI Report 2024](https://www.stateof.ai/)
* (AVSI) [AFE 87 – Machine Learning](https://avsi.aero/projects/current-projects/cert-of-ml-systems/afe-87-machine-learning/)
* (CLTC) [The Flight to Safety-Critical AI: Lessons in AI Safety from the Aviation Industry](https://cltc.berkeley.edu/publication/new-report-the-flight-to-safety-critical-ai-lessons-in-ai-safety-from-the-aviation-industry/)
* (EASA, 2021) [First usable guidance for Level 1 machine learning applications](https://www.easa.europa.eu/en/easa-concept-paper-first-usable-guidance-level-1-machine-learning-applications-proposed-issue-01pdf)
* (EASA, 2023) [Formal Methods use for Learning Assurance (ForMuLA)](https://www.easa.europa.eu/sites/default/files/dfu/collins_easa_formal_methods_use_for_learning_assurance-formula_public_1.pdf)
* (EASA & Daedalean, 2024) [Concepts of Design Assurance for Neural Networks (CoDANN)](https://www.easa.europa.eu/en/document-library/general-publications/concepts-design-assurance-neural-networks-codann)
* (FLI) [AI Safety Index 2024](https://futureoflife.org/document/fli-ai-safety-index-2024/)
* (Google) [Responsible AI Progress Report 2025](https://ai.google/static/documents/ai-responsibility-update-published-february-2025.pdf)
* (Gov.UK) [International AI Safety Report 2025](https://www.gov.uk/government/publications/international-ai-safety-report-2025)
* (LangChain) [State of AI Agents](https://www.langchain.com/stateofaiagents)
* (McKinsey) [Superagency in the workplace: Empowering people to unlock AI's full potential](https://www.mckinsey.com/capabilities/mckinsey-digital/our-insights/superagency-in-the-workplace-empowering-people-to-unlock-ais-full-potential-at-work)
* (Microsoft) [Responsible AI Transparency Report 2024](https://www.microsoft.com/en-us/corporate-responsibility/responsible-ai-transparency-report)
* (NASA) [Examining Proposed Uses of LLMs to Produce or Assess Assurance Arguments](https://ntrs.nasa.gov/api/citations/20250001849/downloads/NASA-TM-20250001849.pdf)
* (National Academies) [Machine Learning for Safety-Critical Applications: Opportunities, Challenges, and a Research Agenda 2025](https://www.nationalacademies.org/publications/27970)
* (PwC) [US Responsible AI Survey](https://www.pwc.com/us/en/tech-effect/ai-analytics/responsible-ai-survey.html)
* (rosap) [Assurance of Machine Learning-Based Aerospace Systems: Towards an Overarching Properties-Driven Approach](https://rosap.ntl.bts.gov/view/dot/68923)

## <a id="standards"></a>📐 Standards

<small>[🔼 Back to top](#toc)</small>

### Generic

* [ANSI/UL 4600](https://users.ece.cmu.edu/~koopman/ul4600/index.html) > Standard for Evaluation of Autonomous Products
* [IEEE 7009-2024](https://standards.ieee.org/ieee/7009/7096/) > IEEE Standard for Fail-Safe Design of Autonomous and Semi-Autonomous Systems
* [ISO/IEC 23053:2022](https://www.iso.org/standard/74438.html) > Framework for Artificial Intelligence (AI) Systems Using Machine Learning (ML)
* [ISO/IEC 23894:2023](https://www.iso.org/standard/77304.html) > Information technology — Artificial intelligence — Guidance on risk management
* [ISO/IEC 38507:2022](https://www.iso.org/standard/56641.html) > Information technology — Governance of IT — Governance implications of the use of artificial intelligence by organizations
* [ISO/IEC 42001:2023](https://www.iso.org/standard/81230.html) > Information technology — Artificial intelligence — Management system
* [ISO/IEC JTC 1/SC 42](https://www.iso.org/committee/6794475/x/catalogue/) > Artificial intelligence
* [NIST AI 100-1](https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-ai-rmf-10) > Artificial Intelligence Risk Management Framework
* [SAE G-34](https://standardsworks.sae.org/standards-committees/g-34-artificial-intelligence-aviation) > Artificial Intelligence in Aviation

### Coding

* [`AUTOSAR`](https://www.autosar.org/fileadmin/standards/R18-10_R4.4.0_R1.5.0/AP/AUTOSAR_RS_CPP14Guidelines.pdf): guidelines for the use of the C++14 language in critical and safety-related systems
* [`BARR-C:2018`](https://barrgroup.com/sites/default/files/barr_c_coding_standard_2018.pdf): embedded C Coding standard
* ESCR Embedded System development Coding Reference Guide
  * [C Language Edition](https://abougouffa.github.io/awesome-coding-standards/escr-c-3.0.pdf)
  * [C++ Language Edition](https://abougouffa.github.io/awesome-coding-standards/escr-cpp-3.0.pdf)
* [`HIC++`](https://www.perforce.com/blog/qac/high-integrity-cpp-hicpp): High Integrity C++ coding standard v4.0
* [`JSF AV C++`](https://www.phaedsys.com/standards/JSFPP/index.html): Joint Strike Fighter Air Vehicle C++ Coding Standards
* [`JPL C`](https://yurichev.com/mirrors/C/JPL_Coding_Standard_C.pdf): JPL Institutional Coding Standard for the C programming language
* [`MISRA-C/2004`](https://github.com/sakura1083841400/MISRA-C/blob/main/MISRA%20C%202004.pdf): Guidelines for the use of the C language in critical systems
* [`MISRA-C/2012`](https://electrovolt.ir/wp-content/uploads/2022/09/MISRA-C_2012_-Guidelines-for-the-Use-of-the-C-Language-in-Critical-Systems-Motor-Industry-Research-Association-2013-2013.pdf): Guidelines for the use of the C language in critical systems
* [`MISRA-C++/2008`](https://misra.org.uk/): Guidelines for the use of the C++ language in critical systems
* [Rules for secure C software development](https://cyber.gouv.fr/en/publications/rules-secure-c-language-software-development): ANSSI guideline
* [`SEI CERT`](https://wiki.sei.cmu.edu/confluence/pages/viewpage.action?pageId=88046682): Rules for Developing Safe, Reliable, and Secure Systems

## <a id="tools"></a>🛠️ Tools

<small>[🔼 Back to top](#toc)</small>

### Adversarial Attacks

* [`bethgelab/foolbox`](https://github.com/bethgelab/foolbox): fast adversarial attacks to benchmark the robustness of ML models in PyTorch, TensorFlow and JAX
* [`Trusted-AI/adversarial-robustness-toolbox`](https://github.com/Trusted-AI/adversarial-robustness-toolbox): a Python library for ML security - evasion, poisoning, extraction, inference - red and blue teams

### Data Management

* [`cleanlab/cleanlab`](https://github.com/cleanlab/cleanlab): data-centric AI package for data quality and ML with messy, real-world data and labels.
* [`facebook/Ax`](https://github.com/facebook/Ax): an accessible, general-purpose platform for understanding, managing, deploying, and automating adaptive experiments
* [`great-expectations/great_expectations`](https://github.com/great-expectations/great_expectations): always know what to expect from your data
* [`iterative/dvc`](https://github.com/iterative/dvc): a command line tool and VS Code Extension to help you develop reproducible ML projects
* [`pydantic/pydantic`](https://github.com/pydantic/pydantic): data validation using Python type hints
* [`tensorflow/data-validation`](https://github.com/tensorflow/data-validation): a library for exploring and validating ML data
* [`unionai-oss/pandera`](https://github.com/unionai-oss/pandera): data validation for scientists, engineers, and analysts seeking correctness

### Model Evaluation

* [`confident-ai/deepeval`](https://github.com/confident-ai/deepeval): a simple-to-use, open-source LLM evaluation framework, for evaluating and testing LLM systems
* [`future-agi/ai-evaluation`](https://github.com/future-agi/ai-evaluation): an open-source LLM evaluation framework with 50+ metrics, LLM-as-Judge augmentation, and guardrail scanners (jailbreak, PII, prompt-injection); AutoEval pipelines with CI/CD support
* [`RobustBench/robustbench`](https://github.com/RobustBench/robustbench): a standardized adversarial robustness benchmark
* [`trust-ai/SafeBench`](https://github.com/trust-ai/SafeBench): a benchmark for evaluating Autonomous Vehicles in safety-critical scenarios

### Model Fairness & Privacy

* [`Dstack-TEE/dstack`](https://github.com/Dstack-TEE/dstack): TEE framework for private AI model deployment with hardware-level isolation using Intel TDX and NVIDIA Confidential Computing
* [`fairlearn/fairlearn`](https://github.com/fairlearn/fairlearn): a Python package to assess and improve fairness of ML models
* [`pytorch/opacus`](https://github.com/pytorch/opacus): a library that enables training PyTorch models with differential privacy
* [`tensorflow/privacy`](https://github.com/tensorflow/privacy): a library for training ML models with privacy for training data
* [`zama-ai/concrete-ml`](https://github.com/zama-ai/concrete-ml): a Privacy-Preserving Machine Learning (PPML) open-source set of tools built on top of Concrete by Zama

### Model Intepretability

* [`MAIF/shapash`](https://github.com/MAIF/shapash): user-friendly explainability and interpretability to develop reliable and transparent ML models
* [`pytorch/captum`](https://github.com/pytorch/captum): a model interpretability and understanding library for PyTorch
* [`SeldonIO/alibi`](https://github.com/SeldonIO/alibi): a library aimed at ML model inspection and interpretation

### Model Lifecycle

* [`aimhubio/aim`](https://github.com/aimhubio/aim): an easy-to-use and supercharged open-source experiment tracker
* [`comet-ml/opik`](https://github.com/comet-ml/opik): an open-source platform for evaluating, testing and monitoring LLM applications
* [`evidentlyai/evidently`](https://github.com/evidentlyai/evidently): an open-source ML and LLM observability framework
* [`IDSIA/sacred`](https://github.com/IDSIA/sacred): a tool to help you configure, organize, log and reproduce experiments
* [`mlflow/mlflow`](https://github.com/mlflow/mlflow): an open-source platform for the ML lifecycle
* [`wandb/wandfb`](https://github.com/wandb/wandb): a fully-featured AI developer platform

### Model Security

* [`azure/PyRIT`](https://github.com/Azure/PyRIT): risk identification tool to assess the security and safety issues of generative AI systems
* [`ffhibnese/Model-Inversion-Attack-ToolBox`](https://github.com/ffhibnese/Model-Inversion-Attack-ToolBox): a comprehensive toolbox for model inversion attacks and defenses
* [`nvidia/garak`](https://github.com/NVIDIA/garak): Generative AI red-teaming and assessment kit
* [`protectai/llm-guard`](https://github.com/protectai/llm-guard): a comprehensive tool designed to fortify the security of LLMs

### Model Testing & Validation

* [`deepchecks/deepchecks`](https://github.com/deepchecks/deepchecks): an open-source package for validating ML models and data
* [`explodinggradients/ragas`](https://github.com/explodinggradients/ragas): objective metrics, intelligent test generation, and data-driven insights for LLM apps
* [`pytorchfi/pytorchfi`](https://github.com/pytorchfi/pytorchfi): a runtime fault injection tool for PyTorch 🔥

### Oldies 🕰️

* [`pralab/secml`](https://github.com/pralab/secml): Python library for the security evaluation of Machine Learning algorithms

### Bleeding Edge ⚗️

> **Just a quick note** 📌 This section includes some promising, open-source tools we're currently testing and evaluating. We prioritize minimal, reliable, security-first, `prod`-ready tools with support for local deployment. **If you know better ones, feel free to reach out to one of the maintainers or open a pull request.**

* [`agno-agi/agno`](https://github.com/agno-agi/agno): a lightweight library for building multi-modal agents
* [`Arize-ai/phoenix`](https://github.com/Arize-ai/phoenix): an open-source AI observability platform designed for experimentation, evaluation, and troubleshooting
* [`BerriAI/litellm`](https://github.com/BerriAI/litellm): all LLM APIs using the OpenAI format [Bedrock, Huggingface, VertexAI, TogetherAI, Azure, OpenAI, Groq, &c.]
* [`browser-use/browser-use`](https://github.com/browser-use/browser-use): make websites accessible for AI agents
* [`Cinnamon/kotaemon`](https://github.com/Cinnamon/kotaemon): an open-source RAG-based tool for chatting with your documents
* [`ComposioHQ/composio`](https://github.com/ComposioHQ/composio): equip's your AI agents & LLMs with 100+ high-quality integrations via function calling
* [`deepset-ai/haystack`](https://github.com/deepset-ai/haystack): orchestration framework to build customizable, production-ready LLM applications
* [`dottxt-ai/outlines`](https://github.com/dottxt-ai/outlines): make LLMs speak the language of every application
* [`DS4SD/docling`](https://github.com/DS4SD/docling): get your documents ready for gen AI
* [`eth-sri/lmql`](https://github.com/eth-sri/lmql): a programming language for LLMs based on a superset of Python
* [`exo-explore/exo`](https://github.com/exo-explore/exo): run your own AI cluster at home with everyday devices 📱💻 🖥️⌚
* [`FlowiseAI/Flowise`](https://github.com/FlowiseAI/Flowise): drag & drop UI to build your customized LLM flow
* [`groq/groq-python`](https://github.com/groq/groq-python): the official Python library for the Groq API
* [`Giskard-AI/giskard`](https://github.com/Giskard-AI/giskard): control risks of performance, bias and security issues in AI systems
* [`guidance-ai/guidance`](https://github.com/guidance-ai/guidance): a guidance language for controlling large language models
* [`h2oai/h2o-llmstudio`](https://github.com/h2oai/h2o-llmstudio): a framework and no-code GUI for fine-tuning LLMs
* [`hiyouga/LLaMA-Factory`](https://github.com/hiyouga/LLaMA-Factory): unified efficient fine-tuning of 100+ LLMs and VLMs
* [`instructor-ai/instructor`](https://github.com/instructor-ai/instructor): the most popular Python library for working with structured outputs from LLMs
* [`ItzCrazyKns/Perplexica`](https://github.com/ItzCrazyKns/Perplexica): an AI-powered search engine and open source alternative to Perplexity AI
* [`keephq/keep`](https://github.com/keephq/keep): open-source AIOps and alert management platform
* [`khoj-ai/khoj`](https://github.com/khoj-ai/khoj): a self-hostable AI second brain
* [`langfuse/langfuse`](https://github.com/langfuse/langfuse): an open source LLM engineering platform with support for LLM observability, metrics, evals, prompt management, playground, datasets
* [`langgenius/dify`](https://github.com/langgenius/dify): an open-source LLM app development platform, which combines agentic AI workflow, RAG pipeline, agent capabilities, model management, observability features and more, letting you quickly go from prototype to production
* [`latitude-dev/latitude-llm`](https://github.com/latitude-dev/latitude-llm): open-source prompt engineering platform to build, evaluate, and refine your prompts with AI
* [`microsoft/data-formulator`](https://github.com/microsoft/data-formulator): transform data and create rich visualizations iteratively with AI 🪄
* [`microsoft/prompty`](https://github.com/microsoft/prompty): an asset class and format for LLM prompts designed to enhance observability, understandability, and portability for developers
* [`microsoft/robustlearn`](https://github.com/microsoft/robustlearn): a unified library for research on robust ML
* [`Mintplex-Labs/anything-llm`](https://github.com/Mintplex-Labs/anything-llm): all-in-one Desktop & Docker AI application with built-in RAG, AI agents, No-code agent builder, and more
* [`ollama/ollama`](https://github.com/ollama/ollama): get up and running with Llama 3.3, DeepSeek-R1, Phi-4, Gemma 2, and other large LMs
* [`promptfoo/promptfoo`](https://github.com/promptfoo/promptfoo): a developer-friendly local tool for testing LLM applications
* [`pydantic/pydantic-ai`](https://github.com/pydantic/pydantic-ai): agent framework / shim to use Pydantic with LLMs
* [`run-llama/llama_index`](https://github.com/run-llama/llama_index): the leading framework for building LLM-powered agents over your data
* [`ScrapeGraphAI/Scrapegraph-ai`](https://github.com/ScrapeGraphAI/Scrapegraph-ai): a web scraping python library that uses LLM and direct graph logic to create scraping pipelines for websites and local documents
* [`stanfordnlp/dspy`](https://github.com/stanfordnlp/dspy): the framework for programming - not prompting - language models
* [`topoteretes/cognee`](https://github.com/topoteretes/cognee): reliable LLM memory for AI applications and AI agents
* [`unitaryai/detoxify`](https://github.com/unitaryai/detoxify): trained models and code to predict toxic comments
* [`unslothai/unsloth`](https://github.com/unslothai/unsloth): finetune Llama 3.3, DeepSeek-R1 and reasoning LLMs 2x faster with 70% less memory! 🦥

## <a id="videos"></a>📺 Videos

<small>[🔼 Back to top](#toc)</small>

* (ESSS, 2024) [AI Revolution Transforming Safety-Critical Systems EXPLAINED!](https://www.youtube.com/watch?v=jD8vHgpm0Zw) with Raghavendra Bhat
* (IVA, 2023) [AI in Safety-Critical Systems](https://www.youtube.com/watch?v=KOEdRK69t9g)
* (MathWorks, 2023) [Understanding and Verifying Your AI Models](https://www.mathworks.com/videos/understanding-and-verifying-your-ai-models-1683545477107.html) with Lucas García
* (MathWorks, 2024a) [Incorporating Machine Learning Models into Safety-Critical Systems](https://www.mathworks.com/videos/incorporating-machine-learning-models-into-safety-critical-systems-1711734247499.html) with Lucas García
  - Slides available [here](https://content.mathworks.com/viewer/65762b5e4b6cb089fea1a04a)
  - (NeurIPS, 2023) [From Theory to Practice: Incorporating ML Models into Safety-Critical Systems](https://neurips.cc/virtual/2023/expo-talk-panel/78251) // older version
* (MathWorks, 2024b) [AI Verification & Validation: Trends, Applications, and Challenges](https://neurips.cc/virtual/2024/expo-talk-panel/100351)
* (MathWorks, 2025) [Engineering Resilient Industrial Systems: AI and Cybersecurity](https://www.mathworks.com/videos/engineering-resilient-industrial-systems-ai-and-cybersecurity-1759173980920.html) with Lucas García, Martin Becker and Rares Curatu
* (MathWorks & Collins Aerospace, 2025) [Ensuring Machine Learning Generalization in Avionics Using Formal Methods
](https://www.mathworks.com/videos/ensuring-machine-learning-generalization-in-avionics-using-formal-methods-1762251892095.html) with Arthur Clavière
* (Microsoft Developer, 2024) [How Microsoft Approaches AI Red Teaming](https://www.youtube.com/watch?v=zFRn_RMSPI4) with Tori Westerhoff and Pete Bryan
* (MLOps Community, 2025) [Robustness, Detectability, and Data Privacy in AI](https://home.mlops.community/public/videos/robustness-detectability-and-data-privacy-in-ai) with Vinu Sadasivan and Demetrios Brinkmann
* (NeurIPS, 2024) [AI Verification & Validation: Trends, Applications, and Challenges](https://slideslive.com/39031402/ai-verification-validation-trends-applications-and-challenges) with Lucas García
* (RCLW02, 2025) [Calibrating Data-Driven Predictions for Safety-Critical Systems](https://www.youtube.com/watch?v=Zg69TTMd1FE) by Carla Ferreira
* (SafeExplain, 2024) [Explainable AI for systems with functional safety requirements](https://www.youtube.com/watch?v=rJPbqjbN8QQ)
* (Simons Institute, 2022) [Learning to Control Safety-Critical Systems](https://www.youtube.com/watch?v=Jpw1JeZBu8M) with Adam Wierman
* (Stanford, 2022) [Stanford Seminar - Challenges in AI Safety: A Perspective from an Autonomous Driving Company](https://www.youtube.com/watch?v=N5ts_HdOLMU)
* (Stanford, 2024) [Best of - AI and safety critical systems](https://www.youtube.com/watch?v=t5NN0ilvcIk)
* (valgrAI, 2024) [Integrating machine learning into safety-critical systems](https://www.youtube.com/watch?v=HSxwnuxaCoo) with Thomas Dietterich
  - Slides available [here](https://www.dropbox.com/scl/fi/b9grmh0rtyxx7tb28mw11/Tom-Dietterch-ml-for-safety-engineering-v1.pdf?rlkey=odd8wnzvhsssb0gqmdk9tk40x&e=1&dl=0)
  - [Can We Make Machine Learning Safe For Safety-Critical Systems? (Tom Dietterich @ASU SCAI)](https://www.youtube.com/watch?v=mXi2VQao46A)

## <a id="whitepapers"></a>📄 Whitepapers

<small>[🔼 Back to top](#toc)</small>

* (Alan Turing Institute) [Defence AI Assurance: Identifying Promising Practice and A System Card Template for Defence](https://www.turing.ac.uk/news/publications/defence-ai-assurance-identifying-promising-practice-and-system-card-template)
* (Fraunhofer) [Dependable AI: How to use Artificial Intelligence even in critical applications?](https://www.iese.fraunhofer.de/en/services/dependable-ai.html)
* (IET) [The Application of Artificial Intelligence in Functional Safety](https://electrical.theiet.org/guidance-and-codes-of-practice/publications-by-category/artificial-intelligence/the-application-of-artificial-intelligence-in-functional-safety/)
* (MathWorks) [Verify an Airborne Deep Learning System](https://www.mathworks.com/help/deeplearning/ug/verify-an-airborne-deep-learning-system.html)
* (Parasoft) [How to Ensure Safe & Secure Software for AI/ML-Driven Embedded Systems](https://www.parasoft.com/white-paper/ensure-safety-ai-embedded-systems)
* (Thales) [The Challenges of using AI in Critical Systems](https://www.thalesgroup.com/en/worldwide/group/magazine/challenges-using-ai-critical-systems)

## <a id="working-groups"></a>👷🏼 Working Groups

<small>[🔼 Back to top](#toc)</small>

* (CWE) [Artificial Intelligence WG](https://cwe.mitre.org/community/working_groups.html)
* (EUROCAE) [WG-114 / Artificial Intelligence](https://www.eurocae.net/working-group/wg-114)
* (Linux Foundation) [ONNX Safety-Related Profile](https://github.com/ericjenn/working-groups/tree/ericjenn-srpwg-wg1/safety-related-profile)
* (SCSS) [Safety of AI / Autonomous Systems Working Group](https://scsc.uk/index.php/working-groups/joomla-core-user-profile/autonomous-systems)

## <a id="miscellaneous"></a>👾 Miscellaneous

<small>[🔼 Back to top](#toc)</small>

* [AI Incident Database](https://incidentdatabase.ai/): dedicated to indexing the collective history of harms or near harms realized in the real world by the deployment of AI systems
* [AI Safety](https://www.aisafety.com/): the hub for AI safety resources
* [AI Safety Landscape](https://futureoflife.org/landscape/): AI safety research agendas
* [AI Safety Quest](https://aisafety.quest/): designed to help new people more easily navigate the AI Safety ecosystem, connect with like-minded people and find projects that are a good fit for their skills
* [AI Safety Support](https://www.aisafetysupport.org/home): a community-building project working to reduce the likelihood of existential risk from AI by providing resources, networking opportunities and support to early career, independent and transitioning researchers
* [AI Safety Atlas](https://ai-safety-atlas.com/): the central repository of AI Safety research, distilled into clear, interconnected and actionable knowledge
* [AI Snake Oil](https://www.aisnakeoil.com/): debunking hype about AI's capabilities and transformative effects
* [DARPA's Assured Autonomy Tools Portal](https://assured-autonomy.org/)
* [Avid](https://avidml.org/): AI vulnerability database, an open-source, extensible knowledge base of AI failures
* [Awful AI](https://github.com/daviddao/awful-ai), a collection of scary AI use cases
* [CO/AI](https://getcoai.com/): actionable resources & strategies for the AI era
* [Data Cards Playbook](https://sites.research.google/datacardsplaybook/): a toolkit for transparency in AI dataset documentation
* [DHS AI](https://www.dhs.gov/ai): guidance on responsible adoption of GenAI in homeland security, including pilot programs insights, safety measures, and use cases
* [ECSS's Space engineering – Machine learning qualification handbook](https://ecss.nl/home/public-review-of-ecss-e-hb-40-02a-dir1-space-engineering-machine-learning-qualification-handbook-due-date-8-september-2023/)
* [Google's Responsible Generative AI Toolkit](https://ai.google.dev/responsible)
* [Hacker News on The Best Language for Safety-Critical Software](https://news.ycombinator.com/item?id=3943556)
* [MITRE ATLAS](https://atlas.mitre.org/): navigate threats to AI systems through real-world insights
* [ML Safety](https://www.mlsafety.org/): the ML research community focused on reducing risks from AI systems
* [MLSecOps](https://mlsecops.com/) by Protect AI
* [Orca AI Incident Archive](https://github.com/Continuum-AI-Corp/Orca-AI-Incident-Archive): open database of real-world AI agent security incidents, each record backed by a primary source and flagged for whether harm actually occurred or was only demonstrated
* [OWASP's Top 10 LLM Applications & Generative AI](https://genai.owasp.org/)
* [Paul Niquette's Software Does Not Fail essay](https://web.archive.org/web/20251213015838/http://www.niquette.com/paul/issue/softwr02.htm)
* [RobustML](https://robust-ml.github.io/): community-run hub for learning about robust ML
* [Safety Architectures for AI Systems](https://www.iks.fraunhofer.de/en/services/safety-architectures-ai.html): part of the [Fraunhofer IKS services](https://www.iks.fraunhofer.de/en/services.html) landing page
* [SEBoK Verification and Validation of Systems in Which AI is a Key Element](https://sebokwiki.org/wiki/Verification_and_Validation_of_Systems_in_Which_AI_is_a_Key_Element)
* [StackOverflow discussion on Python coding standards for Safety Critical applications](https://stackoverflow.com/questions/69673807/python-coding-standard-for-safety-critical-applications)
* The gospel of Trustworthy AI according to
  * [Deloitte](https://www2.deloitte.com/us/en/pages/deloitte-analytics/solutions/ethics-of-ai-framework.html)
  * [IBM](https://research.ibm.com/topics/trustworthy-ai)
  * [Microsoft](https://blogs.microsoft.com/blog/2024/09/24/microsoft-trustworthy-ai-unlocking-human-potential-starts-with-trust/)
  * [NIST](https://www.nist.gov/trustworthy-and-responsible-ai)
  * [NVIDIA](https://www.nvidia.com/en-us/ai-data-science/trustworthy-ai/)

## <a id="meta"></a>🏁 Meta

<small>[🔼 Back to top](#toc)</small>

* [safety-critical-systems](https://github.com/topics/safety-critical-systems) GitHub topic
* [Awesome LLM Apps](https://github.com/Shubhamsaboo/awesome-llm-apps): a collection of awesome LLM apps with AI Agents and RAG using OpenAI, Anthropic, Gemini and opensource models
* [Awesome Python Data Science](https://github.com/krzjoa/awesome-python-data-science): (probably) the best curated list of data science software in Python
* [Awesome MLOps](https://github.com/kelvins/awesome-mlops): a curated list of awesome MLOps tools
* [Awesome Production ML](https://github.com/EthicalML/awesome-production-machine-learning): a curated list of awesome open source libraries that will help you deploy, monitor, version, scale, and secure your production machine learning
* [Awesome Prompt Hacking](https://github.com/PromptLabs/Prompt-Hacking-Resources): an awesome list of curated resources on prompt hacking and AI safety
* [Awesome Trustworthy AI](https://github.com/MinghuiChen43/awesome-trustworthy-deep-learning): list covering different topics in emerging research areas including but not limited to out-of-distribution generalization, adversarial examples, backdoor attack, model inversion attack, machine unlearning, &c.
* [Awesome Responsible AI](https://github.com/AthenaCore/AwesomeResponsibleAI): a curated list of awesome academic research, books, code of ethics, courses, data sets, frameworks, institutes, maturity models, newsletters, principles, podcasts, reports, tools, regulations and standards related to Responsible, Trustworthy, and Human-Centered AI
* [Awesome Safety Critical](https://github.com/stanislaw/awesome-safety-critical): a list of resources about programming practices for writing safety-critical software
* [Common Weakness Enumeration](https://cwe.mitre.org): discover AI common weaknesses such as improper validation of generative AI output
* [FDA Draft Guidance on AI](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/artificial-intelligence-enabled-device-software-functions-lifecycle-management-and-marketing): regulatory draft guidance from the US Food & Drug Association, which regulates the development and marketing of Medical Devices in the US (open for comments until April 7th 2025)

## Contributions

<small>[🔼 Back to top](#toc)</small>

📣 **We're actively looking for maintainers and contributors!**

AI is a rapidly developing field and we are extremely open to contributions, whether it be in the form of [issues](https://github.com/JGalego/awesome-safety-critical-ai/issues), [pull requests](https://github.com/JGalego/awesome-safety-critical-ai/pulls) or [discussions](https://github.com/JGalego/awesome-safety-critical-ai/discussions).

For detailed information on how to contribute, please read our **guidelines**.

[![contributors](https://contrib.rocks/image?repo=JGalego/awesome-safety-critical-ai)](https://github.com/JGalego/awesome-safety-critical-ai/graphs/contributors)

## Citation

<small>[🔼 Back to top](#toc)</small>

If you found this repository helpful, please consider citing it using the following:

```bibtex
@misc{Galego_Awesome_Safety-Critical_AI,
  author = {Galego, João and Reis Nunes, Pedro and França, Fernando and Roque, Miguel and Almeida, Tiago and Garrido, Carlos},
  title = {Awesome Safety-Critical AI},
  year = {2025},
  url = {https://github.com/JGalego/awesome-safety-critical-ai},
  license = {MIT}
}
```

<!-- Footer -->

<div id="particles-js"></div>
