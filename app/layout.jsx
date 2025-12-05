export const metadata = {
  title: "Modern Responsive Website Builder - Create Stunning Websites Effortlessly",
  description: "Build modern, fully responsive websites with ease. Enjoy customizable themes, animations, and secure hosting included. Start now and elevate your web presence."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700;900&display=swap" rel="stylesheet" />
      </head>
      <body style={{ margin: 0, fontFamily: 'Inter' }}>{children}</body>
    </html>
  );
}