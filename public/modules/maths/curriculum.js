/**
 * Canonical UK National Curriculum objectives & prerequisite DAG for the Maths module (Year 3 & Year 6 SATs).
 */

import { YEAR3_CATALOG } from './year3.js';
import { YEAR6_CATALOG } from './year6.js';
import { tierToRung } from '../../core/contracts.js';

export const MATHS_TOPICS = [...YEAR3_CATALOG, ...YEAR6_CATALOG].map(t => ({
  ...t,
  yearGroup: t.year,
  examTags: t.year === 'year6'
    ? (t.paper?.includes('Paper 1') ? ['ks2-sats-maths-p1'] : ['ks2-sats-maths-p2p3'])
    : ['uk-nc-year3']
}));

export const MATHS_OBJECTIVES = [
  // Year 3 Objectives
  {
    id: 'maths.year3.addsub.2digit',
    yearGroup: 'year3',
    domain: 'Calculations',
    topicId: 'addsub',
    title: '2-digit addition & subtraction fluency',
    tiers: [1],
    examTags: ['uk-nc-year3']
  },
  {
    id: 'maths.year3.addsub.3digit_regroup',
    yearGroup: 'year3',
    domain: 'Calculations',
    topicId: 'addsub',
    title: '3-digit vertical addition & subtraction with carrying/borrowing',
    prerequisites: ['maths.year3.addsub.2digit', 'maths.year3.placevalue.blocks'],
    tiers: [2],
    examTags: ['uk-nc-year3']
  },
  {
    id: 'maths.year3.addsub.across_zero',
    yearGroup: 'year3',
    domain: 'Calculations',
    topicId: 'addsub',
    title: '3-digit subtraction across zeros',
    prerequisites: ['maths.year3.addsub.3digit_regroup'],
    tiers: [3],
    examTags: ['uk-nc-year3']
  },
  {
    id: 'maths.year3.multdiv.tables',
    yearGroup: 'year3',
    domain: 'Calculations',
    topicId: 'multdiv',
    title: '2×, 5×, 10× & 3×, 4×, 8× multiplication and division facts',
    tiers: [1, 2],
    examTags: ['uk-nc-year3']
  },
  {
    id: 'maths.year3.multdiv.grid_2x1',
    yearGroup: 'year3',
    domain: 'Calculations',
    topicId: 'multdiv',
    title: '2-digit × 1-digit multiplication (grid method)',
    prerequisites: ['maths.year3.multdiv.tables', 'maths.year3.placevalue.blocks'],
    tiers: [3],
    examTags: ['uk-nc-year3']
  },
  {
    id: 'maths.year3.fractions.unit_line',
    yearGroup: 'year3',
    domain: 'FDP',
    topicId: 'fractions',
    title: 'Unit & non-unit fractions on bars and 0–1 number lines',
    tiers: [1],
    examTags: ['uk-nc-year3']
  },
  {
    id: 'maths.year3.fractions.same_den',
    yearGroup: 'year3',
    domain: 'FDP',
    topicId: 'fractions',
    title: 'Equivalent fractions & same-denominator addition/subtraction',
    prerequisites: ['maths.year3.fractions.unit_line'],
    tiers: [2],
    examTags: ['uk-nc-year3']
  },
  {
    id: 'maths.year3.fractions.of_quantity',
    yearGroup: 'year3',
    domain: 'FDP',
    topicId: 'fractions',
    title: 'Fractions of sets and quantities',
    prerequisites: ['maths.year3.fractions.same_den', 'maths.year3.multdiv.tables'],
    tiers: [3],
    examTags: ['uk-nc-year3']
  },
  {
    id: 'maths.year3.placevalue.blocks',
    yearGroup: 'year3',
    domain: 'Number',
    topicId: 'placevalue',
    title: 'Hundreds, tens and ones place value up to 1,000',
    tiers: [1],
    examTags: ['uk-nc-year3']
  },
  {
    id: 'maths.year3.placevalue.shifts',
    yearGroup: 'year3',
    domain: 'Number',
    topicId: 'placevalue',
    title: 'Finding 10 or 100 more/less and number sequences',
    prerequisites: ['maths.year3.placevalue.blocks'],
    tiers: [2],
    examTags: ['uk-nc-year3']
  },
  {
    id: 'maths.year3.placevalue.compare_1000',
    yearGroup: 'year3',
    domain: 'Number',
    topicId: 'placevalue',
    title: 'Comparing and ordering numbers to 1,000 (<, =, >)',
    prerequisites: ['maths.year3.placevalue.blocks'],
    tiers: [3],
    examTags: ['uk-nc-year3']
  },
  {
    id: 'maths.year3.measure.perimeter_grid',
    yearGroup: 'year3',
    domain: 'Measurement',
    topicId: 'measure',
    title: 'Measuring perimeter of simple 2D shapes',
    tiers: [1, 3],
    examTags: ['uk-nc-year3']
  },
  {
    id: 'maths.year3.measure.conversions',
    yearGroup: 'year3',
    domain: 'Measurement',
    topicId: 'measure',
    title: 'Metric conversions (m/cm/mm, kg/g, l/ml)',
    tiers: [2],
    examTags: ['uk-nc-year3']
  },
  {
    id: 'maths.year3.timemoney.clock_5min',
    yearGroup: 'year3',
    domain: 'Measurement',
    topicId: 'timemoney',
    title: 'Telling time on analog clocks (5-minute intervals)',
    tiers: [1],
    examTags: ['uk-nc-year3']
  },
  {
    id: 'maths.year3.timemoney.clock_1min',
    yearGroup: 'year3',
    domain: 'Measurement',
    topicId: 'timemoney',
    title: 'Telling time to the nearest minute',
    prerequisites: ['maths.year3.timemoney.clock_5min'],
    tiers: [2],
    examTags: ['uk-nc-year3']
  },
  {
    id: 'maths.year3.timemoney.coins',
    yearGroup: 'year3',
    domain: 'Measurement',
    topicId: 'timemoney',
    title: 'Counting mixed UK coins in pence',
    tiers: [3],
    examTags: ['uk-nc-year3']
  },
  {
    id: 'maths.year3.geomstats.angles',
    yearGroup: 'year3',
    domain: 'Geometry',
    topicId: 'geomstats',
    title: 'Identifying right, acute and obtuse angles',
    tiers: [1],
    examTags: ['uk-nc-year3']
  },
  {
    id: 'maths.year3.geomstats.bar_chart',
    yearGroup: 'year3',
    domain: 'Statistics',
    topicId: 'geomstats',
    title: 'Interpreting bar charts and solving 1- & 2-step questions',
    tiers: [2, 3],
    examTags: ['uk-nc-year3']
  },
  {
    id: 'maths.year3.geomstats.lines',
    yearGroup: 'year3',
    domain: 'Geometry',
    topicId: 'geomstats',
    title: 'Recognising parallel and perpendicular lines',
    tiers: [3],
    examTags: ['uk-nc-year3']
  },
  {
    id: 'maths.year3.placevalue.roman',
    yearGroup: 'year3',
    domain: 'Number',
    topicId: 'y3_roman_tenths',
    title: 'Roman numerals on clocks (I–XII) and numbers up to 100',
    tiers: [1, 3],
    examTags: ['uk-nc-year3']
  },
  {
    id: 'maths.year3.fractions.tenths',
    yearGroup: 'year3',
    domain: 'FDP',
    topicId: 'y3_roman_tenths',
    title: 'Counting in tenths & bridging fractions to decimals (0.1–0.9)',
    tiers: [2],
    examTags: ['uk-nc-year3']
  },
  {
    id: 'maths.year3.timemoney.24h_duration',
    yearGroup: 'year3',
    domain: 'Measurement',
    topicId: 'y3_time24_change',
    title: '24-hour clock, AM/PM, time durations & calendar days',
    tiers: [1, 2],
    examTags: ['uk-nc-year3']
  },
  {
    id: 'maths.year3.timemoney.money_change',
    yearGroup: 'year3',
    domain: 'Measurement',
    topicId: 'y3_time24_change',
    title: 'Converting £/p & calculating change from £1, £2, £5 and £10',
    tiers: [3],
    examTags: ['uk-nc-year3']
  },
  {
    id: 'maths.year3.geomstats.pictogram_tally',
    yearGroup: 'year3',
    domain: 'Statistics',
    topicId: 'y3_shapes3d_data',
    title: 'Reading scaled pictograms & tally frequency tables',
    tiers: [2],
    examTags: ['uk-nc-year3']
  },
  {
    id: 'maths.year3.geomstats.shapes_3d',
    yearGroup: 'year3',
    domain: 'Geometry',
    topicId: 'y3_shapes3d_data',
    title: '3D shape names and faces, edges & vertices properties',
    tiers: [1, 3],
    examTags: ['uk-nc-year3']
  },
  {
    id: 'maths.year3.geomstats.hv_lines',
    yearGroup: 'year3',
    domain: 'Geometry',
    topicId: 'y3_shapes3d_data',
    title: 'Identifying horizontal and vertical lines',
    tiers: [1],
    examTags: ['uk-nc-year3']
  },

  // Year 6 SATs Objectives
  {
    id: 'maths.year6.written.short_div',
    yearGroup: 'year6',
    domain: 'Calculations',
    topicId: 'y6_written',
    title: 'Short bus-stop division (÷ 1-digit)',
    prerequisites: ['maths.year3.multdiv.tables'],
    tiers: [1],
    examTags: ['ks2-sats-maths-p1']
  },
  {
    id: 'maths.year6.written.long_mult',
    yearGroup: 'year6',
    domain: 'Calculations',
    topicId: 'y6_written',
    title: 'Long multiplication (× 2-digit, 2-mark method)',
    prerequisites: ['maths.year3.multdiv.grid_2x1'],
    tiers: [2],
    examTags: ['ks2-sats-maths-p1']
  },
  {
    id: 'maths.year6.written.long_div',
    yearGroup: 'year6',
    domain: 'Calculations',
    topicId: 'y6_written',
    title: 'Long division (÷ 2-digit)',
    prerequisites: ['maths.year6.written.short_div'],
    tiers: [3],
    examTags: ['ks2-sats-maths-p1']
  },
  {
    id: 'maths.year6.fdp.percent_amount',
    yearGroup: 'year6',
    domain: 'FDP',
    topicId: 'y6_fdp',
    title: 'Percentages of amounts (10%, 15%, 25%, 75%)',
    prerequisites: ['maths.year3.fractions.of_quantity'],
    tiers: [1],
    examTags: ['ks2-sats-maths-p1']
  },
  {
    id: 'maths.year6.fdp.unlike_add_sub',
    yearGroup: 'year6',
    domain: 'FDP',
    topicId: 'y6_fdp',
    title: 'Add and subtract fractions with unlike denominators',
    prerequisites: ['maths.year3.fractions.same_den'],
    tiers: [2],
    examTags: ['ks2-sats-maths-p1']
  },
  {
    id: 'maths.year6.fdp.mult_div',
    yearGroup: 'year6',
    domain: 'FDP',
    topicId: 'y6_fdp',
    title: 'Multiply and divide fractions by whole numbers',
    prerequisites: ['maths.year6.fdp.unlike_add_sub'],
    tiers: [3],
    examTags: ['ks2-sats-maths-p1']
  },
  {
    id: 'maths.year6.bidmas.negatives_rounding',
    yearGroup: 'year6',
    domain: 'Number',
    topicId: 'y6_bidmas',
    title: 'Negative intervals across zero & rounding large numbers',
    prerequisites: ['maths.year3.placevalue.compare_1000'],
    tiers: [1],
    examTags: ['ks2-sats-maths-p1']
  },
  {
    id: 'maths.year6.bidmas.core',
    yearGroup: 'year6',
    domain: 'Number',
    topicId: 'y6_bidmas',
    title: 'BIDMAS order of operations',
    tiers: [2],
    examTags: ['ks2-sats-maths-p1']
  },
  {
    id: 'maths.year6.bidmas.brackets_indices',
    yearGroup: 'year6',
    domain: 'Number',
    topicId: 'y6_bidmas',
    title: 'BIDMAS with brackets, squares and cubes',
    prerequisites: ['maths.year6.bidmas.core'],
    tiers: [3],
    examTags: ['ks2-sats-maths-p1']
  },
  {
    id: 'maths.year6.ratio.scale',
    yearGroup: 'year6',
    domain: 'Ratio',
    topicId: 'y6_ratio',
    title: 'Scaling quantities using ratio bar models',
    prerequisites: ['maths.year3.multdiv.tables'],
    tiers: [1],
    examTags: ['ks2-sats-maths-p2p3']
  },
  {
    id: 'maths.year6.ratio.share_2step',
    yearGroup: 'year6',
    domain: 'Ratio',
    topicId: 'y6_ratio',
    title: 'Sharing quantities in a ratio (2-mark method)',
    prerequisites: ['maths.year6.ratio.scale'],
    tiers: [2],
    examTags: ['ks2-sats-maths-p2p3']
  },
  {
    id: 'maths.year6.ratio.discount_2step',
    yearGroup: 'year6',
    domain: 'Ratio',
    topicId: 'y6_ratio',
    title: 'Multi-step percentage discounts & scaling',
    prerequisites: ['maths.year6.fdp.percent_amount'],
    tiers: [3],
    examTags: ['ks2-sats-maths-p2p3']
  },
  {
    id: 'maths.year6.algebra.sequences',
    yearGroup: 'year6',
    domain: 'Algebra',
    topicId: 'y6_algebra',
    title: 'Linear number sequences & term-to-term rules',
    prerequisites: ['maths.year3.placevalue.shifts'],
    tiers: [1],
    examTags: ['ks2-sats-maths-p2p3']
  },
  {
    id: 'maths.year6.algebra.equations',
    yearGroup: 'year6',
    domain: 'Algebra',
    topicId: 'y6_algebra',
    title: 'Solving 2-step linear algebraic equations',
    prerequisites: ['maths.year6.algebra.sequences'],
    tiers: [2],
    examTags: ['ks2-sats-maths-p2p3']
  },
  {
    id: 'maths.year6.algebra.formulae',
    yearGroup: 'year6',
    domain: 'Algebra',
    topicId: 'y6_algebra',
    title: 'Substitution into algebraic formulae',
    prerequisites: ['maths.year6.algebra.equations'],
    tiers: [3],
    examTags: ['ks2-sats-maths-p2p3']
  },
  {
    id: 'maths.year6.geometry.angles',
    yearGroup: 'year6',
    domain: 'Geometry',
    topicId: 'y6_geometry',
    title: 'Missing angles on straight lines & inside triangles',
    prerequisites: ['maths.year3.geomstats.angles'],
    tiers: [1],
    examTags: ['ks2-sats-maths-p2p3']
  },
  {
    id: 'maths.year6.geometry.coords_4quad',
    yearGroup: 'year6',
    domain: 'Geometry',
    topicId: 'y6_geometry',
    title: 'Reflections & translations in all 4 quadrants',
    tiers: [2],
    examTags: ['ks2-sats-maths-p2p3']
  },
  {
    id: 'maths.year6.geometry.area_volume',
    yearGroup: 'year6',
    domain: 'Geometry',
    topicId: 'y6_geometry',
    title: 'Area of triangles & volume of cuboids',
    prerequisites: ['maths.year3.measure.perimeter_grid'],
    tiers: [3],
    examTags: ['ks2-sats-maths-p2p3']
  },
  {
    id: 'maths.year6.stats.mean',
    yearGroup: 'year6',
    domain: 'Statistics',
    topicId: 'y6_stats',
    title: 'Calculating the mean average',
    tiers: [1],
    examTags: ['ks2-sats-maths-p2p3']
  },
  {
    id: 'maths.year6.stats.line_graph',
    yearGroup: 'year6',
    domain: 'Statistics',
    topicId: 'y6_stats',
    title: 'Interpreting & comparing line graphs',
    prerequisites: ['maths.year3.geomstats.bar_chart'],
    tiers: [2],
    examTags: ['ks2-sats-maths-p2p3']
  },
  {
    id: 'maths.year6.stats.pie_chart',
    yearGroup: 'year6',
    domain: 'Statistics',
    topicId: 'y6_stats',
    title: 'Pie charts & percentage sectors',
    prerequisites: ['maths.year6.fdp.percent_amount'],
    tiers: [3],
    examTags: ['ks2-sats-maths-p2p3']
  },
  {
    id: 'maths.year6.number.primes_factors',
    yearGroup: 'year6',
    domain: 'Number',
    topicId: 'y6_factors_decimals',
    title: 'Primes to 100, Highest Common Factors & Lowest Common Multiples',
    tiers: [1],
    examTags: ['ks2-sats-maths-p1']
  },
  {
    id: 'maths.year6.number.decimals_3dp',
    yearGroup: 'year6',
    domain: 'Number',
    topicId: 'y6_factors_decimals',
    title: 'Decimals up to 3 d.p., place value & ×/÷ by 10, 100, 1000',
    tiers: [2],
    examTags: ['ks2-sats-maths-p1']
  },
  {
    id: 'maths.year6.fdp.equiv_chain',
    yearGroup: 'year6',
    domain: 'FDP',
    topicId: 'y6_factors_decimals',
    title: 'Fraction, decimal & percentage equivalence conversions',
    tiers: [3],
    examTags: ['ks2-sats-maths-p1']
  },
  {
    id: 'maths.year6.measure.miles_km',
    yearGroup: 'year6',
    domain: 'Measurement',
    topicId: 'y6_ratio_imperial',
    title: 'Converting metric & imperial distance (5 miles ≈ 8 km)',
    tiers: [1],
    examTags: ['ks2-sats-maths-p2p3']
  },
  {
    id: 'maths.year6.ratio.scale_factor',
    yearGroup: 'year6',
    domain: 'Ratio',
    topicId: 'y6_ratio_imperial',
    title: 'Enlargement scale factors & similar shapes',
    tiers: [2],
    examTags: ['ks2-sats-maths-p2p3']
  },
  {
    id: 'maths.year6.measure.parallelogram',
    yearGroup: 'year6',
    domain: 'Measurement',
    topicId: 'y6_ratio_imperial',
    title: 'Area of parallelograms (base × perpendicular height)',
    tiers: [3],
    examTags: ['ks2-sats-maths-p2p3']
  },
  {
    id: 'maths.year6.geometry.circles',
    yearGroup: 'year6',
    domain: 'Geometry',
    topicId: 'y6_circles_nets_angles',
    title: 'Parts of a circle (radius, diameter, circumference & d = 2r)',
    tiers: [1],
    examTags: ['ks2-sats-maths-p2p3']
  },
  {
    id: 'maths.year6.geometry.angles_extra',
    yearGroup: 'year6',
    domain: 'Geometry',
    topicId: 'y6_circles_nets_angles',
    title: 'Vertically opposite angles & angles around a point (360°)',
    tiers: [2],
    examTags: ['ks2-sats-maths-p2p3']
  },
  {
    id: 'maths.year6.geometry.nets_3d',
    yearGroup: 'year6',
    domain: 'Geometry',
    topicId: 'y6_circles_nets_angles',
    title: 'Identifying 3D shapes from their flat nets',
    tiers: [3],
    examTags: ['ks2-sats-maths-p2p3']
  },
  {
    id: 'maths.year3.bridge.mtc_tables',
    yearGroup: 'year3',
    domain: 'Calculations',
    topicId: 'y3_bridge_y45',
    title: 'Y4/Y5 Bridge: 6×, 7×, 9×, 11× & 12× tables fluency',
    tiers: [1, 3],
    examTags: ['uk-nc-year3']
  },
  {
    id: 'maths.year3.bridge.decimal_hundredths',
    yearGroup: 'year3',
    domain: 'Number',
    topicId: 'y3_bridge_y45',
    title: 'Y4/Y5 Bridge: Hundredths & rounding decimals',
    tiers: [2],
    examTags: ['uk-nc-year3']
  },
  {
    id: 'maths.year6.bridge.mtc_tables',
    yearGroup: 'year6',
    domain: 'Calculations',
    topicId: 'y6_bridge_y45',
    title: 'Y4/Y5 Gap-Fill: 6×, 7×, 9×, 11× & 12× tables fluency',
    tiers: [1, 3],
    examTags: ['ks2-sats-maths-p1']
  },
  {
    id: 'maths.year6.bridge.decimal_hundredths',
    yearGroup: 'year6',
    domain: 'Number',
    topicId: 'y6_bridge_y45',
    title: 'Y4/Y5 Gap-Fill: Hundredths & rounding decimals',
    tiers: [2],
    examTags: ['ks2-sats-maths-p1']
  }
];

const OBJECTIVE_BY_ID = new Map(MATHS_OBJECTIVES.map(o => [o.id, o]));

const PATTERN_TO_OBJECTIVE = {
  add_2digit_clean: 'maths.year3.addsub.2digit',
  sub_2digit_clean: 'maths.year3.addsub.2digit',
  add_3digit_carry: 'maths.year3.addsub.3digit_regroup',
  add_double_carry: 'maths.year3.addsub.3digit_regroup',
  sub_3digit_borrow: 'maths.year3.addsub.3digit_regroup',
  sub_across_zero: 'maths.year3.addsub.across_zero',
  y3_grid_mult: 'maths.year3.multdiv.grid_2x1',
  y3_frac_set: 'maths.year3.fractions.of_quantity',
  y3_frac_same_den: 'maths.year3.fractions.same_den',
  y3_compare_1000: 'maths.year3.placevalue.compare_1000',
  y3_perimeter: 'maths.year3.measure.perimeter_grid',
  y3_angles: 'maths.year3.geomstats.angles',
  y3_lines: 'maths.year3.geomstats.lines',
  y3_chart_1step: 'maths.year3.geomstats.bar_chart',
  y3_chart_2step: 'maths.year3.geomstats.bar_chart',
  y3_roman_clock: 'maths.year3.placevalue.roman',
  y3_roman_num: 'maths.year3.placevalue.roman',
  y3_tenths: 'maths.year3.fractions.tenths',
  y3_time_24h: 'maths.year3.timemoney.24h_duration',
  y3_duration: 'maths.year3.timemoney.24h_duration',
  y3_calendar: 'maths.year3.timemoney.24h_duration',
  y3_money_change: 'maths.year3.timemoney.money_change',
  y3_money_convert: 'maths.year3.timemoney.money_change',
  y3_pictogram: 'maths.year3.geomstats.pictogram_tally',
  y3_tally: 'maths.year3.geomstats.pictogram_tally',
  y3_3d_shapes: 'maths.year3.geomstats.shapes_3d',
  y3_hv_lines: 'maths.year3.geomstats.hv_lines',
  money_coins: 'maths.year3.timemoney.coins',
  clock_5min: 'maths.year3.timemoney.clock_5min',
  clock_1min: 'maths.year3.timemoney.clock_1min',
  pv_2digit: 'maths.year3.placevalue.blocks',
  pv_3digit: 'maths.year3.placevalue.blocks',
  pv_shift_10: 'maths.year3.placevalue.shifts',
  pv_shift_100: 'maths.year3.placevalue.shifts',
  y6_short_div: 'maths.year6.written.short_div',
  y6_long_mult: 'maths.year6.written.long_mult',
  y6_long_div: 'maths.year6.written.long_div',
  y6_percent_amount: 'maths.year6.fdp.percent_amount',
  y6_frac_unlike: 'maths.year6.fdp.unlike_add_sub',
  y6_frac_mult: 'maths.year6.fdp.mult_div',
  y6_frac_div: 'maths.year6.fdp.mult_div',
  y6_negatives: 'maths.year6.bidmas.negatives_rounding',
  y6_rounding: 'maths.year6.bidmas.negatives_rounding',
  y6_bidmas_core: 'maths.year6.bidmas.core',
  y6_bidmas_indices: 'maths.year6.bidmas.brackets_indices',
  y6_ratio_scale: 'maths.year6.ratio.scale',
  y6_ratio_share: 'maths.year6.ratio.share_2step',
  y6_discount_2step: 'maths.year6.ratio.discount_2step',
  y6_sequence: 'maths.year6.algebra.sequences',
  y6_equation: 'maths.year6.algebra.equations',
  y6_formula: 'maths.year6.algebra.formulae',
  y6_angle_line: 'maths.year6.geometry.angles',
  y6_angle_tri: 'maths.year6.geometry.angles',
  y6_coords_reflect: 'maths.year6.geometry.coords_4quad',
  y6_area_triangle: 'maths.year6.geometry.area_volume',
  y6_volume_cuboid: 'maths.year6.geometry.area_volume',
  y6_mean: 'maths.year6.stats.mean',
  y6_line_graph: 'maths.year6.stats.line_graph',
  y6_pie_chart: 'maths.year6.stats.pie_chart',
  y6_primes_factors: 'maths.year6.number.primes_factors',
  y6_decimals_3dp: 'maths.year6.number.decimals_3dp',
  y6_fdp_equiv: 'maths.year6.fdp.equiv_chain',
  y6_miles_km: 'maths.year6.measure.miles_km',
  y6_scale_factor: 'maths.year6.ratio.scale_factor',
  y6_parallelogram: 'maths.year6.measure.parallelogram',
  y6_circles: 'maths.year6.geometry.circles',
  y6_angles_extra: 'maths.year6.geometry.angles_extra',
  y6_nets_3d: 'maths.year6.geometry.nets_3d',
  y3_bridge_mtc: 'maths.year3.bridge.mtc_tables',
  y3_bridge_decimals: 'maths.year3.bridge.decimal_hundredths',
  y6_bridge_mtc: 'maths.year6.bridge.mtc_tables',
  y6_bridge_decimals: 'maths.year6.bridge.decimal_hundredths'
};

const OBJECTIVE_PATTERN_OVERRIDES = {
  'maths.year3.addsub.across_zero': 'sub_across_zero',
  'maths.year3.multdiv.grid_2x1': 'y3_grid_mult',
  'maths.year3.fractions.of_quantity': 'y3_frac_set',
  'maths.year3.fractions.same_den': 'y3_frac_same_den',
  'maths.year3.geomstats.lines': 'y3_lines',
  'maths.year3.placevalue.roman': 'y3_roman_num',
  'maths.year3.fractions.tenths': 'y3_tenths',
  'maths.year3.timemoney.24h_duration': 'y3_time_24h',
  'maths.year3.timemoney.money_change': 'y3_money_change',
  'maths.year3.geomstats.pictogram_tally': 'y3_pictogram',
  'maths.year3.geomstats.shapes_3d': 'y3_3d_shapes',
  'maths.year3.geomstats.hv_lines': 'y3_hv_lines',
  'maths.year6.number.primes_factors': 'y6_primes_factors',
  'maths.year6.number.decimals_3dp': 'y6_decimals_3dp',
  'maths.year6.fdp.equiv_chain': 'y6_fdp_equiv',
  'maths.year6.measure.miles_km': 'y6_miles_km',
  'maths.year6.ratio.scale_factor': 'y6_scale_factor',
  'maths.year6.measure.parallelogram': 'y6_parallelogram',
  'maths.year6.geometry.circles': 'y6_circles',
  'maths.year6.geometry.angles_extra': 'y6_angles_extra',
  'maths.year6.geometry.nets_3d': 'y6_nets_3d',
  'maths.year3.bridge.mtc_tables': 'y3_bridge_mtc',
  'maths.year3.bridge.decimal_hundredths': 'y3_bridge_decimals',
  'maths.year6.bridge.mtc_tables': 'y6_bridge_mtc',
  'maths.year6.bridge.decimal_hundredths': 'y6_bridge_decimals'
};

export function resolveObjectiveIdFromProblem(p) {
  const tag = p.patternTag;
  if (tag && PATTERN_TO_OBJECTIVE[tag]) return PATTERN_TO_OBJECTIVE[tag];
  if (tag?.startsWith('mult_') || tag?.startsWith('div_') || tag?.startsWith('missing_')) {
    return 'maths.year3.multdiv.tables';
  }
  if (tag?.startsWith('frac_model_')) return 'maths.year3.fractions.unit_line';
  if (tag?.startsWith('y3_conv_')) return 'maths.year3.measure.conversions';

  const match = MATHS_OBJECTIVES.find(o => o.topicId === p.topic && o.yearGroup === (p.year || 'year3'));
  return match ? match.id : `maths.${p.year || 'year3'}.${p.topic}`;
}

export function resolveGeneratorTarget(req) {
  const obj = req.objectiveId ? OBJECTIVE_BY_ID.get(req.objectiveId) : null;
  const yearGroup = req.yearGroup || obj?.yearGroup || (req.topicId?.startsWith('y6_') ? 'year6' : 'year3');
  const topicId = req.topicId || obj?.topicId || (yearGroup === 'year6' ? 'y6_written' : 'addsub');
  const tier = req.tier || (obj?.tiers?.length ? obj.tiers[0] : 2);
  const rung = tierToRung(tier);
  const patternTag = req.patternTag || (obj ? OBJECTIVE_PATTERN_OVERRIDES[obj.id] || null : null);
  return { yearGroup, topicId, tier, rung, patternTag, objective: obj };
}

export function getObjectiveMeta(objectiveId) {
  return OBJECTIVE_BY_ID.get(objectiveId) || null;
}
