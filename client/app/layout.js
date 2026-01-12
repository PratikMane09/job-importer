import './globals.css'

export const metadata = {
  title: 'Job Importer Dashboard',
  description: 'Monitor job import history and status',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50">{children}</body>
    </html>
  )
}
