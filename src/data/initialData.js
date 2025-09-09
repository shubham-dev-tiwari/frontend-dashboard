const initialData = {
  categories: [
    {
      id: 'cspm',
      name: 'CSPM Executive Dashboard',
      widgets: [
        { id: 'w1', title: 'Risk Overview', text: 'Summary text for risk overview' },
        { id: 'w2', title: 'Top Issues', text: 'List of top issues (sample)' }
      ]
    },
    {
      id: 'ops',
      name: 'Operations',
      widgets: [
        { id: 'w3', title: 'Alerts', text: 'Recent system alerts' },
        { id: 'w4', title: 'Uptime', text: 'Uptime metrics (sample)' }
      ]
    },
    {
      id: 'sales',
      name: 'Sales',
      widgets: [
        { id: 'w5', title: 'Leads', text: 'Leads summary' }
      ]
    }
  ]
}

export default initialData