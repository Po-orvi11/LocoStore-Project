export default function Footer() {
  return (
    <>
      <footer className="w-full bg-gray-900 text-white sm:pl-17 pl-10 py-8">
        <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-6">
          <div>
            <h2 className="font-bold xl:text-xl md:text-lg mb-2">Company</h2>
            <p>About us</p>
            <p>Careers</p>
          </div>

          <div>
            <h2 className="font-bold xl:text-xl md:text-lg  mb-2">Support</h2>
            <p>Help Center</p>
            <p>Contact</p>
          </div>

          <div>
            <h2 className="font-bold xl:text-xl md:text-lg  mb-2">Legal</h2>
            <p>Privacy Policy</p>
            <p>Terms</p>
          </div>

          
          <div>
            <h2 className="font-bold xl:text-xl md:text-lg  mb-2">Team</h2>
            <p>Priya Singh</p>
          </div>

        </div>

        <p className="text-center text-sm text-gray-400 mt-6">
          © 2026 Priya Singh
        </p>
      </footer>
    </>
  );
}
