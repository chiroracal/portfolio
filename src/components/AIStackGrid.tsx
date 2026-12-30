import { aiStack, type StackNode } from '@/data/ai-stack'

type Group = { title: string; what: string; systems: StackNode[] }
const groups = (root: StackNode): Group[] =>
  (root.children ?? []).map((branch) => ({
    title: branch.name,
    what: branch.what,
    systems: branch.children ?? [],
  }))

function Card({ node }: { node: StackNode }) {
  return (
    <li className="aig__card">
      {node.logos?.length ? (
        <div className="aig__marks" aria-label={`Supported tool: ${node.name}`}>
          {node.logos.map((logo) => (
            <span key={logo.name} className="aig__mark" title={logo.name}>
              <img src={logo.src} alt="" width={22} height={22} loading="lazy" decoding="async" />
            </span>
          ))}
        </div>
      ) : <span className="aig__marks" aria-hidden="true" />}
      <h4 className="aig__name"><node.Icon size={16} weight="duotone" aria-hidden="true" />{node.name}</h4>
      <p className="aig__what">{node.what}</p>
    </li>
  )
}

export default function AIStackGrid() {
  return (
    <div className="aig">
      <header className="aig__head">
        <div className="aig__head-text">
          <span className="aig__eyebrow">Supported tools</span>
          <h3 className="aig__title">{aiStack.what}</h3>
        </div>
        <div className="aig__harness" aria-label="Supported AI tools">
          {['ChatGPT', 'Claude', 'Gemini', 'Grok'].map((name) => <span key={name} className="aig__harness-item">{name}</span>)}
        </div>
      </header>
      {groups(aiStack).map((group) => (
        <section key={group.title} className="aig__group" aria-label={group.title}>
          <div className="aig__group-head">
            <h3 className="aig__group-title">{group.title}</h3>
            <p className="aig__group-what">{group.what}</p>
          </div>
          <ul className="aig__cards" role="list">{group.systems.map((node) => <Card key={node.id} node={node} />)}</ul>
        </section>
      ))}
    </div>
  )
}
