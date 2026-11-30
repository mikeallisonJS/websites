import { definePlugin, defineRule } from 'vite-plus/lint/plugins'

type Node = {
  type: string
  range: [number, number]
  parent?: Node | null
  id?: { name?: string } | null
  declarations?: { id: { name?: string } }[]
  declaration?: Node | null
  specifiers?: { local: { name?: string } }[]
  source?: unknown
  name?: string
}

type Comment = {
  type: 'Line' | 'Block' | 'Shebang'
  value: string
  range: [number, number]
}

const LICENSE = /copyright|license|spdx-license-identifier/i
const LINK = /https?:\/\/\S/
const DIRECTIVES = [
  /^(?:eslint|oxlint)-(?:disable|enable)(?:-next-line|-line)?\s+[\w@]/,
  /^@ts-expect-error\s+\S/,
  /^prettier-ignore\b/,
  /^\/\s*<reference\s/,
  /^@vite-ignore\b/,
  /^[@#]__PURE__$/,
  /^(?:v8|c8|istanbul)\s+ignore\b/,
  /^@jsxImportSource\s+\S/,
  /^@vitest-environment\s+\S/
]

const EXPORTS = new Set(['ExportNamedDeclaration', 'ExportDefaultDeclaration'])
const DECLARATIONS = new Set([
  'FunctionDeclaration',
  'ClassDeclaration',
  'VariableDeclaration',
  'TSInterfaceDeclaration',
  'TSTypeAliasDeclaration',
  'TSEnumDeclaration'
])
const OWNERS = new Set([
  'ClassDeclaration',
  'ClassExpression',
  'TSInterfaceDeclaration',
  'TSTypeAliasDeclaration',
  'TSEnumDeclaration'
])
const MEMBERS = new Set([
  'MethodDefinition',
  'PropertyDefinition',
  'AccessorProperty',
  'TSAbstractMethodDefinition',
  'TSAbstractPropertyDefinition',
  'TSAbstractAccessorProperty',
  'TSPropertySignature',
  'TSMethodSignature',
  'TSIndexSignature',
  'TSCallSignatureDeclaration',
  'TSConstructSignatureDeclaration',
  'TSEnumMember'
])

function isDirective(comment: Comment) {
  const text = comment.value.replace(/^\*/, '').trim()
  return DIRECTIVES.some((pattern) => pattern.test(text))
}

function isDocBlock(comment: Comment) {
  return comment.type === 'Block' && /^\*[^*]/.test(comment.value)
}

function namesExportedByList(program: { body: Node[] }) {
  const names = new Set<string>()
  for (const statement of program.body) {
    if (statement.type === 'ExportNamedDeclaration' && !statement.source) {
      for (const specifier of statement.specifiers ?? []) {
        if (specifier.local.name) names.add(specifier.local.name)
      }
    }
    if (
      statement.type === 'ExportDefaultDeclaration' &&
      statement.declaration?.type === 'Identifier' &&
      statement.declaration.name
    ) {
      names.add(statement.declaration.name)
    }
  }
  return names
}

function declaredNames(node: Node) {
  const ids = node.declarations?.map((declarator) => declarator.id) ?? [node.id]
  return ids.flatMap((id) => (id?.name ? [id.name] : []))
}

export const noComments = defineRule({
  meta: {
    type: 'suggestion',
    messages: {
      comment:
        'Comments are not allowed. Only a license header, a tool directive, a /** */ doc on an exported API, or a link to an outside constraint may stay. Fix the code the comment explains instead.'
    }
  },
  create(context) {
    const { sourceCode } = context
    const program = sourceCode.ast as unknown as { body: Node[] }
    const firstStatement = program.body[0]
    let exportedByList: Set<string> | undefined

    function isExported(node: Node) {
      if (EXPORTS.has(node.parent?.type ?? '')) return true
      if (node.parent?.type === 'VariableDeclarator') {
        const declaration = node.parent.parent
        return declaration != null && isExported(declaration)
      }
      if (node.parent?.type !== 'Program') return false
      exportedByList ??= namesExportedByList(program)
      const names = exportedByList
      return declaredNames(node).some((name) => names.has(name))
    }

    function ownerIsExported(member: Node) {
      let node = member.parent
      while (node && !OWNERS.has(node.type)) {
        if (node.type.includes('Function')) return false
        node = node.parent
      }
      return node != null && isExported(node)
    }

    function isLicenseHeader(comment: Comment) {
      const beforeCode =
        !firstStatement || comment.range[1] <= firstStatement.range[0]
      return beforeCode && LICENSE.test(comment.value)
    }

    function documentsPublicApi(comment: Comment) {
      if (!isDocBlock(comment)) return false
      const token = sourceCode.getTokenAfter(comment as never)
      if (!token) return false
      let node = sourceCode.getNodeByRangeIndex(
        token.range[0]
      ) as unknown as Node | null
      while (node && node.range[0] === token.range[0]) {
        if (EXPORTS.has(node.type)) return true
        if (DECLARATIONS.has(node.type)) return isExported(node)
        if (MEMBERS.has(node.type)) return ownerIsExported(node)
        node = node.parent ?? null
      }
      return false
    }

    function isAllowed(comment: Comment) {
      return (
        comment.type === 'Shebang' ||
        isLicenseHeader(comment) ||
        isDirective(comment) ||
        documentsPublicApi(comment) ||
        LINK.test(comment.value)
      )
    }

    return {
      Program() {
        for (const comment of sourceCode.getAllComments()) {
          if (!isAllowed(comment as Comment)) {
            context.report({ node: comment, messageId: 'comment' })
          }
        }
      }
    }
  }
})

export default definePlugin({
  meta: { name: 'local' },
  rules: { 'no-comments': noComments }
})
