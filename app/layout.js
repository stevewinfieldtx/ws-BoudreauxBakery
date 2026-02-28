import './globals.css'

export const metadata = {
  title: "Le Bordeaux — French Bakery Da Nang, Since 2014",
  description: "Da Nang's original French bakery. The bakery that other bakeries choose. Breads, pastries and viennoiseries made from scratch every day since 2014.",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Jost:wght@200;300;400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#030303] text-[#F5F5F3] overflow-x-hidden">
        {children}
      </body>
    </html>
  )
}
