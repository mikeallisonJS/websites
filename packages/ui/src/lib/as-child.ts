import * as React from 'react'

function asChildProps(asChild: boolean | undefined, children: React.ReactNode) {
  return asChild && React.isValidElement(children)
    ? { render: children as React.ReactElement }
    : { children }
}

export { asChildProps }
