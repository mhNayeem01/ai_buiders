'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { FileText, LayoutDashboard, Shield, Database, Code2, Presentation, TrendingUp, ClipboardList, Star, Users } from 'lucide-react'

const nav = [
  { href: '/app', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/features', label: 'Features', icon: Star },
  { href: '/audit', label: 'Audit Log', icon: ClipboardList },
  { href: '/admin', label: 'Admin', icon: Users },
  { href: '/data', label: 'Data', icon: Database },
  { href: '/security', label: 'Security', icon: Shield },
  { href: '/architecture', label: 'Architecture', icon: Code2 },
  { href: '/presentation', label: 'Presentation', icon: Presentation },
  { href: '/pitchdeck', label: 'Pitch Deck', icon: TrendingUp },
]

export default function Navbar() {
  const path = usePathname()
  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <FileText className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-gray-900 text-lg">GrantPilot</span>
            <span className="hidden sm:block text-xs text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full font-medium">AI-Powered</span>
          </Link>
          <div className="hidden md:flex items-center gap-1 overflow-x-auto">
            {nav.map(({ href, label, icon: Icon }) => (
              <Link key={href} href={href}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                  path.startsWith(href) ? 'bg-indigo-50 text-indigo-700' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}>
                <Icon className="w-4 h-4" />{label}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <Link href="/demo-user" className="text-sm bg-indigo-600 text-white px-3 py-1.5 rounded-lg hover:bg-indigo-700 transition-colors font-medium">Try Demo</Link>
          </div>
        </div>
        {/* Mobile nav */}
        <div className="md:hidden flex gap-1 pb-2 overflow-x-auto">
          {nav.slice(0, 5).map(({ href, label, icon: Icon }) => (
            <Link key={href} href={href}
              className={`flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                path.startsWith(href) ? 'bg-indigo-50 text-indigo-700' : 'text-gray-600 hover:bg-gray-50'
              }`}>
              <Icon className="w-3 h-3" />{label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  )
}
