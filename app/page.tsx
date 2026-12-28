import Link from '@/components/Link';
import { AgentGraph } from '@/components/AgentGraph';
import { AskBox } from '@/components/Ask';
import { CareerList, ProjectList } from '@/components/Lists';
import { Triage } from '@/components/Triage';
import { customers, education, interests, site, tools } from '@/lib/content';

export default function Home() {
  return (
    <>
      <section className="wrap hero">
        <div>
          <div className="id">
            <img src="/img/will.jpg" width={300} height={312} alt="Will Chanania" />
            <div><h1>{site.name}</h1><p>{site.role} at <Link href="/career/vts/">VTS</Link></p><p className="dim">New York</p></div>
          </div>
          <p className="pitch">{site.headline}</p>
          <p className="under">{site.pitch}</p>
          <AskBox />
          <p className="links"><a href={site.linkedin}>LinkedIn</a><a href={site.github}>GitHub</a><Link href="/resume/">Resume</Link><Link href="/contact/">Contact</Link></p>
        </div>
        <AgentGraph />
      </section>
      <section className="wrap block role customers">
        <h2>Working with customers</h2>
        <dl>{customers.map((c) => <div key={c.h}><dt>{c.h}</dt><dd>{c.t} <Link href={c.href}>{c.where}</Link></dd></div>)}</dl>
      </section>
      <section className="wrap block"><h2>Career</h2><CareerList /></section>
      <section className="wrap block"><h2>Projects</h2><ProjectList /></section>
      <section className="wrap block" id="triage">
        <h2>Break an integration</h2>
        <p className="lead">Pick a failure or edit the log. Rules find the known causes instantly, and AI can take the ones they miss.</p>
        <Triage />
      </section>
      <section className="wrap block two">
        <div>
          <h2>Education</h2>
          {education.map((e) => <p key={e.school}><strong>{e.school}</strong><br /><span className="dim">{e.detail}</span></p>)}
          <h2 className="later">Away from work</h2>
          <p className="dim">{interests}</p>
        </div>
        <div>
          <h2>Tools I use</h2>
          <dl className="tools">{tools.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </div>
      </section>
    </>
  );
}
