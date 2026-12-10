import { Link } from 'react-router-dom'
import PageHeading from '@/components/PageHeading'
import { Button } from '@/components/ui/button'
export default function NotFound() {
  return <><PageHeading title="Page not found" subtitle="This address does not exist." /><Button asChild><Link to="/">Go home</Link></Button></>
}
