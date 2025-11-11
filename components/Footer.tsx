export default function Footer() {
  return (
    <footer className="mt-16 border-t">
      <div className="container-page py-8 text-sm text-gray-600 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p>? {new Date().getFullYear()} Ranu. All rights reserved.</p>
        <p>Crafted with care for creative shopping.</p>
      </div>
    </footer>
  )
}
