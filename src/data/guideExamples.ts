export interface GuideExample {
  objective: string;
  task: string;
  steps: string[];
  check: string;
}

// Original classroom scenarios; not official assessments or installation instructions.
export const guideExamples: Record<string, GuideExample> = {
  'ict-multimedia': {
    objective: 'Separate a local connection problem from a wider network problem.',
    task: 'A classroom laptop cannot open a website, while another laptop on the same network can.',
    steps: [
      'Confirm that the affected laptop is connected to the intended network and that airplane mode is off.',
      'Try a second website. If only one site fails, the problem may be specific to that site.',
      'Compare the working and affected devices without sharing passwords or changing school network settings.',
      'Record the observations for the trainer: device, network, sites tried and exact error message.',
    ],
    check: 'The working laptop suggests that the whole internet connection is not down. It does not prove which setting or component on the affected laptop is faulty.',
  },
  energy: {
    objective: 'Calculate energy use from power and operating time.',
    task: 'A hypothetical 10-watt lamp runs for 5 hours. Calculate its energy use; this is a paper exercise, not an electrical installation task.',
    steps: [
      'Use energy = power × time: 10 W × 5 h = 50 Wh.',
      'Convert watt-hours to kilowatt-hours: 50 ÷ 1,000 = 0.05 kWh.',
      'For three identical lamps used for the same time, multiply by three: 0.15 kWh.',
      'Keep power and energy distinct: watts describe the rate of use; watt-hours describe the total over time.',
    ],
    check: 'Doubling the running time doubles the energy use when power stays the same. Actual equipment ratings and losses must be checked separately; never work on live wiring without qualified supervision.',
  },
  'construction-building-services': {
    objective: 'Convert a drawing scale to a real-world distance.',
    task: 'A wall is drawn as 8 cm long on a plan with a 1:50 scale. Find the represented wall length.',
    steps: [
      'A 1:50 scale means one unit on the drawing represents fifty of the same units in reality.',
      'Multiply 8 cm by 50 to obtain 400 cm.',
      'Convert 400 cm to 4 m.',
      'Check the written dimensions and the scale on the actual plan before using it. A resized printout may no longer match its stated scale.',
    ],
    check: 'The represented length is 4 m. This calculation is not structural-design advice and does not establish whether a wall is safe to build.',
  },
  'hospitality-tourism': {
    objective: 'Respond to a booking discrepancy without promising an unverified solution.',
    task: 'A guest says they booked two nights, but the reception record shows one.',
    steps: [
      'Acknowledge the problem calmly and ask to check the booking confirmation with the guest.',
      'Compare the arrival and departure dates with the reservation record.',
      'Check availability and the workplace policy before offering an extra night or a price.',
      'Explain the confirmed options clearly and record the agreed action; involve a supervisor when approval is needed.',
    ],
    check: 'A useful response is: “Let us check the confirmation together, then I can explain the available options.” Avoid guaranteeing a room before checking availability.',
  },
  'agriculture-food-processing': {
    objective: 'Compare small trial plots using recorded measurements rather than impressions.',
    task: 'Two equally sized classroom trial plots yield 6 kg and 8 kg. Compare the results without claiming that one treatment is proven better.',
    steps: [
      'Record the plot area, crop, harvest date and yield for each plot.',
      'Calculate the difference: 8 kg − 6 kg = 2 kg.',
      'Compare watering, soil, seed and other conditions that could affect yield.',
      'Repeat the trial or consult the trainer before drawing a general conclusion. Follow approved safety procedures for food, chemicals and tools.',
    ],
    check: 'The second plot produced 2 kg more in this trial. A single comparison does not prove why the difference occurred.',
  },
  'transport-logistics': {
    objective: 'Reconcile stock movements and investigate a discrepancy.',
    task: 'A store starts with 24 boxes, receives 10 and dispatches 7. The physical count is 26.',
    steps: [
      'Calculate expected stock: 24 + 10 − 7 = 27 boxes.',
      'Compare expected and counted stock: 27 − 26 = a one-box discrepancy.',
      'Check delivery notes, dispatch records, returns and counting errors before changing the record.',
      'Document the discrepancy and notify the responsible person according to workplace procedures.',
    ],
    check: 'The expected count is 27, not 26. Do not silently adjust the record or assume theft without investigating.',
  },
};