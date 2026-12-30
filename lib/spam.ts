// Catches sales pitches sent through the contact form. A message has to be about
// a service people cold-sell AND read like a pitch, so someone asking Will for
// help with their own site or SEO still gets through.
const topic = /\b(seo|search engine optimi[sz]ation|back ?links?|guest posts?|(google|search) rank(ing|ings)?|(first|top) page of google|page (one|1) of google|domain authority|web(site)? (re)?design|lead generation|digital marketing|social media marketing|website traffic|explainer videos?)\b/i;
const pitch = [
  /\b(we|i)( have|'ve)? (ran|run|did|performed|conducted|completed) an? (\w+ )?(check|audit|scan|analysis|review)\b/i,
  /\b(found|noticed|spotted|identified) (\w+ ){0,3}(errors?|issues?|problems?|mistakes)\b/i,
  /\b(your|the) (web)?site (might|may|does|is|will|could)( not|n't)\b/i,
  /\b(rank|ranking|show(ing)? up|appear(ing)?) (\w+ ){0,3}(on|in) (google|search)/i,
  /\b(we|i) (can|could|will) (help you|improve your|increase your|boost your|get you)\b/i,
  /\bwe (offer|provide|speciali[sz]e)\b/i,
  /\b(grow|boost|increase) your (business|sales|traffic|revenue|rankings?|visibility)\b/i,
  /\b(affordable|free (audit|quote|proposal|consultation)|price list|our (packages|services|pricing))\b/i,
  /\b(send|share) (you )?(\w+ ){0,3}(quote|proposal|audit|report|packages|price)/i,
];

export function looksLikePitch(message: string): boolean {
  const text = message.replace(/[’‘]/g, "'").replace(/\s+/g, ' ');
  return topic.test(text) && pitch.filter((p) => p.test(text)).length >= 2;
}
