/* ==========================================================================
   Centralized Bilingual Project Configuration (EN + AR)
   Edit team members, supervisors, university metadata, or contact links here.
   ========================================================================== */

window.PROJECT_DATA = {
  contact: {
    email: 'eyad250100659@sut.edu.eg',
    github: 'https://github.com/Aswany-dev/carbon-capture-system',
    pdfPath: 'assets/Carbon_Capture_Engineering_Specifications.pdf',
    blueprintPath: 'assets/blueprint.jpg',
    drawingNo: 'A-001',
    scale: '1:5',
    year: '2026 / 2027'
  },

  i18n: {
    en: {
      pageTitle: 'Smart Carbon Capture & Real-Time Monitoring System | Pilot CO₂ Absorber',
      brandName: 'CARBON CAPTURE',
      brandSub: 'PILOT RIG · A-001',
      nav: {
        overview: 'Overview',
        prototype: '3D Prototype',
        blueprint: 'Blueprint & Flow',
        gallery: 'Gallery',
        specs: 'Specifications',
        team: 'Team'
      },
      langSwitchLabel: 'عربي',
      langSwitchCode: 'AR',

      hero: {
        eyebrow: 'SUT ENGINEERING PROJECT · DRAWING A-001',
        title: 'Smart Laboratory-Scale Carbon Capture & Real-Time Monitoring System',
        desc: 'A compact, mobile counter-current packed-bed CO₂ absorption rig utilizing a promoted K₂CO₃ + Piperazine aqueous solvent, borosilicate 3.3 absorber column, TIG-welded SS304 frame, and ESP32 real-time multi-sensor monitoring.',
        university: 'El Sewedy University of Technology (SUT)',
        department: 'Energy, Electrical, AI & Cyber Security',
        academicYear: '2026 / 2027',
        supervisorsPrefix: 'Academic Supervision:',
        ctaExplore: 'Explore 3D Prototype',
        ctaBrief: 'Project Brief (10-Page PDF)',
        ctaPdf: 'Specs & Cut List (PDF)',
        panelLabel: 'PILOT SYSTEM VERIFIED SUMMARY',
        panelTag: 'REV 7.5 cm ID',
        kpis: [
          { value: '80 × 55 × 80 cm', label: 'SS304 TIG-Welded Frame' },
          { value: '50 × 7.5 cm ID', label: 'Borosilicate 3.3 Column (2.21 L)' },
          { value: '0.88 m²', label: '10 mm Raschig Bed Area' },
          { value: '26.5 L/min', label: 'Design Gas Flow (0.1 m/s)' }
        ],
        schematic: {
          cleanGas: 'Clean Gas (MH-Z19B)',
          spray: 'Top Spray (70 mL/min)',
          column: 'Packed Column',
          bed: '40 cm Raschig Bed',
          gasIn: 'CO₂ In (26.5 L/min)',
          pump: 'Centrifugal Pump',
          solvent: 'K₂CO₃ + PZ Closed Loop',
          esp: 'ESP32 + OLED'
        }
      },

      explorer: {
        eyebrow: 'INTERACTIVE 3D HARDWARE WALKTHROUGH',
        title: 'Inspect Every Subsystem in 3D',
        subtitle: 'Drag to orbit 360°, click any numbered hotspot on the rig, or step through Parts 1–8 to inspect verified dimensions, chemistry, and instrumentation.',
        hint: 'Drag to rotate · Scroll or use +/- to zoom',
        legendGas: 'CO₂ Gas Upflow',
        legendLiquid: 'K₂CO₃+PZ Downflow',
        legendHeat: '75–85 °C Heater',
        btnOrbit: 'Auto-Orbit',
        btnFlow: 'Flow Sim',
        btnReset: 'Reset',
        btnPrev: 'Previous',
        btnNext: 'Next Part',
        overviewTab: 'Full System',
        parts: [
          {
            id: 0,
            badge: 'FULL SYSTEM · 8 SUBSYSTEMS',
            subsystem: 'Pilot CO₂ Absorption Rig',
            shortTab: 'Full System',
            title: 'Complete Counter-Current Pilot Assembly',
            desc: 'All mechanical, chemical, and electronic subsystems integrated on a single 0.44 m² mobile stainless-steel skid. Flue gas rises through a packed glass bed while promoted alkaline solvent sprays downward to chemically absorb CO₂.',
            specs: [
              { k: 'External Footprint', v: '80 cm (L) × 55 cm (W) × 80 cm (H)' },
              { k: 'Estimated Supported Load', v: '120 – 140 kg (with filled tank)' },
              { k: 'Solvent Chemistry', v: 'K₂CO₃ + Piperazine (PZ) + H₂O' },
              { k: 'Control & Telemetry', v: 'ESP32 + OLED + Dual MH-Z19B' }
            ],
            noteType: 'info',
            noteTitle: 'Design Basis:',
            noteBody: 'Updated to the latest confirmed 7.5 cm internal column diameter (2.21 L total volume), giving 26.5 L/min design gas flow at 0.1 m/s superficial velocity.'
          },
          {
            id: 1,
            badge: 'PART 1 / 8',
            subsystem: 'Mechanical Structure & Mobility',
            shortTab: '1. SS304 Frame',
            title: 'TIG-Welded SS304 Structural Frame & Casters',
            desc: 'Rigid laboratory skid fabricated from 40 × 40 mm square hollow stainless-steel tubes (2.0 mm wall thickness, grade SS304) with argon-shielded TIG welds, an internal shelf at 35 cm height, and 4 heavy-duty locking swivel casters.',
            specs: [
              { k: 'Tube Profile & Grade', v: '40 × 40 × 2.0 mm · SS304' },
              { k: 'Frame Dimensions', v: '800 × 550 × 800 mm (excl. casters)' },
              { k: 'Lower Shelf Elevation', v: '350 mm from base floor' },
              { k: 'Caster Mounting', v: '4 × 5 mm SS plates + locking brakes' }
            ],
            noteType: 'warn',
            noteTitle: 'Workshop Note:',
            noteBody: 'Confirm butt-welded vs. mitred corner joints and verify filled tank mass before cutting the 14 preliminary SS304 tube members.'
          },
          {
            id: 2,
            badge: 'PART 2 / 8',
            subsystem: 'Mass-Transfer Vessel',
            shortTab: '2. Glass Column',
            title: 'Borosilicate Glass 3.3 Absorber Column',
            desc: 'Transparent chemical-resistant cylindrical vessel enabling direct visual observation of counter-current gas-liquid distribution, flooding limits, and foaming. Secured with stainless-steel flanges and two EPDM-lined clamps.',
            specs: [
              { k: 'Dimensions', v: '50 cm Height × 7.5 cm ID' },
              { k: 'Cross-Sectional Area (Ac)', v: '44.18 cm² (0.004418 m²)' },
              { k: 'Total Internal Volume', v: '2.21 L' },
              { k: 'Mounting Clamps', v: '2 × SS Clamps + 3 mm EPDM liners' }
            ],
            noteType: 'warn',
            noteTitle: 'Glass Safety:',
            noteBody: 'Proposed clamp elevations (30 cm & 70 cm) must be verified against final column height; never point-clamp or structurally load the glass wall.'
          },
          {
            id: 3,
            badge: 'PART 3 / 8',
            subsystem: 'Interfacial Contact Bed',
            shortTab: '3. Raschig Bed',
            title: 'Glass Raschig-Ring Packing Bed',
            desc: 'Random-packed bed occupying 80% of the column height (40 cm) filled with inert 10 mm glass Raschig rings. Dramatically multiplies gas-liquid contact surface area while maintaining low pressure drop.',
            specs: [
              { k: 'Packing Bed Height', v: '40 cm (80% of column height)' },
              { k: 'Geometric Bed Volume', v: '1.77 L' },
              { k: 'Packing Element', v: '10 mm Glass Raschig Rings' },
              { k: 'Est. Surface Area (Asurface)', v: '0.88 m² (at ap = 500 m²/m³)' }
            ],
            noteType: 'info',
            noteTitle: 'Mass Transfer:',
            noteBody: 'Promoted K₂CO₃ + Piperazine liquid forms a thin film across the 0.88 m² wetted glass surface, accelerating CO₂ chemical absorption kinetics.'
          },
          {
            id: 4,
            badge: 'PART 4 / 8',
            subsystem: 'Solvent Chemistry & Thermal Loop',
            shortTab: '4. Solvent Tanks',
            title: 'Lean & Rich Solvent Tanks with Vertical Heater',
            desc: 'Chemical-resistant HDPE solvent storage vessels housing the aqueous potassium carbonate (K₂CO₃) and Piperazine (PZ) solution. The rich-solvent tank integrates a sealed vertical rod heater operating at 75–85 °C.',
            specs: [
              { k: 'Solvent Formulation', v: 'K₂CO₃ + Piperazine (PZ) + Water' },
              { k: 'Pilot Vessels (CAD A-001)', v: 'Tank-1 Lean & Tank-2 Rich (HDPE)' },
              { k: 'Thermal Zone Target', v: '75 – 85 °C (Vertical Rod Heater)' },
              { k: 'Lower Shelf Capacity', v: 'Sized up to 100 L (Tank-101 spec)' }
            ],
            noteType: 'warn',
            noteTitle: 'Heater Safety:',
            noteBody: 'Seal the vertical rod heater gland against leaks and never energize the heater dry—full liquid immersion is mandatory at all times.'
          },
          {
            id: 5,
            badge: 'PART 5 / 8',
            subsystem: 'Liquid Recirculation',
            shortTab: '5. Pump & Nozzle',
            title: 'Chemical-Resistant Centrifugal Pump & Spray Nozzle',
            desc: 'Delivers promoted solvent from storage to the top column spray nozzle, producing uniform liquid distribution across the Raschig-ring cross section before gravity drainage returns CO₂-rich liquid to the tank.',
            specs: [
              { k: 'Supplied Preliminary Flow', v: '70 mL/min (L/G ≈ 2.64 L/m³)' },
              { k: 'Target at L/G = 3 L/m³', v: '79.5 mL/min (for 26.5 L/min gas)' },
              { k: 'Pump Type', v: 'Chemical-Resistant Centrifugal' },
              { k: 'Operation Mode', v: 'Closed-Loop Recirculation' }
            ],
            noteType: 'info',
            noteTitle: 'Wetted Compatibility:',
            noteBody: 'All pump seals, check/drain valves, tubing, and spray nozzles must be verified chemically compatible with alkaline K₂CO₃/PZ solutions.'
          },
          {
            id: 6,
            badge: 'PART 6 / 8',
            subsystem: 'Gas Handling & Conditioning',
            shortTab: '6. Blower & Traps',
            title: 'Flue-Gas Blower, Moisture Traps & Demister',
            desc: 'Forces simulated flue gas / CO₂ mixture upward through the bottom gas inlet against downward solvent flow. Inline moisture traps at inlet and clean-gas outlet protect sensors from condensation and droplet carryover.',
            specs: [
              { k: 'Design Gas Flow (7.5 cm ID)', v: '26.5 L/min (at vg = 0.1 m/s)' },
              { k: 'Original 7.0 cm Brief', v: '23.1 L/min (adjusted for 7.5 cm ID)' },
              { k: 'Carryover Protection', v: 'Inlet & Outlet Moisture Traps' },
              { k: 'Outlet Safety', v: 'Unobstructed vent + optional demister' }
            ],
            noteType: 'info',
            noteTitle: 'Pressure Protection:',
            noteBody: 'Adding a demister reduces entrained liquid droplets but must never restrict the clean-gas exhaust or cause unsafe column pressure build-up.'
          },
          {
            id: 7,
            badge: 'PART 7 / 8',
            subsystem: 'Instrumentation & Sensing',
            shortTab: '7. CO₂ Sensors',
            title: 'Dual Selective MH-Z19B CO₂ & DS18B20 Sensors',
            desc: 'Differential NDIR infrared CO₂ sensors (MH-Z19B) mounted after moisture traps at both gas inlet and clean-gas outlet measure real-time capture efficiency, paired with a waterproof DS18B20 probe monitoring solvent temperature.',
            specs: [
              { k: 'CO₂ Analyzers', v: '2 × MH-Z19B NDIR (Inlet & Outlet)' },
              { k: 'Temperature Probe', v: 'DS18B20 (75 – 85 °C Zone)' },
              { k: 'Efficiency Metric', v: 'η = (CO₂_in − CO₂_out) / CO₂_in' },
              { k: 'Sensor Engineering Fix', v: 'Selective NDIR vs. broad MQ-135' }
            ],
            noteType: 'info',
            noteTitle: 'Why MH-Z19B over MQ-135:',
            noteBody: 'As flagged in the spec review, MQ-135 is a broad air-quality sensor rather than a selective CO₂ analyzer; dual NDIR MH-Z19B modules ensure valid capture readings.'
          },
          {
            id: 8,
            badge: 'PART 8 / 8',
            subsystem: 'Embedded Control & UI',
            shortTab: '8. ESP32 Control Box',
            title: 'Dry Electronics Enclosure (ESP32 + Live OLED)',
            desc: 'Splash-isolated control panel mounted on the upper right frame houses the ESP32 microcontroller, live OLED display, indicator switches, fusing, and emergency shutdown—keeping all electrical wiring separated from liquid paths.',
            specs: [
              { k: 'Microcontroller', v: 'ESP32 (Dual-Core + Wi-Fi)' },
              { k: 'Local Interface', v: 'Panel-Mounted Live OLED Display' },
              { k: 'Enclosure Protection', v: 'Dry Sealed Box + E-Stop & Fusing' },
              { k: 'Safety Isolation', v: 'Routed away from liquid & heat zones' }
            ],
            noteType: 'warn',
            noteTitle: 'Electrical Safety:',
            noteBody: 'Verify proper grounding, fusing, splash separation, and functional emergency-stop cut-off prior to energizing with chemical solvent.'
          }
        ]
      },

      blueprint: {
        eyebrow: 'CAD ASSEMBLY & PROCESS DYNAMICS',
        title: 'Engineering Drawing A-001 & Flow Paths',
        subtitle: 'Multi-view orthographic and isometric mechanical layout (Scale 1:5) alongside the closed-loop liquid and counter-current gas streams.',
        drawingLabel: 'Drawing No:',
        scaleLabel: 'Scale:',
        unitsLabel: 'Units:',
        unitsVal: 'cm',
        zoomHint: 'Click to Inspect Full Blueprint',
        modalClose: 'Close (Esc)',
        liquidTitle: 'Closed-Loop Liquid Solvent Path',
        liquidSteps: [
          { title: 'Solvent Storage (Tank-1 / Tank-101)', desc: 'Stores promoted aqueous K₂CO₃ + Piperazine solution.' },
          { title: 'Centrifugal Pump & Feed Line', desc: 'Pumps lean solvent upward at 70–79.5 mL/min.' },
          { title: 'Top Spray Nozzle Dispersion', desc: 'Distributes liquid evenly over the 7.5 cm ID column.' },
          { title: 'Counter-Current Packed Bed', desc: 'Flows down 40 cm of 10 mm glass Raschig rings absorbing CO₂.' },
          { title: 'Gravity Drain & Rich Return', desc: 'CO₂-rich solution collects at column base and returns to storage/heater tank.' }
        ],
        gasTitle: 'Counter-Current Gas Stream Path',
        gasSteps: [
          { title: 'Gas Supply / Flue Blower', desc: 'Delivers 26.5 L/min gas flow (superficial velocity 0.1 m/s).' },
          { title: 'Inlet Moisture Trap & MH-Z19B', desc: 'Conditions feed stream and logs baseline CO₂ concentration.' },
          { title: 'Upward Column Absorption', desc: 'Rises counter-currently through wetted Raschig packing.' },
          { title: 'Demister & Outlet Moisture Trap', desc: 'Minimizes droplet carryover while maintaining unobstructed exhaust.' },
          { title: 'Clean Gas Outlet & MH-Z19B', desc: 'Logs outlet CO₂ concentration to calculate live capture efficiency.' }
        ]
      },

      gallery: {
        eyebrow: 'PHYSICAL FABRICATION & LAB HARDWARE',
        title: 'Real Prototype & Engineering Build Gallery',
        subtitle: 'Actual workshop fabrication progress, chemical reagents, process diagrams, backflow-prevention sketches, and fluidic components. Click any card to inspect full resolution.',
        items: [
          {
            src: 'assets/gallery/prototype-rig.jpg',
            fit: 'cover',
            tag: 'Physical Build',
            title: 'Assembled Laboratory Prototype Rig',
            caption: 'Fabricated steel frame with mounted transparent absorber column, bolted flange, dual lean/rich solvent tanks, submersible pump, ball drain valve, fan blower, and dry electronics junction box.'
          },
          {
            src: 'assets/gallery/solvent-chemicals.jpg',
            fit: 'cover',
            tag: 'Solvent Reagents',
            title: 'K₂CO₃ + Piperazine Promoted Absorbent',
            caption: 'Laboratory-grade Qualikems Potassium Carbonate Anhydrous (K₂CO₃), Piperazine Anhydrous (C₄H₆N₂) promoter, and distilled water for aqueous CO₂ absorption experiments.'
          },
          {
            src: 'assets/gallery/backflow-sketch.jpg',
            fit: 'contain',
            tag: 'Engineering Sketch',
            title: 'Backflow Prevention & Column Base Detail',
            caption: 'Hand-annotated mechanical detail showing elevated reverse-flow blower routing, silicone duckbill check valve, separated side gas inlet, and bottom liquid drain.'
          },
          {
            src: 'assets/gallery/process-pfd.jpg',
            fit: 'contain',
            tag: 'Process Diagram',
            title: 'Process Flow Diagram (PFD · T-101)',
            caption: 'System schematic mapping B-101 Blower, CO₂ IN Analyzer, T-101 Packed Absorber, TK-101 Solvent Tank, P-101 Pump, Liquid Flowmeter, and CO₂ OUT Exhaust.'
          },
          {
            src: 'assets/gallery/heater-co2.jpg',
            fit: 'cover',
            tag: 'Thermal & Gas',
            title: 'Immersion Rod Heater & CO₂ Cartridges',
            caption: 'Stainless-steel cartridge rod heater for controlled thermal solvent regeneration research alongside pressurized CO₂ test gas canisters.'
          },
          {
            src: 'assets/gallery/tubing-fittings.jpg',
            fit: 'cover',
            tag: 'Fluidics & Piping',
            title: 'Pneumatic Push-Fit Connectors & Tubing',
            caption: 'Clear flexible chemical-loop tubing and quick-connect pneumatic fittings used for leak-tight gas and liquid routing across the rig.'
          },
          {
            src: 'assets/gallery/cad-isometric.jpg',
            fit: 'cover',
            tag: '3D CAD Assembly',
            title: '3D Full-System CAD Model (Isometric)',
            caption: 'Full digital twin assembly modeled in CAD verifying frame clearances, vertical column alignment, dual tank placement, blower mount, and centrifugal pump layout.'
          },
          {
            src: 'assets/gallery/cad-top-routing.jpg',
            fit: 'cover',
            tag: 'CAD Piping Plan',
            title: 'Top-View CAD Piping & Clearance Check',
            caption: 'Top orthographic CAD view mapping fluid line routing between the absorber column, circulation pump, and solvent tanks prior to workshop assembly.'
          },
          {
            src: 'assets/gallery/column-tube.jpg',
            fit: 'cover',
            tag: 'Absorber Vessel',
            title: 'Transparent 50 cm Absorber Column Cylinder',
            caption: 'Clear cylindrical column received and inspected prior to flange mounting, EPDM-lined clamping, and glass Raschig-ring packing.'
          }
        ]
      },

      specs: {
        eyebrow: 'VERIFIED TECHNICAL DOCUMENTATION',
        title: 'Engineering Specifications, Cut List & Roadmap',
        subtitle: 'Structured directly from the Engineering Fabrication Guide and the 10-page Sponsor-Ready Project Brief & Validation Plan.',
        tabs: {
          components: 'Component Specs',
          cutlist: 'SS304 Cut List',
          math: 'Mathematical Proofs',
          safety: 'Fabrication & Safety',
          roadmap: 'Roadmap & KPIs'
        },
        compHeaders: ['Parameter / Element', 'Verified Value', 'Engineering & Design Notes'],
        components: [
          ['Frame Dimensions (L × W × H)', '80 × 55 × 80 cm', 'Outer frame dimensions excluding swivel caster wheels; 0.44 m² footprint.'],
          ['Structural Profile & Material', '40 × 40 × 2.0 mm SS304', 'Square stainless-steel hollow tubes; argon-shielded TIG welded; est. 120–140 kg load.'],
          ['Internal Lower Shelf', '35 cm elevation', 'Positioned 350 mm above base floor for storage tank and centrifugal pump.'],
          ['Absorber Column', '50 cm × 7.5 cm ID', 'Borosilicate Glass 3.3; updated to latest confirmed 7.5 cm internal diameter.'],
          ['Column Internal Volume', '2.21 L', 'Calculated from Ac = 44.18 cm² and H = 50 cm.'],
          ['Packing Bed Height & Volume', '40 cm · 1.77 L', '80% of column height; geometric packed-bed envelope volume.'],
          ['Raschig Ring Packing', '10 mm Glass Rings', 'Est. surface area 0.88 m² based on ap = 500 m²/m³ (verify with supplier).'],
          ['Air / Flue-Gas Blower Flow', '26.5 L/min (design)', 'Corresponds to vg = 0.1 m/s at 7.5 cm ID (23.1 L/min brief was for 7.0 cm ID).'],
          ['Liquid Pump Flow Rate', '70 – 79.5 mL/min', '70 mL/min supplied (L/G ≈ 2.64 L/m³); 79.5 mL/min achieves L/G = 3.0 L/m³.'],
          ['Solvent Chemistry', 'K₂CO₃ + PZ + H₂O', 'Promoted potassium carbonate with Piperazine; thermal zone 75–85 °C.'],
          ['Smart Monitoring Suite', 'ESP32 + OLED + MH-Z19B', 'Dual selective NDIR CO₂ sensors (inlet/outlet) + DS18B20 temperature probe.']
        ],
        cutHeaders: ['Frame Member', 'Quantity', 'Preliminary Cut Length', 'Placement'],
        cutList: [
          ['Vertical Corner Columns', '4 pcs', '80 cm (800 mm) each', '4 outer corners (SS304 40×40×2 mm)'],
          ['Longitudinal Side Beams', '4 pcs', '80 cm (800 mm) each', '2 base rails + 2 top rails'],
          ['Transverse End Beams', '4 pcs', '55 cm (550 mm) each', '2 base ends + 2 top ends'],
          ['Internal Shelf Cross-Beams', '2 pcs', '55 cm (550 mm) each', 'At 35 cm lower shelf elevation'],
          ['Caster Mounting Plates', '4 pcs', '5 mm thick SS plates', 'Welded at base corners for locking casters'],
          ['Column Mounting Clamps', '2 sets', '7.5 cm OD + 3 mm EPDM', 'Proposed at 30 cm & 70 cm elevations']
        ],
        cutFootnoteTitle: 'Fabrication Notice:',
        cutFootnoteBody: 'Preliminary member list for reference. Final cut lengths depend on butt-welded, mitred, or between-post joint geometry. Confirm a signed shop drawing and actual tank dimensions before cutting.',
        mathCards: [
          {
            title: '1. Structural Frame Footprint',
            formula: 'A_frame = L × W = 0.80 m × 0.55 m = 0.44 m²\nH_ext   = 0.80 m (excl. casters)\nH_shelf = 0.35 m above frame base',
            explain: 'Compact 0.44 m² laboratory footprint fits standard fume-hood adjacent aisles while supporting an estimated 120–140 kg loaded mass.'
          },
          {
            title: '2. Absorber Column Geometry (7.5 cm ID)',
            formula: 'A_c     = πD² / 4 = π × (0.075 m)² / 4\n        = 0.004418 m²  (= 44.18 cm²)\nV_total = A_c × H = 44.18 cm² × 50 cm = 2.21 L',
            explain: 'Updating internal diameter from 7.0 cm to 7.5 cm increases cross-sectional area by 14.8%, directly scaling volumetric gas throughput.'
          },
          {
            title: '3. Raschig Packing Bed & Surface Area',
            formula: 'V_bed     = A_c × 40 cm = 1.77 L (0.001767 m³)\nA_surface = a_p × V_bed\n          = 500 m²/m³ × 0.001767 m³ = 0.88 m²',
            explain: 'An 80% packed height (40 cm) of 10 mm glass Raschig rings yields ~0.88 m² of interfacial mass-transfer area inside a 1.77 L envelope.'
          },
          {
            title: '4. Superficial Gas Velocity & L/G Ratio',
            formula: 'At v_g = 0.1 m/s:\nQ_g = v_g × A_c = 0.0004418 m³/s = 26.5 L/min\nAt L/G = 3.0 L/m³  →  Q_L = 79.5 mL/min\nAt Q_L = 70 mL/min →  L/G ≈ 2.64 L/m³',
            explain: 'Blower and liquid pump setpoints must be calibrated to the 7.5 cm ID column rather than the earlier 7.0 cm (23.1 L/min) preliminary brief.'
          }
        ],
        safetyItems: [
          { title: 'Tank Clearance & Load Check', body: 'Measure actual tank diameter, height, filled mass, and port positions before finalizing the 35 cm shelf and load safety factor.' },
          { title: 'Joint Method Verification', body: 'Confirm external frame tolerances and corner-joint fabrication (butt vs. mitred) with the machinist prior to cutting SS304 tubes.' },
          { title: 'Glass Column & Clamp Alignment', body: 'Verify exact glass wall thickness, flange gaskets, and clamp elevations (30 & 70 cm); never point-clamp or load the borosilicate glass.' },
          { title: 'Chemical Compatibility Audit', body: 'Confirm every wetted valve, seal, pump impeller, gasket, nozzle, and tank matches alkaline K₂CO₃ + Piperazine at 75–85 °C.' },
          { title: 'Heater Immersion & Sealing', body: 'Seal the vertical rod heater cleanly against leaks and strictly prohibit dry-firing—ensure full liquid immersion at all times.' },
          { title: 'Unobstructed Gas Exhaust', body: 'Maintain a verified, low-restriction clean-gas outlet and engineer-reviewed pressure protection to prevent column over-pressurization.' },
          { title: 'Dry Electrical Isolation', body: 'Mount the ESP32 + OLED enclosure away from liquid splash paths with proper fusing, grounding, wire routing, and emergency shutdown.' },
          { title: 'Pre-Chemical Commissioning', body: 'Execute hydrostatic leak tests, mechanical stability checks, and sensor calibration under supervisor approval before introducing chemicals.' }
        ],
        roadmapTargets: [
          { val: '≥ 30 min', lbl: 'Target Leak-Free Continuous Run' },
          { val: '~2 sec', lbl: 'ESP32 Sensor Telemetry Interval' },
          { val: '13 Weeks', lbl: '6-Phase Build & Validation Plan' },
          { val: '6 Gates', lbl: 'Mandatory Pre-Claim Validation Checks' }
        ],
        roadmapHeaders: ['Implementation Phase', 'Timing', 'Key Engineering Deliverable'],
        roadmapRows: [
          ['1. Requirements & Literature Review', 'Weeks 1 – 2', 'Design basis, safe operating envelope, and laboratory safety review.'],
          ['2. Mechanical Design & Procurement', 'Weeks 3 – 4', 'CAD model (SolidWorks / AutoCAD), fabrication drawings, and verified BOM.'],
          ['3. Prototype Assembly', 'Weeks 5 – 9', 'Supported absorber column, backflow-safe gas path, and closed solvent loop.'],
          ['4. Electronics & Software Integration', 'Weeks 7 – 10', 'ESP32 C++ firmware, calibrated NDIR sensor interfaces, OLED live display & logging.'],
          ['5. Testing & Validation', 'Weeks 11 – 12', 'Hydrostatic leak tests, sensor calibration checks, and repeated-run dataset.'],
          ['6. Final Documentation & Demo', 'Week 13', 'Technical report, demonstration video, sponsor summary, and performance review.']
        ],
        roadmapFootnoteTitle: 'Validation Standard:',
        roadmapFootnoteBody: 'All performance targets (capture estimate, repeatability, energy demand, and solvent reuse) are verified transparently through repeated calibrated runs—not claimed prior to laboratory validation.'
      },

      team: {
        eyebrow: 'THE ENGINEERS BEHIND THE SYSTEM',
        title: 'Project Team',
        subtitle: 'Engineering and technology students at El Sewedy University of Technology (SUT), uniting energy engineering, data science & AI, cybersecurity, CAD fabrication, embedded control, and electrical & electronics engineering.',
        supervisorsLabel: 'Academic Supervisors',
        membersLabel: 'Core Engineering Team (7 Members)',
        filters: [
          { key: 'all', label: 'All Members (7)' },
          { key: 'energy', label: 'Energy & Process' },
          { key: 'software', label: 'Software, AI & Cyber Security' },
          { key: 'hardware', label: 'CAD, Hardware & Embedded' },
          { key: 'electronics', label: 'Electrical & Electronics' }
        ],
        supervisors: [],
        members: [
          {
            index: '01',
            category: 'software',
            track: 'Software & Security',
            name: 'Eyad Ehab Mohammed',
            major: 'Cyber Security · Second-Year Student',
            university: 'El Sewedy University of Technology (SUT)',
            role: 'Web Platform, Software & Data Security',
            bio: 'Develops the web showcase and monitoring interface while applying secure software and database principles across hardware-to-software integration—building on practical projects in Linux data protection, hardware control, and thermoelectric energy conversion.',
            skills: ['Python', 'JavaScript', 'HTML / CSS', 'SQL', 'Linux & Security'],
            email: 'eyad250100659@sut.edu.eg'
          },
          {
            index: '02',
            category: 'hardware',
            track: 'CAD & ESP32 Control',
            name: 'Jack Hany',
            major: 'Electrical & Electronics Engineering · Second-Year Student',
            university: 'El Sewedy University of Technology (SUT)',
            role: 'CAD Assembly, Fabrication & ESP32 Monitoring',
            bio: 'Drives chassis virtual testing, fabrication integration, glass-column and chemical-loop setup, and ESP32 online telemetry—combining AutoCAD, Proteus, ModelSim, and Python/C++ with industrial internship experience at Jeep (AAV) and Enza.',
            skills: ['AutoCAD', 'ESP32 / C++', 'Python', 'Proteus', 'ModelSim'],
            email: 'Jackhany96@gmail.com'
          },
          {
            index: '03',
            category: 'electronics',
            track: 'Electrical & Circuits',
            name: 'Ahmed Ibrahim Ahmed',
            major: 'Electrical & Electronics Engineering · Second-Year Student',
            university: 'El Sewedy University of Technology (SUT)',
            role: 'Electrical Circuits, Microprocessors & Wiring',
            bio: 'Specializes in electrical circuit analysis, AC/RLC bench systems, and low-level microprocessor interfacing (8085 Assembly & digital displays), supporting safe power distribution, sensor wiring, and laboratory hardware verification.',
            skills: ['Circuit Analysis', 'AC & RLC Systems', '8085 Microprocessor', 'Assembly', 'Digital Displays'],
            email: 'ahmed250100894@sut.edu.eg'
          },
          {
            index: '04',
            category: 'electronics',
            track: 'Electronics & Testing',
            name: 'Abdelaziz Gamal Diab',
            major: 'Electrical & Electronics Engineering · Second-Year Student',
            university: 'El Sewedy University of Technology (SUT)',
            role: 'Electronics Integration & Laboratory Testing',
            bio: 'Focuses on practical circuit implementation, series RLC and AC circuit testing, and microprocessor display control (8085 Assembly), contributing to hands-on electronics assembly, troubleshooting, and instrumentation validation.',
            skills: ['Circuit Analysis', 'AC & RLC Systems', '8085 Microprocessor', 'Assembly', 'Lab Testing'],
            email: 'abdelaziz250100953@sut.edu.eg'
          },
          {
            index: '05',
            category: 'hardware',
            track: 'Hardware & Embedded',
            name: 'Osama Abdelsater Abdallah',
            major: 'Electrical & Electronics Engineering · Second-Year Student',
            university: 'El Sewedy University of Technology (SUT)',
            role: 'Hardware Assembly, Digital Logic & Embedded Prototyping',
            bio: 'Builds and tests physical electronic assemblies, microcontroller-driven hardware (Arduino C/C++), digital logic circuits (logic gates, flip-flops, counters), and RLC/Op-Amp resonance setups supporting reliable system hardware integration.',
            skills: ['Arduino (C/C++)', 'Digital Logic', 'RLC & Op-Amp', 'Hardware Assembly', 'Circuit Testing'],
            email: 'osamaabdelsater.eg@gmail.com',
            linkedin: 'https://www.linkedin.com/in/osama-abdelsater-229780257'
          },
          {
            index: '06',
            category: 'energy',
            track: 'Energy & Carbon Capture',
            name: 'Afnan Mohamed Elsaid Ragheb',
            major: 'Energy Engineering Technology · Undergraduate Student',
            university: 'El Sewedy University of Technology (SUT)',
            role: 'Carbon Capture Process, Energy Systems & Performance Tracking',
            bio: 'Collaborates on laboratory-scale CO₂ absorption analysis, thermal energy systems, and performance tracking—bringing industrial internship exposure at El Nasr Petroleum Company and Misr Petroleum Company alongside applied projects in solar thermal collectors, solar tracking, and RLC circuit analysis.',
            skills: ['Carbon Capture', 'Energy Systems', 'AutoCAD', 'Python', 'Excel & Analysis'],
            email: 'afnan250100365@sut.edu.eg'
          },
          {
            index: '07',
            category: 'software',
            track: 'AI, Data & Media',
            name: 'Malek Mohamed El Agamy',
            major: 'Data Science & AI Technology · Undergraduate Student',
            university: 'El Sewedy University of Technology (SUT)',
            role: 'Data Science, AI Analytics & Visual Presentation',
            bio: 'Combines Data Science & Artificial Intelligence studies with hands-on robotics and embedded hardware experience (1st Place, Open Category at RoboGames Egypt — NATCar with Arduino C/C++ & 3D printing), alongside entrepreneurial leadership, Adobe Photoshop branding, and PR communications.',
            skills: ['Data Science & AI', 'Arduino (C/C++)', '3D Printing', 'Adobe Photoshop', 'PR & Presentation'],
            email: 'malekmohelagamy@gmail.com'
          }
        ]
      },

      footer: {
        desc: 'Smart Laboratory-Scale Carbon Capture & Real-Time Monitoring System — El Sewedy University of Technology (SUT) Engineering Showcase & Interactive 3D Documentation.',
        navTitle: 'Sections',
        resTitle: 'Resources & Contact',
        downloadBrief: 'Sponsor-Ready Project Brief (10-Page PDF)',
        downloadPdf: 'Engineering Specs & Cut List (PDF)',
        viewBlueprint: 'Open CAD Blueprint (A-001)',
        copyright: '© 2026–2027 SUT Carbon Capture Team. All rights reserved.',
        statusNote: 'El Sewedy University of Technology (SUT) · Drawing A-001'
      }
    },

    ar: {
      pageTitle: 'نظام ذكي لالتقاط الكربون والمراقبة الفورية | وحدة امتصاص CO₂ المعملية',
      brandName: 'التقاط الكربون',
      brandSub: 'نموذج معملي · A-001',
      nav: {
        overview: 'نظرة عامة',
        prototype: 'النموذج ثلاثي الأبعاد',
        blueprint: 'المخطط والمسار',
        gallery: 'معرض النموذج',
        specs: 'المواصفات الهندسية',
        team: 'فريق العمل'
      },
      langSwitchLabel: 'English',
      langSwitchCode: 'EN',

      hero: {
        eyebrow: 'مشروع هندسي · جامعة السويدي للتكنولوجيا · لوحة A-001',
        title: 'نظام معملي ذكي لالتقاط الكربون والمراقبة الفورية',
        desc: 'وحدة تجريبية مدمجة لامتصاص غاز ثاني أكسيد الكربون بالتدفق المتعاكس باستخدام محلول K₂CO₃ المعزّز بالبيبيرازين (PZ)، وعمود زجاجي من البوروسيليكات 3.3 محشو بحلقات راشيج، وهيكل ستانلس ستيل SS304 مع منظومة مراقبة ذكية بمتحكم ESP32.',
        university: 'جامعة السويدي للتكنولوجيا (SUT)',
        department: 'الطاقة، الكهرباء، الذكاء الاصطناعي والأمن السيبراني',
        academicYear: '2026 / 2027',
        supervisorsPrefix: 'تحت إشراف:',
        ctaExplore: 'استكشف النموذج ثلاثي الأبعاد',
        ctaBrief: 'ملف المشروع الكامل (PDF)',
        ctaPdf: 'المواصفات وقائمة القص (PDF)',
        panelLabel: 'ملخص المواصفات الهندسية المعتمدة',
        panelTag: 'قطر داخلي 7.5 سم',
        kpis: [
          { value: '80 × 55 × 80 سم', label: 'هيكل SS304 ملحوم TIG' },
          { value: '50 × 7.5 سم', label: 'عمود بوروسيليكات 3.3 (2.21 لتر)' },
          { value: '0.88 م²', label: 'مساحة سطح حلقات راشيج 10 مم' },
          { value: '26.5 لتر/د', label: 'تدفق الغاز التصميمي (0.1 م/ث)' }
        ],
        schematic: {
          cleanGas: 'غاز نظيف (MH-Z19B)',
          spray: 'رش علوي (70 مل/د)',
          column: 'عمود الامتصاص',
          bed: 'حشو راشيج 40 سم',
          gasIn: 'مدخل CO₂ (26.5 لتر/د)',
          pump: 'مضخة طرد مركزي',
          solvent: 'دائرة مذيب K₂CO₃ + PZ',
          esp: 'ESP32 + OLED'
        }
      },

      explorer: {
        eyebrow: 'جولة تفاعلية ثلاثية الأبعاد للمكونات',
        title: 'استكشف كل جزء من النظام بتقنية 3D',
        subtitle: 'اسحب لتدوير الوحدة 360 درجة، أو انقر على أي نقطة مرقّمة على الهيكل، أو تنقّل بين الأجزاء 1 إلى 8 لاستعراض الأبعاد والحسابات الهندسية بوضوح.',
        hint: 'اسحب للتدوير · استخدم التكبير +/- للتقريب',
        legendGas: 'صعود غاز CO₂',
        legendLiquid: 'هبوط مذيب K₂CO₃+PZ',
        legendHeat: 'سخان 75–85 °م',
        btnOrbit: 'دوران تلقائي',
        btnFlow: 'محاكاة التدفق',
        btnReset: 'إعادة ضبط',
        btnPrev: 'السابق',
        btnNext: 'الجزء التالي',
        overviewTab: 'النظام الكامل',
        parts: [
          {
            id: 0,
            badge: 'النظام الكامل · 8 وحدات فرعية',
            subsystem: 'وحدة امتصاص CO₂ التجريبية',
            shortTab: 'النظام الكامل',
            title: 'المنظومة المتكاملة لامتصاص الكربون بالتدفق المتعاكس',
            desc: 'تجمع الوحدة كافة المكونات الميكانيكية والكيميائية والإلكترونية على قاعدة متحركة بمساحة 0.44 م². يصعد الغاز خلال عمود الحشو الزجاجي بينما يُرش المذيب القلوي من الأعلى لامتصاص CO₂ كيميائياً.',
            specs: [
              { k: 'الأبعاد الخارجية للهيكل', v: '80 سم (طول) × 55 سم (عرض) × 80 سم (ارتفاع)' },
              { k: 'الحمل التقديري المدعوم', v: '120 – 140 كجم (مع الخزان الممتلئ)' },
              { k: 'كيمياء المذيب', v: 'K₂CO₃ + بيبيرازين (PZ) + ماء مقطر' },
              { k: 'التحكم والمراقبة', v: 'ESP32 + OLED + مستشعرا MH-Z19B' }
            ],
            noteType: 'info',
            noteTitle: 'أساس التصميم:',
            noteBody: 'تم تحديث الحسابات وفق القطر الداخلي المؤكد 7.5 سم (حجم 2.21 لتر)، ما يعطي تدفق غاز تصميمي 26.5 لتر/دقيقة عند سرعة سطحية 0.1 م/ث.'
          },
          {
            id: 1,
            badge: 'الجزء 1 / 8',
            subsystem: 'الهيكل الميكانيكي والحركة',
            shortTab: '1. هيكل SS304',
            title: 'هيكل ستانلس ستيل SS304 ملحوم TIG وعجلات قفل',
            desc: 'هيكل معملي صلب مصنوع من قطاعات مربعة مجوّفة 40 × 40 مم بسمك جدار 2.0 مم من ستانلس ستيل SS304 ملحومة بتقنية TIG مع رف سفلي على ارتفاع 35 سم و4 عجلات دوّارة بمكابح قفل فردية.',
            specs: [
              { k: 'القطاع والخامة', v: '40 × 40 × 2.0 مم · SS304' },
              { k: 'أبعاد الهيكل', v: '800 × 550 × 800 مم (بدون العجلات)' },
              { k: 'ارتفاع الرف السفلي', v: '350 مم من القاعدة' },
              { k: 'تثبيت العجلات', v: '4 قواعد ستانلس سمك 5 مم + مكابح' }
            ],
            noteType: 'warn',
            noteTitle: 'ملاحظة الورشة:',
            noteBody: 'يجب تأكيد نوع وصلات الزوايا (لحام تناكبي أو مشطوف) والتحقق من أبعاد ووزن الخزان الممتلئ قبل قص القطع الـ 14.'
          },
          {
            id: 2,
            badge: 'الجزء 2 / 8',
            subsystem: 'وعاء انتقال الكتلة',
            shortTab: '2. العمود الزجاجي',
            title: 'عمود الامتصاص من زجاج البوروسيليكات 3.3',
            desc: 'عمود زجاجي شفاف مقاوم للكيماويات والحرارة يتيح الرصد البصري المباشر لتوزيع السائل والغاز داخل الحشو، مثبّت بفلانشات ستانلس ومشبكين ببطانة مطاطية EPDM سمك 3 مم.',
            specs: [
              { k: 'الأبعاد المعتمدة', v: 'ارتفاع 50 سم × قطر داخلي 7.5 سم' },
              { k: 'مساحة المقطع (Ac)', v: '44.18 سم² (0.004418 م²)' },
              { k: 'الحجم الداخلي الكلي', v: '2.21 لتر' },
              { k: 'التثبيت والحماية', v: 'مشبكان ستانلس + بطانة EPDM سمك 3 مم' }
            ],
            noteType: 'warn',
            noteTitle: 'سلامة الزجاج:',
            noteBody: 'يجب مطابقة ارتفاع المشابك المقترح (30 و70 سم) مع الوضعية النهائية للعمود، وعدم تحميل الزجاج بأي إجهاد نقطي مباشر.'
          },
          {
            id: 3,
            badge: 'الجزء 3 / 8',
            subsystem: 'طبقة التلامس البيني',
            shortTab: '3. حلقات راشيج',
            title: 'طبقة الحشو الزجاجي (حلقات راشيج 10 مم)',
            desc: 'حشو عشوائي يشغل 80% من ارتفاع العمود (40 سم) باستخدام حلقات راشيج زجاجية بقطر 10 مم لمضاعفة مساحة التلامس بين الغاز والمذيب مع الحفاظ على فقد ضغط منخفض.',
            specs: [
              { k: 'ارتفاع طبقة الحشو', v: '40 سم (80% من ارتفاع العمود)' },
              { k: 'حجم طبقة الحشو', v: '1.77 لتر (حجم هندسي)' },
              { k: 'نوع ومقاس الحشو', v: 'حلقات راشيج زجاجية 10 مم' },
              { k: 'مساحة السطح التقديرية', v: '0.88 م² (بافتراض ap = 500 م²/م³)' }
            ],
            noteType: 'info',
            noteTitle: 'كفاءة الامتصاص:',
            noteBody: 'يكوّن محلول K₂CO₃ + PZ طبقة سائلة رقيقة فوق مساحة 0.88 م² مما يسرّع تفاعل امتصاص غاز CO₂.'
          },
          {
            id: 4,
            badge: 'الجزء 4 / 8',
            subsystem: 'تخزين المذيب والمنطقة الحرارية',
            shortTab: '4. خزانات المذيب',
            title: 'خزانات المذيب الفقير والغني مع السخان الرأسي',
            desc: 'خزانات HDPE مقاومة للكيماويات لتخزين محلول كربونات البوتاسيوم والبيبيرازين، مع سخان قضيب رأسي محكم الإغلاق في خزان المذيب الغني يعمل عند 75–85 °م لدعم دراسات التنشيط الحراري.',
            specs: [
              { k: 'تركيب المذيب', v: 'K₂CO₃ + بيبيرازين (PZ) + ماء' },
              { k: 'الخزانات في اللوحة A-001', v: 'خزان مذيب فقير + خزان مذيب غني' },
              { k: 'نطاق التسخين', v: '75 – 85 درجة مئوية (سخان رأسي)' },
              { k: 'سعة الرف السفلي', v: 'يدعم حتى خزان 100 لتر (Tank-101)' }
            ],
            noteType: 'warn',
            noteTitle: 'سلامة السخان:',
            noteBody: 'يجب إحكام غلق السخان الرأسي ضد التسرب وعدم تشغيله جافاً نهائياً؛ الغمر الكامل في السائل شرط أساسي للتشغيل.'
          },
          {
            id: 5,
            badge: 'الجزء 5 / 8',
            subsystem: 'تدوير السائل المغلق',
            shortTab: '5. المضخة والرشاش',
            title: 'مضخة الطرد المركزي المقاومة وفوهة الرش العلوية',
            desc: 'تضخ المذيب المعزّز من الخزان إلى فوهة الرش أعلى العمود لتوزيع منتظم فوق حلقات راشيج، ثم يعود المحلول الغني بـ CO₂ بالجاذبية عبر خط الإرجاع السفلي.',
            specs: [
              { k: 'معدل الضخ الأولي', v: '70 مل/دقيقة (L/G ≈ 2.64 لتر/م³)' },
              { k: 'المعدل المستهدف (L/G=3)', v: '79.5 مل/دقيقة (عند 26.5 لتر/د غاز)' },
              { k: 'نوع المضخة', v: 'مضخة طرد مركزي مقاومة للكيماويات' },
              { k: 'نمط التشغيل', v: 'دائرة إعادة تدوير مغلقة' }
            ],
            noteType: 'info',
            noteTitle: 'توافق الخامات:',
            noteBody: 'يجب التأكد من توافق جميع موانع التسرب والصمامات والأنابيب والفوهة مع محلول K₂CO₃/PZ القلوي عند حرارة التشغيل.'
          },
          {
            id: 6,
            badge: 'الجزء 6 / 8',
            subsystem: 'تغذية وتكييف الغاز',
            shortTab: '6. المنفاخ ومصائد الرطوبة',
            title: 'منفاخ الغاز ومصائد الرطوبة ومزيل الرذاذ',
            desc: 'يدفع تيار الغاز صعوداً من المدخل السفلي بعكس اتجاه هبوط السائل، مع مصائد رطوبة عند المدخل والمخرج لحماية مستشعرات الغاز من التكثف وتطاير القطرات.',
            specs: [
              { k: 'تدفق الغاز التصميمي', v: '26.5 لتر/دقيقة (عند vg = 0.1 م/ث)' },
              { k: 'القيمة السابقة (7.0 سم)', v: '23.1 لتر/دقيقة (عُدّلت لقطر 7.5 سم)' },
              { k: 'الحماية من الرطوبة', v: 'مصيدتا رطوبة عند المدخل والمخرج' },
              { k: 'سلامة المخرج', v: 'تصريف حر بدون انضغاط + Demister اختياري' }
            ],
            noteType: 'info',
            noteTitle: 'حماية الضغط:',
            noteBody: 'مزيل الرذاذ يقلل تطاير القطرات، ولكن يجب ألا يسبب أي إعاقة لمخرج الغاز النظيف أو ارتفاعاً خطراً في ضغط العمود.'
          },
          {
            id: 7,
            badge: 'الجزء 7 / 8',
            subsystem: 'القياس والاستشعار',
            shortTab: '7. مستشعرات CO₂',
            title: 'مستشعرا CO₂ انتقائيان (MH-Z19B) ومسبار DS18B20',
            desc: 'يُركّب مستشعران بالأشعة تحت الحمراء (NDIR MH-Z19B) عند مدخل ومخرج الغاز لقياس كفاءة الالتقاط بدقة عالية، مع مستشعر حرارة DS18B20 لمراقبة نطاق 75–85 °م.',
            specs: [
              { k: 'محللات CO₂', v: '2 × MH-Z19B NDIR (مدخل ومخرج)' },
              { k: 'مستشعر الحرارة', v: 'DS18B20 (منطقة التسخين والعمود)' },
              { k: 'معادلة الكفاءة', v: 'η = (CO₂_in − CO₂_out) / CO₂_in' },
              { k: 'تحسين القياس', v: 'NDIR انتقائي بدلاً من MQ-135 العام' }
            ],
            noteType: 'info',
            noteTitle: 'لماذا MH-Z19B بدلاً من MQ-135:',
            noteBody: 'كما أشارت المراجعة الهندسية، فإن MQ-135 مستشعر جودة هواء عام وليس محلل CO₂ انتقائي؛ لذا يضمن MH-Z19B دقة قياس حقيقية.'
          },
          {
            id: 8,
            badge: 'الجزء 8 / 8',
            subsystem: 'التحكم والواجهة المحلية',
            shortTab: '8. صندوق ESP32',
            title: 'صندوق التحكم الجاف — ESP32 وشاشة OLED',
            desc: 'لوحة تحكم محمية من الرطوبة مثبتة أعلى يمين الهيكل تحتوي على متحكم ESP32 وشاشة OLED لعرض البيانات الفورية ومفاتيح التشغيل والإيقاف الطارئ بعيداً عن مسارات السوائل.',
            specs: [
              { k: 'المتحكم الدقيق', v: 'ESP32 (ثنائي النواة + Wi-Fi)' },
              { k: 'العرض المباشر', v: 'شاشة OLED مدمجة باللوحة' },
              { k: 'العزل والحماية', v: 'صندوق جاف مع فيوزات وزر طوارئ' },
              { k: 'توجيه الكابلات', v: 'معزولة تماماً عن السوائل والحرارة' }
            ],
            noteType: 'warn',
            noteTitle: 'السلامة الكهربائية:',
            noteBody: 'يجب التحقق من التأريض والفيوزات والعزل الكامل عن رذاذ السوائل واختبار زر الإيقاف الطارئ قبل التشغيل الكيميائي.'
          }
        ]
      },

      blueprint: {
        eyebrow: 'المخطط الهندسي ومسار العملية',
        title: 'لوحة التصميم CAD (A-001) ومسارات التدفق',
        subtitle: 'المساقط الهندسية الكاملة والمنظور الأيزومتري بمقياس رسم 1:5 مع توضيح دائرة المذيب المغلقة ومسار الغاز المتعاكس.',
        drawingLabel: 'رقم اللوحة:',
        scaleLabel: 'المقياس:',
        unitsLabel: 'الوحدات:',
        unitsVal: 'سم',
        zoomHint: 'اضغط لتكبير المخطط بدقة كاملة',
        modalClose: 'إغلاق (Esc)',
        liquidTitle: 'مسار المذيب السائل (دائرة مغلقة)',
        liquidSteps: [
          { title: 'خزان المذيب (Tank-1 / Tank-101)', desc: 'يخزّن محلول كربونات البوتاسيوم K₂CO₃ المعزّز بالبيبيرازين.' },
          { title: 'مضخة الطرد المركزي وخط التغذية', desc: 'تضخ المذيب لأعلى بمعدل 70–79.5 مل/دقيقة.' },
          { title: 'فوهة الرش العلوية', desc: 'توزع المحلول بانتظام على مقطع العمود بقطر 7.5 سم.' },
          { title: 'طبقة الحشو بالتدفق المتعاكس', desc: 'ينساب السائل عبر 40 سم من حلقات راشيج لامتصاص CO₂.' },
          { title: 'الصرف بالجاذبية والعودة للخزان', desc: 'يعود المحلول الغني بـ CO₂ من أسفل العمود إلى خزان التجميع.' }
        ],
        gasTitle: 'مسار تيار الغاز (صعود متعاكس)',
        gasSteps: [
          { title: 'مصدر الغاز / المنفاخ', desc: 'يدفع الغاز بمعدل 26.5 لتر/دقيقة (بسرعة سطحية 0.1 م/ث).' },
          { title: 'مصيدة الرطوبة ومستشعر المدخل', desc: 'تزيل الرطوبة وتقيس تركيز CO₂ الداخل عبر MH-Z19B.' },
          { title: 'الامتصاص الصاعد داخل العمود', desc: 'يتلامس الغاز الصاعد مع غشاء المذيب الهابط فوق حلقات راشيج.' },
          { title: 'مزيل الرذاذ ومصيدة المخرج', desc: 'تقلل تطاير القطرات مع إبقاء مخرج الغاز مفتوحاً وآمناً.' },
          { title: 'مخرج الغاز النظيف ومستشعر المخرج', desc: 'يقيس تركيز CO₂ الخارج لحساب كفاءة الالتقاط لحظياً.' }
        ]
      },

      gallery: {
        eyebrow: 'التصنيع الفعلي والعتاد المعملي',
        title: 'معرض النموذج الحقيقي ومراحل التنفيذ',
        subtitle: 'صور حقيقية لتصنيع الهيكل والعمود والكيماويات ومخطط منع الارتداد ومخطط العمليات PFD وتوصيلات السوائل. اضغط على أي صورة لتكبيرها بدقة كاملة.',
        items: [
          {
            src: 'assets/gallery/prototype-rig.jpg',
            fit: 'cover',
            tag: 'التصنيع الفعلي',
            title: 'النموذج المعملي المُجمَّع بالكامل',
            caption: 'الهيكل المعدني المصنّع مع العمود الشفاف المثبت بفلانشة علوية، وخزاني المذيب الفقير والغني، والمضخة الغاطسة، وصمام التصريف، والمنفاخ، وصندوق التوزيع الكهربائي الجاف.'
          },
          {
            src: 'assets/gallery/solvent-chemicals.jpg',
            fit: 'cover',
            tag: 'كيماويات المذيب',
            title: 'محلول كربونات البوتاسيوم والبيبيرازين (K₂CO₃ + PZ)',
            caption: 'كيماويات معملية من Qualikems تشمل كربونات البوتاسيوم اللامائية (K₂CO₃) ومحفّز البيبيرازين اللامائي (C₄H₆N₂) مع الماء المقطر لتحضير محلول الامتصاص.'
          },
          {
            src: 'assets/gallery/backflow-sketch.jpg',
            fit: 'contain',
            tag: 'مخطط هندسي',
            title: 'تفاصيل قاعدة العمود ومنع الارتداد بالجاذبية',
            caption: 'مخطط تفصيلي لحل الارتفاع العكسي لحماية المنفاخ، وصمام عدم الرجوع السيليكوني (Duckbill)، ومدخل الغاز الجانبي المنفصل ومخرج السائل السفلي.'
          },
          {
            src: 'assets/gallery/process-pfd.jpg',
            fit: 'contain',
            tag: 'مخطط العمليات PFD',
            title: 'مخطط تدفق العمليات للوحدة (T-101)',
            caption: 'المخطط الهندسي لمسار الغاز والسائل بين المنفاخ B-101 ومحلل CO₂ والعمود المحشو T-101 وخزان المذيب TK-101 والمضخة P-101 ومقياس التدفق.'
          },
          {
            src: 'assets/gallery/heater-co2.jpg',
            fit: 'cover',
            tag: 'الحرارة والغاز',
            title: 'السخان القضيب الرأسي وكبسولات غاز CO₂',
            caption: 'سخان الغمر الستانلس لتجارب التنشيط الحراري واسترجاع المذيب إلى جانب كبسولات غاز CO₂ المضغوط لاختبارات الامتصاص المعملية.'
          },
          {
            src: 'assets/gallery/tubing-fittings.jpg',
            fit: 'cover',
            tag: 'التوصيلات والأنابيب',
            title: 'وصلات الضغط الهوائي والأنابيب الشفافة',
            caption: 'أنابيب مرنة شفافة ووصلات سريعة محكمة الإغلاق (Pneumatic Push-Fit) لضمان مسارات خالية من التسرب للغاز والسائل.'
          },
          {
            src: 'assets/gallery/cad-isometric.jpg',
            fit: 'cover',
            tag: 'نموذج CAD ثلاثي الأبعاد',
            title: 'تجميع النظام الكامل في برنامج CAD (أيزومتري)',
            caption: 'النموذج الرقمي الكامل للوحدة للتحقق من خلوص الهيكل ومحاذاة عمود الامتصاص ومواقع الخزانين والمنفاخ ومضخة التدوير قبل التصنيع.'
          },
          {
            src: 'assets/gallery/cad-top-routing.jpg',
            fit: 'cover',
            tag: 'مخطط توصيلات CAD',
            title: 'المسقط العلوي لمسارات الأنابيب في CAD',
            caption: 'فحص المسار العلوي لخطوط السوائل والغاز بين عمود الامتصاص والمضخة والخزانين لضمان سهولة التركيب والصيانة.'
          },
          {
            src: 'assets/gallery/column-tube.jpg',
            fit: 'cover',
            tag: 'عمود الامتصاص',
            title: 'أسطوانة العمود الشفاف (ارتفاع 50 سم)',
            caption: 'أسطوانة عمود الامتصاص الشفافة بعد الاستلام والفحص قبل تركيب الفلانشات والمشابك المبطنة بـ EPDM وتعبئة حلقات راشيج.'
          }
        ]
      },

      specs: {
        eyebrow: 'التوثيق الهندسي المعتمد',
        title: 'المواصفات الفنية، قائمة القطع وخارطة التنفيذ',
        subtitle: 'مستخلصة مباشرة من دليل المواصفات الهندسية ومقترح المشروع الكامل (10 صفحات) لمراجعة الورشة والجهات الداعمة والمناقشة الأكاديمية.',
        tabs: {
          components: 'مواصفات المكونات',
          cutlist: 'قائمة قص SS304',
          math: 'الحسابات الهندسية',
          safety: 'التصنيع والسلامة',
          roadmap: 'خارطة الطريق والأداء'
        },
        compHeaders: ['العنصر / المعامل', 'القيمة المعتمدة', 'الملاحظات الهندسية والتصميمية'],
        components: [
          ['أبعاد الهيكل (ط × ع × ار)', '80 × 55 × 80 سم', 'الأبعاد الخارجية بدون العجلات؛ مساحة القاعدة 0.44 م².'],
          ['قطاع وخامة الهيكل', '40 × 40 × 2.0 مم SS304', 'مواسير مربعة ستانلس ستيل ملحومة TIG بغاز الأرجون؛ حمل 120–140 كجم.'],
          ['الرف السفلي الداخلي', 'ارتفاع 35 سم', 'مخصص لحمل خزان المحلول ومضخة الطرد المركزي.'],
          ['عمود الامتصاص الزجاجي', '50 سم × قطر داخلي 7.5 سم', 'زجاج بوروسيليكات 3.3؛ مُصحّح وفق أحدث قطر داخلي مؤكد.'],
          ['الحجم الداخلي للعمود', '2.21 لتر', 'محسوب من مساحة المقطع 44.18 سم² وارتفاع 50 سم.'],
          ['طبقة الحشو وحجمها', '40 سم · 1.77 لتر', 'تمثل 80% من ارتفاع العمود (حجم الغلاف الهندسي للحشو).'],
          ['حلقات راشيج الزجاجية', '10 مم', 'مساحة سطح تقديرية 0.88 م² بافتراض ap = 500 م²/م³.'],
          ['معدل تدفق الغاز التصميمي', '26.5 لتر/دقيقة', 'يقابل سرعة 0.1 م/ث لقطر 7.5 سم (قيمة 23.1 كانت لقطر 7.0 سم).'],
          ['معدل ضخ السائل', '70 – 79.5 مل/دقيقة', '70 مل/د يعطي L/G ≈ 2.64 لتر/م³؛ و79.5 مل/د يحقق L/G = 3.0 لتر/م³.'],
          ['كيمياء المذيب', 'K₂CO₃ + PZ + H₂O', 'كربونات بوتاسيوم معزّزة بالبيبيرازين؛ نطاق حراري 75–85 °م.'],
          ['منظومة المراقبة الذكية', 'ESP32 + OLED + MH-Z19B', 'مستشعرا CO₂ انتقائيان عند المدخل والمخرج + مسبار حرارة DS18B20.']
        ],
        cutHeaders: ['عنصر الهيكل', 'الكمية', 'طول القص الأولي', 'الموقع'],
        cutList: [
          ['أعمدة الزوايا الرأسية', '4 قطع', '80 سم (800 مم) للقطعة', 'الزوايا الأربع (SS304 40×40×2 مم)'],
          ['الكمرات الطولية الجانبية', '4 قطع', '80 سم (800 مم) للقطعة', '2 في القاعدة + 2 في القمة'],
          ['الكمرات العرضية الطرفية', '4 قطع', '55 سم (550 مم) للقطعة', '2 في القاعدة + 2 في القمة'],
          ['عوارض الرف السفلي', 'قطعتان', '55 سم (550 مم) للقطعة', 'على ارتفاع 35 سم من القاعدة'],
          ['ألواح تثبيت العجلات', '4 ألواح', 'سمك 5 مم ستانلس', 'ملحومة بالزوايا السفلية للعجلات'],
          ['مشابك تثبيت العمود', 'طقمـان', 'قطر 7.5 سم + بطانة EPDM 3 مم', 'مقترحة على ارتفاع 30 و70 سم']
        ],
        cutFootnoteTitle: 'تنويه التصنيع:',
        cutFootnoteBody: 'قائمة القطع أولية للمراجعة؛ تختلف أطوال القص الدقيقة حسب طريقة اللحام (تناكبي أو مشطوف). يجب اعتماد رسم ورشة نهائي وقياس الخزان الفعلي قبل القص.',
        mathCards: [
          {
            title: '1. أبعاد ومساحة قاعدة الهيكل',
            formula: 'A_frame = L × W = 0.80 m × 0.55 m = 0.44 m²\nH_ext   = 0.80 m (excl. casters)\nH_shelf = 0.35 m above frame base',
            explain: 'مساحة قاعدة مدمجة 0.44 م² تتيح الحركة السهلة داخل المختبر مع قدرة تحمل تقديرية تتراوح بين 120 و140 كجم.'
          },
          {
            title: '2. هندسة عمود الامتصاص (قطر 7.5 سم)',
            formula: 'A_c     = πD² / 4 = π × (0.075 m)² / 4\n        = 0.004418 m²  (= 44.18 cm²)\nV_total = A_c × H = 44.18 cm² × 50 cm = 2.21 L',
            explain: 'تحديث القطر الداخلي من 7.0 إلى 7.5 سم يرفع مساحة المقطع بنسبة 14.8% مما ينعكس مباشرة على تدفق الغاز المطلوب.'
          },
          {
            title: '3. حجم ومساحة سطح حشو راشيج',
            formula: 'V_bed     = A_c × 40 cm = 1.77 L (0.001767 m³)\nA_surface = a_p × V_bed\n          = 500 m²/m³ × 0.001767 m³ = 0.88 m²',
            explain: 'تغطية 80% من ارتفاع العمود (40 سم) بحلقات راشيج 10 مم توفر مساحة تلامس فعّالة تقارب 0.88 م² داخل حجم 1.77 لتر.'
          },
          {
            title: '4. السرعة السطحية للغاز ونسبة السائل للغاز (L/G)',
            formula: 'At v_g = 0.1 m/s:\nQ_g = v_g × A_c = 0.0004418 m³/s = 26.5 L/min\nAt L/G = 3.0 L/m³  →  Q_L = 79.5 mL/min\nAt Q_L = 70 mL/min →  L/G ≈ 2.64 L/m³',
            explain: 'يجب ضبط سرعة المنفاخ والمضخة وفق حسابات القطر الجديد 7.5 سم بدلاً من قيمة 23.1 لتر/دقيقة السابقة.'
          }
        ],
        safetyItems: [
          { title: 'فحص أبعاد الخزان والأحمال', body: 'قياس قطر وارتفاع ووزن الخزان الممتلئ ومواقع الفتحات قبل تثبيت الرف السفلي ومعامل الأمان.' },
          { title: 'اعتماد طريقة وصلات اللحام', body: 'تأكيد ما إذا كانت أبعاد الهيكل خارجية وتحديد أسلوب القص واللحام مع فني الورشة قبل التنفيذ.' },
          { title: 'ضبط ارتفاعات ومشابك العمود', body: 'التأكد من سمك جدار الزجاج والجوانات ومواقع المشابك (30 و70 سم) وعدم تحميل الزجاج بأي ضغط نقطي.' },
          { title: 'مراجعة التوافق الكيميائي', body: 'التحقق من مقاومة كل صمام ومضخة وجوان وفوهة لمحلول K₂CO₃/PZ القلوي عند درجات حرارة التشغيل.' },
          { title: 'غمر وإحكام السخان الرأسي', body: 'إحكام عزل السخان ضد التسرب ومنع تشغيله جافاً نهائياً لضمان السلامة الحرارية.' },
          { title: 'تصريف آمن غير مقيّد للغاز', body: 'توفير مخرج غاز نظيف مفتوح ومراجعة حماية الضغط لتفادي أي انضغاط غير آمن داخل العمود.' },
          { title: 'عزل اللوحة الكهربائية', body: 'تركيب صندوق ESP32 بعيداً عن مسارات رذاذ السوائل مع توفير التأريض والفيوزات وزر إيقاف الطوارئ.' },
          { title: 'اختبارات التسرب قبل الكيماويات', body: 'تنفيذ اختبارات التسرب المائي والثبات الميكانيكي ومعايرة الحساسات بموافقة الإشراف قبل إضافة المذيب.' }
        ],
        roadmapTargets: [
          { val: '≥ 30 دقيقة', lbl: 'تشغيل مستمر بدون تسرب (مستهدف)' },
          { val: '~2 ثانية', lbl: 'معدل تحديث قراءات ESP32' },
          { val: '13 أسبوعاً', lbl: 'خطة تنفيذ وتحقق من 6 مراحل' },
          { val: '6 بوابات', lbl: 'فحوصات تحقق إلزامية قبل النتائج' }
        ],
        roadmapHeaders: ['مرحلة التنفيذ', 'الجدول الزمني', 'المخرج الهندسي الرئيسي'],
        roadmapRows: [
          ['1. المتطلبات والمراجعة العلمية', 'الأسابيع 1 – 2', 'أساس التصميم، حدود التشغيل الآمن، ومراجعة السلامة المعملية.'],
          ['2. التصميم الميكانيكي والتوريد', 'الأسابيع 3 – 4', 'نماذج CAD (SolidWorks / AutoCAD)، رسومات التصنيع، وقائمة المواد BOM.'],
          ['3. تجميع النموذج الأولي', 'الأسابيع 5 – 9', 'تثبيت عمود الامتصاص، مسار الغاز الآمن ضد الارتداد، ودائرة المذيب المغلقة.'],
          ['4. تكامل الإلكترونيات والبرمجيات', 'الأسابيع 7 – 10', 'برمجيات ESP32، ربط مستشعرات NDIR المعايرة، شاشة OLED وتسجيل البيانات.'],
          ['5. الاختبار والتحقق المعملي', 'الأسابيع 11 – 12', 'اختبارات التسرب، فحوصات المعايرة، ومجموعة بيانات تجارب متكررة.'],
          ['6. التوثيق النهائي والعرض', 'الأسبوع 13', 'التقرير الفني النهائي، فيديو العرض العملي، وملخص النتائج للجهات الداعمة.']
        ],
        roadmapFootnoteTitle: 'منهجية التحقق والشفافية:',
        roadmapFootnoteBody: 'يتم التحقق من جميع مؤشرات الأداء (تقدير الالتقاط، قابلية التكرار، استهلاك الطاقة، وإعادة استخدام المذيب) عبر تجارب معملية معايرة وموثقة بشفافية كاملة.'
      },

      team: {
        eyebrow: 'المهندسون خلف هذا المشروع',
        title: 'فريق العمل',
        subtitle: 'طلاب الهندسة والتكنولوجيا بجامعة السويدي للتكنولوجيا (SUT)، يجمعون بين هندسة الطاقة وعلوم البيانات والذكاء الاصطناعي والأمن السيبراني والتصميم الهندسي والتصنيع وهندسة الكهرباء والإلكترونيات.',
        supervisorsLabel: 'الإشراف الأكاديمي',
        membersLabel: 'أعضاء الفريق الهندسي (7 أعضاء)',
        filters: [
          { key: 'all', label: 'جميع الأعضاء (7)' },
          { key: 'energy', label: 'الطاقة والعمليات' },
          { key: 'software', label: 'البرمجيات، AI والأمن السيبراني' },
          { key: 'hardware', label: 'CAD والعتاد والأنظمة المدمجة' },
          { key: 'electronics', label: 'الكهرباء والإلكترونيات' }
        ],
        supervisors: [],
        members: [
          {
            index: '01',
            category: 'software',
            track: 'البرمجيات والأمن السيبراني',
            name: 'إياد إيهاب محمد',
            major: 'الأمن السيبراني · الفرقة الثانية',
            university: 'جامعة السويدي للتكنولوجيا (SUT)',
            role: 'منصة الويب، البرمجيات وأمن البيانات',
            bio: 'يطوّر واجهة الموقع ومنظومة العرض والربط البرمجي مع تطبيق مبادئ أمن البيانات وقواعد البيانات الآمنة—مستنداً إلى خبرة عملية في حماية البيانات على Linux والتحكم في العتاد ونماذج تحويل الطاقة الحرارية.',
            skills: ['Python', 'JavaScript', 'HTML / CSS', 'SQL', 'Linux والأمن السيبراني'],
            email: 'eyad250100659@sut.edu.eg'
          },
          {
            index: '02',
            category: 'hardware',
            track: 'CAD وتحكم ESP32',
            name: 'جاك هاني',
            major: 'هندسة الكهرباء والإلكترونيات · الفرقة الثانية',
            university: 'جامعة السويدي للتكنولوجيا (SUT)',
            role: 'التصميم الهندسي CAD والتصنيع ومراقبة ESP32',
            bio: 'يقود الاختبار الافتراضي للهيكل وأعمال التصنيع وتكامل العمود الزجاجي والمحركات والكيماويات مع وحدة ESP32 للمراقبة المباشرة—بخبرة في AutoCAD وProteus وModelSim وPython/C++ وتدريب عملي في Jeep (AAV) وEnza.',
            skills: ['AutoCAD', 'ESP32 / C++', 'Python', 'Proteus', 'ModelSim'],
            email: 'Jackhany96@gmail.com'
          },
          {
            index: '03',
            category: 'electronics',
            track: 'الدوائر والكهرباء',
            name: 'أحمد إبراهيم أحمد',
            major: 'هندسة الكهرباء والإلكترونيات · الفرقة الثانية',
            university: 'جامعة السويدي للتكنولوجيا (SUT)',
            role: 'الدوائر الكهربائية والمعالجات وتوصيل الحساسات',
            bio: 'متخصص في تحليل الدوائر الكهربائية وأنظمة التيار المتردد ودوائر RLC وبرمجة معالج 8085 بلغة Assembly وشاشات العرض الرقمية، ويساهم في توزيع القدرة وتوصيل الحساسات والاختبارات المعملية.',
            skills: ['تحليل الدوائر', 'أنظمة AC و RLC', 'معالج 8085', 'Assembly', 'الاختبار العملي'],
            email: 'ahmed250100894@sut.edu.eg'
          },
          {
            index: '04',
            category: 'electronics',
            track: 'الإلكترونيات والقياس',
            name: 'عبد العزيز جمال دياب',
            major: 'هندسة الكهرباء والإلكترونيات · الفرقة الثانية',
            university: 'جامعة السويدي للتكنولوجيا (SUT)',
            role: 'تكامل الإلكترونيات والاختبار المعملي',
            bio: 'يركّز على التنفيذ العملي للدوائر الإلكترونية واختبار دوائر RLC والتيار المتردد وبرمجة المعالج الدقيق 8085، ويساهم في تجميع اللوحات الإلكترونية وفحص التوصيلات والتحقق من القياسات.',
            skills: ['تحليل الدوائر', 'أنظمة AC و RLC', 'معالج 8085', 'Assembly', 'التحقق المعملي'],
            email: 'abdelaziz250100953@sut.edu.eg'
          },
          {
            index: '05',
            category: 'hardware',
            track: 'العتاد والأنظمة المدمجة',
            name: 'أسامة عبد الساتر عبد الله',
            major: 'هندسة الكهرباء والإلكترونيات · الفرقة الثانية',
            university: 'جامعة السويدي للتكنولوجيا (SUT)',
            role: 'تجميع العتاد، المنطق الرقمي والنماذج المدمجة',
            bio: 'يعمل على تجميع واختبار المكونات الإلكترونية والعتاد المدمج باستخدام Arduino (C/C++) وتصميم الدوائر الرقمية (البوابات المنطقية والقلابات والعدادات) وتحليل دوائر RLC ومضخمات العمليات Op-Amp لدعم تكامل النظام العملي.',
            skills: ['Arduino (C/C++)', 'المنطق الرقمي', 'RLC و Op-Amp', 'تجميع العتاد', 'اختبار الدوائر'],
            email: 'osamaabdelsater.eg@gmail.com',
            linkedin: 'https://www.linkedin.com/in/osama-abdelsater-229780257'
          },
          {
            index: '06',
            category: 'energy',
            track: 'الطاقة والتقاط الكربون',
            name: 'أفنان محمد السعيد راغب',
            major: 'تكنولوجيا هندسة الطاقة · طالبة بكلية تكنولوجيا الهندسة',
            university: 'جامعة السويدي للتكنولوجيا (SUT)',
            role: 'عملية التقاط الكربون، أنظمة الطاقة وتتبع الأداء',
            bio: 'تشارك في دراسة وتحليل عملية التقاط ثاني أكسيد الكربون المعملي وأنظمة الطاقة والحرارة وتتبع مؤشرات الأداء—مدعومة بتدريب صناعي في شركتي النصر للبترول ومصر للبترول ومشاريع تطبيقية في المجمّعات الشمسية الحرارية وتتبع الشمس وتحليل دوائر RLC.',
            skills: ['التقاط الكربون', 'أنظمة الطاقة', 'AutoCAD', 'Python', 'تحليل البيانات Excel'],
            email: 'afnan250100365@sut.edu.eg'
          },
          {
            index: '07',
            category: 'software',
            track: 'الذكاء الاصطناعي والبيانات والإعلام',
            name: 'مالك محمد العجمي',
            major: 'تكنولوجيا علوم البيانات والذكاء الاصطناعي · طالب بكلية التكنولوجيا',
            university: 'جامعة السويدي للتكنولوجيا (SUT)',
            role: 'علوم البيانات، تحليلات الذكاء الاصطناعي والعرض المرئي',
            bio: 'يجمع بين دراسة علوم البيانات والذكاء الاصطناعي وخبرة عملية في الروبوتات والأنظمة المدمجة (المركز الأول في RoboGames Egypt بمشروع NATCar باستخدام Arduino C/C++ والطباعة ثلاثية الأبعاد)، إلى جانب مهارات ريادية في التصميم المرئي بـ Adobe Photoshop والعلاقات العامة وتقديم المشروع.',
            skills: ['علوم البيانات و AI', 'Arduino (C/C++)', 'الطباعة 3D', 'Adobe Photoshop', 'العرض والتواصل'],
            email: 'malekmohelagamy@gmail.com'
          }
        ]
      },

      footer: {
        desc: 'نظام معملي ذكي لالتقاط الكربون والمراقبة الفورية — التوثيق الهندسي التفاعلي ثلاثي الأبعاد لطلاب جامعة السويدي للتكنولوجيا (SUT).',
        navTitle: 'الأقسام',
        resTitle: 'الملفات والتواصل',
        downloadBrief: 'ملف المشروع الكامل للداعمين (10 صفحات PDF)',
        downloadPdf: 'دليل المواصفات وقائمة القص (PDF)',
        viewBlueprint: 'عرض مخطط CAD (A-001)',
        copyright: '© 2026–2027 فريق التقاط الكربون — جامعة السويدي للتكنولوجيا. جميع الحقوق محفوظة.',
        statusNote: 'جامعة السويدي للتكنولوجيا (SUT) · لوحة رقم A-001'
      }
    }
  }
};
