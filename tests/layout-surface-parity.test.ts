import { experimental_AstroContainer as AstroContainer } from 'astro/container'
import * as upstream from '@phcdevworks/spectre-ui'
import {
  getCodeTokenClasses,
  getContainerClasses,
  getListGroupClasses,
  getStackClasses,
  getSurfaceClasses,
  getTextClasses
} from '@phcdevworks/spectre-ui'
import type {
  CodeTokenRole,
  ContainerAlign,
  ListGroupInset,
  SurfaceGradient
} from '@phcdevworks/spectre-ui'
import { beforeAll, describe, expect, it } from 'vitest'

import * as adapter from '../src/index'
import SpContainer from '../src/components/SpContainer.astro'
import SpListGroup from '../src/components/SpListGroup.astro'
import SpStack from '../src/components/SpStack.astro'
import SpSurface from '../src/components/SpSurface.astro'
import SpText from '../src/components/SpText.astro'

let container: AstroContainer

beforeAll(async () => {
  container = await AstroContainer.create()
})

describe('spectre-ui 5.12.0 layout and surface parity', () => {
  it('forwards SpStack gap xxs and xs', async () => {
    for (const gap of ['xxs', 'xs'] as const) {
      const html = await container.renderToString(SpStack, { props: { gap } })
      expect(html).toContain(`class="${getStackClasses({ gap })}"`)
      expect(html).not.toContain(`gap="${gap}"`)
    }
  })

  it('forwards SpContainer align without leaking it', async () => {
    const align: ContainerAlign = 'start'
    const html = await container.renderToString(SpContainer, {
      props: { maxWidth: 'prose', align }
    })
    expect(html).toContain(`class="${getContainerClasses({ maxWidth: 'prose', align })}"`)
    expect(html).not.toContain('align="start"')
  })

  it('forwards SpListGroup inset with and without flush', async () => {
    const inset: ListGroupInset = 'none'
    for (const flush of [false, true]) {
      const html = await container.renderToString(SpListGroup, { props: { inset, flush } })
      expect(html).toContain(`class="${getListGroupClasses({ inset, flush })}"`)
      expect(html).not.toContain('inset="none"')
    }
  })

  it('forwards SpSurface gradient without leaking it', async () => {
    const gradient: SurfaceGradient = 'action'
    const html = await container.renderToString(SpSurface, {
      props: { surface: 'inverse', gradient }
    })
    expect(html).toContain(`class="${getSurfaceClasses({ surface: 'inverse', gradient })}"`)
    expect(html).not.toContain('gradient="action"')
  })

  it('passes the onGradientAction text variant through SpText', async () => {
    const html = await container.renderToString(SpText, {
      props: { variant: 'onGradientAction' },
      slots: { default: '42%' }
    })
    expect(html).toContain(getTextClasses({ variant: 'onGradientAction' }))
  })

  it('re-exports getCodeTokenClasses unchanged', () => {
    const role: CodeTokenRole = 'keyword'
    expect(adapter.getCodeTokenClasses).toBe(upstream.getCodeTokenClasses)
    expect(adapter.getCodeTokenClasses({ role })).toBe(getCodeTokenClasses({ role }))
  })
})
