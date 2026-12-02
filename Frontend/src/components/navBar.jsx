import {Link} from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="flex gap-6 p-4 bg-gray-900 text-white">
      <Link to="/">Home</Link>
      <Link to="/projects">Projects</Link>
      <Link to="/dsa">DSA Visualizer</Link>
      <Link to="/contact">Contact</Link>
    </nav>
  )
}