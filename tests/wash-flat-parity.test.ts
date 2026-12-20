import { experimental_AstroContainer as AstroContainer } from 'astro/container'
import {
  getButtonClasses,
  getIconBoxClasses,
  getSectionClasses,
  getSurfaceClasses
} from '@phcdevworks/spectre-ui'
import { beforeAll, describe, expect, it } from 'vitest'

import type { SectionBackground } from '../src/index'
import SpButton from '../src/components/SpButton.astro'
import SpIconBox from '../src/components/SpIconBox.astro'
import SpSection from '../src/components/SpSection.astro'
import SpSurface from '../src/components/SpSurface.astro'

let container: AstroContainer

beforeAll(async () => {
  container = await AstroContainer.create()
})

describe('spectre-ui 5.13.0 wash, flat, and brand parity', () => {
  it('forwards SpButton flat without leaking it', async () => {
    for (const variant of ['primary', 'cta'] as const) {
      const html = await container.renderToString(SpButton, { props: { variant, flat: true } })
      expect(html).toContain(`class="${getButtonClasses({ variant, flat: true })}"`)
      expect(html).toContain('sp-btn--flat')
      expect(html).not.toMatch(/\sflat[\s=>]/)
    }
  })

  it('forwards SpSection background without leaking it', async () => {
    const backgrounds: SectionBackground[] = ['plain', 'wash']
    for (const background of backgrounds) {
      const html = await container.renderToString(SpSection, {
        props: { hero: 'md', background }
      })
      expect(html).toContain(`class="${getSectionClasses({ hero: 'md', background })}"`)
      expect(html).not.toContain('background=')
    }
    expect(getSectionClasses({ background: 'wash' })).toContain('sp-bg-gradient-wash')
  })

  it('forwards the SpSurface wash gradient', async () => {
    const html = await container.renderToString(SpSurface, { props: { gradient: 'wash' } })
    expect(html).toContain(`class="${getSurfaceClasses({ gradient: 'wash' })}"`)
    expect(html).toContain('sp-bg-gradient-wash')
    expect(html).not.toContain('gradient="wash"')
  })

  it('forwards the SpIconBox brand variant', async () => {
    const html = await container.renderToString(SpIconBox, { props: { variant: 'brand' } })
    expect(html).toContain(`class="${getIconBoxClasses({ variant: 'brand' })}"`)
    expect(html).toContain('sp-iconbox--brand')
  })
})
