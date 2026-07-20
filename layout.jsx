import './globals.css'

export const metadata = {
  title: 'MyClinic — Platforma shëndetësore',
  description: 'Gjej mjekun e duhur në Kosovë dhe rajon.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="sq">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body style={{ margin: 0, fontFamily: 'Inter, system-ui, sans-serif', background: '#f5f7fa' }}>
        {children}
      </body>
    </html>
  )
}
