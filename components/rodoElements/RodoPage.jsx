import React from "react";
import Wrapper from "../uiComponents/Wrapper";

import "./RodoPage.scss";

const RodoPage = () => {
  return (
    <main className="rodo section-padding">
      <Wrapper>
        <h1 className="rodo__heading">
          Klauzula informacyjna RODO w zakresie przetwarzania danych osobowych
        </h1>

        <p className="rodo__point">
          1. Przekazane dane osobowe będą przetwarzane wyłącznie w celu wysłania
          odpowiedzi zwrotnej na zgłoszenie. Żadne dane nie będą wykorzystywane
          do innych celów ani udostępniane osobom trzecim.
        </p>

        <p className="rodo__point">
          2. Kategorie danych osobowych obejmują imię, numer telefonu, adres
          e-mail oraz wszelkie dane wpisane w formularzu kontaktowym.
        </p>

        <p className="rodo__point">
          3. Pani / Pana dane osobowe nie będą przekazywane żadnym podmiotom
          przetwarzającym dane osobowe na zlecenie administratora.
        </p>

        <p className="rodo__point">
          4. Państwa dane osobowe będą przechowywane przez okres istnienia
          prawnie uzasadnionego interesu administratora, chyba że Pani / Pan
          wyrazi sprzeciw wobec przetwarzania danych.
        </p>

        <p className="rodo__point">
          5. Państwa dane nie będą przekazywane do państwa trzeciego ani
          organizacji międzynarodowej.
        </p>

        <p className="rodo__point">
          6. Posiadają Państwo prawo dostępu do treści swoich danych oraz prawo
          ich sprostowania, usunięcia, ograniczenia przetwarzania, prawo do
          przenoszenia danych, prawo wniesienia sprzeciwu, prawo do cofnięcia
          zgody w dowolnym momencie bez wpływu na zgodność z prawem
          przetwarzania, którego dokonano na podstawie zgody przed jej
          cofnięciem.
        </p>

        <p className="rodo__point">
          7. Mają Państwo prawo wniesienia skargi do organu nadzorczego
          zajmującego się ochroną danych osobowych, którym jest Prezes Urzędu
          Ochrony Danych Osobowych, gdy uznają Państwo, iż przetwarzanie
          Państwa danych osobowych narusza przepisy ustawy z dnia 10 maja 2018
          r. o ochronie danych osobowych lub przepisy Rozporządzenia Parlamentu
          Europejskiego i Rady (UE) 2016/679 (RODO).
        </p>

        <p className="rodo__point">
          8. Dane udostępnione przez Panią/Pana nie będą podlegały
          zautomatyzowanemu podejmowaniu decyzji oraz profilowaniu.
        </p>

        <p className="rodo__point">
          9. Dane pochodzą od osób, których dane dotyczą.
        </p>

        <p className="rodo__point">
          10. Podanie przez Państwa danych osobowych jest dobrowolne.
        </p>

        <p className="rodo__point">
          11. Ta strona korzysta z narzędzia Vercel Analytics służącego do
          analizy ruchu i sposobu korzystania ze strony. Narzędzie to nie
          wykorzystuje plików cookies ani trwałych identyfikatorów użytkowników
          do śledzenia osób odwiedzających stronę. Dane są zbierane w sposób
          zagregowany i służą wyłącznie do poprawy działania oraz wydajności
          strony.
        </p>

      </Wrapper>
    </main>
  );
};

export default RodoPage;