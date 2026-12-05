import { experimental_AstroContainer as AstroContainer } from 'astro/container'
import {
  getFadeClasses,
  getPaletteClasses,
  getPatternClasses,
  getProseClasses,
  getShimmerClasses,
  getStackClasses,
  getSwitchClasses,
  getTextClasses
} from '@phcdevworks/spectre-ui'
import { beforeAll, describe, expect, it } from 'vitest'

import type {
  Fade,
  PatternName,
  PatternRecipeOptions,
  ProseLinkTone,
  ShimmerTarget
} from '../src/index'

import SpPattern from '../src/components/SpPattern.astro'
import SpProse from '../src/components/SpProse.astro'
import SpShimmerText from '../src/components/SpShimmerText.astro'
import SpText from '../src/components/SpText.astro'
import SpThemeScript from '../src/components/SpThemeScript.astro'
import SpThemeSwitch from '../src/components/SpThemeSwitch.astro'

let container: AstroContainer

beforeAll(async () => {
  container = await AstroContainer.create()
})

describe('spectre-ui 5.11.0 decorative pattern layer', () => {
  it('renders SpPattern as an aria-hidden element with the default pattern classes', async () => {
    const html = await container.renderToString(SpPattern)

    expect(html).toContain(`class="${getPatternClasses()}"`)
    expect(html).toContain('aria-hidden="true"')
    expect(html).toMatch(/^<div/)
  })

  it('forwards pattern options, fade, shimmer, and colour through upstream recipes', async () => {
    const pattern: PatternName = 'hexagons'
    const options: PatternRecipeOptions = { pattern, density: 'lg', weight: 'sm', opacity: 'strong' }
    const fade: Fade = 'bottomRight'
    const html = await container.renderToString(SpPattern, {
      props: { ...options, fade, shimmer: true, variant: 'actionRail', color: 'teal-500', class: 'hero-bg' }
    })

    const expected = [
      getPatternClasses(options),
      getFadeClasses({ fade }),
      getShimmerClasses({ target: 'pattern' }),
      getTextClasses({ variant: 'actionRail' }),
      getPaletteClasses({ text: 'teal-500' }),
      'hero-bg'
    ].join(' ')

    expect(html).toContain(`class="${expected}"`)
    for (const prop of ['pattern=', 'density=', 'weight=', 'opacity=', 'fade=', 'shimmer=', 'variant=', 'color=']) {
      expect(html, prop).not.toContain(prop)
    }
  })

  it('omits fade and shimmer classes unless requested', async () => {
    const html = await container.renderToString(SpPattern, { props: { as: 'span' } })

    expect(html).toMatch(/^<span/)
    expect(html).not.toContain('sp-fade')
    expect(html).not.toContain('sp-shimmer')
  })

  it('renders SpShimmerText with text and text-shimmer classes', async () => {
    const target: ShimmerTarget = 'text'
    const html = await container.renderToString(SpShimmerText, {
      props: { as: 'h1', size: 'xl', variant: 'muted' },
      slots: { default: '404' }
    })

    expect(html).toContain(
      `class="${getTextClasses({ size: 'xl', variant: 'muted' })} ${getShimmerClasses({ target })}"`
    )
    expect(html).toMatch(/^<h1/)
    expect(html).toContain('404')
    expect(html).not.toContain('aria-hidden')
  })

  it('defaults SpShimmerText to a span', async () => {
    const html = await container.renderToString(SpShimmerText, { slots: { default: 'Hi' } })

    expect(html).toMatch(/^<span/)
  })
})

describe('spectre-ui 5.11.0 text and prose options', () => {
  it('forwards SpText pretty, breakAnywhere, and gradient without leaking them', async () => {
    const options = { pretty: true, breakAnywhere: true, gradient: true } as const
    const html = await container.renderToString(SpText, {
      props: options,
      slots: { default: 'Text' }
    })

    expect(html).toContain(`class="${getTextClasses(options)}"`)
    expect(html).toContain('sp-text-gradient')
    for (const prop of ['pretty=', 'breakAnywhere=', 'gradient=']) {
      expect(html, prop).not.toContain(prop)
    }
  })

  it('forwards SpText family="heading" and variant="actionRail"', async () => {
    const html = await container.renderToString(SpText, {
      props: { family: 'heading', variant: 'actionRail' }
    })

    expect(html).toContain(`class="${getTextClasses({ family: 'heading', variant: 'actionRail' })}"`)
  })

  it('forwards SpProse linkTone without leaking it', async () => {
    const linkTone: ProseLinkTone = 'action'
    const html = await container.renderToString(SpProse, {
      props: { linkTone },
      slots: { default: '<a href="/">Link</a>' }
    })

    expect(html).toContain(`class="${getProseClasses({ linkTone })}"`)
    expect(html).toContain('sp-prose--links-action')
    expect(html).not.toContain('linkTone=')
  })
})

describe('SpThemeSwitch and SpThemeScript', () => {
  it('renders a hidden horizontal stack around a labelled switch', async () => {
    const html = await container.renderToString(SpThemeSwitch)

    expect(html).toContain(
      `class="${getStackClasses({ direction: 'horizontal', align: 'center', gap: 'sm' })}"`
    )
    expect(html).toMatch(/<div[^>]*\bhidden\b/)
    expect(html).toContain('data-sp-theme-switch')
    expect(html).toContain('data-sp-theme-storage-key="spectre-theme"')
    expect(html).toContain('role="switch"')
    expect(html).toContain(`class="${getSwitchClasses()}"`)
    expect(html).toContain('aria-label="Dark theme"')
  })

  it('forwards label, storage key, switch id, size, and tone', async () => {
    const html = await container.renderToString(SpThemeSwitch, {
      props: { label: 'Dark mode', storageKey: 'theme', switchId: 'theme-switch', size: 'sm', tone: 'action' }
    })

    expect(html).toContain('aria-label="Dark mode"')
    expect(html).toContain('data-sp-theme-storage-key="theme"')
    expect(html).toContain('id="theme-switch"')
    expect(html).toContain(`class="${getSwitchClasses({ size: 'sm', tone: 'action' })}"`)
    for (const prop of ['storageKey=', 'switchId=', ' label=', ' tone=']) {
      expect(html, prop).not.toContain(prop)
    }
  })

  it('renders the light and dark slots on either side of the switch', async () => {
    const html = await container.renderToString(SpThemeSwitch, {
      slots: { light: '<span>sun</span>', dark: '<span>moon</span>' }
    })

    const sun = html.indexOf('sun')
    const input = html.indexOf('role="switch"')
    const moon = html.indexOf('moon')
    expect(sun).toBeGreaterThan(-1)
    expect(sun).toBeLessThan(input)
    expect(moon).toBeGreaterThan(input)
  })

  it('renders an inline pre-paint script that reads the storage key', async () => {
    const html = await container.renderToString(SpThemeScript, { props: { storageKey: 'theme' } })

    expect(html).toContain('<script')
    expect(html).toContain('"theme"')
    expect(html).toContain('localStorage.getItem(storageKey)')
    expect(html).toContain('dataset.spectreTheme')
  })

  it('defaults the pre-paint script to the spectre-theme key', async () => {
    const html = await container.renderToString(SpThemeScript)

    expect(html).toContain('"spectre-theme"')
  })
})
