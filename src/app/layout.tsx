export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body
        style={{
          backgroundColor: '#f4f4f4',
          fontFamily: 'Arial',
          display: 'flex',
          justifyContent: 'center'
        }}
      >
        {children}
      </body>
    </html>
  )
}