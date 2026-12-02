import { experimental_AstroContainer as AstroContainer } from 'astro/container'
import {
  getButtonClasses,
  getCardClasses,
  getFooterClasses,
  getLinkClasses,
  getNavClasses,
  getSectionHeadLeadClasses,
  getSwitchClasses,
  getTextClasses
} from '@phcdevworks/spectre-ui'
import { beforeAll, describe, expect, it } from 'vitest'

import type { FooterLinkTone, NavLinkTone, SwitchTone } from '../src/index'

import SpButton from '../src/components/SpButton.astro'
import SpCard from '../src/components/SpCard.astro'
import SpFooter from '../src/components/SpFooter.astro'
import SpLink from '../src/components/SpLink.astro'
import SpNav from '../src/components/SpNav.astro'
import SpSectionHead from '../src/components/SpSectionHead.astro'
import SpSwitch from '../src/components/SpSwitch.astro'
import SpText from '../src/components/SpText.astro'

let container: AstroContainer

beforeAll(async () => {
  container = await AstroContainer.create()
})

describe('spectre-ui 5.10.0 action theme', () => {
  it.each(['actionOutline', 'actionGhost'] as const)(
    'renders SpButton variant="%s"',
    async (variant) => {
      const html = await container.renderToString(SpButton, {
        props: { variant },
        slots: { default: 'Go' }
      })

      expect(html).toContain(`class="${getButtonClasses({ variant })}"`)
    }
  )

  it('renders SpCard accentColor="action"', async () => {
    const html = await container.renderToString(SpCard, {
      props: { accent: 'left', accentColor: 'action' },
      slots: { default: 'Card' }
    })

    expect(html).toContain(
      `class="${getCardClasses({ accent: 'left', accentColor: 'action' })}"`
    )
    expect(html).toContain('sp-card--accent-action')
  })

  it('renders SpFooter accentColor and linkTone without leaking props', async () => {
    const html = await container.renderToString(SpFooter, {
      props: { accent: 'top', accentColor: 'action', linkTone: 'action' },
      slots: { default: 'Footer' }
    })

    expect(html).toContain(
      `class="${getFooterClasses({ accent: 'top', accentColor: 'action', linkTone: 'action' })}"`
    )
    expect(html).toContain('sp-footer--accent-action')
    expect(html).toContain('sp-footer--links-action')
    expect(html).not.toContain('linkTone=')
  })

  it('renders SpNav linkTone without leaking it to the DOM', async () => {
    const html = await container.renderToString(SpNav, {
      props: { linkTone: 'action' },
      slots: { default: 'Nav' }
    })

    expect(html).toContain(`class="${getNavClasses({ linkTone: 'action' })}"`)
    expect(html).toContain('sp-nav--links-action')
    expect(html).not.toContain('linkTone=')
  })

  it('renders SpSwitch tone without leaking it to the DOM', async () => {
    const html = await container.renderToString(SpSwitch, {
      props: { tone: 'action', 'aria-label': 'Alerts' }
    })

    expect(html).toContain(`class="${getSwitchClasses({ tone: 'action' })}"`)
    expect(html).toContain('sp-switch--action')
    expect(html).not.toContain('tone=')
  })

  it('renders SpText variant="action"', async () => {
    const html = await container.renderToString(SpText, {
      props: { variant: 'action' },
      slots: { default: 'Mark' }
    })

    expect(html).toContain(`class="${getTextClasses({ variant: 'action' })}"`)
    expect(html).toContain('sp-text--action')
  })

  it('renders SpLink tone="action"', async () => {
    const html = await container.renderToString(SpLink, {
      props: { href: '/', tone: 'action' },
      slots: { default: 'Home' }
    })

    expect(html).toContain(`class="${getLinkClasses({ tone: 'action' })}"`)
    expect(html).toContain('sp-link--action')
  })
})

describe('spectre-ui 5.10.0 type re-exports', () => {
  it('re-exports the new tone types from the package root', () => {
    const tones: [SwitchTone, NavLinkTone, FooterLinkTone] = [
      'action',
      'action',
      'action'
    ]

    expect(tones).toEqual(['action', 'action', 'action'])
  })
})

describe('SpSectionHead description slot', () => {
  it('renders description slot content in the lead part', async () => {
    const html = await container.renderToString(SpSectionHead, {
      slots: { title: 'Title', description: 'Intro text' }
    })

    expect(html).toContain(`class="${getSectionHeadLeadClasses()}"`)
    expect(html).toContain('Intro text')
  })

  it('orders description before default and actions slots', async () => {
    const html = await container.renderToString(SpSectionHead, {
      slots: { description: 'DESC', default: 'BODY', actions: 'ACT' }
    })

    expect(html.indexOf('DESC')).toBeLessThan(html.indexOf('BODY'))
    expect(html.indexOf('BODY')).toBeLessThan(html.indexOf('ACT'))
  })
})
