import { useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Mail, Phone, MapPin, Globe, ChevronRight, Users, GraduationCap, BookOpen, ExternalLink } from 'lucide-react'

const leadershipRoles = [
  {
    id: 'editor-in-chief',
    roleLabel: 'Editor-in-Chief',
    accent: 'var(--accent)',
    members: [
      {
        name: 'Dr. Vishal R. Panse',
        initials: 'VRP',
        qualifications: 'Postdoc (Physics), Ph.D. (Physics), M.Phil. (Physics), M.Sc. (Physics), M.Sc. (Comm & Dist Edu)',
        scopusId: '56418064800',
        scopusUrl: null,
        designation: 'Director, Radhakisan Foundation',
        institution: 'Radhakisan Foundation',
        location: 'Nagbhid, India',
      },
    ],
  },
  {
    id: 'associate-editor',
    roleLabel: 'Associate Editor',
    accent: 'var(--accent-2)',
    members: [
      {
        name: 'Dr. Arti Hadap',
        initials: 'AH',
        qualifications: 'Postdoc (Physics), Ph.D. (Physics), M.Sc. (Physics)',
        scopusId: '37048890600',
        scopusUrl: 'https://www.scopus.com/redirect.uri?url=https://orcid.org/0000-0003-0628-3112&authorId=37048890600&origin=AuthorProfile&orcId=0000-0003-0628-3112&category=orcidLink',
        designation: 'Associate Professor, Department of Basic Science & Humanities',
        institution: 'Mukesh Patel School of Technology Management & Engineering',
        location: 'Mumbai, India',
      },
    ],
  },
  {
    id: 'managing-editor',
    roleLabel: 'Managing Editor',
    accent: 'var(--accent-3)',
    members: [
      {
        name: 'Dr. Aparna Dixit',
        initials: 'AD',
        qualifications: 'Postdoc (Physics), Ph.D. (Physics), M.Sc. (Physics)',
        scopusId: '24790368500',
        scopusUrl: null,
        designation: 'Professor, Department of Basic Science & Humanities',
        institution: 'Pranveer Singh Institute of Technology (PSIT)',
        location: 'Kanpur, India',
      },
    ],
  },
]

const editors = [
  {
    name: 'Dr. Asha Anish Madhavan',
    title: 'Associate Professor – Engineering',
    role: 'Program Leader – Nanotechnology',
    institution: 'Amity University Dubai',
    location: 'Dubai International Academic City, Dubai, UAE',
    email: 'amadhavan@amityuniversity.ae',
    website: 'www.amityuniversity.ae',
    phones: [
      { label: 'Tel', number: '+971 4 455 4900' },
      { label: 'Direct', number: '+971 4 455 4749' },
      { label: 'Fax', number: '+971 4 435 6810' },
      { label: 'Mobile', number: '+971 55 842 5297' },
    ],
    specialization: ['Nanotechnology', 'Engineering', 'Materials Research', 'Nanomaterials'],
    bio: 'Dr. Asha Anish Madhavan is an Associate Professor in Engineering and Program Leader for Nanotechnology at Amity University Dubai. She brings expertise in nanotechnology and materials engineering, contributing to the journal\'s focus on cutting-edge materials research and engineering innovations in the UAE region.',
    initials: 'AAM',
    accent: 'var(--accent)',
    affiliations: null,
  },
  {
    name: 'Dr. Jyoti Giri',
    title: 'Senior Research Specialist',
    role: 'Chemistry',
    institution: 'Tribhuvan University (TU)',
    location: 'Ghantaghar, Kathmandu, Bagmati Province, Nepal',
    email: 'jyoti.giri@trc.tu.edu.np',
    website: null,
    phones: [
      { label: 'Tel', number: '+977-1-5454975 / 5437362' },
    ],
    specialization: ['Chemistry', 'Polymer Science', 'Materials Research', 'Analytical Chemistry'],
    bio: 'Dr. Jyoti Giri serves as a Senior Research Specialist in Chemistry, affiliated with multiple premier institutions in Nepal including Tri-Chandra Multiple Campus (TC) of Tribhuvan University, Nepal Polymer Institute (NPI), and Nepal Development and Research Institute (NDRI). Her interdisciplinary expertise spans chemistry, polymer science, and materials research.',
    initials: 'JG',
    accent: 'var(--accent-2)',
    affiliations: [
      'Tri-Chandra Multiple Campus (TC), Tribhuvan University, Ghantaghar, Kathmandu, Nepal',
      'Nepal Polymer Institute (NPI), P.O. Box 24411, Kathmandu, Nepal',
      'Nepal Development and Research Institute (NDRI), Manbhawan, Lalitpur, Nepal',
    ],
  },
  {
    name: 'Dr. Rakesh Sharma',
    title: 'Professor & Head of Department',
    role: 'Department of Physics',
    institution: 'National Defence Academy (NDA)',
    location: 'Pune 411023, Maharashtra, India',
    email: 'rakeshsharma.nda78@gmail.com',
    website: null,
    phones: [
      { label: 'Mobile', number: '+91 9172422782' },
    ],
    specialization: ['Astrophysics', 'Nanotechnology', 'Optical Fiber', 'Material Science'],
    bio: 'Dr. Rakesh Sharma is a Professor and Head of the Physics Department at the National Defence Academy (NDA), Pune. With expertise spanning astrophysics, nanotechnology, optical fiber technologies, and material science, he brings a unique interdisciplinary perspective that bridges theoretical physics with advanced engineering applications.',
    initials: 'RS',
    accent: 'var(--accent-3)',
    affiliations: null,
  },
]

export default function EditorialBoardPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const activeRole = searchParams.get('role')

  useEffect(() => {
    if (activeRole) {
      const el = document.getElementById(activeRole)
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }, 80)
      }
    }
  }, [activeRole])

  return (
    <div className="page-wrapper" style={{ paddingBottom: 80 }}>
      {/* Page Header */}
      <section className="page-header relative overflow-hidden">
        <div className="container-xl relative">
          <nav className="flex items-center gap-2 mb-6" style={{ fontSize: 12, color: 'var(--muted)' }}>
            <Link to="/" style={{ color: 'var(--muted)', textDecoration: 'none' }}>Home</Link>
            <ChevronRight size={12} />
            <span style={{ color: 'var(--accent)' }}>Editorial Board</span>
          </nav>

          <span className="label">Our Leadership</span>
          <h1 className="heading-xl" style={{ fontSize: 'clamp(2.25rem, 5vw, 3.75rem)', marginBottom: 20, maxWidth: 720 }}>
            Editorial <span style={{ color: 'var(--accent)' }}>Board</span>
          </h1>
          <p className="body-muted" style={{ fontSize: 18, maxWidth: 640 }}>
            Distinguished researchers and educators guiding ASETR&apos;s scientific direction
            and upholding rigorous peer-review standards.
          </p>

          {/* Role quick-jump pills */}
          <div className="flex flex-wrap gap-2 mt-8">
            <button
              type="button"
              onClick={() => setSearchParams({})}
              className={!activeRole ? 'btn-primary' : 'btn-ghost'}
              style={{ padding: '7px 16px', fontSize: 12 }}
            >
              All Roles
            </button>
            {leadershipRoles.map(r => (
              <button
                key={r.id}
                type="button"
                onClick={() => setSearchParams({ role: r.id })}
                className={activeRole === r.id ? 'btn-primary' : 'btn-ghost'}
                style={{ padding: '7px 16px', fontSize: 12 }}
              >
                {r.roleLabel}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Leadership Sections (Editor-in-Chief, Associate Editor, Managing Editor) */}
      <section className="section-pad" style={{ paddingBottom: 40 }}>
        <div className="container-xl flex flex-col gap-12">
          {leadershipRoles.map(section => {
            const isHighlighted = activeRole === section.id
            return (
              <div
                key={section.id}
                id={section.id}
                style={{ scrollMarginTop: 96 }}
              >
                <div className="flex items-center gap-3 mb-5">
                  <span style={{ width: 10, height: 10, borderRadius: 2, background: section.accent, display: 'inline-block' }} />
                  <h2 style={{ fontFamily: '"Space Grotesk",sans-serif', fontWeight: 700, fontSize: 22, color: 'var(--text)' }}>
                    {section.roleLabel}
                  </h2>
                </div>

                <div className="grid grid-cols-1 gap-6">
                  {section.members.map(member => (
                    <div
                      key={member.name}
                      className="glass"
                      style={{
                        border: isHighlighted
                          ? `2px solid ${section.accent}`
                          : `1px solid color-mix(in srgb, ${section.accent} 28%, var(--glass-border))`,
                        boxShadow: `3px 3px 0 ${section.accent}`,
                        padding: 28,
                        position: 'relative',
                        overflow: 'hidden',
                        transition: 'border-color 0.2s ease',
                      }}
                    >
                      <div style={{ position: 'absolute', top: -10, right: 12, fontSize: 84, fontFamily: '"Space Grotesk",sans-serif', fontWeight: 900, color: section.accent, opacity: 0.04, lineHeight: 1, userSelect: 'none', pointerEvents: 'none' }}>
                        {member.initials}
                      </div>

                      <div className="flex flex-col md:flex-row md:items-start gap-6 relative">
                        {/* Avatar */}
                        <div style={{ position: 'relative', flexShrink: 0, display: 'inline-block', width: 64 }}>
                          <div style={{ width: 64, height: 64, background: section.accent, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <span style={{ color: '#fff', fontFamily: '"Space Grotesk",sans-serif', fontWeight: 700, fontSize: 20 }}>{member.initials}</span>
                          </div>
                          <div style={{ position: 'absolute', bottom: -3, right: -3, width: 64, height: 64, border: `2px solid color-mix(in srgb, ${section.accent} 40%, transparent)`, borderRadius: 8, zIndex: -1 }} />
                        </div>

                        {/* Details */}
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-3 mb-2">
                            <h3 style={{ fontFamily: '"Space Grotesk",sans-serif', fontWeight: 700, fontSize: 20, color: 'var(--text)' }}>
                              {member.name}
                            </h3>
                            <span
                              style={{
                                fontSize: 11, fontWeight: 600, padding: '3px 10px', borderRadius: 4,
                                background: `color-mix(in srgb, ${section.accent} 14%, var(--elevated))`,
                                color: section.accent,
                                border: `1px solid color-mix(in srgb, ${section.accent} 30%, transparent)`,
                              }}
                            >
                              {section.roleLabel}
                            </span>
                          </div>

                          <p style={{ fontSize: 14, fontWeight: 600, color: section.accent, marginBottom: 12 }}>
                            {member.designation}
                          </p>

                          <div className="flex flex-col gap-2.5">
                            <div className="flex items-start gap-2.5">
                              <GraduationCap size={15} color={section.accent} style={{ flexShrink: 0, marginTop: 3 }} />
                              <span style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.6 }}>
                                {member.qualifications}
                              </span>
                            </div>

                            <div className="flex items-start gap-2.5">
                              <MapPin size={15} color="var(--subtle)" style={{ flexShrink: 0, marginTop: 3 }} />
                              <span style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.6 }}>
                                {member.institution}{member.location ? `, ${member.location}` : ''}
                              </span>
                            </div>

                            <div className="flex items-center gap-2.5">
                              <BookOpen size={15} color="var(--subtle)" style={{ flexShrink: 0 }} />
                              <span style={{ fontSize: 13, color: 'var(--muted)' }}>
                                Scopus ID:{' '}
                                {member.scopusUrl ? (
                                  <a
                                    href={member.scopusUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1"
                                    style={{ color: section.accent, fontWeight: 600, textDecoration: 'none' }}
                                  >
                                    {member.scopusId} <ExternalLink size={12} />
                                  </a>
                                ) : (
                                  <strong style={{ color: 'var(--text)' }}>{member.scopusId}</strong>
                                )}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Editorial Board Members */}
      <section className="section-pad" style={{ paddingTop: 40 }}>
        <div className="container-xl">
          <div style={{ marginBottom: 32 }}>
            <span className="label">Board Members</span>
            <h2 className="heading-lg">International Editorial Members</h2>
          </div>

          <div className="flex flex-col gap-8">
            {editors.map((editor, idx) => (
              <div
                key={editor.name}
                id={`editor-${idx + 1}`}
                className="glass"
                style={{
                  border: `1px solid color-mix(in srgb, ${editor.accent} 25%, var(--glass-border))`,
                  overflow: 'hidden',
                  boxShadow: `3px 3px 0 ${editor.accent}`,
                }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-3">
                  {/* Left panel */}
                  <div
                    style={{
                      padding: 32,
                      position: 'relative',
                      overflow: 'hidden',
                      background: 'var(--surface)',
                      borderRight: '1px solid var(--border-soft)',
                    }}
                  >
                    <div style={{ position: 'absolute', top: -12, right: -8, fontSize: 100, fontFamily: '"Space Grotesk",sans-serif', fontWeight: 900, color: editor.accent, opacity: 0.05, lineHeight: 1, userSelect: 'none', pointerEvents: 'none' }}>
                      {editor.initials}
                    </div>

                    {/* Avatar */}
                    <div style={{ position: 'relative', marginBottom: 24, display: 'inline-block' }}>
                      <div style={{ width: 72, height: 72, background: editor.accent, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <span style={{ color: '#fff', fontFamily: '"Space Grotesk",sans-serif', fontWeight: 700, fontSize: 22 }}>{editor.initials}</span>
                      </div>
                      <div style={{ position: 'absolute', bottom: -4, right: -4, width: 72, height: 72, border: `2px solid color-mix(in srgb, ${editor.accent} 40%, transparent)`, borderRadius: 8, zIndex: -1 }} />
                    </div>

                    <h2 style={{ fontFamily: '"Space Grotesk",sans-serif', fontWeight: 700, fontSize: 20, color: 'var(--text)', marginBottom: 6, lineHeight: 1.25 }}>
                      {editor.name}
                    </h2>
                    <p style={{ fontSize: 13, fontWeight: 600, color: editor.accent, marginBottom: 4 }}>{editor.title}</p>
                    <p style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 4 }}>{editor.role}</p>
                    <p style={{ fontSize: 12, color: 'var(--subtle)', marginBottom: 20 }}>{editor.institution}</p>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                      {editor.specialization.map(s => (
                        <span
                          key={s}
                          style={{
                            fontSize: 11, padding: '4px 10px', borderRadius: 4,
                            background: `color-mix(in srgb, ${editor.accent} 12%, var(--elevated))`,
                            color: editor.accent,
                            border: `1px solid color-mix(in srgb, ${editor.accent} 25%, transparent)`,
                          }}
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right panel */}
                  <div className="lg:col-span-2" style={{ padding: 32 }}>
                    <div style={{ marginBottom: 28 }}>
                      <h3 style={{ fontFamily: '"Space Grotesk",sans-serif', fontWeight: 600, fontSize: 12, color: 'var(--subtle)', textTransform: 'uppercase', letterSpacing: '0.14em', marginBottom: 10 }}>
                        Biography
                      </h3>
                      <p style={{ color: 'var(--muted)', lineHeight: 1.75, fontSize: 14 }}>{editor.bio}</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Contact Info */}
                      <div>
                        <h3 style={{ fontFamily: '"Space Grotesk",sans-serif', fontWeight: 600, fontSize: 12, color: 'var(--subtle)', textTransform: 'uppercase', letterSpacing: '0.14em', marginBottom: 14 }}>
                          Contact
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                          <a href={`mailto:${editor.email}`} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, textDecoration: 'none', color: 'var(--muted)', fontSize: 13, wordBreak: 'break-all' }}>
                            <Mail size={15} color={editor.accent} style={{ flexShrink: 0, marginTop: 2 }} />
                            <span>{editor.email}</span>
                          </a>

                          {editor.phones.map(ph => (
                            <div key={ph.label} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 13, color: 'var(--muted)' }}>
                              <Phone size={15} color="var(--subtle)" style={{ flexShrink: 0, marginTop: 2 }} />
                              <span>
                                <span style={{ color: 'var(--subtle)', fontSize: 11 }}>{ph.label}: </span>
                                {ph.number}
                              </span>
                            </div>
                          ))}

                          {editor.website && (
                            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 13 }}>
                              <Globe size={15} color="var(--subtle)" style={{ flexShrink: 0, marginTop: 2 }} />
                              <a href={`https://${editor.website}`} target="_blank" rel="noopener noreferrer" style={{ color: editor.accent, textDecoration: 'none' }}>
                                {editor.website}
                              </a>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Affiliations */}
                      <div>
                        <h3 style={{ fontFamily: '"Space Grotesk",sans-serif', fontWeight: 600, fontSize: 12, color: 'var(--subtle)', textTransform: 'uppercase', letterSpacing: '0.14em', marginBottom: 14 }}>
                          Affiliations
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                            <MapPin size={15} color={editor.accent} style={{ flexShrink: 0, marginTop: 2 }} />
                            <div>
                              <div style={{ fontSize: 13, color: 'var(--text)', fontWeight: 500 }}>{editor.institution}</div>
                              <div style={{ fontSize: 12, color: 'var(--muted)' }}>{editor.location}</div>
                            </div>
                          </div>

                          {editor.affiliations && editor.affiliations.map((aff, i) => (
                            <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                              <span style={{ width: 6, height: 6, borderRadius: '50%', background: editor.accent, flexShrink: 0, marginTop: 6, marginLeft: 4 }} />
                              <span style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.5 }}>{aff}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join Board CTA */}
      <section style={{ paddingBottom: 40 }}>
        <div className="container-xl">
          <div className="glass" style={{ padding: 40, textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'var(--accent)', opacity: 0.6 }} />
            <Users size={36} color="var(--accent)" style={{ margin: '0 auto 16px' }} />
            <h3 style={{ fontFamily: '"Space Grotesk",sans-serif', fontWeight: 700, fontSize: 22, color: 'var(--text)', marginBottom: 10 }}>
              Interested in Joining the Editorial Board?
            </h3>
            <p className="body-muted" style={{ maxWidth: 480, margin: '0 auto 24px', fontSize: 14 }}>
              We welcome distinguished researchers from all disciplines to contribute
              their expertise to ASETR&apos;s growing scholarly community.
            </p>
            <Link to="/contact" id="join-board-btn" className="btn-primary">
              Get in Touch <ChevronRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
