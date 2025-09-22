export default function Footer() {
  return (
    <footer className="bg-gray-100 mt-20 border-t">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row justify-between items-center">
        <div className="text-gray-600 text-sm mb-4 md:mb-0">
          © {new Date().getFullYear()} CreativeAgency. All rights reserved.
        </div>
        <div className="space-x-4 text-gray-500 text-sm">
          <a href="#" className="hover:text-purple-600">Privacy</a>
          <a href="#" className="hover:text-purple-600">Terms</a>
          <a href="#" className="hover:text-purple-600">Careers</a>
        </div>
      </div>
    </footer>
  )
}
