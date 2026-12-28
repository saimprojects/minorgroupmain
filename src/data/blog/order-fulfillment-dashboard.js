const article = {
  slug: 'order-fulfillment-dashboard',
  title: 'Order Fulfillment Dashboard: 5 KPIs to Track Before Pickup',
  seoTitle: 'Order Fulfillment Dashboard: 5 KPIs for E-commerce',
  description: 'Build an order fulfillment dashboard with five shipping KPIs, a worked example and a checklist for catching delayed orders before the courier arrives.',
  category: 'Dashboards',
  publishedAt: '2026-12-28',
  readTime: '4 min read',
  excerpt: 'A courier arrives in 45 minutes. Which orders need help? Use five metrics and a simple dispatch queue to decide what to do next.',
  quickAnswer: 'An order fulfillment dashboard should show orders due today, orders at risk, overdue orders, the age of the oldest open order and the on-time dispatch rate. Let staff open each count to see the order IDs, blockers, owners and next actions.',
  intro: 'It’s 3:15 p.m. and the courier arrives at four. Your store has 12 open orders. One has been waiting since yesterday, but the customer chose delivery next week. Another came in an hour ago, needs a replacement item and must leave today. Which one should the warehouse lead handle first?',
  sections: [
    {
      id: 'dispatch-deadline',
      title: 'Start with the dispatch deadline',
      blocks: [
        { type: 'paragraph', text: 'Give every order a dispatch deadline in the warehouse’s local time. Use the customer promise, shipping service and pickup schedule to set it. Keep the original deadline when a shipment runs late so the team can measure what happened.' },
        { type: 'paragraph', text: 'Agree on what counts as dispatched. In this example, the warehouse records the handoff when the courier accepts the parcel. A printed label alone leaves the order open. If your store marks orders fulfilled when labels print, keep a separate handoff time.' },
        { type: 'paragraph', text: 'Shopify’s order reports distinguish time to fulfill from time to ship. Check which event your store actually records before you use either field to measure a physical handoff.' },
      ],
    },
    {
      id: 'fulfillment-kpis',
      title: 'Which five fulfillment KPIs should you track?',
      blocks: [
        { type: 'paragraph', text: 'For this example, exclude canceled orders and count each order once. An order remains open until the courier accepts its final parcel. The 60-minute warning window is a starting point you can adjust to your packing time.' },
        { type: 'table', headers: ['Metric', 'Calculation', 'Decision'], rows: [
          ['Open orders due today', 'Count open orders with a deadline today, including missed deadlines.', 'How much work remains this shift?'],
          ['At risk', 'Count open orders due in the next 60 minutes that are blocked or still need packing.', 'Who needs help before pickup?'],
          ['Overdue', 'Count all open orders past their deadline, including earlier dates.', 'Which customers may need an update?'],
          ['Oldest open order', 'Measure elapsed time since the earliest open order was placed.', 'Is a long wait intentional?'],
          ['On-time dispatch rate', 'Divide orders handed off by their deadline by all orders due in a completed period. Multiply by 100.', 'Did we meet our shipping promises?'],
        ] },
        { type: 'paragraph', text: 'These counts overlap. An order due at four that still needs packing appears under both “due today” and “at risk.” Adding those two numbers would exaggerate the workload.' },
      ],
    },
    {
      id: 'pickup-example',
      title: 'A worked example with 45 minutes to go',
      blocks: [
        { type: 'paragraph', text: 'Of the 12 open orders, eight are due by 4 p.m. and four are due later in the week. Five of the eight are packed and ready. Here are the three that need attention.' },
        { type: 'table', headers: ['Order', 'Blocker', 'Next action'], rows: [
          ['1042', 'Damaged item', 'Inventory lead checks for a replacement immediately.'],
          ['1047', 'Missing apartment number', 'Support contacts the customer while packing continues.'],
          ['1051', 'Waiting for packing', 'Shift lead assigns a packer before the next batch.'],
        ] },
        { type: 'paragraph', text: 'By four, seven orders have left. The eighth is still waiting for an address. After the deadline it moves from at risk to overdue. For this pickup, the on-time dispatch rate is 7 ÷ 8 × 100 = 87.5%. Counting only shipped orders would show 100% and hide the missed promise.' },
      ],
    },
    {
      id: 'data-sources',
      title: 'Connect each field to a source your team can check',
      blocks: [
        { type: 'list', items: [
          'Store or order system — order ID, placement time, cancellation status and promised dispatch time.',
          'Warehouse — parcel IDs, packing status, remaining items and assigned staff member.',
          'Courier or dispatch log — actual handoff time for each parcel.',
          'Support queue — blocker, owner and next follow-up time.',
        ] },
        { type: 'paragraph', text: 'Show the last successful update beside the queue. If a courier feed stops updating, flag the missing confirmation for review. A supervisor can then check the pickup manifest before sending a delay notice.' },
      ],
    },
    {
      id: 'test-the-dashboard',
      title: 'Test the dashboard against a completed shift',
      blocks: [
        { type: 'paragraph', text: 'Choose a recent pickup and reconstruct the queue as it stood one hour before departure. Compare the final results with the signed manifest. Include a canceled order, a split shipment and an order with a label printed before pickup but handed over the next day.' },
        { type: 'paragraph', text: 'Ask a shift lead to find the first order they would act on and explain why. If they still need to search a chat thread for the blocker or owner, add that detail to the queue before building another chart.' },
      ],
    },
  ],
  faqs: [
    { question: 'Can I start an order fulfillment dashboard in a spreadsheet?', answer: 'Yes. Use one row per order and columns for deadline, packing status, handoff time, blocker and owner. Test it for a few pickups. Consider automating the updates when staff spend too much time reconciling exports.' },
    { question: 'How should I handle partial shipments?', answer: 'Keep one record per parcel linked to the order ID. If two of three parcels leave on time, the order stays open until the third leaves. Track parcel performance separately if your team needs it.' },
    { question: 'Is on-time dispatch the same as on-time delivery?', answer: 'Dispatch measures when the courier accepts the shipment. Delivery measures when it reaches the customer. Compare each event with its own promised deadline to see where a delay occurred.' },
  ],
  takeaway: 'Bring one day of anonymized orders, the pickup schedule and the handoff log to your first dashboard planning session. Use them to agree on which orders should have appeared in the warning queue.',
  relatedService: { label: 'Explore business dashboard development', to: '/services/business-dashboard-development' },
  relatedSlugs: ['reporting-dashboard-requirements', 'automated-business-reporting', 'custom-dashboard-development-cost'],
  serviceKeys: ['dashboard'],
  sources: [{ title: 'Shopify Help Center — Order reports', url: 'https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/order-reports' }],
}

export default article
