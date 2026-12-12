/**
 * <html> and <body> for a group of pages. Each page group has its own root
 * layout so the body keeps the same classes it had on the static site.
 */
export default function RootShell({ htmlClassName, bodyClassName, bodyStyle, children }) {
  return (
    <html lang="en" className={htmlClassName} suppressHydrationWarning>
      <body className={bodyClassName} style={bodyStyle} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
