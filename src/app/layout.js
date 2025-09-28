import './globals.css'

export const metadata = {
  title: 'Brandon Groce - Software Engineer',
  description: 'Terminal-themed resume for Brandon Groce - 15-year software veteran specializing in full-stack development, team leadership, and system architecture.',
  keywords: 'software engineer, full-stack developer, team lead, javascript, react, php, aws, docker',
  author: 'Brandon Groce',
  viewport: 'width=device-width, initial-scale=1',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Fira+Code:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  )
}
