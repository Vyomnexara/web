import { IT_TECH_STACK } from '../../constants/it'
import Reveal from '../ui/Reveal'
import BulletList from '../ui/BulletList'

const ITTechStack = () => {
  return (
    <section id="technology" className="section" style={{ background: 'var(--off-white)' }}>
      <div className="section-inner">
        <div
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}
        >
          {IT_TECH_STACK.map((group, i) => (
            <Reveal
              key={group.group}
              variant="up"
              delay={i * 80}
              style={{
                background: 'var(--white)',
                border: '1px solid var(--border)',
                borderTop: '3px solid var(--gold)',
                borderRadius: '4px',
                padding: '30px 32px',
              }}
            >
              <div className="font-display" style={{ fontSize: '20px', fontWeight: 700, color: 'var(--navy)', marginBottom: '16px' }}>
                {group.group}
              </div>
              <BulletList items={group.items} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ITTechStack
