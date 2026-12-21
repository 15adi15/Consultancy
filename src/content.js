import paperRoll from './assets/paper-machine.webp'
import machine from './assets/paper-web.webp'
import recovery from './assets/chemical-recovery.webp'
import steam from './assets/steam-system.webp'

export const consultant = {
  name: 'Sanjay Sharad Bhore',
  email: 'bhoresanjay82@gmail.com',
}

export const specialisms = [
  {
    title: 'Paper machine performance',
    photo: machine,
    alt: 'A continuous sheet of paper running over the rollers of a paper machine',
    description: 'When sheet breaks increase or yield drops, we trace the losses from stock preparation to the reel. We compare grade changes, fibre retention and break records to identify where to focus mill trials.',
  },
  {
    title: 'Chemical recovery',
    photo: recovery,
    alt: 'A bank of stainless steel evaporators and connecting pipework at a kraft mill',
    description: 'A change in black liquor concentration can affect both evaporator load and boiler performance. We review liquor balances, evaporation and recausticising together to locate the constraint.',
  },
  {
    title: 'Steam and energy efficiency',
    photo: steam,
    resources: ['steam'],
    alt: 'Insulated steam lines and a valve on the mill floor',
    description: 'We compare steam demand by paper grade and look for losses in the dryer section, condensate return and heat recovery systems. A cost estimate helps your team decide what to investigate first.',
  },
  {
    title: 'Fibre recovery and water reuse',
    resources: ['fibre', 'water'],
    photo: paperRoll,
    alt: 'A large reel of paper on a mill production line',
    description: 'How much usable fibre leaves with the process water? We map water flows and fibre losses, then look for places where recovered fibre and clarified water can return to production without compromising sheet quality.',
  },
]
