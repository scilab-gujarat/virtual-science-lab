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
├── index.html                  # Institutional homepage & department overview
├── about.html                  # Mission, lab manual methodology, curriculum & PhET attribution
├── physics.html                # Physics Lab index (English — 11 practicals)
├── physics_gu.html             # Physics Lab index (Gujarati — 11 practicals)
├── chemistry.html              # Chemistry Lab index (4 practicals)
├── biology.html                # Biology Lab index (3 practicals)
├── [Physics EN practicals]     # light.html, reflection.html, refraction.html, newton_disc.html,
│                               # archimedes_mirror.html, conductors_insulators.html, electromagnet.html,
│                               # magnetic_effect.html, electric_bell.html, railway_signal.html, heat_transfer.html
├── [Physics GU practicals]     # light_gu.html, mirror_water_gu.html, refraction_gu.html, newton_disc_gu.html,
│                               # archimedes_mirror_gu.html, conductors_insulators_gu.html, electromagnet_gu.html,
│                               # magnetic_effect_gu.html, electric_bell_gu.html, railway_signal_gu.html, heat_transfer_gu.html
├── [Chemistry practicals]      # acid_base.html, ph_scale.html, states_of_matter.html, balancing_equations.html
├── [Biology practicals]        # natural_selection.html, neuron.html, gene_expression.html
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
