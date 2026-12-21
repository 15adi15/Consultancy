import fibre from './assets/sketch-fibre.webp'
import evaporation from './assets/sketch-evaporation.webp'
import water from './assets/sketch-water.webp'
import machine from './assets/sketch-machine.webp'
import steam from './assets/sketch-steam.webp'
import mill from './assets/sketch-mill.webp'

// Fictional examples for layout review. Replace the entries and their sample flags
// with Sanjay's approved milestones before using the journal as a professional record.
export const milestones = [
  {
    year: 2006, sample: true, art: fibre, caption: 'Eucalyptus fibre',
    title: 'Following the fibre',
    story: 'A first mill assignment traced fibre from the pulp chest to the paper machine. A simple mass balance helped the shift team see where usable fibre was leaving with the rejects.',
  },
  {
    year: 2010, sample: true, art: evaporation, caption: 'Evaporator train',
    title: 'A steadier recovery cycle',
    story: 'A review of the evaporator train linked swings in black liquor concentration to changes in the feed. A shared shift log made the pattern visible to the recovery team.',
  },
  {
    year: 2014, sample: true, art: water, caption: 'Process water',
    title: 'A second use for water',
    story: 'A mill-wide water study identified a stream of clarified white water suitable for reuse. The team tested it on one line and tracked fresh water demand alongside sheet quality.',
  },
  {
    year: 2018, sample: true, art: machine, caption: 'Paper machine',
    title: 'Fewer breaks at the reel',
    story: 'Operators paired sheet-break records with moisture readings during grade changes. A revised changeover sequence helped the crew bring the sheet back to a steady run.',
  },
  {
    year: 2022, sample: true, art: steam, caption: 'Steam and condensate',
    title: 'Recovering heat',
    story: 'A dryer-section review followed steam all the way back to the condensate tank. The team found a return line that was losing heat and tested the repair against a baseline for the same grade.',
  },
  {
    year: 2026, sample: true, art: mill, caption: 'Integrated paper mill',
    title: 'Sharing mill knowledge',
    story: 'Two decades of process observations became a training programme for new engineers. Each workshop started with a real operating question and ended with a trial the shift team could measure.',
  },
]
