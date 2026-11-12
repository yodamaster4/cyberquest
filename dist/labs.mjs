const rules = [
  { id: 'web', name: 'Public → storefront', description: 'HTTPS · Allow', matches: packet => packet.source === 'Internet' && packet.target === 'storefront' && packet.service === 'HTTPS', allow: true },
  { id: 'admin', name: 'IT → admin console', description: 'Management · Allow', matches: packet => packet.source === 'IT' && packet.target === 'admin' && packet.service === 'Management', allow: true },
  { id: 'legacy', name: 'Any zone → admin console', description: 'Management · Allow', matches: packet => packet.target === 'admin' && packet.service === 'Management', allow: true },
  { id: 'deny', name: 'Any zone → any system', description: 'Any service · Block', matches: () => true, allow: false },
];
const traffic = [
  { source: 'Internet', target: 'storefront', service: 'HTTPS', allow: true },
  { source: 'IT', target: 'admin', service: 'Management', allow: true },
  { source: 'Guest', target: 'admin', service: 'Management', allow: false },
  { source: 'Internet', target: 'admin', service: 'Management', allow: false },
  { source: 'Guest', target: 'storefront', service: 'HTTPS', allow: false },
  { source: 'Guest', target: 'database', service: 'Database', allow: false },
];

export const timeline = [
  { id: 'normal', time: '08:04', source: 'Identity', event: 'E-17 signs in from the usual device after MFA.' },
  { id: 'backup', time: '08:07', source: 'Backup', event: 'Scheduled payroll backup completes.' },
  { id: 'deny', time: '09:12', source: 'Identity', event: 'E-17 denies three unexpected MFA prompts.' },
  { id: 'allow', time: '09:14', source: 'Identity', event: 'E-17 approves MFA from an unrecognized device.' },
  { id: 'export', time: '09:16', source: 'File audit', event: 'The same session exports 460 payroll records.' },
];
export const responses = [
  { id: 'watch', name: 'Wait for another alert before responding' },
  { id: 'contain', name: 'Revoke the session and escalate with preserved evidence' },
  { id: 'erase', name: 'Clear the device’s audit trail and close the alert' },
];

export const grants = [
  { id: 'finance', name: 'Maya', context: 'Moved from Finance to Marketing', capabilities: ['Payroll', 'Campaigns'], needed: ['Campaigns'] },
  { id: 'contractor', name: 'Jordan', context: 'Contract ended last Friday', capabilities: ['VPN', 'Help desk'], needed: [] },
  { id: 'analyst', name: 'Riley', context: 'Active support analyst', capabilities: ['Help desk', 'Global admin'], needed: ['Help desk'] },
];

export const labs = [
  { id: 'firewall', title: 'Firewall policy', subtitle: 'Test packet flow', symbol: '⇄', objectives: '3.2 · 4.5', intro: 'Keep the public storefront and IT management path working. Block every other path. Rules are read from top to bottom and the first match wins.' },
  { id: 'logs', title: 'Sign-in investigation', subtitle: 'Correlate audit evidence', symbol: '≋', objectives: '4.4 · 4.8 · 4.9', intro: 'An employee reports unexpected MFA prompts. Select the three timeline entries that connect the suspicious sign-in to data access, then choose a containment action.' },
  { id: 'iam', title: 'Access review', subtitle: 'Verify least privilege', symbol: '⌘', objectives: '4.6', intro: 'Update access after a role change and a contractor departure. Keep only the access each active employee needs, then run the authorization tests.' },
];

export function newLab(id) {
  if (id === 'firewall') return { order: ['deny', 'web', 'legacy', 'admin'], enabled: rules.map(rule => rule.id) };
  if (id === 'logs') return { evidence: [], response: '' };
  return { access: grants.flatMap(person => person.capabilities.map(capability => grantKey(person.id, capability))).filter(key => key !== 'finance:Campaigns') };
}

export function grantKey(person, capability) {
  return person + ':' + capability;
}

export function firewallRules(order) {
  return order.map(id => rules.find(rule => rule.id === id));
}

export function moveRule(order, index, delta) {
  const next = [...order];
  const destination = index + delta;
  if (index < 0 || index >= next.length || destination < 0 || destination >= next.length) return next;
  [next[index], next[destination]] = [next[destination], next[index]];
  return next;
}

export function gradeLab(id, draft) {
  if (id === 'firewall') {
    const active = firewallRules(draft.order).filter(rule => draft.enabled.includes(rule.id));
    const packetChecks = traffic.map(packet => {
      const match = active.find(rule => rule.matches(packet));
      const actual = match?.allow ?? false;
      return {
        label: packet.source + ' → ' + packet.target + ' · ' + packet.service,
        ok: actual === packet.allow,
        detail: (actual ? 'Allowed' : 'Blocked') + ' by ' + (match?.name ?? 'implicit deny') + '. Expected ' + (packet.allow ? 'allow.' : 'block.'),
      };
    });
    return [...packetChecks, { label: 'Remove the legacy grant', ok: !draft.enabled.includes('legacy'), detail: 'Disable the broad management allow so a later reorder cannot reopen access.' }];
  }
  if (id === 'logs') {
    const expected = ['deny', 'allow', 'export'];
    return [
      { label: 'Suspicious MFA and export trail', ok: expected.every(entry => draft.evidence.includes(entry)), detail: 'Link the denied prompts, approval from the unfamiliar device, and export from the same session.' },
      { label: 'Relevant evidence only', ok: draft.evidence.every(entry => expected.includes(entry)), detail: 'The earlier known-device sign-in and routine backup do not establish the suspicious chain.' },
      { label: 'Containment decision', ok: draft.response === 'contain', detail: 'Revoke the suspicious session, preserve the logs, and escalate through incident response.' },
    ];
  }
  return grants.flatMap(person => person.capabilities.map(capability => {
    const needed = person.needed.includes(capability);
    const granted = draft.access.includes(grantKey(person.id, capability));
    return { label: person.name + ' · ' + capability, ok: needed === granted, detail: needed ? 'Allow this access for the current role.' : 'Remove this grant to enforce least privilege.' };
  }));
}
