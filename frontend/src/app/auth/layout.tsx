// app/(auth)/layout.tsx
export default function AuthLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className=" flex items-center justify-center bg-gray-100">
        {children}
      </body>
    </html>
  );
}
