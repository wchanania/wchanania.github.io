// Each rule looks for evidence in the log. The rule with the strongest evidence
// decides the cause, the owner and the client note.
  export const SAMPLES = [
    { name: 'Expired certificate', log: `08:58:02 INFO  sync ok, 412 badges updated
09:03:02 WARN  tls: certificate for harbortower expires today
09:08:03 ERROR tls handshake failed: certificate has expired
09:13:03 ERROR tls handshake failed: certificate has expired
09:13:04 INFO  retry scheduled in 300s
09:18:04 ERROR tls handshake failed: certificate has expired` },
    { name: 'Changed password', log: `13:40:11 INFO  sync ok, 388 badges updated
13:45:11 INFO  POST /oauth/token
13:45:12 ERROR 401 Unauthorized: invalid_client
13:50:12 INFO  POST /oauth/token
13:50:13 ERROR 401 Unauthorized: invalid_client
13:55:13 WARN  service account locked after repeated failures` },
    { name: 'Blocked by firewall', log: `22:15:40 INFO  sync ok, 97 visitors sent
22:20:40 INFO  connecting to 10.20.4.18:443
22:21:10 ERROR connect ETIMEDOUT 10.20.4.18:443
22:26:10 INFO  connecting to 10.20.4.18:443
22:26:40 ERROR connect ETIMEDOUT 10.20.4.18:443
22:27:02 INFO  vendor status page: all systems operational` },
    { name: 'Too many requests', log: `10:00:01 INFO  sync ok, 1204 events read
10:00:02 INFO  GET /v2/events?page=1
10:00:04 WARN  429 Too Many Requests, retry-after 30
10:00:05 INFO  GET /v2/events?page=1
10:00:05 WARN  429 Too Many Requests, retry-after 60
10:00:06 ERROR sync aborted: rate limit exceeded` },
    { name: 'Changed data format', log: `16:30:00 INFO  sync ok, 640 badges updated
16:35:00 INFO  200 OK, 640 records received
16:35:01 ERROR validation failed: missing required field "badge_id"
16:35:01 WARN  unknown field "credential_id" ignored
16:35:02 ERROR 640 of 640 records rejected
16:40:01 ERROR validation failed: missing required field "badge_id"` },
  ];

  type Rule = { cause: string; owner: string; signs: RegExp[]; next: string; note: string | null };

const RULES: Rule[] = [
    { cause: 'The client’s TLS certificate expired', owner: 'Client IT', signs: [/certificate has expired/i, /certificate .*expires/i, /handshake failed/i],
      next: 'Ask for a renewed certificate, then replay the missed syncs.',
      note: 'Your access system’s security certificate has expired, so we can’t connect safely. Once your IT team renews it, we’ll resume the sync and catch up on anything missed.' },
    { cause: 'The service account’s credentials stopped working', owner: 'Integrations', signs: [/\b401\b/, /invalid_(client|grant)|unauthori[sz]ed/i, /account locked/i],
      next: 'Pause retries so the account stays unlocked, then request new credentials.',
      note: 'The account we use to connect to your access system is being refused, which usually follows a password change. We’ve paused the sync. Please send new credentials through your secure channel.' },
    { cause: 'Something on the network is blocking the connection', owner: 'Client IT', signs: [/ETIMEDOUT|timed out/i, /ECONNREFUSED|connection refused/i, /all systems operational/i],
      next: 'Confirm recent firewall changes and check that our addresses are allowed.',
      note: 'We can’t reach your access server, and the vendor reports no outage. Has your firewall or network changed recently? We can share the addresses that need to be allowed.' },
    { cause: 'The sync is calling the vendor’s API too often', owner: 'Integrations', signs: [/\b429\b|too many requests/i, /rate limit/i, /retry-after/i],
      next: 'Honor retry-after, slow the polling, and resume from the last page.',
      note: null },
    { cause: 'The vendor changed its data format', owner: 'Engineering', signs: [/missing required field/i, /unknown field/i, /records rejected|validation failed/i],
      next: 'Map the new field, add a test for it, and replay the rejected records.',
      note: 'Your access system’s vendor changed the format of its data, so new updates aren’t being applied yet. We’re adjusting our side. You don’t need to do anything.' },
    { cause: 'The vendor’s service is failing', owner: 'Support', signs: [/\b50[0234]\b/, /bad gateway|service unavailable|internal server error/i],
      next: 'Check the vendor’s status page, open a case, and keep retrying.',
      note: 'Your access system’s vendor is having a problem on its side. We’ve contacted them and will resume the sync when it recovers.' },
  ];

export function triage(text: string) {
  const lines = text.split('\n');
  const scored = RULES.map((rule) => {
    const evidence = lines.map((l, i) => i).filter((i) => rule.signs.some((s) => s.test(lines[i])));
    const kinds = rule.signs.filter((s) => s.test(text)).length;
    return { rule, evidence, score: kinds * 10 + evidence.length };
  }).sort((a, b) => b.score - a.score);
  const errors = lines.filter((l) => /\b(ERROR|WARN|FATAL)\b/i.test(l));
  const time = (l?: string) => l?.match(/\b\d{2}:\d{2}(:\d{2})?\b/)?.[0];
  const healthy = lines.filter((l) => /\bsync ok\b/i.test(l)).pop();
  return { lines, best: scored[0].score ? scored[0] : null, errors, lastGood: time(healthy), firstBad: time(errors[0]) };
}
