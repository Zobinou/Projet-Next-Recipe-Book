import './globals.css'

export const metadata = {
  title: 'Recipe Book',
  description: 'Mes recettes fait maison',
}

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  )
}