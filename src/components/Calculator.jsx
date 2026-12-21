import { useState } from 'react'
import { ArrowUpRight, Droplets, RotateCcw, Trees, Wind } from 'lucide-react'
import { specialisms } from '../content'
import ResourceScene from './ResourceScene'
import './Calculator.css'

const resources = {
  water: {
    label: 'Water', icon: Droplets, target: 'Fresh water reduction', unit: 'L', per: 'm³',
    result: 'm³ of fresh water saved', max: 3000, step: 25, priceMax: 200, priceStep: 1,
    example: { reduction: 500, price: 40 },
  },
  fibre: {
    label: 'Fibre', icon: Trees, target: 'Reduction in fibre loss', unit: 'kg', per: 't',
    result: 'tonnes of fibre retained', max: 30, step: 1, priceMax: 100000, priceStep: 500,
    example: { reduction: 5, price: 32000 },
  },
  steam: {
    label: 'Steam', icon: Wind, target: 'Steam reduction', unit: 'kg', per: 't',
    result: 'tonnes of steam saved', max: 300, step: 1, priceMax: 5000, priceStep: 10,
    example: { reduction: 50, price: 1500 },
  },
}
const initial = { output: 100000, ...Object.fromEntries(Object.entries(resources).map(([id, item]) => [id, item.example])) }
const format = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 3 })
const rupees = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 })

export default function Calculator({ onEnquire, resource, onResource }) {
  const [inputs, setInputs] = useState(initial)
  const item = resources[resource]
  const fields = [
    { key: 'output', name: 'Annual paper output', unit: 't/year', max: 1000000, step: 1000 },
    { key: 'reduction', name: item.target, unit: item.unit + '/t of paper', max: item.max, step: item.step },
    { key: 'price', name: item.label + ' cost', unit: '₹/' + item.per, max: item.priceMax, step: item.priceStep },
  ]
  const values = { output: inputs.output, ...inputs[resource] }
  const complete = fields.every(({ key, max }) => values[key] !== '' && values[key] <= max)
  const quantity = values.output * values.reduction / 1000
  const savings = quantity * values.price

  function change(key, value) {
    setInputs(current => key === 'output'
      ? { ...current, output: value }
      : { ...current, [resource]: { ...current[resource], [key]: value } })
  }

  function discuss() {
    const details = fields.map(({ key, name, unit }) => name + ': ' + format.format(values[key]) + ' ' + unit)
    onEnquire({
      topic: specialisms.find(area => area.resources?.includes(resource)).title,
      message: [
        'Could we review this ' + resource + '-saving target for our mill?', '',
        ...details, 'Annual target: ' + format.format(quantity) + ' ' + item.result,
        'Estimated annual savings: ₹' + rupees.format(savings),
      ].join('\n'),
    })
  }

  return (
    <section id="calculator" className="calculator" aria-labelledby="calculator-title">
      <div className="wrap section">
        <div className="eyebrow">Impact calculator</div>
        <h2 id="calculator-title">What could your mill <em>save?</em></h2>
        <p className="calc-intro">Choose a resource and adjust the example figures to see how a small change per tonne adds up over a year.</p>
        <div className="calculator-grid" id="resources">
          <div className="inputs">
            <div className="resource-options" role="group" aria-label="Resource">
              {Object.entries(resources).map(([id, { label, icon: Icon }]) => (
                <button key={id} aria-pressed={resource === id} onClick={() => onResource(id)}>
                  <Icon size={18} /> {label}
                </button>
              ))}
            </div>
            {fields.map(({ key, name, unit, max, step }) => (
              <div className="measure" key={key}>
                <label htmlFor={key}>{name}</label>
                <div className="field-value">
                  <input id={key} inputMode="numeric" type="text" value={values[key]} maxLength={12}
                    aria-invalid={values[key] > max}
                    aria-describedby={key + '-unit'}
                    onChange={e => {
                      const raw = e.target.value.replaceAll(',', '')
                      if (/^\d*$/.test(raw)) change(key, raw)
                    }} />
                  <span id={key + '-unit'}>{unit}</span>
                </div>
                <input type="range" aria-label={name + ' slider'} min={0} max={max} step={step}
                  value={values[key] || 0} onChange={e => change(key, Number(e.target.value))}
                  aria-valuetext={format.format(values[key]) + ' ' + unit}
                  style={{ '--amount': Math.min(values[key] / max, 1) * 100 + '%' }} />
                {values[key] > max && <small role="alert">Enter a value up to {format.format(max)} {unit}.</small>}
              </div>
            ))}
            <button className="reset" onClick={() => setInputs(initial)}><RotateCcw size={15} /> Reset examples</button>
          </div>
          <div className={'estimate ' + resource}>
            <div aria-live="polite" aria-atomic="true">
              <h3>Estimated annual savings</h3>
              <strong>{complete ? '₹' + rupees.format(savings) : '—'}</strong>
              <p>{complete ? format.format(quantity) + ' ' + item.result + ' per year' : 'Check all three values to see your estimate.'}</p>
            </div>
            <button className="button" disabled={!complete} onClick={discuss}>
              Discuss this estimate <ArrowUpRight size={18} />
            </button>
            <ResourceScene key={resource} resource={resource} progress={Math.min(values.reduction / item.max, 1)} />
          </div>
        </div>
        <details className="method">
          <summary>How is this calculated?</summary>
          <p>Multiply annual paper output by the target reduction per tonne. Divide by 1,000 to convert {resource === 'water' ? 'litres to cubic metres' : 'kilograms to tonnes'}, then multiply by your {resource} cost per {resource === 'water' ? 'cubic metre' : 'tonne'}. This is a gross estimate before project costs. Actual savings depend on operating conditions and how much of that cost is avoidable.</p>
        </details>
      </div>
    </section>
  )
}
