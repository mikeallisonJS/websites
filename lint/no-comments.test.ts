import { RuleTester } from 'vite-plus/lint/plugins-dev'
import { describe, it } from 'vite-plus/test'

import { noComments } from './no-comments.ts'

RuleTester.describe = describe
RuleTester.it = it

const tsx = { languageOptions: { parserOptions: { lang: 'tsx' as const } } }
const keep = (code: string) => ({ code, ...tsx })
const kill = (code: string, errors = 1) => ({
  code,
  ...tsx,
  errors: Array.from({ length: errors }, () => ({ messageId: 'comment' }))
})

new RuleTester().run('no-comments', noComments, {
  valid: [
    keep('#!/usr/bin/env node\nexport const a = 1'),
    keep('// Copyright 2026 Mike Allison\nexport const a = 1'),
    keep('/* SPDX-License-Identifier: MIT */\nexport const a = 1'),
    keep('// @vitest-environment jsdom\nexport const a = 1'),
    keep(
      '// eslint-disable-next-line typescript/no-explicit-any\nexport const a: any = 1'
    ),
    keep('/* oxlint-disable no-console */\nconsole.log(1)'),
    keep(
      '// @ts-expect-error the fixture is untyped\nexport const a: number = ""'
    ),
    keep('// prettier-ignore\nexport const a = [1,2]'),
    keep('/// <reference types="vite/client" />\nexport const a = 1'),
    keep('export const load = () => import(/* @vite-ignore */ "./a")'),
    keep('export const a = /* #__PURE__ */ make()'),
    keep('/* v8 ignore next */\nexport const a = 1'),
    keep('/** @jsxImportSource react */\nexport const a = 1'),
    keep('/** Adds one. */\nexport function inc(n: number) { return n + 1 }'),
    keep('/** The default. */\nexport default function main() {}'),
    keep('/** @deprecated Use B. */\nfunction A() {}\nexport { A }'),
    keep('/** A constant. */\nconst a = 1\nexport default a'),
    keep('export interface Props {\n  /** Its label. */\n  label: string\n}'),
    keep('export type Props = {\n  /** Its label. */\n  label: string\n}'),
    keep('export class Store {\n  /** Clears it. */\n  clear() {}\n}'),
    keep('export const A = class {\n  /** Runs it. */\n  m() {}\n}'),
    keep('const A = class {\n  /** Runs it. */\n  m() {}\n}\nexport { A }'),
    keep(
      'type Props = {\n  /** Its label. */\n  label: string\n}\nexport { type Props }'
    ),
    keep(
      '// See https://openrouter.ai/docs/features/model-routing\nconst a = 1'
    )
  ],
  invalid: [
    kill('// Add one\nexport const a = 1'),
    kill('/* Narration */\nexport const a = 1'),
    kill('// TODO: tidy this\nconst a = 1'),
    kill('// const old = 2\nconst a = 1'),
    kill('// ── Section ──\nconst a = 1'),
    kill('const a = 1 // trailing'),
    kill('// one\n// two\nconst a = 1', 2),
    kill('export const a = <div>{/* a JSX comment */}</div>'),
    kill('const b = 2\n// Copyright 2026 Mike Allison\nconst a = 1'),
    kill('// eslint-disable-next-line\nconst a = 1'),
    kill('/* eslint-disable */\nconst a = 1'),
    kill('// @ts-ignore\nconst a: number = ""'),
    kill('// @ts-expect-error\nconst a: number = ""'),
    kill('// @ts-nocheck\nconst a = 1'),
    kill(
      '// biome-ignore lint/suspicious/noShadowRestrictedNames: x\nconst a = 1'
    ),
    kill('/** Not exported. */\nfunction inc(n: number) { return n + 1 }'),
    kill('const A = class {\n  /** Runs it. */\n  m() {}\n}'),
    kill('/** Before a statement. */\nconsole.log(1)'),
    kill('interface Props {\n  /** Its label. */\n  label: string\n}'),
    kill('export const site = {\n  /** Its name. */\n  name: "a"\n}'),
    kill(
      'export function f() {\n  type Local = {\n    /** Its label. */\n    label: string\n  }\n}'
    ),
    kill('export function f() {\n  /** Inside. */\n  return 1\n}'),
    kill('/***/\nexport const a = 1')
  ]
})
