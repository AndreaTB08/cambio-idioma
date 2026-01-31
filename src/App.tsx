"use client";

import { useEffect, useState } from "react";
import LanguageButton from "./LanguageButton";

type Language = "es" | "en";

const words = [
  { es: "Casa", en: "House" },
  { es: "Perro", en: "Dog" },
  { es: "Comida", en: "Food" },
  { es: "Escuela", en: "School" },
  { es: "Libro", en: "Book" },
  { es: "Mesa", en: "Table" },
  { es: "Silla", en: "Chair" },
  { es: "Agua", en: "Water" },
  { es: "Ciudad", en: "City" },
  { es: "Trabajo", en: "Work" }
];

export default function App() {
  const [language, setLanguage] = useState<Language>("es");
  const [list, setList] = useState<string[]>([]);

  useEffect(() => {
    setList(words.map(word => word[language]));
  }, [language]);

  return (
    <div>
      <h1>Lista de Palabras</h1>

      <LanguageButton
        label="Cambiar Idioma Español"
        language="es"
        onChangeLanguage={setLanguage}
      />

      <LanguageButton
        label="Cambiar Idioma Inglés"
        language="en"
        onChangeLanguage={setLanguage}
      />

      <ul>
        {list.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}