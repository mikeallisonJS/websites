const labels: Record<string, string> = {
  BrandAlgolia: 'Algolia',
  BrandAngular: 'Angular',
  BrandApple: 'Apple',
  BrandAws: 'AWS',
  BrandCsharp: 'C#',
  BrandDocker: 'Docker',
  BrandGithub: 'GitHub',
  BrandGoogle: 'Google',
  BrandGraphql: 'GraphQL',
  BrandGumroad: 'Gumroad',
  BrandNextjs: 'Next.js',
  BrandNodejs: 'Node.js',
  BrandNpm: 'npm',
  BrandPhp: 'PHP',
  BrandPython: 'Python',
  BrandReact: 'React',
  BrandTerraform: 'Terraform',
  BrandTypescript: 'TypeScript',
  BrandVercel: 'Vercel',
  BrandWindows: 'Windows',
  BrandWordpress: 'WordPress',
  Coffee: 'CoffeeScript',
  Diamond: 'Ruby'
}

/** The name a visitor reads for a project's `stack` key, which is an icon id. */
export function stackLabel(key: string): string {
  return labels[key] ?? key
}
