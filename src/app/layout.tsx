import "./globals.css";
import NavigationMenu from '@/components/ui/NavigationMenus/NavgationMenu'

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">

      <head>
        <style>

        </style>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined" rel="stylesheet" />
      </head>


      <body style={{ fontFamily: 'Arial' }}>

        {children}

      </body>
    </html >
  );
}
