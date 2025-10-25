export const metadata = {
  title: 'Naxi.ae',
  description: 'Official Site',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>{children}</>
  )
}
