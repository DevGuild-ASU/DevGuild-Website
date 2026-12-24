// @ts-check

import { Navigate, useParams } from 'react-router-dom';
import { MEMBERS } from '../data/members.js';
import NotFound from './NotFound.jsx';

/** The short address in the QR of a member ID. The build also makes a file for it, see scripts/prerender.js. */
export default function MemberLink() {
  const { code } = useParams();
  const member = MEMBERS.find((item) => item.code === code);
  return member ? <Navigate to={`/members/${member.id}/`} replace /> : <NotFound />;
}
