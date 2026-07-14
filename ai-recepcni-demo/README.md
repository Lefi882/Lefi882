# Chytrá Recepční — testovací demo

Statické MVP pro rychlé ověření nápadu „AI recepční“ u lokálních podniků v Českých Budějovicích.

## Co demo umí

- Přepínat mezi třemi obory: masáže/fyzio, kosmetika/řasy a autoservis.
- Simulovat chat zákazníka s virtuální recepční.
- Odpovídat na typické dotazy na cenu, termín, adresu a parkování.
- Průběžně vytvářet náhled leadu pro majitele podniku.
- Ukázat první nabídku pro 14denní test a měsíční tarify.

## Co mám otevřít

Nejjednodušší varianta na Windows: dvakrát klikni na soubor `START_AI_RECEPCNI.bat` v kořeni repozitáře. Ten otevře demo automaticky v prohlížeči.

Když nechceš používat `.bat`, otevři přímo soubor `ai-recepcni-demo/index.html` v prohlížeči.

Alternativně můžeš spustit jednoduchý lokální server z kořene repozitáře:

```bash
python3 -m http.server 8080
```

Potom otevři:

```text
http://localhost:8080/ai-recepcni-demo/
```

## Jak demo použít při oslovování podniků

1. Vyber obor, který se nejvíc podobá oslovenému podniku.
2. Klikni na rychlou otázku nebo napiš vlastní dotaz zákazníka.
3. Ukaž majiteli, že chatbot sbírá službu, termín, kontakt a poznámku.
4. Vysvětli, že první reálná verze by jen předávala poptávky k potvrzení — neslibuje automaticky volné termíny bez kalendáře.

## Další krok

Pro pilotní klienty je vhodné doplnit:

- konkrétní služby a ceník,
- adresu a instrukce k parkování,
- nejčastější otázky,
- e-mail, kam se mají posílat nové poptávky,
- měření počtu konverzací a poptávek za 14 dní.
