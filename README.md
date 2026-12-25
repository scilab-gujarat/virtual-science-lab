# Virtual Science Laboratory

An open, bilingual educational web portal providing structured virtual science practicals for school students (**Standards 6–10**, aligned with **NCERT** and **GSEB** curricula).

Live site: https://nikhilpatel9725-cyber.github.io/virtual-science-lab/

## Project Structure

```text
virtual-science-lab/
├── assets/
│   ├── css/style.css           # Unified academic design system & print worksheet styles
│   ├── js/main.js              # Navigation toggle, search/filter, TOC scroll-spy, fullscreen, print
│   └── favicon.svg             # Vector laboratory crest icon
├── index.html                  # Institutional homepage (Standards 6–10, departments, methodology)
├── standards.html              # Complete Standards 6–10 curriculum matrix (Physics, Chemistry, Biology)
├── std6.html .. std10.html     # Dedicated standard-wise lab hubs grouped by Physics, Chemistry & Biology
├── about.html                  # Mission, lab manual methodology, curriculum & PhET attribution
├── physics.html                # Physics Lab index (English — 13 practicals)
├── physics_gu.html             # Physics Lab index (Gujarati — 11 practicals)
├── chemistry.html              # Chemistry Lab index (6 practicals)
├── biology.html                # Biology Lab index (5 practicals)
├── [Physics EN practicals]     # 13 manuals (Optics, Electricity & Magnetism, Thermal, Motion & Time)
├── [Physics GU practicals]     # 11 manuals (full bilingual parity for core Physics practicals)
├── [Chemistry practicals]      # 6 manuals (Acids/Bases, pH, Solutions, States, Atom, Equations)
├── [Biology practicals]        # 5 manuals (Diffusion, Greenhouse Effect, Natural Selection, Neuron, Gene)
└── style.css                   # Backwards-compatibility shim importing assets/css/style.css
```

## Academic Standardisation

Every practical manual page follows a consistent 10-section academic format:
1. Aim / Objective
2. Learning Outcomes
3. Apparatus & Requirements
4. Theory & Scientific Principle (with formula callouts)
5. Procedure
6. Interactive Virtual Simulation (PhET HTML5 with fullscreen & direct link controls)
7. Observation Table
8. Result & Conclusion
9. Safety Precautions
10. Viva-Voce & Self-Check Questions (collapsible answers)

All practical manuals also include a print stylesheet (`@media print`) so teachers and students can print clean lab worksheets directly from the browser.

## Attribution

Interactive simulations are provided by [PhET Interactive Simulations](https://phet.colorado.edu/), University of Colorado Boulder, licensed under CC-BY 4.0.

## Contact

**Nikhil Patel** — Gujarat, India  
Email: nikhilpatel.9725@gmail.com
