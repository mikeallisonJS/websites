'use client'

import { PageContainer } from '@mikeallisonjs/shared-react-components'
import {
  Table,
  TableBody,
  TableCell,
  TableRow
} from '@mikeallisonjs/ui/components/table'
import Link from 'next/link'

import { GlassContainer } from '@/components/glassContainer'

export default function Donate() {
  return (
    <PageContainer>
      <GlassContainer className="max-w-2xl">
        <h1 className="mb-3 text-2xl font-semibold tracking-tight text-balance">
          Show some love and help me keep the lights on
        </h1>
        <Table className="text-left">
          <TableBody>
            <TableRow>
              <TableCell className="p-0">
                <Link
                  className="row-link"
                  href="http://paypal.me/captainofbass"
                  target="_blank"
                >
                  Paypal
                </Link>
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="p-0">
                <Link
                  className="row-link"
                  href="http://venmo.com/captainofbass"
                  target="_blank"
                >
                  Venmo
                </Link>
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="p-0">
                <Link
                  className="row-link"
                  href="http://cash.app/$captainofbass"
                  target="_blank"
                >
                  CashApp
                </Link>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </GlassContainer>
    </PageContainer>
  )
}
