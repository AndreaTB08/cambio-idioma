type LanguageButtonProps = {
  label: string;
  language: "es" | "en";
  onChangeLanguage: (lang: "es" | "en") => void;
};

export default function LanguageButton({
  label,
  language,
  onChangeLanguage
}: LanguageButtonProps) {
  return (
    <button onClick={() => onChangeLanguage(language)} style={{ marginRight: 7 }}>
  {label}
</button>
  );
}