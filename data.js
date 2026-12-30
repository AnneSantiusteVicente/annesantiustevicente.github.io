const domains = [
  {
    "id": "vehicle",
    "label": "Automotive engineering & motorsport",
    "short": "Automotive & motorsport",
    "description": "Vehicle dynamics, powertrain control, performance and motorsport operations."
  },
  {
    "id": "design",
    "label": "Materials, structures & manufacturing",
    "short": "Materials & manufacturing",
    "description": "Safety-related component design, material selection and production constraints."
  },
  {
    "id": "fluids",
    "label": "Aerodynamics, fluids & experimental mechanics",
    "short": "Fluids & experimental testing",
    "description": "Computational fluid mechanics, numerical modelling, controlled experiments and analysis of physical systems."
  },
  {
    "id": "energy",
    "label": "Energy & sustainable engineering",
    "short": "Energy & sustainability",
    "description": "Energy recovery, renewable-energy concepts and environmental assessment."
  },
  {
    "id": "research",
    "label": "Scientific research & development",
    "short": "Research & development",
    "description": "Scientific investigation and future research development."
  }
];

const work = [
  {
    "id": "suspension",
    "group": "Cranfield",
    "title": "Suspension arm design & optimisation",
    "year": "November 2026",
    "type": "Vehicle dynamics & structural optimisation",
    "image": "susp-topology",
    "imageAlt": "Optimised double-wishbone suspension assembly from the structural analysis",
    "summary": "A double-wishbone suspension assembly was optimised using load-path analysis, material screening, FEA and fatigue assessment. The trade-off between mass and structural performance was evaluated.",
    "tags": [
      "CATIA V5",
      "HyperMesh",
      "Load path analysis",
      "Topology optimisation",
      "Fatigue analysis"
    ],
    "details": [
      [
        "Engineering brief",
        "The project focused on minimising the mass of a double-wishbone suspension assembly while maintaining structural performance under representative wheel loads. The upper arm was treated primarily as an axial load-bearing component and the lower arm as a bending-loaded component, so different material performance indices were considered for each."
      ],
      [
        "Material screening and ranking",
        "Ceramics, CFRP and metallic alloys were screened using Ashby charts. TOPSIS was then applied to compare specific stiffness and strength, fatigue resistance, corrosion, fracture toughness, manufacturing feasibility, cost and embodied energy. The ranking favoured steel for the upper arm and CFRP followed by steel for the lower arm."
      ],
      [
        "Selected material",
        "AISI 4340 steel, quenched and tempered at 540°C, was selected for the finite-element study: Young’s modulus 205 GPa, density 7,900 kg/m³, yield strength 965 MPa and Poisson’s ratio 0.29. The comparison with Al 6082-T6 and Ti-6Al-4V highlighted the trade-off between steel’s fatigue performance, titanium’s corrosion resistance and toughness, and aluminium’s low density."
      ],
      [
        "Static analysis and topology optimisation",
        "The initial and topology-optimised geometries of the double-wishbone assembly were compared using displacement and von Mises stress contours. The mass-minimisation exercise reported a 71.9% reduction relative to the initial design. The material distribution retained the structural paths needed to transfer loads between the knuckle and the chassis mounting points."
      ],
      [
        "Load path analysis",
        "Vertical, longitudinal and lateral wheel forces were investigated using free-body diagrams to identify reactions and bending moments. Cross-sectional area, shear and the bending relation σ = My/I were considered to explain why the optimised arms retained material where bending and load transfer were most significant."
      ],
      [
        "Fatigue and failure assessment",
        "The fatigue-life distribution was assessed using S–N curves and a WLTC-based loading history. The reported fatigue-life prediction is 5.8 × 10⁷ WLTC cycles under the model assumptions. Stress contours were examined to identify potential failure and buckling-sensitive regions."
      ],
      [
        "Buckling assessment",
        "No buckling was predicted under the assessed loading conditions. The reported failure-mode assessment indicated that, if the compressive load were increased to instability, inelastic buckling would govern before the nominal yield load or the ideal elastic Euler buckling load was reached. The appropriate intermediate-column criterion is the Johnson parabolic equation: σ<sub>cr</sub> = σ<sub>y</sub> [1 − σ<sub>y</sub> (KL/r)² / (4π²E)], where σ<sub>cr</sub> is the critical nominal compressive stress, σ<sub>y</sub> is the compressive yield stress, E is Young’s modulus, K is the effective-length factor, L is the column length and r is the radius of gyration. The criterion applies within its inelastic slenderness range; the numerical buckling margin is not reported here."
      ],
      [
        "Engineering interpretation",
        "These are computational estimates, not measured component performance. The large predicted weight reduction demonstrates the potential of topology optimisation, but manufacturability, joint behaviour, load-spectrum realism, fatigue assumptions and component testing would need to be verified before an actual suspension arm could be produced."
      ]
    ],
    "gallery": [
      [
        "susp-static-upper",
        "Initial design: displacement magnitude from static analysis"
      ],
      [
        "susp-static-lower",
        "Initial design: von Mises stress distribution"
      ],
      [
        "susp-stress-upper",
        "Optimised design: displacement magnitude"
      ],
      [
        "susp-stress-lower",
        "Optimised design: von Mises stress distribution"
      ],
      [
        "susp-load-path",
        "Load path analysis: cross-sections, shear stress, vertical force and lateral/longitudinal force diagrams for the suspension arms"
      ],
      [
        "susp-fatigue-curve",
        "S–N curves used in the fatigue assessment"
      ],
      [
        "susp-fatigue",
        "Computed fatigue-life contours"
      ],
      [
        "susp-buckling",
        "Compressive principal-stress results used in the buckling assessment"
      ]
    ],
    "metrics": [
      [
        "71.9%",
        "Reported simulated mass reduction"
      ],
      [
        "965 MPa",
        "Selected steel yield strength"
      ],
      [
        "5.8 × 10⁷",
        "Predicted WLTC cycles"
      ]
    ],
    "context": "Cranfield University · Design study",
    "proof": 0,
    "domain": "vehicle",
    "sources": [
      [
        "Stanford University — column buckling and Johnson formula",
        "https://web.stanford.edu/class/me111/handouts/lecture_13.pdf#page=5"
      ]
    ]
  },
  {
    "id": "control",
    "group": "Cranfield",
    "title": "Automotive control & simulation",
    "year": "October 2026",
    "type": "Control systems",
    "image": "ctrl-motor",
    "imageAlt": "Simulink block diagram of the DC motor model with back EMF",
    "summary": "A DC motor and range-extender powertrain were modelled in MATLAB/Simulink. Control strategies were assessed against performance requirements, and a state observer was designed.",
    "tags": [
      "MATLAB",
      "Simulink",
      "Loop shaping",
      "PID",
      "State estimation"
    ],
    "details": [
      [
        "Objective and scope",
        "This study combined electromechanical system modelling, linearisation, frequency-domain control, PID tuning and state estimation. The aim was to explain the physical response of a permanent-magnet DC motor, then improve engine-speed tracking in an internal-combustion range-extender model."
      ],
      [
        "DC motor: physical model",
        "The electrical and rotational equations were derived for a motor with armature resistance 0.12 Ω, inductance 1.2 mH, motor constant 0.2 and inertia 0.25 kg·m². Simulink models with and without back EMF were implemented, the equations were transformed into a transfer function, and two real negative poles (−98.65 and −1.35 s⁻¹) were calculated, consistent with an overdamped stable speed response."
      ],
      [
        "DC motor: simulation results",
        "A 48 V step produced an approximate initial current peak of 382 A with back EMF and 400 A without it. At 28 V, the corresponding peaks were 223 A and 233 A. With back EMF the current subsequently decreased as speed rose; without it, the simulated current remained high. This illustrates the importance of accounting for electromechanical coupling and inrush current."
      ],
      [
        "Range extender: plant modelling",
        "The nonlinear throttle elements, engine load disturbances and sensor noise were identified, and a four-state model of engine speed, throttle position, actuator position and actuator speed was defined. MATLAB trimming produced an equilibrium of 2,500 rpm with a throttle demand of 0.6644. Linearisation gave a local fourth-order model whose response was compared against the original nonlinear plant."
      ],
      [
        "Loop-shaping feedback controller",
        "A feedback controller with PI action, phase lead and high-frequency roll-off was designed using the linearised plant. The design targeted a 450 rpm or greater response to a 500 rpm step within 2 s, less than 2% peak overshoot, and a phase margin of at least 60°. The simulated response reached at least 90% by 2 s, had approximately 2% overshoot and achieved a phase margin of 66.7° and gain margin of 15.1 dB. The stability assessment included Bode, Nyquist and closed-loop pole analysis."
      ],
      [
        "Comparison with PID control",
        "The PID transfer function was derived and its proportional, integral and derivative actions were tuned. The PID met the principal response-speed, overshoot and stability targets, but the combined-condition RMS engine-speed error was 29.38 rpm, exceeding the 25 rpm requirement. Loop shaping achieved 24.62 rpm, meeting the requirement and reducing RMS error by approximately 16.2% relative to PID. Neither controller met the 0.025 peak-to-peak throttle-noise target with both disturbance and sensor noise enabled (0.054 for PID and 0.084 for loop shaping). With disturbance disabled, the values reduced to 0.022 and 0.0048 respectively."
      ],
      [
        "Validity of the linear model",
        "Linear and nonlinear steady-state responses were compared over a range of speed demands. Using a 10% relative-error threshold, the loop-shaping linear approximation was acceptable for additional demands of roughly 950 rpm and the PID case for roughly 960 rpm. Small step demands could be masked by load disturbances, illustrating why stability and performance near the operating point do not guarantee accuracy everywhere."
      ],
      [
        "State observer",
        "A Luenberger-type observer was designed using pole placement, with its poles approximately ten times faster in real-part magnitude than the plant poles. In Simulink, the observer estimated all four state variables using throttle demand and measured engine speed. Engine speed was the best-estimated state, with 10.46 rpm RMS error; actuator speed had a much larger RMS error of approximately 72 rad/s."
      ],
      [
        "Conclusion",
        "The simulation comparison identified the loop-shaped controller as the stronger candidate for the specified disturbance rejection. All results came from simulation. The comparison demonstrates the practical compromises between fast tracking, robustness to load disturbances, measurement-noise sensitivity and state estimation, with additional derivative filtering as a possible next step."
      ]
    ],
    "gallery": [
      [
        "ctrl-current",
        "Simulated motor current with and without back EMF at a 48 V step"
      ],
      [
        "ctrl-loop",
        "Feedback controller implementation within the range-extender model"
      ],
      [
        "ctrl-bode",
        "Loop-shaping Bode diagrams, stability margins and step response"
      ],
      [
        "ctrl-speed",
        "Range-extender speed response with load disturbance"
      ],
      [
        "ctrl-speed-clean",
        "Loop-shaped controller: engine-speed tracking in the simulation without load disturbance"
      ],
      [
        "ctrl-pid",
        "PID controller Bode plots and step response"
      ],
      [
        "ctrl-pid-speed",
        "PID-controlled engine speed versus demand with load disturbance"
      ],
      [
        "ctrl-observer",
        "State observer implemented in Simulink"
      ],
      [
        "ctrl-observer-speed",
        "Estimated and simulated plant engine speeds"
      ]
    ],
    "metrics": [
      [
        "66.7°",
        "Simulated loop-shaping phase margin (target ≥ 60°)"
      ],
      [
        "24.62 rpm",
        "Loop-shaping RMS error (target &lt; 25 rpm; PID: 29.38 rpm)"
      ],
      [
        "10.46 rpm",
        "Observer engine-speed RMS estimation error (simulation)"
      ]
    ],
    "imageCredit": "Simulink DC motor model, showing the electromechanical feedback loop including back EMF.",
    "context": "Cranfield University · Simulation study",
    "proof": 0,
    "domain": "vehicle"
  },
  {
    "id": "ace",
    "title": "Automotive project leadership & industry engagement",
    "sub": "President · ISAE-ENSMA Automobile Club (ACE)",
    "image": "conference-poster",
    "summary": "ACE presidency from May 2025 to May 2026 included coordination of the 500 Ferraris Against Cancer volunteer programme through an ISAE-ENSMA–ACO partnership, paddock volunteering and organisation of a motorsport conference.",
    "details": [
      [
        "Presidency and leadership",
        "The presidency of the ISAE-ENSMA Automobile Club ran from May 2025 to May 2026. Responsibilities included coordination of club activities, motorsport events and engagement with industry professionals."
      ],
      [
        "500 Ferraris Against Cancer — volunteer coordination",
        "As part of the partnership between ISAE-ENSMA and the ACO, the organisation and coordination of volunteers from the school for the 500 Ferraris Against Cancer event were undertaken through ACE. The ACE president also participated directly as a paddock volunteer."
      ],
      [
        "Motorsport conference — December 2025",
        "A conference with senior motorsport professionals was organised and coordinated, including speaker relations and networking opportunities. The event included Thomas Bouché, Head of Aerodynamic Performance at Scuderia Ferrari."
      ],
      [
        "Leadership and coordination",
        "The presidency required team leadership, event planning, volunteer coordination and communication with both industry professionals and members of the club."
      ]
    ],
    "tags": [
      "Team leadership",
      "Volunteer coordination",
      "Event organisation",
      "Motorsport networking"
    ],
    "context": "ISAE-ENSMA Automobile Club (ACE) · President",
    "year": "May 2025 – May 2026",
    "domain": "vehicle"
  },
  {
    "id": "ferrari",
    "title": "500 Ferraris Against Cancer",
    "sub": "Volunteer · Circuit du Val de Vienne, France",
    "year": "May 2025",
    "image": "ferrari-3",
    "summary": "Vehicle movements and paddock organisation were coordinated alongside event staff at the 31st edition of the motorsport charity event, helping maintain orderly circulation.",
    "tags": [
      "Paddock operations",
      "Event coordination",
      "Teamwork"
    ],
    "details": [
      [
        "Paddock responsibilities",
        "Vehicles were guided into designated parking areas in the paddock to support orderly and efficient circulation. Coordination with event staff helped maintain smooth vehicle movements before and after track sessions and parades."
      ],
      [
        "Motorsport with a purpose",
        "Organised by Sport et Collection at the Circuit du Val de Vienne, the event supports cancer research at Poitiers University Hospital (CHU de Poitiers). The hospital reported that the 2025 edition raised €650,000 for four research projects."
      ],
      [
        "Operational insight",
        "The event demonstrated the teamwork, communication and organisation required to deliver a large-scale track event, as well as how the motorsport community can support a meaningful charitable cause."
      ]
    ],
    "gallery": [
      [
        "ferrari-4",
        "Cars in the paddock"
      ],
      [
        "ferrari-1",
        "Event atmosphere"
      ],
      [
        "ferrari-2",
        "The pit lane"
      ],
      [
        "ferrari-5",
        "Trackside at the event"
      ],
      [
        "ferrari-trackside",
        "Watching the action trackside at the 500 Ferraris Against Cancer event"
      ]
    ],
    "metrics": [
      [
        "€650,000",
        "Total 2025 event donation to cancer research"
      ],
      [
        "31st",
        "Edition of the charity event"
      ]
    ],
    "sources": [
      [
        "CHU de Poitiers — 2025 charity donation",
        "https://www.chu-poitiers.fr/un-don-record-pour-la-recherche-contre-le-cancer/"
      ],
      [
        "CHU de Poitiers — 31st edition",
        "https://www.chu-poitiers.fr/500-ferrari-contre-le-cancer-la-31e-edition-placee-sous-le-signe-de-lespoir-et-de-la-recherche-au-chu-de-poitiers/"
      ]
    ],
    "context": "Circuit du Val de Vienne · Volunteer",
    "proof": 1,
    "domain": "vehicle"
  },
  {
    "id": "marshal",
    "title": "Volunteer track marshal certification",
    "sub": "Motorsport volunteering",
    "tone": "marshal",
    "status": "Planned · Certification to be confirmed",
    "summary": "Intended development in trackside safety and volunteer marshalling. Training, certification and practical experience have not yet been confirmed.",
    "details": [
      [
        "Next steps",
        "Certification details, issuing organisation and dates will be added when confirmed."
      ]
    ],
    "context": "Motorsport · Planned certification",
    "domain": "vehicle"
  },
  {
    "id": "materials",
    "group": "Cranfield",
    "title": "Lightweight side-impact beam design",
    "year": "November 2026",
    "type": "Materials engineering",
    "image": "materials-bars",
    "imageAlt": "Reference photograph of the Volvo XC90 side-impact beams from the assignment",
    "summary": "A CFRP alternative to the Volvo XC90 boron-steel anti-intrusion beam was evaluated against structural, manufacturing and environmental criteria. An integration concept and validation needs were identified.",
    "tags": [
      "Ashby charts",
      "SAW / TOPSIS",
      "CFRP",
      "Manufacturing"
    ],
    "details": [
      [
        "Component and target vehicle",
        "The Volvo XC90 side-impact anti-intrusion beam was selected as a case study. It sits within the door structure and transfers impact loads towards the surrounding body. Hot-stamped 22MnB5 boron steel was assumed as a reference and the potential to reduce beam mass without sacrificing bending stiffness, strength or safety-related material properties was investigated."
      ],
      [
        "Analytical sizing model",
        "The beam was represented as a thin-walled cylindrical tube of fixed length and external diameter, clamped at both ends and subjected to a concentrated central load. Since beam mass scales with wall thickness and density, maintaining the reference stiffness and limiting stress leads to screening by specific modulus E/ρ and specific strength σ/ρ. The required thickness was set by whichever constraint was more restrictive."
      ],
      [
        "Multi-criteria decision process",
        "Ashby charts and technical data cross-checked against Granta EduPack were used to compare nine alternative candidates with the boron-steel reference, including CFRP, GFRP, aluminium, titanium, magnesium, steel, wood, glass and nickel alloy. Equally weighted SAW (Simple Additive Weighting) and TOPSIS rankings incorporating mechanical indices, cost, embodied energy and qualitative ductility, fatigue and corrosion ratings were applied."
      ],
      [
        "Material recommendation",
        "The reference steel remained strong in the overall ranking, but the ZC-100 CFRP candidate combined low density (1.60 g/cm³) with a 90 GPa modulus and 900 MPa flexural strength. The equivalent-stiffness and limiting-strength calculation indicated a 52.44% theoretical beam mass saving compared with 22MnB5. This made CFRP the most promising lightweight alternative in the study, not an already qualified replacement."
      ],
      [
        "Manufacturing process",
        "Wet filament winding and pultrusion were compared for constant-cross-section composite tubes. Pultrusion was recommended because its continuous automated process and predominantly longitudinal fibres suit the bending-dominated beam and high production volumes. Fibre orientation, resin impregnation, die temperature, pulling speed, voids, misalignment and delamination were considered as critical manufacturing variables."
      ],
      [
        "Integration into the door",
        "The proposed joining concept used a structural epoxy adhesive to bond the CFRP tube into boron-steel sleeves, then resistance spot welding to attach the exposed steel flanges to the door structure. This avoids drilling through load-bearing fibres. Galvanic isolation, sealants and sufficient separation between the welded and bonded regions were considered."
      ],
      [
        "Validation and sustainability",
        "The mass estimate excludes the steel sleeves and adhesive. Material cost estimates also do not include manufacturing costs. Composite impact response, local buckling, energy absorption, durability of the bonded joints and actual vehicle-level energy savings would require further experimental validation. Hybrid carbon–aramid and natural-fibre alternatives were also explored as possible avenues for future research."
      ]
    ],
    "gallery": [
      [
        "materials-structure",
        "Reference vehicle material distribution from the coursework report"
      ],
      [
        "materials-stiffness",
        "Young’s modulus versus density: Ashby screening for specific stiffness"
      ],
      [
        "materials-strength",
        "Strength versus density: Ashby screening for specific strength"
      ],
      [
        "materials-matrix",
        "Multi-criteria material-selection decision matrix"
      ],
      [
        "materials-ranking",
        "Material rankings and estimated mass savings relative to boron steel"
      ],
      [
        "materials-pultrusion",
        "Reference pultrusion process diagram cited in the coursework report"
      ],
      [
        "materials-joint",
        "Proposed beam integration and steel bracket attachment concept"
      ]
    ],
    "metrics": [
      [
        "52.44%",
        "Theoretical beam mass saving"
      ],
      [
        "10",
        "Materials including reference steel"
      ],
      [
        "2",
        "Manufacturing processes compared"
      ]
    ],
    "imageCredit": "Reference photograph of the Volvo XC90 anti-intrusion beams, reproduced in the coursework report.",
    "context": "Cranfield University · Design study",
    "proof": 0,
    "domain": "design"
  },
  {
    "id": "stellantis",
    "title": "Powertrain assembly & manufacturing",
    "sub": "Poissy automotive production plant · France",
    "year": "July–August 2025",
    "image": "factory-2",
    "summary": "Engine components were fitted across manual, automatic, hybrid and electric powertrain configurations at Stellantis. Production timing, assembly quality, safety and coordination requirements were observed.",
    "tags": [
      "Manufacturing",
      "Assembly",
      "Automotive industry"
    ],
    "details": [
      [
        "Plant and production context",
        "The placement took place at the Stellantis Poissy plant, which manufactured the DS 3 Crossback and Opel Mokka during that period. Following safety induction, practical manufacturing experience was gained on the engine-dressing line."
      ],
      [
        "Engine-dressing workstation 3",
        "Electrical wiring harnesses, engine mounts and bearings were installed at workstation 3, together with torque-converter bolts for automatic powertrains. Components were positioned and pre-tightened with electric screwdrivers before final tightening further down the line."
      ],
      [
        "Four powertrain configurations",
        "Four powertrain configurations were covered: combustion engines with manual or automatic transmissions, hybrid powertrains and electric powertrains. Each required different components and fasteners."
      ],
      [
        "Production rhythm and practical skills",
        "The line consisted of eight workstations, with approximately two minutes per engine at each station. Tools and components were organised, movements optimised and stock managed to avoid delays affecting other operators."
      ],
      [
        "Teamwork, quality and logistics",
        "Coordination between operators, team leaders and supervisors was observed. Daily briefings covered output, downtime and safety, while real-time monitoring and part replenishment helped identify bottlenecks and maintain the flow of engines."
      ],
      [
        "Manufacturing and design implications",
        "The experience highlighted the importance of design for assembly, manufacturing constraints and operator ergonomics. The technical engineer’s role in pre-series development before mass production was also observed."
      ]
    ],
    "gallery": [
      [
        "factory-1",
        "Production workstation"
      ],
      [
        "factory-3",
        "Assembly area"
      ],
      [
        "factory-parts-storage",
        "Parts storage and material supply alongside the production line"
      ],
      [
        "factory-parts-trolley",
        "Component trolley for supplying the assembly line"
      ],
      [
        "factory-powertrain",
        "Hybrid powertrain assembly — the purple component is the engine wiring harness."
      ]
    ],
    "metrics": [
      [
        "4",
        "Powertrain configurations"
      ],
      [
        "~2 min",
        "Assembly time per engine at each station"
      ],
      [
        "8",
        "Engine-dressing workstations"
      ]
    ],
    "imageAlt": "Automatic engine and transmission assembly during the Stellantis placement",
    "imageCredit": "Automatic engine — one of the four powertrain variants encountered on the production line.",
    "context": "Stellantis · Poissy plant · Manufacturing placement",
    "proof": 0,
    "domain": "design"
  },
  {
    "id": "fast",
    "title": "Experimental testing of bipedal locomotion",
    "sub": "CNRS / Université Paris-Saclay · Orsay, France",
    "year": "2026 · Three months",
    "image": "fast-1-5",
    "summary": "Gait, mass and slope were varied on an existing robot and granular-media test bench. Torque measurements were calibrated, experimental data processed, and physical models co-developed with the research supervisor were compared with measured performance.",
    "tags": [
      "Robotics",
      "Experimental mechanics",
      "Python",
      "Modelling"
    ],
    "details": [
      [
        "Research objective",
        "Under the supervision of CNRS researcher Baptiste Darbois-Texier, the locomotion of an animal-inspired bipedal robot on granular terrain was investigated, with the aim of understanding slipping, locomotion efficiency and the influence of gait parameters."
      ],
      [
        "Test procedure and variables",
        "Using an existing robot and adjustable glass-bead test bench, step length, frequency, effective mass, slope and centre-of-mass configuration were varied. Motion was tracked by camera and motor data were recorded in Python. Each acquisition was repeated three times to assess repeatability and support the reproducibility of the experimental findings."
      ],
      [
        "Measurement and data analysis",
        "Motor torque was calibrated against a known gravitational load, resulting in a correction factor of 1.77. Noisy signals were processed using root-mean-square (RMS) torque, and joint loads, speed and slip were compared across test conditions."
      ],
      [
        "Key experimental findings",
        "Longer steps improved uphill performance: at 0.2 Hz, the critical slope increased from 1° at 10 mm to 3.3° at 130 mm. Hip motors carried higher loads than knee motors. Increasing counterweight reduced RMS torque by approximately a factor of three."
      ],
      [
        "Physical modelling and challenges",
        "Physical models for critical inclination, joint torques and speed were co-developed by Anne SANTIUSTE VICENTE and research supervisor Baptiste Darbois-Texier. Predictions were compared with experimental measurements for two centre-of-mass configurations. Accounting for opposing loads improved speed predictions; noisy torque measurements and simplified contact assumptions limited accuracy. Robot power scaling was also compared with biological data."
      ],
      [
        "Conclusions and future applications",
        "Step length, slope and load configuration strongly influenced locomotion. Future work includes irregular or moist terrain, alternative foot geometry and dedicated torque sensors. The research could inform robots for deformable terrain and the understanding and protection of desert wildlife."
      ]
    ],
    "gallery": [
      [
        "lab-1",
        "Laboratory experimental bench"
      ],
      [
        "fast-fig6",
        "Experimental bench dimensions, granular bed, cart and pulley system (Fig. 6)"
      ],
      [
        "fast-fig8",
        "Measured displacement over time on positive inclines (Fig. 8)"
      ],
      [
        "fast-fig10",
        "Dimensionless speed against inclination (Fig. 10)"
      ],
      [
        "fast-fig11",
        "Influence of step length and frequency on critical inclination (Fig. 11)"
      ],
      [
        "fast-fig12",
        "Single-motor torque calibration apparatus and lever-arm diagram (Fig. 12)"
      ],
      [
        "fast-fig13",
        "Experimental versus theoretical torque; calibration factor 1.77 (Fig. 13)"
      ],
      [
        "fast-fig16",
        "RMS torque of hip motor D2 and knee motor G3 versus effective mass and inclination (Fig. 16)"
      ],
      [
        "fast-fig18",
        "Theoretical and measured critical angles versus step length/height ratio (Fig. 18)"
      ],
      [
        "fast-fig19",
        "Force and torque balance on the robot leg (Fig. 19)"
      ],
      [
        "fast-fig23",
        "Three theoretical knee-torque models compared with measured data at zero incline (Fig. 23)"
      ],
      [
        "fast-fig26",
        "Hip torque Model 6: comparison with measured values and amplitude discrepancy (Fig. 26)"
      ],
      [
        "fast-fig29",
        "Experimental slip ratio versus speed-model error (Fig. 29)"
      ],
      [
        "fast-fig30",
        "Configuration 1 speed prediction accounting for the opposing load (Fig. 30)"
      ],
      [
        "fast-fig31",
        "Configuration 2 force diagram and speed-model comparison (Fig. 31)"
      ],
      [
        "fast-fig32",
        "Motor mechanical power versus effective mass compared with biological scaling (Fig. 32)"
      ]
    ],
    "imageAlt": "Bipedal robot used in the locomotion experiments at the FAST Laboratory",
    "imageCredit": "The bipedal robot used in the experimental campaign. Source: FAST internship report, 11 September 2026.",
    "metrics": [
      [
        "3",
        "Repeated acquisitions per test"
      ],
      [
        "1.77",
        "Single-motor calibration factor"
      ],
      [
        "3.3°",
        "Critical incline at 130 mm step length in the tested configuration"
      ]
    ],
    "galleryGroups": [
      [
        "Experimental setup and protocol",
        0,
        2
      ],
      [
        "Experimental findings and calibration",
        2,
        8
      ],
      [
        "Theoretical modelling and biological scaling",
        8,
        16
      ]
    ],
    "context": "FAST Laboratory · CNRS / Université Paris-Saclay · Research placement",
    "proof": 2,
    "domain": "fluids"
  },
  {
    "id": "porous",
    "group": "ISAE-ENSMA",
    "title": "CFD modelling of flow through porous media",
    "year": "February 2026",
    "type": "Major project · Aerodynamics, energy & thermodynamics",
    "image": "cfd-1-2",
    "summary": "A CFD modelling workflow was developed in OpenFOAM to investigate the influence of porous metal foams on flow, heat transfer and chemical conversion, with the objective of improving catalytic reactor performance.",
    "tags": [
      "OpenFOAM",
      "ParaView",
      "CFD",
      "Heat transfer"
    ],
    "details": [
      [
        "Research question",
        "The main objective was to investigate how the performance of metallic-foam catalytic reactors could be improved by understanding flow through porous media. A phased CFD study was carried out using OpenFOAM and ParaView to examine flow behaviour, heat transfer, pressure drop and chemical conversion in a complex geometry for which analytical modelling is difficult."
      ],
      [
        "Pre-processing and modelling workflow",
        "An STL porous geometry was imported, meshes were generated for the solid and fluid regions, the mesh near the porous walls was refined, and initial conditions, boundary conditions and material or fluid properties were defined for each case. Solvers were selected according to the physics, and pressure, velocity, temperature and concentration fields were inspected in ParaView."
      ],
      [
        "Solid heat conduction",
        "Transient thermal diffusion was studied with laplacianFoam under several imposed-temperature and zero-gradient boundary conditions. A low-diffusivity solid (10⁻⁷ m²/s) and a metal-like solid (10⁻⁴ m²/s) were compared in porous and non-porous geometries to clarify the roles of material diffusivity and heat pathways."
      ],
      [
        "Steady and transient flow",
        "The flow analysis progressed from icoFoam and simpleFoam to pimpleFoam. Streamline cases at 0.1, 1 and 10 m/s illustrated how flow follows cavities at lower velocity, while the higher-velocity case showed more complex changes in streamline direction and potential mixing. The high-velocity case required particular care because the assumed laminar regime may no longer be valid."
      ],
      [
        "Transit time and tortuosity",
        "At a porosity of 0.65, the reference transit-time calculation gave 0.65 s. The simulation estimated the front arrival at approximately 0.82–0.85 s, reflecting a longer flow path through the foam. Using 0.82 s, a tortuosity factor of about 1.26 was calculated, close to the Bruggeman correlation estimate of 1.24."
      ],
      [
        "Thermal and reactive models",
        "For fluid heating, buoyantPimpleFoam was used with a hot porous wall and a 20°C fluid inlet, revealing axial heating and radial thermal boundary layers. Transport of a species undergoing first-order consumption was also modelled, with a simplified reaction case reporting 90% conversion based on inlet and outlet concentration. This was not a full reactor performance prediction."
      ],
      [
        "Coupled solid–fluid heat transfer",
        "A two-region mesh was constructed to couple thermal conduction in the solid with fluid transport. With a hotter solid and an inlet velocity of 0.08 m/s, the results showed progressive fluid heating and thermal boundary layers on both sides of the interface. This provided a starting point for investigating the balance between thermal transport and flow resistance."
      ],
      [
        "Engineering implications",
        "Pressure drop and chemical conversion were identified as important reactor performance indicators, along with porosity, tortuosity, material diffusivity and Reynolds number. The cube and pore dimensions were simplified and not representative of a real catalytic reactor. Further work would include changing porosity, assessing mesh and flow-regime sensitivity and integrating chemical reactions into the coupled model."
      ]
    ],
    "gallery": [
      [
        "cfd-8-1",
        "Refined solid-region mesh near the porous walls"
      ],
      [
        "cfd-15-2",
        "Solid-region temperature field for a thermal diffusion case"
      ],
      [
        "cfd-21-2",
        "Mesh of the fluid passages through the porous geometry"
      ],
      [
        "cfd-25-1",
        "Steady flow result through the porous structure"
      ],
      [
        "cfd-26-1",
        "Streamlines at an inlet velocity of 10 m/s"
      ],
      [
        "cfd-26-2",
        "Streamlines at an inlet velocity of 0.1 m/s"
      ],
      [
        "cfd-28-1",
        "Transient flow through the porous geometry"
      ],
      [
        "cfd-32-3",
        "Thermal field for fluid flowing past heated porous walls"
      ],
      [
        "cfd-33-2",
        "Concentration field for the first-order reaction case"
      ],
      [
        "cfd-36-1",
        "Separate fluid and solid mesh regions"
      ],
      [
        "cfd-38-2",
        "Coupled heat transfer and progressive variation in fluid temperature"
      ]
    ],
    "metrics": [
      [
        "65%",
        "Modelled porosity"
      ],
      [
        "1.26",
        "Estimated tortuosity factor"
      ],
      [
        "90%",
        "Simplified first-order conversion"
      ]
    ],
    "context": "ISAE-ENSMA · CFD study",
    "proof": 1,
    "domain": "fluids"
  },
  {
    "id": "finite",
    "group": "ISAE-ENSMA",
    "title": "Numerical solution of partial differential equations",
    "year": "November 2025",
    "type": "Scientific computing",
    "image": "pde-27-2",
    "summary": "Four finite-difference schemes were implemented in Python, assessed for stability and convergence, and evaluated to select an appropriate method for a simplified oil-spill transport model.",
    "tags": [
      "Python",
      "Numerical methods",
      "PDEs"
    ],
    "details": [
      [
        "Objective",
        "The accuracy and stability of finite-difference schemes for partial differential equations were investigated. One-dimensional advection, for which an exact solution could be obtained by the method of characteristics, was analysed before the numerical methods were applied to a simplified two-dimensional oil-spill transport problem."
      ],
      [
        "Numerical implementation",
        "Time and space derivatives were discretised, and the methods were formulated as matrix equations including boundary conditions. Explicit upwind and centred schemes, an implicit time-integration scheme and the Lax–Wendroff scheme were implemented in Python. The computed wave propagation was compared with the analytical solution for each scheme."
      ],
      [
        "Stability and CFL number",
        "Von Neumann amplification-factor analysis was performed and different Courant–Friedrichs–Lewy (CFL) numbers were tested. The explicit upwind scheme was stable for a positive advection velocity when CFL ≤ 1; the explicit centred scheme was unstable. The time-implicit scheme was unconditionally stable for the analysed advection equation, while Lax–Wendroff diverged at CFL = 2."
      ],
      [
        "Numerical diffusion, dispersion and order",
        "Grid spacing and time step were varied to investigate discretisation artefacts: upwind introduced numerical diffusion, whereas Lax–Wendroff produced dispersive oscillations near steep gradients. Using L² and L∞ error norms and a mesh-convergence study, approximately first-order convergence was observed for the upwind scheme and second-order convergence for Lax–Wendroff in the studied case."
      ],
      [
        "Application: Amoco Cadiz oil-spill model",
        "A two-dimensional advection–diffusion equation was formulated for the time-dependent oil concentration, with an initially localised distribution. The domain represented sea bounded by two impermeable coastal edges and two open observation boundaries. Zero normal-gradient boundary conditions were imposed at the coast and zero concentration at the observation boundaries."
      ],
      [
        "Boundary treatment and method selection",
        "Ghost points were used to implement the coastal boundary conditions and the two-dimensional implicit finite-difference matrices were assembled. A second-order centred spatial discretisation showed nonphysical spatial oscillations in the convection-dominated regime. The implicit upwind scheme was therefore selected, generating a more physically meaningful transported and diffused concentration field."
      ],
      [
        "Interpretation of the calculated pollution",
        "For a hypothetical evacuation threshold of 0.02 in the model’s concentration units, the upwind solution indicated the top-right coastal corner, extending to x = 0.5 along the top edge and y = 0.5 along the right edge in the unit-square domain. This was a mathematical classroom exercise, not a reconstruction or operational recommendation for the actual historical spill."
      ],
      [
        "Engineering implications",
        "Higher-order accuracy alone does not ensure a useful solution. The study demonstrated the need to examine stability, numerical diffusion, dispersion, convergence and physical boundary conditions together, particularly for convection-dominated transport."
      ]
    ],
    "gallery": [
      [
        "pde-8-1",
        "Explicit upwind solution comparison at a selected CFL number"
      ],
      [
        "pde-11-2",
        "Instability of the explicit centred scheme"
      ],
      [
        "pde-18-2",
        "Lax–Wendroff stability comparison at different CFL numbers"
      ],
      [
        "pde-20-4",
        "Numerical diffusion in the upwind scheme"
      ],
      [
        "pde-20-5",
        "Dispersive artefacts of Lax–Wendroff"
      ],
      [
        "pde-24-1",
        "Mesh convergence in L² and L∞ norms"
      ],
      [
        "pde-32-2",
        "Spatial instability of the centred advection–diffusion scheme"
      ],
      [
        "pde-35-2",
        "Concentration field computed with implicit upwind discretisation"
      ],
      [
        "pde-36-2",
        "Coastal regions exceeding the classroom concentration threshold"
      ]
    ],
    "metrics": [
      [
        "4",
        "Discretisation schemes studied"
      ],
      [
        "1st / 2nd",
        "Observed upwind / Lax–Wendroff order"
      ],
      [
        "0.02",
        "Model evacuation threshold"
      ]
    ],
    "context": "ISAE-ENSMA · Numerical study",
    "proof": 0,
    "domain": "fluids"
  },
  {
    "id": "ecosphere",
    "group": "ISAE-ENSMA",
    "title": "Ecosphere — science for sustainable development",
    "year": "November 2025",
    "type": "Innovation & public engagement",
    "image": "eco-26-3",
    "summary": "Project leadership covered activity selection, risk assessment, prototype development and environmental impact evaluation for a sustainability programme. A structured handover was delivered for implementation.",
    "tags": [
      "Project leadership",
      "Project management",
      "Life-cycle assessment",
      "Communication"
    ],
    "details": [
      [
        "Project context and leadership",
        "Ecosphere is an Innovation and Sustainable Development project spanning three stages of the ENSMA curriculum. Project-lead responsibilities included coordinating development of the preliminary design and first prototype for an interactive sustainability programme aimed at secondary-school students aged 15–18. The inherited brief was adapted into a feasible eight-hour school day for a class of approximately 15 students, with an indicative budget of €300."
      ],
      [
        "Activity selection and project management",
        "Seven candidate activities were screened using weighted decision matrices covering pedagogical relevance, appeal, practical feasibility, environmental impact and potential for wider use. The scores were complemented with probability–severity risk matrices. Combining the results led to four selected activities and a planned final feedback quiz; the sequence and roadmap for subsequent delivery were defined."
      ],
      [
        "Kahoot! knowledge quiz",
        "An introductory quiz was developed covering climate change, sustainability, environmental regulations, green technologies and innovation. Each question included an explanation after the answer, enabling facilitators to assess prior knowledge and adjust the following activities."
      ],
      [
        "The Carbon Price Is Right",
        "Four teams competed to estimate the carbon footprint of everyday actions in kg CO₂e, trying to get as close as possible without exceeding the reference value. Question cards were developed using ADEME and other reliable emissions datasets; facilitators could give orders of magnitude or compare actions when necessary."
      ],
      [
        "JeopardyLabs research challenge",
        "Teams received curated documents on future transport, renewable energy, water, or materials and resources. They prepared a presentation of up to ten minutes, with each member contributing, and five questions of increasing difficulty. In the afternoon, each team filled its own category and competed by answering questions from other teams; the team who prepared a question explained the correct answer if needed."
      ],
      [
        "Mille Bornes: the 2-tonne challenge",
        "A card-game format was adapted into a 106-card challenge. Players started with an annual footprint of 9.4 tonnes CO₂e, adjusted by their performance in earlier games, and aimed to reach 2 tonnes. Each team held six cards and could reduce emissions through cards representing actions such as cycling, public transport, carpooling or repairing and keeping devices for longer. Obstacle, countermeasure and immunity cards made preserving the original game balance a key design task."
      ],
      [
        "Life-cycle assessment and social responsibility",
        "A functional unit of one school day for 15 students was defined and environmental impacts were estimated from printed cards, electronic equipment, electricity, transport and material allocation. The preliminary calculation gave approximately 21.05 kg CO₂e per day, or 1.40 kg CO₂e per student. Reusable cards, limited printing and shared or public transport were proposed to reduce the programme’s footprint."
      ],
      [
        "Outcome and next phase",
        "The preliminary project report, playable activity materials, rules, resource packs, a proposed full-day timetable, environmental assessment and a first stakeholder contact list were delivered. The final knowledge and feedback quiz was planned but not yet developed. The subsequent student team was responsible for improving the prototype and organising a small- or medium-scale school deployment."
      ]
    ],
    "gallery": [
      [
        "eco-16-1",
        "Introductory Kahoot! prototype"
      ],
      [
        "eco-17-1",
        "Carbon Price Is Right activity"
      ],
      [
        "eco-24-1",
        "JeopardyLabs challenge board"
      ],
      [
        "eco-26-1",
        "Example of a carbon challenge obstacle card"
      ],
      [
        "eco-26-2",
        "Example of a carbon challenge solution card"
      ]
    ],
    "metrics": [
      [
        "4",
        "Developed learning activities"
      ],
      [
        "106",
        "Cards in the 2-tonne game"
      ],
      [
        "1.40 kg CO₂e",
        "Estimated impact per student"
      ]
    ],
    "context": "ISAE-ENSMA · Project lead",
    "proof": 0,
    "domain": "energy"
  },
  {
    "id": "ffit",
    "group": "ISAE-ENSMA",
    "title": "Flying Fish Inspired Turbine (FFIT)",
    "year": "November 2024",
    "type": "Innovation & sustainable design",
    "image": "ffit-1-2",
    "summary": "A foldable biomimetic wind-turbine concept was developed, with performance and packaging requirements, theoretical feasibility analysis and a development and testing roadmap.",
    "tags": [
      "Biomimicry",
      "Concept design",
      "Life-cycle inventory"
    ],
    "details": [
      [
        "Design brief",
        "FFIT (Flying Fish Inspired Turbine) is a portable, eco-conscious wind-turbine concept designed to recharge electronic devices while hiking. The scope combines biomimetic blade design, compact packaging, lightweight construction, renewable energy generation and environmental considerations."
      ],
      [
        "Biomimetic concept",
        "Flying fish extend and fold their pectoral fins to move efficiently between water and air. That geometry inspired umbrella-like foldable turbine blades. The lotus leaf inspired a hydrophobic, self-cleaning surface to reduce water and dirt accumulation during use outdoors."
      ],
      [
        "Engineering requirements",
        "The highest priorities were 35 W electrical output at 45 km/h wind speed and a maximum mass of 1.5 kg. The turbine was also intended to fit into a 1.5 L backpack volume, rotate to face the wind and have foldable blades. Water resistance and possible operation in water were additional design ambitions. A protective shutdown above 45 km/h and base anchoring at winds up to 100 km/h were specified as safety design requirements."
      ],
      [
        "Theoretical feasibility",
        "For a blade radius of 17.5 cm, 12.5 m/s wind speed and air density of 1.2 kg/m³, a preliminary calculation estimated about 113 W of incident wind power, of which approximately 67 W is the ideal aerodynamic upper limit using Betz’s law. The 35 W electrical target was therefore explored as a design goal, subject to aerodynamic, mechanical and electrical losses and future wind-tunnel measurements."
      ],
      [
        "Materials and ecological design",
        "3D-printed PLA was proposed for several parts, together with hydrophobic fabric for the blade surfaces, a small generator and electrical wiring. A preliminary life-cycle inventory considered material and energy inputs, transport and waste. A partly dismantlable and repairable design, including repair or reuse of the blade fabric, was evaluated, and mixed materials, electronics and robustness were recognised as environmental and engineering challenges."
      ],
      [
        "Project planning",
        "A work-breakdown structure and three-year Gantt plan were developed. The four main phases were design (modelling, calculations and material selection), prototype construction (base, blades and nacelle), pre-testing (weight, packed volume, foldability, water resistance and rotation), and final wind-tunnel testing for power output and wind resistance."
      ],
      [
        "Deliverables and limits",
        "The completed deliverable was the scope statement: concept drawings, requirements, initial feasibility calculations, cost estimates, life-cycle inventory, risk considerations and the implementation roadmap. The concept had not yet been manufactured or tested. Energy storage, commercialisation, backpack installation, bird-strike mitigation and a detailed end-of-life assessment were outside the scope of this project phase."
      ]
    ],
    "gallery": [
      [
        "ffit-16-1",
        "Initial FFIT concept sketches"
      ],
      [
        "ffit-7-1",
        "Work-breakdown structure for design, prototyping and testing"
      ],
      [
        "ffit-12-1",
        "Preliminary life-cycle inventory of materials, energy and waste"
      ],
      [
        "ffit-14-1",
        "Multi-criteria concept assessment; performance not scored because testing was not completed"
      ]
    ],
    "metrics": [
      [
        "35 W",
        "Electrical output target at 45 km/h"
      ],
      [
        "1.5 kg",
        "Maximum mass target"
      ],
      [
        "1.5 L",
        "Packed-volume target"
      ]
    ],
    "imageAlt": "Flying fish gliding above the sea, the biological inspiration for the turbine",
    "imageCredit": "Flying fish over the water — reference photograph credited to the National Wildlife Federation in the scope statement.",
    "context": "ISAE-ENSMA · Concept design",
    "proof": 0,
    "domain": "energy"
  },
  {
    "id": "tipe",
    "group": "Bachelor studies",
    "title": "Thermal waste recovery into electric energy in racing cars",
    "year": "2023–2024",
    "type": "Independent research project · TIPE",
    "image": "tipe-seebeck-cover",
    "summary": "A bench-top thermoelectric test rig was designed and refined, the effects of airflow and cooling on current output were measured, and the feasibility of waste-heat recovery in motorsport was evaluated.",
    "tags": [
      "Thermoelectricity",
      "Experimental testing",
      "Python",
      "Energy efficiency"
    ],
    "details": [
      [
        "Research question",
        "Could a thermoelectric module recover part of a racing car’s otherwise wasted heat to improve energy efficiency and support more sustainable motorsport? The potential of the Seebeck effect and the limitations imposed by system mass, cooling requirements and net energy benefit were investigated."
      ],
      [
        "Physical principle and heat sources",
        "A Seebeck module converts a temperature difference between its hot and cold faces into an electrical potential. The cooling circuit and exhaust system of a racing car were identified as prospective waste-heat sources. Laboratory hot-side conditions of 85°C and 230°C were selected to represent lower- and higher-temperature cases; 230°C did not reproduce a realistic full-scale racing-car exhaust temperature."
      ],
      [
        "Experimental rig and procedure",
        "A bench-top system was designed and built using a hot plate, a Seebeck cell, an aluminium plate, cooling fins and a conical cardboard airflow duct. Four conditions were tested: dry and water-assisted cooling at 85°C and at 230°C, using airflow speed as a proxy for vehicle speed. Following an unsuccessful initial experimental run, the setup was revised and electrical current was measured as airflow increased."
      ],
      [
        "Experimental findings",
        "Analysis of the recorded Python data gave a maximum measured current of 0.18 A at 230°C with water-assisted cooling, versus 0.13 A dry (approximately 38% higher). At 85°C, the corresponding measured maxima were 0.09 A and 0.06 A. The 230°C wet case reached a plateau of approximately 0.18 A between 11.8 and 20.4 km/h. The plots use the original recorded values and uncertainties of ±0.01 A and ±0.1 km/h."
      ],
      [
        "Heat-transfer interpretation",
        "Conduction within the cooling fins and convection to the surrounding airflow were studied. Applying liquid water introduced evaporative cooling: the latent heat required for vaporisation can remove additional heat from the cold side, helping maintain the temperature difference across the thermoelectric module. This offered a physical explanation for the increased measured current."
      ],
      [
        "Experimental limitations",
        "The airflow in the cardboard-duct test rig reached only approximately 30 km/h and the hot plate did not reproduce a racing-car exhaust environment. Water application was imprecise, potentially cooling the hot plate or causing film boiling. The small experimental assembly had a mass of about 41 g; a scalable system would also require heat exchangers, thermal interfaces and electrical integration."
      ],
      [
        "Sustainable motorsport implications",
        "The study supported the potential for converting rejected heat into reusable electrical energy, but the incremental mass, aerodynamic drag, water use and energy needed for cooling could offset the benefits. Lighter components and more controlled cooling were identified as potential improvements. The recorded current results alone cannot establish electrical power, conversion efficiency or vehicle-level energy savings; voltage under load and system-level energy balance would be necessary for reliable validation."
      ]
    ],
    "gallery": [
      [
        "tipe-results-230",
        "Measured current versus airflow speed at 230°C: dry and water-assisted cooling"
      ],
      [
        "tipe-results-85",
        "Measured current versus airflow speed at 85°C: dry and water-assisted cooling"
      ],
      [
        "tipe-results-dry",
        "Effect of hot-side temperature in dry conditions"
      ],
      [
        "tipe-complete-setup",
        "Complete experimental setup: hot plate, thermoelectric module, cooling fins and conical cardboard airflow duct"
      ],
      [
        "tipe-20-5",
        "Close-up of the experimental thermoelectric module, cooling fins and electrical connections"
      ]
    ],
    "metrics": [
      [
        "0.18 A",
        "Highest measured current"
      ],
      [
        "230°C",
        "Lab hot-side temperature"
      ],
      [
        "~38%",
        "Wet vs dry peak current at 230°C"
      ]
    ],
    "imageAlt": "Semiconductor thermocouple diagram showing how a temperature difference generates voltage through the Seebeck effect",
    "imageCredit": "Seebeck effect in a semiconductor thermocouple. Source: mpoweruk, as credited in the supplied diagram.",
    "context": "Independent research (TIPE) · Janson de Sailly",
    "proof": 0,
    "domain": "energy"
  },
  {
    "id": "blob",
    "title": "CNRS citizen science · The blob project",
    "sub": "Citizen science · CNRS",
    "image": "cnrs-logo",
    "summary": "Slime-mould growth was documented through consistent photographic observations as part of a CNRS national research programme investigating temperature variation.",
    "tags": [
      "Scientific method",
      "Experimental observation",
      "Citizen science"
    ],
    "details": [
      [
        "Experimental observations",
        "Cultures of Physarum polycephalum were observed in Petri dishes, with growth and branching networks documented through photographs as part of the CNRS citizen-science project. Consistent observations formed the basis for the comparison of responses to temperature variation."
      ],
      [
        "Scientific context",
        "The CNRS national programme “Derrière le blob, la recherche”, led by biologist Audrey Dussutour, launched experiments in spring 2022 to investigate how climate change might affect slime moulds. Despite having no brain, Physarum polycephalum can learn and respond to its environment."
      ],
      [
        "Experimental approach",
        "The national protocol compared control samples with samples exposed to temperature variations. Volunteers photographed the organisms each day, monitored temperatures and tracked growth to help researchers study their response to heat."
      ],
      [
        "Individual experimental finding",
        "Under the higher-temperature conditions tested in the individual experiment, the slime mould died. This observation is consistent with the heat sensitivity reported by the CNRS programme, but is specific to the tested samples and conditions; it does not establish a general lethal temperature."
      ],
      [
        "Programme-wide findings",
        "In September 2023, CNRS reported data from 3,500 volunteers, covering 6,900 protocols and around 900,000 photographs. Preliminary analyses indicated that the two species studied responded differently to temperature profiles, but both were sensitive to the duration, frequency and intensity of heat peaks. The public update does not establish that high temperatures always caused mortality."
      ]
    ],
    "gallery": [
      [
        "blob-2",
        "Original blob experiment photograph"
      ],
      [
        "blob-1",
        "Experimental samples"
      ],
      [
        "blob-3",
        "Slime mould in a Petri dish"
      ],
      [
        "blob-4",
        "Further observation"
      ]
    ],
    "imageAlt": "CNRS logo",
    "sources": [
      [
        "CNRS — Citizen-science project introduction",
        "https://www.cnrs.fr/fr/presse/derriere-le-blob-la-recherche-une-experience-de-science-participative-du-cnrs"
      ],
      [
        "CNRS Images — Experimental protocol",
        "https://images.cnrs.fr/en/photo/20220019_0034"
      ],
      [
        "CNRS — Preliminary results, September 2023",
        "https://www.cnrs.fr/fr/actualite/derriere-le-blob-la-recherche-dernieres-nouvelles-et-annonce-devenements"
      ]
    ],
    "context": "CNRS · Citizen science",
    "domain": "research"
  },
  {
    "id": "thesis",
    "group": "Cranfield",
    "title": "MSc individual research project",
    "year": "2027",
    "type": "Master’s thesis",
    "status": "Topic to be defined",
    "tone": "thesis",
    "summary": "Individual research project planned for 2027. Topic, supervisor, scope and methodology remain to be confirmed.",
    "tags": [
      "Research",
      "MSc thesis"
    ],
    "details": [
      [
        "Status",
        "The topic has not yet been selected. This space is reserved for the final research question, methodology and findings."
      ]
    ],
    "context": "Cranfield University · Planned MSc research",
    "domain": "research"
  }
];

const interests = [
  {
    "id": "classic",
    "title": "Classic car repair & restoration",
    "sub": "Hands-on mechanics",
    "image": "landrover-1",
    "imageAlt": "Land Rover 110 undergoing repairs",
    "stripCaption": "Land Rover 110, Renault 12 & Rover",
    "summary": "I enjoy repairing classic cars and developing my understanding of their mechanical systems through hands-on work. I have repaired a Renault 12 and a Rover as part of family projects, and have also worked on a Land Rover 110.",
    "gallery": [
      [
        "landrover-2",
        "Hands-on repairs on a Land Rover 110"
      ],
      [
        "landrover-3",
        "Land Rover 110 repair project"
      ],
      [
        "landrover-workshop",
        "Hands-on restoration of the Land Rover 110 in the workshop"
      ],
      [
        "renault-12",
        "Renault 12 — family restoration project"
      ]
    ],
    "collection": "automotive"
  },
  {
    "id": "silverstone",
    "title": "Silverstone track day",
    "sub": "Formula Ford Cup & Walter Hayes Trophy",
    "image": "silverstone-3",
    "stripCaption": "Silverstone, October 2026",
    "summary": "I attended the Formula Ford Cup and Walter Hayes Trophy at Silverstone, experiencing single-seater racing from the trackside.",
    "gallery": [
      [
        "silverstone-2",
        "Silverstone, October 2026"
      ],
      [
        "silverstone-4",
        "Evening at Silverstone"
      ],
      [
        "silverstone-5",
        "Circuit experience"
      ]
    ],
    "collection": "automotive"
  },
  {
    "id": "aviation",
    "title": "Aviation",
    "sub": "Flight experience",
    "image": "aviation-flight",
    "imageAlt": "View from the cockpit of a light aircraft in flight",
    "summary": "Experiencing flight from a light aircraft offers another perspective on aeronautics. I am always eager to learn, take on new challenges and step outside my comfort zone.",
    "imageCredit": "A view from the cockpit during a light-aircraft flight.",
    "collection": "automotive"
  },
  {
    "id": "rugby",
    "title": "Rugby & teamwork",
    "sub": "Team sport & discipline",
    "summary": "Sport is an important part of my life outside engineering. Rugby and martial arts bring together teamwork, commitment and continuous improvement.",
    "image": "rugby-match",
    "imageAlt": "Rugby players in action during a match",
    "gallery": [
      [
        "rugby-team-blue",
        "Rugby team on the pitch"
      ],
      [
        "rugby-team-posts",
        "Rugby teammates beneath the goalposts"
      ],
      [
        "martial-arts-team",
        "Group photograph from martial arts practice"
      ]
    ],
    "collection": "sports"
  },
  {
    "id": "outdoors",
    "title": "Mountaineering & hiking",
    "sub": "Outdoor pursuits",
    "image": "mountain-snow",
    "imageAlt": "Snow-covered mountain landscape",
    "summary": "I enjoy exploring mountain landscapes, hiking in different environments and spending time in nature. These activities allow me to discover new surroundings, challenge myself and develop resilience outdoors.",
    "gallery": [
      [
        "hiking-trail",
        "Hiking in the mountains"
      ],
      [
        "mountain-rockface",
        "Mountain walk beneath a rock face"
      ],
      [
        "mountain-ropes",
        "Rope and equipment during a snow excursion"
      ]
    ],
    "collection": "sports"
  },
  {
    "id": "cycling",
    "title": "Cycling",
    "sub": "Outdoor pursuits",
    "image": "cycling-paris",
    "imageAlt": "Evening cycling near the Eiffel Tower in Paris",
    "summary": "As an active person, I enjoy cycling to stay outdoors, challenge myself and push my limits. I also enjoy evening rides in Paris.",
    "imageCredit": "An evening ride in Paris.",
    "collection": "sports"
  }
];
