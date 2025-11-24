export const metadata = {
  title: '15-Min Full Body Workout Trainer',
  description: 'Personal workout trainer for 5kg dumbbell workouts',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}>
        {children}
      </body>
    </html>
  )
}
