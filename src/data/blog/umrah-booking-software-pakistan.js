const article = {
  slug: 'umrah-booking-software-pakistan',
  title: 'Umrah Booking Software in Pakistan: How to Manage a Family Booking in TAM',
  seoTitle: 'Umrah Booking Software for Travel Agencies in Pakistan | TAM',
  description: 'Follow a family booking in TAM. Learn how Pakistani travel agencies can track Umrah visa files, hotel rooms and PKR installments before departure.',
  category: 'Travel technology',
  audience: 'A guide for travel agencies in Pakistan',
  publishedAt: '2026-12-29',
  readTime: '5 min read',
  excerpt: 'Four travelers, one family payment and a missing document. See what the booking agent, visa desk and accounts team each need to check before departure.',
  quickAnswer: 'Keep one booking reference for the family, a separate document and visa status for each traveler, and one running balance for the agreed package. In TAM, your team can check what the family has paid and which traveler still needs attention without treating the entire booking as complete.',
  intro: 'A family of four calls your Lahore office on Friday. They paid the second installment yesterday. Are all four travelers ready to go? Your accountant can confirm the payment, but the visa desk is waiting for a clearer document from one family member. What should the agent tell the caller?',
  sections: [
    {
      id: 'family-booking',
      title: 'What belongs on an Umrah family booking?',
      blocks: [
        { type: 'paragraph', text: 'TAM stands for Travel Agency Management. It brings booking records, visa tracking, payments and staff permissions into the same workspace. For a family trip, the first decision is which details everyone shares and which ones can change for just one person.' },
        { type: 'paragraph', text: 'Consider a fictional booking, LHR-042. Four people are traveling on the same departure. One person is paying for everyone. The family has requested one room in Makkah and two in Madinah. These are the details the agent needs to record before handing the booking to colleagues.' },
        { type: 'table', headers: ['Record', 'What to keep there', 'Who checks it'], rows: [
          ['Family booking', 'LHR-042, departure date, package, lead contact and agreed total', 'Booking agent'],
          ['Each traveler', 'Individual documents, review notes and latest visa status', 'Visa desk'],
          ['Each hotel stay', 'City, dates, room type, occupants and confirmation reference', 'Operations coordinator'],
          ['Payment history', 'Amount received, date, receipt reference and balance due', 'Accounts team'],
        ] },
        { type: 'paragraph', text: 'Use the booking reference when two families share a surname or a repeat customer has several trips. A search by name can find the customer. The reference tells the accountant which trip the payment belongs to.' },
      ],
    },
    {
      id: 'visa-tracking',
      title: 'How do you track four visa files under one booking?',
      blocks: [
        { type: 'paragraph', text: 'Open the document checklist for each traveler. In this example, the visa desk has submitted three applications. The fourth traveler sent a scan the agent could not read. A single “submitted” label on the family booking would give the caller the wrong answer.' },
        { type: 'paragraph', text: 'Use a note that another agent can act on. For example, “Traveler 4, clearer scan requested Friday at 10 a.m. Visa desk to review on receipt. Booking agent to call by 3 p.m. if still missing.” Keep the document itself in the traveler’s file.' },
        { type: 'paragraph', text: 'When the replacement arrives, update the document review first. Record submission separately when it happens. A complete file, a submitted application and an issued visa are three different milestones. TAM helps the agency track them. The issuing authority decides the outcome.' },
      ],
    },
    {
      id: 'installment-example',
      title: 'How much does the family still owe?',
      blocks: [
        { type: 'paragraph', text: 'Suppose the family agreed to a total of PKR 1,200,000. The figures below illustrate the bookkeeping for one trip. They are not a package quote or TAM subscription prices.' },
        { type: 'table', headers: ['Event', 'Payment received', 'Balance remaining'], rows: [
          ['Package agreed', 'PKR 0', 'PKR 1,200,000'],
          ['Deposit · receipt R-101', 'PKR 300,000', 'PKR 900,000'],
          ['Second installment · receipt R-118', 'PKR 500,000', 'PKR 400,000'],
          ['Final installment, once received', 'PKR 400,000', 'PKR 0'],
        ] },
        { type: 'paragraph', text: 'On Friday, the family has paid PKR 800,000. The final row is still a plan. Record each confirmed payment once against LHR-042, even if the payer forwards the same transfer screenshot to two agents. Check the existing receipt reference before adding a payment.' },
        { type: 'paragraph', text: 'The agent can now answer the call precisely. “We received your second payment. Your balance is PKR 400,000. Three applications have been submitted. We still need a clearer scan for the fourth traveler, and I’ll follow up by 3 p.m.”' },
      ],
    },
    {
      id: 'room-allocation',
      title: 'Check room allocations in Makkah and Madinah separately',
      blocks: [
        { type: 'paragraph', text: 'One quad room in Makkah and two twin rooms in Madinah both accommodate four people. A guest count alone cannot tell you whether the hotel confirmed the requested arrangement. Compare the room types and occupants for each stay with the supplier confirmation.' },
        { type: 'paragraph', text: 'Now suppose one traveler moves to a later departure. Review both hotel stays, the transfer list, the traveler’s file and the agreed price. Ask the supplier what changed before revising the balance. Dividing the original package total by four could miss a shared room charge that still applies.' },
      ],
    },
    {
      id: 'departure-checklist',
      title: 'A pre-departure checklist for the agency manager',
      blocks: [
        { type: 'paragraph', text: 'Start the morning review with the nearest departure. Ask each desk to identify open items, who will handle them and when the next update is due.' },
        { type: 'list', items: [
          'Booking agent — match the active traveler list to the departure and ticket references.',
          'Visa desk — check the latest recorded status for each person and flag missing evidence.',
          'Operations — compare room assignments in both cities and transfer headcounts with the latest confirmations.',
          'Accounts — match receipts to the booking total and list any outstanding amount with its agreed due date.',
          'Manager — assign each unresolved item to a named person and agree on the next customer update.',
        ] },
        { type: 'paragraph', text: 'If you build a departure dashboard, label the unit beside every count. One family with four people and one missing scan is one affected booking, one incomplete traveler file and four people on the departure list. Each number answers a different question.' },
        { type: 'link', to: '/blog/reporting-dashboard-requirements', text: 'Use the dashboard requirements checklist to define your departure report' },
      ],
    },
    {
      id: 'tam-demo',
      title: 'How to test Umrah booking software before switching from Excel',
      blocks: [
        { type: 'paragraph', text: 'Pick a completed trip and replace personal details with fictional names and sample documents. During a TAM walkthrough, ask one agent to enter the family booking and a different agent to take the Friday call. Give the second agent only the booking reference.' },
        { type: 'paragraph', text: 'Can they identify the missing file, confirm the last receipt and explain the room split without calling the first agent? Repeat the exercise after changing one traveler’s departure. If someone still has to open a separate sheet, write down exactly which field or permission they need before moving more bookings.' },
        { type: 'link', to: '/contact', text: 'Request a TAM walkthrough with Minor Group' },
      ],
    },
  ],
  faqs: [
    { question: 'What is the difference between a travel CRM and Umrah booking software?', answer: 'A travel CRM often starts with inquiries, quotations and follow-ups. For Umrah operations, check what happens after the sale. Ask to see individual visa files, room allocations, group departures and partial payments in the same demonstration.' },
    { question: 'Can one person pay for several family members?', answer: 'For a shared package, record the payer and receipt against the family booking. Keep a separate traveler record for each person. If relatives booked independently, agree how the payment should be split before posting it to their bookings.' },
    { question: 'Does TAM issue Umrah visas?', answer: 'No. TAM helps agency staff organize documents and track application progress. The agency should update its records from a confirmed source before telling the customer that a visa has been issued.' },
    { question: 'What should I bring to a TAM demo?', answer: 'Bring an anonymized package breakdown, a sample installment schedule and one change your team handles regularly. A room change or a traveler switching departures is a useful test. Leave real passport scans and bank details out of the demo.' },
  ],
  takeaway: 'Try the Friday call with your team. If the answer depends on who picks up the phone, start with that handoff when you plan your TAM setup.',
  relatedService: { label: 'Explore TAM travel agency management software', to: '/services/tam-system-development' },
  relatedSlugs: ['automated-business-reporting', 'reporting-dashboard-requirements', 'custom-dashboard-development-cost'],
  serviceKeys: ['tam'],
  sources: [
    { title: 'Minor Group — TAM booking, visa and payment workflows', url: 'https://www.minorgroup.site/services/tam-system-development' },
    { title: 'Minor Group — A guide to automated business reporting', url: 'https://www.minorgroup.site/blog/automated-business-reporting' },
  ],
}

export default article
