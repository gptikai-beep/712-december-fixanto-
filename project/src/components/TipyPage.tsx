import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function TipyPage() {
  useEffect(() => {
    // MailerLite Universal Script
    const script = document.createElement('script');
    script.innerHTML = `
      (function(w,d,e,u,f,l,n){w[f]=w[f]||function(){(w[f].q=w[f].q||[])
      .push(arguments);},l=d.createElement(e),l.async=1,l.src=u,
      n=d.getElementsByTagName(e)[0],n.parentNode.insertBefore(l,n);})
      (window,document,'script','https://assets.mailerlite.com/js/universal.js','ml');
      ml('account', '1953614');
    `;
    document.head.appendChild(script);

    return () => {
      if (script.parentNode) {
        document.head.removeChild(script);
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-blue-800">
      {/* Navbar s logom */}
      <nav className="bg-blue-900 shadow-lg">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link to="/" className="text-white font-bold text-2xl">
            Fixanto
          </Link>
          <Link 
            to="/"
            className="text-white hover:text-blue-200 transition flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Späť na hlavnú stránku
          </Link>
        </div>
      </nav>

      {/* Obsah */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-4xl sm:text-5xl font-bold text-center mb-4 text-white">
            🎁 10 tipov ZADARMO
          </h1>
          
          <p className="text-xl text-center mb-8 text-blue-100">
            Získajte užitočné rady ako predĺžiť životnosť vášho telefónu
          </p>
          
          <div className="bg-white rounded-lg p-8 shadow-2xl">
            <div className="ml-embedded" data-form="bOM4EE"></div>
          </div>
          
          <p className="text-center mt-6 text-sm text-blue-100">
            Ochrana vašich údajov je pre nás prioritou.{' '}
            <a 
              href="https://docs.google.com/document/d/1xly-9J-QMn5rZ5CgqaxqX9e06SDE4wad2VFyLbfqUFo/edit?usp=sharing" 
              target="_blank" 
              rel="noopener noreferrer"
              className="underline hover:text-white"
            >
              Prečítajte si naše podmienky
            </a>
          </p>
        </div>
      </section>
    </div>
  );
}
