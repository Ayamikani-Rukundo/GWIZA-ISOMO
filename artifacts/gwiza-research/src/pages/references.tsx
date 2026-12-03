import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Search } from 'lucide-react';
import { Link } from 'wouter';

type Reference = {
  authors: string;
  year: string;
  title: string;
  publication: string;
  type: string;
  href: string;
  note: string;
};

type ReferenceGroup = {
  id: string;
  title: string;
  description: string;
  references: Reference[];
};

const groups: ReferenceGroup[] = [
  {
    id: 'rwanda',
    title: 'Rwanda & regional context',
    description: 'National and regional sources for understanding the setting around the research.',
    references: [
      {
        authors: 'National Institute of Statistics of Rwanda, Ministry of Health Rwanda & ICF',
        year: '2021',
        title: 'Rwanda Demographic and Health Survey 2019–20: Final Report',
        publication: 'Kigali, Rwanda and Rockville, Maryland: NISR and ICF.',
        type: 'National survey',
        href: 'https://dhsprogram.com/publications/publication-fr370-dhs-final-reports.cfm',
        note: 'A nationally representative source for population and health context. It is not a school-based mental-health prevalence survey.',
      },
      {
        authors: 'World Health Organization',
        year: '2021–2022',
        title: 'STEPS Country Report: Rwanda',
        publication: 'WHO NCD surveillance country data.',
        type: 'Country data',
        href: 'https://www.who.int/teams/noncommunicable-diseases/surveillance/data/rwanda',
        note: 'Rwanda’s official WHO country page links to national risk-factor surveillance reports and datasets.',
      },
      {
        authors: 'UNICEF',
        year: '2021',
        title: 'The State of the World’s Children 2021: Africa regional brief',
        publication: 'New York: United Nations Children’s Fund.',
        type: 'Regional brief',
        href: 'https://www.unicef.org/media/109886/file/SOWC%202021%20Africa%20regional%20brief.pdf',
        note: 'Regional framing on children’s and adolescents’ mental health, wellbeing and the systems around them.',
      },
    ],
  },
  {
    id: 'adolescent-wellbeing',
    title: 'Adolescent mental health & wellbeing',
    description: 'Foundational evidence on adolescent wellbeing, mental-health needs and the wider determinants of health.',
    references: [
      {
        authors: 'World Health Organization',
        year: '2025',
        title: 'Mental health of adolescents',
        publication: 'WHO fact sheet, 1 September.',
        type: 'Fact sheet',
        href: 'https://www.who.int/news-room/fact-sheets/detail/adolescent-mental-health',
        note: 'An accessible overview of adolescent mental health, risk and protective factors, prevention and care.',
      },
      {
        authors: 'UNICEF',
        year: '2021',
        title: 'The State of the World’s Children 2021: On My Mind',
        publication: 'New York: United Nations Children’s Fund.',
        type: 'Flagship report',
        href: 'https://www.unicef.org/reports/state-worlds-children-2021',
        note: 'Global evidence and recommendations on promoting, protecting and caring for children’s mental health.',
      },
      {
        authors: 'UNICEF',
        year: '2021',
        title: 'On My Mind: How adolescents experience and perceive mental health around the world',
        publication: 'Companion report to The State of the World’s Children 2021. New York: UNICEF.',
        type: 'Adolescent report',
        href: 'https://www.unicef.org/media/119751/file/Companion%20report:%20Adolescents.pdf',
        note: 'A companion report centring adolescents’ own experiences and perspectives.',
      },
      {
        authors: 'World Health Organization',
        year: '2022',
        title: 'World mental health report: Transforming mental health for all',
        publication: 'Geneva: World Health Organization.',
        type: 'Global report',
        href: 'https://www.who.int/publications/i/item/9789240049338',
        note: 'Global evidence and system-level recommendations for improving mental health responses.',
      },
      {
        authors: 'Kieling, C. et al.',
        year: '2011',
        title: 'Child and adolescent mental health worldwide: evidence for action',
        publication: 'The Lancet, 378(9801), pp. 1515–1525.',
        type: 'Journal article',
        href: 'https://doi.org/10.1016/S0140-6736(11)60827-1',
        note: 'A global review outlining the burden and case for action on child and adolescent mental health.',
      },
      {
        authors: 'Polanczyk, G.V. et al.',
        year: '2015',
        title: 'Annual Research Review: A meta-analysis of the worldwide prevalence of mental disorders in children and adolescents',
        publication: 'Journal of Child Psychology and Psychiatry, 56(3), pp. 345–365.',
        type: 'Meta-analysis',
        href: 'https://doi.org/10.1111/jcpp.12381',
        note: 'A systematic synthesis of global prevalence research; estimates vary by methods, population and setting.',
      },
      {
        authors: 'Patel, V. et al.',
        year: '2018',
        title: 'The Lancet Commission on global mental health and sustainable development',
        publication: 'The Lancet, 392(10157), pp. 1553–1598.',
        type: 'Commission report',
        href: 'https://doi.org/10.1016/S0140-6736(18)31612-X',
        note: 'A broad framework connecting mental health with human rights, development and cross-sector action.',
      },
      {
        authors: 'Institute for Health Metrics and Evaluation',
        year: '2024',
        title: 'Global Burden of Disease Results Tool',
        publication: 'Seattle: IHME, University of Washington.',
        type: 'Data tool',
        href: 'https://vizhub.healthdata.org/gbd-results/',
        note: 'Interactive estimates from the Global Burden of Disease study. Check age, year and location before comparing data.',
      },
    ],
  },
  {
    id: 'schools',
    title: 'Schools & support systems',
    description: 'Guidelines and reviews on school environments, school health services and prevention programmes.',
    references: [
      {
        authors: 'World Health Organization',
        year: '2020',
        title: 'Guidelines on mental health promotive and preventive interventions for adolescents',
        publication: 'Helping Adolescents Thrive. Geneva: WHO.',
        type: 'Guideline',
        href: 'https://www.who.int/publications/i/item/9789240011854',
        note: 'Evidence-informed recommendations for psychosocial interventions that promote adolescent mental health and prevent harm.',
      },
      {
        authors: 'World Health Organization & UNICEF',
        year: '2021',
        title: 'Helping Adolescents Thrive Toolkit',
        publication: 'Strategies to promote and protect adolescent mental health. Geneva: WHO and UNICEF.',
        type: 'Implementation toolkit',
        href: 'https://www.who.int/publications/i/item/9789240025554',
        note: 'Practical strategies for supportive environments, caregiver support and psychosocial interventions.',
      },
      {
        authors: 'World Health Organization & UNESCO',
        year: '2021',
        title: 'WHO guideline on school health services',
        publication: 'Geneva: World Health Organization.',
        type: 'Guideline',
        href: 'https://www.who.int/publications/i/item/9789240029392',
        note: 'Recommendations and evidence for health services delivered to primary- and secondary-school students.',
      },
      {
        authors: 'World Health Organization & UNESCO',
        year: '2021',
        title: 'Making every school a health-promoting school: global standards and indicators',
        publication: 'Geneva: WHO and UNESCO.',
        type: 'Global standards',
        href: 'https://www.who.int/publications/i/item/9789240025059',
        note: 'A whole-school framework for health and wellbeing involving students, staff and the wider community.',
      },
      {
        authors: 'Fazel, M., Hoagwood, K., Stephan, S. & Ford, T.',
        year: '2014',
        title: 'Mental health interventions in schools in high-income countries',
        publication: 'The Lancet Psychiatry, 1(5), pp. 377–387.',
        type: 'Review article',
        href: 'https://doi.org/10.1016/S2215-0366(14)70312-8',
        note: 'Reviews school-based mental-health interventions and implementation considerations in high-income settings.',
      },
      {
        authors: 'Fazel, M., Patel, V., Thomas, S. & Tol, W.',
        year: '2014',
        title: 'Mental health interventions in schools in low-income and middle-income countries',
        publication: 'The Lancet Psychiatry, 1(5), pp. 388–398.',
        type: 'Review article',
        href: 'https://doi.org/10.1016/S2215-0366(14)70357-8',
        note: 'Reviews school-based intervention evidence in lower-resource contexts, with attention to delivery and local fit.',
      },
      {
        authors: 'Werner-Seidler, A. et al.',
        year: '2017',
        title: 'School-based depression and anxiety prevention programs for young people: a systematic review and meta-analysis',
        publication: 'Clinical Psychology Review, 51, pp. 30–47.',
        type: 'Systematic review',
        href: 'https://doi.org/10.1016/j.cpr.2016.10.005',
        note: 'Synthesizes trial evidence on school-based prevention programmes for depression and anxiety.',
      },
      {
        authors: 'Langford, R. et al.',
        year: '2014',
        title: 'The WHO Health Promoting School framework for improving the health and well-being of students and their academic achievement',
        publication: 'Cochrane Database of Systematic Reviews, 2014(4), CD008958.',
        type: 'Systematic review',
        href: 'https://doi.org/10.1002/14651858.CD008958.pub2',
        note: 'Reviews evidence for whole-school health-promotion approaches and student outcomes.',
      },
    ],
  },
  {
    id: 'help-seeking',
    title: 'Help-seeking, awareness & stigma',
    description: 'Research on how young people recognise difficulty, decide whether to seek help and experience stigma.',
    references: [
      {
        authors: 'Gulliver, A., Griffiths, K.M. & Christensen, H.',
        year: '2010',
        title: 'Perceived barriers and facilitators to mental health help-seeking in young people: a systematic review',
        publication: 'BMC Psychiatry, 10, 113.',
        type: 'Systematic review',
        href: 'https://doi.org/10.1186/1471-244X-10-113',
        note: 'Synthesizes reported barriers and enablers to young people seeking mental-health support.',
      },
      {
        authors: 'Rickwood, D., Deane, F.P., Wilson, C.J. & Ciarrochi, J.',
        year: '2005',
        title: 'Young people’s help-seeking for mental health problems',
        publication: 'Australian e-Journal for the Advancement of Mental Health, 4(3), pp. 218–251.',
        type: 'Journal article',
        href: 'https://doi.org/10.5172/jamh.4.3.218',
        note: 'A widely cited conceptual review of the help-seeking process among young people.',
      },
      {
        authors: 'Jorm, A.F. et al.',
        year: '1997',
        title: 'Mental health literacy: a survey of the public’s ability to recognise mental disorders and their beliefs about the effectiveness of treatment',
        publication: 'Medical Journal of Australia, 166(4), pp. 182–186.',
        type: 'Journal article',
        href: 'https://doi.org/10.5694/j.1326-5377.1997.tb140071.x',
        note: 'Introduces mental-health literacy as a factor in recognising problems and knowing where to seek help.',
      },
      {
        authors: 'Clement, S. et al.',
        year: '2015',
        title: 'What is the impact of mental health-related stigma on help-seeking? A systematic review of quantitative and qualitative studies',
        publication: 'Psychological Medicine, 45(1), pp. 11–27.',
        type: 'Systematic review',
        href: 'https://doi.org/10.1017/S0033291714000129',
        note: 'Examines how stigma may affect decisions to seek help across quantitative and qualitative research.',
      },
      {
        authors: 'Thornicroft, G. et al.',
        year: '2016',
        title: 'Evidence for effective interventions to reduce mental-health-related stigma and discrimination',
        publication: 'The Lancet, 387(10023), pp. 1123–1132.',
        type: 'Review article',
        href: 'https://doi.org/10.1016/S0140-6736(15)00298-6',
        note: 'Reviews evidence on approaches to reducing stigma and discrimination related to mental health.',
      },
    ],
  },
  {
    id: 'safe-practice',
    title: 'Rights, safe practice & digital health',
    description: 'Rights-based standards and practical guidance for services, research and responsible technology.',
    references: [
      {
        authors: 'World Health Organization',
        year: '2016',
        title: 'mhGAP Intervention Guide, version 2.0',
        publication: 'Geneva: World Health Organization.',
        type: 'Clinical guidance',
        href: 'https://www.who.int/publications/i/item/9789241549790',
        note: 'Evidence-based guidance for qualified health workers in non-specialist settings; not a self-diagnosis tool.',
      },
      {
        authors: 'World Health Organization',
        year: '2021',
        title: 'Guidance on community mental health services: promoting person-centred and rights-based approaches',
        publication: 'Geneva: World Health Organization.',
        type: 'Service guidance',
        href: 'https://www.who.int/publications/i/item/9789240025707',
        note: 'Guidance for mental-health systems and services grounded in person-centred care and human rights.',
      },
      {
        authors: 'World Health Organization & Office of the United Nations High Commissioner for Human Rights',
        year: '2023',
        title: 'Mental health, human rights and legislation: guidance and practice',
        publication: 'Geneva: WHO and OHCHR.',
        type: 'Rights guidance',
        href: 'https://www.who.int/publications/i/item/9789240080737',
        note: 'A rights-based reference for mental-health policy, legislation and services.',
      },
      {
        authors: 'World Health Organization',
        year: '2021',
        title: 'Global strategy on digital health 2020–2025',
        publication: 'Geneva: World Health Organization.',
        type: 'Digital health strategy',
        href: 'https://www.who.int/publications/i/item/9789240020924',
        note: 'Sets out principles for aligning digital-health initiatives with people, health systems and national strategy.',
      },
      {
        authors: 'World Health Organization',
        year: '2019',
        title: 'Recommendations on digital interventions for health system strengthening',
        publication: 'WHO guideline. Geneva: World Health Organization.',
        type: 'Digital health guideline',
        href: 'https://www.who.int/publications/i/item/9789241550505',
        note: 'Evaluates benefits, harms, feasibility and equity; explicitly cautions that digital tools do not replace functioning health systems.',
      },
      {
        authors: 'World Health Organization',
        year: '2021',
        title: 'Ethics and governance of artificial intelligence for health',
        publication: 'WHO guidance. Geneva: World Health Organization.',
        type: 'AI ethics guidance',
        href: 'https://www.who.int/publications/i/item/9789240029200',
        note: 'Principles and recommendations for keeping human rights and ethics central in health-related AI.',
      },
      {
        authors: 'United Nations',
        year: '1989',
        title: 'Convention on the Rights of the Child',
        publication: 'United Nations Treaty Series, 1577, p. 3.',
        type: 'International convention',
        href: 'https://www.ohchr.org/en/instruments-mechanisms/instruments/convention-rights-child',
        note: 'The international framework for children’s rights, including participation, protection and best interests.',
      },
      {
        authors: 'World Health Organization & UNAIDS',
        year: '2015',
        title: 'Global standards for quality health-care services for adolescents: standards and criteria',
        publication: 'Geneva: World Health Organization.',
        type: 'Service standards',
        href: 'https://www.who.int/publications/i/item/9789241549332',
        note: 'Standards to help services become accessible, acceptable and appropriate for adolescents.',
      },
      {
        authors: 'World Health Organization',
        year: '2021',
        title: 'LIVE LIFE: an implementation guide for suicide prevention in countries',
        publication: 'Geneva: World Health Organization.',
        type: 'Prevention guide',
        href: 'https://www.who.int/publications/i/item/9789240026629',
        note: 'A public-health implementation guide for national and local suicide-prevention action.',
      },
    ],
  },
];

const groupOrder = ['adolescent-wellbeing', 'schools', 'help-seeking', 'rwanda', 'safe-practice'];
const orderedGroups = [...groups].sort((a, b) => groupOrder.indexOf(a.id) - groupOrder.indexOf(b.id));
const allReferences = orderedGroups.flatMap((group) => group.references);

function Brand() {
  return (
    <Link href="/" className="brand" aria-label="GWIZA Research home">
      <span className="brand-symbol" aria-hidden="true"><i/><i/><i/></span>
      <span>GWIZA<small>RESEARCH</small></span>
    </Link>
  );
}

export default function References() {
  const [query, setQuery] = useState('');
  const [activeGroup, setActiveGroup] = useState('all');
  useEffect(() => {
    document.title = 'References & Further Reading | GWIZA Research';
    return () => { document.title = 'GWIZA Research'; };
  }, []);

  const filteredGroups = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    return orderedGroups
      .filter((group) => activeGroup === 'all' || group.id === activeGroup)
      .map((group) => ({
        ...group,
        references: group.references.filter((reference) => {
          const searchable = [
            reference.authors,
            reference.year,
            reference.title,
            reference.publication,
            reference.type,
            reference.note,
          ].join(' ').toLocaleLowerCase();
          return !normalizedQuery || searchable.includes(normalizedQuery);
        }),
      }))
      .filter((group) => group.references.length > 0);
  }, [activeGroup, query]);
  const resultCount = filteredGroups.reduce((count, group) => count + group.references.length, 0);

  return (
    <div className="references-page">
      <header className="topbar">
        <div className="topbar-inner">
          <Brand/>
          <nav className="topnav references-topnav" aria-label="References navigation">
            <Link href="/">Project home</Link>
            <Link href="/survey">Take part</Link>
          </nav>
          <Link className="references-home-link" href="/"><ArrowLeft size={15}/> Back to project</Link>
        </div>
      </header>
      <main className="references-main">
        <section className="references-browser" aria-label="Browse references">
          <div className="references-heading">
            <h1 className="serif">References</h1>
            <span>{allReferences.length} sources</span>
          </div>
          <div className="references-tools">
            <label className="references-search">
              <Search size={17} aria-hidden="true"/>
              <span className="sr-only">Search references</span>
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search title, author or topic"/>
              {query && <button type="button" onClick={() => setQuery('')} aria-label="Clear search">Clear</button>}
            </label>
            <span className="references-result-count" aria-live="polite">{resultCount} of {allReferences.length} sources</span>
          </div>

          <div className="reference-filters" aria-label="Filter by topic">
            <button type="button" className={activeGroup === 'all' ? 'active' : ''} onClick={() => setActiveGroup('all')}>All sources <span>{allReferences.length}</span></button>
            {orderedGroups.map((group) => (
              <button key={group.id} data-group={group.id} type="button" className={activeGroup === group.id ? 'active' : ''} onClick={() => setActiveGroup(group.id)}>
                {group.title}<span>{group.references.length}</span>
              </button>
            ))}
          </div>

          {filteredGroups.length ? filteredGroups.map((group) => (
            <section className="reference-group" data-group={group.id} key={group.id} aria-labelledby={`reference-group-${group.id}`}>
              <div className="reference-group-heading">
                <div><span className="section-index">{String(orderedGroups.findIndex((item) => item.id === group.id) + 1).padStart(2, '0')} / READING LIST</span><h2 className="serif" id={`reference-group-${group.id}`}>{group.title}</h2></div>
              </div>
              <ol className="reference-list">
                {group.references.map((reference) => {
                  const referenceNumber = allReferences.indexOf(reference) + 1;
                  return (
                    <li className="reference-card" key={reference.title}>
                      <span className="reference-number">{String(referenceNumber).padStart(2, '0')}</span>
                      <div className="reference-card-content">
                        <span className="reference-type">{reference.type}</span>
                        <p className="reference-citation"><strong>{reference.authors}</strong> ({reference.year}). <a href={reference.href} target="_blank" rel="noopener noreferrer">{reference.title}<ArrowUpRight size={14} aria-hidden="true"/></a>. <em>{reference.publication}</em></p>
                        <p className="reference-note">{reference.note}</p>
                        <a className="reference-open-link" href={reference.href} target="_blank" rel="noopener noreferrer">Open publication <ArrowUpRight size={13} aria-hidden="true"/></a>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </section>
          )) : (
            <div className="references-empty"><Search size={22}/><h2 className="serif">No matches yet.</h2><p>Try a different title, author or topic.</p><button type="button" onClick={() => { setQuery(''); setActiveGroup('all'); }}>Show all sources</button></div>
          )}
        </section>
        <footer className="references-footer">
          <Brand/>
          <p>Selected references and further reading for the GWIZA Research project.</p>
          <Link href="/" className="references-footer-link">Return to the project <ArrowUpRight size={14}/></Link>
        </footer>
      </main>
    </div>
  );
}
