'use client'
import { faBitcoin } from '@fortawesome/free-brands-svg-icons/faBitcoin'
import { faFacebook } from '@fortawesome/free-brands-svg-icons/faFacebook'
import { faInstagram } from '@fortawesome/free-brands-svg-icons/faInstagram'
import { faLinkedin } from '@fortawesome/free-brands-svg-icons/faLinkedin'
import { faMixcloud } from '@fortawesome/free-brands-svg-icons/faMixcloud'
import { faSoundcloud } from '@fortawesome/free-brands-svg-icons/faSoundcloud'
import { faSpotify } from '@fortawesome/free-brands-svg-icons/faSpotify'
import { faXTwitter } from '@fortawesome/free-brands-svg-icons/faXTwitter'
import { faYoutube } from '@fortawesome/free-brands-svg-icons/faYoutube'
import { faEnvelope } from '@fortawesome/free-regular-svg-icons/faEnvelope'
import { faMoneyBill1 } from '@fortawesome/free-regular-svg-icons/faMoneyBill1'
import { faNewspaper } from '@fortawesome/free-regular-svg-icons/faNewspaper'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { PageContainer } from '@mikeallisonjs/shared-react-components'
import {
  Table,
  TableBody,
  TableCell,
  TableRow
} from '@mikeallisonjs/ui/components/table'
import Link from 'next/link'

import { GlassContainer } from '@/components/glassContainer'

export default function Music() {
  return (
    <PageContainer>
      <GlassContainer className="max-w-2xl">
        <h1 className="mb-3 text-2xl font-semibold tracking-tight">
          Where to find Captain
        </h1>
        <Table className="text-left">
          <TableBody>
            <TableRow>
              <TableCell className="p-0">
                <Link className="row-link" href="/epk">
                  <FontAwesomeIcon fixedWidth icon={faNewspaper} /> Electronic
                  Press Kit (EPK)
                </Link>
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="p-0">
                <Link className="row-link" href="/donate">
                  <FontAwesomeIcon fixedWidth icon={faMoneyBill1} /> Donate
                </Link>
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="p-0">
                <Link
                  className="row-link"
                  href="https://open.spotify.com/artist/4XHSbdpOsFpEWPOdj9nxfH"
                  target="_blank"
                >
                  <FontAwesomeIcon fixedWidth icon={faSpotify} /> Spotify
                </Link>
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="p-0">
                <Link
                  className="row-link"
                  href="https://soundcloud.com/captainofbass"
                  target="_blank"
                >
                  <FontAwesomeIcon fixedWidth icon={faSoundcloud} /> SoundCloud
                </Link>
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="p-0">
                <Link
                  className="row-link"
                  href="https://mixcloud.com/captainofbass"
                  target="_blank"
                >
                  <FontAwesomeIcon fixedWidth icon={faMixcloud} /> MixCloud
                </Link>
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="p-0">
                <Link
                  className="row-link"
                  href="https://mixcloud.com/mikeallison"
                  target="_blank"
                >
                  <FontAwesomeIcon fixedWidth icon={faMixcloud} /> MixCloud (pre
                  Captain)
                </Link>
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="p-0">
                <Link
                  className="row-link"
                  href="https://audius.co/captainofbass"
                  target="_blank"
                >
                  <FontAwesomeIcon fixedWidth icon={faBitcoin} /> Audius
                </Link>
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="p-0">
                <Link
                  className="row-link"
                  href="https://instagram.com/captainofbass"
                  target="_blank"
                >
                  <FontAwesomeIcon fixedWidth icon={faInstagram} /> Instagram
                </Link>
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="p-0">
                <Link
                  className="row-link"
                  href="https://youtube.com/c/captainofbass"
                  target="_blank"
                >
                  <FontAwesomeIcon fixedWidth icon={faYoutube} /> YouTube
                </Link>
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="p-0">
                <Link
                  className="row-link"
                  href="https://facebook.com/captainofbass"
                  target="_blank"
                >
                  <FontAwesomeIcon fixedWidth icon={faFacebook} /> Facebook
                </Link>
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="p-0">
                <Link
                  className="row-link"
                  href="https://x.com/captainofbass"
                  target="_blank"
                >
                  <FontAwesomeIcon fixedWidth icon={faXTwitter} /> X
                </Link>
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="p-0">
                <Link
                  className="row-link"
                  href="https://www.linkedin.com/in/captainofbass"
                  target="_blank"
                >
                  <FontAwesomeIcon fixedWidth icon={faLinkedin} /> LinkedIn
                </Link>
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="p-0">
                <Link
                  className="row-link"
                  href="mailto:mike@captainofbass.com"
                  target="_blank"
                >
                  <FontAwesomeIcon fixedWidth icon={faEnvelope} /> Email
                </Link>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </GlassContainer>
    </PageContainer>
  )
}
