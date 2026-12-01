import Link from 'next/link';

const EngagementSection = () => {
  return (
    <div className="bg-blue-50 rounded-lg p-8 text-center">
      <h2 className="text-2xl font-bold mb-6">Var med och forma framtiden</h2>
      <p className="text-lg text-gray-600 mb-4 max-w-2xl mx-auto">
        Vi välkomnar alla som vill bidra. Det finns ingen särskild profil vi letar efter –
        initiativet kan växa organiskt genom människor som vill vara med och forma det.
      </p>
      <p className="text-md text-gray-600 mb-8 max-w-2xl mx-auto">
        Du kan organisera något lokalt, bidra med kunskap eller hantverk, hjälpa till att
        kommunicera, formulera ditt eget manifest – eller helt enkelt ta kontakt om ett möjligt gemensamt grundande.
        Har du en idé vi inte tänkt på? Ännu bättre.
      </p>
      <div className="flex justify-center space-x-4">
        <Link href="/bli-medlem" className="btn-primary">
          Var med från början
        </Link>
        <Link href="/kontakt" className="btn-secondary">
          Kontakta oss
        </Link>
      </div>
    </div>
  );
};

export default EngagementSection;
