(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=`import "engine_sim.mr"

units units()
constants constants()
impulse_response_library ir_lib()

private node wires {
    output wire1: ignition_wire();
    output wire2: ignition_wire();
}

public node honda_trx520 {
    alias output __out: engine;

    engine engine(
        name: "Honda TRX520 (ATV)",
        starter_torque: 50 * units.lb_ft,
        starter_speed: 500 * units.rpm,
        redline: 5000 * units.rpm,
        fuel: fuel(
            max_burning_efficiency: 1.0
        ),
        hf_gain: 0.00121,
        noise: 0.229,
        jitter: 0.42,
        simulation_frequency: 40000
    )

    wires wires()

    crankshaft c0(
        throw: 71.5 * units.mm / 2,
        flywheel_mass: 5 * units.lb,
        mass: 5 * units.lb,
        friction_torque: 5.0 * units.lb_ft,
        moment_of_inertia: 0.22986844776863666 * 0.2,
        position_x: 0.0,
        position_y: 0.0,
        tdc: constants.pi / 2
    )

    rod_journal rj0(angle: 0.0)
    c0
        .add_rod_journal(rj0)

    piston_parameters piston_params(
        mass: 100 * units.g,
        compression_height: 1.0 * units.inch,
        wrist_pin_position: 0.0,
        displacement: 0.0
    )

    connecting_rod_parameters cr_params(
        mass: 100.0 * units.g,
        moment_of_inertia: 0.0015884918028487504,
        center_of_mass: 0.0,
        length: 6.0 * units.inch
    )

    cylinder_bank_parameters bank_params(
        bore: 96 * units.mm,
        deck_height: 71.5 * units.mm / 2 + 6.0 * units.inch + 1.0 * units.inch
    )

    intake intake(
        plenum_volume: 1.5 * units.L,
        plenum_cross_section_area: 10.0 * units.cm2,
        intake_flow_rate: k_carb(100.0),
        idle_flow_rate: k_carb(0.0),
        idle_throttle_plate_position: 0.993,
        velocity_decay: 0.5
    )

    exhaust_system_parameters es_params(
        outlet_flow_rate: k_carb(500.0),
        primary_tube_length: 20.0 * units.inch,
        primary_flow_rate: k_carb(200.0),
        velocity_decay: 0.5,
        volume: 5.0 * units.L
    )

    exhaust_system exhaust0(
        es_params,
        audio_volume: 1.0,
        impulse_response: ir_lib.mild_exhaust_0_reverb
    )

    cylinder_bank b0(bank_params, angle: 0 * units.deg)
    b0
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.1)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj0,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire1
        )

    engine
        .add_cylinder_bank(b0)

    engine.add_crankshaft(c0)

    harmonic_cam_lobe lobe(
        duration_at_50_thou: 180 * units.deg,
        gamma: 1.0,
        lift: 200 * units.thou,
        steps: 100
    )

    vtwin90_camshaft_builder camshaft(
        lobe_profile: lobe,
        lobe_separation: 100 * units.deg,
        base_radius: 500 * units.thou
    )

    b0.set_cylinder_head (
        generic_small_engine_head(
            chamber_volume: 60 * units.cc,
            intake_camshaft: camshaft.intake_cam_0,
            exhaust_camshaft: camshaft.exhaust_cam_0,
            flow_attenuation: 2.0,
            intake_runner_cross_section_area: 9.0 * units.cm2,
            exhaust_runner_cross_section_area: 9.0 * units.cm2
        )
    )

    function timing_curve(1000 * units.rpm)
    timing_curve
        .add_sample(0000 * units.rpm, 12 * units.deg)
        .add_sample(1000 * units.rpm, 12 * units.deg)
        .add_sample(2000 * units.rpm, 20 * units.deg)
        .add_sample(3000 * units.rpm, 35 * units.deg)
        .add_sample(4000 * units.rpm, 35 * units.deg)

    engine.add_ignition_module(
        single_cylinder_distributor(
            wires: wires,
            timing_curve: timing_curve,
            rev_limit: 6000 * units.rpm
        ))
}

private node honda_trx520_transmission {
    alias output __out: transmission;

    transmission transmission(
        max_clutch_torque: 50 * units.lb_ft
    )

    transmission.add_gear(4.0)
    transmission.add_gear(3.5)
    transmission.add_gear(3.0)
    transmission.add_gear(2.5)
    transmission.add_gear(2.0)
}

private node honda_trx520_vehicle {
    alias output __out:
        vehicle(
            mass: 500 * units.kg,
            drag_coefficient: 0.25,
            cross_sectional_area: (47 * units.inch) * (47 * units.inch),
            diff_ratio: 3.33,
            tire_radius: 11 * units.inch,
            rolling_resistance: 200 * units.N
        );
}

public node main {
    set_engine(honda_trx520())
    set_transmission(honda_trx520_transmission())
    set_vehicle(honda_trx520_vehicle())
}
`,t=`import "engine_sim.mr"

units units()
constants constants()
impulse_response_library ir_lib()

private node wires {
    output wire1: ignition_wire();
    output wire2: ignition_wire();
}

public node kohler_ch750 {
    alias output __out: engine;

    engine engine(
        name: "Kohler CH750",
        starter_torque: 50 * units.lb_ft,
        starter_speed: 500 * units.rpm,
        redline: 3600 * units.rpm,
        throttle:
            governor(
                min_speed: 1600 * units.rpm,
                max_speed: 3500 * units.rpm,
                min_v: -5.0,
                max_v: 5.0,
                k_s: 0.0006,
                k_d: 200.0,
                gamma: 2.0
            ),
        hf_gain: 0.01,
        noise: 1.0,
        jitter: 0.5,
        simulation_frequency: 30000
    )

    wires wires()

    crankshaft c0(
        throw: 69 * units.mm / 2,
        flywheel_mass: 5 * units.lb,
        mass: 5 * units.lb,
        friction_torque: 10.0 * units.lb_ft,
        moment_of_inertia: 0.22986844776863666 * 0.5,
        position_x: 0.0,
        position_y: 0.0,
        tdc: constants.pi / 4
    )

    rod_journal rj0(angle: 0.0)
    c0
        .add_rod_journal(rj0)

    piston_parameters piston_params(
        mass: 400 * units.g,
        //blowby: k_28inH2O(0.1),
        compression_height: 1.0 * units.inch,
        wrist_pin_position: 0.0,
        displacement: 0.0
    )

    connecting_rod_parameters cr_params(
        mass: 300.0 * units.g,
        moment_of_inertia: 0.0015884918028487504,
        center_of_mass: 0.0,
        length: 4.0 * units.inch
    )

    cylinder_bank_parameters bank_params(
        bore: 83 * units.mm,
        deck_height: (4.0 + 1) * units.inch + 69 * units.mm / 2
    )

    intake intake(
        plenum_volume: 1.0 * units.L,
        plenum_cross_section_area: 10.0 * units.cm2,
        intake_flow_rate: k_carb(50.0),
        idle_flow_rate: k_carb(0.0),
        idle_throttle_plate_position: 0.96
    )

    exhaust_system_parameters es_params(
        outlet_flow_rate: k_carb(300.0),
        primary_tube_length: 10.0 * units.inch,
        primary_flow_rate: k_carb(200.0),
        velocity_decay: 1.0,
        volume: 20.0 * units.L
    )

    exhaust_system exhaust0(
        es_params,
        audio_volume: 1.0,
        impulse_response: ir_lib.default_0
    )

    cylinder_bank b0(bank_params, angle: -45 * units.deg)
    b0
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.1)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj0,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire1
        )

    cylinder_bank b1(bank_params, angle: 45.0 * units.deg)
    b1
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.1)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj0,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire2
        )

    engine
        .add_cylinder_bank(b0)
        .add_cylinder_bank(b1)

    engine.add_crankshaft(c0)

    harmonic_cam_lobe lobe(
        duration_at_50_thou: 160 * units.deg,
        gamma: 1.1,
        lift: 200 * units.thou,
        steps: 100
    )

    vtwin90_camshaft_builder camshaft(
        lobe_profile: lobe,
        lobe_separation: 114 * units.deg,
        base_radius: 500 * units.thou
    )

    b0.set_cylinder_head (
        generic_small_engine_head(
            chamber_volume: 50 * units.cc,
            intake_camshaft: camshaft.intake_cam_0,
            exhaust_camshaft: camshaft.exhaust_cam_0
        )
    )
    b1.set_cylinder_head (
        generic_small_engine_head(
            chamber_volume: 50 * units.cc,
            intake_camshaft: camshaft.intake_cam_1,
            exhaust_camshaft: camshaft.exhaust_cam_1,
            flip_display: true
        )
    )

    function timing_curve(1000 * units.rpm)
    timing_curve
        .add_sample(0000 * units.rpm, 18 * units.deg)
        .add_sample(1000 * units.rpm, 30 * units.deg)
        .add_sample(2000 * units.rpm, 50 * units.deg)
        .add_sample(3000 * units.rpm, 50 * units.deg)
        .add_sample(4000 * units.rpm, 50 * units.deg)

    engine.add_ignition_module(
        vtwin90_distributor(
            wires: wires,
            timing_curve: timing_curve,
            rev_limit: 5000 * units.rpm
        ))
}

private node direct_drive {
    alias output __out: transmission;

    transmission transmission(
        max_clutch_torque: 35 * units.lb_ft
    )

    transmission.add_gear(1.0)
}

private node static_load {
    alias output __out:
        vehicle(
            mass: 563 * units.lb,
            drag_coefficient: 0.1,
            cross_sectional_area: (20 * units.inch) * (47 * units.inch),
            diff_ratio: 2.353,
            tire_radius: 8.5 * units.inch,
            rolling_resistance: 10000 * units.N
        );
}

public node main {
    set_engine(kohler_ch750())
    set_transmission(direct_drive())
    set_vehicle(static_load())
}
`,n=`import "engine_sim.mr"

units units()
constants constants()
impulse_response_library ir_lib()

private node wires {
    output wire1: ignition_wire();
    output wire2: ignition_wire();
}

public node harley_distributor {
    input wires;
    input timing_curve;
    input rev_limit: 5500 * units.rpm;
    alias output __out:
        ignition_module(timing_curve: timing_curve, rev_limit: rev_limit)
            .connect_wire(wires.wire1, 0 * units.deg)
            .connect_wire(wires.wire2, 315 * units.deg);
}

public node harley_davidson_shovelhead {
    alias output __out: engine;

    engine engine(
        name: "Harley Davidson Shovelhead",
        starter_torque: 70 * units.lb_ft,
        starter_speed: 500 * units.rpm,
        redline: 5000 * units.rpm,
        hf_gain: 0.01,
        noise: 0.115,
        jitter: 0.136,
        simulation_frequency: 35000
    )

    wires wires()

    label stroke(4.25 * units.inch)
    label bore(3.5 * units.inch)
    label rod_length(8 * units.inch)
    label compression_height(1.0 * units.inch)
    label crank_mass(9.39 * units.kg)
    label flywheel_mass(15 * units.kg)
    label flywheel_radius(6 * units.inch)

    label crank_moment(
        disk_moment_of_inertia(mass: crank_mass, radius: stroke / 2)
    )
    label flywheel_moment(
        disk_moment_of_inertia(mass: flywheel_mass, radius: flywheel_radius)
    )
    label other_moment( // Moment from cams, pulleys, etc [estimated]
        disk_moment_of_inertia(mass: 10 * units.kg, radius: 3.0 * units.cm)
    )

    crankshaft c0(
        throw: stroke / 2,
        flywheel_mass: flywheel_mass,
        mass: crank_mass,
        friction_torque: 5.0 * units.lb_ft,
        moment_of_inertia:
            crank_moment + flywheel_moment + other_moment,
        position_x: 0.0,
        position_y: 0.0,
        tdc: (90 - 0.5 * 45) * units.deg
    )

    rod_journal rj0(angle: 0.0)
    c0
        .add_rod_journal(rj0)

    piston_parameters piston_params(
        mass: 500 * units.g,
        compression_height: compression_height,
        wrist_pin_position: 0.0,
        displacement: 0.0
    )

    connecting_rod_parameters cr_params(
        mass: 500.0 * units.g,
        moment_of_inertia: 0.0015884918028487504,
        center_of_mass: 0.0,
        length: rod_length
    )

    intake intake(
        plenum_volume: 1.5 * units.L,
        plenum_cross_section_area: 10.0 * units.cm2,
        intake_flow_rate: k_carb(100.0),
        idle_flow_rate: k_carb(0.0),
        idle_throttle_plate_position: 0.991,
        throttle_gamma: 1.0,
        velocity_decay: 1.0
    )

    exhaust_system_parameters es_params(
        outlet_flow_rate: k_carb(100.0),
        primary_tube_length: 70.0 * units.inch,
        primary_flow_rate: k_carb(100.0),
        velocity_decay: 0.75,
        volume: 10.0 * units.L
    )

    exhaust_system exhaust0(
        es_params,
        audio_volume: 1.0 * 0.1,
        impulse_response: ir_lib.minimal_muffling_01
    )

    exhaust_system exhaust1(
        es_params,
        audio_volume: 2.0 * 0.1,
        impulse_response: ir_lib.minimal_muffling_01
    )

    cylinder_bank_parameters bank_params(
        bore: bore,
        deck_height: stroke / 2 + rod_length + compression_height
    )

    cylinder_bank b0(bank_params, angle: -0.5 * 45 * units.deg, display_depth: 0.55)
    b0
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.2)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj0,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire1
        )

    cylinder_bank b1(bank_params, angle: 0.5 * 45 * units.deg, display_depth: 0.55)
    b1
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.1)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj0,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire2
        )

    engine
        .add_cylinder_bank(b0)
        .add_cylinder_bank(b1)

    engine.add_crankshaft(c0)

    harmonic_cam_lobe lobe(
        duration_at_50_thou: 210 * units.deg,
        gamma: 0.9,
        lift: 400 * units.thou,
        steps: 100
    )

    vtwin_camshaft_builder camshaft(
        lobe_profile: lobe,
        lobe_separation: 110 * units.deg,
        base_radius: 500 * units.thou,
        angle: 315 * units.deg
    )

    b0.set_cylinder_head (
        generic_small_engine_head(
            chamber_volume: 100 * units.cc,
            intake_camshaft: camshaft.intake_cam_0,
            exhaust_camshaft: camshaft.exhaust_cam_0,
            flow_attenuation: 2.0,
            intake_runner_cross_section_area: 20.0 * units.cm2,
            exhaust_runner_cross_section_area: 20.0 * units.cm2
        )
    )

    b1.set_cylinder_head (
        generic_small_engine_head(
            flip_display: true,
            chamber_volume: 100 * units.cc,
            intake_camshaft: camshaft.intake_cam_1,
            exhaust_camshaft: camshaft.exhaust_cam_1,
            flow_attenuation: 1.0,
            intake_runner_cross_section_area: 20.0 * units.cm2,
            exhaust_runner_cross_section_area: 20.0 * units.cm2
        )
    )

    function timing_curve(1000 * units.rpm)
    timing_curve
        .add_sample(0000 * units.rpm, 18 * units.deg)
        .add_sample(1000 * units.rpm, 18 * units.deg)
        .add_sample(2000 * units.rpm, 30 * units.deg)
        .add_sample(3000 * units.rpm, 40 * units.deg)
        .add_sample(4000 * units.rpm, 40 * units.deg)

    engine.add_ignition_module(
        harley_distributor(
            wires: wires,
            timing_curve: timing_curve,
            rev_limit: 5500 * units.rpm
        ))
}

private node harley_davidson_motorcyle {
    alias output __out:
        vehicle(
            mass: 900 * units.lb,
            drag_coefficient: 0.1,
            cross_sectional_area: (15 * units.inch) * (47 * units.inch),
            diff_ratio: 2.0,
            tire_radius: 11 * units.inch,
            rolling_resistance: 200 * units.N
        );
}

private node harley_davidson_transmission {
    alias output __out:
        transmission(
            max_clutch_torque: 200 * units.lb_ft
        )
        .add_gear(3.34)
        .add_gear(2.30)
        .add_gear(1.71)
        .add_gear(1.41)
        .add_gear(1.18)
        .add_gear(1.00);
}

public node main {
    set_engine(harley_davidson_shovelhead())
    set_vehicle(harley_davidson_motorcyle())
    set_transmission(harley_davidson_transmission())
}
`,r=`import "engine_sim.mr"

units units()
constants constants()
impulse_response_library ir_lib()
label cycle(2 * 360 * units.deg)

private node wires {
    output wire1: ignition_wire();
    output wire2: ignition_wire();
    output wire3: ignition_wire();
    output wire4: ignition_wire();
}

private node hayabusa_head {
    input intake_camshaft;
    input exhaust_camshaft;
    input chamber_volume: 19.2 * units.cc;
    input intake_runner_volume: 149.6 * units.cc;
    input intake_runner_cross_section_area: 10.0 * units.cm2 * 2.0;
    input exhaust_runner_volume: 50.0 * units.cc;
    input exhaust_runner_cross_section_area: 15.0 * units.cm2 * 2.0;

    input flow_attenuation: 1.0;
    input lift_scale: 1.0;
    input flip_display: false;
    alias output __out: head;

    function intake_flow(50 * units.thou)
    intake_flow
        .add_flow_sample(0 * lift_scale, 0 * flow_attenuation)
        .add_flow_sample(50 * lift_scale, 40 * flow_attenuation)
        .add_flow_sample(100 * lift_scale, 80 * flow_attenuation)
        .add_flow_sample(150 * lift_scale, 125 * flow_attenuation)
        .add_flow_sample(200 * lift_scale, 160 * flow_attenuation)
        .add_flow_sample(250 * lift_scale, 190 * flow_attenuation)
        .add_flow_sample(300 * lift_scale, 210 * flow_attenuation)
        .add_flow_sample(350 * lift_scale, 225 * flow_attenuation)
        .add_flow_sample(400 * lift_scale, 230 * flow_attenuation)
        .add_flow_sample(450 * lift_scale, 240 * flow_attenuation)

    function exhaust_flow(50 * units.thou)
    exhaust_flow
        .add_flow_sample(0 * lift_scale, 0 * flow_attenuation)
        .add_flow_sample(50 * lift_scale, 30 * flow_attenuation)
        .add_flow_sample(100 * lift_scale, 70 * flow_attenuation)
        .add_flow_sample(150 * lift_scale, 100 * flow_attenuation)
        .add_flow_sample(200 * lift_scale, 125 * flow_attenuation)
        .add_flow_sample(250 * lift_scale, 140 * flow_attenuation)
        .add_flow_sample(300 * lift_scale, 150 * flow_attenuation)
        .add_flow_sample(350 * lift_scale, 160 * flow_attenuation)
        .add_flow_sample(400 * lift_scale, 165 * flow_attenuation)
        .add_flow_sample(450 * lift_scale, 170 * flow_attenuation)

    cylinder_head head(
        chamber_volume: chamber_volume,
        intake_runner_volume: intake_runner_volume,
        intake_runner_cross_section_area: intake_runner_cross_section_area,
        exhaust_runner_volume: exhaust_runner_volume,
        exhaust_runner_cross_section_area: exhaust_runner_cross_section_area,

        intake_port_flow: intake_flow,
        exhaust_port_flow: exhaust_flow,
        intake_camshaft: intake_camshaft,
        exhaust_camshaft: exhaust_camshaft,
        flip_display: flip_display
    )
}

private node hayabusa_camshaft {
    input lobe_profile;
    input intake_lobe_profile: lobe_profile;
    input exhaust_lobe_profile: lobe_profile;
    input lobe_separation: 114 * units.deg;
    input intake_lobe_center: lobe_separation;
    input exhaust_lobe_center: lobe_separation;
    input advance: 0 * units.deg; 
    input base_radius: 0.75 * units.inch;

    output intake_cam_0: _intake_cam_0;
    output exhaust_cam_0: _exhaust_cam_0;

    camshaft_parameters params (
        advance: advance,
        base_radius: base_radius
    )

    camshaft _intake_cam_0(params, lobe_profile: intake_lobe_profile)
    camshaft _exhaust_cam_0(params, lobe_profile: exhaust_lobe_profile)

    label rot180(180 * units.deg)
    label rot360(360 * units.deg)

    _exhaust_cam_0
        .add_lobe(rot360 - exhaust_lobe_center + (0.0 / 4) * cycle)
        .add_lobe(rot360 - exhaust_lobe_center + (1.0 / 4) * cycle)
        .add_lobe(rot360 - exhaust_lobe_center + (3.0 / 4) * cycle)
        .add_lobe(rot360 - exhaust_lobe_center + (2.0 / 4) * cycle)
    _intake_cam_0
        .add_lobe(rot360 + intake_lobe_center + (0.0 / 4) * cycle)
        .add_lobe(rot360 + intake_lobe_center + (1.0 / 4) * cycle)
        .add_lobe(rot360 + intake_lobe_center + (3.0 / 4) * cycle)
        .add_lobe(rot360 + intake_lobe_center + (2.0 / 4) * cycle)
}

public node hayabusa_i4 {
    alias output __out: engine;

    engine engine(
        name: "Suzuki Hayabusa I4",
        starter_torque: 70 * units.lb_ft,
        starter_speed: 500 * units.rpm,
        redline: 11000 * units.rpm,
        fuel: fuel(
            max_turbulence_effect: 5.5,
            max_dilution_effect: 1000.0,
            max_burning_efficiency: 1.0,
            burning_efficiency_randomness: 0.0
        ),
        throttle_gamma: 2.0,
        hf_gain: 0.00407,
        noise: 0.292,
        jitter: 0.062,
        simulation_frequency: 20000
    )

    wires wires()

    label stroke(65 * units.mm)
    label bore(81 * units.mm)
    label rod_length(4.705 * units.inch)
    label compression_height(1.0 * units.inch)

    crankshaft c0(
        throw: stroke / 2,
        flywheel_mass: 10 * units.lb,
        mass: 24.8 * units.lb,
        friction_torque: 1.0 * units.lb_ft,
        moment_of_inertia: 0.22986844776863666 * 0.2,
        position_x: 0.0,
        position_y: 0.0,
        tdc: 90 * units.deg
    )

    rod_journal rj0(angle: 0.0 * units.deg)
    rod_journal rj1(angle: 180.0 * units.deg)
    rod_journal rj2(angle: 180.0 * units.deg)
    rod_journal rj3(angle: 0.0 * units.deg)
    c0
        .add_rod_journal(rj0)
        .add_rod_journal(rj1)
        .add_rod_journal(rj2)
        .add_rod_journal(rj3)

    piston_parameters piston_params(
        mass: 303.5 * units.g,
        compression_height: compression_height,
        wrist_pin_position: 0.0,
        displacement: 0.0
    )

    connecting_rod_parameters cr_params(
        mass: 395.837 * units.g,
        moment_of_inertia: 0.0015884918028487504,
        center_of_mass: 0.0,
        length: rod_length
    )

    intake intake(
        plenum_volume: 4.5 * units.L,
        plenum_cross_section_area: 10.0 * units.cm2,
        intake_flow_rate: k_carb(800.0),
        runner_flow_rate: k_carb(300.0),
        runner_length: 10.0 * units.inch,
        idle_flow_rate: k_carb(0.0),
        idle_throttle_plate_position: 0.999,
        velocity_decay: 0.5
    )

    exhaust_system_parameters es_params(
        outlet_flow_rate: k_carb(1000.0),
        primary_tube_length: 40.0 * units.inch,
        primary_flow_rate: k_carb(500.0),
        velocity_decay: 1.0,
        volume: 10.0 * units.L
    )

    exhaust_system exhaust0(
        es_params,
        audio_volume: 1.0 * 0.25,
        impulse_response: ir_lib.minimal_muffling_03
    )

    exhaust_system exhaust1(
        es_params,
        audio_volume: 2.0 * 0.25,
        impulse_response: ir_lib.minimal_muffling_03
    )

    cylinder_bank_parameters bank_params(
        bore: bore,
        deck_height: stroke / 2 + rod_length + compression_height
    )

    cylinder_bank b0(bank_params, angle: 0.0 * units.deg)
    b0
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.001)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj0,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire1,
            sound_attenuation: 0.9
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.002)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj1,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire2,
            sound_attenuation: 0.8
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.001)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj2,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire3,
            sound_attenuation: 1.1
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.002)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj3,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire4,
            sound_attenuation: 0.9
        )

    engine
        .add_cylinder_bank(b0)

    engine.add_crankshaft(c0)

    harmonic_cam_lobe intake_lobe(
        duration_at_50_thou: 240 * units.deg,
        gamma: 1.2,
        lift: 345 * units.thou,
        steps: 100
    )

    harmonic_cam_lobe exhaust_lobe(
        duration_at_50_thou: 220 * units.deg,
        gamma: 1.2,
        lift: 294 * units.thou,
        steps: 100
    )

    hayabusa_camshaft camshaft(
        lobe_profile: "N/A",
        intake_lobe_profile: intake_lobe,
        exhaust_lobe_profile: exhaust_lobe,
        intake_lobe_center: 105 * units.deg,
        exhaust_lobe_center: 100 * units.deg,
        base_radius: 500 * units.thou
    )

    b0.set_cylinder_head (
        hayabusa_head(
            intake_camshaft: camshaft.intake_cam_0,
            exhaust_camshaft: camshaft.exhaust_cam_0
        )
    )

    function timing_curve(1000 * units.rpm)
    timing_curve
        .add_sample(0000 * units.rpm, 25 * units.deg)
        .add_sample(1000 * units.rpm, 25 * units.deg)
        .add_sample(2000 * units.rpm, 30 * units.deg)
        .add_sample(3000 * units.rpm, 40 * units.deg)
        .add_sample(4000 * units.rpm, 40 * units.deg)

    ignition_module ignition_module(
        timing_curve: timing_curve,
        rev_limit: 11500 * units.rpm,
        limiter_duration: 0.05)
    ignition_module
            .connect_wire(wires.wire1, (0.0 / 4.0) * cycle)
            .connect_wire(wires.wire2, (1.0 / 4.0) * cycle)
            .connect_wire(wires.wire4, (2.0 / 4.0) * cycle)
            .connect_wire(wires.wire3, (3.0 / 4.0) * cycle)

    engine.add_ignition_module(ignition_module)
}

private node hayabusa_transmission {
    alias output __out: transmission;

    transmission transmission(
        max_clutch_torque: 200 * units.lb_ft
    )

    transmission.add_gear(2.615)
    transmission.add_gear(1.937)
    transmission.add_gear(1.526)
    transmission.add_gear(1.285)
    transmission.add_gear(1.136)
    transmission.add_gear(1.043)
}

private node hayabusa {
    alias output __out:
        vehicle(
            mass: 563 * units.lb,
            drag_coefficient: 0.1,
            cross_sectional_area: (20 * units.inch) * (47 * units.inch),
            diff_ratio: 2.353,
            tire_radius: 8.5 * units.inch,
            rolling_resistance: 100 * units.N
        );
}

public node main {
    set_engine(hayabusa_i4())
    set_transmission(hayabusa_transmission())
    set_vehicle(hayabusa())
}
`,i=`import "engine_sim.mr"

units units()
constants constants()
impulse_response_library ir_lib()
label cycle(2 * 360 * units.deg)

private node wires {
    output wire1: ignition_wire();
    output wire2: ignition_wire();
    output wire3: ignition_wire();
    output wire4: ignition_wire();
}

private node honda_vtec_head {
    input camshaft_set;
    input chamber_volume: 41.6 * units.cc;
    input intake_runner_volume: 149.6 * units.cc;
    input intake_runner_cross_section_area: 1.35 * units.inch * 1.35 * units.inch;
    input exhaust_runner_volume: 50.0 * units.cc;
    input exhaust_runner_cross_section_area: 1.25 * units.inch * 1.25 * units.inch;

    input flow_attenuation: 1.0;
    input lift_scale: 1.0;
    input flip_display: false;
    alias output __out: head;

    function intake_flow(50 * units.thou)
    intake_flow
        .add_flow_sample(0 * lift_scale, 0 * flow_attenuation)
        .add_flow_sample(50 * lift_scale, 50 * flow_attenuation)
        .add_flow_sample(100 * lift_scale, 80 * flow_attenuation)
        .add_flow_sample(150 * lift_scale, 125 * flow_attenuation)
        .add_flow_sample(200 * lift_scale, 160 * flow_attenuation)
        .add_flow_sample(250 * lift_scale, 190 * flow_attenuation)
        .add_flow_sample(300 * lift_scale, 210 * flow_attenuation)
        .add_flow_sample(350 * lift_scale, 225 * flow_attenuation)
        .add_flow_sample(400 * lift_scale, 230 * flow_attenuation)
        .add_flow_sample(450 * lift_scale, 250 * flow_attenuation)

    function exhaust_flow(50 * units.thou)
    exhaust_flow
        .add_flow_sample(0 * lift_scale, 0 * flow_attenuation)
        .add_flow_sample(50 * lift_scale, 50 * flow_attenuation)
        .add_flow_sample(100 * lift_scale, 80 * flow_attenuation)
        .add_flow_sample(150 * lift_scale, 110 * flow_attenuation)
        .add_flow_sample(200 * lift_scale, 130 * flow_attenuation)
        .add_flow_sample(250 * lift_scale, 150 * flow_attenuation)
        .add_flow_sample(300 * lift_scale, 160 * flow_attenuation)
        .add_flow_sample(350 * lift_scale, 170 * flow_attenuation)
        .add_flow_sample(400 * lift_scale, 170 * flow_attenuation)
        .add_flow_sample(450 * lift_scale, 170 * flow_attenuation)

    generic_cylinder_head head(
        chamber_volume: chamber_volume,
        intake_runner_volume: intake_runner_volume,
        intake_runner_cross_section_area: intake_runner_cross_section_area,
        exhaust_runner_volume: exhaust_runner_volume,
        exhaust_runner_cross_section_area: exhaust_runner_cross_section_area,

        intake_port_flow: intake_flow,
        exhaust_port_flow: exhaust_flow,
        valvetrain: vtec_valvetrain(
            vtec_intake_camshaft: camshaft_set.vtec_intake_cam,
            vtec_exhaust_camshaft: camshaft_set.vtec_exhaust_cam,
            intake_camshaft: camshaft_set.intake_cam,
            exhaust_camshaft: camshaft_set.exhaust_cam
        ),
        flip_display: flip_display
    )
}

private node honda_vtec_camshaft {
    input lobe_profile;
    input intake_lobe_profile: lobe_profile;
    input exhaust_lobe_profile: lobe_profile;

    input vtec_lobe_profile;
    input vtec_intake_lobe_profile: vtec_lobe_profile;
    input vtec_exhaust_lobe_profile: vtec_lobe_profile;

    input lobe_separation: 114 * units.deg;
    input intake_lobe_center: lobe_separation;
    input exhaust_lobe_center: lobe_separation;
    input vtec_lobe_separation: 110 * units.deg;
    input vtec_intake_lobe_center: vtec_lobe_separation;
    input vtec_exhaust_lobe_center: vtec_lobe_separation;   
    input advance: 0 * units.deg; 
    input base_radius: 1.0 * units.inch;

    output intake_cam: _intake_cam;
    output exhaust_cam: _exhaust_cam;
    output vtec_intake_cam: _vtec_intake_cam;
    output vtec_exhaust_cam: _vtec_exhaust_cam;

    camshaft_parameters params (
        advance: advance,
        base_radius: base_radius
    )

    camshaft _intake_cam(params, lobe_profile: intake_lobe_profile)
    camshaft _exhaust_cam(params, lobe_profile: exhaust_lobe_profile)
    camshaft _vtec_intake_cam(params, lobe_profile: vtec_intake_lobe_profile)
    camshaft _vtec_exhaust_cam(params, lobe_profile: vtec_exhaust_lobe_profile)

    label rot180(180 * units.deg)
    label rot360(360 * units.deg)

    _exhaust_cam
        .add_lobe(rot360 + exhaust_lobe_center - (0.0 / 4) * cycle)
        .add_lobe(rot360 + exhaust_lobe_center - (3.0 / 4) * cycle)
        .add_lobe(rot360 + exhaust_lobe_center - (1.0 / 4) * cycle)
        .add_lobe(rot360 + exhaust_lobe_center - (2.0 / 4) * cycle)
    _intake_cam
        .add_lobe(rot360 - intake_lobe_center - (0.0 / 4) * cycle)
        .add_lobe(rot360 - intake_lobe_center - (3.0 / 4) * cycle)
        .add_lobe(rot360 - intake_lobe_center - (1.0 / 4) * cycle)
        .add_lobe(rot360 - intake_lobe_center - (2.0 / 4) * cycle)
    _vtec_exhaust_cam
        .add_lobe(rot360 + vtec_exhaust_lobe_center - (0.0 / 4) * cycle)
        .add_lobe(rot360 + vtec_exhaust_lobe_center - (3.0 / 4) * cycle)
        .add_lobe(rot360 + vtec_exhaust_lobe_center - (1.0 / 4) * cycle)
        .add_lobe(rot360 + vtec_exhaust_lobe_center - (2.0 / 4) * cycle)
    _vtec_intake_cam
        .add_lobe(rot360 - vtec_intake_lobe_center - (0.0 / 4) * cycle)
        .add_lobe(rot360 - vtec_intake_lobe_center - (3.0 / 4) * cycle)
        .add_lobe(rot360 - vtec_intake_lobe_center - (1.0 / 4) * cycle)
        .add_lobe(rot360 - vtec_intake_lobe_center - (2.0 / 4) * cycle)
}

public node honda_vtec_i4 {
    alias output __out: engine;

    engine engine(
        name: "Honda B18C5 [VTEC, I4]",
        starter_torque: 70 * units.lb_ft,
        starter_speed: -500 * units.rpm,
        redline: 8400 * units.rpm,
        fuel: fuel(
            max_turbulence_effect: 2.5,
            max_burning_efficiency: 0.75
        ),
        throttle_gamma: 2.0,
        hf_gain: 0.002,
        noise: 0.253,
        jitter: 0.195,
        simulation_frequency: 20000
    )

    wires wires()

    label stroke(87.2 * units.mm)
    label bore(81 * units.mm)
    label rod_length(5.430 * units.inch)
    label compression_height(1.0 * units.inch)

    crankshaft c0(
        throw: stroke / 2,
        flywheel_mass: 10 * units.lb,
        mass: 35.5 * units.lb,
        friction_torque: 1.0 * units.lb_ft,
        moment_of_inertia: 0.22986844776863666 * 0.5,
        position_x: 0.0,
        position_y: 0.0,
        tdc: 90 * units.deg
    )

    rod_journal rj0(angle: 0.0 * units.deg)
    rod_journal rj1(angle: 180.0 * units.deg)
    rod_journal rj2(angle: 180.0 * units.deg)
    rod_journal rj3(angle: 0.0 * units.deg)
    c0
        .add_rod_journal(rj0)
        .add_rod_journal(rj1)
        .add_rod_journal(rj2)
        .add_rod_journal(rj3)

    piston_parameters piston_params(
        mass: 303.5 * units.g,
        compression_height: compression_height,
        wrist_pin_position: 0.0,
        displacement: 0.0
    )

    connecting_rod_parameters cr_params(
        mass: 395.837 * units.g,
        moment_of_inertia: 0.0015884918028487504,
        center_of_mass: 0.0,
        length: rod_length
    )

    intake intake(
        plenum_volume: 1.325 * units.L,
        plenum_cross_section_area: 20.0 * units.cm2,
        intake_flow_rate: k_carb(800.0),
        runner_flow_rate: k_carb(250.0),
        runner_length: 7.0 * units.inch,
        idle_flow_rate: k_carb(0.0),
        idle_throttle_plate_position: 0.9989,
        velocity_decay: 0.5
    )

    exhaust_system_parameters es_params(
        outlet_flow_rate: k_carb(1000.0),
        primary_tube_length: 10.0 * units.inch,
        primary_flow_rate: k_carb(200.0),
        velocity_decay: 1.0,
        volume: 100.0 * units.L
    )

    exhaust_system exhaust0(
        es_params,
        audio_volume: 8 * 0.75,
        impulse_response: ir_lib.mild_exhaust_0
    )

    exhaust_system exhaust1(
        es_params,
        audio_volume: 8 * 1.0,
        impulse_response: ir_lib.mild_exhaust_0
    )

    cylinder_bank_parameters bank_params(
        bore: bore,
        deck_height: stroke / 2 + rod_length + compression_height
    )

    cylinder_bank b0(bank_params, angle: 0.0 * units.deg)
    b0
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.001)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj0,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire1,
            sound_attenuation: 0.9
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.002)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj1,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire2,
            sound_attenuation: 1.1
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.001)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj2,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire3,
            sound_attenuation: 0.8
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.002)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj3,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire4,
            sound_attenuation: 0.9
        )

    engine
        .add_cylinder_bank(b0)

    engine.add_crankshaft(c0)

    harmonic_cam_lobe intake_lobe(
        duration_at_50_thou: 210 * units.deg,
        gamma: 1.0,
        lift: 6.9 * units.mm,
        steps: 100
    )

    harmonic_cam_lobe exhaust_lobe(
        duration_at_50_thou: 190 * units.deg,
        gamma: 1.0,
        lift: 6.5 * units.mm,
        steps: 100
    )

    harmonic_cam_lobe vtec_intake_lobe(
        duration_at_50_thou: 240 * units.deg,
        gamma: 0.5,
        lift: 11.5 * units.mm,
        steps: 100
    )

    harmonic_cam_lobe vtec_exhaust_lobe(
        duration_at_50_thou: 232 * units.deg,
        gamma: 0.5,
        lift: 10.5 * units.mm,
        steps: 100
    )

    honda_vtec_camshaft camshaft(
        lobe_profile: "N/A",
        vtec_lobe_profile: "N/A",

        intake_lobe_profile: intake_lobe,
        exhaust_lobe_profile: exhaust_lobe,
        vtec_intake_lobe_profile: vtec_intake_lobe,
        vtec_exhaust_lobe_profile: vtec_exhaust_lobe,
        intake_lobe_center: 116 * units.deg,
        exhaust_lobe_center: 116 * units.deg,
        vtec_intake_lobe_center: 100 * units.deg,
        vtec_exhaust_lobe_center: 100 * units.deg,
        base_radius: 500 * units.thou
    )

    b0.set_cylinder_head (
        honda_vtec_head(
            camshaft_set: camshaft
        )
    )

    function timing_curve(1000 * units.rpm)
    timing_curve
        .add_sample(0000 * units.rpm, -25 * units.deg)
        .add_sample(1000 * units.rpm, -25 * units.deg)
        .add_sample(2000 * units.rpm, -30 * units.deg)
        .add_sample(3000 * units.rpm, -40 * units.deg)
        .add_sample(4000 * units.rpm, -40 * units.deg)

    ignition_module ignition_module(
        timing_curve: timing_curve,
        rev_limit: 9400 * units.rpm, //43244374
        limiter_duration: 0.05)
    ignition_module
            .connect_wire(wires.wire1, (0.0 / 4.0) * cycle)
            .connect_wire(wires.wire3, (3.0 / 4.0) * cycle)
            .connect_wire(wires.wire4, (2.0 / 4.0) * cycle)
            .connect_wire(wires.wire2, (1.0 / 4.0) * cycle)

    engine.add_ignition_module(ignition_module)
}

private node integra_type_r {
    alias output __out:
        vehicle(
            mass: 2400 * units.lb,
            drag_coefficient: 0.2,
            cross_sectional_area: (66 * units.inch) * (50 * units.inch),
            diff_ratio: 3.55,
            tire_radius: 10 * units.inch,
            rolling_resistance: 300 * units.N
        );
}

private node integra_type_r_transmission {
    alias output __out:
        transmission(
            max_clutch_torque: 300 * units.lb_ft
        )
        .add_gear(3.23)
        .add_gear(2.105)
        .add_gear(1.458)
        .add_gear(1.107)
        .add_gear(0.848);
}

public node main {
    set_engine(honda_vtec_i4())
    set_vehicle(integra_type_r())
    set_transmission(integra_type_r_transmission())
}
`,a=`import "engine_sim.mr"

units units()
constants constants()
impulse_response_library ir_lib()
label cycle(2 * 360 * units.deg)

private node wires {
    output wire1: ignition_wire();
    output wire2: ignition_wire();
    output wire3: ignition_wire();
    output wire4: ignition_wire();
}

private node ej25_head {
    input intake_camshaft;
    input exhaust_camshaft;
    input chamber_volume: 67 * units.cc;
    input intake_runner_volume: 149.6 * units.cc;
    input intake_runner_cross_section_area: 1.35 * units.inch * 1.35 * units.inch;
    input exhaust_runner_volume: 50.0 * units.cc;
    input exhaust_runner_cross_section_area: 1.25 * units.inch * 1.25 * units.inch;

    input flow_attenuation: 1.0;
    input lift_scale: 1.0;
    input flip_display: false;
    alias output __out: head;

    function intake_flow(50 * units.thou)
    intake_flow
        .add_flow_sample(0 * lift_scale, 0 * flow_attenuation)
        .add_flow_sample(50 * lift_scale, 58 * flow_attenuation)
        .add_flow_sample(100 * lift_scale, 103 * flow_attenuation)
        .add_flow_sample(150 * lift_scale, 156 * flow_attenuation)
        .add_flow_sample(200 * lift_scale, 214 * flow_attenuation)
        .add_flow_sample(250 * lift_scale, 249 * flow_attenuation)
        .add_flow_sample(300 * lift_scale, 268 * flow_attenuation)
        .add_flow_sample(350 * lift_scale, 280 * flow_attenuation)
        .add_flow_sample(400 * lift_scale, 280 * flow_attenuation)
        .add_flow_sample(450 * lift_scale, 281 * flow_attenuation)

    function exhaust_flow(50 * units.thou)
    exhaust_flow
        .add_flow_sample(0 * lift_scale, 0 * flow_attenuation)
        .add_flow_sample(50 * lift_scale, 37 * flow_attenuation)
        .add_flow_sample(100 * lift_scale, 72 * flow_attenuation)
        .add_flow_sample(150 * lift_scale, 113 * flow_attenuation)
        .add_flow_sample(200 * lift_scale, 160 * flow_attenuation)
        .add_flow_sample(250 * lift_scale, 196 * flow_attenuation)
        .add_flow_sample(300 * lift_scale, 222 * flow_attenuation)
        .add_flow_sample(350 * lift_scale, 235 * flow_attenuation)
        .add_flow_sample(400 * lift_scale, 245 * flow_attenuation)
        .add_flow_sample(450 * lift_scale, 246 * flow_attenuation)

    generic_cylinder_head head(
        chamber_volume: chamber_volume,
        intake_runner_volume: intake_runner_volume,
        intake_runner_cross_section_area: intake_runner_cross_section_area,
        exhaust_runner_volume: exhaust_runner_volume,
        exhaust_runner_cross_section_area: exhaust_runner_cross_section_area,

        intake_port_flow: intake_flow,
        exhaust_port_flow: exhaust_flow,
        valvetrain: standard_valvetrain(
            intake_camshaft: intake_camshaft,
            exhaust_camshaft: exhaust_camshaft
        ),
        flip_display: flip_display
    )
}

private node ej25_camshaft {
    input lobe_profile;
    input intake_lobe_profile: lobe_profile;
    input exhaust_lobe_profile: lobe_profile;
    input lobe_separation: 114 * units.deg;
    input intake_lobe_center: lobe_separation;
    input exhaust_lobe_center: lobe_separation;  
    input advance: 0 * units.deg; 
    input base_radius: 1.0 * units.inch;

    output intake_cam_0: _intake_cam_0;
    output exhaust_cam_0: _exhaust_cam_0;

    output intake_cam_1: _intake_cam_1;
    output exhaust_cam_1: _exhaust_cam_1;

    camshaft_parameters params (
        advance: advance,
        base_radius: base_radius
    )

    camshaft _intake_cam_0(params, lobe_profile: intake_lobe_profile)
    camshaft _exhaust_cam_0(params, lobe_profile: exhaust_lobe_profile)
    camshaft _intake_cam_1(params, lobe_profile: intake_lobe_profile)
    camshaft _exhaust_cam_1(params, lobe_profile: exhaust_lobe_profile)

    label rot180(180 * units.deg)
    label rot360(360 * units.deg)

    _exhaust_cam_0
        .add_lobe(rot360 - exhaust_lobe_center + (0.0 / 4) * cycle)
        .add_lobe(rot360 - exhaust_lobe_center + (1.0 / 4) * cycle)
    _intake_cam_0
        .add_lobe(rot360 + intake_lobe_center + (0.0 / 4) * cycle)
        .add_lobe(rot360 + intake_lobe_center + (1.0 / 4) * cycle)

    _exhaust_cam_1
        .add_lobe(rot360 - exhaust_lobe_center + (2.0 / 4) * cycle)
        .add_lobe(rot360 - exhaust_lobe_center + (3.0 / 4) * cycle)
    _intake_cam_1
        .add_lobe(rot360 + intake_lobe_center + (2.0 / 4) * cycle)
        .add_lobe(rot360 + intake_lobe_center + (3.0 / 4) * cycle)
}

public node subaru_ej25 {
    alias output __out: engine;

    engine engine(
        name: "Subaru EJ25",
        starter_torque: 70 * units.lb_ft,
        starter_speed: 500 * units.rpm,
        redline: 6500 * units.rpm,
        fuel: fuel(
            max_turbulence_effect: 2.5,
            max_burning_efficiency: 0.75
        ),
        throttle_gamma: 2.0,
        hf_gain: 0.01,
        noise: 1.0,
        jitter: 0.5,
        simulation_frequency: 20000
    )

    wires wires()

    label stroke(79 * units.mm)
    label bore(99.5 * units.mm)
    label rod_length(5.142 * units.inch)
    label rod_mass(535 * units.g)
    label compression_height(1.0 * units.inch)
    label crank_mass(9.39 * units.kg)
    label flywheel_mass(6.8 * units.kg)
    label flywheel_radius(6 * units.inch)

    label crank_moment(
        disk_moment_of_inertia(mass: crank_mass, radius: stroke / 2)
    )
    label flywheel_moment(
        disk_moment_of_inertia(mass: flywheel_mass, radius: flywheel_radius)
    )
    label other_moment( // Moment from cams, pulleys, etc [estimated]
        disk_moment_of_inertia(mass: 10 * units.kg, radius: 6.0 * units.cm)
    )

    crankshaft c0(
        throw: stroke / 2,
        flywheel_mass: flywheel_mass,
        mass: crank_mass,
        friction_torque: 1.0 * units.lb_ft,
        moment_of_inertia:
            crank_moment + flywheel_moment + other_moment,
        position_x: 0.0,
        position_y: 0.0,
        tdc: 180 * units.deg
    )

    rod_journal rj0(angle: 0.0 * units.deg)
    rod_journal rj1(angle: 180.0 * units.deg)
    rod_journal rj2(angle: 0.0 * units.deg)
    rod_journal rj3(angle: 180.0 * units.deg)
    c0
        .add_rod_journal(rj0)
        .add_rod_journal(rj1)
        .add_rod_journal(rj2)
        .add_rod_journal(rj3)

    piston_parameters piston_params(
        mass: (414 + 152) * units.g, // 414 - piston mass, 152 - pin weight
        compression_height: compression_height,
        wrist_pin_position: 0.0,
        displacement: 0.0
    )

    connecting_rod_parameters cr_params(
        mass: rod_mass,
        moment_of_inertia: rod_moment_of_inertia(
            mass: rod_mass,
            length: rod_length
        ),
        center_of_mass: 0.0,
        length: rod_length
    )

    intake intake(
        plenum_volume: 1.325 * units.L,
        plenum_cross_section_area: 20.0 * units.cm2,
        intake_flow_rate: k_carb(800.0),
        runner_flow_rate: k_carb(250.0),
        runner_length: 12.0 * units.inch,
        idle_flow_rate: k_carb(0.0),
        idle_throttle_plate_position: 0.9985,
        velocity_decay: 0.5
    )

    exhaust_system_parameters es_params(
        outlet_flow_rate: k_carb(1000.0),
        primary_tube_length: 10.0 * units.inch,
        primary_flow_rate: k_carb(200.0),
        velocity_decay: 1.0,
        volume: 100.0 * units.L
    )

    exhaust_system exhaust0(
        es_params,
        audio_volume: 0.5 * 8,
        impulse_response: ir_lib.mild_exhaust_0
    )
    exhaust_system exhaust1(
        es_params,
        audio_volume: 1.0 * 8,
        impulse_response: ir_lib.mild_exhaust_0
    )

    cylinder_bank_parameters bank_params(
        bore: bore,
        deck_height: stroke / 2 + rod_length + compression_height
    )

    cylinder_bank b0(bank_params, angle: 90.0 * units.deg)
    cylinder_bank b1(bank_params, angle: -90.0 * units.deg)
    b0
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.001)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj0,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire1
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.002)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj3,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire3
        )
        .set_cylinder_head(
            ej25_head(
                flip_display: true,
                intake_camshaft: camshaft.intake_cam_0,
                exhaust_camshaft: camshaft.exhaust_cam_0)
        )
    b1
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.001)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj1,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire2
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.002)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj2,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire4
        )
        .set_cylinder_head(
            ej25_head(
                intake_camshaft: camshaft.intake_cam_1,
                exhaust_camshaft: camshaft.exhaust_cam_1)
        )

    engine
        .add_cylinder_bank(b0)
        .add_cylinder_bank(b1)

    engine.add_crankshaft(c0)

    harmonic_cam_lobe intake_lobe(
        duration_at_50_thou: 232 * units.deg,
        gamma: 2.0,
        lift: 9.78 * units.mm,
        steps: 100
    )

    harmonic_cam_lobe exhaust_lobe(
        duration_at_50_thou: 236 * units.deg,
        gamma: 2.0,
        lift: 9.60 * units.mm,
        steps: 100
    )

    ej25_camshaft camshaft(
        lobe_profile: "N/A",

        intake_lobe_profile: intake_lobe,
        exhaust_lobe_profile: exhaust_lobe,
        intake_lobe_center: 117 * units.deg,
        exhaust_lobe_center: 112 * units.deg,
        base_radius: (34.0 / 2) * units.mm
    )

    function timing_curve(1000 * units.rpm)
    timing_curve
        .add_sample(0000 * units.rpm, 25 * units.deg)
        .add_sample(1000 * units.rpm, 25 * units.deg)
        .add_sample(2000 * units.rpm, 30 * units.deg)
        .add_sample(3000 * units.rpm, 40 * units.deg)
        .add_sample(4000 * units.rpm, 40 * units.deg)

    ignition_module ignition_module(
        timing_curve: timing_curve,
        rev_limit: 6500 * units.rpm,
        limiter_duration: 0.08)
    ignition_module
            .connect_wire(wires.wire1, (0.0 / 4.0) * cycle)
            .connect_wire(wires.wire3, (1.0 / 4.0) * cycle)
            .connect_wire(wires.wire2, (2.0 / 4.0) * cycle)
            .connect_wire(wires.wire4, (3.0 / 4.0) * cycle)

    engine.add_ignition_module(ignition_module)
}

private node impreza {
    alias output __out:
        vehicle(
            mass: 2700 * units.lb,
            drag_coefficient: 0.2,
            cross_sectional_area: (66 * units.inch) * (56 * units.inch),
            diff_ratio: 3.9,
            tire_radius: 10 * units.inch,
            rolling_resistance: 300 * units.N
        );
}

private node impreza_transmission {
    alias output __out:
        transmission(
            max_clutch_torque: 300 * units.lb_ft
        )
        .add_gear(3.636)
        .add_gear(2.375)
        .add_gear(1.761)
        .add_gear(1.346)
        .add_gear(0.971)
        .add_gear(0.756);
}

public node main {
    set_engine(subaru_ej25())
    set_vehicle(impreza())
    set_transmission(impreza_transmission())
}
`,o=`import "engine_sim.mr"

units units()
constants constants()
impulse_response_library ir_lib()

private node wires {
    output wire1: ignition_wire();
    output wire2: ignition_wire();
    output wire3: ignition_wire();
    output wire4: ignition_wire();
    output wire5: ignition_wire();
}

label cycle(2 * 360 * units.deg)
public node wb_ignition {
    input wires;
    input timing_curve;
    input rev_limit: 7500 * units.rpm;
    alias output __out:
        ignition_module(
            timing_curve: timing_curve,
            rev_limit: rev_limit,
            limiter_duration: 0.1
        )
            .connect_wire(wires.wire1, (0.0 / 5.0) * cycle)
            .connect_wire(wires.wire2, (1.0 / 5.0) * cycle)
            .connect_wire(wires.wire4, (2.0 / 5.0) * cycle)
            .connect_wire(wires.wire5, (3.0 / 5.0) * cycle)
            .connect_wire(wires.wire3, (4.0 / 5.0) * cycle);
}

public node i5_camshaft_builder {
    input lobe_profile: comp_cams_magnum_11_450_8_lobe_profile();
    input intake_lobe_profile: lobe_profile;
    input exhaust_lobe_profile: lobe_profile;
    input lobe_separation: 110.0 * units.deg;
    input intake_lobe_center: lobe_separation;
    input exhaust_lobe_center: lobe_separation;
    input advance: 0.0 * units.deg;
    input base_radius: 0.75 * units.inch;

    output intake_cam: _intake_cam;
    output exhaust_cam: _exhaust_cam;

    camshaft_parameters params(
        advance: advance,
        base_radius: base_radius
    )

    camshaft _intake_cam(params, lobe_profile: intake_lobe_profile)
    camshaft _exhaust_cam(params, lobe_profile: exhaust_lobe_profile)

    label rot(2 * (360 / 5.0) * units.deg)
    label rot360(360 * units.deg)

    _exhaust_cam
        .add_lobe(rot360 - exhaust_lobe_center)
        .add_lobe((rot360 - exhaust_lobe_center) + 1 * rot)
        .add_lobe((rot360 - exhaust_lobe_center) + 4 * rot)
        .add_lobe((rot360 - exhaust_lobe_center) + 2 * rot)
        .add_lobe((rot360 - exhaust_lobe_center) + 3 * rot)

    _intake_cam
        .add_lobe(rot360 + intake_lobe_center)
        .add_lobe(rot360 + intake_lobe_center + 1 * rot)
        .add_lobe(rot360 + intake_lobe_center + 4 * rot)
        .add_lobe(rot360 + intake_lobe_center + 2 * rot)
        .add_lobe(rot360 + intake_lobe_center + 3 * rot)
}

private node audi_i5_head {
    input intake_camshaft;
    input exhaust_camshaft;
    input chamber_volume: 50 * units.cc;
    input intake_runner_volume: 149.6 * units.cc;
    input intake_runner_cross_section_area: 1.9 * units.inch * 1.9 * units.inch;
    input exhaust_runner_volume: 50.0 * units.cc;
    input exhaust_runner_cross_section_area: 1.25 * units.inch * 1.25 * units.inch;

    input flow_attenuation: 1.0;
    input lift_scale: 1.0;
    input flip_display: false;
    alias output __out: head;

    function intake_flow(50 * units.thou)
    intake_flow
        .add_flow_sample(0 * lift_scale, 0 * flow_attenuation)
        .add_flow_sample(50 * lift_scale, 58 * flow_attenuation)
        .add_flow_sample(100 * lift_scale, 103 * flow_attenuation)
        .add_flow_sample(150 * lift_scale, 156 * flow_attenuation)
        .add_flow_sample(200 * lift_scale, 214 * flow_attenuation)
        .add_flow_sample(250 * lift_scale, 249 * flow_attenuation)
        .add_flow_sample(300 * lift_scale, 268 * flow_attenuation)
        .add_flow_sample(350 * lift_scale, 280 * flow_attenuation)
        .add_flow_sample(400 * lift_scale, 280 * flow_attenuation)
        .add_flow_sample(450 * lift_scale, 281 * flow_attenuation)

    function exhaust_flow(50 * units.thou)
    exhaust_flow
        .add_flow_sample(0 * lift_scale, 0 * flow_attenuation)
        .add_flow_sample(50 * lift_scale, 37 * flow_attenuation)
        .add_flow_sample(100 * lift_scale, 72 * flow_attenuation)
        .add_flow_sample(150 * lift_scale, 113 * flow_attenuation)
        .add_flow_sample(200 * lift_scale, 160 * flow_attenuation)
        .add_flow_sample(250 * lift_scale, 196 * flow_attenuation)
        .add_flow_sample(300 * lift_scale, 222 * flow_attenuation)
        .add_flow_sample(350 * lift_scale, 235 * flow_attenuation)
        .add_flow_sample(400 * lift_scale, 245 * flow_attenuation)
        .add_flow_sample(450 * lift_scale, 246 * flow_attenuation)

    generic_cylinder_head head(
        chamber_volume: chamber_volume,
        intake_runner_volume: intake_runner_volume,
        intake_runner_cross_section_area: intake_runner_cross_section_area,
        exhaust_runner_volume: exhaust_runner_volume,
        exhaust_runner_cross_section_area: exhaust_runner_cross_section_area,

        intake_port_flow: intake_flow,
        exhaust_port_flow: exhaust_flow,
        valvetrain: standard_valvetrain(
            intake_camshaft: intake_camshaft,
            exhaust_camshaft: exhaust_camshaft
        ),
        flip_display: flip_display
    )
}

public node audi_i5_2_2L {
    alias output __out: engine;

    wires wires()

    engine engine(
        name: "Audi 2.3 inline 5",
        starter_torque: 200 * units.lb_ft,
        redline: 6000 * units.rpm,
        fuel: fuel(
            max_turbulence_effect: 2.5,
            max_burning_efficiency: 0.75),
        hf_gain: 0.01,
        noise: 1.0,
        jitter: 0.299,
        simulation_frequency: 17000
    )

    label stroke(79.5 * units.mm)
    label bore(86.4 * units.mm)
    label rod_length(5.142 * units.inch)
    label rod_mass(535 * units.g)
    label compression_height(32.8 * units.mm)
    label crank_mass(9.39 * units.kg)
    label flywheel_mass(6.8 * units.kg)
    label flywheel_radius(6 * units.inch)

    label crank_moment(
        disk_moment_of_inertia(mass: crank_mass, radius: stroke / 2)
    )
    label flywheel_moment(
        disk_moment_of_inertia(mass: flywheel_mass, radius: flywheel_radius)
    )
    label other_moment( // Moment from cams, pulleys, etc [estimated]
        disk_moment_of_inertia(mass: 20 * units.kg, radius: 8.0 * units.cm)
    )

    crankshaft c0(
        throw: stroke / 2,
        flywheel_mass: flywheel_mass,
        mass: crank_mass,
        friction_torque: 5.0 * units.lb_ft,
        moment_of_inertia:
            crank_moment + flywheel_moment + other_moment,
        position_x: 0.0,
        position_y: 0.0,
        tdc: constants.pi / 2
    )

    rod_journal rj0(angle: (0.0 / 5.0) * 360 * units.deg)
	rod_journal rj1(angle: (2.0 / 5.0) * 360 * units.deg)
	rod_journal rj2(angle: (3.0 / 5.0) * 360 * units.deg)
	rod_journal rj3(angle: (4.0 / 5.0) * 360 * units.deg)
    rod_journal rj4(angle: (1.0 / 5.0) * 360 * units.deg)

    c0
        .add_rod_journal(rj0)
        .add_rod_journal(rj1)
        .add_rod_journal(rj2)
        .add_rod_journal(rj3)
        .add_rod_journal(rj4)

    piston_parameters piston_params(
        mass: (414 + 152) * units.g, // 414 - piston mass, 152 - pin weight
        blowby: 0,
        compression_height: compression_height,
        wrist_pin_position: 0 * units.mm,
        displacement: 0.0
    )

    connecting_rod_parameters cr_params(
        mass: rod_mass,
        moment_of_inertia: rod_moment_of_inertia(
            mass: rod_mass,
            length: rod_length
        ),
        center_of_mass: 0.0,
        length: rod_length
    )

    cylinder_bank_parameters bank_params(
        bore: bore,
        deck_height: stroke / 2 + rod_length + compression_height
    )

    intake intake(
        plenum_volume: 1.0 * units.L,
        plenum_cross_section_area: 10.0 * units.cm2,
        intake_flow_rate: k_carb(350.0),
        runner_flow_rate: k_carb(175.0),
        runner_length: 5.0 * units.inch,
        idle_flow_rate: k_carb(0.0),
        idle_throttle_plate_position: 0.993
    )

    exhaust_system_parameters es_params(
        outlet_flow_rate: k_carb(500.0),
        primary_tube_length: 10.0 * units.inch,
        primary_flow_rate: k_carb(100.0),
        velocity_decay: 1.0,
        volume: 50.0 * units.L
    )

    exhaust_system exhaust0(
        es_params, audio_volume: 1.0, impulse_response: ir_lib.mild_exhaust_0)
    exhaust_system exhaust1(
        es_params, audio_volume: 0.8, impulse_response: ir_lib.mild_exhaust_0)

    cylinder_bank b0(bank_params, angle: 0)
    b0
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.2)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj0,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire1,
            sound_attenuation: 0.9
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.6)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj1,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire2,
            sound_attenuation: 0.8
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.6)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj2,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire3,
            sound_attenuation: 0.9
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.4)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj3,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire4,
            sound_attenuation: 1.0
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.4)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj4,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire5,
            sound_attenuation: 1.1
        )

    engine
        .add_cylinder_bank(b0)

    engine.add_crankshaft(c0)

    harmonic_cam_lobe intake_lobe(
        duration_at_50_thou: 210 * units.deg,
        gamma: 2.0,
        lift: 9.78 * units.mm,
        steps: 100
    )

    harmonic_cam_lobe exhaust_lobe(
        duration_at_50_thou: 215 * units.deg,
        gamma: 2.0,
        lift: 9.60 * units.mm,
        steps: 100
    )

    i5_camshaft_builder camshaft(
        lobe_profile: "N/A",

        intake_lobe_profile: intake_lobe,
        exhaust_lobe_profile: exhaust_lobe,
        intake_lobe_center: 116 * units.deg,
        exhaust_lobe_center: 116 * units.deg,
        base_radius: (34.0 / 2) * units.mm
    )

    b0.set_cylinder_head (
        audi_i5_head(
            chamber_volume: 50 * units.cc,
            intake_camshaft: camshaft.intake_cam,
            exhaust_camshaft: camshaft.exhaust_cam,
            flow_attenuation: 0.9
        )
    )

    function timing_curve(1000 * units.rpm)
    timing_curve
        .add_sample(0000 * units.rpm, 12 * units.deg)
        .add_sample(1000 * units.rpm, 12 * units.deg)
        .add_sample(2000 * units.rpm, 20 * units.deg)
        .add_sample(3000 * units.rpm, 26 * units.deg)
        .add_sample(4000 * units.rpm, 30 * units.deg)
        .add_sample(5000 * units.rpm, 34 * units.deg)
        .add_sample(6000 * units.rpm, 38 * units.deg)
        .add_sample(7000 * units.rpm, 38 * units.deg)

    engine.add_ignition_module(
        wb_ignition(
            wires: wires,
            timing_curve: timing_curve,
            rev_limit: 6500 * units.rpm
        )
    )
}

private node audi_vehicle {
    alias output __out:
        vehicle(
            mass: 2844 * units.lb,
            drag_coefficient: 0.3,
            cross_sectional_area: (66 * units.inch) * (50 * units.inch),
            diff_ratio: 3.55,
            tire_radius: 10 * units.inch,
            rolling_resistance: 500 * units.N
        );
}

private node audi_transmission {
    alias output __out:
        transmission(
            max_clutch_torque: 200 * units.lb_ft
        )
        .add_gear(3.417)
        .add_gear(2.105)
        .add_gear(1.429)
        .add_gear(1.088)
        .add_gear(0.970)
        .add_gear(0.912);
}

public node main {
    set_engine(audi_i5_2_2L())
    set_vehicle(audi_vehicle())
    set_transmission(audi_transmission())
}
`,s=`import "engine_sim.mr"

import "radial.mr"

units units()
constants constants()
impulse_response_library ir_lib()

private node wires {
    output wire1: ignition_wire();
    output wire2: ignition_wire();
    output wire3: ignition_wire();
    output wire4: ignition_wire();
    output wire5: ignition_wire();
}

label cycle(2 * 360 * units.deg)
public node radial_5_distributor {
    input wires;
    input timing_curve;
    input rev_limit: 5500 * units.rpm;
    alias output __out:
        ignition_module(
            timing_curve: timing_curve,
            rev_limit: rev_limit,
            limiter_duration: 0.2
        )
            .connect_wire(wires.wire1, (0 / 5.0) * cycle)
            .connect_wire(wires.wire3, (1 / 5.0) * cycle)
            .connect_wire(wires.wire5, (2 / 5.0) * cycle)
            .connect_wire(wires.wire2, (3 / 5.0) * cycle)
            .connect_wire(wires.wire4, (4 / 5.0) * cycle);
}

public node radial_5 {
    alias output __out: engine;

    engine engine(
        name: "Radial 5",
        starter_torque: 150 * units.lb_ft,
        starter_speed: 500 * units.rpm,
        redline: 3000 * units.rpm,
        throttle_gamma: 2.0,
        hf_gain: 0.00121,
        noise: 0.623,
        jitter: 0.042,
        simulation_frequency: 12000
    )

    wires wires()

    label slave_throw(2.9 * units.inch)
    label stroke(5.5 * units.inch)
    label bore(5 * units.inch)
    label rod_length(12 * units.inch)
    label compression_height(1.0 * units.inch)
    label rod_mass(535 * units.g)
    label crank_mass(20.39 * units.kg)
    label flywheel_mass(100 * units.kg)
    label flywheel_radius(5 * units.inch)

    label crank_moment(
        disk_moment_of_inertia(mass: crank_mass, radius: stroke / 2)
    )
    label flywheel_moment(
        disk_moment_of_inertia(mass: flywheel_mass, radius: flywheel_radius)
    )
    label other_moment( // Moment from cams, pulleys, etc [estimated]
        disk_moment_of_inertia(mass: 10 * units.kg, radius: 2.0 * units.cm)
    )

    crankshaft c0(
        throw: stroke / 2,
        flywheel_mass: 10 * units.lb,
        mass: 10 * units.lb,
        friction_torque: 10.0 * units.lb_ft,
        moment_of_inertia:
            crank_moment + flywheel_moment + other_moment,
        position_x: 0.0,
        position_y: 0.0,
        tdc: (90 - 0.5 * 45) * units.deg
    )

    rod_journal rj0(angle: 0.0)
    c0
        .add_rod_journal(rj0)

    piston_parameters piston_params(
        mass: 200 * units.g,
        compression_height: compression_height,
        wrist_pin_position: 0.0,
        displacement: 0.0
    )

    connecting_rod_parameters cr_params(
        mass: 100.0 * units.g,
        moment_of_inertia: 0.0015884918028487504,
        center_of_mass: 0.0,
        length: rod_length - slave_throw
    )

    intake intake(
        plenum_volume: 10.5 * units.L,
        plenum_cross_section_area: 10.0 * units.cm2,
        intake_flow_rate: k_carb(1000.0),
        idle_flow_rate: k_carb(0.0),
        idle_throttle_plate_position: 0.995,
        velocity_decay: 1.0
    )

    exhaust_system_parameters es_params(
        outlet_flow_rate: k_carb(1000.0),
        primary_tube_length: 70.0 * units.inch,
        primary_flow_rate: k_carb(300.0),
        velocity_decay: 0.75,
        volume: 10.0 * units.L
    )

    exhaust_system exhaust0(
        es_params,
        audio_volume: 1.0,
        impulse_response: ir_lib.minimal_muffling_01
    )

    exhaust_system exhaust1(
        es_params,
        audio_volume: 0.2,
        impulse_response: ir_lib.minimal_muffling_01
    )

    cylinder_bank_parameters bank_params(
        bore: bore,
        deck_height: stroke / 2 + rod_length + compression_height
    )

    connecting_rod master(
        connecting_rod_parameters(
            cr_params,
            slave_throw: slave_throw,
            length: rod_length
        )
    )

    rod_journal sj0(angle: (0 / 5.0) * 360 * units.deg)
    rod_journal sj1(angle: (1 / 5.0) * 360 * units.deg)
    rod_journal sj2(angle: (2 / 5.0) * 360 * units.deg)
    rod_journal sj3(angle: (3 / 5.0) * 360 * units.deg)
    rod_journal sj4(angle: (4 / 5.0) * 360 * units.deg)
    master
        .add_slave_journal(sj0)
        .add_slave_journal(sj1)
        .add_slave_journal(sj2)
        .add_slave_journal(sj3)
        .add_slave_journal(sj4)

    cylinder_bank b0(bank_params, angle: (0 / 5.0) * 360 * units.deg)
    b0
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.2)),
            connecting_rod: master,
            rod_journal: rj0,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire1
        )

    cylinder_bank b1(bank_params, angle: (1 / 5.0) * 360 * units.deg)
    b1
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.03)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: sj1,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire5
        )

    cylinder_bank b2(bank_params, angle: (2 / 5.0) * 360 * units.deg)
    b2
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.1)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: sj2,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire4
        )

    cylinder_bank b3(bank_params, angle: (3 / 5.0) * 360 * units.deg)
    b3
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.1)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: sj3,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire3
        )
    cylinder_bank b4(bank_params, angle: (4 / 5.0) * 360 * units.deg)
    b4
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.5)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: sj4,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire2
        )

    engine
        .add_cylinder_bank(b0)
        .add_cylinder_bank(b1)
        .add_cylinder_bank(b2)
        .add_cylinder_bank(b3)
        .add_cylinder_bank(b4)

    engine.add_crankshaft(c0)

    harmonic_cam_lobe lobe(
        duration_at_50_thou: 260 * units.deg,
        gamma: 0.9,
        lift: 800 * units.thou,
        steps: 100
    )

    b0.set_cylinder_head (
        radial_head(
            offset: 0 / 5.0,
            lobe_profile: lobe
        )
    )

    b1.set_cylinder_head (
        radial_head(
            offset: 2 / 5.0,
            lobe_profile: lobe
        )
    )

    b2.set_cylinder_head (
        radial_head(
            offset: 4 / 5.0,
            lobe_profile: lobe
        )
    )

    b3.set_cylinder_head (
        radial_head(
            offset: 1 / 5.0,
            lobe_profile: lobe
        )
    )

    b4.set_cylinder_head (
        radial_head(
            offset: 3 / 5.0,
            lobe_profile: lobe
        )
    )

    function timing_curve(1000 * units.rpm)
    timing_curve
        .add_sample(0000 * units.rpm, 18 * units.deg)
        .add_sample(1000 * units.rpm, 18 * units.deg)
        .add_sample(2000 * units.rpm, 30 * units.deg)
        .add_sample(3000 * units.rpm, 40 * units.deg)
        .add_sample(4000 * units.rpm, 40 * units.deg)

    engine.add_ignition_module(
        radial_5_distributor(
            wires: wires,
            timing_curve: timing_curve,
            rev_limit: 3500 * units.rpm
        ))
}

private node propellor {
    alias output __out:
        vehicle(
            mass: 100 * units.lb,
            drag_coefficient: 0.5,
            cross_sectional_area: (15 * units.inch) * (47 * units.inch),
            diff_ratio: 1.0,
            tire_radius: 1.0,
            rolling_resistance: 300 * units.N
        );
}

private node direct_drive {
    alias output __out:
        transmission(
            max_clutch_torque: 500 * units.lb_ft
        )
        .add_gear(1.0);
}

public node main {
    set_engine(radial_5())
    set_vehicle(propellor())
    set_transmission(direct_drive())
}
`,c=`import "engine_sim.mr"

units units()
constants constants()
label cycle(2 * 360 * units.deg)

public node radial_head {
    input offset;
    input lobe_profile;
    input chamber_volume: 290 * units.cc;
    alias output __head:
        generic_small_engine_head(
            chamber_volume: chamber_volume,
            intake_camshaft: camshaft.intake_cam,
            exhaust_camshaft: camshaft.exhaust_cam,
            flow_attenuation: 2.0,
            intake_runner_cross_section_area: 20.0 * units.cm2,
            exhaust_runner_cross_section_area: 20.0 * units.cm2
        );

    radial_camshaft camshaft(
        lobe_profile: lobe_profile,
        offset: offset
    )
}

public node radial_camshaft {
    input lobe_profile;
    input offset;
    input intake_lobe_profile: lobe_profile;
    input exhaust_lobe_profile: lobe_profile;
    input lobe_separation: 114 * units.deg;
    input intake_lobe_center: lobe_separation;
    input exhaust_lobe_center: lobe_separation;  
    input advance: 0 * units.deg;
    input base_radius: 1.0 * units.inch;

    output intake_cam: _intake_cam;
    output exhaust_cam: _exhaust_cam;

    camshaft_parameters params (
        advance: advance,
        base_radius: base_radius
    )

    camshaft _intake_cam(params, lobe_profile: intake_lobe_profile)
    camshaft _exhaust_cam(params, lobe_profile: exhaust_lobe_profile)

    label rot180(180 * units.deg)
    label rot360(360 * units.deg)

    _exhaust_cam
        .add_lobe(rot360 - exhaust_lobe_center + offset * cycle)
    _intake_cam
        .add_lobe(rot360 + intake_lobe_center + offset * cycle)
}
`,l=`import "engine_sim.mr"

units units()
constants constants()
impulse_response_library ir_lib()
label cycle(2 * 360 * units.deg)

private node turbulence_to_flame_speed_ratio {
    alias output __out:
        function(5.0)
            .add_sample(0.0, 1.0 * 3.0)
            .add_sample(5.0, 1.0 * 1.5 * 5.0)
            .add_sample(10.0, 1.0 * 1.5 * 10.0)
            .add_sample(15.0, 1.1 * 1.5 * 15.0)
            .add_sample(20.0, 1.25 * 1.5 * 20.0)
            .add_sample(25.0, 1.25 * 1.5 * 25.0)
            .add_sample(30.0, 1.25 * 1.5 * 30.0)
            .add_sample(35.0, 1.25 * 1.5 * 35.0)
            .add_sample(40.0, 1.25 * 1.5 * 40.0)
            .add_sample(45.0, 1.25 * 1.5 * 45.0);
}

private node wires {
    output wire1: ignition_wire();
    output wire2: ignition_wire();
    output wire3: ignition_wire();
    output wire4: ignition_wire();
}

private node ej25_head {
    input intake_camshaft;
    input exhaust_camshaft;
    input chamber_volume: 67 * units.cc;
    input intake_runner_volume: 149.6 * units.cc;
    input intake_runner_cross_section_area: 1.75 * units.inch * 1.75 * units.inch;
    input exhaust_runner_volume: 50.0 * units.cc;
    input exhaust_runner_cross_section_area: 1.25 * units.inch * 1.25 * units.inch;

    input flow_attenuation: 1.0;
    input lift_scale: 1.0;
    input flip_display: false;
    alias output __out: head;

    function intake_flow(50 * units.thou)
    intake_flow
        .add_flow_sample(0 * lift_scale, 0 * flow_attenuation)
        .add_flow_sample(50 * lift_scale, 58 * flow_attenuation)
        .add_flow_sample(100 * lift_scale, 103 * flow_attenuation)
        .add_flow_sample(150 * lift_scale, 156 * flow_attenuation)
        .add_flow_sample(200 * lift_scale, 214 * flow_attenuation)
        .add_flow_sample(250 * lift_scale, 249 * flow_attenuation)
        .add_flow_sample(300 * lift_scale, 268 * flow_attenuation)
        .add_flow_sample(350 * lift_scale, 280 * flow_attenuation)
        .add_flow_sample(400 * lift_scale, 280 * flow_attenuation)
        .add_flow_sample(450 * lift_scale, 281 * flow_attenuation)

    function exhaust_flow(50 * units.thou)
    exhaust_flow
        .add_flow_sample(0 * lift_scale, 0 * flow_attenuation)
        .add_flow_sample(50 * lift_scale, 37 * flow_attenuation)
        .add_flow_sample(100 * lift_scale, 72 * flow_attenuation)
        .add_flow_sample(150 * lift_scale, 113 * flow_attenuation)
        .add_flow_sample(200 * lift_scale, 160 * flow_attenuation)
        .add_flow_sample(250 * lift_scale, 196 * flow_attenuation)
        .add_flow_sample(300 * lift_scale, 222 * flow_attenuation)
        .add_flow_sample(350 * lift_scale, 235 * flow_attenuation)
        .add_flow_sample(400 * lift_scale, 245 * flow_attenuation)
        .add_flow_sample(450 * lift_scale, 246 * flow_attenuation)

    generic_cylinder_head head(
        chamber_volume: chamber_volume,
        intake_runner_volume: intake_runner_volume,
        intake_runner_cross_section_area: intake_runner_cross_section_area,
        exhaust_runner_volume: exhaust_runner_volume,
        exhaust_runner_cross_section_area: exhaust_runner_cross_section_area,

        intake_port_flow: intake_flow,
        exhaust_port_flow: exhaust_flow,
        valvetrain: standard_valvetrain(
            intake_camshaft: intake_camshaft,
            exhaust_camshaft: exhaust_camshaft
        ),
        flip_display: flip_display
    )
}

private node ej25_camshaft {
    input lobe_profile;
    input intake_lobe_profile: lobe_profile;
    input exhaust_lobe_profile: lobe_profile;
    input lobe_separation: 114 * units.deg;
    input intake_lobe_center: lobe_separation;
    input exhaust_lobe_center: lobe_separation;  
    input advance: 0 * units.deg; 
    input base_radius: 1.0 * units.inch;

    output intake_cam_0: _intake_cam_0;
    output exhaust_cam_0: _exhaust_cam_0;

    output intake_cam_1: _intake_cam_1;
    output exhaust_cam_1: _exhaust_cam_1;

    camshaft_parameters params (
        advance: advance,
        base_radius: base_radius
    )

    camshaft _intake_cam_0(params, lobe_profile: intake_lobe_profile)
    camshaft _exhaust_cam_0(params, lobe_profile: exhaust_lobe_profile)
    camshaft _intake_cam_1(params, lobe_profile: intake_lobe_profile)
    camshaft _exhaust_cam_1(params, lobe_profile: exhaust_lobe_profile)

    label rot180(180 * units.deg)
    label rot360(360 * units.deg)

    _exhaust_cam_0
        .add_lobe(rot360 - exhaust_lobe_center + (0.0 / 4) * cycle)
        .add_lobe(rot360 - exhaust_lobe_center + (1.0 / 4) * cycle)
    _intake_cam_0
        .add_lobe(rot360 + intake_lobe_center + (0.0 / 4) * cycle)
        .add_lobe(rot360 + intake_lobe_center + (1.0 / 4) * cycle)

    _exhaust_cam_1
        .add_lobe(rot360 - exhaust_lobe_center + (2.0 / 4) * cycle)
        .add_lobe(rot360 - exhaust_lobe_center + (3.0 / 4) * cycle)
    _intake_cam_1
        .add_lobe(rot360 + intake_lobe_center + (2.0 / 4) * cycle)
        .add_lobe(rot360 + intake_lobe_center + (3.0 / 4) * cycle)
}

public node subaru_ej25 {
    alias output __out: engine;

    engine engine(
        name: "Subaru EJ25",
        starter_torque: 70 * units.lb_ft,
        starter_speed: 500 * units.rpm,
        redline: 6500 * units.rpm,
        fuel: fuel(
            max_burning_efficiency: 0.9,
            turbulence_to_flame_speed_ratio: turbulence_to_flame_speed_ratio()
        ),
        throttle_gamma: 2.0,
        hf_gain: 0.01,
        noise: 1.0,
        jitter: 0.5,
        simulation_frequency: 20000
    )

    wires wires()

    label stroke(79 * units.mm)
    label bore(99.5 * units.mm)
    label rod_length(5.142 * units.inch)
    label rod_mass(535 * units.g)
    label compression_height(1.0 * units.inch)
    label crank_mass(9.39 * units.kg)
    label flywheel_mass(6.8 * units.kg)
    label flywheel_radius(6 * units.inch)

    label crank_moment(
        disk_moment_of_inertia(mass: crank_mass, radius: stroke / 2)
    )
    label flywheel_moment(
        disk_moment_of_inertia(mass: flywheel_mass, radius: flywheel_radius) * 2
    )
    label other_moment( // Moment from cams, pulleys, etc [estimated]
        disk_moment_of_inertia(mass: 10 * units.kg, radius: 6.0 * units.cm)
    )

    crankshaft c0(
        throw: stroke / 2,
        flywheel_mass: flywheel_mass,
        mass: crank_mass,
        friction_torque: 1.0 * units.lb_ft,
        moment_of_inertia:
            crank_moment + flywheel_moment + other_moment,
        position_x: 0.0,
        position_y: 0.0,
        tdc: 180 * units.deg
    )

    rod_journal rj0(angle: 0.0 * units.deg)
    rod_journal rj1(angle: 180.0 * units.deg)
    rod_journal rj2(angle: 0.0 * units.deg)
    rod_journal rj3(angle: 180.0 * units.deg)
    c0
        .add_rod_journal(rj0)
        .add_rod_journal(rj1)
        .add_rod_journal(rj2)
        .add_rod_journal(rj3)

    piston_parameters piston_params(
        mass: (414 + 152) * units.g, // 414 - piston mass, 152 - pin weight
        compression_height: compression_height,
        wrist_pin_position: 0.0,
        displacement: 0.0
    )

    connecting_rod_parameters cr_params(
        mass: rod_mass,
        moment_of_inertia: rod_moment_of_inertia(
            mass: rod_mass,
            length: rod_length
        ),
        center_of_mass: 0.0,
        length: rod_length
    )

    intake intake(
        plenum_volume: 1.325 * units.L,
        plenum_cross_section_area: 20.0 * units.cm2,
        intake_flow_rate: k_carb(400.0),
        runner_flow_rate: k_carb(100.0),
        runner_length: 12.0 * units.inch,
        idle_flow_rate: k_carb(0.0),
        idle_throttle_plate_position: 0.9978,
        velocity_decay: 1.0
    )

    exhaust_system_parameters es_params(
        outlet_flow_rate: k_carb(1000.0),
        primary_tube_length: 40.0 * units.inch,
        primary_flow_rate: k_carb(400.0),
        velocity_decay: 1.0
    )

    exhaust_system exhaust0(
        es_params,
        length: 500 * units.mm,
        audio_volume: 0.5 * 0.02,
        impulse_response: ir_lib.minimal_muffling_02
    )

    cylinder_bank_parameters bank_params(
        bore: bore,
        deck_height: stroke / 2 + rod_length + compression_height
    )

    cylinder_bank b0(bank_params, angle: 90.0 * units.deg)
    cylinder_bank b1(bank_params, angle: -90.0 * units.deg)
    b0
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.001)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj0,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire1,
            primary_length: 2.0 * units.inch,
            sound_attenuation: 0.9
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.002)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj3,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire3,
            primary_length: 3.0 * units.inch,
            sound_attenuation: 1.0
        )
        .set_cylinder_head(
            ej25_head(
                flip_display: true,
                intake_camshaft: camshaft.intake_cam_0,
                exhaust_camshaft: camshaft.exhaust_cam_0)
        )
    b1
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.001)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj1,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire2,
            primary_length: 3.0 * units.inch,
            sound_attenuation: 1.1
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.002)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj2,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire4,
            primary_length: 5.0 * units.inch,
            sound_attenuation: 0.9
        )
        .set_cylinder_head(
            ej25_head(
                flip_display: false,
                intake_camshaft: camshaft.intake_cam_1,
                exhaust_camshaft: camshaft.exhaust_cam_1)
        )

    engine
        .add_cylinder_bank(b0)
        .add_cylinder_bank(b1)

    engine.add_crankshaft(c0)

    harmonic_cam_lobe intake_lobe(
        duration_at_50_thou: 232 * units.deg,
        gamma: 2.0,
        lift: 9.78 * units.mm,
        steps: 100
    )

    harmonic_cam_lobe exhaust_lobe(
        duration_at_50_thou: 236 * units.deg,
        gamma: 2.0,
        lift: 9.60 * units.mm,
        steps: 100
    )

    ej25_camshaft camshaft(
        lobe_profile: "N/A",

        intake_lobe_profile: intake_lobe,
        exhaust_lobe_profile: exhaust_lobe,
        intake_lobe_center: 117 * units.deg,
        exhaust_lobe_center: 112 * units.deg,
        base_radius: (34.0 / 2) * units.mm
    )

    function timing_curve(1000 * units.rpm)
    timing_curve
        .add_sample(0000 * units.rpm, 25 * units.deg)
        .add_sample(1000 * units.rpm, 25 * units.deg)
        .add_sample(2000 * units.rpm, 30 * units.deg)
        .add_sample(3000 * units.rpm, 40 * units.deg)
        .add_sample(4000 * units.rpm, 40 * units.deg)

    ignition_module ignition_module(
        timing_curve: timing_curve,
        rev_limit: 6800 * units.rpm,
        limiter_duration: 0.16)
    ignition_module
            .connect_wire(wires.wire1, (0.0 / 4.0) * cycle)
            .connect_wire(wires.wire3, (1.0 / 4.0) * cycle)
            .connect_wire(wires.wire2, (2.0 / 4.0) * cycle)
            .connect_wire(wires.wire4, (3.0 / 4.0) * cycle)

    engine.add_ignition_module(ignition_module)
}

label car_mass(2700 * units.lb)

private node impreza {
    alias output __out:
        vehicle(
            mass: 2700 * units.lb,
            drag_coefficient: 0.3,
            cross_sectional_area: (72 * units.inch) * (56 * units.inch),
            diff_ratio: 3.9,
            tire_radius: 10 * units.inch,
            rolling_resistance: 0.015 * car_mass * 9.81 
        );
}

private node impreza_transmission {
    alias output __out:
        transmission(
            max_clutch_torque: 300 * units.lb_ft
        )
        .add_gear(3.636)
        .add_gear(2.375)
        .add_gear(1.761)
        .add_gear(1.346)
        .add_gear(0.971)
        .add_gear(0.756);
}

public node main {
    set_engine(subaru_ej25())
    set_vehicle(impreza())
    set_transmission(impreza_transmission())
}
`,u=`import "engine_sim.mr"

units units()
constants constants()
impulse_response_library ir_lib()
label cycle(2 * 360 * units.deg)

private node turbulence_to_flame_speed_ratio {
    alias output __out:
        function(5.0)
            .add_sample(0.0, 1.0 * 3.0)
            .add_sample(5.0, 1.0 * 1.5 * 5.0)
            .add_sample(10.0, 1.0 * 1.5 * 10.0)
            .add_sample(15.0, 1.1 * 1.5 * 15.0)
            .add_sample(20.0, 1.25 * 1.5 * 20.0)
            .add_sample(25.0, 1.25 * 1.5 * 25.0)
            .add_sample(30.0, 1.25 * 1.5 * 30.0)
            .add_sample(35.0, 1.25 * 1.5 * 35.0)
            .add_sample(40.0, 1.25 * 1.5 * 40.0)
            .add_sample(45.0, 1.25 * 1.5 * 45.0);
}

private node wires {
    output wire1: ignition_wire();
    output wire2: ignition_wire();
    output wire3: ignition_wire();
    output wire4: ignition_wire();
}

private node ej25_head {
    input intake_camshaft;
    input exhaust_camshaft;
    input chamber_volume: 67 * units.cc;
    input intake_runner_volume: 149.6 * units.cc;
    input intake_runner_cross_section_area: 1.75 * units.inch * 1.75 * units.inch;
    input exhaust_runner_volume: 50.0 * units.cc;
    input exhaust_runner_cross_section_area: 1.25 * units.inch * 1.25 * units.inch;

    input flow_attenuation: 1.0;
    input lift_scale: 1.0;
    input flip_display: false;
    alias output __out: head;

    function intake_flow(50 * units.thou)
    intake_flow
        .add_flow_sample(0 * lift_scale, 0 * flow_attenuation)
        .add_flow_sample(50 * lift_scale, 58 * flow_attenuation)
        .add_flow_sample(100 * lift_scale, 103 * flow_attenuation)
        .add_flow_sample(150 * lift_scale, 156 * flow_attenuation)
        .add_flow_sample(200 * lift_scale, 214 * flow_attenuation)
        .add_flow_sample(250 * lift_scale, 249 * flow_attenuation)
        .add_flow_sample(300 * lift_scale, 268 * flow_attenuation)
        .add_flow_sample(350 * lift_scale, 280 * flow_attenuation)
        .add_flow_sample(400 * lift_scale, 280 * flow_attenuation)
        .add_flow_sample(450 * lift_scale, 281 * flow_attenuation)

    function exhaust_flow(50 * units.thou)
    exhaust_flow
        .add_flow_sample(0 * lift_scale, 0 * flow_attenuation)
        .add_flow_sample(50 * lift_scale, 37 * flow_attenuation)
        .add_flow_sample(100 * lift_scale, 72 * flow_attenuation)
        .add_flow_sample(150 * lift_scale, 113 * flow_attenuation)
        .add_flow_sample(200 * lift_scale, 160 * flow_attenuation)
        .add_flow_sample(250 * lift_scale, 196 * flow_attenuation)
        .add_flow_sample(300 * lift_scale, 222 * flow_attenuation)
        .add_flow_sample(350 * lift_scale, 235 * flow_attenuation)
        .add_flow_sample(400 * lift_scale, 245 * flow_attenuation)
        .add_flow_sample(450 * lift_scale, 246 * flow_attenuation)

    generic_cylinder_head head(
        chamber_volume: chamber_volume,
        intake_runner_volume: intake_runner_volume,
        intake_runner_cross_section_area: intake_runner_cross_section_area,
        exhaust_runner_volume: exhaust_runner_volume,
        exhaust_runner_cross_section_area: exhaust_runner_cross_section_area,

        intake_port_flow: intake_flow,
        exhaust_port_flow: exhaust_flow,
        valvetrain: standard_valvetrain(
            intake_camshaft: intake_camshaft,
            exhaust_camshaft: exhaust_camshaft
        ),
        flip_display: flip_display
    )
}

private node ej25_camshaft {
    input lobe_profile;
    input intake_lobe_profile: lobe_profile;
    input exhaust_lobe_profile: lobe_profile;
    input lobe_separation: 114 * units.deg;
    input intake_lobe_center: lobe_separation;
    input exhaust_lobe_center: lobe_separation;  
    input advance: 0 * units.deg; 
    input base_radius: 1.0 * units.inch;

    output intake_cam_0: _intake_cam_0;
    output exhaust_cam_0: _exhaust_cam_0;

    output intake_cam_1: _intake_cam_1;
    output exhaust_cam_1: _exhaust_cam_1;

    camshaft_parameters params (
        advance: advance,
        base_radius: base_radius
    )

    camshaft _intake_cam_0(params, lobe_profile: intake_lobe_profile)
    camshaft _exhaust_cam_0(params, lobe_profile: exhaust_lobe_profile)
    camshaft _intake_cam_1(params, lobe_profile: intake_lobe_profile)
    camshaft _exhaust_cam_1(params, lobe_profile: exhaust_lobe_profile)

    label rot180(180 * units.deg)
    label rot360(360 * units.deg)

    _exhaust_cam_0
        .add_lobe(rot360 - exhaust_lobe_center + (0.0 / 4) * cycle)
        .add_lobe(rot360 - exhaust_lobe_center + (1.0 / 4) * cycle)
    _intake_cam_0
        .add_lobe(rot360 + intake_lobe_center + (0.0 / 4) * cycle)
        .add_lobe(rot360 + intake_lobe_center + (1.0 / 4) * cycle)

    _exhaust_cam_1
        .add_lobe(rot360 - exhaust_lobe_center + (2.0 / 4) * cycle)
        .add_lobe(rot360 - exhaust_lobe_center + (3.0 / 4) * cycle)
    _intake_cam_1
        .add_lobe(rot360 + intake_lobe_center + (2.0 / 4) * cycle)
        .add_lobe(rot360 + intake_lobe_center + (3.0 / 4) * cycle)
}

public node subaru_ej25 {
    alias output __out: engine;

    engine engine(
        name: "Subaru EJ25",
        starter_torque: 70 * units.lb_ft,
        starter_speed: 500 * units.rpm,
        redline: 6500 * units.rpm,
        fuel: fuel(
            max_burning_efficiency: 0.9,
            turbulence_to_flame_speed_ratio: turbulence_to_flame_speed_ratio()
        ),
        throttle_gamma: 2.0,
        hf_gain: 0.01,
        noise: 1.0,
        jitter: 0.5,
        simulation_frequency: 20000
    )

    wires wires()

    label stroke(79 * units.mm)
    label bore(99.5 * units.mm)
    label rod_length(5.142 * units.inch)
    label rod_mass(535 * units.g)
    label compression_height(1.0 * units.inch)
    label crank_mass(9.39 * units.kg)
    label flywheel_mass(6.8 * units.kg)
    label flywheel_radius(6 * units.inch)

    label crank_moment(
        disk_moment_of_inertia(mass: crank_mass, radius: stroke / 2)
    )
    label flywheel_moment(
        disk_moment_of_inertia(mass: flywheel_mass, radius: flywheel_radius) * 2
    )
    label other_moment( // Moment from cams, pulleys, etc [estimated]
        disk_moment_of_inertia(mass: 10 * units.kg, radius: 6.0 * units.cm)
    )

    crankshaft c0(
        throw: stroke / 2,
        flywheel_mass: flywheel_mass,
        mass: crank_mass,
        friction_torque: 1.0 * units.lb_ft,
        moment_of_inertia:
            crank_moment + flywheel_moment + other_moment,
        position_x: 0.0,
        position_y: 0.0,
        tdc: 180 * units.deg
    )

    rod_journal rj0(angle: 0.0 * units.deg)
    rod_journal rj1(angle: 180.0 * units.deg)
    rod_journal rj2(angle: 0.0 * units.deg)
    rod_journal rj3(angle: 180.0 * units.deg)
    c0
        .add_rod_journal(rj0)
        .add_rod_journal(rj1)
        .add_rod_journal(rj2)
        .add_rod_journal(rj3)

    piston_parameters piston_params(
        mass: (414 + 152) * units.g, // 414 - piston mass, 152 - pin weight
        compression_height: compression_height,
        wrist_pin_position: 0.0,
        displacement: 0.0
    )

    connecting_rod_parameters cr_params(
        mass: rod_mass,
        moment_of_inertia: rod_moment_of_inertia(
            mass: rod_mass,
            length: rod_length
        ),
        center_of_mass: 0.0,
        length: rod_length
    )

    intake intake(
        plenum_volume: 1.325 * units.L,
        plenum_cross_section_area: 20.0 * units.cm2,
        intake_flow_rate: k_carb(400.0),
        runner_flow_rate: k_carb(100.0),
        runner_length: 12.0 * units.inch,
        idle_flow_rate: k_carb(0.0),
        idle_throttle_plate_position: 0.9978,
        velocity_decay: 1.0
    )

    exhaust_system_parameters es_params(
        outlet_flow_rate: k_carb(1000.0),
        primary_tube_length: 24.0 * units.inch,
        primary_flow_rate: k_carb(400.0),
        velocity_decay: 1.0
    )

    exhaust_system exhaust0(
        es_params,
        length: 500 * units.mm,
        audio_volume: 0.5 * 0.02,
        impulse_response: ir_lib.minimal_muffling_02
    )

    cylinder_bank_parameters bank_params(
        bore: bore,
        deck_height: stroke / 2 + rod_length + compression_height
    )

    cylinder_bank b0(bank_params, angle: 90.0 * units.deg)
    cylinder_bank b1(bank_params, angle: -90.0 * units.deg)
    b0
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.001)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj0,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire1,
            primary_length: 2.0 * units.inch,
            sound_attenuation: 0.9
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.002)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj3,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire3,
            primary_length: 3.0 * units.inch,
            sound_attenuation: 1.0
        )
        .set_cylinder_head(
            ej25_head(
                flip_display: true,
                intake_camshaft: camshaft.intake_cam_0,
                exhaust_camshaft: camshaft.exhaust_cam_0)
        )
    b1
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.001)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj1,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire2,
            primary_length: 500 * units.mm,
            sound_attenuation: 1.1
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.002)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj2,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire4,
            primary_length: 550 * units.mm,
            sound_attenuation: 0.9
        )
        .set_cylinder_head(
            ej25_head(
                flip_display: false,
                intake_camshaft: camshaft.intake_cam_1,
                exhaust_camshaft: camshaft.exhaust_cam_1)
        )

    engine
        .add_cylinder_bank(b0)
        .add_cylinder_bank(b1)

    engine.add_crankshaft(c0)

    harmonic_cam_lobe intake_lobe(
        duration_at_50_thou: 232 * units.deg,
        gamma: 2.0,
        lift: 9.78 * units.mm,
        steps: 100
    )

    harmonic_cam_lobe exhaust_lobe(
        duration_at_50_thou: 236 * units.deg,
        gamma: 2.0,
        lift: 9.60 * units.mm,
        steps: 100
    )

    ej25_camshaft camshaft(
        lobe_profile: "N/A",

        intake_lobe_profile: intake_lobe,
        exhaust_lobe_profile: exhaust_lobe,
        intake_lobe_center: 117 * units.deg,
        exhaust_lobe_center: 112 * units.deg,
        base_radius: (34.0 / 2) * units.mm
    )

    function timing_curve(1000 * units.rpm)
    timing_curve
        .add_sample(0000 * units.rpm, 25 * units.deg)
        .add_sample(1000 * units.rpm, 25 * units.deg)
        .add_sample(2000 * units.rpm, 30 * units.deg)
        .add_sample(3000 * units.rpm, 40 * units.deg)
        .add_sample(4000 * units.rpm, 40 * units.deg)

    ignition_module ignition_module(
        timing_curve: timing_curve,
        rev_limit: 6800 * units.rpm,
        limiter_duration: 0.16)
    ignition_module
            .connect_wire(wires.wire1, (0.0 / 4.0) * cycle)
            .connect_wire(wires.wire3, (1.0 / 4.0) * cycle)
            .connect_wire(wires.wire2, (2.0 / 4.0) * cycle)
            .connect_wire(wires.wire4, (3.0 / 4.0) * cycle)

    engine.add_ignition_module(ignition_module)
}

label car_mass(2700 * units.lb)

private node impreza {
    alias output __out:
        vehicle(
            mass: car_mass,
            drag_coefficient: 0.3,
            cross_sectional_area: (72 * units.inch) * (56 * units.inch),
            diff_ratio: 3.9,
            tire_radius: 10 * units.inch,
            rolling_resistance: 0.015 * car_mass * 9.81 
        );
}

private node impreza_transmission {
    alias output __out:
        transmission(
            max_clutch_torque: 300 * units.lb_ft
        )
        .add_gear(3.636)
        .add_gear(2.375)
        .add_gear(1.761)
        .add_gear(1.346)
        .add_gear(0.971)
        .add_gear(0.756);
}

public node main {
    set_engine(subaru_ej25())
    set_vehicle(impreza())
    set_transmission(impreza_transmission())
}
`,d=`import "engine_sim.mr"

units units()
constants constants()
impulse_response_library ir_lib()

private node wires {
    output wire1: ignition_wire();
    output wire2: ignition_wire();
    output wire3: ignition_wire();
    output wire4: ignition_wire();
    output wire5: ignition_wire();
    output wire6: ignition_wire();
}

label cycle(2 * 360 * units.deg)
public node wb_ignition {
    input wires;
    input timing_curve;
    input rev_limit: 7500 * units.rpm;
    alias output __out:
        ignition_module(
            timing_curve: timing_curve,
            rev_limit: rev_limit,
            limiter_duration: 0.1
        )
            .connect_wire(wires.wire1, (0.0 / 6.0) * cycle)
            .connect_wire(wires.wire5, (1.0 / 6.0) * cycle)
            .connect_wire(wires.wire3, (2.0 / 6.0) * cycle)
            .connect_wire(wires.wire6, (3.0 / 6.0) * cycle)
            .connect_wire(wires.wire2, (4.0 / 6.0) * cycle)
            .connect_wire(wires.wire4, (5.0 / 6.0) * cycle);
}

public node t2jz_camshaft_builder {
    input lobe_profile: comp_cams_magnum_11_450_8_lobe_profile();
    input intake_lobe_profile: lobe_profile;
    input exhaust_lobe_profile: lobe_profile;
    input lobe_separation: 110.0 * units.deg;
    input intake_lobe_center: lobe_separation;
    input exhaust_lobe_center: lobe_separation;
    input advance: 0.0 * units.deg;
    input base_radius: 0.75 * units.inch;

    output intake_cam: _intake_cam;
    output exhaust_cam: _exhaust_cam;

    camshaft_parameters params(
        advance: advance,
        base_radius: base_radius
    )

    camshaft _intake_cam(params, lobe_profile: intake_lobe_profile)
    camshaft _exhaust_cam(params, lobe_profile: exhaust_lobe_profile)

    label rot(2 * (360 / 6.0) * units.deg)
    label rot360(360 * units.deg)

    // 1 5 3 6 2 4
    _exhaust_cam
        .add_lobe((rot360 - exhaust_lobe_center) + 0 * rot)
        .add_lobe((rot360 - exhaust_lobe_center) + 4 * rot)
        .add_lobe((rot360 - exhaust_lobe_center) + 2 * rot)
        .add_lobe((rot360 - exhaust_lobe_center) + 5 * rot)
        .add_lobe((rot360 - exhaust_lobe_center) + 1 * rot)
        .add_lobe((rot360 - exhaust_lobe_center) + 3 * rot)

    _intake_cam
        .add_lobe(rot360 + intake_lobe_center + 0 * rot)
        .add_lobe(rot360 + intake_lobe_center + 4 * rot)
        .add_lobe(rot360 + intake_lobe_center + 2 * rot)
        .add_lobe(rot360 + intake_lobe_center + 5 * rot)
        .add_lobe(rot360 + intake_lobe_center + 1 * rot)
        .add_lobe(rot360 + intake_lobe_center + 3 * rot)
}

private node t2jz_head {
    input intake_camshaft;
    input exhaust_camshaft;
    input chamber_volume: 50 * units.cc;
    input intake_runner_volume: 149.6 * units.cc;
    input intake_runner_cross_section_area: 1.9 * units.inch * 1.9 * units.inch;
    input exhaust_runner_volume: 50.0 * units.cc;
    input exhaust_runner_cross_section_area: 1.25 * units.inch * 1.25 * units.inch;

    input flow_attenuation: 1.0;
    input lift_scale: 1.0;
    input flip_display: false;
    alias output __out: head;

    function intake_flow(50 * units.thou)
    intake_flow
        .add_flow_sample(0 * lift_scale, 0 * flow_attenuation)
        .add_flow_sample(50 * lift_scale, 58 * flow_attenuation)
        .add_flow_sample(100 * lift_scale, 103 * flow_attenuation)
        .add_flow_sample(150 * lift_scale, 156 * flow_attenuation)
        .add_flow_sample(200 * lift_scale, 214 * flow_attenuation)
        .add_flow_sample(250 * lift_scale, 249 * flow_attenuation)
        .add_flow_sample(300 * lift_scale, 268 * flow_attenuation)
        .add_flow_sample(350 * lift_scale, 280 * flow_attenuation)
        .add_flow_sample(400 * lift_scale, 280 * flow_attenuation)
        .add_flow_sample(450 * lift_scale, 281 * flow_attenuation)

    function exhaust_flow(50 * units.thou)
    exhaust_flow
        .add_flow_sample(0 * lift_scale, 0 * flow_attenuation)
        .add_flow_sample(50 * lift_scale, 37 * flow_attenuation)
        .add_flow_sample(100 * lift_scale, 72 * flow_attenuation)
        .add_flow_sample(150 * lift_scale, 113 * flow_attenuation)
        .add_flow_sample(200 * lift_scale, 160 * flow_attenuation)
        .add_flow_sample(250 * lift_scale, 196 * flow_attenuation)
        .add_flow_sample(300 * lift_scale, 222 * flow_attenuation)
        .add_flow_sample(350 * lift_scale, 235 * flow_attenuation)
        .add_flow_sample(400 * lift_scale, 245 * flow_attenuation)
        .add_flow_sample(450 * lift_scale, 246 * flow_attenuation)

    generic_cylinder_head head(
        chamber_volume: chamber_volume,
        intake_runner_volume: intake_runner_volume,
        intake_runner_cross_section_area: intake_runner_cross_section_area,
        exhaust_runner_volume: exhaust_runner_volume,
        exhaust_runner_cross_section_area: exhaust_runner_cross_section_area,

        intake_port_flow: intake_flow,
        exhaust_port_flow: exhaust_flow,
        valvetrain: standard_valvetrain(
            intake_camshaft: intake_camshaft,
            exhaust_camshaft: exhaust_camshaft
        ),
        flip_display: flip_display
    )
}

public node t2jz {
    alias output __out: engine;

    wires wires()

    engine engine(
        name: "2JZ [I6]",
        starter_torque: 200 * units.lb_ft,
        redline: 6000 * units.rpm,
        fuel: fuel(
            max_burning_efficiency: 1.0
        ),
        hf_gain: 0.01,
        noise: 1.0,
        jitter: 0.23,
        simulation_frequency: 10000
    )

    label stroke(86.0 * units.mm)
    label bore(86.0 * units.mm)
    label rod_length(142 * units.mm)
    label rod_mass(500 * units.g)
    label compression_height(32.8 * units.mm)
    label crank_mass(15 * units.kg)
    label flywheel_mass(10 * units.kg)
    label flywheel_radius(7 * units.inch)

    label crank_moment(
        disk_moment_of_inertia(mass: crank_mass, radius: stroke / 2)
    )
    label flywheel_moment(
        disk_moment_of_inertia(mass: flywheel_mass, radius: flywheel_radius)
    )
    label other_moment( // Moment from cams, pulleys, etc [estimated]
        disk_moment_of_inertia(mass: 20 * units.kg, radius: 8.0 * units.cm)
    )

    crankshaft c0(
        throw: stroke / 2,
        flywheel_mass: flywheel_mass,
        mass: crank_mass,
        friction_torque: 5.0 * units.lb_ft,
        moment_of_inertia:
            crank_moment + flywheel_moment + other_moment,
        position_x: 0.0,
        position_y: 0.0,
        tdc: constants.pi / 2
    )

    // 1 5 3 6 2 4
    rod_journal rj0(angle: 0 * units.deg)
	rod_journal rj1(angle: 480 * units.deg)
	rod_journal rj2(angle: 240 * units.deg)
	rod_journal rj3(angle: 600 * units.deg)
    rod_journal rj4(angle: 120 * units.deg)
    rod_journal rj5(angle: 360 * units.deg)

    c0
        .add_rod_journal(rj0)
        .add_rod_journal(rj1)
        .add_rod_journal(rj2)
        .add_rod_journal(rj3)
        .add_rod_journal(rj4)
        .add_rod_journal(rj5)

    piston_parameters piston_params(
        mass: (200 + 50) * units.g,
        blowby: 0,
        compression_height: compression_height,
        wrist_pin_position: 0 * units.mm,
        displacement: 0.0
    )

    connecting_rod_parameters cr_params(
        mass: rod_mass,
        moment_of_inertia: rod_moment_of_inertia(
            mass: rod_mass,
            length: rod_length
        ),
        center_of_mass: 0.0,
        length: rod_length
    )

    cylinder_bank_parameters bank_params(
        bore: bore,
        deck_height: stroke / 2 + rod_length + compression_height
    )

    intake intake(
        plenum_volume: 1.0 * units.L,
        plenum_cross_section_area: 10.0 * units.cm2,
        intake_flow_rate: k_carb(500.0),
        runner_flow_rate: k_carb(200.0),
        runner_length: 40.0 * units.inch,
        idle_flow_rate: k_carb(0.0),
        idle_throttle_plate_position: 0.9965
    )

    exhaust_system_parameters es_params(
        outlet_flow_rate: k_carb(1000.0),
        primary_tube_length: 40.0 * units.inch,
        primary_flow_rate: k_carb(400.0),
        velocity_decay: 1.0
    )
    
    exhaust_system exhaust0(
        es_params,
        length: 100.0 * units.inch,
        audio_volume: 0.2,
        impulse_response: ir_lib.mild_exhaust_0_reverb)
    exhaust_system exhaust1(
        es_params,
        length: 100.0 * units.inch,
        audio_volume: 0.2,
        impulse_response: ir_lib.mild_exhaust_0_reverb)

    label spacing(0.5 * units.inch)

    cylinder_bank b0(bank_params, angle: 0)
    b0
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.1)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj0,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire1,
            primary_length: spacing * 5,
            sound_attenuation: 0.9
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.05)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj1,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire2,
            primary_length: spacing * 4,
            sound_attenuation: 0.95
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.1)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj2,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire3,
            primary_length: spacing * 3,
            sound_attenuation: 0.9
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.05)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj3,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire4,
            primary_length: spacing * 3,
            sound_attenuation: 0.97
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.1)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj4,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire5,
            primary_length: spacing * 4,
            sound_attenuation: 0.98
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.05)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj5,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire6,
            primary_length: spacing * 5,
            sound_attenuation: 0.93
        )

    engine
        .add_cylinder_bank(b0)

    engine.add_crankshaft(c0)

    harmonic_cam_lobe intake_lobe(
        duration_at_50_thou: 220 * units.deg,
        gamma: 1.1,
        lift: 9.78 * units.mm,
        steps: 100
    )

    harmonic_cam_lobe exhaust_lobe(
        duration_at_50_thou: 220 * units.deg,
        gamma: 1.1,
        lift: 9.60 * units.mm,
        steps: 100
    )

    t2jz_camshaft_builder camshaft(
        lobe_profile: "N/A",

        intake_lobe_profile: intake_lobe,
        exhaust_lobe_profile: exhaust_lobe,
        intake_lobe_center: 116 * units.deg,
        exhaust_lobe_center: 116 * units.deg,
        base_radius: (34.0 / 2) * units.mm
    )

    b0.set_cylinder_head (
        t2jz_head(
            chamber_volume: 50 * units.cc,
            intake_camshaft: camshaft.intake_cam,
            exhaust_camshaft: camshaft.exhaust_cam,
            flow_attenuation: 0.9
        )
    )

    function timing_curve(1000 * units.rpm)
    timing_curve
        .add_sample(0000 * units.rpm, 12 * units.deg)
        .add_sample(1000 * units.rpm, 12 * units.deg)
        .add_sample(2000 * units.rpm, 20 * units.deg)
        .add_sample(3000 * units.rpm, 26 * units.deg)
        .add_sample(4000 * units.rpm, 30 * units.deg)
        .add_sample(5000 * units.rpm, 34 * units.deg)
        .add_sample(6000 * units.rpm, 38 * units.deg)
        .add_sample(7000 * units.rpm, 38 * units.deg)

    engine.add_ignition_module(
        wb_ignition(
            wires: wires,
            timing_curve: timing_curve,
            rev_limit: 6500 * units.rpm
        )
    )
}

private node supra_vehicle {
    alias output __out:
        vehicle(
            mass: 3400 * units.lb,
            drag_coefficient: 0.4,
            cross_sectional_area: (66 * units.inch) * (50 * units.inch),
            diff_ratio: 3.15,
            tire_radius: 10 * units.inch,
            rolling_resistance: 500 * units.N
        );
}

private node supra_transmission {
    alias output __out:
        transmission(
            max_clutch_torque: 500 * units.lb_ft
        )
        .add_gear(5.25)
        .add_gear(3.36)
        .add_gear(2.17)
        .add_gear(1.72)
        .add_gear(1.32)
        .add_gear(1.0);
}

public node main {
    set_engine(t2jz())
    set_vehicle(supra_vehicle())
    set_transmission(supra_transmission())
}
`,f=`import "engine_sim.mr"

units units()
constants constants()
impulse_response_library ir_lib()
label cycle(2 * 360 * units.deg)

private node wires {
    output wire1: ignition_wire();
    output wire2: ignition_wire();
    output wire3: ignition_wire();
    output wire4: ignition_wire();
    output wire5: ignition_wire();
    output wire6: ignition_wire();
}

private node v6_60_head {
    input intake_camshaft;
    input exhaust_camshaft;
    input chamber_volume: 67 * units.cc;
    input intake_runner_volume: 149.6 * units.cc;
    input intake_runner_cross_section_area: 1.35 * units.inch * 1.35 * units.inch;
    input exhaust_runner_volume: 50.0 * units.cc;
    input exhaust_runner_cross_section_area: 2.0 * units.inch * 2.0 * units.inch;

    input flow_attenuation: 1.0;
    input lift_scale: 1.0;
    input flip_display: false;
    alias output __out: head;

    function intake_flow(50 * units.thou)
    intake_flow
        .add_flow_sample(0 * lift_scale, 0 * flow_attenuation)
        .add_flow_sample(50 * lift_scale, 58 * flow_attenuation)
        .add_flow_sample(100 * lift_scale, 103 * flow_attenuation)
        .add_flow_sample(150 * lift_scale, 156 * flow_attenuation)
        .add_flow_sample(200 * lift_scale, 214 * flow_attenuation)
        .add_flow_sample(250 * lift_scale, 249 * flow_attenuation)
        .add_flow_sample(300 * lift_scale, 268 * flow_attenuation)
        .add_flow_sample(350 * lift_scale, 280 * flow_attenuation)
        .add_flow_sample(400 * lift_scale, 280 * flow_attenuation)
        .add_flow_sample(450 * lift_scale, 281 * flow_attenuation)

    function exhaust_flow(50 * units.thou)
    exhaust_flow
        .add_flow_sample(0 * lift_scale, 0 * flow_attenuation)
        .add_flow_sample(50 * lift_scale, 37 * flow_attenuation)
        .add_flow_sample(100 * lift_scale, 72 * flow_attenuation)
        .add_flow_sample(150 * lift_scale, 113 * flow_attenuation)
        .add_flow_sample(200 * lift_scale, 160 * flow_attenuation)
        .add_flow_sample(250 * lift_scale, 196 * flow_attenuation)
        .add_flow_sample(300 * lift_scale, 222 * flow_attenuation)
        .add_flow_sample(350 * lift_scale, 235 * flow_attenuation)
        .add_flow_sample(400 * lift_scale, 245 * flow_attenuation)
        .add_flow_sample(450 * lift_scale, 246 * flow_attenuation)

    generic_cylinder_head head(
        chamber_volume: chamber_volume,
        intake_runner_volume: intake_runner_volume,
        intake_runner_cross_section_area: intake_runner_cross_section_area,
        exhaust_runner_volume: exhaust_runner_volume,
        exhaust_runner_cross_section_area: exhaust_runner_cross_section_area,

        intake_port_flow: intake_flow,
        exhaust_port_flow: exhaust_flow,
        valvetrain: standard_valvetrain(
            intake_camshaft: intake_camshaft,
            exhaust_camshaft: exhaust_camshaft
        ),
        flip_display: flip_display
    )
}

private node v6_60_camshaft {
    input lobe_profile;
    input intake_lobe_profile: lobe_profile;
    input exhaust_lobe_profile: lobe_profile;
    input lobe_separation: 114 * units.deg;
    input intake_lobe_center: lobe_separation;
    input exhaust_lobe_center: lobe_separation;  
    input advance: 0 * units.deg; 
    input base_radius: 0.5 * units.inch;

    output intake_cam_0: _intake_cam_0;
    output exhaust_cam_0: _exhaust_cam_0;

    output intake_cam_1: _intake_cam_1;
    output exhaust_cam_1: _exhaust_cam_1;

    camshaft_parameters params (
        advance: advance,
        base_radius: base_radius
    )

    camshaft _intake_cam_0(params, lobe_profile: intake_lobe_profile)
    camshaft _exhaust_cam_0(params, lobe_profile: exhaust_lobe_profile)
    camshaft _intake_cam_1(params, lobe_profile: intake_lobe_profile)
    camshaft _exhaust_cam_1(params, lobe_profile: exhaust_lobe_profile)

    label rot180(180 * units.deg)
    label rot360(360 * units.deg)

    // 1 2 3 4 5 6
    _exhaust_cam_0
        .add_lobe(rot360 - exhaust_lobe_center + 0 * units.deg)
        .add_lobe(rot360 - exhaust_lobe_center + 240 * units.deg)
        .add_lobe(rot360 - exhaust_lobe_center + 480 * units.deg)
    _intake_cam_0
        .add_lobe(rot360 + intake_lobe_center + 0 * units.deg)
        .add_lobe(rot360 + intake_lobe_center + 240 * units.deg)
        .add_lobe(rot360 + intake_lobe_center + 480 * units.deg)

    _exhaust_cam_1
        .add_lobe(rot360 - exhaust_lobe_center + 120 * units.deg)
        .add_lobe(rot360 - exhaust_lobe_center + 360 * units.deg)
        .add_lobe(rot360 - exhaust_lobe_center + 600 * units.deg)
    _intake_cam_1
        .add_lobe(rot360 + intake_lobe_center + 120 * units.deg)
        .add_lobe(rot360 + intake_lobe_center + 360 * units.deg)
        .add_lobe(rot360 + intake_lobe_center + 600 * units.deg)
}

public node v6_60 {
    alias output __out: engine;

    engine engine(
        name: "Generic 60 deg. V6",
        starter_torque: 70 * units.lb_ft,
        starter_speed: 500 * units.rpm,
        redline: 5500 * units.rpm,
        throttle_gamma: 2.0
    )

    wires wires()

    label stroke(3.48 * units.inch)
    label bore(3.5 * units.inch)
    label rod_length(5.142 * units.inch)
    label rod_mass(535 * units.g)
    label compression_height(1.0 * units.inch)
    label crank_mass(50 * units.lb)
    label flywheel_mass(30 * units.lb)
    label flywheel_radius(7 * units.inch)

    label crank_moment(
        disk_moment_of_inertia(mass: crank_mass, radius: stroke)
    )
    label flywheel_moment(
        disk_moment_of_inertia(mass: flywheel_mass, radius: flywheel_radius)
    )
    label other_moment( // Moment from cams, pulleys, etc [estimated]
        disk_moment_of_inertia(mass: 10 * units.kg, radius: 1.0 * units.cm)
    )

    crankshaft c0(
        throw: stroke / 2,
        flywheel_mass: flywheel_mass,
        mass: crank_mass,
        friction_torque: 20.0 * units.lb_ft,
        moment_of_inertia:
            crank_moment + flywheel_moment + other_moment,
        position_x: 0.0,
        position_y: 0.0,
        tdc: (90 + 30) * units.deg
    )

    rod_journal rj0(angle: 0.0 * units.deg)
    rod_journal rj1(angle: (0 + 60) * units.deg)
    rod_journal rj2(angle: 240.0 * units.deg)
    rod_journal rj3(angle: (240.0 + 60) * units.deg)
    rod_journal rj4(angle: 120.0 * units.deg)
    rod_journal rj5(angle: (120.0 + 60) * units.deg)
    c0
        .add_rod_journal(rj0)
        .add_rod_journal(rj1)
        .add_rod_journal(rj2)
        .add_rod_journal(rj3)
        .add_rod_journal(rj4)
        .add_rod_journal(rj5)

    piston_parameters piston_params(
        mass: (414 + 152) * units.g, // 414 - piston mass, 152 - pin weight
        compression_height: compression_height,
        wrist_pin_position: 0.0,
        displacement: 0.0
    )

    connecting_rod_parameters cr_params(
        mass: rod_mass,
        moment_of_inertia: rod_moment_of_inertia(
            mass: rod_mass,
            length: rod_length
        ),
        center_of_mass: 0.0,
        length: rod_length
    )

    intake intake(
        plenum_volume: 1.325 * units.L,
        plenum_cross_section_area: 20.0 * units.cm2,
        intake_flow_rate: k_carb(400.0),
        runner_flow_rate: k_carb(250.0),
        runner_length: 4.0 * units.inch,
        idle_flow_rate: k_carb(0.0),
        idle_throttle_plate_position: 0.994,
        velocity_decay: 0.5
    )

    exhaust_system_parameters es_params(
        outlet_flow_rate: k_carb(1000.0),
        primary_tube_length: 20.0 * units.inch,
        primary_flow_rate: k_carb(500.0),
        velocity_decay: 1.0,
        length: 100.0 * units.inch
    )

    exhaust_system exhaust0(
        es_params,
        audio_volume: 1.0,
        impulse_response: ir_lib.mild_exhaust_0_reverb
    )
    exhaust_system exhaust1(
        es_params,
        audio_volume: 1.0,
        impulse_response: ir_lib.mild_exhaust_0_reverb
    )

    cylinder_bank_parameters bank_params(
        bore: bore,
        deck_height: stroke / 2 + rod_length + compression_height
    )

    label spacing(5.0 * units.inch)

    cylinder_bank b0(bank_params, angle: 30.0 * units.deg)
    cylinder_bank b1(bank_params, angle: -30.0 * units.deg)
    b0
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.1)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj0,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire1,
            sound_attenuation: 0.9,
            primary_length: spacing * 2
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.2)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj2,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire3,
            sound_attenuation: 0.95,
            primary_length: spacing * 1
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.2)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj4,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire5,
            primary_length: spacing * 0
        )
        .set_cylinder_head(
            v6_60_head(
                flip_display: true,
                intake_camshaft: camshaft.intake_cam_0,
                exhaust_camshaft: camshaft.exhaust_cam_0)
        )
    b1
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.1)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj1,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire2,
            sound_attenuation: 0.95,
            primary_length: spacing * 2
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.2)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj3,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire4,
            sound_attenuation: 0.9,
            primary_length: spacing * 1
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.2)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj5,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire6,
            sound_attenuation: 1.0,
            primary_length: spacing * 0
        )
        .set_cylinder_head(
            v6_60_head(
                intake_camshaft: camshaft.intake_cam_1,
                exhaust_camshaft: camshaft.exhaust_cam_1,
                flip_display: false)
        )

    engine
        .add_cylinder_bank(b0)
        .add_cylinder_bank(b1)

    engine.add_crankshaft(c0)

    harmonic_cam_lobe intake_lobe(
        duration_at_50_thou: 222 * units.deg,
        gamma: 1.0,
        lift: 400 * units.thou,
        steps: 100
    )

    harmonic_cam_lobe exhaust_lobe(
        duration_at_50_thou: 226 * units.deg,
        gamma: 1.0,
        lift: 300 * units.thou,
        steps: 100
    )

    v6_60_camshaft camshaft(
        lobe_profile: "N/A",

        intake_lobe_profile: intake_lobe,
        exhaust_lobe_profile: exhaust_lobe,
        intake_lobe_center: 117 * units.deg,
        exhaust_lobe_center: 112 * units.deg,
        base_radius: 0.75 * units.inch
    )

    function timing_curve(1000 * units.rpm)
    timing_curve
        .add_sample(0000 * units.rpm, 12 * units.deg)
        .add_sample(1000 * units.rpm, 20 * units.deg)
        .add_sample(2000 * units.rpm, 25 * units.deg)
        .add_sample(3000 * units.rpm, 30 * units.deg)
        .add_sample(4000 * units.rpm, 30 * units.deg)

    ignition_module ignition_module(
        timing_curve: timing_curve,
        rev_limit: 5600 * units.rpm,
        limiter_duration: 0.2)
    ignition_module
            .connect_wire(wires.wire1, 0 * units.deg)
            .connect_wire(wires.wire2, 120 * units.deg)
            .connect_wire(wires.wire3, 240 * units.deg)
            .connect_wire(wires.wire4, 360 * units.deg)
            .connect_wire(wires.wire5, 480 * units.deg)
            .connect_wire(wires.wire6, 600 * units.deg)

    engine.add_ignition_module(ignition_module)
}

label car_mass(2700 * units.lb)
private node random_car {
    alias output __out:
        vehicle(
            mass: car_mass,
            drag_coefficient: 0.3,
            cross_sectional_area: (72 * units.inch) * (56 * units.inch),
            diff_ratio: 3.9,
            tire_radius: 10 * units.inch,
            rolling_resistance: 0.015 * car_mass * 9.81
        );
}

private node random_transmission {
    alias output __out:
        transmission(
            max_clutch_torque: 300 * units.lb_ft
        )
        .add_gear(3.636)
        .add_gear(2.375)
        .add_gear(1.761)
        .add_gear(1.346)
        .add_gear(0.971)
        .add_gear(0.756);
}

public node main {
    set_engine(v6_60())
    set_vehicle(random_car())
    set_transmission(random_transmission())
}
`,p=`import "engine_sim.mr"

units units()
constants constants()
impulse_response_library ir_lib()
label cycle(2 * 360 * units.deg)

private node wires {
    output wire1: ignition_wire();
    output wire2: ignition_wire();
    output wire3: ignition_wire();
    output wire4: ignition_wire();
    output wire5: ignition_wire();
    output wire6: ignition_wire();
}

private node odd_fire_v6_head {
    input intake_camshaft;
    input exhaust_camshaft;
    input chamber_volume: 67 * units.cc;
    input intake_runner_volume: 149.6 * units.cc;
    input intake_runner_cross_section_area: 1.35 * units.inch * 1.35 * units.inch;
    input exhaust_runner_volume: 50.0 * units.cc;
    input exhaust_runner_cross_section_area: 2.0 * units.inch * 2.0 * units.inch;

    input flow_attenuation: 1.0;
    input lift_scale: 1.0;
    input flip_display: false;
    alias output __out: head;

    function intake_flow(50 * units.thou)
    intake_flow
        .add_flow_sample(0 * lift_scale, 0 * flow_attenuation)
        .add_flow_sample(50 * lift_scale, 58 * flow_attenuation)
        .add_flow_sample(100 * lift_scale, 103 * flow_attenuation)
        .add_flow_sample(150 * lift_scale, 156 * flow_attenuation)
        .add_flow_sample(200 * lift_scale, 214 * flow_attenuation)
        .add_flow_sample(250 * lift_scale, 249 * flow_attenuation)
        .add_flow_sample(300 * lift_scale, 268 * flow_attenuation)
        .add_flow_sample(350 * lift_scale, 280 * flow_attenuation)
        .add_flow_sample(400 * lift_scale, 280 * flow_attenuation)
        .add_flow_sample(450 * lift_scale, 281 * flow_attenuation)

    function exhaust_flow(50 * units.thou)
    exhaust_flow
        .add_flow_sample(0 * lift_scale, 0 * flow_attenuation)
        .add_flow_sample(50 * lift_scale, 37 * flow_attenuation)
        .add_flow_sample(100 * lift_scale, 72 * flow_attenuation)
        .add_flow_sample(150 * lift_scale, 113 * flow_attenuation)
        .add_flow_sample(200 * lift_scale, 160 * flow_attenuation)
        .add_flow_sample(250 * lift_scale, 196 * flow_attenuation)
        .add_flow_sample(300 * lift_scale, 222 * flow_attenuation)
        .add_flow_sample(350 * lift_scale, 235 * flow_attenuation)
        .add_flow_sample(400 * lift_scale, 245 * flow_attenuation)
        .add_flow_sample(450 * lift_scale, 246 * flow_attenuation)

    generic_cylinder_head head(
        chamber_volume: chamber_volume,
        intake_runner_volume: intake_runner_volume,
        intake_runner_cross_section_area: intake_runner_cross_section_area,
        exhaust_runner_volume: exhaust_runner_volume,
        exhaust_runner_cross_section_area: exhaust_runner_cross_section_area,

        intake_port_flow: intake_flow,
        exhaust_port_flow: exhaust_flow,
        valvetrain: standard_valvetrain(
            intake_camshaft: intake_camshaft,
            exhaust_camshaft: exhaust_camshaft
        ),
        flip_display: flip_display
    )
}

private node odd_fire_v6_camshaft {
    input lobe_profile;
    input intake_lobe_profile: lobe_profile;
    input exhaust_lobe_profile: lobe_profile;
    input lobe_separation: 114 * units.deg;
    input intake_lobe_center: lobe_separation;
    input exhaust_lobe_center: lobe_separation;  
    input advance: 0 * units.deg; 
    input base_radius: 0.5 * units.inch;

    output intake_cam_0: _intake_cam_0;
    output exhaust_cam_0: _exhaust_cam_0;

    output intake_cam_1: _intake_cam_1;
    output exhaust_cam_1: _exhaust_cam_1;

    camshaft_parameters params (
        advance: advance,
        base_radius: base_radius
    )

    camshaft _intake_cam_0(params, lobe_profile: intake_lobe_profile)
    camshaft _exhaust_cam_0(params, lobe_profile: exhaust_lobe_profile)
    camshaft _intake_cam_1(params, lobe_profile: intake_lobe_profile)
    camshaft _exhaust_cam_1(params, lobe_profile: exhaust_lobe_profile)

    label rot180(180 * units.deg)
    label rot360(360 * units.deg)

    // 1 6 5 4 3 2
    _exhaust_cam_0
        .add_lobe(rot360 - exhaust_lobe_center + 0 * units.deg)
        .add_lobe(rot360 - exhaust_lobe_center + 480 * units.deg)
        .add_lobe(rot360 - exhaust_lobe_center + 240 * units.deg)
    _intake_cam_0
        .add_lobe(rot360 + intake_lobe_center + 0 * units.deg)
        .add_lobe(rot360 + intake_lobe_center + 480 * units.deg)
        .add_lobe(rot360 + intake_lobe_center + 240 * units.deg)

    _exhaust_cam_1
        .add_lobe(rot360 - exhaust_lobe_center + 630 * units.deg)
        .add_lobe(rot360 - exhaust_lobe_center + 390 * units.deg)
        .add_lobe(rot360 - exhaust_lobe_center + 150 * units.deg)
    _intake_cam_1
        .add_lobe(rot360 + intake_lobe_center + 630 * units.deg)
        .add_lobe(rot360 + intake_lobe_center + 390 * units.deg)
        .add_lobe(rot360 + intake_lobe_center + 150 * units.deg)
}

public node odd_fire_v6_90 {
    alias output __out: engine;

    engine engine(
        name: "Generic Odd-fire V6 (Common Rod Jnl.)",
        starter_torque: 70 * units.lb_ft,
        starter_speed: 500 * units.rpm,
        redline: 5500 * units.rpm,
        fuel: fuel(
            //max_turbulence_effect: 2.5,
            //burning_efficiency_randomness: 0.5,
            //max_burning_efficiency: 0.75
        ),
        throttle_gamma: 2.0
    )

    wires wires()

    label stroke(3.48 * units.inch)
    label bore(3.5 * units.inch)
    label rod_length(5.142 * units.inch)
    label rod_mass(535 * units.g)
    label compression_height(1.0 * units.inch)
    label crank_mass(50 * units.lb)
    label flywheel_mass(30 * units.lb)
    label flywheel_radius(6 * units.inch)

    label crank_moment(
        disk_moment_of_inertia(mass: crank_mass, radius: stroke)
    )
    label flywheel_moment(
        disk_moment_of_inertia(mass: flywheel_mass, radius: flywheel_radius)
    )
    label other_moment( // Moment from cams, pulleys, etc [estimated]
        disk_moment_of_inertia(mass: 10 * units.kg, radius: 1.0 * units.cm)
    )

    crankshaft c0(
        throw: stroke / 2,
        flywheel_mass: flywheel_mass,
        mass: crank_mass,
        friction_torque: 5.0 * units.lb_ft,
        moment_of_inertia:
            crank_moment + flywheel_moment + other_moment,
        position_x: 0.0,
        position_y: 0.0,
        tdc: 45 * units.deg
    )

    rod_journal rj0(angle: 0.0 * units.deg)
    rod_journal rj1(angle: 120.0 * units.deg)
    rod_journal rj2(angle: 240.0 * units.deg)
    c0
        .add_rod_journal(rj0)
        .add_rod_journal(rj1)
        .add_rod_journal(rj2)

    piston_parameters piston_params(
        mass: (414 + 152) * units.g, // 414 - piston mass, 152 - pin weight
        compression_height: compression_height,
        wrist_pin_position: 0.0,
        displacement: 0.0
    )

    connecting_rod_parameters cr_params(
        mass: rod_mass,
        moment_of_inertia: rod_moment_of_inertia(
            mass: rod_mass,
            length: rod_length
        ),
        center_of_mass: 0.0,
        length: rod_length
    )

    intake intake(
        plenum_volume: 1.325 * units.L,
        plenum_cross_section_area: 20.0 * units.cm2,
        intake_flow_rate: k_carb(400.0),
        runner_flow_rate: k_carb(250.0),
        runner_length: 4.0 * units.inch,
        idle_flow_rate: k_carb(0.0),
        idle_throttle_plate_position: 0.995,
        throttle_gamma: 2.0,
        velocity_decay: 0.5
    )

    exhaust_system_parameters es_params(
        outlet_flow_rate: k_carb(1000.0),
        primary_tube_length: 20.0 * units.inch,
        primary_flow_rate: k_carb(600.0),
        velocity_decay: 1.0
    )

    exhaust_system exhaust0(
        es_params,
        length: 100 * units.inch,
        audio_volume: 1.0,
        impulse_response: ir_lib.mild_exhaust_0_reverb
    )
    exhaust_system exhaust1(
        es_params,
        length: 172 * units.inch,
        audio_volume: 1.0,
        impulse_response: ir_lib.mild_exhaust_0_reverb
    )

    cylinder_bank_parameters bank_params(
        bore: bore,
        deck_height: stroke / 2 + rod_length + compression_height
    )

    label spacing(5.0 * units.inch)

    cylinder_bank b0(bank_params, angle: -45.0 * units.deg)
    cylinder_bank b1(bank_params, angle: 45.0 * units.deg)
    b0
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.1)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj0,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire1,
            sound_attenuation: 1.0,
            primary_length: spacing * 2
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.05)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj1,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire3,
            sound_attenuation: 1.0,
            primary_length: spacing * 1
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.1)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj2,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire5,
            primary_length: spacing * 0
        )
        .set_cylinder_head(
            odd_fire_v6_head(
                intake_camshaft: camshaft.intake_cam_0,
                exhaust_camshaft: camshaft.exhaust_cam_0)
        )
    b1
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.1)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj0,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire2,
            sound_attenuation: 1.0,
            primary_length: spacing * 2
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.1)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj1,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire4,
            sound_attenuation: 1.0,
            primary_length: spacing * 1
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.1)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj2,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire6,
            sound_attenuation: 1.0,
            primary_length: spacing * 0
        )
        .set_cylinder_head(
            odd_fire_v6_head(
                intake_camshaft: camshaft.intake_cam_1,
                exhaust_camshaft: camshaft.exhaust_cam_1,
                flip_display: true)
        )

    engine
        .add_cylinder_bank(b0)
        .add_cylinder_bank(b1)

    engine.add_crankshaft(c0)

    harmonic_cam_lobe intake_lobe(
        duration_at_50_thou: 222 * units.deg,
        gamma: 1.0,
        lift: 400 * units.thou,
        steps: 100
    )

    harmonic_cam_lobe exhaust_lobe(
        duration_at_50_thou: 226 * units.deg,
        gamma: 1.0,
        lift: 300 * units.thou,
        steps: 100
    )

    odd_fire_v6_camshaft camshaft(
        lobe_profile: "N/A",

        intake_lobe_profile: intake_lobe,
        exhaust_lobe_profile: exhaust_lobe,
        intake_lobe_center: 117 * units.deg,
        exhaust_lobe_center: 112 * units.deg,
        base_radius: 0.75 * units.inch
    )

    function timing_curve(1000 * units.rpm)
    timing_curve
        .add_sample(0000 * units.rpm, 12 * units.deg)
        .add_sample(1000 * units.rpm, 20 * units.deg)
        .add_sample(2000 * units.rpm, 25 * units.deg)
        .add_sample(3000 * units.rpm, 30 * units.deg)
        .add_sample(4000 * units.rpm, 30 * units.deg)

    ignition_module ignition_module(
        timing_curve: timing_curve,
        rev_limit: 5600 * units.rpm,
        limiter_duration: 0.2)
    ignition_module
            .connect_wire(wires.wire1, 0 * units.deg)
            .connect_wire(wires.wire6, 150 * units.deg)
            .connect_wire(wires.wire5, 240 * units.deg)
            .connect_wire(wires.wire4, 390 * units.deg)
            .connect_wire(wires.wire3, 480 * units.deg)
            .connect_wire(wires.wire2, 630 * units.deg)

    engine.add_ignition_module(ignition_module)
}

label car_mass(2700 * units.lb)
private node random_car {
    alias output __out:
        vehicle(
            mass: car_mass,
            drag_coefficient: 0.3,
            cross_sectional_area: (72 * units.inch) * (56 * units.inch),
            diff_ratio: 3.9,
            tire_radius: 10 * units.inch,
            rolling_resistance: 0.015 * car_mass * 9.81
        );
}

private node random_transmission {
    alias output __out:
        transmission(
            max_clutch_torque: 300 * units.lb_ft
        )
        .add_gear(3.636)
        .add_gear(2.375)
        .add_gear(1.761)
        .add_gear(1.346)
        .add_gear(0.971)
        .add_gear(0.756);
}

public node main {
    set_engine(odd_fire_v6_90())
    set_vehicle(random_car())
    set_transmission(random_transmission())
}
`,m=`import "engine_sim.mr"

units units()
constants constants()
impulse_response_library ir_lib()
label cycle(2 * 360 * units.deg)

private node wires {
    output wire1: ignition_wire();
    output wire2: ignition_wire();
    output wire3: ignition_wire();
    output wire4: ignition_wire();
    output wire5: ignition_wire();
    output wire6: ignition_wire();
}

private node even_fire_v6_head {
    input intake_camshaft;
    input exhaust_camshaft;
    input chamber_volume: 67 * units.cc;
    input intake_runner_volume: 149.6 * units.cc;
    input intake_runner_cross_section_area: 1.35 * units.inch * 1.35 * units.inch;
    input exhaust_runner_volume: 50.0 * units.cc;
    input exhaust_runner_cross_section_area: 2.0 * units.inch * 2.0 * units.inch;

    input flow_attenuation: 1.0;
    input lift_scale: 1.0;
    input flip_display: false;
    alias output __out: head;

    function intake_flow(50 * units.thou)
    intake_flow
        .add_flow_sample(0 * lift_scale, 0 * flow_attenuation)
        .add_flow_sample(50 * lift_scale, 58 * flow_attenuation)
        .add_flow_sample(100 * lift_scale, 103 * flow_attenuation)
        .add_flow_sample(150 * lift_scale, 156 * flow_attenuation)
        .add_flow_sample(200 * lift_scale, 214 * flow_attenuation)
        .add_flow_sample(250 * lift_scale, 249 * flow_attenuation)
        .add_flow_sample(300 * lift_scale, 268 * flow_attenuation)
        .add_flow_sample(350 * lift_scale, 280 * flow_attenuation)
        .add_flow_sample(400 * lift_scale, 280 * flow_attenuation)
        .add_flow_sample(450 * lift_scale, 281 * flow_attenuation)

    function exhaust_flow(50 * units.thou)
    exhaust_flow
        .add_flow_sample(0 * lift_scale, 0 * flow_attenuation)
        .add_flow_sample(50 * lift_scale, 37 * flow_attenuation)
        .add_flow_sample(100 * lift_scale, 72 * flow_attenuation)
        .add_flow_sample(150 * lift_scale, 113 * flow_attenuation)
        .add_flow_sample(200 * lift_scale, 160 * flow_attenuation)
        .add_flow_sample(250 * lift_scale, 196 * flow_attenuation)
        .add_flow_sample(300 * lift_scale, 222 * flow_attenuation)
        .add_flow_sample(350 * lift_scale, 235 * flow_attenuation)
        .add_flow_sample(400 * lift_scale, 245 * flow_attenuation)
        .add_flow_sample(450 * lift_scale, 246 * flow_attenuation)

    generic_cylinder_head head(
        chamber_volume: chamber_volume,
        intake_runner_volume: intake_runner_volume,
        intake_runner_cross_section_area: intake_runner_cross_section_area,
        exhaust_runner_volume: exhaust_runner_volume,
        exhaust_runner_cross_section_area: exhaust_runner_cross_section_area,

        intake_port_flow: intake_flow,
        exhaust_port_flow: exhaust_flow,
        valvetrain: standard_valvetrain(
            intake_camshaft: intake_camshaft,
            exhaust_camshaft: exhaust_camshaft
        ),
        flip_display: flip_display
    )
}

private node even_fire_v6_camshaft {
    input lobe_profile;
    input intake_lobe_profile: lobe_profile;
    input exhaust_lobe_profile: lobe_profile;
    input lobe_separation: 114 * units.deg;
    input intake_lobe_center: lobe_separation;
    input exhaust_lobe_center: lobe_separation;  
    input advance: 0 * units.deg; 
    input base_radius: 0.5 * units.inch;

    output intake_cam_0: _intake_cam_0;
    output exhaust_cam_0: _exhaust_cam_0;

    output intake_cam_1: _intake_cam_1;
    output exhaust_cam_1: _exhaust_cam_1;

    camshaft_parameters params (
        advance: advance,
        base_radius: base_radius
    )

    camshaft _intake_cam_0(params, lobe_profile: intake_lobe_profile)
    camshaft _exhaust_cam_0(params, lobe_profile: exhaust_lobe_profile)
    camshaft _intake_cam_1(params, lobe_profile: intake_lobe_profile)
    camshaft _exhaust_cam_1(params, lobe_profile: exhaust_lobe_profile)

    label rot180(180 * units.deg)
    label rot360(360 * units.deg)

    // 1 6 5 4 3 2
    _exhaust_cam_0
        .add_lobe(rot360 - exhaust_lobe_center + 0 * units.deg)
        .add_lobe(rot360 - exhaust_lobe_center + 480 * units.deg)
        .add_lobe(rot360 - exhaust_lobe_center + 240 * units.deg)
    _intake_cam_0
        .add_lobe(rot360 + intake_lobe_center + 0 * units.deg)
        .add_lobe(rot360 + intake_lobe_center + 480 * units.deg)
        .add_lobe(rot360 + intake_lobe_center + 240 * units.deg)

    _exhaust_cam_1
        .add_lobe(rot360 - exhaust_lobe_center + 600 * units.deg)
        .add_lobe(rot360 - exhaust_lobe_center + 360 * units.deg)
        .add_lobe(rot360 - exhaust_lobe_center + 120 * units.deg)
    _intake_cam_1
        .add_lobe(rot360 + intake_lobe_center + 600 * units.deg)
        .add_lobe(rot360 + intake_lobe_center + 360 * units.deg)
        .add_lobe(rot360 + intake_lobe_center + 120 * units.deg)
}

public node even_fire_v6_90 {
    alias output __out: engine;

    engine engine(
        name: "Generic Even-fire V6 (Split Rod Jnl.)",
        starter_torque: 70 * units.lb_ft,
        starter_speed: 500 * units.rpm,
        redline: 5500 * units.rpm,
        fuel: fuel(
            //max_turbulence_effect: 2.5,
            //burning_efficiency_randomness: 0.5,
            //max_burning_efficiency: 0.75
        ),
        throttle_gamma: 2.0
    )

    wires wires()

    label stroke(3.48 * units.inch)
    label bore(3.5 * units.inch)
    label rod_length(5.142 * units.inch)
    label rod_mass(535 * units.g)
    label compression_height(1.0 * units.inch)
    label crank_mass(50 * units.lb)
    label flywheel_mass(30 * units.lb)
    label flywheel_radius(6 * units.inch)

    label crank_moment(
        disk_moment_of_inertia(mass: crank_mass, radius: stroke)
    )
    label flywheel_moment(
        disk_moment_of_inertia(mass: flywheel_mass, radius: flywheel_radius)
    )
    label other_moment( // Moment from cams, pulleys, etc [estimated]
        disk_moment_of_inertia(mass: 10 * units.kg, radius: 1.0 * units.cm)
    )

    crankshaft c0(
        throw: stroke / 2,
        flywheel_mass: flywheel_mass,
        mass: crank_mass,
        friction_torque: 5.0 * units.lb_ft,
        moment_of_inertia:
            crank_moment + flywheel_moment + other_moment,
        position_x: 0.0,
        position_y: 0.0,
        tdc: 45 * units.deg
    )

    rod_journal rj0(angle: 0.0 * units.deg)
    rod_journal rj1(angle: (0.0 - 30) * units.deg)
    rod_journal rj2(angle: 120.0 * units.deg)
    rod_journal rj3(angle: (120.0 - 30) * units.deg)
    rod_journal rj4(angle: 240.0 * units.deg)
    rod_journal rj5(angle: (240.0 - 30) * units.deg)
    c0
        .add_rod_journal(rj0)
        .add_rod_journal(rj1)
        .add_rod_journal(rj2)
        .add_rod_journal(rj3)
        .add_rod_journal(rj4)
        .add_rod_journal(rj5)

    piston_parameters piston_params(
        mass: (414 + 152) * units.g, // 414 - piston mass, 152 - pin weight
        compression_height: compression_height,
        wrist_pin_position: 0.0,
        displacement: 0.0
    )

    connecting_rod_parameters cr_params(
        mass: rod_mass,
        moment_of_inertia: rod_moment_of_inertia(
            mass: rod_mass,
            length: rod_length
        ),
        center_of_mass: 0.0,
        length: rod_length
    )

    intake intake(
        plenum_volume: 1.325 * units.L,
        plenum_cross_section_area: 20.0 * units.cm2,
        intake_flow_rate: k_carb(400.0),
        runner_flow_rate: k_carb(250.0),
        runner_length: 4.0 * units.inch,
        idle_flow_rate: k_carb(0.0),
        idle_throttle_plate_position: 0.995,
        velocity_decay: 0.5
    )

    exhaust_system_parameters es_params(
        outlet_flow_rate: k_carb(1000.0),
        primary_tube_length: 20.0 * units.inch,
        primary_flow_rate: k_carb(300.0),
        velocity_decay: 1.0,
        length: 100.0 * units.inch
    )

    exhaust_system exhaust0(
        es_params,
        length: 100.0 * units.inch,
        audio_volume: 1.0,
        impulse_response: ir_lib.mild_exhaust_0_reverb
    )
    exhaust_system exhaust1(
        es_params,
        length: 172.0 * units.inch,
        audio_volume: 1.0,
        impulse_response: ir_lib.mild_exhaust_0_reverb
    )

    cylinder_bank_parameters bank_params(
        bore: bore,
        deck_height: stroke / 2 + rod_length + compression_height
    )

    label spacing(5.0 * units.inch)

    cylinder_bank b0(bank_params, angle: -45.0 * units.deg)
    cylinder_bank b1(bank_params, angle: 45.0 * units.deg)
    b0
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.1)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj0,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire1,
            sound_attenuation: 0.8,
            primary_length: spacing * 2
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.2)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj2,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire3,
            sound_attenuation: 0.9,
            primary_length: spacing * 1
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.2)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj4,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire5,
            primary_length: spacing * 0
        )
        .set_cylinder_head(
            even_fire_v6_head(
                intake_camshaft: camshaft.intake_cam_0,
                exhaust_camshaft: camshaft.exhaust_cam_0)
        )
    b1
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.1)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj1,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire2,
            sound_attenuation: 0.6,
            primary_length: spacing * 2
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.2)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj3,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire4,
            sound_attenuation: 0.3,
            primary_length: spacing * 1
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.2)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj5,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire6,
            sound_attenuation: 1.1,
            primary_length: spacing * 0
        )
        .set_cylinder_head(
            even_fire_v6_head(
                intake_camshaft: camshaft.intake_cam_1,
                exhaust_camshaft: camshaft.exhaust_cam_1,
                flip_display: true)
        )

    engine
        .add_cylinder_bank(b0)
        .add_cylinder_bank(b1)

    engine.add_crankshaft(c0)

    harmonic_cam_lobe intake_lobe(
        duration_at_50_thou: 222 * units.deg,
        gamma: 1.0,
        lift: 400 * units.thou,
        steps: 100
    )

    harmonic_cam_lobe exhaust_lobe(
        duration_at_50_thou: 226 * units.deg,
        gamma: 1.0,
        lift: 300 * units.thou,
        steps: 100
    )

    even_fire_v6_camshaft camshaft(
        lobe_profile: "N/A",

        intake_lobe_profile: intake_lobe,
        exhaust_lobe_profile: exhaust_lobe,
        intake_lobe_center: 117 * units.deg,
        exhaust_lobe_center: 112 * units.deg,
        base_radius: 0.75 * units.inch
    )

    function timing_curve(1000 * units.rpm)
    timing_curve
        .add_sample(0000 * units.rpm, 12 * units.deg)
        .add_sample(1000 * units.rpm, 20 * units.deg)
        .add_sample(2000 * units.rpm, 25 * units.deg)
        .add_sample(3000 * units.rpm, 30 * units.deg)
        .add_sample(4000 * units.rpm, 30 * units.deg)

    ignition_module ignition_module(
        timing_curve: timing_curve,
        rev_limit: 5600 * units.rpm,
        limiter_duration: 0.2)
    ignition_module
            .connect_wire(wires.wire1, 0 * units.deg)
            .connect_wire(wires.wire6, 120 * units.deg)
            .connect_wire(wires.wire5, 240 * units.deg)
            .connect_wire(wires.wire4, 360 * units.deg)
            .connect_wire(wires.wire3, 480 * units.deg)
            .connect_wire(wires.wire2, 600 * units.deg)

    engine.add_ignition_module(ignition_module)
}

label car_mass(2700 * units.lb)
private node random_car {
    alias output __out:
        vehicle(
            mass: car_mass,
            drag_coefficient: 0.3,
            cross_sectional_area: (72 * units.inch) * (56 * units.inch),
            diff_ratio: 3.9,
            tire_radius: 10 * units.inch,
            rolling_resistance: 0.015 * car_mass * 9.81
        );
}

private node random_transmission {
    alias output __out:
        transmission(
            max_clutch_torque: 300 * units.lb_ft
        )
        .add_gear(3.636)
        .add_gear(2.375)
        .add_gear(1.761)
        .add_gear(1.346)
        .add_gear(0.971)
        .add_gear(0.756);
}

public node main {
    set_engine(even_fire_v6_90())
    set_vehicle(random_car())
    set_transmission(random_transmission())
}
`,h=`import "engine_sim.mr"

units units()
constants constants()
impulse_response_library ir_lib()
label cycle(2 * 360 * units.deg)

private node wires {
    output wire1: ignition_wire();
    output wire2: ignition_wire();
    output wire3: ignition_wire();
    output wire4: ignition_wire();
    output wire5: ignition_wire();
    output wire6: ignition_wire();
    output wire7: ignition_wire();
    output wire8: ignition_wire();
}

private node ls_v8_head {
    input intake_camshaft;
    input exhaust_camshaft;
    input chamber_volume: 90 * units.cc;
    input intake_runner_volume: 149.6 * units.cc;
    input intake_runner_cross_section_area: 2.2 * units.inch * 2.2 * units.inch;
    input exhaust_runner_volume: 50.0 * units.cc;
    input exhaust_runner_cross_section_area: 1.75 * units.inch * 1.75 * units.inch;

    input flow_attenuation: 1.0;
    input lift_scale: 1.0;
    input flip_display: false;
    alias output __out: head;

    function intake_flow(50 * units.thou)
    intake_flow
        .add_flow_sample(0 * lift_scale, 0 * flow_attenuation)
        .add_flow_sample(50 * lift_scale, 1 * flow_attenuation)
        .add_flow_sample(100 * lift_scale, 103 * flow_attenuation)
        .add_flow_sample(150 * lift_scale, 156 * flow_attenuation)
        .add_flow_sample(200 * lift_scale, 214 * flow_attenuation)
        .add_flow_sample(250 * lift_scale, 249 * flow_attenuation)
        .add_flow_sample(300 * lift_scale, 268 * flow_attenuation)
        .add_flow_sample(350 * lift_scale, 280 * flow_attenuation)
        .add_flow_sample(400 * lift_scale, 280 * flow_attenuation)
        .add_flow_sample(450 * lift_scale, 281 * flow_attenuation)

    function exhaust_flow(50 * units.thou)
    exhaust_flow
        .add_flow_sample(0 * lift_scale, 0 * flow_attenuation)
        .add_flow_sample(50 * lift_scale, 1 * flow_attenuation)
        .add_flow_sample(100 * lift_scale, 72 * flow_attenuation)
        .add_flow_sample(150 * lift_scale, 113 * flow_attenuation)
        .add_flow_sample(200 * lift_scale, 160 * flow_attenuation)
        .add_flow_sample(250 * lift_scale, 196 * flow_attenuation)
        .add_flow_sample(300 * lift_scale, 222 * flow_attenuation)
        .add_flow_sample(350 * lift_scale, 235 * flow_attenuation)
        .add_flow_sample(400 * lift_scale, 245 * flow_attenuation)
        .add_flow_sample(450 * lift_scale, 246 * flow_attenuation)

    generic_cylinder_head head(
        chamber_volume: chamber_volume,
        intake_runner_volume: intake_runner_volume,
        intake_runner_cross_section_area: intake_runner_cross_section_area,
        exhaust_runner_volume: exhaust_runner_volume,
        exhaust_runner_cross_section_area: exhaust_runner_cross_section_area,

        intake_port_flow: intake_flow,
        exhaust_port_flow: exhaust_flow,
        valvetrain: standard_valvetrain(
            intake_camshaft: intake_camshaft,
            exhaust_camshaft: exhaust_camshaft
        ),
        flip_display: flip_display
    )
}

private node ls_v8_camshaft {
    input lobe_profile;
    input intake_lobe_profile: lobe_profile;
    input exhaust_lobe_profile: lobe_profile;
    input lobe_separation: 114 * units.deg;
    input intake_lobe_center: lobe_separation;
    input exhaust_lobe_center: lobe_separation;  
    input advance: 0 * units.deg; 
    input base_radius: 0.5 * units.inch;

    output intake_cam_0: _intake_cam_0;
    output exhaust_cam_0: _exhaust_cam_0;

    output intake_cam_1: _intake_cam_1;
    output exhaust_cam_1: _exhaust_cam_1;

    camshaft_parameters params (
        advance: advance,
        base_radius: base_radius
    )

    camshaft _intake_cam_0(params, lobe_profile: intake_lobe_profile)
    camshaft _exhaust_cam_0(params, lobe_profile: exhaust_lobe_profile)
    camshaft _intake_cam_1(params, lobe_profile: intake_lobe_profile)
    camshaft _exhaust_cam_1(params, lobe_profile: exhaust_lobe_profile)

    label rot(90 * units.deg)
    label rot360(360 * units.deg)

    // 1 8 7 2 6 5 4 3
    _exhaust_cam_0
        .add_lobe(rot360 - exhaust_lobe_center + 0 * rot) // 1
        .add_lobe(rot360 - exhaust_lobe_center + 7 * rot) // 3
        .add_lobe(rot360 - exhaust_lobe_center + 5 * rot) // 5
        .add_lobe(rot360 - exhaust_lobe_center + 2 * rot) // 7
    _intake_cam_0
        .add_lobe(rot360 + intake_lobe_center + 0 * rot) // 1
        .add_lobe(rot360 + intake_lobe_center + 7 * rot) // 3
        .add_lobe(rot360 + intake_lobe_center + 5 * rot) // 5
        .add_lobe(rot360 + intake_lobe_center + 2 * rot) // 7

    _exhaust_cam_1
        .add_lobe(rot360 - exhaust_lobe_center + 3 * rot) // 2
        .add_lobe(rot360 - exhaust_lobe_center + 6 * rot) // 4
        .add_lobe(rot360 - exhaust_lobe_center + 4 * rot) // 6
        .add_lobe(rot360 - exhaust_lobe_center + 1 * rot) // 8
    _intake_cam_1
        .add_lobe(rot360 + intake_lobe_center + 3 * rot) // 2
        .add_lobe(rot360 + intake_lobe_center + 6 * rot) // 4
        .add_lobe(rot360 + intake_lobe_center + 4 * rot) // 6
        .add_lobe(rot360 + intake_lobe_center + 1 * rot) // 8
}

private node turbulence_to_flame_speed_ratio {
    alias output __out:
        function(5.0)
            .add_sample(0.0, 3.0)
            .add_sample(5.0, 1.5 * 5.0)
            .add_sample(10.0, 1.75 * 10.0)
            .add_sample(15.0, 2.0 * 15.0)
            .add_sample(20.0, 2.0 * 20.0)
            .add_sample(25.0, 2.0 * 25.0)
            .add_sample(30.0, 2.0 * 30.0)
            .add_sample(35.0, 2.0 * 35.0)
            .add_sample(40.0, 2.0 * 40.0)
            .add_sample(45.0, 2.0 * 45.0);
}

public node ls_v8 {
    alias output __out: engine;

    engine engine(
        name: "GM LS",
        starter_torque: 200 * units.lb_ft,
        starter_speed: 200 * units.rpm,
        redline: 6500 * units.rpm,
        throttle_gamma: 2.0,
        fuel: fuel(
            //max_turbulence_effect: 10.0,
            //max_dilution_effect: 20.0,R
            //burning_efficiency_randomness: 0.5,
            max_burning_efficiency: 1.0,
            turbulence_to_flame_speed_ratio: turbulence_to_flame_speed_ratio()
        ),
        hf_gain: 0.01,
        noise: 1.0,
        jitter: 0.6,
        simulation_frequency: 10000
    )

    wires wires()

    label stroke(3.622 * units.inch)
    label bore(3.78 * units.inch)
    label rod_length(160 * units.mm)
    label rod_mass(50 * units.g)
    label compression_height(1.0 * units.inch)
    label crank_mass(60 * units.lb)
    label flywheel_mass(30 * units.lb)
    label flywheel_radius(8 * units.inch)

    label crank_moment(
        1.5 * disk_moment_of_inertia(mass: crank_mass, radius: stroke)
    )
    label flywheel_moment(
        disk_moment_of_inertia(mass: flywheel_mass, radius: flywheel_radius)
    )
    label other_moment( // Moment from cams, pulleys, etc [estimated]
        disk_moment_of_inertia(mass: 1 * units.kg, radius: 1.0 * units.cm)
    )

    label v_angle(90 * units.deg)
    crankshaft c0(
        throw: stroke / 2,
        flywheel_mass: flywheel_mass,
        mass: crank_mass,
        friction_torque: 20.0 * units.lb_ft,
        moment_of_inertia:
            crank_moment + flywheel_moment + other_moment,
        position_x: 0.0,
        position_y: 0.0,
        tdc: 90 * units.deg - (v_angle / 2.0)
    )

    // 1 8 7 2 6 5 4 3
    rod_journal rj0(angle: 0 * units.deg)
    rod_journal rj1(angle: 270 * units.deg)
    rod_journal rj2(angle: 90 * units.deg)
    rod_journal rj3(angle: 180 * units.deg)
    c0
        .add_rod_journal(rj0)
        .add_rod_journal(rj1)
        .add_rod_journal(rj2)
        .add_rod_journal(rj3)

    piston_parameters piston_params(
         // 414 - piston mass, 152 - pin weight
        mass: (100) * units.g,
        compression_height: compression_height,
        wrist_pin_position: 0.0,
        displacement: 0.0
    )

    connecting_rod_parameters cr_params(
        mass: rod_mass,
        moment_of_inertia: rod_moment_of_inertia(
            mass: rod_mass,
            length: rod_length
        ),
        center_of_mass: 0.0,
        length: rod_length
    )

    intake intake(
        plenum_volume: 1.325 * units.L,
        plenum_cross_section_area: 20.0 * units.cm2,
        intake_flow_rate: k_carb(700.0),
        runner_flow_rate: k_carb(100.0),
        runner_length: 12.0 * units.inch,
        idle_flow_rate: k_carb(0.0),
        idle_throttle_plate_position: 0.996,
        velocity_decay: 0.5
    )

    exhaust_system_parameters es_params(
        outlet_flow_rate: k_carb(1000.0),
        primary_tube_length: 29.0 * units.inch,
        primary_flow_rate: k_carb(500.0),
        velocity_decay: 1.0
    )
    
    exhaust_system exhaust0(
        es_params,
        audio_volume: 4.0,
        length: 100 * units.inch,
        impulse_response: ir_lib.default_0

    )
    exhaust_system exhaust1(
        es_params,
        audio_volume: 4.0,
        length: 172 * units.inch,
        impulse_response: ir_lib.default_0
    )

    cylinder_bank_parameters bank_params(
        bore: bore,
        deck_height: stroke / 2 + rod_length + compression_height
    )

    label spacing(2 * units.inch)

    cylinder_bank b0(bank_params, angle: -v_angle / 2.0)
    cylinder_bank b1(bank_params, angle: v_angle / 2.0)
    b0
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.0)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj0,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire1,
            sound_attenuation: 1.0,
            primary_length: 3 * spacing + 2 * units.cm
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.0)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj1,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire3,
            sound_attenuation: 1.0,
            primary_length: 2 * spacing + 1 * units.cm
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.0)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj2,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire5,
            sound_attenuation: 1.0,
            primary_length: 1 * spacing + 3 * units.cm
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.0)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj3,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire7,
            sound_attenuation: 1.0,
            primary_length: 0 * spacing + 5 * units.cm
        )
        .set_cylinder_head(
            ls_v8_head(
                intake_camshaft: camshaft.intake_cam_0,
                exhaust_camshaft: camshaft.exhaust_cam_0,
                flip_display: false,
                flow_attenuation: 1.0)
        )
    b1
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.0)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj0,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire2,
            sound_attenuation: 1.0,
            primary_length: 3 * spacing + 1 * units.cm
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.0)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj1,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire4,
            sound_attenuation: 1.0,
            primary_length: 2 * spacing + 5 * units.cm
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.0)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj2,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire6,
            sound_attenuation: 1.0,
            primary_length: 1 * spacing + 7 * units.cm
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.0)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj3,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire8,
            sound_attenuation: 1.0,
            primary_length: 0 * spacing + 0 * units.cm
        )
        .set_cylinder_head(
            ls_v8_head(
                intake_camshaft: camshaft.intake_cam_1,
                exhaust_camshaft: camshaft.exhaust_cam_1,
                flow_attenuation: 1.0,
                flip_display: true)
        )

    engine
        .add_cylinder_bank(b0)
        .add_cylinder_bank(b1)

    engine.add_crankshaft(c0)

    harmonic_cam_lobe intake_lobe(
        duration_at_50_thou: 234 * units.deg,
        gamma: 1.1,
        lift: 551 * units.thou,
        steps: 256
    )

    harmonic_cam_lobe exhaust_lobe(
        duration_at_50_thou: 235 * units.deg,
        gamma: 1.1,
        lift: 551 * units.thou,
        steps: 256
    )

    ls_v8_camshaft camshaft(
        lobe_profile: "N/A",

        intake_lobe_profile: intake_lobe,
        exhaust_lobe_profile: exhaust_lobe,
        intake_lobe_center: 116 * units.deg,
        exhaust_lobe_center: 116 * units.deg,
        base_radius: 1.0 * units.inch
    )

    function timing_curve(1000 * units.rpm)
    timing_curve
        .add_sample(0000 * units.rpm, 12 * units.deg)
        .add_sample(1000 * units.rpm, 12 * units.deg)
        .add_sample(2000 * units.rpm, 20 * units.deg)
        .add_sample(3000 * units.rpm, 30 * units.deg)
        .add_sample(4000 * units.rpm, 40 * units.deg)
        .add_sample(5000 * units.rpm, 40 * units.deg)
        .add_sample(6000 * units.rpm, 40 * units.deg)
        .add_sample(7000 * units.rpm, 40 * units.deg)
        .add_sample(8000 * units.rpm, 40 * units.deg)

    ignition_module ignition_module(
        timing_curve: timing_curve,
        rev_limit: 6800 * units.rpm,
        limiter_duration: 0.2)
    ignition_module
            .connect_wire(wires.wire1,  0 * 90 * units.deg)
            .connect_wire(wires.wire8,  1 * 90 * units.deg)
            .connect_wire(wires.wire7,  2 * 90 * units.deg)
            .connect_wire(wires.wire2,  3 * 90 * units.deg)
            .connect_wire(wires.wire6,  4 * 90 * units.deg)
            .connect_wire(wires.wire5,  5 * 90 * units.deg)
            .connect_wire(wires.wire4,  6 * 90 * units.deg)
            .connect_wire(wires.wire3,  7 * 90 * units.deg)

    engine.add_ignition_module(ignition_module)
}

private node corvette {
    alias output __out:
        vehicle(
            mass: 1614 * units.kg,
            drag_coefficient: 0.3,
            cross_sectional_area: (72 * units.inch) * (50 * units.inch),
            diff_ratio: 3.42,
            tire_radius: 10 * units.inch,
            rolling_resistance: 200 * units.N
        );
}

private node corvette_transmission {
    alias output __out:
        transmission(
            max_clutch_torque: 500 * units.lb_ft
        )
        .add_gear(2.97)
        .add_gear(2.07)
        .add_gear(1.43)
        .add_gear(1.00)
        .add_gear(0.71)
        .add_gear(0.57);
}

public node main {
    set_engine(ls_v8())
    set_vehicle(corvette())
    set_transmission(corvette_transmission())
}
`,g=`import "engine_sim.mr"

units units()
constants constants()
impulse_response_library ir_lib()
label cycle(2 * 360 * units.deg)

private node wires {
    output wire1: ignition_wire();
    output wire2: ignition_wire();
    output wire3: ignition_wire();
    output wire4: ignition_wire();
    output wire5: ignition_wire();
    output wire6: ignition_wire();
    output wire7: ignition_wire();
    output wire8: ignition_wire();
}

private node f136_head {
    input intake_camshaft;
    input exhaust_camshaft;
    input chamber_volume: 90 * units.cc;
    input intake_runner_volume: 149.6 * units.cc;
    input intake_runner_cross_section_area: 2.2 * units.inch * 2.2 * units.inch;
    input exhaust_runner_volume: 50.0 * units.cc;
    input exhaust_runner_cross_section_area: 1.75 * units.inch * 1.75 * units.inch;

    input flow_attenuation: 1.0;
    input lift_scale: 1.0;
    input flip_display: false;
    alias output __out: head;

    function intake_flow(50 * units.thou)
    intake_flow
        .add_flow_sample(0 * lift_scale, 0 * flow_attenuation)
        .add_flow_sample(50 * lift_scale, 58 * flow_attenuation)
        .add_flow_sample(100 * lift_scale, 103 * flow_attenuation)
        .add_flow_sample(150 * lift_scale, 156 * flow_attenuation)
        .add_flow_sample(200 * lift_scale, 214 * flow_attenuation)
        .add_flow_sample(250 * lift_scale, 249 * flow_attenuation)
        .add_flow_sample(300 * lift_scale, 268 * flow_attenuation)
        .add_flow_sample(350 * lift_scale, 280 * flow_attenuation)
        .add_flow_sample(400 * lift_scale, 280 * flow_attenuation)
        .add_flow_sample(450 * lift_scale, 281 * flow_attenuation)

    function exhaust_flow(50 * units.thou)
    exhaust_flow
        .add_flow_sample(0 * lift_scale, 0 * flow_attenuation)
        .add_flow_sample(50 * lift_scale, 37 * flow_attenuation)
        .add_flow_sample(100 * lift_scale, 72 * flow_attenuation)
        .add_flow_sample(150 * lift_scale, 113 * flow_attenuation)
        .add_flow_sample(200 * lift_scale, 160 * flow_attenuation)
        .add_flow_sample(250 * lift_scale, 196 * flow_attenuation)
        .add_flow_sample(300 * lift_scale, 222 * flow_attenuation)
        .add_flow_sample(350 * lift_scale, 235 * flow_attenuation)
        .add_flow_sample(400 * lift_scale, 245 * flow_attenuation)
        .add_flow_sample(450 * lift_scale, 246 * flow_attenuation)

    generic_cylinder_head head(
        chamber_volume: chamber_volume,
        intake_runner_volume: intake_runner_volume,
        intake_runner_cross_section_area: intake_runner_cross_section_area,
        exhaust_runner_volume: exhaust_runner_volume,
        exhaust_runner_cross_section_area: exhaust_runner_cross_section_area,

        intake_port_flow: intake_flow,
        exhaust_port_flow: exhaust_flow,
        valvetrain: standard_valvetrain(
            intake_camshaft: intake_camshaft,
            exhaust_camshaft: exhaust_camshaft
        ),
        flip_display: flip_display
    )
}

private node f136_camshaft {
    input lobe_profile;
    input intake_lobe_profile: lobe_profile;
    input exhaust_lobe_profile: lobe_profile;
    input lobe_separation: 114 * units.deg;
    input intake_lobe_center: lobe_separation;
    input exhaust_lobe_center: lobe_separation;  
    input advance: 0 * units.deg; 
    input base_radius: 0.5 * units.inch;

    output intake_cam_0: _intake_cam_0;
    output exhaust_cam_0: _exhaust_cam_0;

    output intake_cam_1: _intake_cam_1;
    output exhaust_cam_1: _exhaust_cam_1;

    camshaft_parameters params (
        advance: advance,
        base_radius: base_radius
    )

    camshaft _intake_cam_0(params, lobe_profile: intake_lobe_profile)
    camshaft _exhaust_cam_0(params, lobe_profile: exhaust_lobe_profile)
    camshaft _intake_cam_1(params, lobe_profile: intake_lobe_profile)
    camshaft _exhaust_cam_1(params, lobe_profile: exhaust_lobe_profile)

    label rot(90 * units.deg)
    label rot360(360 * units.deg)

    // 1 5 3 7 4 8 2 6
    _exhaust_cam_0
        .add_lobe(rot360 - exhaust_lobe_center + 0 * rot) // 1
        .add_lobe(rot360 - exhaust_lobe_center + 6 * rot) // 2
        .add_lobe(rot360 - exhaust_lobe_center + 2 * rot) // 3
        .add_lobe(rot360 - exhaust_lobe_center + 4 * rot) // 4
    _intake_cam_0
        .add_lobe(rot360 + intake_lobe_center + 0 * rot) // 1
        .add_lobe(rot360 + intake_lobe_center + 6 * rot) // 2
        .add_lobe(rot360 + intake_lobe_center + 2 * rot) // 3
        .add_lobe(rot360 + intake_lobe_center + 4 * rot) // 4

    _exhaust_cam_1
        .add_lobe(rot360 - exhaust_lobe_center + 1 * rot) // 5
        .add_lobe(rot360 - exhaust_lobe_center + 7 * rot) // 6
        .add_lobe(rot360 - exhaust_lobe_center + 3 * rot) // 7
        .add_lobe(rot360 - exhaust_lobe_center + 5 * rot) // 8
    _intake_cam_1
        .add_lobe(rot360 + intake_lobe_center + 1 * rot) // 5
        .add_lobe(rot360 + intake_lobe_center + 7 * rot) // 6
        .add_lobe(rot360 + intake_lobe_center + 3 * rot) // 7
        .add_lobe(rot360 + intake_lobe_center + 5 * rot) // 8
}

private node turbulence_to_flame_speed_ratio {
    alias output __out:
        function(5.0)
            .add_sample(0.0, 3.0)
            .add_sample(5.0, 1.5 * 5.0)
            .add_sample(10.0, 1.75 * 10.0)
            .add_sample(15.0, 2.0 * 15.0)
            .add_sample(20.0, 2.0 * 20.0)
            .add_sample(25.0, 2.0 * 25.0)
            .add_sample(30.0, 2.0 * 30.0)
            .add_sample(35.0, 2.0 * 35.0)
            .add_sample(40.0, 2.0 * 40.0)
            .add_sample(45.0, 2.0 * 45.0);
}

public node f136_v8 {
    alias output __out: engine;

    engine engine(
        name: "Ferrari F136",
        starter_torque: 200 * units.lb_ft,
        starter_speed: 200 * units.rpm,
        redline: 9000 * units.rpm,
        throttle_gamma: 2.0,
        fuel: fuel(
            max_burning_efficiency: 1.0,
            turbulence_to_flame_speed_ratio: turbulence_to_flame_speed_ratio()
        ),
        hf_gain: 0.01,
        noise: 1.0,
        jitter: 0.15,
        simulation_frequency: 10000
    )

    wires wires()

    label stroke(81 * units.mm)
    label bore(94 * units.mm)
    label rod_length(160 * units.mm)
    label rod_mass(50 * units.g)
    label compression_height(1.0 * units.inch)
    label crank_mass(60 * units.lb)
    label flywheel_mass(30 * units.lb)
    label flywheel_radius(8 * units.inch)

    label crank_moment(
        1.5 * disk_moment_of_inertia(mass: crank_mass, radius: stroke)
    )
    label flywheel_moment(
        disk_moment_of_inertia(mass: flywheel_mass, radius: flywheel_radius)
    )
    label other_moment( // Moment from cams, pulleys, etc [estimated]
        disk_moment_of_inertia(mass: 1 * units.kg, radius: 1.0 * units.cm)
    )

    label v_angle(90 * units.deg)
    crankshaft c0(
        throw: stroke / 2,
        flywheel_mass: flywheel_mass,
        mass: crank_mass,
        friction_torque: 20.0 * units.lb_ft,
        moment_of_inertia:
            crank_moment + flywheel_moment + other_moment,
        position_x: 0.0,
        position_y: 0.0,
        tdc: 90 * units.deg + (v_angle / 2.0)
    )

    // 1 5 3 7 4 8 2 6
    rod_journal rj0(angle: 0 * units.deg)
    rod_journal rj1(angle: 180 * units.deg)
    rod_journal rj2(angle: 180 * units.deg)
    rod_journal rj3(angle: 0 * units.deg)
    c0
        .add_rod_journal(rj0)
        .add_rod_journal(rj1)
        .add_rod_journal(rj2)
        .add_rod_journal(rj3)

    piston_parameters piston_params(
         // 414 - piston mass, 152 - pin weight
        mass: (100) * units.g,
        compression_height: compression_height,
        wrist_pin_position: 0.0,
        displacement: 0.0
    )

    connecting_rod_parameters cr_params(
        mass: rod_mass,
        moment_of_inertia: rod_moment_of_inertia(
            mass: rod_mass,
            length: rod_length
        ),
        center_of_mass: 0.0,
        length: rod_length
    )

    intake intake(
        plenum_volume: 1.325 * units.L,
        plenum_cross_section_area: 20.0 * units.cm2,
        intake_flow_rate: k_carb(700.0),
        runner_flow_rate: k_carb(100.0),
        runner_length: 12.0 * units.inch,
        idle_flow_rate: k_carb(0.0),
        idle_throttle_plate_position: 0.995,
        velocity_decay: 0.5
    )

    exhaust_system_parameters es_params(
        outlet_flow_rate: k_carb(1000.0),
        primary_tube_length: 29.0 * units.inch,
        primary_flow_rate: k_carb(600.0),
        velocity_decay: 0.5
    )

    exhaust_system exhaust0(
        es_params,
        audio_volume: 2.0 * 0.1,
        length: 100 * units.inch,
        impulse_response: ir_lib.mild_exhaust_0_reverb

    )
    exhaust_system exhaust1(
        es_params,
        audio_volume: 2.0 * 0.09,
        length: 100 * units.inch,
        impulse_response: ir_lib.mild_exhaust_0_reverb
    )

    cylinder_bank_parameters bank_params(
        bore: bore,
        deck_height: stroke / 2 + rod_length + compression_height
    )

    label spacing(5 * units.inch)

    cylinder_bank b0(bank_params, angle: v_angle / 2.0)
    cylinder_bank b1(bank_params, angle: -v_angle / 2.0)
    b0
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.0)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj0,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire1,
            sound_attenuation: 0.9,
            primary_length: 2 * units.cm
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.0)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj1,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire2,
            sound_attenuation: 0.8,
            primary_length: 1 * units.cm
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.0)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj2,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire3,
            sound_attenuation: 1.1,
            primary_length: 3 * units.cm
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.0)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj3,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire4,
            sound_attenuation: 1.0,
            primary_length: 5 * units.cm
        )
        .set_cylinder_head(
            f136_head(
                intake_camshaft: camshaft.intake_cam_0,
                exhaust_camshaft: camshaft.exhaust_cam_0,
                flip_display: true,
                flow_attenuation: 1.0)
        )
    b1
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.0)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj0,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire5,
            sound_attenuation: 1.0,
            primary_length: 1 * units.cm
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.0)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj1,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire6,
            sound_attenuation: 0.8,
            primary_length: 5 * units.cm
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.0)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj2,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire7,
            sound_attenuation: 0.9,
            primary_length: 7 * units.cm
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.0)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj3,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire8,
            sound_attenuation: 0.7,
            primary_length: 0 * units.cm
        )
        .set_cylinder_head(
            f136_head(
                intake_camshaft: camshaft.intake_cam_1,
                exhaust_camshaft: camshaft.exhaust_cam_1,
                flow_attenuation: 1.0)
        )

    engine
        .add_cylinder_bank(b0)
        .add_cylinder_bank(b1)

    engine.add_crankshaft(c0)

    harmonic_cam_lobe intake_lobe(
        duration_at_50_thou: 230 * units.deg,
        gamma: 0.9,
        lift: 551 * units.thou,
        steps: 256
    )

    harmonic_cam_lobe exhaust_lobe(
        duration_at_50_thou: 230 * units.deg,
        gamma: 0.9,
        lift: 551 * units.thou,
        steps: 256
    )

    f136_camshaft camshaft(
        lobe_profile: "N/A",

        intake_lobe_profile: intake_lobe,
        exhaust_lobe_profile: exhaust_lobe,
        intake_lobe_center: 116 * units.deg,
        exhaust_lobe_center: 116 * units.deg,
        base_radius: 1.0 * units.inch
    )

    function timing_curve(1000 * units.rpm)
    timing_curve
        .add_sample(0000 * units.rpm, 12 * units.deg)
        .add_sample(1000 * units.rpm, 12 * units.deg)
        .add_sample(2000 * units.rpm, 20 * units.deg)
        .add_sample(3000 * units.rpm, 30 * units.deg)
        .add_sample(4000 * units.rpm, 40 * units.deg)
        .add_sample(5000 * units.rpm, 40 * units.deg)
        .add_sample(6000 * units.rpm, 40 * units.deg)
        .add_sample(7000 * units.rpm, 40 * units.deg)
        .add_sample(8000 * units.rpm, 40 * units.deg)

    ignition_module ignition_module(
        timing_curve: timing_curve,
        rev_limit: 9300 * units.rpm,
        limiter_duration: 0.1)
    ignition_module
            .connect_wire(wires.wire1,  0 * 90 * units.deg)
            .connect_wire(wires.wire5,  1 * 90 * units.deg)
            .connect_wire(wires.wire3,  2 * 90 * units.deg)
            .connect_wire(wires.wire7,  3 * 90 * units.deg)
            .connect_wire(wires.wire4,  4 * 90 * units.deg)
            .connect_wire(wires.wire8,  5 * 90 * units.deg)
            .connect_wire(wires.wire2,  6 * 90 * units.deg)
            .connect_wire(wires.wire6,  7 * 90 * units.deg)

    engine.add_ignition_module(ignition_module)
}

private node mustang_vehicle {
    alias output __out:
        vehicle(
            mass: 1614 * units.kg,
            drag_coefficient: 0.3,
            cross_sectional_area: (72 * units.inch) * (50 * units.inch),
            diff_ratio: 3.42,
            tire_radius: 10 * units.inch,
            rolling_resistance: 200 * units.N
        );
}

private node mustang_transmission {
    alias output __out:
        transmission(
            max_clutch_torque: 500 * units.lb_ft
        )
        .add_gear(3.23)
        .add_gear(2.19)
        .add_gear(1.61)
        .add_gear(1.23)
        .add_gear(0.97)
        .add_gear(0.8);
}

public node main {
    set_engine(f136_v8())
    set_vehicle(mustang_vehicle())
    set_transmission(mustang_transmission())
}
`,_=`import "engine_sim.mr"

import "radial.mr"

units units()
constants constants()
impulse_response_library ir_lib()

private node wires {
    output wire1: ignition_wire();
    output wire2: ignition_wire();
    output wire3: ignition_wire();
    output wire4: ignition_wire();
    output wire5: ignition_wire();
    output wire6: ignition_wire();
    output wire7: ignition_wire();
    output wire8: ignition_wire();
    output wire9: ignition_wire();
}

label cycle(2 * 360 * units.deg)
public node radial_9_distributor {
    input wires;
    input timing_curve;
    input rev_limit: 5500 * units.rpm;
    alias output __out:
        ignition_module(
            timing_curve: timing_curve,
            rev_limit: rev_limit,
            limiter_duration: 0.2
        )
            .connect_wire(wires.wire1, (0 / 9.0) * cycle)
            .connect_wire(wires.wire3, (1 / 9.0) * cycle)
            .connect_wire(wires.wire5, (2 / 9.0) * cycle)
            .connect_wire(wires.wire7, (3 / 9.0) * cycle)
            .connect_wire(wires.wire9, (4 / 9.0) * cycle)
            .connect_wire(wires.wire2, (5 / 9.0) * cycle)
            .connect_wire(wires.wire4, (6 / 9.0) * cycle)
            .connect_wire(wires.wire6, (7 / 9.0) * cycle)
            .connect_wire(wires.wire8, (8 / 9.0) * cycle);
}

public node radial_9 {
    alias output __out: engine;

    engine engine(
        name: "Radial 9",
        starter_torque: 80 * units.lb_ft,
        starter_speed: 400 * units.rpm,
        redline: 3000 * units.rpm,
        fuel: fuel(
            //max_turbulence_effect: 0.5,
            //max_burning_efficiency: 1.0
        ),
        simulation_frequency: 7500
    )

    wires wires()

    label slave_throw(3.5 * units.inch)
    label stroke(5.5 * units.inch)
    label bore(5 * units.inch)
    label rod_length(16 * units.inch)
    label compression_height(1.0 * units.inch)
    label rod_mass(535 * units.g)
    label crank_mass(20.39 * units.kg)
    label flywheel_mass(50 * units.kg)
    label flywheel_radius(12 * units.inch)

    label crank_moment(
        disk_moment_of_inertia(mass: crank_mass, radius: stroke / 2)
    )
    label flywheel_moment(
        disk_moment_of_inertia(mass: flywheel_mass, radius: flywheel_radius)
    )
    label other_moment( // Moment from cams, pulleys, etc [estimated]
        disk_moment_of_inertia(mass: 10 * units.kg, radius: 2.0 * units.cm)
    )

    crankshaft c0(
        throw: stroke / 2,
        flywheel_mass: 10 * units.lb,
        mass: 10 * units.lb,
        friction_torque: 10.0 * units.lb_ft,
        moment_of_inertia:
            crank_moment + flywheel_moment + other_moment,
        position_x: 0.0,
        position_y: 0.0,
        tdc: (90 - 0.5 * 45) * units.deg
    )

    rod_journal rj0(angle: 0.0)
    c0
        .add_rod_journal(rj0)

    piston_parameters piston_params(
        mass: 10 * units.g,
        compression_height: compression_height,
        wrist_pin_position: 0.0,
        displacement: 0.0
    )

    connecting_rod_parameters cr_params(
        mass: 100.0 * units.g,
        moment_of_inertia: 0.0015884918028487504,
        center_of_mass: 0.0,
        length: rod_length - slave_throw
    )

    intake intake(
        plenum_volume: 10.5 * units.L,
        plenum_cross_section_area: 10.0 * units.cm2,
        intake_flow_rate: k_carb(1000.0),
        idle_flow_rate: k_carb(0.0),
        idle_throttle_plate_position: 0.993,
        throttle_gamma: 1.0,
        velocity_decay: 1.0
    )

    exhaust_system_parameters es_params(
        outlet_flow_rate: k_carb(2000.0),
        primary_tube_length: 70.0 * units.inch,
        primary_flow_rate: k_carb(1000.0),
        velocity_decay: 0.75,
        length: 100 * units.inch
    )

    exhaust_system exhaust0(
        es_params,
        audio_volume: 1.0,
        impulse_response: ir_lib.mild_exhaust_0_reverb
    )

    exhaust_system exhaust1(
        es_params,
        audio_volume: 1.0,
        impulse_response: ir_lib.mild_exhaust_0_reverb
    )

    cylinder_bank_parameters bank_params(
        bore: bore,
        deck_height: stroke / 2 + rod_length + compression_height
    )

    connecting_rod master(
        connecting_rod_parameters(
            cr_params,
            slave_throw: slave_throw,
            length: rod_length
        )
    )

    rod_journal sj0(angle: (0 / 9.0) * 360 * units.deg)
    rod_journal sj1(angle: (1 / 9.0) * 360 * units.deg)
    rod_journal sj2(angle: (2 / 9.0) * 360 * units.deg)
    rod_journal sj3(angle: (3 / 9.0) * 360 * units.deg)
    rod_journal sj4(angle: (4 / 9.0) * 360 * units.deg)
    rod_journal sj5(angle: (5 / 9.0) * 360 * units.deg)
    rod_journal sj6(angle: (6 / 9.0) * 360 * units.deg)
    rod_journal sj7(angle: (7 / 9.0) * 360 * units.deg)
    rod_journal sj8(angle: (8 / 9.0) * 360 * units.deg)
    master
        .add_slave_journal(sj0)
        .add_slave_journal(sj1)
        .add_slave_journal(sj2)
        .add_slave_journal(sj3)
        .add_slave_journal(sj4)
        .add_slave_journal(sj5)
        .add_slave_journal(sj6)
        .add_slave_journal(sj7)
        .add_slave_journal(sj8)

    label spacing(10 * units.inch)

    cylinder_bank b0(bank_params, angle: (0 / 9.0) * 360 * units.deg)
    b0
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.2)),
            connecting_rod: master,
            rod_journal: rj0,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire1,
            primary_length: 6.11 * units.foot
        )

    cylinder_bank b1(bank_params, angle: (1 / 9.0) * 360 * units.deg)
    b1
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.03)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: sj1,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire9,
            primary_length: 7.46 * units.foot
        )

    cylinder_bank b2(bank_params, angle: (2 / 9.0) * 360 * units.deg)
    b2
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.1)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: sj2,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire8,
            primary_length: 8.31 * units.foot
        )

    cylinder_bank b3(bank_params, angle: (3 / 9.0) * 360 * units.deg)
    b3
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.1)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: sj3,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire7,
            primary_length: 8.45 * units.foot
        )
    cylinder_bank b4(bank_params, angle: (4 / 9.0) * 360 * units.deg)
    b4
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.5)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: sj4,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire6,
            primary_length: 7.84 * units.foot
        )
    cylinder_bank b5(bank_params, angle: (5 / 9.0) * 360 * units.deg)
    b5
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.5)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: sj5,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire5,
            primary_length: 6.63 * units.foot
        )
    cylinder_bank b6(bank_params, angle: (6 / 9.0) * 360 * units.deg)
    b6
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.5)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: sj6,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire4,
            primary_length: 5.2 * units.foot
        )
    cylinder_bank b7(bank_params, angle: (7 / 9.0) * 360 * units.deg)
    b7
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.5)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: sj7,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire3,
            primary_length: 4.33 * units.foot
        )
    cylinder_bank b8(bank_params, angle: (8 / 9.0) * 360 * units.deg)
    b8
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.5)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: sj8,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire2,
            primary_length: 4.77 * units.foot
        )

    engine
        .add_cylinder_bank(b0)
        .add_cylinder_bank(b1)
        .add_cylinder_bank(b2)
        .add_cylinder_bank(b3)
        .add_cylinder_bank(b4)
        .add_cylinder_bank(b5)
        .add_cylinder_bank(b6)
        .add_cylinder_bank(b7)
        .add_cylinder_bank(b8)

    engine.add_crankshaft(c0)

    harmonic_cam_lobe lobe(
        duration_at_50_thou: 260 * units.deg,
        gamma: 0.9,
        lift: 800 * units.thou,
        steps: 100
    )

    b0.set_cylinder_head (
        radial_head(
            offset: 0 / 9.0,
            lobe_profile: lobe
        )
    )

    b1.set_cylinder_head (
        radial_head(
            offset: 4 / 9.0,
            lobe_profile: lobe
        )
    )

    b2.set_cylinder_head (
        radial_head(
            offset: 8 / 9.0,
            lobe_profile: lobe
        )
    )

    b3.set_cylinder_head (
        radial_head(
            offset: 3 / 9.0,
            lobe_profile: lobe
        )
    )

    b4.set_cylinder_head (
        radial_head(
            offset: 7 / 9.0,
            lobe_profile: lobe
        )
    )

    b5.set_cylinder_head (
        radial_head(
            offset: 2 / 9.0,
            lobe_profile: lobe
        )
    )

    b6.set_cylinder_head (
        radial_head(
            offset: 6 / 9.0,
            lobe_profile: lobe
        )
    )

    b7.set_cylinder_head (
        radial_head(
            offset: 1 / 9.0,
            lobe_profile: lobe
        )
    )

    b8.set_cylinder_head (
        radial_head(
            offset: 5 / 9.0,
            lobe_profile: lobe
        )
    )

    function timing_curve(1000 * units.rpm)
    timing_curve
        .add_sample(0000 * units.rpm, 18 * units.deg)
        .add_sample(1000 * units.rpm, 18 * units.deg)
        .add_sample(2000 * units.rpm, 30 * units.deg)
        .add_sample(3000 * units.rpm, 40 * units.deg)
        .add_sample(4000 * units.rpm, 40 * units.deg)

    engine.add_ignition_module(
        radial_9_distributor(
            wires: wires,
            timing_curve: timing_curve,
            rev_limit: 3500 * units.rpm
        ))
}

label car_mass(2700 * units.lb)
private node random_car {
    alias output __out:
        vehicle(
            mass: car_mass,
            drag_coefficient: 0.3,
            cross_sectional_area: (72 * units.inch) * (56 * units.inch),
            diff_ratio: 3.9,
            tire_radius: 10 * units.inch,
            rolling_resistance: 10000
        );
}

private node random_transmission {
    alias output __out:
        transmission(
            max_clutch_torque: 2000 * units.lb_ft
        )
        .add_gear(0.01);
}

public node main {
    set_engine(radial_9())
    set_vehicle(random_car())
    set_transmission(random_transmission())
}
`,v=`import "engine_sim.mr"

units units()
constants constants()
impulse_response_library ir_lib()
label cycle(2 * 360 * units.deg)

private node wires {
    output wire1: ignition_wire();
    output wire2: ignition_wire();
    output wire3: ignition_wire();
    output wire4: ignition_wire();
    output wire5: ignition_wire();
    output wire6: ignition_wire();
    output wire7: ignition_wire();
    output wire8: ignition_wire();
    output wire9: ignition_wire();
    output wire10: ignition_wire();
}

private node v10_72_head {
    input intake_camshaft;
    input exhaust_camshaft;
    input chamber_volume: 1.5 * 25 * units.cc;
    input intake_runner_volume: 149.6 * units.cc;
    input intake_runner_cross_section_area: 1.75 * units.inch * 1.75 * units.inch;
    input exhaust_runner_volume: 50.0 * units.cc;
    input exhaust_runner_cross_section_area: 2.5 * units.inch * 2.5 * units.inch;

    input flow_attenuation: 1.0;
    input lift_scale: 1.0;
    input flip_display: false;
    alias output __out: head;

    function intake_flow(50 * units.thou)
    intake_flow
        .add_flow_sample(0 * lift_scale, 0 * flow_attenuation)
        .add_flow_sample(50 * lift_scale, 58 * flow_attenuation)
        .add_flow_sample(100 * lift_scale, 103 * flow_attenuation)
        .add_flow_sample(150 * lift_scale, 156 * flow_attenuation)
        .add_flow_sample(200 * lift_scale, 214 * flow_attenuation)
        .add_flow_sample(250 * lift_scale, 249 * flow_attenuation)
        .add_flow_sample(300 * lift_scale, 268 * flow_attenuation)
        .add_flow_sample(350 * lift_scale, 280 * flow_attenuation)
        .add_flow_sample(400 * lift_scale, 280 * flow_attenuation)
        .add_flow_sample(450 * lift_scale, 281 * flow_attenuation)

    function exhaust_flow(50 * units.thou)
    exhaust_flow
        .add_flow_sample(0 * lift_scale, 0 * flow_attenuation)
        .add_flow_sample(50 * lift_scale, 37 * flow_attenuation)
        .add_flow_sample(100 * lift_scale, 72 * flow_attenuation)
        .add_flow_sample(150 * lift_scale, 113 * flow_attenuation)
        .add_flow_sample(200 * lift_scale, 160 * flow_attenuation)
        .add_flow_sample(250 * lift_scale, 196 * flow_attenuation)
        .add_flow_sample(300 * lift_scale, 222 * flow_attenuation)
        .add_flow_sample(350 * lift_scale, 235 * flow_attenuation)
        .add_flow_sample(400 * lift_scale, 245 * flow_attenuation)
        .add_flow_sample(450 * lift_scale, 246 * flow_attenuation)

    generic_cylinder_head head(
        chamber_volume: chamber_volume,
        intake_runner_volume: intake_runner_volume,
        intake_runner_cross_section_area: intake_runner_cross_section_area,
        exhaust_runner_volume: exhaust_runner_volume,
        exhaust_runner_cross_section_area: exhaust_runner_cross_section_area,

        intake_port_flow: intake_flow,
        exhaust_port_flow: exhaust_flow,
        valvetrain: standard_valvetrain(
            intake_camshaft: intake_camshaft,
            exhaust_camshaft: exhaust_camshaft
        ),
        flip_display: flip_display
    )
}

private node v10_72_camshaft {
    input lobe_profile;
    input intake_lobe_profile: lobe_profile;
    input exhaust_lobe_profile: lobe_profile;
    input lobe_separation: 114 * units.deg;
    input intake_lobe_center: lobe_separation;
    input exhaust_lobe_center: lobe_separation;  
    input advance: 0 * units.deg; 
    input base_radius: 0.5 * units.inch;

    output intake_cam_0: _intake_cam_0;
    output exhaust_cam_0: _exhaust_cam_0;

    output intake_cam_1: _intake_cam_1;
    output exhaust_cam_1: _exhaust_cam_1;

    camshaft_parameters params (
        advance: advance,
        base_radius: base_radius
    )

    camshaft _intake_cam_0(params, lobe_profile: intake_lobe_profile)
    camshaft _exhaust_cam_0(params, lobe_profile: exhaust_lobe_profile)
    camshaft _intake_cam_1(params, lobe_profile: intake_lobe_profile)
    camshaft _exhaust_cam_1(params, lobe_profile: exhaust_lobe_profile)

    label rot(72 * units.deg)
    label rot360(360 * units.deg)

    // 1 2 3 4 7 8 9 10 5 6
    _exhaust_cam_0
        .add_lobe(rot360 - exhaust_lobe_center + 0 * rot) // 1
        .add_lobe(rot360 - exhaust_lobe_center + 2 * rot) // 3
        .add_lobe(rot360 - exhaust_lobe_center + 8 * rot) // 5
        .add_lobe(rot360 - exhaust_lobe_center + 4 * rot) // 7
        .add_lobe(rot360 - exhaust_lobe_center + 6 * rot) // 9
    _intake_cam_0
        .add_lobe(rot360 + intake_lobe_center + 0 * rot) // 1
        .add_lobe(rot360 + intake_lobe_center + 2 * rot) // 3
        .add_lobe(rot360 + intake_lobe_center + 8 * rot) // 5
        .add_lobe(rot360 + intake_lobe_center + 4 * rot) // 7
        .add_lobe(rot360 + intake_lobe_center + 6 * rot) // 9

    _exhaust_cam_1
        .add_lobe(rot360 - exhaust_lobe_center + 1 * rot) // 2
        .add_lobe(rot360 - exhaust_lobe_center + 3 * rot) // 4
        .add_lobe(rot360 - exhaust_lobe_center + 9 * rot) // 6
        .add_lobe(rot360 - exhaust_lobe_center + 5 * rot) // 8
        .add_lobe(rot360 - exhaust_lobe_center + 7 * rot) // 10
    _intake_cam_1
        .add_lobe(rot360 + intake_lobe_center + 1 * rot) // 2
        .add_lobe(rot360 + intake_lobe_center + 3 * rot) // 4
        .add_lobe(rot360 + intake_lobe_center + 9 * rot) // 6
        .add_lobe(rot360 + intake_lobe_center + 5 * rot) // 8
        .add_lobe(rot360 + intake_lobe_center + 7 * rot) // 10
}

public node lr_gue_v10 {
    alias output __out: engine;

    engine engine(
        name: "1LR-GUE [V10]",
        starter_torque: 100 * units.lb_ft,
        starter_speed: 200 * units.rpm,
        redline: 9000 * units.rpm,
        throttle_gamma: 2.0,
        fuel: fuel(
            max_turbulence_effect: 10.0,
            max_dilution_effect: 20.0,
            burning_efficiency_randomness: 0.25,
            max_burning_efficiency: 1.0
        ),
        hf_gain: 0.01,
        noise: 1.0,
        jitter: 0.1,
        simulation_frequency: 6500
    )

    wires wires()

    label stroke(79 * units.mm)
    label bore(88 * units.mm)
    label rod_length(130 * units.mm)
    label rod_mass(50 * units.g)
    label compression_height(1.0 * units.inch)
    label crank_mass(40 * units.lb)
    label flywheel_mass(30 * units.lb)
    label flywheel_radius(6.5 * units.inch)

    label crank_moment(
        disk_moment_of_inertia(mass: crank_mass, radius: stroke)
    )
    label flywheel_moment(
        disk_moment_of_inertia(mass: flywheel_mass, radius: flywheel_radius)
    )
    label other_moment( // Moment from cams, pulleys, etc [estimated]
        disk_moment_of_inertia(mass: 1 * units.kg, radius: 1.0 * units.cm)
    )

    label v_angle(72 * units.deg)
    crankshaft c0(
        throw: stroke / 2,
        flywheel_mass: flywheel_mass,
        mass: crank_mass,
        friction_torque: 0.0 * units.lb_ft,
        moment_of_inertia:
            crank_moment + flywheel_moment + other_moment,
        position_x: 0.0,
        position_y: 0.0,
        tdc: 90 * units.deg + (v_angle / 2.0)
    )

    // 72 degrees
    rod_journal rj0(angle: 0 * v_angle)
    rod_journal rj1(angle: 2 * v_angle)
    rod_journal rj2(angle: 3 * v_angle)
    rod_journal rj3(angle: 4 * v_angle)
    rod_journal rj4(angle: 1 * v_angle)
    c0
        .add_rod_journal(rj0)
        .add_rod_journal(rj1)
        .add_rod_journal(rj2)
        .add_rod_journal(rj3)
        .add_rod_journal(rj4)

    piston_parameters piston_params(
        mass: (100) * units.g, // 414 - piston mass, 152 - pin weight
        compression_height: compression_height,
        wrist_pin_position: 0.0,
        displacement: 0.0
    )

    connecting_rod_parameters cr_params(
        mass: rod_mass,
        moment_of_inertia: rod_moment_of_inertia(
            mass: rod_mass,
            length: rod_length
        ),
        center_of_mass: 0.0,
        length: rod_length
    )

    intake intake(
        plenum_volume: 1.325 * units.L,
        plenum_cross_section_area: 20.0 * units.cm2,
        intake_flow_rate: k_carb(1000.0),
        runner_flow_rate: k_carb(200.0),
        runner_length: 4.0 * units.inch,
        idle_flow_rate: k_carb(0.0),
        idle_throttle_plate_position: 0.998,
        velocity_decay: 0.5
    )

    exhaust_system_parameters es_params(
        outlet_flow_rate: k_carb(2000.0),
        primary_tube_length: 50.0 * units.inch,
        primary_flow_rate: k_carb(1000.0),
        velocity_decay: 1.0
    )

    exhaust_system exhaust0(
        es_params,
        audio_volume: 2.0,
        length: 100 * units.inch,
        impulse_response: ir_lib.mild_exhaust_0_reverb
    )
    exhaust_system exhaust1(
        es_params,
        audio_volume: 2.0,
        length: 100.5 * units.inch,
        impulse_response: ir_lib.mild_exhaust_0_reverb
    )

    cylinder_bank_parameters bank_params(
        bore: bore,
        deck_height: stroke / 2 + rod_length + compression_height
    )

    cylinder_bank b0(bank_params, angle: v_angle / 2.0)
    cylinder_bank b1(bank_params, angle: -v_angle / 2.0)
    b0
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.0)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj0,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire1,
            sound_attenuation: 0.8,
            primary_length: 5 * units.cm
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.0)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj1,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire3,
            sound_attenuation: 1.0,
            primary_length: 4 * units.cm
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.0)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj2,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire5,
            sound_attenuation: 1.1,
            primary_length: 3 * units.cm
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.0)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj3,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire7,
            sound_attenuation: 0.9,
            primary_length: 2 * units.cm
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.0)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj4,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire9,
            sound_attenuation: 0.7,
            primary_length: 1 * units.cm
        )
        .set_cylinder_head(
            v10_72_head(
                intake_camshaft: camshaft.intake_cam_0,
                exhaust_camshaft: camshaft.exhaust_cam_0,
                flip_display: true,
                flow_attenuation: 1.5)
        )
    b1
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.0)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj0,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire2,
            sound_attenuation: 0.7,
            primary_length: 5 * units.cm
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.0)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj1,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire4,
            sound_attenuation: 0.8,
            primary_length: 4 * units.cm
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.0)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj2,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire6,
            primary_length: 3 * units.cm
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.0)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj3,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire8,
            sound_attenuation: 1.1,
            primary_length: 2 * units.cm
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.0)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj4,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire10,
            sound_attenuation: 0.7,
            primary_length: 1 * units.cm
        )
        .set_cylinder_head(
            v10_72_head(
                intake_camshaft: camshaft.intake_cam_1,
                exhaust_camshaft: camshaft.exhaust_cam_1,
                flow_attenuation: 1.5)
        )

    engine
        .add_cylinder_bank(b0)
        .add_cylinder_bank(b1)

    engine.add_crankshaft(c0)

    harmonic_cam_lobe intake_lobe(
        duration_at_50_thou: 230 * units.deg,
        gamma: 1.1,
        lift: 15.95 * units.mm,
        steps: 100
    )

    harmonic_cam_lobe exhaust_lobe(
        duration_at_50_thou: 230 * units.deg,
        gamma: 1.1,
        lift: 15.95 * units.mm,
        steps: 100
    )

    v10_72_camshaft camshaft(
        lobe_profile: "N/A",

        intake_lobe_profile: intake_lobe,
        exhaust_lobe_profile: exhaust_lobe,
        intake_lobe_center: 90 * units.deg,
        exhaust_lobe_center: 112 * units.deg,
        base_radius: 0.9 * units.inch
    )

    function timing_curve(4000 * units.rpm)
    timing_curve
        .add_sample(0000 * units.rpm, 12 * units.deg)
        .add_sample(4000 * units.rpm, 40 * units.deg)
        .add_sample(8000 * units.rpm, 40 * units.deg)
        .add_sample(12000 * units.rpm, 40 * units.deg)
        .add_sample(14000 * units.rpm, 40 * units.deg)
        .add_sample(18000 * units.rpm, 40 * units.deg)

    ignition_module ignition_module(
        timing_curve: timing_curve,
        rev_limit: 9500 * units.rpm,
        limiter_duration: 0.1)
    ignition_module
            .connect_wire(wires.wire1,  0 * 72 * units.deg)
            .connect_wire(wires.wire2,  1 * 72 * units.deg)
            .connect_wire(wires.wire3,  2 * 72 * units.deg)
            .connect_wire(wires.wire4,  3 * 72 * units.deg)
            .connect_wire(wires.wire7,  4 * 72 * units.deg)
            .connect_wire(wires.wire8,  5 * 72 * units.deg)
            .connect_wire(wires.wire9,  6 * 72 * units.deg)
            .connect_wire(wires.wire10, 7 * 72 * units.deg)
            .connect_wire(wires.wire5,  8 * 72 * units.deg)
            .connect_wire(wires.wire6,  9 * 72 * units.deg)

    engine.add_ignition_module(ignition_module)
}

private node lfa_vehicle {
    alias output __out:
        vehicle(
            mass: 1614 * units.kg,
            drag_coefficient: 0.3,
            cross_sectional_area: (72 * units.inch) * (50 * units.inch),
            diff_ratio: 3.42,
            tire_radius: 10 * units.inch,
            rolling_resistance: 200 * units.N
        );
}

private node lfa_transmission {
    alias output __out:
        transmission(
            max_clutch_torque: 500 * units.lb_ft
        )
        .add_gear(3.23)
        .add_gear(2.19)
        .add_gear(1.61)
        .add_gear(1.23)
        .add_gear(0.97)
        .add_gear(0.8);
}

public node main {
    set_engine(lr_gue_v10())
    set_vehicle(lfa_vehicle())
    set_transmission(lfa_transmission())
}
`,y=`import "engine_sim.mr"

units units()
constants constants()
impulse_response_library ir_lib()
label cycle(2 * 360 * units.deg)

private node wires {
    output wire1a: ignition_wire();
    output wire2a: ignition_wire();
    output wire3a: ignition_wire();
    output wire4a: ignition_wire();
    output wire5a: ignition_wire();
    output wire6a: ignition_wire();
    output wire1b: ignition_wire();
    output wire2b: ignition_wire();
    output wire3b: ignition_wire();
    output wire4b: ignition_wire();
    output wire5b: ignition_wire();
    output wire6b: ignition_wire();
}

private node v12_60_head {
    input intake_camshaft;
    input exhaust_camshaft;
    input chamber_volume: 450 * units.cc;
    input intake_runner_volume: 149.6 * units.cc;
    input intake_runner_cross_section_area: 2.0 * units.inch * 2.0 * units.inch;
    input exhaust_runner_volume: 50.0 * units.cc;
    input exhaust_runner_cross_section_area: 5.0 * units.inch * 3.0 * units.inch;

    input flow_attenuation: 1.0;
    input lift_scale: 1.0;
    input flip_display: false;
    alias output __out: head;

    function intake_flow(50 * units.thou)
    intake_flow
        .add_flow_sample(0 * lift_scale, 0 * flow_attenuation)
        .add_flow_sample(50 * lift_scale, 58 * flow_attenuation)
        .add_flow_sample(100 * lift_scale, 103 * flow_attenuation)
        .add_flow_sample(150 * lift_scale, 156 * flow_attenuation)
        .add_flow_sample(200 * lift_scale, 214 * flow_attenuation)
        .add_flow_sample(250 * lift_scale, 249 * flow_attenuation)
        .add_flow_sample(300 * lift_scale, 268 * flow_attenuation)
        .add_flow_sample(350 * lift_scale, 280 * flow_attenuation)
        .add_flow_sample(400 * lift_scale, 280 * flow_attenuation)
        .add_flow_sample(450 * lift_scale, 281 * flow_attenuation)

    function exhaust_flow(50 * units.thou)
    exhaust_flow
        .add_flow_sample(0 * lift_scale, 0 * flow_attenuation)
        .add_flow_sample(50 * lift_scale, 37 * flow_attenuation)
        .add_flow_sample(100 * lift_scale, 72 * flow_attenuation)
        .add_flow_sample(150 * lift_scale, 113 * flow_attenuation)
        .add_flow_sample(200 * lift_scale, 160 * flow_attenuation)
        .add_flow_sample(250 * lift_scale, 196 * flow_attenuation)
        .add_flow_sample(300 * lift_scale, 222 * flow_attenuation)
        .add_flow_sample(350 * lift_scale, 235 * flow_attenuation)
        .add_flow_sample(400 * lift_scale, 245 * flow_attenuation)
        .add_flow_sample(450 * lift_scale, 246 * flow_attenuation)

    generic_cylinder_head head(
        chamber_volume: chamber_volume,
        intake_runner_volume: intake_runner_volume,
        intake_runner_cross_section_area: intake_runner_cross_section_area,
        exhaust_runner_volume: exhaust_runner_volume,
        exhaust_runner_cross_section_area: exhaust_runner_cross_section_area,

        intake_port_flow: intake_flow,
        exhaust_port_flow: exhaust_flow,
        valvetrain: standard_valvetrain(
            intake_camshaft: intake_camshaft,
            exhaust_camshaft: exhaust_camshaft
        ),
        flip_display: flip_display
    )
}

private node v12_60_camshaft {
    input lobe_profile;
    input intake_lobe_profile: lobe_profile;
    input exhaust_lobe_profile: lobe_profile;
    input lobe_separation: 114 * units.deg;
    input intake_lobe_center: lobe_separation;
    input exhaust_lobe_center: lobe_separation;  
    input advance: 0 * units.deg; 
    input base_radius: 0.5 * units.inch;

    output intake_cam_0: _intake_cam_0;
    output exhaust_cam_0: _exhaust_cam_0;

    output intake_cam_1: _intake_cam_1;
    output exhaust_cam_1: _exhaust_cam_1;

    camshaft_parameters params (
        advance: advance,
        base_radius: base_radius
    )

    camshaft _intake_cam_0(params, lobe_profile: intake_lobe_profile)
    camshaft _exhaust_cam_0(params, lobe_profile: exhaust_lobe_profile)
    camshaft _intake_cam_1(params, lobe_profile: intake_lobe_profile)
    camshaft _exhaust_cam_1(params, lobe_profile: exhaust_lobe_profile)

    label rot180(180 * units.deg)
    label rot360(360 * units.deg)

    // 1a 6b 4a 3b 2a 5b 6a 1b 3a 4b 5a 2b
    _exhaust_cam_0
        .add_lobe(rot360 - exhaust_lobe_center + 0 * units.deg)
        .add_lobe(rot360 - exhaust_lobe_center + 240 * units.deg)
        .add_lobe(rot360 - exhaust_lobe_center + 480 * units.deg)
        .add_lobe(rot360 - exhaust_lobe_center + 120 * units.deg)
        .add_lobe(rot360 - exhaust_lobe_center + 600 * units.deg)
        .add_lobe(rot360 - exhaust_lobe_center + 360 * units.deg)
    _intake_cam_0
        .add_lobe(rot360 + intake_lobe_center + 0 * units.deg)
        .add_lobe(rot360 + intake_lobe_center + 240 * units.deg)
        .add_lobe(rot360 + intake_lobe_center + 480 * units.deg)
        .add_lobe(rot360 + intake_lobe_center + 120 * units.deg)
        .add_lobe(rot360 + intake_lobe_center + 600 * units.deg)
        .add_lobe(rot360 + intake_lobe_center + 360 * units.deg)

    _exhaust_cam_1
        .add_lobe(rot360 - exhaust_lobe_center + (360 + 60) * units.deg)
        .add_lobe(rot360 - exhaust_lobe_center + (600 + 60) * units.deg)
        .add_lobe(rot360 - exhaust_lobe_center + (120 + 60) * units.deg)
        .add_lobe(rot360 - exhaust_lobe_center + (480 + 60) * units.deg)
        .add_lobe(rot360 - exhaust_lobe_center + (240 + 60) * units.deg)
        .add_lobe(rot360 - exhaust_lobe_center + (0 + 60) * units.deg)
    _intake_cam_1
        .add_lobe(rot360 + intake_lobe_center + (360 + 60) * units.deg)
        .add_lobe(rot360 + intake_lobe_center + (600 + 60) * units.deg)
        .add_lobe(rot360 + intake_lobe_center + (120 + 60) * units.deg)
        .add_lobe(rot360 + intake_lobe_center + (480 + 60) * units.deg)
        .add_lobe(rot360 + intake_lobe_center + (240 + 60) * units.deg)
        .add_lobe(rot360 + intake_lobe_center + (0 + 60) * units.deg)
}

public node merlin_v12 {
    alias output __out: engine;

    engine engine(
        name: "Merlin V-1650-9 [V12] (NA)",
        starter_torque: 190 * units.lb_ft,
        starter_speed: 200 * units.rpm,
        redline: 3000 * units.rpm,
        fuel: fuel(
            max_turbulence_effect: 10.0,
            max_dilution_effect: 5.0,
            burning_efficiency_randomness: 0.1,
            max_burning_efficiency: 1.0
        ),
        throttle_gamma: 2.0,
        simulation_frequency: 7000,
        hf_gain: 0.004,
        noise: 0.35,
        jitter: 0.229
    )

    wires wires()

    label stroke(6 * units.inch)
    label bore(5.4 * units.inch)
    label rod_length(14 * units.inch)
    label rod_mass(2000 * units.g)
    label compression_height(1.0 * units.inch)
    label crank_mass(400 * units.lb)
    label flywheel_mass(200 * units.lb)
    label flywheel_radius(12 * units.inch)

    label crank_moment(
        disk_moment_of_inertia(mass: crank_mass, radius: stroke)
    )
    label flywheel_moment(
        disk_moment_of_inertia(mass: flywheel_mass, radius: flywheel_radius)
    )
    label other_moment( // Moment from cams, pulleys, etc [estimated]
        disk_moment_of_inertia(mass: 1 * units.kg, radius: 1.0 * units.cm)
    )

    crankshaft c0(
        throw: stroke / 2,
        flywheel_mass: flywheel_mass,
        mass: crank_mass,
        friction_torque: 50.0 * units.lb_ft,
        moment_of_inertia:
            crank_moment + flywheel_moment + other_moment,
        position_x: 0.0,
        position_y: 0.0,
        tdc: (90 + 30) * units.deg
    )

    rod_journal rj0(angle: 0 * units.deg)
    rod_journal rj1(angle: 240 * units.deg)
    rod_journal rj2(angle: 120 * units.deg)
    rod_journal rj3(angle: 120 * units.deg)
    rod_journal rj4(angle: 240 * units.deg)
    rod_journal rj5(angle: 0 * units.deg)
    c0
        .add_rod_journal(rj0)
        .add_rod_journal(rj1)
        .add_rod_journal(rj2)
        .add_rod_journal(rj3)
        .add_rod_journal(rj4)
        .add_rod_journal(rj5)

    piston_parameters piston_params(
        mass: (1000) * units.g,
        compression_height: compression_height,
        wrist_pin_position: 0.0,
        displacement: 0.0
    )

    connecting_rod_parameters cr_params(
        mass: rod_mass,
        moment_of_inertia: rod_moment_of_inertia(
            mass: rod_mass,
            length: rod_length
        ),
        center_of_mass: 0.0,
        length: rod_length
    )

    intake intake(
        plenum_volume: 1.325 * units.L,
        plenum_cross_section_area: 20.0 * units.cm2,
        intake_flow_rate: k_carb(1400.0),
        runner_flow_rate: k_carb(200.0),
        runner_length: 16.0 * units.inch,
        idle_flow_rate: k_carb(0.0),
        idle_throttle_plate_position: 0.99,
        velocity_decay: 0.5
    )

    exhaust_system_parameters es_params(
        outlet_flow_rate: k_carb(2000.0),
        primary_tube_length: 50.0 * units.inch,
        primary_flow_rate: k_carb(400.0),
        velocity_decay: 1.0
    )

    exhaust_system exhaust0(
        es_params,
        length: 30 * units.inch,
        audio_volume: 1.0 * 0.5,
        impulse_response: ir_lib.minimal_muffling_01
    )
    exhaust_system exhaust1(
        es_params,
        length: 70 * units.inch,
        audio_volume: 1.0 * 0.5,
        impulse_response: ir_lib.minimal_muffling_01
    )

    cylinder_bank_parameters bank_params(
        bore: bore,
        deck_height: stroke / 2 + rod_length + compression_height
    )

    label spacing(6 * units.inch)

    cylinder_bank b0(bank_params, angle: (60 / 2.0) * units.deg)
    cylinder_bank b1(bank_params, angle: -(60 / 2.0) * units.deg)
    b0
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.7)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj0,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire1a,
            sound_attenuation: 0.9,
            primary_length: spacing * 6
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.1)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj1,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire2a,
            sound_attenuation: 1.0,
            primary_length: spacing * 5
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.4)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj2,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire3a,
            sound_attenuation: 1.5,
            primary_length: spacing * 4
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.3)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj3,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire4a,
            sound_attenuation: 0.9,
            primary_length: spacing * 3
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.2)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj4,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire5a,
            sound_attenuation: 0.8,
            primary_length: spacing * 2
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.1)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj5,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire6a,
            sound_attenuation: 1.0,
            primary_length: spacing * 1
        )
        .set_cylinder_head(
            v12_60_head(
                intake_camshaft: camshaft.intake_cam_0,
                exhaust_camshaft: camshaft.exhaust_cam_0,
                flip_display: true,
                flow_attenuation: 1.0)
        )
    b1
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.5)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj0,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire1b,
            sound_attenuation: 0.9,
            primary_length: spacing * 6
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.2)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj1,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire2b,
            sound_attenuation: 1.1,
            primary_length: spacing * 5
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.1)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj2,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire3b,
            primary_length: spacing * 4
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.3)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj3,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire4b,
            sound_attenuation: 1.1,
            primary_length: spacing * 3
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.2)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj4,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire5b,
            sound_attenuation: 0.7,
            primary_length: spacing * 2
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.1)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj5,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire6b,
            primary_length: spacing * 1
        )
        .set_cylinder_head(
            v12_60_head(
                intake_camshaft: camshaft.intake_cam_1,
                exhaust_camshaft: camshaft.exhaust_cam_1,
                flow_attenuation: 1.0)
        )

    engine
        .add_cylinder_bank(b0)
        .add_cylinder_bank(b1)

    engine.add_crankshaft(c0)

    harmonic_cam_lobe intake_lobe(
        duration_at_50_thou: 242 * units.deg,
        gamma: 0.8,
        lift: 15.95 * units.mm,
        steps: 100
    )

    harmonic_cam_lobe exhaust_lobe(
        duration_at_50_thou: 246 * units.deg,
        gamma: 0.8,
        lift: 590 * units.thou,
        steps: 100
    )

    v12_60_camshaft camshaft(
        lobe_profile: "N/A",

        intake_lobe_profile: intake_lobe,
        exhaust_lobe_profile: exhaust_lobe,
        intake_lobe_center: 100.5 * units.deg,
        exhaust_lobe_center: 120 * units.deg,
        base_radius: 1.0 * units.inch
    )

    function timing_curve(4000 * units.rpm)
    timing_curve
        .add_sample(0000 * units.rpm, 12 * units.deg)
        .add_sample(4000 * units.rpm, 50 * units.deg)

    ignition_module ignition_module(
        timing_curve: timing_curve,
        rev_limit: 3500 * units.rpm,
        limiter_duration: 0.05)
    ignition_module
            .connect_wire(wires.wire1a, (0) * units.deg)
            .connect_wire(wires.wire6b, (0 + 60) * units.deg)
            .connect_wire(wires.wire4a, (120) * units.deg)
            .connect_wire(wires.wire3b, (120 + 60) * units.deg)
            .connect_wire(wires.wire2a, (240) * units.deg)
            .connect_wire(wires.wire5b, (240 + 60) * units.deg)
            .connect_wire(wires.wire6a, (360) * units.deg)
            .connect_wire(wires.wire1b, (360 + 60) * units.deg)
            .connect_wire(wires.wire3a, (480) * units.deg)
            .connect_wire(wires.wire4b, (480 + 60) * units.deg)
            .connect_wire(wires.wire5a, (600) * units.deg)
            .connect_wire(wires.wire2b, (600 + 60) * units.deg)

    engine.add_ignition_module(ignition_module)
}

label car_mass(2700 * units.lb)
private node random_car {
    alias output __out:
        vehicle(
            mass: car_mass,
            drag_coefficient: 0.3,
            cross_sectional_area: (72 * units.inch) * (56 * units.inch),
            diff_ratio: 3.9,
            tire_radius: 10 * units.inch,
            rolling_resistance: 10000
        );
}

private node random_transmission {
    alias output __out:
        transmission(
            max_clutch_torque: 2000 * units.lb_ft
        )
        .add_gear(0.01);
}

public node main {
    set_engine(merlin_v12())
    set_vehicle(random_car())
    set_transmission(random_transmission())
}
`,ee=`import "engine_sim.mr"

units units()
constants constants()
impulse_response_library ir_lib()
label cycle(2 * 360 * units.deg)

private node wires {
    output wire1: ignition_wire();
    output wire2: ignition_wire();
    output wire3: ignition_wire();
    output wire4: ignition_wire();
    output wire5: ignition_wire();
    output wire6: ignition_wire();
    output wire7: ignition_wire();
    output wire8: ignition_wire();
    output wire9: ignition_wire();
    output wire10: ignition_wire();
    output wire11: ignition_wire();
    output wire12: ignition_wire();
}

private node v12_75_head {
    input intake_camshaft;
    input exhaust_camshaft;
    input chamber_volume: 1.5 * 25 * units.cc;
    input intake_runner_volume: 149.6 * units.cc;
    input intake_runner_cross_section_area: 1.75 * units.inch * 1.75 * units.inch;
    input exhaust_runner_volume: 50.0 * units.cc;
    input exhaust_runner_cross_section_area: 1.75 * units.inch * 1.75 * units.inch;

    input flow_attenuation: 1.0;
    input lift_scale: 1.0;
    input flip_display: false;
    alias output __out: head;

    function intake_flow(50 * units.thou)
    intake_flow
        .add_flow_sample(0 * lift_scale, 0 * flow_attenuation)
        .add_flow_sample(50 * lift_scale, 58 * flow_attenuation)
        .add_flow_sample(100 * lift_scale, 103 * flow_attenuation)
        .add_flow_sample(150 * lift_scale, 156 * flow_attenuation)
        .add_flow_sample(200 * lift_scale, 214 * flow_attenuation)
        .add_flow_sample(250 * lift_scale, 249 * flow_attenuation)
        .add_flow_sample(300 * lift_scale, 268 * flow_attenuation)
        .add_flow_sample(350 * lift_scale, 280 * flow_attenuation)
        .add_flow_sample(400 * lift_scale, 280 * flow_attenuation)
        .add_flow_sample(450 * lift_scale, 281 * flow_attenuation)

    function exhaust_flow(50 * units.thou)
    exhaust_flow
        .add_flow_sample(0 * lift_scale, 0 * flow_attenuation)
        .add_flow_sample(50 * lift_scale, 37 * flow_attenuation)
        .add_flow_sample(100 * lift_scale, 72 * flow_attenuation)
        .add_flow_sample(150 * lift_scale, 113 * flow_attenuation)
        .add_flow_sample(200 * lift_scale, 160 * flow_attenuation)
        .add_flow_sample(250 * lift_scale, 196 * flow_attenuation)
        .add_flow_sample(300 * lift_scale, 222 * flow_attenuation)
        .add_flow_sample(350 * lift_scale, 235 * flow_attenuation)
        .add_flow_sample(400 * lift_scale, 245 * flow_attenuation)
        .add_flow_sample(450 * lift_scale, 246 * flow_attenuation)

    generic_cylinder_head head(
        chamber_volume: chamber_volume,
        intake_runner_volume: intake_runner_volume,
        intake_runner_cross_section_area: intake_runner_cross_section_area,
        exhaust_runner_volume: exhaust_runner_volume,
        exhaust_runner_cross_section_area: exhaust_runner_cross_section_area,

        intake_port_flow: intake_flow,
        exhaust_port_flow: exhaust_flow,
        valvetrain: standard_valvetrain(
            intake_camshaft: intake_camshaft,
            exhaust_camshaft: exhaust_camshaft
        ),
        flip_display: flip_display
    )
}

private node v12_75_camshaft {
    input lobe_profile;
    input intake_lobe_profile: lobe_profile;
    input exhaust_lobe_profile: lobe_profile;
    input lobe_separation: 114 * units.deg;
    input intake_lobe_center: lobe_separation;
    input exhaust_lobe_center: lobe_separation;  
    input advance: 0 * units.deg; 
    input base_radius: 0.5 * units.inch;

    output intake_cam_0: _intake_cam_0;
    output exhaust_cam_0: _exhaust_cam_0;

    output intake_cam_1: _intake_cam_1;
    output exhaust_cam_1: _exhaust_cam_1;

    camshaft_parameters params (
        advance: advance,
        base_radius: base_radius
    )

    camshaft _intake_cam_0(params, lobe_profile: intake_lobe_profile)
    camshaft _exhaust_cam_0(params, lobe_profile: exhaust_lobe_profile)
    camshaft _intake_cam_1(params, lobe_profile: intake_lobe_profile)
    camshaft _exhaust_cam_1(params, lobe_profile: exhaust_lobe_profile)

    label rot180(180 * units.deg)
    label rot360(360 * units.deg)

    // 1 12 5 8 3 10 6 7 2 11 4 9
    _exhaust_cam_0
        .add_lobe(rot360 - exhaust_lobe_center + 0 * units.deg)
        .add_lobe(rot360 - exhaust_lobe_center + 480 * units.deg)
        .add_lobe(rot360 - exhaust_lobe_center + 240 * units.deg)
        .add_lobe(rot360 - exhaust_lobe_center + 600 * units.deg)
        .add_lobe(rot360 - exhaust_lobe_center + 120 * units.deg)
        .add_lobe(rot360 - exhaust_lobe_center + 360 * units.deg)
    _intake_cam_0
        .add_lobe(rot360 + intake_lobe_center + 0 * units.deg)
        .add_lobe(rot360 + intake_lobe_center + 480 * units.deg)
        .add_lobe(rot360 + intake_lobe_center + 240 * units.deg)
        .add_lobe(rot360 + intake_lobe_center + 600 * units.deg)
        .add_lobe(rot360 + intake_lobe_center + 120 * units.deg)
        .add_lobe(rot360 + intake_lobe_center + 360 * units.deg)

    _exhaust_cam_1
        .add_lobe(rot360 - exhaust_lobe_center + (0 + 75) * units.deg)
        .add_lobe(rot360 - exhaust_lobe_center + (480 + 75) * units.deg)
        .add_lobe(rot360 - exhaust_lobe_center + (240 + 75) * units.deg)
        .add_lobe(rot360 - exhaust_lobe_center + (600 + 75) * units.deg)
        .add_lobe(rot360 - exhaust_lobe_center + (120 + 75) * units.deg)
        .add_lobe(rot360 - exhaust_lobe_center + (360 + 75) * units.deg)
    _intake_cam_1
        .add_lobe(rot360 + intake_lobe_center + (0 + 75) * units.deg)
        .add_lobe(rot360 + intake_lobe_center + (480 + 75) * units.deg)
        .add_lobe(rot360 + intake_lobe_center + (240 + 75) * units.deg)
        .add_lobe(rot360 + intake_lobe_center + (600 + 75) * units.deg)
        .add_lobe(rot360 + intake_lobe_center + (120 + 75) * units.deg)
        .add_lobe(rot360 + intake_lobe_center + (360 + 75) * units.deg)
}

private node turbulence_to_flame_speed_ratio {
    alias output __out:
        function(5.0)
            .add_sample(0.0, 2.0 * 3.0)
            .add_sample(5.0, 2.0 * 1.5 * 5.0)
            .add_sample(10.0, 2.5 * 1.5 * 10.0)
            .add_sample(15.0, 3.0 * 1.5 * 15.0)
            .add_sample(20.0, 3.0 * 1.5 * 20.0)
            .add_sample(25.0, 3.0 * 1.5 * 25.0)
            .add_sample(30.0, 3.0 * 1.5 * 30.0)
            .add_sample(35.0, 3.0 * 1.5 * 35.0)
            .add_sample(40.0, 3.0 * 1.5 * 40.0)
            .add_sample(45.0, 3.0 * 1.5 * 45.0);
}

public node ferrari_412_t2_v12 {
    alias output __out: engine;

    engine engine(
        name: "Ferrari 412 T2 [V12]",
        starter_torque: 70 * units.lb_ft,
        starter_speed: 500 * units.rpm,
        redline: 18000 * units.rpm,
        throttle_gamma: 2.0,
        fuel: fuel(
            max_turbulence_effect: 10.0,
            max_dilution_effect: 5.0,
            burning_efficiency_randomness: 1.0,
            max_burning_efficiency: 1.0,
            turbulence_to_flame_speed_ratio: turbulence_to_flame_speed_ratio()
        ),
        hf_gain: 0.01,
        noise: 1.0,
        jitter: 0.1,
        simulation_frequency: 5000
    )

    wires wires()

    label stroke(43 * units.mm)
    label bore(86 * units.mm)
    label rod_length(120 * units.mm)
    label rod_mass(50 * units.g)
    label compression_height(1.0 * units.inch)
    label crank_mass(20 * units.lb)
    label flywheel_mass(10 * units.lb)
    label flywheel_radius(5 * units.inch)

    label crank_moment(
        disk_moment_of_inertia(mass: crank_mass, radius: stroke)
    )
    label flywheel_moment(
        disk_moment_of_inertia(mass: flywheel_mass, radius: flywheel_radius)
    )
    label other_moment( // Moment from cams, pulleys, etc [estimated]
        disk_moment_of_inertia(mass: 1 * units.kg, radius: 1.0 * units.cm)
    )

    crankshaft c0(
        throw: stroke / 2,
        flywheel_mass: flywheel_mass,
        mass: crank_mass,
        friction_torque: 1.0 * units.lb_ft,
        moment_of_inertia:
            crank_moment + flywheel_moment + other_moment,
        position_x: 0.0,
        position_y: 0.0,
        tdc: (90 + (75 / 2.0)) * units.deg
    )

    // 1 12 5 8 3 10 6 7 2 11 4 9
    rod_journal rj0(angle: 0 * units.deg)
    rod_journal rj1(angle: 120 * units.deg)
    rod_journal rj2(angle: 240 * units.deg)
    rod_journal rj3(angle: 240 * units.deg)
    rod_journal rj4(angle: 120 * units.deg)
    rod_journal rj5(angle: 0 * units.deg)
    c0
        .add_rod_journal(rj0)
        .add_rod_journal(rj1)
        .add_rod_journal(rj2)
        .add_rod_journal(rj3)
        .add_rod_journal(rj4)
        .add_rod_journal(rj5)

    piston_parameters piston_params(
        mass: (50) * units.g, // 414 - piston mass, 152 - pin weight
        compression_height: compression_height,
        wrist_pin_position: 0.0,
        displacement: 0.0
    )

    connecting_rod_parameters cr_params(
        mass: rod_mass,
        moment_of_inertia: rod_moment_of_inertia(
            mass: rod_mass,
            length: rod_length
        ),
        center_of_mass: 0.0,
        length: rod_length
    )

    intake intake(
        plenum_volume: 1.325 * units.L,
        plenum_cross_section_area: 20.0 * units.cm2,
        intake_flow_rate: k_carb(1400.0),
        runner_flow_rate: k_carb(200.0),
        runner_length: 4.0 * units.inch,
        idle_flow_rate: k_carb(0.0),
        idle_throttle_plate_position: 0.992,
        velocity_decay: 0.5
    )

    exhaust_system_parameters es_params(
        outlet_flow_rate: k_carb(2000.0),
        primary_tube_length: 20.0 * units.inch,
        primary_flow_rate: k_carb(200.0),
        velocity_decay: 0.5
    )

    exhaust_system exhaust0(
        es_params,
        audio_volume: 1.0 * 0.004,
        length: 20 * units.inch,
        impulse_response: ir_lib.minimal_muffling_01
    )
    exhaust_system exhaust1(
        es_params,
        audio_volume: 1.0 * 0.004,
        length: 56 * units.inch,
        impulse_response: ir_lib.minimal_muffling_01
    )

    cylinder_bank_parameters bank_params(
        bore: bore,
        deck_height: stroke / 2 + rod_length + compression_height
    )

    label spacing(0.1)

    cylinder_bank b0(bank_params, angle: (75 / 2.0) * units.deg)
    cylinder_bank b1(bank_params, angle: -(75 / 2.0) * units.deg)
    b0
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.0)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj0,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire1,
            sound_attenuation: 0.5,
            primary_length: spacing * 0.5 * units.cm
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.0)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj1,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire2,
            sound_attenuation: 1.0,
            primary_length: spacing * 0.0 * units.cm
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.0)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj2,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire3,
            sound_attenuation: 0.75,
            primary_length: spacing * 0.2 * units.cm
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.0)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj3,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire4,
            sound_attenuation: 0.9,
            primary_length: spacing * 1.5 * units.cm
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.0)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj4,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire5,
            sound_attenuation: 0.7,
            primary_length: spacing * 2.5 * units.cm
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.0)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj5,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire6,
            sound_attenuation: 1.0,
            primary_length: spacing * 0.5 * units.cm
        )
        .set_cylinder_head(
            v12_75_head(
                intake_camshaft: camshaft.intake_cam_0,
                exhaust_camshaft: camshaft.exhaust_cam_0,
                flip_display: true,
                flow_attenuation: 1.0)
        )
    b1
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.0)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj0,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire12,
            sound_attenuation: 0.5,
            primary_length: spacing * 0.5 * units.cm
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.0)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj1,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire11,
            sound_attenuation: 0.3,
            primary_length: spacing * 0.25 * units.cm
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.0)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj2,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire10,
            primary_length: spacing * 3.5 * units.cm
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.0)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj3,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire9,
            sound_attenuation: 1.2,
            primary_length: spacing * 1.5 * units.cm
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.0)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj4,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire8,
            sound_attenuation: 0.7,
            primary_length: spacing * 0.5 * units.cm
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.0)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj5,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire7,
            sound_attenuation: 1.2,
            primary_length: spacing * 1.5 * units.cm
        )
        .set_cylinder_head(
            v12_75_head(
                intake_camshaft: camshaft.intake_cam_1,
                exhaust_camshaft: camshaft.exhaust_cam_1,
                flow_attenuation: 1.0)
        )

    engine
        .add_cylinder_bank(b0)
        .add_cylinder_bank(b1)

    engine.add_crankshaft(c0)

    harmonic_cam_lobe intake_lobe(
        duration_at_50_thou: 242 * units.deg,
        gamma: 0.8,
        lift: 15.95 * units.mm,
        steps: 512
    )

    harmonic_cam_lobe exhaust_lobe(
        duration_at_50_thou: 246 * units.deg,
        gamma: 0.8,
        lift: 15.95 * units.mm,
        steps: 512
    )

    v12_75_camshaft camshaft(
        lobe_profile: "N/A",

        intake_lobe_profile: intake_lobe,
        exhaust_lobe_profile: exhaust_lobe,
        intake_lobe_center: 90 * units.deg,
        exhaust_lobe_center: 112 * units.deg,
        base_radius: 1.0 * units.inch
    )

    function timing_curve(4000 * units.rpm)
    timing_curve
        .add_sample(0000 * units.rpm, 12 * units.deg)
        .add_sample(4000 * units.rpm, 40 * units.deg)
        .add_sample(8000 * units.rpm, 40 * units.deg)
        .add_sample(12000 * units.rpm, 40 * units.deg)
        .add_sample(14000 * units.rpm, 40 * units.deg)
        .add_sample(18000 * units.rpm, 40 * units.deg)

    ignition_module ignition_module(
        timing_curve: timing_curve,
        rev_limit: 18500 * units.rpm,
        limiter_duration: 0.1)
    ignition_module
            .connect_wire(wires.wire1,  (0) * units.deg)
            .connect_wire(wires.wire12, (0 + 75) * units.deg)
            .connect_wire(wires.wire5,  (120) * units.deg)
            .connect_wire(wires.wire8,  (120 + 75) * units.deg)
            .connect_wire(wires.wire3,  (240) * units.deg)
            .connect_wire(wires.wire10, (240 + 75) * units.deg)
            .connect_wire(wires.wire6,  (360) * units.deg)
            .connect_wire(wires.wire7,  (360 + 75) * units.deg)
            .connect_wire(wires.wire2,  (480) * units.deg)
            .connect_wire(wires.wire11, (480 + 75) * units.deg)
            .connect_wire(wires.wire4,  (600) * units.deg)
            .connect_wire(wires.wire9,  (600 + 75) * units.deg)

    engine.add_ignition_module(ignition_module)
}

private node f1_vehicle {
    alias output __out:
        vehicle(
            mass: 798 * units.kg,
            drag_coefficient: 0.9,
            cross_sectional_area: (72 * units.inch) * (36 * units.inch),
            diff_ratio: 4.10,
            tire_radius: 9 * units.inch,
            rolling_resistance: 200 * units.N
        );
}

private node f1_transmission {
    alias output __out:
        transmission(
            max_clutch_torque: 1000 * units.lb_ft
        )
        .add_gear(2.8)
        .add_gear(2.29)
        .add_gear(1.93)
        .add_gear(1.583)
        .add_gear(1.375)
        .add_gear(1.19);
}

public node main {
    set_engine(ferrari_412_t2_v12())
    set_vehicle(f1_vehicle())
    set_transmission(f1_transmission())
}
`,te=`import "engine_sim.mr"

units units()
constants constants()
label cycle(2 * 360 * units.deg)

public node radial_head {
    input offset;
    input lobe_profile;
    input chamber_volume: 290 * units.cc;
    alias output __head:
        generic_small_engine_head(
            chamber_volume: chamber_volume,
            intake_camshaft: camshaft.intake_cam,
            exhaust_camshaft: camshaft.exhaust_cam,
            flow_attenuation: 2.0,
            intake_runner_cross_section_area: 20.0 * units.cm2,
            exhaust_runner_cross_section_area: 20.0 * units.cm2
        );

    radial_camshaft camshaft(
        lobe_profile: lobe_profile,
        offset: offset
    )
}

public node radial_camshaft {
    input lobe_profile;
    input offset;
    input intake_lobe_profile: lobe_profile;
    input exhaust_lobe_profile: lobe_profile;
    input lobe_separation: 114 * units.deg;
    input intake_lobe_center: lobe_separation;
    input exhaust_lobe_center: lobe_separation;  
    input advance: 0 * units.deg;
    input base_radius: 1.0 * units.inch;

    output intake_cam: _intake_cam;
    output exhaust_cam: _exhaust_cam;

    camshaft_parameters params (
        advance: advance,
        base_radius: base_radius
    )

    camshaft _intake_cam(params, lobe_profile: intake_lobe_profile)
    camshaft _exhaust_cam(params, lobe_profile: exhaust_lobe_profile)

    label rot180(180 * units.deg)
    label rot360(360 * units.deg)

    _exhaust_cam
        .add_lobe(rot360 - exhaust_lobe_center + offset * cycle)
    _intake_cam
        .add_lobe(rot360 + intake_lobe_center + offset * cycle)
}
`,ne=`import "engine_sim.mr"

units units()
constants constants()
impulse_response_library ir_lib()

private node wires {
    output wire1: ignition_wire();
    output wire2: ignition_wire();
    output wire3: ignition_wire();
    output wire4: ignition_wire();
    output wire5: ignition_wire();
}

label cycle(2 * 360 * units.deg)
public node vemsign {
    input wires;
    input timing_curve;
    input rev_limit: 7500 * units.rpm;
    alias output __out:
        ignition_module(timing_curve: timing_curve, rev_limit: rev_limit)
            .connect_wire(wires.wire1, (0.0 / 5.0) * cycle)
            .connect_wire(wires.wire2, (1.0 / 5.0) * cycle)
            .connect_wire(wires.wire4, (2.0 / 5.0) * cycle)
            .connect_wire(wires.wire5, (3.0 / 5.0) * cycle)
            .connect_wire(wires.wire3, (4.0 / 5.0) * cycle);
}

public node i5_camshaft_builder {
    input lobe_profile: comp_cams_magnum_11_450_8_lobe_profile();
    input intake_lobe_profile: lobe_profile;
    input exhaust_lobe_profile: lobe_profile;
    input lobe_separation: 110.0 * units.deg;
    input intake_lobe_center: lobe_separation;
    input exhaust_lobe_center: lobe_separation;
    input advance: 0.0 * units.deg;
    input base_radius: 0.75 * units.inch;

    output intake_cam: _intake_cam;
    output exhaust_cam: _exhaust_cam;

    camshaft_parameters params(
        advance: advance,
        base_radius: base_radius
    )

    camshaft _intake_cam(params, lobe_profile: intake_lobe_profile)
    camshaft _exhaust_cam(params, lobe_profile: exhaust_lobe_profile)

    label rot(2 * (360 / 5.0) * units.deg)
    label rot360(360 * units.deg)

    _exhaust_cam
        .add_lobe(rot360 - exhaust_lobe_center)
        .add_lobe((rot360 - exhaust_lobe_center) + 1 * rot)
        .add_lobe((rot360 - exhaust_lobe_center) + 4 * rot)
        .add_lobe((rot360 - exhaust_lobe_center) + 2 * rot)
        .add_lobe((rot360 - exhaust_lobe_center) + 3 * rot)

    _intake_cam
        .add_lobe(rot360 + intake_lobe_center)
        .add_lobe(rot360 + intake_lobe_center + 1 * rot)
        .add_lobe(rot360 + intake_lobe_center + 4 * rot)
        .add_lobe(rot360 + intake_lobe_center + 2 * rot)
        .add_lobe(rot360 + intake_lobe_center + 3 * rot)
}

public node audi_i5_2_2L {
    alias output __out: engine;

    wires wires()

    engine engine(
        name: "Audi 2.2 inline 5",
        starter_torque: 200 * units.lb_ft,
        redline: 7500 * units.rpm,
        fuel: fuel(
            max_turbulence_effect: 4.0,
            burning_efficiency_randomness: 0.2,
            max_burning_efficiency: 0.85)
    )

    crankshaft c0(
        throw: 0.5 * 86.4 * units.mm,
        flywheel_mass: 20 * units.lb,
        mass: 40 * units.lb,
        friction_torque: 10.0 * units.lb_ft,
        moment_of_inertia: 0.22986844776863666 * 0.9,
        position_x: 0.0,
        position_y: 0.0,
        tdc: constants.pi / 2
    )

    rod_journal rj0(angle: (0.0 / 5.0) * 360 * units.deg)
	rod_journal rj1(angle: (2.0 / 5.0) * 360 * units.deg)
	rod_journal rj2(angle: (3.0 / 5.0) * 360 * units.deg)
	rod_journal rj3(angle: (4.0 / 5.0) * 360 * units.deg)
    rod_journal rj4(angle: (1.0 / 5.0) * 360 * units.deg)

    c0
        .add_rod_journal(rj0)
        .add_rod_journal(rj1)
        .add_rod_journal(rj2)
        .add_rod_journal(rj3)
        .add_rod_journal(rj4)

    piston_parameters piston_params(
        mass: 400 * units.g,
        blowby: 0,
        compression_height: 32.8 * units.mm,
        wrist_pin_position: 0 * units.mm,
        displacement: 0.0
    )

    connecting_rod_parameters cr_params(
        mass: 300.0 * units.g,
        moment_of_inertia: 0.0015884918028487504,
        center_of_mass: 0.0,
        length: (220 - 0.5 * 86.4 - 32.8) * units.mm
    )

    cylinder_bank_parameters bank_params(
        bore: 81 * units.mm,
        deck_height: 220 * units.mm
    )

    intake intake(
        plenum_volume: 5.0 * units.L,
        plenum_cross_section_area: 10.0 * units.cm2,
        intake_flow_rate: k_carb(500.0),
        idle_flow_rate: k_carb(0.0),
        idle_throttle_plate_position: 0.995
    )

    exhaust_system_parameters es_params(
        outlet_flow_rate: k_carb(200.0),
        primary_tube_length: 10.0 * units.inch,
        primary_flow_rate: k_carb(100.0),
        velocity_decay: 0.5, //0.5
        volume: 50.0 * units.L
    )

    exhaust_system exhaust0(es_params, audio_volume: 1.0, impulse_response: ir_lib.default_0)
    exhaust_system exhaust1(es_params, audio_volume: 0.8, impulse_response: ir_lib.default_0)

    cylinder_bank b0(bank_params, angle: 0)
    b0
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.2)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj0,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire1
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.6)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj1,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire2
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.6)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj2,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire3
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.4)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj3,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire4
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.4)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj4,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire5
        )

    engine
        .add_cylinder_bank(b0)

    engine.add_crankshaft(c0)

    i5_camshaft_builder camshaft()

    b0.set_cylinder_head (
        generic_small_engine_head(
            chamber_volume: 50 * units.cc,
            intake_camshaft: camshaft.intake_cam,
            exhaust_camshaft: camshaft.exhaust_cam
        )
    )

    function timing_curve(1000 * units.rpm)
    timing_curve
        .add_sample(0000 * units.rpm, 12 * units.deg)
        .add_sample(1000 * units.rpm, 12 * units.deg)
        .add_sample(2000 * units.rpm, 20 * units.deg)
        .add_sample(3000 * units.rpm, 26 * units.deg)
        .add_sample(4000 * units.rpm, 30 * units.deg)
        .add_sample(5000 * units.rpm, 34 * units.deg)
        .add_sample(6000 * units.rpm, 38 * units.deg)
        .add_sample(7000 * units.rpm, 38 * units.deg)

    engine.add_ignition_module(
        vemsign(
            wires: wires,
            timing_curve: timing_curve,
            rev_limit: 7500 * units.rpm
        )
    )
}`,re=`// Audi RS6 (C8) — 4.0 TFSI V8 (EA825), 3996 cc, 86 x 86 mm, 90° cross-plane.
// Firing order 1-3-7-2-6-5-4-8 (Audi press kit; bank A = 1-4, bank B = 5-8,
// cylinders 1/5, 2/6, 3/7, 4/8 share a crank pin). Compression 10.1:1.
// Hot-V: exhaust ports on the inside of the V, intake outside.
// engine-sim has no forced induction, so this is the engine "naturally aspirated":
// geometry, firing order and drivetrain follow the real car; cam profile, head flow,
// rod length and ignition timing are estimates.

import "engine_sim.mr"

units units()
constants constants()
impulse_response_library ir_lib()
label cycle(2 * 360 * units.deg)

private node wires {
    output wire1: ignition_wire();
    output wire2: ignition_wire();
    output wire3: ignition_wire();
    output wire4: ignition_wire();
    output wire5: ignition_wire();
    output wire6: ignition_wire();
    output wire7: ignition_wire();
    output wire8: ignition_wire();
}

// DOHC 4 valves per cylinder
private node ea825_head {
    input intake_camshaft;
    input exhaust_camshaft;
    input chamber_volume: 55 * units.cc;
    input intake_runner_volume: 140.0 * units.cc;
    input intake_runner_cross_section_area: 2.0 * units.inch * 2.0 * units.inch;
    input exhaust_runner_volume: 50.0 * units.cc;
    input exhaust_runner_cross_section_area: 1.6 * units.inch * 1.6 * units.inch;

    input flow_attenuation: 1.0;
    input lift_scale: 1.0;
    input flip_display: false;
    alias output __out: head;

    function intake_flow(50 * units.thou)
    intake_flow
        .add_flow_sample(0 * lift_scale, 0 * flow_attenuation)
        .add_flow_sample(50 * lift_scale, 60 * flow_attenuation)
        .add_flow_sample(100 * lift_scale, 110 * flow_attenuation)
        .add_flow_sample(150 * lift_scale, 165 * flow_attenuation)
        .add_flow_sample(200 * lift_scale, 215 * flow_attenuation)
        .add_flow_sample(250 * lift_scale, 250 * flow_attenuation)
        .add_flow_sample(300 * lift_scale, 270 * flow_attenuation)
        .add_flow_sample(350 * lift_scale, 280 * flow_attenuation)
        .add_flow_sample(400 * lift_scale, 284 * flow_attenuation)
        .add_flow_sample(450 * lift_scale, 285 * flow_attenuation)

    function exhaust_flow(50 * units.thou)
    exhaust_flow
        .add_flow_sample(0 * lift_scale, 0 * flow_attenuation)
        .add_flow_sample(50 * lift_scale, 40 * flow_attenuation)
        .add_flow_sample(100 * lift_scale, 78 * flow_attenuation)
        .add_flow_sample(150 * lift_scale, 120 * flow_attenuation)
        .add_flow_sample(200 * lift_scale, 165 * flow_attenuation)
        .add_flow_sample(250 * lift_scale, 198 * flow_attenuation)
        .add_flow_sample(300 * lift_scale, 222 * flow_attenuation)
        .add_flow_sample(350 * lift_scale, 235 * flow_attenuation)
        .add_flow_sample(400 * lift_scale, 242 * flow_attenuation)
        .add_flow_sample(450 * lift_scale, 244 * flow_attenuation)

    generic_cylinder_head head(
        chamber_volume: chamber_volume,
        intake_runner_volume: intake_runner_volume,
        intake_runner_cross_section_area: intake_runner_cross_section_area,
        exhaust_runner_volume: exhaust_runner_volume,
        exhaust_runner_cross_section_area: exhaust_runner_cross_section_area,

        intake_port_flow: intake_flow,
        exhaust_port_flow: exhaust_flow,
        valvetrain: standard_valvetrain(
            intake_camshaft: intake_camshaft,
            exhaust_camshaft: exhaust_camshaft
        ),
        flip_display: flip_display
    )
}

private node ea825_camshaft {
    input lobe_profile;
    input intake_lobe_profile: lobe_profile;
    input exhaust_lobe_profile: lobe_profile;
    input lobe_separation: 114 * units.deg;
    input intake_lobe_center: lobe_separation;
    input exhaust_lobe_center: lobe_separation;
    input advance: 0 * units.deg;
    input base_radius: 0.5 * units.inch;

    output intake_cam_a: _intake_cam_a;
    output exhaust_cam_a: _exhaust_cam_a;

    output intake_cam_b: _intake_cam_b;
    output exhaust_cam_b: _exhaust_cam_b;

    camshaft_parameters params (
        advance: advance,
        base_radius: base_radius
    )

    camshaft _intake_cam_a(params, lobe_profile: intake_lobe_profile)
    camshaft _exhaust_cam_a(params, lobe_profile: exhaust_lobe_profile)
    camshaft _intake_cam_b(params, lobe_profile: intake_lobe_profile)
    camshaft _exhaust_cam_b(params, lobe_profile: exhaust_lobe_profile)

    label rot(90 * units.deg)
    label rot360(360 * units.deg)

    // 1 3 7 2 6 5 4 8
    _exhaust_cam_a
        .add_lobe(rot360 - exhaust_lobe_center + 0 * rot) // 1
        .add_lobe(rot360 - exhaust_lobe_center + 3 * rot) // 2
        .add_lobe(rot360 - exhaust_lobe_center + 1 * rot) // 3
        .add_lobe(rot360 - exhaust_lobe_center + 6 * rot) // 4
    _intake_cam_a
        .add_lobe(rot360 + intake_lobe_center + 0 * rot) // 1
        .add_lobe(rot360 + intake_lobe_center + 3 * rot) // 2
        .add_lobe(rot360 + intake_lobe_center + 1 * rot) // 3
        .add_lobe(rot360 + intake_lobe_center + 6 * rot) // 4

    _exhaust_cam_b
        .add_lobe(rot360 - exhaust_lobe_center + 5 * rot) // 5
        .add_lobe(rot360 - exhaust_lobe_center + 4 * rot) // 6
        .add_lobe(rot360 - exhaust_lobe_center + 2 * rot) // 7
        .add_lobe(rot360 - exhaust_lobe_center + 7 * rot) // 8
    _intake_cam_b
        .add_lobe(rot360 + intake_lobe_center + 5 * rot) // 5
        .add_lobe(rot360 + intake_lobe_center + 4 * rot) // 6
        .add_lobe(rot360 + intake_lobe_center + 2 * rot) // 7
        .add_lobe(rot360 + intake_lobe_center + 7 * rot) // 8
}

private node turbulence_to_flame_speed_ratio {
    alias output __out:
        function(5.0)
            .add_sample(0.0, 3.0)
            .add_sample(5.0, 1.5 * 5.0)
            .add_sample(10.0, 1.75 * 10.0)
            .add_sample(15.0, 2.0 * 15.0)
            .add_sample(20.0, 2.0 * 20.0)
            .add_sample(25.0, 2.0 * 25.0)
            .add_sample(30.0, 2.0 * 30.0)
            .add_sample(35.0, 2.0 * 35.0)
            .add_sample(40.0, 2.0 * 40.0)
            .add_sample(45.0, 2.0 * 45.0);
}

public node audi_ea825_v8 {
    alias output __out: engine;

    engine engine(
        name: "Audi 4.0 TFSI V8",
        starter_torque: 200 * units.lb_ft,
        starter_speed: 200 * units.rpm,
        redline: 6250 * units.rpm,
        throttle_gamma: 2.0,
        fuel: fuel(
            max_burning_efficiency: 1.0,
            turbulence_to_flame_speed_ratio: turbulence_to_flame_speed_ratio()
        ),
        hf_gain: 0.01,
        noise: 1.0,
        jitter: 0.3,
        simulation_frequency: 10000
    )

    wires wires()

    label stroke(86 * units.mm)
    label bore(86 * units.mm)
    label rod_length(155 * units.mm)
    label rod_mass(55 * units.g)
    label compression_height(30 * units.mm)
    label crank_mass(45 * units.lb)
    label flywheel_mass(25 * units.lb)
    label flywheel_radius(7 * units.inch)

    label crank_moment(
        1.5 * disk_moment_of_inertia(mass: crank_mass, radius: stroke)
    )
    label flywheel_moment(
        disk_moment_of_inertia(mass: flywheel_mass, radius: flywheel_radius)
    )
    label other_moment( // Moment from cams, pulleys, etc [estimated]
        disk_moment_of_inertia(mass: 1 * units.kg, radius: 1.0 * units.cm)
    )

    label v_angle(90 * units.deg)
    crankshaft c0(
        throw: stroke / 2,
        flywheel_mass: flywheel_mass,
        mass: crank_mass,
        friction_torque: 20.0 * units.lb_ft,
        moment_of_inertia:
            crank_moment + flywheel_moment + other_moment,
        position_x: 0.0,
        position_y: 0.0,
        tdc: 90 * units.deg - (v_angle / 2.0)
    )

    // Cross-plane crank, pins shared by 1/5, 2/6, 3/7, 4/8
    rod_journal rj0(angle: 90 * units.deg)
    rod_journal rj1(angle: 0 * units.deg)
    rod_journal rj2(angle: 180 * units.deg)
    rod_journal rj3(angle: 270 * units.deg)
    c0
        .add_rod_journal(rj0)
        .add_rod_journal(rj1)
        .add_rod_journal(rj2)
        .add_rod_journal(rj3)

    piston_parameters piston_params(
        mass: (100) * units.g,
        compression_height: compression_height,
        wrist_pin_position: 0.0,
        displacement: 0.0
    )

    connecting_rod_parameters cr_params(
        mass: rod_mass,
        moment_of_inertia: rod_moment_of_inertia(
            mass: rod_mass,
            length: rod_length
        ),
        center_of_mass: 0.0,
        length: rod_length
    )

    intake intake(
        plenum_volume: 2.0 * units.L,
        plenum_cross_section_area: 20.0 * units.cm2,
        intake_flow_rate: k_carb(750.0),
        runner_flow_rate: k_carb(100.0),
        runner_length: 10.0 * units.inch,
        idle_flow_rate: k_carb(0.0),
        idle_throttle_plate_position: 0.9975,
        velocity_decay: 0.5
    )

    // Hot-V: short primaries into the turbos inside the V, long system to the 4 tips
    exhaust_system_parameters es_params(
        outlet_flow_rate: k_carb(900.0),
        primary_tube_length: 14.0 * units.inch,
        primary_flow_rate: k_carb(500.0),
        velocity_decay: 1.0
    )

    exhaust_system exhaust_a(
        es_params,
        audio_volume: 3.0,
        length: 160 * units.inch,
        impulse_response: ir_lib.mild_exhaust_0_reverb
    )
    exhaust_system exhaust_b(
        es_params,
        audio_volume: 3.0,
        length: 168 * units.inch,
        impulse_response: ir_lib.mild_exhaust_0_reverb
    )

    cylinder_bank_parameters bank_params(
        bore: bore,
        deck_height: stroke / 2 + rod_length + compression_height
    )

    label spacing(2 * units.inch)

    // Bank B (cylinders 5-8)
    cylinder_bank b0(bank_params, angle: -v_angle / 2.0)
    // Bank A (cylinders 1-4)
    cylinder_bank b1(bank_params, angle: v_angle / 2.0)
    b0
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.0)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj0,
            intake: intake,
            exhaust_system: exhaust_b,
            ignition_wire: wires.wire5,
            sound_attenuation: 1.0,
            primary_length: 3 * spacing + 1 * units.cm
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.0)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj1,
            intake: intake,
            exhaust_system: exhaust_b,
            ignition_wire: wires.wire6,
            sound_attenuation: 0.9,
            primary_length: 2 * spacing + 3 * units.cm
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.0)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj2,
            intake: intake,
            exhaust_system: exhaust_b,
            ignition_wire: wires.wire7,
            sound_attenuation: 1.0,
            primary_length: 1 * spacing + 2 * units.cm
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.0)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj3,
            intake: intake,
            exhaust_system: exhaust_b,
            ignition_wire: wires.wire8,
            sound_attenuation: 1.1,
            primary_length: 0 * spacing + 4 * units.cm
        )
        .set_cylinder_head(
            ea825_head(
                intake_camshaft: camshaft.intake_cam_b,
                exhaust_camshaft: camshaft.exhaust_cam_b,
                flip_display: true,
                flow_attenuation: 1.0)
        )
    b1
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.0)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj0,
            intake: intake,
            exhaust_system: exhaust_a,
            ignition_wire: wires.wire1,
            sound_attenuation: 1.0,
            primary_length: 3 * spacing + 2 * units.cm
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.0)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj1,
            intake: intake,
            exhaust_system: exhaust_a,
            ignition_wire: wires.wire2,
            sound_attenuation: 1.0,
            primary_length: 2 * spacing + 1 * units.cm
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.0)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj2,
            intake: intake,
            exhaust_system: exhaust_a,
            ignition_wire: wires.wire3,
            sound_attenuation: 0.9,
            primary_length: 1 * spacing + 4 * units.cm
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.0)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj3,
            intake: intake,
            exhaust_system: exhaust_a,
            ignition_wire: wires.wire4,
            sound_attenuation: 1.0,
            primary_length: 0 * spacing + 1 * units.cm
        )
        .set_cylinder_head(
            ea825_head(
                intake_camshaft: camshaft.intake_cam_a,
                exhaust_camshaft: camshaft.exhaust_cam_a,
                flow_attenuation: 1.0,
                flip_display: false)
        )

    engine
        .add_cylinder_bank(b0)
        .add_cylinder_bank(b1)

    engine.add_crankshaft(c0)

    harmonic_cam_lobe intake_lobe(
        duration_at_50_thou: 222 * units.deg,
        gamma: 1.1,
        lift: 413 * units.thou,
        steps: 256
    )

    harmonic_cam_lobe exhaust_lobe(
        duration_at_50_thou: 218 * units.deg,
        gamma: 1.1,
        lift: 394 * units.thou,
        steps: 256
    )

    ea825_camshaft camshaft(
        lobe_profile: "N/A",

        intake_lobe_profile: intake_lobe,
        exhaust_lobe_profile: exhaust_lobe,
        intake_lobe_center: 112 * units.deg,
        exhaust_lobe_center: 114 * units.deg,
        base_radius: 0.6 * units.inch
    )

    function timing_curve(1000 * units.rpm)
    timing_curve
        .add_sample(0000 * units.rpm, 10 * units.deg)
        .add_sample(1000 * units.rpm, 12 * units.deg)
        .add_sample(2000 * units.rpm, 20 * units.deg)
        .add_sample(3000 * units.rpm, 28 * units.deg)
        .add_sample(4000 * units.rpm, 34 * units.deg)
        .add_sample(5000 * units.rpm, 36 * units.deg)
        .add_sample(6000 * units.rpm, 38 * units.deg)
        .add_sample(7000 * units.rpm, 38 * units.deg)

    ignition_module ignition_module(
        timing_curve: timing_curve,
        rev_limit: 6800 * units.rpm,
        limiter_duration: 0.12)
    ignition_module
            .connect_wire(wires.wire1,  0 * 90 * units.deg)
            .connect_wire(wires.wire3,  1 * 90 * units.deg)
            .connect_wire(wires.wire7,  2 * 90 * units.deg)
            .connect_wire(wires.wire2,  3 * 90 * units.deg)
            .connect_wire(wires.wire6,  4 * 90 * units.deg)
            .connect_wire(wires.wire5,  5 * 90 * units.deg)
            .connect_wire(wires.wire4,  6 * 90 * units.deg)
            .connect_wire(wires.wire8,  7 * 90 * units.deg)

    engine.add_ignition_module(ignition_module)
}

// RS6 Avant (C8): ~2075 kg, 285/30 R22
private node rs6_avant {
    alias output __out:
        vehicle(
            mass: 2075 * units.kg,
            drag_coefficient: 0.34,
            cross_sectional_area: (76 * units.inch) * (57 * units.inch),
            diff_ratio: 3.204,
            tire_radius: 14.4 * units.inch,
            rolling_resistance: 250 * units.N
        );
}

// 8-speed tiptronic (ZF 8HP)
private node rs6_transmission {
    alias output __out:
        transmission(
            max_clutch_torque: 650 * units.lb_ft
        )
        .add_gear(4.714)
        .add_gear(3.143)
        .add_gear(2.106)
        .add_gear(1.667)
        .add_gear(1.285)
        .add_gear(1.000)
        .add_gear(0.839)
        .add_gear(0.667);
}

public node main {
    set_engine(audi_ea825_v8())
    set_vehicle(rs6_avant())
    set_transmission(rs6_transmission())
}
`,ie=`import "engine_sim.mr"

units units()
constants constants()
impulse_response_library ir_lib()

label cycle(2 * 360 * units.deg)

public node bmw_distributor {
    input wires;
    input timing_curve;
    input rev_limit: 8500 * units.rpm;
    alias output __out:
        ignition_module(timing_curve: timing_curve, rev_limit: rev_limit)
            .connect_wire(wires.wire1, (0.0/6.0) * cycle)
            .connect_wire(wires.wire5, (1.0/6.0) * cycle)
			.connect_wire(wires.wire3, (2.0/6.0) * cycle)
			.connect_wire(wires.wire6, (3.0/6.0) * cycle)
			.connect_wire(wires.wire2, (4.0/6.0) * cycle)
			.connect_wire(wires.wire4, (5.0/6.0) * cycle);
}

private node wires {
    output wire1: ignition_wire();
    output wire2: ignition_wire();
    output wire3: ignition_wire();
    output wire4: ignition_wire();
    output wire5: ignition_wire();
    output wire6: ignition_wire();
}

private node add_sym_sample {
    input angle;
    input lift;
    input this;
    alias output __out: this;

    this.add_sample(angle * units.deg, lift * units.thou)
    this.add_sample(-angle * units.deg, lift * units.thou)
}

public node m52b28_lobe_profile_int {
    alias output __out:
        harmonic_cam_lobe(
            duration_at_50_thou: 210 * units.deg,
            gamma: 0.8,
            lift: 9.0 * units.mm,
            steps: 100
        );
}

public node m52b28_lobe_profile_exh {
    alias output __out:
        harmonic_cam_lobe(
            duration_at_50_thou: 210 * units.deg,
            gamma: 0.8,
            lift: 9.0 * units.mm,
            steps: 100
        );
}

public node bmw_camshaft_builder {
    input lobe_profile: m52b28_lobe_profile_int();
	input ex_lobe_profile: m52b28_lobe_profile_exh();
    input intake_lobe_profile: lobe_profile;
    input exhaust_lobe_profile: ex_lobe_profile;
    input lobe_separation: 110.0 * units.deg;
    input intake_lobe_center: lobe_separation;
    input exhaust_lobe_center: 105.0 * units.deg;
    input advance: 0.0 * units.deg;
    input base_radius: 0.6 * units.inch;

    output intake_cam_0: _intake_cam_0;
    output exhaust_cam_0: _exhaust_cam_0;

    camshaft_parameters params(
        advance: advance,
        base_radius: base_radius
    )

    camshaft _intake_cam_0(params, lobe_profile: intake_lobe_profile)
    camshaft _exhaust_cam_0(params, lobe_profile: exhaust_lobe_profile)


    label rot60(60 * units.deg)
    label rot90(90 * units.deg)
    label rot120(120 * units.deg)
    label rot180(180 * units.deg)
    label rot360(360 * units.deg)

    _intake_cam_0
        .add_lobe(rot360 + intake_lobe_center)
		.add_lobe(rot360 + intake_lobe_center + 4 * rot120)
		.add_lobe(rot360 + intake_lobe_center + 2 * rot120)
		.add_lobe(rot360 + intake_lobe_center + 5 * rot120)
		.add_lobe(rot360 + intake_lobe_center + 1 * rot120)
		.add_lobe(rot360 + intake_lobe_center + 3 * rot120)

	_exhaust_cam_0
        .add_lobe(rot360 - exhaust_lobe_center)
        .add_lobe(rot360 - exhaust_lobe_center + 4 * rot120)
		.add_lobe(rot360 - exhaust_lobe_center + 2 * rot120)
		.add_lobe(rot360 - exhaust_lobe_center + 5 * rot120)
		.add_lobe(rot360 - exhaust_lobe_center + 1 * rot120)
		.add_lobe(rot360 - exhaust_lobe_center + 3 * rot120)
}

private node add_flow_sample {
    input lift;
    input flow;
    input this;
    alias output __out: this;

    this.add_sample(lift * units.mm, k_28inH2O(flow))
}

public node bmw_m52b28_head {
    input intake_camshaft;
    input exhaust_camshaft;
    input chamber_volume: 34.0 * units.cc;
    input flip_display: false;
	
	input flow_attenuation: 1.0;
    input lift_scale: 1.0;
    alias output __out: head;

    function intake_flow(1 * units.mm)
    intake_flow
        .add_flow_sample(0 * lift_scale, 0 * flow_attenuation)
        .add_flow_sample(1 * lift_scale, 35 * flow_attenuation)
        .add_flow_sample(2 * lift_scale, 60 * flow_attenuation)
        .add_flow_sample(3 * lift_scale, 90 * flow_attenuation)
        .add_flow_sample(4 * lift_scale, 125 * flow_attenuation)
        .add_flow_sample(5 * lift_scale, 150 * flow_attenuation)
        .add_flow_sample(6 * lift_scale, 175 * flow_attenuation)
        .add_flow_sample(7 * lift_scale, 200 * flow_attenuation)
        .add_flow_sample(8 * lift_scale, 215 * flow_attenuation)
        .add_flow_sample(9 * lift_scale, 230 * flow_attenuation)
        .add_flow_sample(10 * lift_scale, 235 * flow_attenuation)
        .add_flow_sample(11 * lift_scale, 235 * flow_attenuation)
        .add_flow_sample(12 * lift_scale, 238 * flow_attenuation)

    function exhaust_flow(1 * units.mm)
    exhaust_flow
        .add_flow_sample(0 * lift_scale, 0 * flow_attenuation)
        .add_flow_sample(1 * lift_scale, 35 * flow_attenuation)
        .add_flow_sample(2 * lift_scale, 55 * flow_attenuation)
        .add_flow_sample(3 * lift_scale, 85 * flow_attenuation)
        .add_flow_sample(4 * lift_scale, 105 * flow_attenuation)
        .add_flow_sample(5 * lift_scale, 120 * flow_attenuation)
        .add_flow_sample(6 * lift_scale, 140 * flow_attenuation)
        .add_flow_sample(7 * lift_scale, 150 * flow_attenuation)
        .add_flow_sample(8 * lift_scale, 155 * flow_attenuation)
        .add_flow_sample(9 * lift_scale, 160 * flow_attenuation)
        .add_flow_sample(10 * lift_scale, 165 * flow_attenuation)
        .add_flow_sample(11 * lift_scale, 165 * flow_attenuation)
        .add_flow_sample(12 * lift_scale, 165 * flow_attenuation)

		
    cylinder_head head(
        chamber_volume: chamber_volume,
        intake_runner_volume: 100.0 * units.cc,
        intake_runner_cross_section_area: 2 * 12.4087 * units.cm2,

        intake_port_flow: intake_flow,
        exhaust_port_flow: exhaust_flow,
        intake_camshaft: intake_camshaft,
        exhaust_camshaft: exhaust_camshaft,
        flip_display: flip_display
    )
}

public node M52B28 {
    alias output __out: engine;

    engine engine(
        name: "BMW M52B28",
        starter_torque: 150 * units.lb_ft,
        starter_speed: 500 * units.rpm,
        redline: 7000 * units.rpm,
        fuel: fuel(
            max_turbulence_effect: 4.0
        ),
        throttle_gamma: 2.0
    )

    wires wires()

    crankshaft c0(
        throw: 84 * units.mm / 2,
        flywheel_mass: 5.9 * units.kg,
        mass: 5 * units.kg,
        friction_torque: 10.0 * units.lb_ft,
        moment_of_inertia: 0.22986844776863666 * 0.9,
        position_x: 0.0,
        position_y: 0.0,
        tdc: 120.0 * units.deg
    )

    rod_journal rj0(angle: 0.0)
    rod_journal rj1(angle: 120*units.deg)
    rod_journal rj2(angle: 240*units.deg)
    rod_journal rj3(angle: 240*units.deg)
    rod_journal rj4(angle: 120*units.deg)
    rod_journal rj5(angle: 0*units.deg)
	
    c0
        .add_rod_journal(rj0)
        .add_rod_journal(rj1)
        .add_rod_journal(rj2)
        .add_rod_journal(rj3)
        .add_rod_journal(rj4)
        .add_rod_journal(rj5)

    piston_parameters piston_params(
        mass: 280 * units.g,
        //blowby: k_28inH2O(0.1),
        compression_height: 31.82 * units.mm,
        wrist_pin_position: 0.0,
        displacement: 0.0
    )

    connecting_rod_parameters cr_params(
        mass: 300.0 * units.g,
        moment_of_inertia: 0.0015884918028487504,
        center_of_mass: 0.0,
        length: 135.0 * units.mm
    )

    cylinder_bank_parameters bank_params(
        bore: 84 * units.mm,
        deck_height: (210.0 + 1) * units.mm
    )

    performer_rpm_intake intake(
        carburetor_cfm: 500.0,
        idle_flow_rate_cfm: 0.1,
        idle_throttle_plate_position: 0.994
    )

    exhaust_system_parameters es_params(
        outlet_flow_rate: k_carb(1000.0),
        primary_tube_length: 20.0 * units.inch,
        primary_flow_rate: k_carb(200.0),
        velocity_decay: 1.0, //0.5
        volume: 50.0 * units.L
    )

    exhaust_system exhaust0(es_params, audio_volume: 0.5, impulse_response: ir_lib.default_0)
    exhaust_system exhaust1(es_params, audio_volume: 1.0, impulse_response: ir_lib.default_0)
 
    cylinder_bank b0(bank_params, angle: 0 * units.deg)
    b0
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.1)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj0,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire1
        )
		.add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.1)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj1,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire2
        )
		.add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.1)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj2,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire3
        )
		.add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.1)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj3,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire4
        )
		.add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.1)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj4,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire5
        )
		.add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.1)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj5,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire6
        )

    engine
        .add_cylinder_bank(b0)

    engine.add_crankshaft(c0)

    harmonic_cam_lobe lobe(
        duration_at_50_thou: 256 * units.deg,
        gamma: 1.1,
        lift: 10.2 * units.mm,
        steps: 100
    )

    bmw_camshaft_builder camshaft(
	    lobe_profile: m52b28_lobe_profile_int(),
		ex_lobe_profile: m52b28_lobe_profile_exh()
	)

    b0.set_cylinder_head (
        bmw_m52b28_head(
            intake_camshaft: camshaft.intake_cam_0,
            exhaust_camshaft: camshaft.exhaust_cam_0
        )
    )

    function timing_curve(1000 * units.rpm)
    timing_curve
        .add_sample(0000 * units.rpm, 10 * units.deg)
        .add_sample(1000 * units.rpm, 10 * units.deg)
        .add_sample(2000 * units.rpm, 30 * units.deg)
        .add_sample(3000 * units.rpm, 30 * units.deg)
        .add_sample(4000 * units.rpm, 30 * units.deg)
        .add_sample(5000 * units.rpm, 30 * units.deg)
        .add_sample(6000 * units.rpm, 30 * units.deg)
        .add_sample(7000 * units.rpm, 30 * units.deg)

    engine.add_ignition_module(
        bmw_distributor(
            wires: wires,
            timing_curve: timing_curve,
            rev_limit: 8000 * units.rpm
        ))
}
`,ae=`import "engine_sim.mr"

units units()
constants constants()
impulse_response_library ir_lib()

private node wires {
    output wire1: ignition_wire();
    output wire2: ignition_wire();
    output wire3: ignition_wire();
    output wire4: ignition_wire();
    output wire5: ignition_wire();
    output wire6: ignition_wire();
    output wire7: ignition_wire();
    output wire8: ignition_wire();
}

public node chev_truck_454 {
    alias output __out: engine;

    wires wires()

    engine engine(
        name: "Chev. 454 V8",
        starter_torque: 200 * units.lb_ft,
        redline: 5500 * units.rpm,
        fuel: fuel(
            max_turbulence_effect: 3.0,
            burning_efficiency_randomness: 0.5,
            max_burning_efficiency: 0.85),
        throttle_gamma: 1.5
    )

    crankshaft c0(
        throw: 2.0 * units.inch,
        flywheel_mass: 29 * 2 * units.lb,
        mass: 75 * units.lb,
        friction_torque: 10.0 * units.lb_ft,
        moment_of_inertia: 0.22986844776863666 * 2,
        position_x: 0.0,
        position_y: 0.0,
        tdc: constants.pi / 4
    )

    rod_journal rj0(angle: 0.0)
    rod_journal rj1(angle: -constants.pi / 2)
    rod_journal rj2(angle: -3.0 * constants.pi / 2)
    rod_journal rj3(angle: constants.pi)

    c0
        .add_rod_journal(rj0)
        .add_rod_journal(rj1)
        .add_rod_journal(rj2)
        .add_rod_journal(rj3)

    piston_parameters piston_params(
        mass: 880 * units.g,
        blowby: 0,
        compression_height: 1.640 * units.inch,
        wrist_pin_position: 0.0,
        displacement: 0.0
    )

    connecting_rod_parameters cr_params(
        mass: 785.0 * units.g,
        moment_of_inertia: 0.0015884918028487504,
        center_of_mass: 0.0,
        length: 6.135 * units.inch
    )

    cylinder_bank_parameters bank_params(
        bore: 4.25 * units.inch,
        deck_height: 9.8 * units.inch
    )

    chevy_bbc_stock_intake intake(
        carburetor_cfm: 650.0,
        idle_flow_rate_cfm: 0.007,
        idle_throttle_plate_position: 0.991
    )

    exhaust_system_parameters es_params(
        outlet_flow_rate: k_carb(550.0),
        primary_tube_length: 10.0 * units.inch,
        primary_flow_rate: k_carb(100.0),
        velocity_decay: 1.0, //0.5
        length: 100.0 * units.inch
    )

    label distance(5.0 * units.inch)

    exhaust_system exhaust0(
        es_params,
        length: (180 + 72.0) * units.inch,
        audio_volume: 5.5,
        impulse_response: ir_lib.default_0)
    exhaust_system exhaust1(
        es_params,
        length: 180.0 * units.inch,
        audio_volume: 5.5, 
        impulse_response: ir_lib.default_0)

    cylinder_bank b0(bank_params, angle: -45 * units.deg)
    b0
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.2)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj0,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire1,
            primary_length: distance * 4,
            sound_attenuation: 0.9
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.6)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj1,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire3,
            primary_length: distance * 3,
            sound_attenuation: 1.1
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.6)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj2,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire5,
            primary_length: distance * 2,
            sound_attenuation: 0.8
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.4)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj3,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire7,
            primary_length: distance * 1,
            sound_attenuation: 0.85
        )

    cylinder_bank b1(bank_params, angle: 45.0 * units.deg)
    b1
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.2)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj0,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire2,
            primary_length: distance * 4,
            sound_attenuation: 0.9
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.2)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj1,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire4,
            primary_length: distance * 3,
            sound_attenuation: 1.1
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.6)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj2,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire6,
            primary_length: distance * 2,
            sound_attenuation: 0.8
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.6)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj3,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire8,
            primary_length: distance * 1,
            sound_attenuation: 0.75
        )

    engine
        .add_cylinder_bank(b0)
        .add_cylinder_bank(b1)

    engine.add_crankshaft(c0)

    chevy_454_stock_camshaft camshaft()

    b0.set_cylinder_head (
        chevy_bbc_peanut_port_head(
            intake_camshaft: camshaft.intake_cam_0,
            exhaust_camshaft: camshaft.exhaust_cam_0
        )
    )
    b1.set_cylinder_head (
        chevy_bbc_peanut_port_head(
            intake_camshaft: camshaft.intake_cam_1,
            exhaust_camshaft: camshaft.exhaust_cam_1,
            flip_display: true
        )
    )

    function timing_curve(1000 * units.rpm)
    timing_curve
        .add_sample(0000 * units.rpm, 12 * units.deg)
        .add_sample(1000 * units.rpm, 12 * units.deg)
        .add_sample(2000 * units.rpm, 20 * units.deg)
        .add_sample(3000 * units.rpm, 30 * units.deg)
        .add_sample(4000 * units.rpm, 38 * units.deg)
        .add_sample(5000 * units.rpm, 38 * units.deg)
        .add_sample(6000 * units.rpm, 38 * units.deg)

    engine.add_ignition_module(
        chevy_bbc_distributor(
            wires: wires,
            timing_curve: timing_curve,
            rev_limit: 7000 * units.rpm
        )
    )
}
`,oe=`import "engine_sim.mr"

units units()
constants constants()
impulse_response_library ir_lib()

private node wires {
    output wire1: ignition_wire();
    output wire2: ignition_wire();
    output wire3: ignition_wire();
    output wire4: ignition_wire();
    output wire5: ignition_wire();
    output wire6: ignition_wire();
    output wire7: ignition_wire();
    output wire8: ignition_wire();
}

public node engine_03_for_e1 {
    alias output __out: engine;

    wires wires()

    engine engine(
        name: "Chev. 454 V8",
        starter_torque: 200 * units.lb_ft,
        redline: 5500 * units.rpm,
        fuel: fuel(
            max_turbulence_effect: 3.0,
            burning_efficiency_randomness: 0.5,
            max_burning_efficiency: 0.85),
        throttle_gamma: 1.5
    )

    crankshaft c0(
        throw: 2.0 * units.inch,
        flywheel_mass: 29 * 2 * units.lb,
        mass: 75 * units.lb,
        friction_torque: 10.0 * units.lb_ft,
        moment_of_inertia: 0.22986844776863666 * 2,
        position_x: 0.0,
        position_y: 0.0,
        tdc: constants.pi / 4
    )

    rod_journal rj0(angle: 0.0)
    rod_journal rj1(angle: -constants.pi / 2)
    rod_journal rj2(angle: -3.0 * constants.pi / 2)
    rod_journal rj3(angle: constants.pi)

    c0
        .add_rod_journal(rj0)
        .add_rod_journal(rj1)
        .add_rod_journal(rj2)
        .add_rod_journal(rj3)

    piston_parameters piston_params(
        mass: 880 * units.g,
        blowby: 0,
        compression_height: 1.640 * units.inch,
        wrist_pin_position: 0.0,
        displacement: 0.0
    )

    connecting_rod_parameters cr_params(
        mass: 785.0 * units.g,
        moment_of_inertia: 0.0015884918028487504,
        center_of_mass: 0.0,
        length: 6.135 * units.inch
    )

    cylinder_bank_parameters bank_params(
        bore: 4.25 * units.inch,
        deck_height: 9.8 * units.inch
    )

    chevy_bbc_stock_intake intake(
        carburetor_cfm: 950.0,
        idle_flow_rate_cfm: 0.007,
        idle_throttle_plate_position: 0.995
    )

    exhaust_system_parameters es_params(
        outlet_flow_rate: k_carb(550.0),
        primary_tube_length: 10.0 * units.inch,
        primary_flow_rate: k_carb(90.0),
        velocity_decay: 1.0, //0.5
        volume: 50.0 * units.L
    )

    exhaust_system exhaust0(es_params, audio_volume: 1.0, impulse_response: ir_lib.default_0)
    exhaust_system exhaust1(es_params, audio_volume: 0.1, impulse_response: ir_lib.default_0)

    cylinder_bank b0(bank_params, angle: -45 * units.deg)
    b0
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.2)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj0,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire1
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.6)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj1,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire3
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.6)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj2,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire5
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.4)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj3,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire7
        )

    cylinder_bank b1(bank_params, angle: 45.0 * units.deg)
    b1
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.2)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj0,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire2
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.2)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj1,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire4
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.6)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj2,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire6
        )
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.6)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj3,
            intake: intake,
            exhaust_system: exhaust1,
            ignition_wire: wires.wire8
        )

    engine
        .add_cylinder_bank(b0)
        .add_cylinder_bank(b1)

    engine.add_crankshaft(c0)

    comp_cams_magnum_11_450_8 camshaft()

    b0.set_cylinder_head (
        chevy_bbc_peanut_port_head(
            intake_camshaft: camshaft.intake_cam_0,
            exhaust_camshaft: camshaft.exhaust_cam_0
        )
    )
    b1.set_cylinder_head (
        chevy_bbc_peanut_port_head(
            intake_camshaft: camshaft.intake_cam_1,
            exhaust_camshaft: camshaft.exhaust_cam_1,
            flip_display: true
        )
    )

    function timing_curve(1000 * units.rpm)
    timing_curve
        .add_sample(0000 * units.rpm, 12 * units.deg)
        .add_sample(1000 * units.rpm, 12 * units.deg)
        .add_sample(2000 * units.rpm, 20 * units.deg)
        .add_sample(3000 * units.rpm, 30 * units.deg)
        .add_sample(4000 * units.rpm, 38 * units.deg)
        .add_sample(5000 * units.rpm, 38 * units.deg)
        .add_sample(6000 * units.rpm, 38 * units.deg)

    engine.add_ignition_module(
        chevy_bbc_distributor(
            wires: wires,
            timing_curve: timing_curve,
            rev_limit: 7000 * units.rpm
        )
    )
}
`,se=`import "engine_sim.mr"

units units()
constants constants()
impulse_response_library ir_lib()

private node wires {
    output wire1: ignition_wire();
    output wire2: ignition_wire();
}

public node kohler_ch750 {
    alias output __out: engine;

    engine engine(
        name: "Kohler CH750",
        starter_torque: 50 * units.lb_ft,
        starter_speed: 500 * units.rpm,
        redline: 3600 * units.rpm
    )

    wires wires()

    crankshaft c0(
        throw: 69 * units.mm / 2,
        flywheel_mass: 5 * units.lb,
        mass: 5 * units.lb,
        friction_torque: 10.0 * units.lb_ft,
        moment_of_inertia: 0.22986844776863666 * 0.5,
        position_x: 0.0,
        position_y: 0.0,
        tdc: constants.pi / 4
    )

    rod_journal rj0(angle: 0.0)
    c0
        .add_rod_journal(rj0)

    piston_parameters piston_params(
        mass: 400 * units.g,
        //blowby: k_28inH2O(0.1),
        compression_height: 1.0 * units.inch,
        wrist_pin_position: 0.0,
        displacement: 0.0
    )

    connecting_rod_parameters cr_params(
        mass: 300.0 * units.g,
        moment_of_inertia: 0.0015884918028487504,
        center_of_mass: 0.0,
        length: 4.0 * units.inch
    )

    cylinder_bank_parameters bank_params(
        bore: 83 * units.mm,
        deck_height: (4.0 + 1) * units.inch + 69 * units.mm / 2
    )

    intake intake(
        plenum_volume: 1.0 * units.L,
        plenum_cross_section_area: 10.0 * units.cm2,
        intake_flow_rate: k_carb(50.0),
        idle_flow_rate: k_carb(0.0),
        idle_throttle_plate_position: 0.96,
        throttle_gamma: 1.0
    )

    exhaust_system_parameters es_params(
        outlet_flow_rate: k_carb(300.0),
        primary_tube_length: 10.0 * units.inch,
        primary_flow_rate: k_carb(200.0),
        velocity_decay: 1.0,
        volume: 20.0 * units.L
    )

    exhaust_system exhaust0(
        es_params,
        audio_volume: 1.0,
        impulse_response: ir_lib.default_0
    )

    cylinder_bank b0(bank_params, angle: -45 * units.deg)
    b0
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.1)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj0,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire1
        )

    cylinder_bank b1(bank_params, angle: 45.0 * units.deg)
    b1
        .add_cylinder(
            piston: piston(piston_params, blowby: k_28inH2O(0.1)),
            connecting_rod: connecting_rod(cr_params),
            rod_journal: rj0,
            intake: intake,
            exhaust_system: exhaust0,
            ignition_wire: wires.wire2
        )

    engine
        .add_cylinder_bank(b0)
        .add_cylinder_bank(b1)

    engine.add_crankshaft(c0)

    harmonic_cam_lobe lobe(
        duration_at_50_thou: 160 * units.deg,
        gamma: 1.1,
        lift: 200 * units.thou,
        steps: 100
    )

    vtwin90_camshaft_builder camshaft(
        lobe_profile: lobe,
        lobe_separation: 114 * units.deg,
        base_radius: 500 * units.thou
    )

    b0.set_cylinder_head (
        generic_small_engine_head(
            chamber_volume: 50 * units.cc,
            intake_camshaft: camshaft.intake_cam_0,
            exhaust_camshaft: camshaft.exhaust_cam_0
        )
    )
    b1.set_cylinder_head (
        generic_small_engine_head(
            chamber_volume: 50 * units.cc,
            intake_camshaft: camshaft.intake_cam_1,
            exhaust_camshaft: camshaft.exhaust_cam_1,
            flip_display: true
        )
    )

    function timing_curve(1000 * units.rpm)
    timing_curve
        .add_sample(0000 * units.rpm, 50 * units.deg)
        .add_sample(1000 * units.rpm, 50 * units.deg)
        .add_sample(2000 * units.rpm, 50 * units.deg)
        .add_sample(3000 * units.rpm, 50 * units.deg)
        .add_sample(4000 * units.rpm, 50 * units.deg)

    engine.add_ignition_module(
        vtwin90_distributor(
            wires: wires,
            timing_curve: timing_curve,
            rev_limit: 5000 * units.rpm
        ))
}
`,ce=`module {
    @name:      "Actions"
    @author:    "ATG (Ange Yaghi)"
    @copyright: "Copyright 2022, Ange Yaghi"
}

private import "../types/atomic_types.mr"
private import "../types/conversions.mr"
private import "../types/operations.mr"
private import "../constants/constants.mr"
private import "../constants/units.mr"
private import "../objects/objects.mr"

constants constants()
units units()

public node set_engine => __engine_sim__set_engine {
    input engine [engine];
}

private node _add_rod_journal => __engine_sim__add_rod_journal {
    input rod_journal [rod_journal];
    input crankshaft [crankshaft];
}

public node add_rod_journal {
    input rod_journal;
    input this;
    alias output out: this;

    _add_rod_journal(rod_journal, this)
}

private node _add_slave_journal => __engine_sim__add_slave_journal {
    input rod_journal [rod_journal];
    input rod [connecting_rod];
}

public node add_slave_journal {
    input rod_journal;
    input this;
    alias output out: this;

    _add_slave_journal(rod_journal, this)
}

public node _add_crankshaft => __engine_sim__add_crankshaft {
    input crankshaft [crankshaft];
    input engine [engine];
}

public node add_crankshaft {
    input crankshaft;
    input this;
    alias output out: this;

    _add_crankshaft(crankshaft, engine: this)
}

private node _add_cylinder_bank => __engine_sim__add_cylinder_bank {
    input engine [engine];
    input cylinder_bank [cylinder_bank];
}

public node add_cylinder_bank {
    input cylinder_bank;
    input this;
    alias output __out: this;

    _add_cylinder_bank(engine: this, cylinder_bank)
}

private node _add_cylinder => __engine_sim__add_cylinder {
    input piston [piston];
    input connecting_rod [connecting_rod];
    input rod_journal [rod_journal];
    input exhaust_system [exhaust_system];
    input intake [intake];
    input cylinder_bank [cylinder_bank];
    input ignition_wire [ignition_wire];
    input sound_attenuation [float];
    input primary_length [float];
}

public node add_cylinder {
    input intake;
    input exhaust_system;
    input piston;
    input connecting_rod;
    input rod_journal;
    input ignition_wire;
    input sound_attenuation: 1.0;
    input primary_length: 0.0;
    input this;
    alias output __out: this;

    _add_cylinder(
        piston: piston,
        connecting_rod: connecting_rod,
        rod_journal: rod_journal,
        exhaust_system: exhaust_system,
        intake: intake,
        ignition_wire: ignition_wire,
        cylinder_bank: this,
        sound_attenuation: sound_attenuation,
        primary_length: primary_length
    )
}

private node _add_sample => __engine_sim__add_sample {
    input x [float];
    input y [float];
    input function [function];
}

public node add_sample {
    input x;
    input y;
    input this;
    alias output __out: this;

    _add_sample(x: x, y: y, function: this)
}

private node _add_lobe => __engine_sim__add_lobe {
    input centerline [float];
    input camshaft [camshaft];
}

public node add_lobe {
    input centerline;
    input this;
    alias output __out: this;

    _add_lobe(centerline: centerline, camshaft: this)
}

private node _set_cylinder_head => __engine_sim__set_cylinder_head {
    input head [cylinder_head];
    input bank [cylinder_bank];
}

public node set_cylinder_head {
    input head;
    input this;

    _set_cylinder_head(head: head, bank: this)
}

public node k_28inH2O => __engine_sim__k_28inH2O {
    input flow [float]: 1.0;
    alias output __out [float];
}

public node k_carb => __engine_sim__k_carb {
    input flow [float]: 1.0;
    alias output __out [float];
}

public node circle_area {
    input radius;
    alias output __out:
        constants.pi * radius * radius;
}

public node _connect_wire => __engine_sim__connect_ignition_wire {
    input wire [ignition_wire];
    input ignition_module [ignition_module];
    input angle [float];
}

public node connect_wire {
    input wire;
    input angle;
    input this;
    alias output __out: this;

    _connect_wire(wire: wire, angle: angle, ignition_module: this)
}

private node _add_ignition_module => __engine_sim__add_ignition_module {
    input ignition_module [ignition_module];
    input engine [engine];
}

public node add_ignition_module {
    input ignition_module;
    input this;
    alias output __out: this;

    _add_ignition_module(ignition_module: ignition_module, engine: this)
}

public node _generate_harmonic_cam_lobe => __engine_sim__generate_harmonic_cam_lobe {
    input duration_at_50_thou [float];
    input gamma [float];
    input lift [float];
    input steps [int];
    input function [function];
}

public node harmonic_cam_lobe {
    input duration_at_50_thou: 0.0;
    input gamma: 1.0;
    input lift: 300 * units.thou;
    input steps: 100;
    alias output __out: generated_function;

    function generated_function()
    _generate_harmonic_cam_lobe(
        duration_at_50_thou: duration_at_50_thou,
        gamma: gamma,
        lift: lift,
        steps: steps,
        function: generated_function
    )    
}

public node set_vehicle => __engine_sim__set_vehicle {
    input vehicle [vehicle];
}

private node _add_gear => __engine_sim__add_gear {
    input ratio [float];
    input transmission [transmission];
}

public node add_gear {
    input ratio;
    input this;
    alias output __out: this;

    _add_gear(ratio, this)
}

public node set_transmission => __engine_sim__set_transmission {
    input transmission [transmission];
}
`,le=`module {
    @name:      "Units"
    @author:    "ATG (Ange Yaghi)"
    @copyright: "Copyright 2022, Ange Yaghi"
}

private import "../types/atomic_types.mr"
private import "../types/conversions.mr"

public node constants {
    output pi: 3.14159265359;
}
`,ue=`module {
    @name:      "Units"
    @author:    "ATG (Ange Yaghi)"
    @copyright: "Copyright 2022, Ange Yaghi"
}

private import "constants.mr"

private import "../types/atomic_types.mr"
private import "../types/conversions.mr"
private import "../types/operations.mr"

constants constants()
public node units {
    // Force
    output N: 1.0;
    output lbf: N * 4.44822;

    // Mass
    output kg: 1.0;
    output g: kg / 1000.0;

    output lb: 0.45359237 * kg;

    // Distance
    output m: 1.0;
    output cm: m / 100.0;
    output mm: m / 1000.0;
    output km: m * 1000.0;

    output inch: cm * 2.54;
    output foot: inch * 12.0;
    output thou: inch / 1000.0;

    output mile: m * 1609.344;

    // Time
    output sec: 1.0;
    output minute: 60.0 * sec;
    output hour: 60.0 * minute;

    // Torque
    output Nm: N * m;
    output lb_ft: lbf * foot;

    // Volume
    output m3: 1.0;
    output cc: cm * cm * cm;
    output mL: cc;
    output L: mL * 1000.0;
    output cubic_feet: foot * foot * foot;
    output cubic_inches: inch * inch * inch;
    output gal: 3.785411784 * L;

    // Molecular
    output mol: 1.0;
    output kmol: mol / 1000.0;
    output mmol: kmol / 1000.0;
    output lbmol: mol * 453.59237;

    // Flow-rate
    output mol_per_sec: mol / sec;
    output scfm: 0.002641 * lbmol / minute;

    // Area
    output m2: 1.0;
    output cm2: cm * cm;

    // Pressure
    output Pa: 1.0;
    output kPa: Pa * 1000.0;
    output MPa: kPa * 1000.0;
    output atm: 101.325 * kPa;

    output psi: lb / (inch * inch);
    output psig: psi;
    output inHg: Pa * 3386.3886666666713;
    output inH2O: inHg * 0.0734824;

    // Temperature
    output K: 1.0;
    output K0: 273.15;
    output C: K;
    output F: (5.0 / 9.0) * K;
    output F0: -459.67;

    // Energy
    output J: 1.0;
    output kJ: J * 1000.0;
    output MJ: kJ * 1000.0;

    // Angles
    output rad: 1.0;
    output deg: rad * (constants.pi / 180.0);

    // RPM
    output rpm: 0.104719755;

    // Speed
    output mph: mile / hour;
}

public node unit_names {
    // Pressure
    output inHg: "inHg";
    output mbar: "mbar";
    output millibar: mbar;
    output bar: "bar";
    output kPa: "kPa";
    output psi: "psi";

    // Speed
    output mph: "mph";
    output kph: "kph";
    output american: mph;
    output murican: american;
    output british: mph;
    output european: kph;
    output euro: european;

    // Torque
    output lb_ft: "lb-ft";
    output ft_lb: lb_ft;
    output Nm: "Nm";

    // Power
    output hp: "hp";
    output kW: "kW";
    output horsepower: hp;
    output kilowatt: kW;
}
`,de=`module {
    @name:      "Engine Simulator Library"
    @author:    "ATG (Ange Yaghi)"
    @copyright: "Copyright 2022, Ange Yaghi"
}

// Types
public import "types/atomic_types.mr"
public import "types/conversions.mr"
public import "types/operations.mr"

// Actions
public import "actions/actions.mr"

// Objects
public import "objects/objects.mr"

// Constants
public import "constants/constants.mr"
public import "constants/units.mr"

// Infrastructure
public import "infrastructure/infrastructure.mr"

// Library
public import "part-library/part_library.mr"
public import "sound-library/impulse_responses.mr"

// Utilities
public import "utilities/utilities.mr"

// Application settings
public import "settings/application_settings.mr"
`,fe=`module {
    @name:      "Infrastructure"
    @author:    "ATG (Ange Yaghi)"
    @copyright: "Copyright 2022, Ange Yaghi"
}

public node label {
    input in;
    alias output _out: in;
}
`,pe=`module {
    @name:      "Objects"
    @author:    "ATG (Ange Yaghi)"
    @copyright: "Copyright 2022, Ange Yaghi"
}

private import "../types/atomic_types.mr"
private import "../types/conversions.mr"
private import "../types/operations.mr"
private import "../constants/units.mr"
private import "../actions/actions.mr"

units units()

// Channels
public node engine_channel => __engine_sim__engine_channel { /* void */ }
public node crankshaft_channel => __engine_sim__crankshaft_channel { /* void */ }
public node rod_journal_channel => __engine_sim__rod_journal { /* void */ }
public node connecting_rod_channel => __engine_sim__connecting_rod_channel { /* void */ }
public node piston_channel => __engine_sim__piston_channel { /* void */ }
public node cylinder_bank_channel => __engine_sim__cylinder_bank_channel { /* void */ }
public node function_channel => __engine_sim__function_channel { /* void */ }
public node cylinder_head_channel => __engine_sim__cylinder_head_channel { /* void */ }
public node camshaft_channel => __engine_sim__camshaft_channel { /* void */ }
public node intake_channel => __engine_sim__intake_channel { /* void */ }
public node exhaust_system_channel => __engine_sim__exhaust_system_channel { /* void */ }
public node ignition_module_channel => __engine_sim__ignition_module_channel { /* void */ }
public node ignition_wire_channel => __engine_sim__ignition_wire_channel { /* void */ }
public node fuel_channel => __engine_sim__fuel_channel { /* void */ }
public node impulse_response_channel => __engine_sim__impulse_response_channel { /* void */ }
public node valvetrain_channel => __engine_sim__valvetrain_channel { /* void */ }
public node vehicle_channel => __engine_sim__vehicle_channel { /* void */ }
public node transmission_channel => __engine_sim__transmission_channel { /* void */ }
public node throttle_channel => __engine_sim__throttle_channel { /* void */ }

private node turbulence_to_flame_speed_ratio_default {
    alias output __out:
        function(5.0)
            .add_sample(0.0, 3.0)
            .add_sample(5.0, 1.5 * 5.0)
            .add_sample(10.0, 1.5 * 10.0)
            .add_sample(15.0, 1.5 * 15.0)
            .add_sample(20.0, 1.5 * 20.0)
            .add_sample(25.0, 1.5 * 25.0)
            .add_sample(30.0, 1.5 * 30.0)
            .add_sample(35.0, 1.5 * 35.0)
            .add_sample(40.0, 1.5 * 40.0)
            .add_sample(45.0, 1.5 * 45.0);
}

public node fuel => __engine_sim__fuel {
    input name [string]: "Gasoline [Default]";
    input molecular_mass [float]: 100 * units.g;
    input energy_density [float]: 48.1 * units.kJ / units.g;
    input density [float]: 0.755 * units.kg / units.L;
    input molecular_afr [float]: 25 / 2.0;
    input turbulence_to_flame_speed_ratio [function]:
        turbulence_to_flame_speed_ratio_default();
    input max_burning_efficiency [float]: 0.8;
    input burning_efficiency_randomness [float]: 0.5;
    input low_efficiency_attenuation [float]: 0.6;
    input max_turbulence_effect [float]: 2.0;
    input max_dilution_effect [float]: 10.0;
    alias output __out [fuel_channel];
}

// Engine
public node engine_parameters {
    input name: "";
    input redline: 6000 * units.rpm;
    input starter_speed: 200 * units.rpm;
    input starter_torque: 200 * units.lb_ft;
    input fuel: fuel();
}

private node _engine => __engine_sim__engine {
    input name [string];
    
    input redline [float];
    input starter_speed [float];
    input starter_torque [float];
    input dyno_min_speed [float];
    input dyno_max_speed [float];
    input dyno_hold_step [float];

    input fuel [fuel];
    input throttle [throttle_channel];

    input simulation_frequency [float];
    input hf_gain [float];
    input jitter [float];
    input noise [float];

    alias output __out [engine_channel];
}

public node engine {
    input params: engine_parameters();
    input name: params.name;

    input redline: params.redline;
    input starter_speed: params.starter_speed;
    input starter_torque: params.starter_torque;
    input dyno_min_speed: 1000 * units.rpm;
    input dyno_max_speed: redline;
    input dyno_hold_step: 100 * units.rpm;

    input fuel: params.fuel;
    input throttle_gamma: 1.0;
    input throttle:
        direct_throttle_linkage(gamma: throttle_gamma);

    input simulation_frequency: 10000;
    input hf_gain: 0.01;
    input jitter: 0.5;
    input noise: 1.0;

    alias output __out [_engine]:
        _engine(
            name: name,

            redline: redline,
            starter_speed: starter_speed,
            starter_torque: starter_torque,
            dyno_min_speed: dyno_min_speed,
            dyno_max_speed: dyno_max_speed,
            dyno_hold_step: dyno_hold_step,

            fuel: fuel,
            throttle: throttle,

            simulation_frequency: simulation_frequency,
            hf_gain: hf_gain,
            jitter: jitter,
            noise: noise
        );
}

public node direct_throttle_linkage => __engine_sim__direct_throttle_linkage {
    input gamma [float]: 1.0;
    alias output __out [throttle_channel];
}

public node governor => __engine_sim__governor {
    input min_speed [float]: 1.0;
    input max_speed [float]: 1.0;
    input min_v [float]: -2.0;
    input max_v [float]: 2.0;
    input k_s [float]: 1.0;
    input k_d [float]: 300.0;
    input gamma [float]: 0.1;
    alias output __out [throttle_channel];
}

// Crankshaft
public node crankshaft_parameter_defaults {
    input throw: 0.0;
    input flywheel_mass: 0.0;
    input mass: 0.0;
    input friction_torque: 0.0;
    input moment_of_inertia: 0.0;
    input position_x: 0.0;
    input position_y: 0.0;
    input tdc: 0.0;
}

private node _crankshaft => __engine_sim__crankshaft {
    input throw [float]: 0.0;
    input flywheel_mass [float]: 0.0;
    input mass [float]: 0.0;
    input friction_torque [float]: 0.0;
    input moment_of_inertia [float]: 0.0;
    input position_x [float]: 0.0;
    input position_y [float]: 0.0;
    input tdc [float]: 0.0;
    alias output __out [crankshaft_channel];
}

public node crankshaft {
    input params: crankshaft_parameter_defaults();
    input throw: params.throw;
    input flywheel_mass: params.flywheel_mass;
    input mass: params.mass;
    input friction_torque: params.friction_torque;
    input moment_of_inertia: params.moment_of_inertia;
    input position_x: params.position_x;
    input position_y: params.position_y;
    input tdc: params.tdc;
    alias output __out [_crankshaft]:
        _crankshaft(
            throw: throw,
            flywheel_mass: flywheel_mass,
            mass: mass,
            friction_torque: friction_torque,
            moment_of_inertia: moment_of_inertia,
            position_x: position_x,
            position_y: position_y,
            tdc: tdc
        );
}

// Rod Journal
public node rod_journal => __engine_sim__rod_journal {
    input angle [float]: 0;
    alias output __out [rod_journal_channel];
}

// Connecting Rod
private node connecting_rod_parameter_defaults {
    input mass: 0.0;
    input moment_of_inertia: 0.0;
    input center_of_mass: 0.0;
    input length: 0.0;
    input slave_throw: 0.0;
}

public node connecting_rod_parameters {
    input copy: connecting_rod_parameter_defaults();
    input mass: copy.mass;
    input moment_of_inertia: copy.moment_of_inertia;
    input center_of_mass: copy.center_of_mass;
    input length: copy.length;
    input slave_throw: copy.slave_throw;
}

private node _connecting_rod => __engine_sim__connecting_rod {
    input mass [float];
    input moment_of_inertia [float];
    input center_of_mass [float];
    input length [float];
    input slave_throw [float];
    alias output __out [connecting_rod_channel];
}

public node connecting_rod {
    input params: connecting_rod_parameters();
    alias output __out [_connecting_rod]:
        _connecting_rod(
            mass: params.mass,
            moment_of_inertia: params.moment_of_inertia,
            center_of_mass: params.center_of_mass,
            length: params.length,
            slave_throw: params.slave_throw
        );
}

// Piston
public node piston_parameters {
    input blowby: 0.0;
    input compression_height: 0.0;
    input wrist_pin_position: 0.0;
    input wrist_pin_location: 0.0;
    input displacement: 0.0;
    input mass: 0.0;
}

private node _piston => __engine_sim__piston {
    input mass [float]: 0.0;
    input blowby [float]: 0.0;
    input compression_height [float]: 0.0;
    input wrist_pin_position [float]: 0.0;
    input displacement [float]: 0.0;
    alias output __out [piston_channel];
}

public node piston {
    input params: piston_parameters();
    input blowby: params.blowby;
    alias output __out [_piston]:
        _piston(
            mass: params.mass,
            blowby: blowby,
            compression_height: params.compression_height,
            wrist_pin_position: params.wrist_pin_position,
            displacement: params.displacement
        );
}

// Cylinder Bank
public node cylinder_bank_parameters {
    input angle: 0.0;
    input bore: 0.0;
    input deck_height: 0.0;
    input position_x: 0.0;
    input position_y: 0.0;
    input display_depth: 0.5;
}

private node _cylinder_bank => __engine_sim__cylinder_bank {
    input angle [float]: 0.0;
    input bore [float]: 0.0;
    input deck_height [float]: 0.0;
    input position_x [float]: 0.0;
    input position_y [float]: 0.0;
    input display_depth [float]: 0.6;
    alias output __out [cylinder_bank_channel];
}

public node cylinder_bank {
    input parameters: cylinder_bank_parameters();
    input angle: parameters.angle;
    input bore: parameters.bore;
    input deck_height: parameters.deck_height;
    input position_x: parameters.position_x;
    input position_y: parameters.position_y;
    input display_depth: parameters.display_depth;
    alias output __out [_cylinder_bank]:
        _cylinder_bank(
            angle: angle,
            bore: bore,
            deck_height: deck_height,
            position_x: position_x,
            position_y: position_y,
            display_depth: display_depth
        );
}

// Function
public node function => __engine_sim__function {
    input filter_radius [float]: 1.0;
    alias output __out [function_channel];
}

// Cylinder
public node cylinder_friction_parameter_defaults {
    output friction_k: 0.06;
    output breakaway_friction: 0.0;
    output breakaway_friction_velocity: 0.0;
    output viscous_friction_coefficient: 0.0;
}

public node cylinder_friction_parameters {
    input copy: cylinder_friction_parameter_defaults();
    input friction_k: copy.friction_k;
    input breakaway_friction: copy.breakaway_friction;
    input breakaway_friction_velocity: copy.breakaway_friction_velocity;
    input viscous_friction_coefficient: copy.viscous_friction_coefficient;
}

// Valvetrain
public node standard_valvetrain => __engine_sim__standard_valvetrain {
    input intake_camshaft [camshaft];
    input exhaust_camshaft [camshaft];
    alias output __out [valvetrain_channel];
}

public node vtec_valvetrain => __engine_sim__vtec_valvetrain {
    input vtec_intake_camshaft [camshaft];
    input vtec_exhaust_camshaft [camshaft];
    input intake_camshaft [camshaft];
    input exhaust_camshaft [camshaft];

    input min_rpm [float]: 5800 * units.rpm;
    input min_speed [float]: 10 * units.mph;
    input manifold_vacuum [float]: 1.0 * units.atm - 5.0 * units.inHg;
    input min_throttle_position [float]: 0.3;

    alias output __out [valvetrain_channel];
}

// Cylinder Head
public node cylinder_head_parameters {
    input intake_port_flow: function();
    input exhaust_port_flow: function();
    input chamber_volume: 118.0 * units.cc;

    input intake_runner_volume: 300.0 * units.cc;
    input intake_runner_cross_section_area: circle_area(0.75 * units.inch);

    input exhaust_runner_volume: 300.0 * units.cc;
    input exhaust_runner_cross_section_area: circle_area(0.85 * units.inch);

    input flip_display: false;
}

private node _cylinder_head => __engine_sim__cylinder_head {
    input intake_port_flow [function];
    input exhaust_port_flow [function];
    input valvetrain [valvetrain_channel];
    input chamber_volume [float];
    input intake_runner_volume [float];
    input intake_runner_cross_section_area [float];
    input exhaust_runner_volume [float];
    input exhaust_runner_cross_section_area [float];
    input flip_display [bool];
    alias output __out [cylinder_head_channel];
}

public node generic_cylinder_head {
    input parameters: cylinder_head_parameters();
    input valvetrain;

    input intake_port_flow: parameters.intake_port_flow;
    input exhaust_port_flow: parameters.exhaust_port_flow;

    input chamber_volume: parameters.chamber_volume;

    input intake_runner_volume: parameters.intake_runner_volume;
    input intake_runner_cross_section_area: parameters.intake_runner_cross_section_area;

    input exhaust_runner_volume: parameters.exhaust_runner_volume;
    input exhaust_runner_cross_section_area: parameters.exhaust_runner_cross_section_area;

    input flip_display: parameters.flip_display;

    alias output __out [_cylinder_head]:
        _cylinder_head(
            intake_port_flow: intake_port_flow,
            exhaust_port_flow: exhaust_port_flow,
            chamber_volume: chamber_volume,
            intake_runner_volume: intake_runner_volume,
            intake_runner_cross_section_area: intake_runner_cross_section_area,
            exhaust_runner_volume: exhaust_runner_volume,
            exhaust_runner_cross_section_area: exhaust_runner_cross_section_area,
            flip_display: flip_display,
            valvetrain: valvetrain
        );
}

public node cylinder_head {
    input parameters: cylinder_head_parameters();

    input intake_camshaft;
    input exhaust_camshaft;

    input intake_port_flow: parameters.intake_port_flow;
    input exhaust_port_flow: parameters.exhaust_port_flow;

    input chamber_volume: parameters.chamber_volume;

    input intake_runner_volume: parameters.intake_runner_volume;
    input intake_runner_cross_section_area: parameters.intake_runner_cross_section_area;

    input exhaust_runner_volume: parameters.exhaust_runner_volume;
    input exhaust_runner_cross_section_area: parameters.exhaust_runner_cross_section_area;

    input flip_display: parameters.flip_display;

    alias output __out [_cylinder_head]:
        generic_cylinder_head(
            intake_port_flow: intake_port_flow,
            exhaust_port_flow: exhaust_port_flow,
            chamber_volume: chamber_volume,
            intake_runner_volume: intake_runner_volume,
            intake_runner_cross_section_area: intake_runner_cross_section_area,
            exhaust_runner_volume: exhaust_runner_volume,
            exhaust_runner_cross_section_area: exhaust_runner_cross_section_area,
            flip_display: flip_display,
            valvetrain: standard_valvetrain(
                intake_camshaft: intake_camshaft,
                exhaust_camshaft: exhaust_camshaft
            )
        );
}

// Camshaft
public node camshaft_parameters {
    input advance: 0.0;
    input base_radius: 0.0;
    input lobe_profile: function();
}

private node _camshaft => __engine_sim__camshaft {
    input advance [float];
    input base_radius [float];
    input lobe_profile [function];
    alias output __out [camshaft_channel];
}

public node camshaft {
    input parameters: camshaft_parameters();
    input advance: parameters.advance;
    input base_radius: parameters.base_radius;
    input lobe_profile: parameters.lobe_profile;
    alias output __out [_camshaft]:
        _camshaft(
            advance: advance,
            base_radius: base_radius,
            lobe_profile: lobe_profile
        );
}

// Intake
public node intake_parameters {
    input plenum_volume: 2.0 * units.L;
    input plenum_cross_section_area: 100.0 * units.cm2;
    input intake_flow_rate: 0.0;
    input idle_flow_rate: 0.0;
    input molecular_afr: (25.0 / 2.0);
    input idle_throttle_plate_position: 0.975;
    input throttle_gamma: 2.0;
    input runner_length: 4.0 * units.inch;
    input runner_flow_rate: k_carb(200.0);
    input velocity_decay: 0.25;
}

private node _intake => __engine_sim__intake {
    input plenum_volume [float];
    input plenum_cross_section_area [float];
    input intake_flow_rate [float];
    input idle_flow_rate [float];
    input runner_flow_rate [float];
    input molecular_afr [float];
    input idle_throttle_plate_position [float];
    input throttle_gamma [float];
    input runner_length [float];
    input velocity_decay [float];
    alias output __out [intake_channel];
}

public node intake {
    input parameters: intake_parameters();
    input plenum_volume: parameters.plenum_volume;
    input plenum_cross_section_area: parameters.plenum_cross_section_area;
    input intake_flow_rate: parameters.intake_flow_rate;
    input idle_flow_rate: parameters.idle_flow_rate;
    input runner_flow_rate: parameters.runner_flow_rate;
    input molecular_afr: parameters.molecular_afr;
    input idle_throttle_plate_position: parameters.idle_throttle_plate_position;
    input throttle_gamma: parameters.throttle_gamma;
    input runner_length: parameters.runner_length;
    input velocity_decay: parameters.velocity_decay;
    alias output __out [_intake]:
        _intake(
            plenum_volume: plenum_volume,
            plenum_cross_section_area: plenum_cross_section_area,
            intake_flow_rate: intake_flow_rate,
            idle_flow_rate: idle_flow_rate,
            runner_flow_rate: runner_flow_rate,
            molecular_afr: molecular_afr,
            idle_throttle_plate_position: idle_throttle_plate_position,
            throttle_gamma: throttle_gamma,
            runner_length: runner_length,
            velocity_decay: velocity_decay
        );
}

// Exhaust System
public node impulse_response => __engine_sim__impulse_response {
    input filename [string];
    input volume [float]: 1.0;
    alias output __out [impulse_response_channel];
}

public node exhaust_system_parameters {
    input volume: 100.0 * units.L;
    input length: volume / collector_cross_section_area;
    input collector_cross_section_area: circle_area(2.0 * units.inch);
    input outlet_flow_rate: k_carb(1000.0);
    input primary_tube_length: 10.0 * units.inch;
    input primary_flow_rate: k_carb(100.0);
    input audio_volume: 1.0;
    input velocity_decay: 1.0;
}

private node _exhaust_system => __engine_sim__exhaust_system {
    input length [float];
    input collector_cross_section_area [float];
    input outlet_flow_rate [float];
    input primary_tube_length [float];
    input primary_flow_rate [float];
    input audio_volume [float];
    input velocity_decay [float];
    input impulse_response [impulse_response];
    alias output __out [exhaust_system_channel];
}

public node exhaust_system {
    input parameters: exhaust_system_parameters();
    input length: parameters.length;
    input collector_cross_section_area: parameters.collector_cross_section_area;
    input outlet_flow_rate: parameters.outlet_flow_rate;   
    input primary_tube_length: parameters.primary_tube_length;
    input primary_flow_rate: parameters.primary_flow_rate;
    input audio_volume: parameters.audio_volume;
    input velocity_decay: parameters.velocity_decay;
    input impulse_response;
    alias output __out [_exhaust_system]:
        _exhaust_system(
            length: length,
            collector_cross_section_area: collector_cross_section_area,
            outlet_flow_rate: outlet_flow_rate,
            primary_tube_length: primary_tube_length,
            primary_flow_rate: primary_flow_rate,
            audio_volume: audio_volume,
            velocity_decay: velocity_decay,
            impulse_response: impulse_response
        );
}

// Ignition Module
public node ignition_module => __engine_sim__ignition_module {
    input timing_curve [function];
    input rev_limit [float]: 7000.0 * units.rpm;
    input limiter_duration [float]: 0.5 * units.sec;
    alias output __out [ignition_module_channel];
}

public node ignition_wire => __engine_sim__ignition_wire {
    alias output __out [ignition_wire_channel];
}

public node vehicle => __engine_sim__vehicle {
    input mass [float]: 1000 * units.kg;
    input drag_coefficient [float]: 0.25;
    input cross_sectional_area [float]: (72 * units.inch) * (72 * units.inch);
    input diff_ratio [float]: 3.42;
    input tire_radius [float]: 10 * units.inch;
    input rolling_resistance [float]: 2000;

    alias output __out [vehicle_channel];
}

public node transmission => __engine_sim__transmission {
    input max_clutch_torque [float]: 1000 * units.lb_ft;
    alias output __out [transmission_channel];
}
`,me=`public import "parts/cam_lobes.mr"
public import "parts/camshafts.mr"
public import "parts/heads.mr"
public import "parts/intakes.mr"
public import "parts/ignition_modules.mr"
`,he=`private import "engine_sim.mr"

units units()

private node add_sym_sample {
    input angle;
    input lift;
    input this;
    alias output __out: this;

    this.add_sample(angle * units.deg, lift * units.thou)
    this.add_sample(-angle * units.deg, lift * units.thou)
}

public node stock_454_intake_lobe_profile {
    alias output __out:
        harmonic_cam_lobe(
            duration_at_50_thou: 194 * units.deg,
            gamma: 0.8,
            lift: 390 * units.thou,
            steps: 100
        );
}

public node stock_454_exhaust_lobe_profile {
    alias output __out:
        harmonic_cam_lobe(
            duration_at_50_thou: 202 * units.deg,
            gamma: 0.8,
            lift: 409 * units.thou,
            steps: 100
        );
}

public node comp_cams_magnum_11_450_8_lobe_profile {
    alias output __out:
        harmonic_cam_lobe(
            duration_at_50_thou: 232 * units.deg,
            gamma: 0.75,
            lift: 578 * units.thou,
            steps: 100
        );
}

public node comp_cams_magnum_11_470_8_lobe_profile {
    alias output __out:
        harmonic_cam_lobe(
            duration_at_50_thou: 252 * units.deg,
            gamma: 0.8,
            lift: 612 * units.thou,
            steps: 100
        );
}
`,ge=`private import "cam_lobes.mr"

private import "engine_sim.mr"

units units()

public node chevy_bbc_camshaft_builder {
    input lobe_profile: stock_454_intake_lobe_profile();
    input intake_lobe_profile: lobe_profile;
    input exhaust_lobe_profile: lobe_profile;
    input lobe_separation: 114.0 * units.deg;
    input intake_lobe_center: lobe_separation;
    input exhaust_lobe_center: lobe_separation;
    input advance: 0.0 * units.deg;
    input base_radius: 0.75 * units.inch;

    output intake_cam_0: _intake_cam_0;
    output intake_cam_1: _intake_cam_1;
    output exhaust_cam_0: _exhaust_cam_0;
    output exhaust_cam_1: _exhaust_cam_1;

    camshaft_parameters params(
        advance: advance,
        base_radius: base_radius
    )

    camshaft _intake_cam_0(params, lobe_profile: intake_lobe_profile)
    camshaft _intake_cam_1(params, lobe_profile: intake_lobe_profile)
    camshaft _exhaust_cam_0(params, lobe_profile: exhaust_lobe_profile)
    camshaft _exhaust_cam_1(params, lobe_profile: exhaust_lobe_profile)

    label rot90(90 * units.deg)
    label rot360(360 * units.deg)

    _exhaust_cam_0
        .add_lobe(rot360 - exhaust_lobe_center)
        .add_lobe(rot360 - exhaust_lobe_center + 3 * rot90)
        .add_lobe(rot360 - exhaust_lobe_center + 5 * rot90)
        .add_lobe(rot360 - exhaust_lobe_center + 6 * rot90)

    _exhaust_cam_1
        .add_lobe(rot360 - exhaust_lobe_center + 7 * rot90)
        .add_lobe(rot360 - exhaust_lobe_center + 2 * rot90)
        .add_lobe(rot360 - exhaust_lobe_center + 4 * rot90)
        .add_lobe(rot360 - exhaust_lobe_center + 1 * rot90)

    _intake_cam_0
        .add_lobe(rot360 + intake_lobe_center)
        .add_lobe(rot360 + intake_lobe_center + 3 * rot90)
        .add_lobe(rot360 + intake_lobe_center + 5 * rot90)
        .add_lobe(rot360 + intake_lobe_center + 6 * rot90)

    _intake_cam_1
        .add_lobe(rot360 + intake_lobe_center + 7 * rot90)
        .add_lobe(rot360 + intake_lobe_center + 2 * rot90)
        .add_lobe(rot360 + intake_lobe_center + 4 * rot90)
        .add_lobe(rot360 + intake_lobe_center + 1 * rot90)
}

public node vtwin_camshaft_builder {
    input lobe_profile;
    input intake_lobe_profile: lobe_profile;
    input exhaust_lobe_profile: lobe_profile;
    input lobe_separation: 114.0 * units.deg;
    input intake_lobe_center: lobe_separation;
    input exhaust_lobe_center: lobe_separation;
    input advance: 0.0 * units.deg;
    input base_radius: 0.75 * units.inch;
    input angle: 90 * 3 * units.deg;

    output intake_cam_0: _intake_cam_0;
    output intake_cam_1: _intake_cam_1;
    output exhaust_cam_0: _exhaust_cam_0;
    output exhaust_cam_1: _exhaust_cam_1;

    camshaft_parameters params(
        advance: advance,
        base_radius: base_radius
    )

    camshaft _intake_cam_0(params, lobe_profile: intake_lobe_profile)
    camshaft _intake_cam_1(params, lobe_profile: intake_lobe_profile)
    camshaft _exhaust_cam_0(params, lobe_profile: exhaust_lobe_profile)
    camshaft _exhaust_cam_1(params, lobe_profile: exhaust_lobe_profile)

    label rot90(90 * units.deg)
    label rot360(360 * units.deg)

    _exhaust_cam_0
        .add_lobe(rot360 - exhaust_lobe_center)
    _exhaust_cam_1
        .add_lobe(rot360 - exhaust_lobe_center + angle)
    _intake_cam_0
        .add_lobe(rot360 + intake_lobe_center)
    _intake_cam_1
        .add_lobe(rot360 + intake_lobe_center + angle)
}

public node vtwin90_camshaft_builder {
    input lobe_profile;
    input intake_lobe_profile: lobe_profile;
    input exhaust_lobe_profile: lobe_profile;
    input lobe_separation: 114.0 * units.deg;
    input intake_lobe_center: lobe_separation;
    input exhaust_lobe_center: lobe_separation;
    input advance: 0.0 * units.deg;
    input base_radius: 0.75 * units.inch;

    output intake_cam_0: camshaft.intake_cam_0;
    output intake_cam_1: camshaft.intake_cam_1;
    output exhaust_cam_0: camshaft.exhaust_cam_0;
    output exhaust_cam_1: camshaft.exhaust_cam_1;

    vtwin_camshaft_builder camshaft(
        lobe_profile: lobe_profile,
        intake_lobe_profile: intake_lobe_profile,
        exhaust_lobe_profile: exhaust_lobe_profile,
        lobe_separation: lobe_separation,
        intake_lobe_center: intake_lobe_center,
        exhaust_lobe_center: exhaust_lobe_center,
        advance: advance,
        base_radius: base_radius,
        angle: 90 * 3 * units.deg
    )
}

public node chevy_454_stock_camshaft {
    alias output __out:
        chevy_bbc_camshaft_builder(
            advance: 0 * units.deg,
            intake_lobe_profile: stock_454_intake_lobe_profile(),
            exhaust_lobe_profile: stock_454_exhaust_lobe_profile(),
            intake_lobe_center: 108 * units.deg,
            exhaust_lobe_center: 113 * units.deg);
}

public node comp_cams_magnum_11_450_8 {
    alias output __out:
        chevy_bbc_camshaft_builder(
            lobe_profile: comp_cams_magnum_11_450_8_lobe_profile(),
            lobe_separation: 110 * units.deg,
            advance: 4.0 * units.deg,
            base_radius: 1000.0 * units.thou);
}

public node comp_cams_magnum_11_470_8 {
    alias output __out:
        chevy_bbc_camshaft_builder(
            lobe_profile: comp_cams_magnum_11_470_8_lobe_profile(),
            lobe_separation: 110 * units.deg,
            advance: 4.0 * units.deg,
            base_radius: 1000.0 * units.thou);
}
`,_e=`private import "engine_sim.mr"

units units()

public node add_flow_sample {
    input lift;
    input flow;
    input this;
    alias output __out: this;

    this.add_sample(lift * units.thou, k_28inH2O(flow))
}

public node chevy_bbc_peanut_port_head {
    input intake_camshaft;
    input exhaust_camshaft;
    input flip_display: false;
    alias output __out: head;

    function intake_flow(50 * units.thou)
    intake_flow
        .add_flow_sample(0, 0)
        .add_flow_sample(50, 25)
        .add_flow_sample(100, 75)
        .add_flow_sample(150, 100)
        .add_flow_sample(200, 130)
        .add_flow_sample(250, 180)
        .add_flow_sample(300, 190)
        .add_flow_sample(350, 220)
        .add_flow_sample(400, 240)
        .add_flow_sample(450, 250)
        .add_flow_sample(500, 260)
        .add_flow_sample(550, 260)
        .add_flow_sample(600, 260)
        .add_flow_sample(650, 255)
        .add_flow_sample(700, 250)

    function exhaust_flow(50 * units.thou)
    exhaust_flow
        .add_flow_sample(0, 0)
        .add_flow_sample(50, 25)
        .add_flow_sample(100, 50)
        .add_flow_sample(150, 75)
        .add_flow_sample(200, 100)
        .add_flow_sample(250, 125)
        .add_flow_sample(300, 160)
        .add_flow_sample(350, 175)
        .add_flow_sample(400, 180)
        .add_flow_sample(450, 190)
        .add_flow_sample(500, 200)
        .add_flow_sample(550, 205)
        .add_flow_sample(600, 210)
        .add_flow_sample(650, 210)
        .add_flow_sample(700, 210)

    cylinder_head head(
        chamber_volume: 118.0 * units.cc,
        intake_runner_volume: 189.0 * units.cc,
        intake_runner_cross_section_area: 37.8 * units.cm2,

        intake_port_flow: intake_flow,
        exhaust_port_flow: exhaust_flow,
        intake_camshaft: intake_camshaft,
        exhaust_camshaft: exhaust_camshaft,
        flip_display: flip_display
    )
}

public node edelbrock_6055_rectangle_port {
    input intake_camshaft;
    input exhaust_camshaft;
    input flip_display: false;
    alias output __out: head;

    function intake_flow(50 * units.thou)
    intake_flow
        .add_flow_sample(0, 0)
        .add_flow_sample(50, 25)
        .add_flow_sample(100, 76)
        .add_flow_sample(150, 100)
        .add_flow_sample(200, 146)
        .add_flow_sample(250, 175)
        .add_flow_sample(300, 212)
        .add_flow_sample(350, 230)
        .add_flow_sample(400, 255)
        .add_flow_sample(450, 275)
        .add_flow_sample(500, 294)
        .add_flow_sample(550, 300)
        .add_flow_sample(600, 314)
        .add_flow_sample(650, 314)
        .add_flow_sample(700, 314)

    function exhaust_flow(50 * units.thou)
    exhaust_flow
        .add_flow_sample(0, 0)
        .add_flow_sample(50, 25)
        .add_flow_sample(100, 70)
        .add_flow_sample(150, 100)
        .add_flow_sample(200, 132)
        .add_flow_sample(250, 140)
        .add_flow_sample(300, 156)
        .add_flow_sample(350, 170)
        .add_flow_sample(400, 181)
        .add_flow_sample(450, 191)
        .add_flow_sample(500, 207)
        .add_flow_sample(550, 214)
        .add_flow_sample(600, 228)
        .add_flow_sample(650, 228)
        .add_flow_sample(700, 228)

    cylinder_head head(
        chamber_volume: 118.0 * units.cc,
        intake_runner_volume: 315.0 * units.cc,
        intake_runner_cross_section_area: 78.75 * units.cm2,

        intake_port_flow: intake_flow,
        exhaust_port_flow: exhaust_flow,
        intake_camshaft: intake_camshaft,
        exhaust_camshaft: exhaust_camshaft,
        flip_display: flip_display
    )
}

public node generic_small_engine_head {
    input intake_camshaft;
    input exhaust_camshaft;
    input chamber_volume: 100.0 * units.cc;
    input intake_runner_volume: 100.0 * units.cc;
    input intake_runner_cross_section_area: 30.0 * units.cm2;
    input exhaust_runner_volume: 100.0 * units.cc;
    input exhaust_runner_cross_section_area: 30.0 * units.cm2;

    input flow_attenuation: 1.0;
    input lift_scale: 1.0;
    input flip_display: false;
    alias output __out: head;

    function intake_flow(50 * units.thou)
    intake_flow
        .add_flow_sample(0 * lift_scale, 0 * flow_attenuation)
        .add_flow_sample(50 * lift_scale, 25 * flow_attenuation)
        .add_flow_sample(100 * lift_scale, 75 * flow_attenuation)
        .add_flow_sample(150 * lift_scale, 100 * flow_attenuation)
        .add_flow_sample(200 * lift_scale, 130 * flow_attenuation)
        .add_flow_sample(250 * lift_scale, 180 * flow_attenuation)
        .add_flow_sample(300 * lift_scale, 190 * flow_attenuation)
        .add_flow_sample(350 * lift_scale, 220 * flow_attenuation)
        .add_flow_sample(400 * lift_scale, 240 * flow_attenuation)
        .add_flow_sample(450 * lift_scale, 250 * flow_attenuation)
        .add_flow_sample(500 * lift_scale, 260 * flow_attenuation)
        .add_flow_sample(550 * lift_scale, 260 * flow_attenuation)
        .add_flow_sample(600 * lift_scale, 260 * flow_attenuation)
        .add_flow_sample(650 * lift_scale, 255 * flow_attenuation)
        .add_flow_sample(700 * lift_scale, 250 * flow_attenuation)

    function exhaust_flow(50 * units.thou)
    exhaust_flow
        .add_flow_sample(0 * lift_scale, 0 * flow_attenuation)
        .add_flow_sample(50 * lift_scale, 25 * flow_attenuation)
        .add_flow_sample(100 * lift_scale, 50 * flow_attenuation)
        .add_flow_sample(150 * lift_scale, 75 * flow_attenuation)
        .add_flow_sample(200 * lift_scale, 100 * flow_attenuation)
        .add_flow_sample(250 * lift_scale, 125 * flow_attenuation)
        .add_flow_sample(300 * lift_scale, 160 * flow_attenuation)
        .add_flow_sample(350 * lift_scale, 175 * flow_attenuation)
        .add_flow_sample(400 * lift_scale, 180 * flow_attenuation)
        .add_flow_sample(450 * lift_scale, 190 * flow_attenuation)
        .add_flow_sample(500 * lift_scale, 200 * flow_attenuation)
        .add_flow_sample(550 * lift_scale, 205 * flow_attenuation)
        .add_flow_sample(600 * lift_scale, 210 * flow_attenuation)
        .add_flow_sample(650 * lift_scale, 210 * flow_attenuation)
        .add_flow_sample(700 * lift_scale, 210 * flow_attenuation)

    cylinder_head head(
        chamber_volume: chamber_volume,
        intake_runner_volume: intake_runner_volume,
        intake_runner_cross_section_area: intake_runner_cross_section_area,
        exhaust_runner_volume: exhaust_runner_volume,
        exhaust_runner_cross_section_area: exhaust_runner_cross_section_area,

        intake_port_flow: intake_flow,
        exhaust_port_flow: exhaust_flow,
        intake_camshaft: intake_camshaft,
        exhaust_camshaft: exhaust_camshaft,
        flip_display: flip_display
    )
}
`,ve=`private import "engine_sim.mr"

units units()
label cycle(2 * 360 * units.deg)

public node chevy_bbc_distributor {
    input wires;
    input timing_curve;
    input rev_limit: 5500 * units.rpm;
    alias output __out:
        ignition_module(timing_curve: timing_curve, rev_limit: rev_limit)
            .connect_wire(wires.wire1, (0.0 / 8.0) * cycle)
            .connect_wire(wires.wire8, (1.0 / 8.0) * cycle)
            .connect_wire(wires.wire4, (2.0 / 8.0) * cycle)
            .connect_wire(wires.wire3, (3.0 / 8.0) * cycle)
            .connect_wire(wires.wire6, (4.0 / 8.0) * cycle)
            .connect_wire(wires.wire5, (5.0 / 8.0) * cycle)
            .connect_wire(wires.wire7, (6.0 / 8.0) * cycle)
            .connect_wire(wires.wire2, (7.0 / 8.0) * cycle);
}

public node chevy_sbc_distributor {
    input wires;
    input timing_curve;
    input rev_limit: 5500 * units.rpm;
    alias output __out: chevy_bbc_distributor(
        wires: wires,
        timing_curve: timing_curve,
        rev_limit: rev_limit
    );
}

public node vtwin90_distributor {
    input wires;
    input timing_curve;
    input rev_limit: 5500 * units.rpm;
    alias output __out:
        ignition_module(timing_curve: timing_curve, rev_limit: rev_limit)
            .connect_wire(wires.wire1, (0.0 / 8.0) * cycle)
            .connect_wire(wires.wire2, (3.0 / 8.0) * cycle);
}

public node single_cylinder_distributor {
    input wires;
    input timing_curve;
    input rev_limit: 5500 * units.rpm;
    alias output __out:
        ignition_module(timing_curve: timing_curve, rev_limit: rev_limit)
            .connect_wire(wires.wire1, (0.0 / 8.0) * cycle);
}
`,ye=`private import "engine_sim.mr"

units units()

public node chevy_bbc_stock_intake {
    input carburetor_cfm: 650.0;
    input idle_flow_rate_cfm: 1.0;
    input idle_throttle_plate_position: 0.975;
    input throttle_gamma: 2.0;

    alias output __out: intake;

    intake intake(
        plenum_volume: 2.0 * units.L,
        plenum_cross_section_area: 100.0 * units.cm2,
        intake_flow_rate: k_carb(carburetor_cfm),
        idle_flow_rate: k_carb(idle_flow_rate_cfm),
        idle_throttle_plate_position: idle_throttle_plate_position,
        throttle_gamma: throttle_gamma,
        runner_flow_rate: k_carb(300.0),
        runner_length: 6.0 * units.inch,
        velocity_decay: 1.0
    )
}

public node performer_rpm_intake {
    input carburetor_cfm: 650.0;
    input idle_flow_rate_cfm: 1.0;
    input idle_throttle_plate_position: 0.975;
    input throttle_gamma: 2.0;

    alias output __out: intake;

    intake intake(
        plenum_volume: 2.0 * units.L,
        plenum_cross_section_area: 100.0 * units.cm2,
        intake_flow_rate: k_carb(carburetor_cfm),
        idle_flow_rate: k_carb(idle_flow_rate_cfm),
        idle_throttle_plate_position: idle_throttle_plate_position,
        throttle_gamma: throttle_gamma,
        runner_flow_rate: k_carb(500.0),
        runner_length: 6.0 * units.inch,
        velocity_decay: 0.1
    )
}
`,be=`private import "engine_sim.mr"

units units()

public node set_application_settings => __engine_sim__set_application_settings {
    input start_fullscreen [bool]: false;
	input power_units [string]: "HP";
	input torque_units [string]: "FTLBS";
	input speed_units [string]: "MPH";
	input pressure_units [string]: "INHG";
	input boost_units [string]: "PSI";
	input color_background [int]: 0x0E1012;
    input color_foreground [int]: 0xFFFFFF;
    input color_shadow [int]: 0x0E1012;
    input color_highlight1 [int]: 0xEF4545;
    input color_highlight2 [int]: 0xFFFFFF;
    input color_pink [int]: 0xF394BE;
    input color_red [int]: 0xEE4445;
    input color_orange [int]: 0xF4802A;
    input color_yellow [int]: 0xFDBD2E;
    input color_blue [int]: 0x77CEE0;
    input color_green [int]: 0xBDD869;

}
`,xe=`private import "engine_sim.mr"

public node impulse_response_library {
    output default_0: impulse_response(filename: "smooth/smooth_39.wav", volume: 0.001);

    output real_engine_0:
        impulse_response(filename: "archive/test_engine_14_eq_adjusted_16.wav", volume: 0.001);
    output real_engine_1:
        impulse_response(filename: "archive/test_engine_15_eq_adjusted_16.wav", volume: 0.001);
    output real_engine_2:
        impulse_response(filename: "archive/test_engine_16_eq_adjusted_16.wav", volume: 0.001);

    output sharp_0:
        impulse_response(filename: "sharp/sharp_01.wav", volume: 0.001);

    output mild_exhaust_0:
        impulse_response(filename: "new/mild_exhaust.wav", volume: 0.01);
    output mild_exhaust_0_reverb:
        impulse_response(filename: "new/mild_exhaust_reverb.wav", volume: 0.01);
    output minimal_muffling_01:
        impulse_response(filename: "new/minimal_muffling_01.wav", volume: 0.01);
    output minimal_muffling_02:
        impulse_response(filename: "new/minimal_muffling_02.wav", volume: 0.01);
    output minimal_muffling_03:
        impulse_response(filename: "new/minimal_muffling_03.wav", volume: 0.01);
}
`,Se=`module {
    @name:      "Atomic Types"
    @author:    "ATG (Ange Yaghi)"
    @copyright: "Copyright 2022, Ange Yaghi"
}

// ========================================================
//  Channels
// ========================================================

@doc: "Floating-point channel type"
private node float_channel => __engine_sim__float { /* void */ }

@doc: "String channel type"
private node string_channel => __engine_sim__string { /* void */ }

@doc: "Integer channel type"
private node int_channel => __engine_sim__int { /* void */ }

@doc: "Bool channel type"
private node bool_channel => __engine_sim__bool { /* void */ }

// ========================================================
//  Types
// ========================================================

@doc: "Float cast type"
@detail: "Converts anything connected to __in to "
         "a float type"
public inline node float {
    input __in [::float_channel]: 0.0;
    alias output __out [::float_channel]: __in;
}

@doc: "Integer cast type"
@detail: "Converts anything connected to __in to "
         "an integer type"
public inline node int {
    input __in [::int_channel]: 0;
    alias output __out [::int_channel]: __in;
}

@doc: "Boolean cast type"
@detail: "Converts anything connected to __in to "
         "a boolean type"
public inline node bool {
    input __in [::bool_channel]: false;
    alias output __out [::bool_channel]: __in;
}

@doc: "String type"
public inline node string {
    input s [::string_channel]: "";
    alias output __out [::string_channel]: s;
}

// ========================================================
//  Literals
// ========================================================

public node literal_string => __engine_sim__literal_string {
    alias output __out [::string];
}

public node literal_float => __engine_sim__literal_float {
    alias output __out [::float];
}

public node literal_int => __engine_sim__literal_int {
    alias output __out [::int];
}

public node literal_bool => __engine_sim__literal_bool {
    alias output __out [::bool];
}
`,Ce=`module {
    @name:      "Conversions"
    @author:    "ATG (Ange Yaghi)"
    @copyright: "Copyright 2022, Ange Yaghi"
}

private import "atomic_types.mr"

// Float conversions
public node int_to_float => __engine_sim__int_to_float {
    input __in [int];
    alias output __out [float];
}

// String conversions
public node int_to_string => __engine_sim__int_to_string {
    input __in [int];
    alias output __out [string];
}

// Integer conversions
public node string_to_int => __engine_sim__string_to_int {
    input __in [string];
    alias output __out [int];
}
`,we=`module {
    @name:      "Operations"
    @author:    "ATG (Ange Yaghi)"
    @copyright: "Copyright 2022, Ange Yaghi"
}

private import "atomic_types.mr"
private import "conversions.mr"

// Float operations

public node float_negate => __engine_sim__float_negate {
    input __in [float];
    alias output __out [float];
}

public node float_divide => __engine_sim__float_divide {
    input __in0 [float];
    input __in1 [float];
    alias output __out [float];
}

public node float_multiply => __engine_sim__float_multiply {
    input __in0 [float];
    input __in1 [float];
    alias output __out [float];
}

public node float_add => __engine_sim__float_add {
    input __in0 [float];
    input __in1 [float];
    alias output __out [float];
}

public node float_subtract => __engine_sim__float_subtract {
    input __in0 [float];
    input __in1 [float];
    alias output __out [float];
}

// String operations

public node string_add => __engine_sim__string_add {
    input __in0 [string];
    input __in1 [string];
    alias output __out [string];
}

// Int operations

public node int_add => __engine_sim__int_add {
    input __in0 [int];
    input __in1 [int];
    alias output __out [int];
}

public node int_mul => __engine_sim__int_multiply {
    input __in0 [int];
    input __in1 [int];
    alias output __out [int];
}

public node int_sub => __engine_sim__int_subtract {
    input __in0 [int];
    input __in1 [int];
    alias output __out [int];
}

public node int_div => __engine_sim__int_divide {
    input __in0 [int];
    input __in1 [int];
    alias output __out [int];
}

public node int_negate => __engine_sim__int_negate {
    input __in [int];
    alias output __out [int];
}
`,Te=`private import "engine_sim.mr"

node rod_moment_of_inertia {
    input mass;
    input length;
    alias output __moment:
        (1 / 12.0) * mass * length * length;
}

node disk_moment_of_inertia {
    input mass;
    input radius;
    alias output __moment:
        (1 / 2.0) * mass * radius * radius;
}
`,b=class extends Error{constructor(e,t,n){super(`${t}:${n}: ${e}`)}};function Ee(e,t){let n=[],r=0,i=1,a=[`=>`,`::`,`(`,`)`,`{`,`}`,`[`,`]`,`,`,`:`,`;`,`.`,`+`,`-`,`*`,`/`,`@`];for(;r<e.length;){let o=e[r];if(o===`
`)i++,r++;else if(/\s/.test(o))r++;else if(e.startsWith(`//`,r))for(;r<e.length&&e[r]!==`
`;)r++;else if(e.startsWith(`/*`,r)){let t=e.indexOf(`*/`,r+2),n=t<0?e.length:t+2;for(let t=r;t<n;t++)e[t]===`
`&&i++;r=n}else if(o===`"`){let t=r+1,a=``;for(;t<e.length&&e[t]!==`"`;)e[t]===`\\`&&t+1<e.length?(a+=e[t+1],t+=2):(e[t]===`
`&&i++,a+=e[t++]);n.push({type:`str`,value:a,line:i}),r=t+1}else if(/[0-9]/.test(o)||o===`.`&&/[0-9]/.test(e[r+1]??``)){let a=/^(0x[0-9a-fA-F]+|[0-9]*\.?[0-9]+(?:[eE][-+]?[0-9]+)?)/.exec(e.slice(r));if(!a)throw new b(`bad number`,t,i);n.push({type:`num`,value:a[0],line:i}),r+=a[0].length}else if(/[A-Za-z_]/.test(o)){let t=/^[A-Za-z_][A-Za-z0-9_]*/.exec(e.slice(r));n.push({type:`id`,value:t?.[0]??o,line:i}),r+=t?.[0].length??1}else{let s=a.find(t=>e.startsWith(t,r));if(!s)throw new b(`unexpected character '${o}'`,t,i);n.push({type:`op`,value:s,line:i}),r+=s.length}}return n.push({type:`eof`,value:``,line:i}),n}function De(e,t){let n=Ee(e,t),r=0,i=(e=0)=>n[Math.min(r+e,n.length-1)],a=()=>n[r++],o=(e,t=0)=>{let n=i(t);return(n.type===`op`||n.type===`id`)&&n.value===e},s=e=>o(e)?(r++,!0):!1,c=e=>{if(!s(e))throw new b(`expected '${e}' but found '${i().value}'`,t,i().line)},l=()=>{let e=a();if(e.type!==`id`)throw new b(`expected identifier, found '${e.value}'`,t,e.line);return e.value},u=(e,n)=>{c(e);let r=1;for(;r>0;){let i=a();if(i.type===`eof`)throw new b(`unterminated '${e}'`,t,i.line);i.type===`op`&&i.value===e&&r++,i.type===`op`&&i.value===n&&r--}},d=()=>{for(;o(`@`);)for(a(),l(),c(`:`);i().type===`str`;)a()},f=()=>{let e=[];for(c(`(`);!o(`)`);){if(i().type===`id`&&o(`:`,1)){let t=l();c(`:`),e.push({name:t,value:g()})}else e.push({name:null,value:g()});if(!s(`,`))break}return c(`)`),e},p=()=>{let e=i();if(e.type===`num`)return a(),{kind:`num`,value:Number(e.value)};if(e.type===`str`){a();let t=e.value;for(;i().type===`str`;)t+=a().value;return{kind:`str`,value:t}}if(s(`(`)){let e=g();return c(`)`),e}if(s(`-`))return{kind:`unary`,op:`-`,arg:m()};if(e.type===`id`)return a(),e.value===`true`||e.value===`false`?{kind:`bool`,value:e.value===`true`}:o(`(`)?{kind:`call`,callee:e.value,self:null,args:f(),line:e.line}:{kind:`name`,name:e.value,line:e.line};throw new b(`unexpected '${e.value}'`,t,e.line)},m=()=>{let e=p();for(;o(`.`);){a();let t=i(),n=l();e=o(`(`)?{kind:`call`,callee:n,self:e,args:f(),line:t.line}:{kind:`member`,object:e,name:n,line:t.line}}return e},h=()=>{let e=m();for(;o(`*`)||o(`/`);)e={kind:`binary`,op:a().value,left:e,right:m()};return e},g=()=>{let e=h();for(;o(`+`)||o(`-`);)e={kind:`binary`,op:a().value,left:e,right:h()};return e},_=()=>{if(i().type===`id`&&i(1).type===`id`&&o(`(`,2)){let e=i().line,t=l(),n=l(),r=f();return s(`;`),{kind:`instance`,type:t,name:n,args:r,line:e}}let e=g();return s(`;`),{kind:`expr`,expr:e}},v=()=>{s(`inline`),c(`node`);let e=l(),i=null;s(`=>`)&&(i=l()),c(`{`);let f=[],p=[];for(;!s(`}`);)if(d(),!o(`}`)){if(o(`input`)||o(`output`)||o(`alias`)&&o(`output`,1)){let e=a().value===`input`?`input`:`output`;e===`output`&&n[r-1].value===`alias`&&(a(),e=`alias`);let t=l();o(`[`)&&u(`[`,`]`);let i=null;s(`:`)&&(i=g()),s(`;`),f.push({kind:e,name:t,value:i})}else p.push(_())}return{name:e,builtin:i,ports:f,body:p,file:t}},y={file:t,imports:[],nodes:[],statements:[]};for(;i().type!==`eof`&&(d(),i().type!==`eof`);)if(o(`module`)&&o(`{`,1))a(),u(`{`,`}`);else if(s(`public`),s(`private`),s(`import`)){let e=a();if(e.type!==`str`)throw new b(`expected import path`,t,e.line);y.imports.push(e.value)}else o(`node`)||o(`inline`)&&o(`node`,1)?y.nodes.push(v()):y.statements.push(_());return y}var x=class extends Error{},Oe=8.31446261815324,ke=1.4;function S(e,t){let n=101325,r=ke,i=(n-t)/n,a=(2/2.4)**(r/.3999999999999999),o;return o=i<=a?Math.sqrt(r)*(2/2.4)**(2.4/.7999999999999998):Math.sqrt(2*r/.3999999999999999*(1-i**(.3999999999999999/r)))*i**(1/r),o*=n/Math.sqrt(Oe*298.15),.002641*453.59237/60*e/o}var C=3386.3886666666713,w=e=>S(e,1.5*C),T=e=>S(e,28*C*.0734824),E=class{parent;vars=new Map;constructor(e){this.parent=e}lookup(e){return this.vars.get(e)??this.parent?.lookup(e)}},D=class{def;scope;outputs=new Map;aliasValue;constructor(e,t){this.def=e,this.scope=t}},O=(e,t)=>{if(typeof e==`number`)return e;if(typeof e==`boolean`)return+!!e;throw new x(`${t}: esperado número, veio ${A(e)}`)},k=(e,t,n)=>{if(e&&typeof e==`object`&&`t`in e&&e.t===t)return e;throw new x(`${n}: esperado ${t}, veio ${A(e)}`)},A=e=>e instanceof D?`nó ${e.def.name}`:e&&typeof e==`object`?e.t:String(e),j=(e,t)=>Object.fromEntries(t.map(t=>[t,typeof e[t]==`number`?e[t]:0])),Ae={__engine_sim__function:e=>({t:`function`,filterRadius:O(e.filter_radius??1,`function`),samples:[]}),__engine_sim__engine:e=>({t:`engine`,name:String(e.name??`Motor`),p:j(e,[`redline`,`starter_speed`,`starter_torque`,`dyno_min_speed`,`dyno_max_speed`,`dyno_hold_step`,`simulation_frequency`,`hf_gain`,`jitter`,`noise`]),fuel:e.fuel??null,throttle:e.throttle??null,banks:[],crankshafts:[],ignition:null}),__engine_sim__direct_throttle_linkage:e=>({t:`direct_throttle_linkage`,gamma:O(e.gamma??1,`gamma`)}),__engine_sim__governor:e=>({t:`governor`,p:j(e,[`min_speed`,`max_speed`,`min_v`,`max_v`,`k_s`,`k_d`,`gamma`])}),__engine_sim__crankshaft:e=>({t:`crankshaft`,p:j(e,[`throw`,`flywheel_mass`,`mass`,`friction_torque`,`moment_of_inertia`,`position_x`,`position_y`,`tdc`]),journals:[]}),__engine_sim__rod_journal:e=>({t:`rod_journal`,angle:O(e.angle??0,`rod_journal`),crank:null,rod:null}),__engine_sim__connecting_rod:e=>({t:`rod`,p:j(e,[`mass`,`moment_of_inertia`,`center_of_mass`,`length`,`slave_throw`]),journals:[]}),__engine_sim__piston:e=>({t:`piston`,p:j(e,[`mass`,`blowby`,`compression_height`,`wrist_pin_position`,`displacement`])}),__engine_sim__cylinder_bank:e=>({t:`cylinder_bank`,p:j(e,[`angle`,`bore`,`deck_height`,`position_x`,`position_y`,`display_depth`]),cylinders:[],head:null}),__engine_sim__cylinder_head:e=>({t:`cylinder_head`,p:j(e,[`chamber_volume`,`intake_runner_volume`,`intake_runner_cross_section_area`,`exhaust_runner_volume`,`exhaust_runner_cross_section_area`]),flip:!!e.flip_display,intakeFlow:k(e.intake_port_flow,`function`,`intake_port_flow`),exhaustFlow:k(e.exhaust_port_flow,`function`,`exhaust_port_flow`),valvetrain:e.valvetrain}),__engine_sim__camshaft:e=>({t:`camshaft`,advance:O(e.advance??0,`advance`),baseRadius:O(e.base_radius??0,`base_radius`),lobe:k(e.lobe_profile,`function`,`lobe_profile`),lobes:[]}),__engine_sim__standard_valvetrain:e=>({t:`standard_valvetrain`,intake:k(e.intake_camshaft,`camshaft`,`intake_camshaft`),exhaust:k(e.exhaust_camshaft,`camshaft`,`exhaust_camshaft`)}),__engine_sim__vtec_valvetrain:e=>({t:`vtec_valvetrain`,intake:k(e.intake_camshaft,`camshaft`,`intake_camshaft`),exhaust:k(e.exhaust_camshaft,`camshaft`,`exhaust_camshaft`),vtecIntake:k(e.vtec_intake_camshaft,`camshaft`,`vtec_intake_camshaft`),vtecExhaust:k(e.vtec_exhaust_camshaft,`camshaft`,`vtec_exhaust_camshaft`),p:j(e,[`min_rpm`,`min_speed`,`manifold_vacuum`,`min_throttle_position`])}),__engine_sim__intake:e=>({t:`intake`,p:j(e,[`plenum_volume`,`plenum_cross_section_area`,`intake_flow_rate`,`idle_flow_rate`,`runner_flow_rate`,`molecular_afr`,`idle_throttle_plate_position`,`runner_length`,`velocity_decay`])}),__engine_sim__impulse_response:e=>({t:`impulse_response`,filename:String(e.filename??``),volume:O(e.volume??1,`volume`)}),__engine_sim__exhaust_system:e=>({t:`exhaust_system`,p:j(e,[`length`,`collector_cross_section_area`,`outlet_flow_rate`,`primary_tube_length`,`primary_flow_rate`,`audio_volume`,`velocity_decay`]),impulse:e.impulse_response??null}),__engine_sim__ignition_module:e=>({t:`ignition_module`,timing:k(e.timing_curve,`function`,`timing_curve`),revLimit:O(e.rev_limit??0,`rev_limit`),limiterDuration:O(e.limiter_duration??.5,`limiter_duration`),posts:[]}),__engine_sim__ignition_wire:()=>({t:`ignition_wire`,connections:[]}),__engine_sim__fuel:e=>({t:`fuel`,name:String(e.name??`Gasoline`),p:j(e,[`molecular_mass`,`energy_density`,`density`,`molecular_afr`,`max_burning_efficiency`,`burning_efficiency_randomness`,`low_efficiency_attenuation`,`max_turbulence_effect`,`max_dilution_effect`]),turbulence:e.turbulence_to_flame_speed_ratio??null}),__engine_sim__vehicle:e=>({t:`vehicle`,p:j(e,[`mass`,`drag_coefficient`,`cross_sectional_area`,`diff_ratio`,`tire_radius`,`rolling_resistance`])}),__engine_sim__transmission:e=>({t:`transmission`,maxClutchTorque:O(e.max_clutch_torque??0,`max_clutch_torque`),gears:[]}),__engine_sim__set_engine:(e,t)=>(t.result.engine=k(e.engine,`engine`,`set_engine`),null),__engine_sim__set_vehicle:(e,t)=>(t.result.vehicle=k(e.vehicle,`vehicle`,`set_vehicle`),null),__engine_sim__set_transmission:(e,t)=>(t.result.transmission=k(e.transmission,`transmission`,`set_transmission`),null),__engine_sim__set_application_settings:()=>null,__engine_sim__add_rod_journal:e=>{let t=k(e.rod_journal,`rod_journal`,`add_rod_journal`),n=k(e.crankshaft,`crankshaft`,`add_rod_journal`);return n.journals.push(t),t.crank=n,null},__engine_sim__add_slave_journal:e=>{let t=k(e.rod_journal,`rod_journal`,`add_slave_journal`),n=k(e.rod,`rod`,`add_slave_journal`);return n.journals.push(t),t.rod=n,null},__engine_sim__add_crankshaft:e=>(k(e.engine,`engine`,`add_crankshaft`).crankshafts.push(k(e.crankshaft,`crankshaft`,`add_crankshaft`)),null),__engine_sim__add_cylinder_bank:e=>(k(e.engine,`engine`,`add_cylinder_bank`).banks.push(k(e.cylinder_bank,`cylinder_bank`,`add_cylinder_bank`)),null),__engine_sim__add_cylinder:e=>{let t=k(e.cylinder_bank,`cylinder_bank`,`add_cylinder`);return t.cylinders.push({piston:k(e.piston,`piston`,`add_cylinder.piston`),rod:k(e.connecting_rod,`rod`,`add_cylinder.connecting_rod`),journal:k(e.rod_journal,`rod_journal`,`add_cylinder.rod_journal`),intake:k(e.intake,`intake`,`add_cylinder.intake`),exhaust:k(e.exhaust_system,`exhaust_system`,`add_cylinder.exhaust_system`),soundAttenuation:O(e.sound_attenuation??1,`sound_attenuation`),primaryLength:O(e.primary_length??0,`primary_length`)}),k(e.ignition_wire,`ignition_wire`,`add_cylinder.ignition_wire`).connections.push({bank:t,index:t.cylinders.length-1}),null},__engine_sim__add_sample:e=>(k(e.function,`function`,`add_sample`).samples.push([O(e.x,`add_sample.x`),O(e.y,`add_sample.y`)]),null),__engine_sim__add_lobe:e=>(k(e.camshaft,`camshaft`,`add_lobe`).lobes.push(O(e.centerline,`centerline`)),null),__engine_sim__set_cylinder_head:e=>(k(e.bank,`cylinder_bank`,`set_cylinder_head`).head=k(e.head,`cylinder_head`,`set_cylinder_head`),null),__engine_sim__k_28inH2O:e=>T(O(e.flow??1,`k_28inH2O`)),__engine_sim__k_carb:e=>w(O(e.flow??1,`k_carb`)),__engine_sim__connect_ignition_wire:e=>(k(e.ignition_module,`ignition_module`,`connect_wire`).posts.push({wire:k(e.wire,`ignition_wire`,`connect_wire`),angle:O(e.angle,`connect_wire.angle`)}),null),__engine_sim__add_ignition_module:e=>(k(e.engine,`engine`,`add_ignition_module`).ignition=k(e.ignition_module,`ignition_module`,`add_ignition_module`),null),__engine_sim__generate_harmonic_cam_lobe:e=>{let t=k(e.function,`function`,`harmonic_cam_lobe`);return t.harmonic={durationAt50Thou:O(e.duration_at_50_thou,`duration_at_50_thou`),gamma:O(e.gamma??1,`gamma`),lift:O(e.lift,`lift`),steps:Math.round(O(e.steps??100,`steps`))},null},__engine_sim__add_gear:e=>(k(e.transmission,`transmission`,`add_gear`).gears.push(O(e.ratio,`ratio`)),null)},je=class{readFile;defs=new Map;global=new E(null);result={engine:null,vehicle:null,transmission:null};loaded=new Set;depth=0;constructor(e){this.readFile=e}run(e){let t=[];this.collect(e,t);for(let e of t)for(let t of e.nodes)this.defs.set(t.name,t);for(let e of t)this.execBody(e.statements,this.global);!this.result.engine&&this.defs.has(`main`)&&this.instantiate(`main`,[],null,this.global),this.result.engine||this.findEngineNode(e)}findEngineNode(e){let t=[...this.defs.values()].filter(t=>t.file===e&&!t.builtin&&t.name!==`main`).filter(e=>e.ports.every(e=>e.kind!==`input`||e.value!==null)).reverse();for(let e of t)try{let t=this.instantiate(e.name,[],null,this.global);if(t&&typeof t==`object`&&`t`in t&&t.t===`engine`){this.result.engine=t;return}}catch{}}collect(e,t){if(this.loaded.has(e))return;this.loaded.add(e);let n=this.readFile(e);if(n===null)throw new x(`arquivo não encontrado: ${e}`);let r=De(n,e),i=e.includes(`/`)?e.slice(0,e.lastIndexOf(`/`)+1):``;for(let n of r.imports){let r=[M(i+n),M(`es/${n}`),M(n)].find(e=>this.loaded.has(e)||this.readFile(e)!==null);if(!r)throw new x(`${e}: import não encontrado "${n}"`);this.collect(r,t)}t.push(r)}declare(e,t){for(let n of e)if(n.kind===`instance`){let e={expr:null,scope:t,make:()=>this.instantiate(n.type,n.args,null,t)};t.vars.set(n.name,e)}}execBody(e,t){this.declare(e,t);for(let n of e)if(n.kind===`instance`){let e=t.vars.get(n.name);e&&this.force(e,n.name)}else this.eval(n.expr,t)}force(e,t){if(`value`in e)return e.value;if(e.forcing)throw new x(`referência circular em '${t}'`);e.forcing=!0;let n=e.make?e.make():e.expr?this.eval(e.expr,e.scope):null;return e.forcing=!1,e.value=n,n}instantiate(e,t,n,r){let i=this.defs.get(e);if(!i)throw new x(`nó desconhecido: ${e}`);if(++this.depth>400)throw new x(`recursão profunda demais`);try{let a=new E(this.global),o=new D(i,a),s=i.ports.filter(e=>e.kind===`input`),c=new Set;n!=null&&(a.vars.set(`this`,{expr:null,scope:a,value:n}),c.add(`this`));for(let n of t)if(n.name!==null){if(!s.some(e=>e.name===n.name))throw new x(`${e}: entrada desconhecida '${n.name}'`);a.vars.set(n.name,{expr:n.value,scope:r}),c.add(n.name)}let l=0;for(let n of t)if(n.name===null){for(;l<s.length&&c.has(s[l].name);)l++;if(l>=s.length)throw new x(`${e}: argumentos demais`);a.vars.set(s[l].name,{expr:n.value,scope:r}),c.add(s[l].name)}for(let e of s)c.has(e.name)||a.vars.set(e.name,{expr:e.value,scope:a});for(let e of i.ports)if(e.kind===`output`){let t={expr:e.value,scope:a};o.outputs.set(e.name,t),a.vars.has(e.name)||a.vars.set(e.name,t)}if(i.builtin){let e=Ae[i.builtin];if(!e)throw new x(`função nativa não suportada: ${i.builtin}`);let t={};for(let e of s){let n=a.vars.get(e.name);n&&(n.expr||`value`in n)&&(t[e.name]=this.force(n,e.name))}n!=null&&(t.this=n);let r=e(t,this);return this.execBody(i.body,a),r}this.execBody(i.body,a);let u=i.ports.find(e=>e.kind===`alias`);return u?u.value?this.eval(u.value,a):null:o}finally{this.depth--}}eval(e,t){switch(e.kind){case`num`:return e.value;case`str`:return e.value;case`bool`:return e.value;case`name`:{let n=t.lookup(e.name);if(!n)throw new x(`linha ${e.line}: nome desconhecido '${e.name}'`);return this.force(n,e.name)}case`unary`:return-O(this.eval(e.arg,t),`negação`);case`binary`:{let n=this.eval(e.left,t),r=this.eval(e.right,t);if(e.op===`+`&&(typeof n==`string`||typeof r==`string`))return`${n}${r}`;let i=O(n,`operador ${e.op}`),a=O(r,`operador ${e.op}`);switch(e.op){case`+`:return i+a;case`-`:return i-a;case`*`:return i*a;case`/`:return i/a}return null}case`member`:{let n=this.eval(e.object,t);if(!(n instanceof D))throw new x(`linha ${e.line}: '${e.name}' acessado em ${A(n)}`);let r=n.outputs.get(e.name)??n.scope.vars.get(e.name);if(!r)throw new x(`linha ${e.line}: ${n.def.name} não tem '${e.name}'`);return this.force(r,e.name)}case`call`:{let n=e.self?this.eval(e.self,t):null;try{return this.instantiate(e.callee,e.args,n,t)}catch(t){throw t instanceof x&&!t.message.startsWith(`linha`)?new x(`linha ${e.line}: ${t.message}`):t}}}}};function M(e){let t=[];for(let n of e.split(`/`))n===`..`?t.pop():n!==`.`&&n!==``&&t.push(n);return t.join(`/`)}var Me=.104719755,Ne=Math.PI/180,Pe=3386.3886666666713,Fe=101325,Ie=w(1),Le=T(1),N=e=>e*1e3,P=e=>e/Ne,F=e=>e/Me,I=e=>e*1e6,L=e=>e*1e4,R=e=>e/Ie,z=e=>e/Le,B={"smooth/smooth_39.wav":`smooth-39`,"sharp/sharp_01.wav":`sharp-01`,"new/mild_exhaust.wav":`mild-exhaust`,"new/mild_exhaust_reverb.wav":`mild-exhaust-reverb`,"new/minimal_muffling_01.wav":`minimal-muffling-01`,"new/minimal_muffling_02.wav":`minimal-muffling-02`,"new/minimal_muffling_03.wav":`minimal-muffling-03`,"archive/test_engine_14_eq_adjusted_16.wav":`real-engine-14`,"archive/test_engine_15_eq_adjusted_16.wav":`real-engine-15`,"archive/test_engine_16_eq_adjusted_16.wav":`real-engine-16`};function Re(e){let t=Object.keys(B).find(t=>e.replace(/\\/g,`/`).endsWith(t));return t?B[t]:`smooth-39`}var V=(e,t,n)=>({filterRadius:t(e.filterRadius),samples:e.samples.map(([e,r])=>[t(e),n(r)])});function H(e){let t=e.lobe.harmonic?{type:`harmonic`,durationAt50ThouDeg:P(e.lobe.harmonic.durationAt50Thou),gamma:e.lobe.harmonic.gamma,liftMm:N(e.lobe.harmonic.lift),steps:e.lobe.harmonic.steps}:{type:`samples`,filterRadius:P(e.lobe.filterRadius),samples:e.lobe.samples.map(([e,t])=>[P(e),N(t)]).sort((e,t)=>e[0]-t[0])};return{advanceDeg:P(e.advance),baseRadiusMm:N(e.baseRadius),lobe:t,lobesDeg:e.lobes.map(P)}}function U(e){return{filterRadiusMm:N(e.filterRadius),samples:e.samples.map(([e,t])=>[N(e),z(t)])}}function ze(e){let t=e.engine;if(!t)throw new x(`o script não chamou set_engine()`);if(t.crankshafts.length===0)throw new x(`motor sem virabrequim`);if(!t.ignition)throw new x(`motor sem módulo de ignição`);let n=t.banks.flatMap(e=>e.cylinders),r=[],i=[];for(let e of n)r.includes(e.intake)||r.push(e.intake),i.includes(e.exhaust)||i.push(e.exhaust);let a=(e,n)=>t.banks.slice(0,e).reduce((e,t)=>e+t.cylinders.length,0)+n,o=t.banks.map((e,a)=>{let o=e.head;if(!o)throw new x(`bancada ${a+1} sem cabeçote`);let s=o.valvetrain,c=s.t===`vtec_valvetrain`?{type:`vtec`,intakeCam:H(s.intake),exhaustCam:H(s.exhaust),vtecIntakeCam:H(s.vtecIntake),vtecExhaustCam:H(s.vtecExhaust),minRpm:F(s.p.min_rpm),minSpeedKmh:s.p.min_speed*3.6,manifoldVacuumInHg:(Fe-s.p.manifold_vacuum)/Pe,minThrottlePosition:s.p.min_throttle_position}:{type:`standard`,intakeCam:H(s.intake),exhaustCam:H(s.exhaust)},l=e.cylinders.map(e=>{let a=e.journal,o;if(a.crank)o={crankshaft:t.crankshafts.indexOf(a.crank),index:a.crank.journals.indexOf(a)};else if(a.rod){let e=n.findIndex(e=>e.rod===a.rod);if(e<0)throw new x(`biela mestre não encontrada`);o={masterCylinder:e,index:a.rod.journals.indexOf(a)}}else throw new x(`munhão de biela não conectado a virabrequim`);return{piston:{massKg:e.piston.p.mass,compressionHeightMm:N(e.piston.p.compression_height),wristPinPositionMm:N(e.piston.p.wrist_pin_position),displacementCc:I(e.piston.p.displacement),blowbyCfm:z(e.piston.p.blowby)},rod:{massKg:e.rod.p.mass,momentOfInertia:e.rod.p.moment_of_inertia,centerOfMassMm:N(e.rod.p.center_of_mass),lengthMm:N(e.rod.p.length),slaveThrowMm:N(e.rod.p.slave_throw),slaveJournalsDeg:e.rod.journals.length?e.rod.journals.map(e=>P(e.angle)):void 0},journal:o,intake:r.indexOf(e.intake),exhaust:i.indexOf(e.exhaust),soundAttenuation:e.soundAttenuation,primaryLengthMm:N(e.primaryLength)}});return{angleDeg:P(e.p.angle),boreMm:N(e.p.bore),deckHeightMm:N(e.p.deck_height),xMm:N(e.p.position_x),yMm:N(e.p.position_y),displayDepth:e.p.display_depth,head:{chamberVolumeCc:I(o.p.chamber_volume),intakeRunnerVolumeCc:I(o.p.intake_runner_volume),intakeRunnerAreaCm2:L(o.p.intake_runner_cross_section_area),exhaustRunnerVolumeCc:I(o.p.exhaust_runner_volume),exhaustRunnerAreaCm2:L(o.p.exhaust_runner_cross_section_area),flipDisplay:o.flip,intakePortFlow:U(o.intakeFlow),exhaustPortFlow:U(o.exhaustFlow),valvetrain:c},cylinders:l}}),s=[];for(let e of t.ignition.posts)for(let n of e.wire.connections){let r=t.banks.indexOf(n.bank);r<0||s.push({cylinder:a(r,n.index),angleDeg:P(e.angle)})}let c=r.map(e=>({plenumVolumeL:e.p.plenum_volume*1e3,plenumAreaCm2:L(e.p.plenum_cross_section_area),intakeFlowCfm:R(e.p.intake_flow_rate),idleFlowCfm:R(e.p.idle_flow_rate),runnerFlowCfm:R(e.p.runner_flow_rate),molecularAfr:e.p.molecular_afr,idleThrottlePlatePosition:e.p.idle_throttle_plate_position,runnerLengthMm:N(e.p.runner_length),velocityDecay:e.p.velocity_decay})),l=i.map(e=>({lengthMm:N(e.p.length),collectorAreaCm2:L(e.p.collector_cross_section_area),outletFlowCfm:R(e.p.outlet_flow_rate),primaryTubeLengthMm:N(e.p.primary_tube_length),primaryFlowCfm:R(e.p.primary_flow_rate),velocityDecay:e.p.velocity_decay,audioVolume:e.p.audio_volume,impulseResponse:Re(e.impulse?.filename??``),impulseVolume:e.impulse?.volume??.001})),u=t.throttle?.t===`governor`?{type:`governor`,minSpeedRpm:F(t.throttle.p.min_speed),maxSpeedRpm:F(t.throttle.p.max_speed),minV:t.throttle.p.min_v,maxV:t.throttle.p.max_v,kS:t.throttle.p.k_s,kD:t.throttle.p.k_d,gamma:t.throttle.p.gamma}:{type:`direct`,gamma:t.throttle?.t===`direct_throttle_linkage`?t.throttle.gamma:1},d=t.fuel,f=e.vehicle?.p,p=e.transmission;return{name:t.name,redlineRpm:F(t.p.redline),starterTorqueNm:t.p.starter_torque,starterSpeedRpm:F(t.p.starter_speed),dynoMinRpm:F(t.p.dyno_min_speed),dynoMaxRpm:F(t.p.dyno_max_speed),dynoHoldStepRpm:F(t.p.dyno_hold_step),simulationFrequency:t.p.simulation_frequency||1e4,hfGain:t.p.hf_gain,jitter:t.p.jitter,noise:t.p.noise,throttle:u,fuel:d?{name:d.name,molecularMassG:d.p.molecular_mass*1e3,energyDensityKjPerG:d.p.energy_density/1e6,densityKgPerL:d.p.density/1e3,molecularAfr:d.p.molecular_afr,maxBurningEfficiency:d.p.max_burning_efficiency,burningEfficiencyRandomness:d.p.burning_efficiency_randomness,lowEfficiencyAttenuation:d.p.low_efficiency_attenuation,maxTurbulenceEffect:d.p.max_turbulence_effect,maxDilutionEffect:d.p.max_dilution_effect,turbulenceToFlameSpeedRatio:d.turbulence?V(d.turbulence,e=>e,e=>e):void 0}:{},crankshafts:t.crankshafts.map(e=>({throwMm:N(e.p.throw),flywheelMassKg:e.p.flywheel_mass,massKg:e.p.mass,frictionTorqueNm:e.p.friction_torque,momentOfInertia:e.p.moment_of_inertia,xMm:N(e.p.position_x),yMm:N(e.p.position_y),tdcDeg:P(e.p.tdc),journalsDeg:e.journals.map(e=>P(e.angle))})),banks:o,intakes:c,exhausts:l,ignition:{timingCurve:V(t.ignition.timing,F,P),revLimitRpm:F(t.ignition.revLimit),limiterDurationS:t.ignition.limiterDuration,firingOrder:s},vehicle:f?{massKg:f.mass,dragCoefficient:f.drag_coefficient,crossSectionAreaM2:f.cross_sectional_area,diffRatio:f.diff_ratio,tireRadiusMm:N(f.tire_radius),rollingResistanceN:f.rolling_resistance}:{massKg:1400,dragCoefficient:.3,crossSectionAreaM2:2.3,diffRatio:3.42,tireRadiusMm:320,rollingResistanceN:200},transmission:p?{maxClutchTorqueNm:p.maxClutchTorque,gears:p.gears}:{maxClutchTorqueNm:680,gears:[3.5,2.2,1.5,1.1,.9]}}}var Be=Object.fromEntries(Object.entries(Object.assign({"./library/engines/atg-video-1/01_honda_trx520.mr":e,"./library/engines/atg-video-1/02_kohler_ch750.mr":t,"./library/engines/atg-video-1/03_harley_davidson_shovelhead.mr":n,"./library/engines/atg-video-1/04_hayabusa.mr":r,"./library/engines/atg-video-1/05_honda_vtec.mr":i,"./library/engines/atg-video-1/06_subaru_ej25.mr":a,"./library/engines/atg-video-1/07_audi_i5.mr":o,"./library/engines/atg-video-1/08_radial_5.mr":s,"./library/engines/atg-video-1/radial.mr":c,"./library/engines/atg-video-2/01_subaru_ej25_eh.mr":l,"./library/engines/atg-video-2/02_subaru_ej25_uh.mr":u,"./library/engines/atg-video-2/03_2jz.mr":d,"./library/engines/atg-video-2/04_60_degree_v6.mr":f,"./library/engines/atg-video-2/05_odd_fire_v6.mr":p,"./library/engines/atg-video-2/06_even_fire_v6.mr":m,"./library/engines/atg-video-2/07_gm_ls.mr":h,"./library/engines/atg-video-2/08_ferrari_f136_v8.mr":g,"./library/engines/atg-video-2/09_radial_9.mr":_,"./library/engines/atg-video-2/10_lfa_v10.mr":v,"./library/engines/atg-video-2/11_merlin_v12.mr":y,"./library/engines/atg-video-2/12_ferrari_412_t2.mr":ee,"./library/engines/atg-video-2/radial.mr":te,"./library/engines/audi/i5.mr":ne,"./library/engines/audi/rs6_v8.mr":re,"./library/engines/bmw/M52B28.mr":ie,"./library/engines/chevrolet/chev_truck_454.mr":ae,"./library/engines/chevrolet/engine_03_for_e1.mr":oe,"./library/engines/kohler/kohler_ch750.mr":se,"./library/es/actions/actions.mr":ce,"./library/es/constants/constants.mr":le,"./library/es/constants/units.mr":ue,"./library/es/engine_sim.mr":de,"./library/es/infrastructure/infrastructure.mr":fe,"./library/es/objects/objects.mr":pe,"./library/es/part-library/part_library.mr":me,"./library/es/part-library/parts/cam_lobes.mr":he,"./library/es/part-library/parts/camshafts.mr":ge,"./library/es/part-library/parts/heads.mr":_e,"./library/es/part-library/parts/ignition_modules.mr":ve,"./library/es/part-library/parts/intakes.mr":ye,"./library/es/settings/application_settings.mr":be,"./library/es/sound-library/impulse_responses.mr":xe,"./library/es/types/atomic_types.mr":Se,"./library/es/types/conversions.mr":Ce,"./library/es/types/operations.mr":we,"./library/es/utilities/utilities.mr":Te})).map(([e,t])=>[e.replace(`./library/`,``),t])),W=[{id:`honda-trx520`,name:`Honda TRX520`,description:`Monocilíndrico de quadriciclo, 518 cc`,group:`Pequenos`,file:`engines/atg-video-1/01_honda_trx520.mr`},{id:`kohler-ch750`,name:`Kohler CH750`,description:`V-twin de cortador de grama com governador`,group:`Pequenos`,file:`engines/atg-video-1/02_kohler_ch750.mr`},{id:`harley-shovelhead`,name:`Harley-Davidson Shovelhead`,description:`V-twin 45° — o 'potato-potato'`,group:`Pequenos`,file:`engines/atg-video-1/03_harley_davidson_shovelhead.mr`},{id:`suzuki-hayabusa`,name:`Suzuki Hayabusa`,description:`4 em linha de moto, gira acima de 10 mil`,group:`Pequenos`,file:`engines/atg-video-1/04_hayabusa.mr`},{id:`honda-b18c5`,name:`Honda B18C5 VTEC`,description:`4 em linha com VTEC: o comando muda acima de ~5.800 rpm`,group:`4 a 6 cilindros`,file:`engines/atg-video-1/05_honda_vtec.mr`},{id:`subaru-ej25-eh`,name:`Subaru EJ25 (coletor igual)`,description:`Boxer 2.5 com coletor de comprimentos iguais`,group:`4 a 6 cilindros`,file:`engines/atg-video-2/01_subaru_ej25_eh.mr`},{id:`subaru-ej25-uh`,name:`Subaru EJ25 (coletor desigual)`,description:`O clássico ronco 'boxer rumble'`,group:`4 a 6 cilindros`,file:`engines/atg-video-2/02_subaru_ej25_uh.mr`},{id:`audi-i5`,name:`Audi 2.3 5 cilindros`,description:`O som de rali dos anos 80`,group:`4 a 6 cilindros`,file:`engines/atg-video-1/07_audi_i5.mr`},{id:`toyota-2jz`,name:`Toyota 2JZ`,description:`6 em linha 3.0 do Supra`,group:`4 a 6 cilindros`,file:`engines/atg-video-2/03_2jz.mr`},{id:`bmw-m52b28`,name:`BMW M52B28`,description:`6 em linha 2.8 dos anos 90`,group:`4 a 6 cilindros`,file:`engines/bmw/M52B28.mr`},{id:`v6-60`,name:`V6 60°`,description:`V6 genérico a 60°, disparo regular`,group:`4 a 6 cilindros`,file:`engines/atg-video-2/04_60_degree_v6.mr`},{id:`v6-odd-fire`,name:`V6 90° odd-fire`,description:`Munhões compartilhados: disparo irregular`,group:`4 a 6 cilindros`,file:`engines/atg-video-2/05_odd_fire_v6.mr`},{id:`v6-even-fire`,name:`V6 90° even-fire`,description:`Munhões defasados: disparo regular`,group:`4 a 6 cilindros`,file:`engines/atg-video-2/06_even_fire_v6.mr`},{id:`gm-ls`,name:`GM LS V8`,description:`V8 5.3 cross-plane`,group:`V8 e maiores`,file:`engines/atg-video-2/07_gm_ls.mr`},{id:`chevy-454`,name:`Chevrolet 454 V8`,description:`Big block 7.4 carburado`,group:`V8 e maiores`,file:`engines/chevrolet/chev_truck_454.mr`},{id:`audi-rs6-v8`,name:`Audi RS6 4.0 V8`,description:`V8 4.0 cross-plane do RS6 (C8), câmbio de 8 marchas — sem turbo`,group:`V8 e maiores`,file:`engines/audi/rs6_v8.mr`},{id:`ferrari-f136`,name:`Ferrari F136 V8`,description:`V8 4.5 flat-plane, corta a 9.300 rpm`,group:`V8 e maiores`,file:`engines/atg-video-2/08_ferrari_f136_v8.mr`},{id:`lexus-lfa`,name:`Lexus LFA V10`,description:`V10 4.8 a 72°, grita até 9.500 rpm`,group:`V8 e maiores`,file:`engines/atg-video-2/10_lfa_v10.mr`},{id:`ferrari-412-t2`,name:`Ferrari 412 T2 V12`,description:`V12 de Fórmula 1 (1995), passa de 15 mil rpm`,group:`V8 e maiores`,file:`engines/atg-video-2/12_ferrari_412_t2.mr`},{id:`radial-5`,name:`Radial 5 cilindros`,description:`Motor estrela com biela-mestre`,group:`Aviação`,file:`engines/atg-video-1/08_radial_5.mr`},{id:`radial-9`,name:`Radial 9 cilindros`,description:`Estrela de 9 cilindros, baixa rotação`,group:`Aviação`,file:`engines/atg-video-2/09_radial_9.mr`},{id:`merlin-v12`,name:`Rolls-Royce Merlin V12`,description:`27 L do Spitfire/Mustang — segure o arranque ~6 s`,group:`Aviação`,file:`engines/atg-video-2/11_merlin_v12.mr`}],G=new Map;function K(e,t={}){let n=new je(e=>t[e]??Be[e]??null);return n.run(e),ze(n.result)}function Ve(e){let t=W.find(t=>t.id===e);if(!t)return null;let n=G.get(e);return n||(n=K(t.file),n.name=t.name,G.set(e,n)),n}var He=new URL(`audio-worklet-uAscf8v3.js`,import.meta.url).href;function Ue(e){return new Worker(new URL(`engine-worker-Bybh2wH6.js`,import.meta.url).href,{type:`module`,name:e?.name})}var We=44100,Ge={pistonX:0,pistonY:1,rodX:2,rodY:3,rodTheta:4,pressure:5,temperature:6,lit:7,intakeLift:8,exhaustLift:9,afr:10,volume:11};function q(e,t=44100){let n=new DataView(e),r=e=>String.fromCharCode(n.getUint8(e),n.getUint8(e+1),n.getUint8(e+2),n.getUint8(e+3));if(r(0)!==`RIFF`||r(8)!==`WAVE`)throw Error(`Not a WAV file`);let i=0,a=1,o=44100,s=16,c=-1,l=0,u=12;for(;u+8<=n.byteLength;){let e=r(u),t=n.getUint32(u+4,!0),d=u+8;if(e===`fmt `)i=n.getUint16(d,!0),a=n.getUint16(d+2,!0),o=n.getUint32(d+4,!0),s=n.getUint16(d+14,!0),i===65534&&t>=26&&(i=n.getUint16(d+24,!0));else if(e===`data`){c=d,l=Math.min(t,n.byteLength-d);break}u=d+t+t%2}if(c<0)throw Error(`WAV has no data chunk`);if(i!==1&&i!==3)throw Error(`Unsupported WAV format ${i}`);let d=s/8,f=Math.floor(l/(d*a)),p=new Float32Array(f),m=e=>{if(i===3)return s===64?n.getFloat64(e,!0):n.getFloat32(e,!0);switch(s){case 8:return(n.getUint8(e)-128)/128;case 16:return n.getInt16(e,!0)/32768;case 24:return(n.getUint8(e)|n.getUint8(e+1)<<8|n.getInt8(e+2)<<16)/8388608;case 32:return n.getInt32(e,!0)/2147483648;default:throw Error(`Unsupported bit depth ${s}`)}};for(let e=0;e<f;e++){let t=0;for(let n=0;n<a;n++)t+=m(c+(e*a+n)*d);p[e]=t/a}let h=o===t?p:Ke(p,o,t),g=new Int16Array(h.length);for(let e=0;e<h.length;e++)g[e]=Math.max(-32768,Math.min(32767,Math.round(h[e]*32767)));return g}function Ke(e,t,n){let r=t/n,i=new Float32Array(Math.floor(e.length/r));for(let t=0;t<i.length;t++){let n=t*r,a=Math.floor(n),o=Math.min(a+1,e.length-1),s=n-a;i[t]=e[a]*(1-s)+e[o]*s}return i}var qe=[{id:`smooth-39`,name:`Suave`,description:`Padrão do engine-sim, encorpado`,defaultVolume:.001},{id:`sharp-01`,name:`Agudo`,description:`Mais rasgado e metálico`,defaultVolume:.001},{id:`mild-exhaust`,name:`Escape esportivo`,description:`Abafamento leve`,defaultVolume:.01},{id:`mild-exhaust-reverb`,name:`Escape esportivo + reverb`,description:`Como o anterior, com ambiência`,defaultVolume:.01},{id:`minimal-muffling-01`,name:`Direto 1`,description:`Quase sem abafador`,defaultVolume:.01},{id:`minimal-muffling-02`,name:`Direto 2`,description:`Quase sem abafador`,defaultVolume:.01},{id:`minimal-muffling-03`,name:`Direto 3`,description:`Quase sem abafador`,defaultVolume:.01},{id:`real-engine-14`,name:`Gravação real A`,description:`IR de motor gravado`,defaultVolume:.001},{id:`real-engine-15`,name:`Gravação real B`,description:`IR de motor gravado`,defaultVolume:.001},{id:`real-engine-16`,name:`Gravação real C`,description:`IR de motor gravado`,defaultVolume:.001}],J=new Map;function Y(e){let t=J.get(e);return t||(t=e.startsWith(`custom:`)?Xe(e).then(e=>q(e)):fetch(`./ir/${e}.wav`).then(t=>{if(!t.ok)throw Error(`IR ${e}: HTTP ${t.status}`);return t.arrayBuffer()}).then(e=>q(e)),J.set(e,t),t.catch(()=>J.delete(e))),t}var Je=`engine-sim-web`,X=`impulse-responses`;function Ye(){return new Promise((e,t)=>{let n=indexedDB.open(Je,1);n.onupgradeneeded=()=>n.result.createObjectStore(X,{keyPath:`id`}),n.onsuccess=()=>e(n.result),n.onerror=()=>t(n.error)})}async function Z(e,t){let n=await Ye();return new Promise((r,i)=>{let a=t(n.transaction(X,e).objectStore(X));a.onsuccess=()=>r(a.result),a.onerror=()=>i(a.error)})}async function Xe(e){let t=await Z(`readonly`,t=>t.get(e));if(!t)throw Error(`Som personalizado não encontrado: ${e}`);return t.data}async function Ze(){try{return(await Z(`readonly`,e=>e.getAll())).map(e=>({id:e.id,name:e.name,description:`Enviado por você`,defaultVolume:.01,custom:!0}))}catch{return[]}}async function Qe(e){let t=await e.arrayBuffer();q(t);let n=`custom:${crypto.randomUUID()}`,r=e.name.replace(/\.wav$/i,``);return await Z(`readwrite`,e=>e.put({id:n,name:r,data:t})),{id:n,name:r,description:`Enviado por você`,defaultVolume:.01,custom:!0}}async function $e(e){J.delete(e),await Z(`readwrite`,t=>t.delete(e))}var Q=class{context;analyser;gain;eqLow;eqMid;eqHigh;bassMix;makeup;worker;node=null;listeners=new Set;pendingLoad=null;ready;latest=null;constructor(){this.context=new AudioContext({sampleRate:We,latencyHint:`interactive`}),this.gain=this.context.createGain(),this.analyser=this.context.createAnalyser(),this.analyser.fftSize=2048;let e=this.context;this.eqLow=e.createBiquadFilter(),this.eqLow.type=`lowshelf`,this.eqLow.frequency.value=180,this.eqMid=e.createBiquadFilter(),this.eqMid.type=`peaking`,this.eqMid.frequency.value=320,this.eqMid.Q.value=.9,this.eqHigh=e.createBiquadFilter(),this.eqHigh.type=`highshelf`,this.eqHigh.frequency.value=5500;let t=e.createDynamicsCompressor();t.threshold.value=-20,t.knee.value=12,t.ratio.value=4,t.attack.value=.005,t.release.value=.15,this.makeup=e.createGain();let n=e.createBiquadFilter();n.type=`lowpass`,n.frequency.value=170;let r=e.createWaveShaper(),i=new Float32Array(1024);for(let e=0;e<i.length;e++){let t=e/(i.length-1)*2-1;i[e]=Math.tanh(t*4)}r.curve=i,r.oversample=`2x`;let a=e.createBiquadFilter();a.type=`highpass`,a.frequency.value=200,this.bassMix=e.createGain(),this.gain.connect(this.eqLow),this.eqLow.connect(this.eqMid),this.eqMid.connect(this.eqHigh),this.eqHigh.connect(t),this.gain.connect(n),n.connect(r),r.connect(a),a.connect(this.bassMix),this.bassMix.connect(t),t.connect(this.makeup),this.makeup.connect(this.analyser),this.analyser.connect(this.context.destination),this.setPhoneBoost(!0),this.worker=new Ue,this.worker.onmessage=e=>this.onMessage(e.data),this.ready=this.setup()}async setup(){await this.context.audioWorklet.addModule(He),this.node=new AudioWorkletNode(this.context,`engine-output`,{numberOfInputs:0,numberOfOutputs:1,outputChannelCount:[2]}),this.node.connect(this.gain);let e=new MessageChannel;this.node.port.postMessage({type:`port`,port:e.port1},[e.port1]);let t=new Promise((e,t)=>{let n=r=>{r.data.type===`ready`?(this.worker.removeEventListener(`message`,n),e()):r.data.type===`error`&&t(Error(r.data.message))};this.worker.addEventListener(`message`,n)});this.send({type:`init`,port:e.port2},[e.port2]),await t}send(e,t=[]){this.worker.postMessage(e,t)}onMessage(e){switch(e.type){case`state`:this.latest=e.state;for(let t of this.listeners)t(e.state);break;case`loaded`:this.pendingLoad?.resolve({info:e.info,geometry:e.geometry,audio:e.audio}),this.pendingLoad=null;break;case`error`:this.pendingLoad?.reject(Error(e.message)),this.pendingLoad=null,console.error(`[engine-worker]`,e.message)}}async resume(){let e=this.context.state===`running`?Promise.resolve():this.context.resume().catch(()=>{});await this.ready,await e,this.context.state!==`running`&&await this.context.resume()}async load(e,t){await this.ready;let n=await Promise.all(e.exhausts.map(async e=>({samples:(await Y(e.impulseResponse)).slice(),volume:e.impulseVolume})));this.pendingLoad?.reject(Error(`superseded`));let r=new Promise((e,t)=>{this.pendingLoad={resolve:e,reject:t}});return this.send({type:`load`,spec:e,impulseResponses:n,audio:t},n.map(e=>e.samples.buffer)),r}async setImpulseResponse(e,t,n){let r=(await Y(t)).slice();this.send({type:`impulse`,exhaust:e,data:{samples:r,volume:n}},[r.buffer])}setControls(e){this.send({type:`controls`,controls:e})}setAudio(e){this.send({type:`audio`,params:e})}setQuality(e){this.send({type:`quality`,quality:e})}setPhoneBoost(e){let t=this.context.currentTime;this.eqLow.gain.setTargetAtTime(e?6:0,t,.05),this.eqMid.gain.setTargetAtTime(e?5:0,t,.05),this.eqHigh.gain.setTargetAtTime(e?-4:0,t,.05),this.bassMix.gain.setTargetAtTime(e?.55:0,t,.05),this.makeup.gain.setTargetAtTime(e?1.6:1.1,t,.05)}setMasterVolume(e){this.gain.gain.setTargetAtTime(e,this.context.currentTime,.02)}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}},$=null,et=()=>($??=new Q,$);export{Ze as a,W as c,qe as i,Ve as l,et as n,$e as o,Qe as r,Ge as s,Q as t,K as u};