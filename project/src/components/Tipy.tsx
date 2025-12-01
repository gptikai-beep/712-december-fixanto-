import { useEffect } from 'react';

export default function Tipy() {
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
      // Cleanup pri unmount
      if (script.parentNode) {
        document.head.removeChild(script);
      }
    };
  }, []);

  return (
    <section id="tipy" className="py-16 bg-gradient-to-br from-blue-600 to-blue-800 min-h-screen">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Nadpis */}
        <h2 className="text-4xl sm:text-5xl font-bold text-center mb-4 text-white">
          🎁 10 tipov ZADARMO
        </h2>
        
        <p className="text-xl text-center mb-8 text-blue-100">
          Získajte užitočné rady ako predĺžiť životnosť vášho telefónu
        </p>
        
        {/* MailerLite formulár */}
        <div className="bg-white rounded-lg p-8 shadow-2xl">
          <div className="ml-embedded" data-form="bOM4EE"></div>
        </div>
        
        {/* GDPR disclaimer */}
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
  );
}
