import React from "react";
import RodoPage from "@/components/rodoElements/RodoPage";

export const metadata = {
  title: "Polityka prywatności",
  description:
    "Zapoznaj się z naszą polityką prywatności, która zapewnia bezpieczeństwo i ochronę Twoich danych osobowych.",
  robots: {
    index: false,
    follow: false,
  },
};

const Rodo = () => {
  return <RodoPage />;
};

export default Rodo;