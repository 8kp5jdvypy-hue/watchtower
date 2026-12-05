const LINES = [
  ['Watches', 'A fixed list of US stocks on closed five minute bars. Nothing else.'],
  ['Writes it down', 'Every observation goes in the journal before anyone sees it, including the ones it keeps quiet.'],
  ['Explains', 'One sentence per alert, with the numbers in it, so you can check the claim yourself.'],
  ['Never trades', 'No orders, no keys to your brokerage, no tips on what to buy. You decide.'],
]

export default function Boundary() {
  return (
    <section className="sheet boundary" aria-labelledby="boundary-title">
      <div className="sheet-head">
        <p className="label"><b>03</b><span>The boundary</span></p>
      </div>
      <h2 id="boundary-title" className="sr-only">What Perch does and does not do</h2>
      <dl className="boundary-list">
        {LINES.map(([verb, rest], i) => (
          <div key={verb} className="boundary-row">
            <dt className="display">{i === 3 ? <span className="voice">{verb}.</span> : `${verb}.`}</dt>
            <dd>{rest}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
